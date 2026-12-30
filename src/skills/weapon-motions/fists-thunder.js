// 拳套雷击连招和战斗装配。对专用片段补充左右手、落点、声音与技能威力。
import { Ut } from './choreography.js'
import { en, Jo, _o, h1, Yo, tn, N1, Qs, zc, Nn, Qc, qc } from './fists.js'
import { d as k, g as vector322, f as vector33, c as T, h as I, e as M } from '../../effects/brush-strokes.js'
import { q as TAU, easeOutCubic } from '../../animation/idle.ts'
import { Ca } from './impact.js'
import { wn, P1 } from './audio.js'
import { Ho, as } from './combo.js'

/** @import * as Wm from './contracts.ts' */
/** @param {Wm.Motion} t */
function t3(t) {
  if (t?.clip !== 'fists_grz_skill_q') return t
  let offhand2 = [0, 1],
    targetAnchors2 = t.hits.map((hit, index) => (offhand2.includes(index) ? 'shield' : 'tip')),
    [e] = Ut(en, [
      {
        ...t,
        draw: void 0,
        offhand: offhand2,
        targetAnchors: targetAnchors2,
      },
    ])
  return {
    ...e,
    order: t.order,
  }
}
var /** @type {Wm.RGB} */ jc = [0.44, 0.085, 1],
  /** @type {Wm.RGB} */
  s3 = [0.038, 0.52, 1],
  /** @type {Wm.RGB} */
  De = [0.48, 0.91, 1],
  /** @type {Wm.RGB} */
  e3 = [1, 0.61, 0.115],
  /** @type {Wm.RGB} */
  l5 = [0.115, 0.079, 0.096]
/** @param {Wm.Fx} t @param {number} o @param {number} s @param {number} e @param {number} n */
function o3(t, o, s, e, n) {
  let /** @type {Wm.Socket} */ r = o < 0 ? 'tip' : 'shield',
    c = o < 0 ? jc : s3,
    a = o < 0 ? e3 : De,
    l = t.current[r],
    i = n * (0.23 + s * 0.55 + e * 0.48),
    d = t.v().subVectors(l, t.point(t.t - 0.055, r)),
    p = d.length()
  p < 0.02 ? d.copy(t.current.forward) : d.normalize()
  let h = o * t.t * 13
  if (
    (t.arc(l, d, 0.1 + e * 0.053, h, 4.48, 0.016, a, i, 16),
    t.light.flare(l, 0.174, 0.174, c, 0.49 * i),
    t.illuminate(l, c, i * 0.077),
    t.reduced)
  )
    return
  let u = i * k(p, 0.044, 0.27)
  if (u > 0.01) {
    let m = t.v(),
      _ = t.v(),
      g = t.v(),
      b = t.v(),
      w = t.v(),
      y = t.v().crossVectors(d, t.v().subVectors(t.light.eye, l)).normalize()
    for (let index = 0; index <= 9; index++) {
      let S = index / 9
      t.point(t.t - 0.104 * (1 - S), r, w)
      let L = (0.027 + 0.064 * s) * Math.sin(S * 2.3)
      ;(g.copy(w).addScaledVector(y, L),
        b.copy(w).addScaledVector(y, -L),
        index && (t.veil.ribbon(m, b, g, _, c, u * 0.82, (index - 1) / 9, S), t.line(_, g, 0.01, a, u * S)),
        m.copy(b),
        _.copy(g))
    }
    s > 0.15 && Jo(t, t.point(t.t - 0.089, r), g, u, 0.011, o * 21)
  }
  if (!e) return
  let f = 0.12 + 0.52 * (1 - k(t.t, 3.727, 4.015))
  for (let index2 = 0; index2 < 5; index2++) {
    let angle = h + (index2 * TAU) / 5,
      g = t.offset(l, t.light.right, f * Math.cos(angle)).addScaledVector(t.light.up, f * Math.sin(angle))
    ;(Jo(t, g, l, e * n, 0.019, index2 * 9), t.glint(g, 0.067, De, e * n))
  }
  t.arc(l, t.current.forward, f, h, 5.98, 0.022, De, e * n)
}
/** @param {Wm.Fx} t @param {number} o @param {number} s @param {boolean|undefined} e @param {boolean} n @param {number} r @param {number} c @param {number} seed */
function d5(t, o, s, e, n, r, c, seed) {
  let /** @type {Wm.Socket} */ l = s < 0 ? 'tip' : 'shield',
    i = t.point(o, l),
    axis = t
      .v()
      .subVectors(i, t.point(o - 0.042, l))
      .normalize(),
    p = t
      .v()
      .crossVectors(axis, Math.abs(axis.y) > 0.96 ? vector322 : vector33)
      .normalize(),
    h = t.v().crossVectors(p, axis),
    u = s < 0 ? jc : s3,
    f = s < 0 ? e3 : De,
    m = n ? 1.69 : e ? 1 : 0.55,
    _ = c * k(r, e ? 0.124 : 0.073, 0.009),
    fraction = easeOutCubic(r / (e ? 0.23 : 0.11))
  ;(e && !t.reduced && t.fields?.pressure?.(i, r, n ? 1.65 : 1.14),
    _ > 0 &&
      (t.glint(i, m * 0.237, f, _ * 1.32),
      t.illuminate(i, f, 0.249 * m * _),
      t.veil.flare(i, m * (0.193 + 0.24 * fraction), m * (0.19 + 0.16 * fraction), u, _, T.impact, r)))
  let b = c * k(r, e ? 0.221 : 0.106, 0.015)
  if (b && !t.reduced) {
    let w = e ? 13 : 6,
      y = t.v(),
      V = t.v(),
      S = t.v()
    for (let index = 0; index < w; index++) {
      let angle = seed + (TAU * index) / w,
        P = m * (0.31 + 0.46 * I(seed + 3 * index))
      ;(S.copy(axis)
        .multiplyScalar(0.2 + I(seed + 3 * index + 1) * 1.63)
        .addScaledVector(p, Math.cos(angle))
        .addScaledVector(h, Math.sin(angle))
        .normalize(),
        y.copy(i).addScaledVector(S, P * fraction * fraction),
        V.copy(i).addScaledVector(S, P * (0.28 + 0.8 * fraction)),
        t.line(y, V, 0.011 + 0.018 * I(seed + 3 * index + 2), index % 3 ? u : f, b * 1.34))
    }
    let L = t.offset(i, axis, m * fraction * 0.26),
      Z = m * (0.067 + 0.41 * fraction)
    for (let index2 = 0; index2 < 2; index2++) {
      let j = seed + Math.PI * index2 + r * 9
      ;(t.arc(L, axis, Z, j, 2.83, m * 0.037, u, b, 18), t.arc(L, axis, Z * 0.92, j, 1.87, m * 0.013, f, b, 12))
    }
    e && r < 0.12 && Jo(t, y, i, b, 0.015, seed)
  }
  t.burst(i, r, f, n ? 41 : e ? 22 : 9, 6.34 * m, {
    axis,
    spread: 1.24,
    life: n ? 0.45 : e ? 0.29 : 0.161,
    size: e ? 1 : 0.68,
    seed,
  })
}
/** @param {Wm.Finale} t */
function p5(t) {
  let { fx: o, age, point, frame, power } = t,
    c = age - _o
  if (c < 0 || c > 0.88) return
  let a = h1(o, point, frame.forward)
  if (
    (o.wave(a, c, 3.07, 0.67, jc, 0.84 * power),
    o.illuminate(o.offset(a, vector33, 0.31), De, power * 1.36 * k(c, 0.27, 0)),
    o.reduced)
  )
    return
  o.fields?.pressure?.(a, c, 1.9)
  let l = k(c, 0.52, 0.028),
    fraction = easeOutCubic(c / 0.335)
  for (let index = 0; index < 11; index++) {
    let angle = (index * TAU) / 11 + I(index * 9) * 0.29,
      h = o.v(Math.cos(angle), 0, Math.sin(angle)),
      u = 0.83 + I(91 + index) * 1.51,
      f = o.offset(a, h, 0.09 + 0.19 * fraction),
      m = o.offset(a, h, u * fraction + 0.26)
    ;((m.y += 0.035), Jo(o, f, m, l, 0.017, index * 5), o.glint(m, 0.079, De, l))
    for (let index2 = 0; index2 < 3; index2++) {
      let g = index * 17 + index2 * 3,
        b = c - 0.074 * I(g),
        w = b * (1.39 + 3.52 * I(g + 1) - 6.7 * b)
      if (w <= 0) continue
      let y = (0.019 + 0.046 * I(g + 2)) * k(w, 0, 0.065),
        V = o.offset(a, h, 0.16 + b * (u + index2 * 1.37))
      V.y += w
      let angle2 = angle + b * (8 + index2 * 6),
        L = o.v(Math.cos(angle2), Math.sin(angle2), 0.41).normalize(),
        Z = o.v().crossVectors(h, L).normalize(),
        Q = o.offset(V, L, y),
        j = o.offset(V, Z, y * 0.82),
        P = o.offset(V, L, -y * 1.4),
        A = o.offset(V, Z, -y * 0.58)
      ;(o.veil.quad(Q, j, P, A, l5, 0.95, T.gilt, 0, 1, g), o.line(Q, j, 0.014, De, 0.31 + l))
    }
  }
}
/** @param {Wm.Fx} t */
function n3(t) {
  let o = Yo(t, tn),
    { age, power, end } = o,
    r = power * M(t.t, 0.038, 0.224, end, end + 0.085)
  r && (o3(t, -1, N1(t.t, -1), M(age, -0.354, -0.162, -0.051, 0.012), r), o3(t, 1, N1(t.t, 1), 0, r))
  for (let index = 0; index < Qs.length; index++) {
    let [a, l, i] = Qs[index],
      d = t.t - a
    if (d < 0) break
    d <= (a === end ? 0.45 : i ? 0.29 : 0.161) && d5(t, a, l, i, a === end, d, power, 37 * index)
  }
  ;(zc(o), Nn(o), p5(o))
}
/** @type {(event: Wm.WeaponEvent & {index:number}) => Wm.Feedback | null} */
function r3(t) {
  if ((t.weapon ?? t.actor?.weapon) !== 'fists') return null
  let o = Ca(t)
  if (!o) return null
  let effect = t.actor?.previewClip?.effect,
    e = t.index ?? 0,
    side = effect?.skill?.clip === t.technique ? effect?.hands?.[e] : void 0
  return (side != null && (o.side = side), o)
}
var /** @type {Record<string,string>} */ h5 = {
    slash: 'jab-1',
    lance: 'drive-1',
    flare: 'drive-3',
    crescent: 'drive-2',
    cyclone: 'drive-3',
    nova: 'drive-4',
    rift: 'drive-4',
    storm: 'drive-4',
  },
  u5 = {
    fists_grz_skill_d: ['drive-2'],
    fists_grz_skill_e: ['jab-2', 'jab-3', 'drive-3'],
    fists_grz_skill_q: ['jab-1', 'drive-1', 'jab-3', 'drive-4'],
    fists_grz_skill_r: ['release'],
    fists_air_combo: ['drive-3', 'jab-2', 'drive-1', 'drive-4'],
  }
/** @param {Wm.Motion} options @param {number} s */
function f5({ targetAnchors: targetAnchors2, offhand: offhand2 }, s) {
  return targetAnchors2 ? (targetAnchors2[s] === 'shield' ? -1 : 1) : offhand2 ? (offhand2.includes(s) ? -1 : 1) : s % 2 ? -1 : 1
}
/** @param {Wm.Motion & { voice: Wm.Voice }} t */
function c3(t, o = '/app/motions/thunder/') {
  let { clip, charge, contacts = t.hits, style } = t,
    c = t.soundLayers?.(t) ?? []
  /** @param {number} i @param {string} d @param {number} level @param {number} rate @param {number} pan @param {Partial<Wm.Timing>} [f] */
  function a(i, d, level, rate, pan, f) {
    c.push({
      at: i,
      name: o + d + '.mp3',
      offset: 0,
      level,
      rate,
      pan,
      ...f,
    })
  }
  let l = charge ? 'release' : (h5[/** @type {keyof typeof h5} */ (style)] ?? 'drive-1')
  for (let [beat, d] of contacts.entries()) {
    let p = beat === contacts.length - 1,
      h = f5(t, beat),
      u = beat % 3 === 2 && d - contacts[beat - 1] > 0.28 ? 'drive-2' : 'jab-' + (1 + (beat % 3)),
      f = u5[/** @type {keyof typeof u5} */ (clip)]?.[beat] ?? (p ? l : u),
      m = !f.startsWith('jab-'),
      _ = p ? (m ? 0.68 : 0.53) : m ? 0.53 : 0.45,
      g = p ? (charge ? 0.95 : 1) : [1.04, 0.99, 1.08, 0.95][beat % 4],
      b = d - Math.max(contacts[beat - 1] ?? 0, p ? (charge ?? 0) : 0)
    if (b > 0.1) {
      let w = m && b >= 0.33,
        y = w ? Math.min(0.336, b - 0.045) : 0.09
      a(d - y, w ? 'draw' : 'rush', m ? 0.167 : 0.109, (w ? 0.342 : 0.095) / y, -0.17 * h, {
        sync: !0,
        fallback: 'wind',
      })
    }
    ;(a(d, f, _, g, 0.085 * h, {
      impact: !0,
      fallback: 'depth',
      beat,
    }),
      p &&
        style === 'storm' &&
        a(d + 0.019, 'spark', 0.143, 1, -0.095 * h, {
          beat,
        }))
  }
  return {
    cues: c.sort((i, d) => i.at - d.at),
    pitch: t.voice.pitch,
    charge,
  }
}
var /** @type {[string,number,number,number?][]} */ m5 = [
    ['drive-2', 0.6, 0.98],
    ['drive-1', 0.58, 1.07],
    ['drive-3', 0.54, 1.02],
    ['drive-return', 0.59, 1, 0],
    ['drive-4', 0.58, 1.1],
    ['drive-return', 0.61, 1, 0.3],
    ['drive-return', 0.67, 1, 0.6],
    ['release', 0.79, 1],
  ],
  a3 = [
    0.207, 0.237, 0.16, 0.194, 0.251, 0.179, 0.144, 0.255, 0.174, 0.164, 0.26, 0.135, 0.198, 0.254, 0.191,
    0.231, 0.135, 0.196, 0.226, 0.234, 0.254, 0.154,
  ]
/** @param {Pick<Wm.Motion,"landingTimes">} skill */
function i3({ landingTimes }, o = '/app/motions/thunder/') {
  /** @type {Wm.Timing[]} */
  let s = []
  /** @param {number} d @param {string} p @param {number} level @param {number} rate @param {number} pan @param {Partial<Wm.Timing>} [m] */
  function e(d, p, level, rate, pan, m) {
    s.push({
      at: d,
      name: o + p + '.mp3',
      offset: 0,
      level,
      rate,
      pan,
      ...m,
    })
  }
  let n = /** @type {typeof Qs[number]} */ (Qs.at(-1))[0]
  ;(e(0.48, 'current', 0.117, 1, 0, {
    sync: !0,
    atmosphere: !0,
  }),
    e(n - 0.369, 'surge', 0.32, 1, 0, {
      sync: !0,
      fallback: 'wind',
    }))
  let r = 0,
    c = 0,
    a = 0,
    l = 0,
    i = 0
  for (let [d, p, h] of Qs) {
    let u = d - i
    if (u >= 0.336 && d !== n)
      e(d - 0.336, 'draw', 0.108, 1, -0.12 * p, {
        sync: !0,
        fallback: 'wind',
      })
    else if (h && d !== n) {
      let f = Math.min(0.086, u - 0.022)
      e(d - f - 0.004, 'rush', 0.105, 0.086 / f, -0.16 * p, {
        sync: !0,
      })
    }
    if (h) {
      let [f, m, _, offset] = m5[r],
        b =
          offset === void 0
            ? {}
            : {
                offset,
                gate: 0.276,
              }
      e(d, f, m, _, d === n ? 0 : 0.085 * p, {
        ...b,
        impact: !0,
        fallback: 'depth',
        beat: r++,
      })
    } else if (c === 0)
      e(d, 'jab-3', a3[c++], 1.13, 0.16 * p, {
        follow: r - 1,
        fallback: 'shear',
      })
    else {
      let f = p > 0 ? a++ : l++,
        m = p > 0 ? 'jab-cyan' : 'jab-violet',
        _ = a3[c++]
      e(d, m, _, 1, (0.4 - 0.74 * _) * p, {
        offset: f * 0.12,
        gate: 0.096,
        follow: r - 1,
        fallback: 'shear',
      })
    }
    i = d
  }
  return (
    e(n + 0.016, 'spark', 0.21, 0.81, 0.05, {
      beat: r - 1,
    }),
    landingTimes &&
      (e(landingTimes[0], 'slam', 0.49, 1, 0, {
        fallback: 'stone',
      }),
      e(landingTimes[1], 'bounce', 0.175, 1, -0.18)),
    {
      cues: s.sort((d, p) => d.at - p.at),
    }
  )
}

// ── 雷击模式下的命中音色与分段回放。
var Pc = 'fists/gdc/',
  l3 = {
    name: Pc + 'drive-3.mp3',
    level: 0.67,
    rate: 0.95,
    impact: !0,
  },
  /** @type {Record<string, string[]>} */
  _5 = {
    plate: ['fists/plate-1.mp3', 'fists/plate-2.mp3'],
    hide: ['fists/hide-1.mp3', 'fists/hide-2.mp3'],
  }
/** @type {(material: string) => Wm.ImpactTrack & {punch: Wm.PlayImpact}} */
function d3(t) {
  let o = _5[t] ?? [],
    score = {
      cues: [
        l3,
        {
          name: 'depth',
        },
        ...o.map((c) => ({
          name: c,
        })),
      ],
    },
    e = 0
  /** @type {Wm.PlayImpact} */
  function n(c, a, { impact, kind }) {
    let { armored, side, weight } = impact,
      pan = 0.085 * side,
      level = a.level * (armored ? 0.8 : 1)
    if (
      (c.play({
        ...a,
        level,
        pan,
        contact: !0,
      }),
      !o.length)
    )
      return
    let m = kind === 'heavy' || kind === 'finish'
    c.play(
      {
        name: o[e++ % o.length],
        pan,
        rate: (1.15 - 0.26 * weight) * (armored ? 1.12 : 1),
        level: level * (t === 'plate' ? 0.64 : 0.79),
        gate: armored ? 0.09 : m ? 0.29 : 0.15,
      },
      0.007,
    )
  }
  /** @param {Wm.CueSink} c @param {Wm.WeaponEvent} a */
  function r(c, a) {
    a.kind === 'parry' && a.perfect
      ? c.play({
          name: 'depth',
          rate: 1.17,
          level: 0.25,
          gate: 0.16,
          impact: !0,
        })
      : a.impact && n(c, l3, /** @type {Wm.WeaponEvent & {impact:Wm.Feedback}} */ (a))
  }
  return {
    score,
    play: r,
    punch: n,
  }
}
/** @type {Wm.AudioFactory} */
function p3(t, voice, s) {
  if (t.style === 'rally') return wn(t, voice, s)
  let score =
      t.clip === 'fists_grz_attack_rapid_combo_all'
        ? i3({}, Pc)
        : c3(
            {
              ...t,
              voice,
            },
            Pc,
          ),
    n = t.contacts ?? t.hits,
    /** @type {Wm.Timing[][]} */
    r = n.map(() => []),
    /** @type {Wm.Section[] | undefined} */
    c = s?.map(() => ({
      cues: [],
    }))
  for (let cue of score.cues)
    if ((cue.beat != null && r[cue.beat].push(cue), c)) {
      let d = n.find((p) => p >= cue.at) ?? /** @type {number} */ (n.at(-1))
      c[/** @type {readonly number[]} */ (s).findLastIndex((p) => p <= d)].cues.push(cue)
    }
  let advance = P1(t, score, c)
  /** @param {{punch: Wm.PlayImpact}} [i] */
  function l(i) {
    /** @type {number | undefined} */
    let d
    /** @param {Wm.CueSink} u @param {Wm.PlayRange} event */
    function p(u, { section, from, to: _ }) {
      let { cues } = c?.[section] ?? score
      for (let index = from; index < _; index++) {
        let cue2 = cues[index]
        ;(i && (cue2.impact && (d = void 0), cue2.beat != null || (cue2.follow != null && cue2.follow !== d))) ||
          u.play(cue2)
      }
    }
    /** @param {Wm.CueSink} u @param {Wm.WeaponEvent & {impact: Wm.Feedback; index:number}} f */
    function h(u, f) {
      d = f.index
      for (let m of r[d]) m.impact ? /** @type {NonNullable<typeof i>} */ (i).punch(u, m, f) : u.play(m, m.at - n[d])
    }
    return {
      score,
      play: p,
      contact: h,
    }
  }
  return {
    clip: t.clip,
    score,
    advance,
    play: l().play,
    swings: l,
  }
}

// ── 拳套战斗配置与每次命中的威力。
var skills2 = Qc.map((t) =>
    t.clip === 'fists_grz_attack_rapid_combo_all'
      ? {
          ...t,
          draw: n3,
          overhead: !0,
          landAtContact: !0,
        }
      : t3(t),
  ),
  et = Ho(
    {
      ...qc,
      skills: skills2,
      audio: p3,
    },
    'fists_',
  ),
  Mw = {
    id: 'fists',
    name: '拳套',
    impact: r3,
    impactAudio: d3,
    speed: 6.8,
    range: 3.2,
    moves: {
      attack: et('coolhandtohand_combod', [22, 23, 39], {
        description: 'Step through three hooks and burst outward on the last.',
        cooldown: 0,
        approach: 2.1,
        strafe: 2.6,
        steps: [0, 0.39, 0.82],
        air: et('grz_skill_k', [44], {
          steps: [0],
          sourceClip: 'fists_grz_jump_attack_1',
          approach: 2.6,
        }),
      }),
      arc: et('grz_skill_d', [86], {
        approach: 7.6,
      }),
      sky: et('grz_skill_c', [75], {
        approach: 3,
        lift: 2.1,
        launch: !0,
      }),
      lastLight: et('grz_skill_q', [25, 28, 30, 64], {
        approach: 3,
        pursue: 3.6,
        description: 'Strike in two quick pairs and bring lightning down on the final blow.',
      }),
      undertow: et('charge_attack_sequence', [151], {
        approach: 2,
        range: 4.2,
        strain: 0.25,
        description: 'Gather power in one fist and release a close-range burst.',
        air: et('charge_air_attack_sequence', [156], {
          approach: 3.8,
          lift: 1.4,
          range: 4.3,
          strain: 0.22,
          description: 'Gather lightning in midair and punch down through the target.',
        }),
      }),
      ult: et('grz_attack_rapid_combo_all', [20, 20, 23, 23, 24, 25, 28, 132], {
        duration: 4.88,
        air: et('air_combo', [45, 45, 52, 131], {
          duration: 2.5,
          description: 'Strike four times from the air and send a coiling dragon through the target.',
        }),
      }),
    },
  },
  kw = [
    et('grz_skill_a', [103], {
      approach: 3.8,
      strain: 0.17,
      description: 'Step forward and crack the ground with one heavy blow.',
    }),
    et('grz_skill_b', [62], {
      approach: 2.2,
    }),
    et('grz_skill_e', [26, 29, 56], {
      approach: 3.3,
      range: 4.2,
      description: 'Land three quick blows and raise a whirlwind.',
    }),
    et('grz_skill_f', [35, 56], {
      approach: 2.4,
      protection: {
        easy: 0.45,
        hard: 0.24,
      },
      description: 'Answer an incoming swing with a quick punch and a crossing blow.',
    }),
    et('grz_skill_g', [77], {
      approach: 5.7,
      strain: 0.11,
      description: 'Rush in low and split the ground on impact.',
    }),
    et('grz_skill_h', [39, 110], {
      range: 4,
      approach: 2.9,
      description: 'Land a quick opening blow, then wind up for a lightning strike.',
    }),
    et('grz_skill_i', [46, 82], {
      approach: 3,
      lift: 1.3,
      description: 'Wind up for a rising punch and follow with a close burst.',
    }),
    et('grz_skill_j', [77], {
      range: 4,
      description: 'Throw a broad hook from a standing position.',
    }),
    et('grz_skill_k', [50], {
      approach: 2.7,
    }),
    et('grz_skill_l', [64], {
      range: 5.7,
    }),
    et('grz_skill_m', [65], {
      lift: 1,
      range: 3.3,
    }),
    et('grz_skill_n', [34, 58], {
      approach: 2.5,
      description: 'Follow a short punch with a crossing blow that bursts outward.',
    }),
    et('grz_skill_o', [32, 53], {
      strafe: 2.7,
      description: 'Lead with a jab and follow with a sweeping punch.',
    }),
    et('grz_skill_p', [37, 77], {
      approach: 4.6,
      range: 4.3,
      description: 'Advance with two palm blows. The second raises a whirlwind.',
    }),
    et('grz_skill_r', [98], {
      approach: 2.2,
      strain: 0.24,
    }),
    et('coolhandtohand_skill01', [38, 43, 94], {
      approach: 3.8,
      pursue: 3,
      strain: 0.21,
      description: 'Advance with three palm strikes and split the ground on the last.',
    }),
    et('combo_01', [22, 22, 25, 29, 67], {
      approach: 5.2,
      pursue: 3,
      description: 'Pursue the target through five punches and finish with an explosive blow.',
    }),
    et('combo_02', [27, 28, 30, 32, 35, 72], {
      approach: 6.7,
      pursue: 4.3,
      description: 'Pursue the target with rising hooks and call down lightning on the last blow.',
    }),
    et('combo_03', [24, 25, 27, 29, 31, 78], {
      approach: 5,
      pursue: 3.9,
      strain: 0.19,
    }),
    et('combo_04', [29, 34, 40, 115], {
      approach: 3.6,
      pursue: 3.5,
      strain: 0.26,
    }),
    et('combo_05_all', [62, 92], {
      approach: 8.2,
      range: 4.2,
      description: 'Rush the target with a flurry of punches and end the rush in a whirlwind.',
    }),
    et('coolhandtohand_comboa', [25, 26, 48], {
      range: 3.1,
    }),
    et('coolhandtohand_combob', [26, 29, 51], {
      approach: 2,
      range: 4.1,
    }),
    et('coolhandtohand_comboc', [39, 87], {
      approach: 2,
      range: 5.1,
    }),
    et('coolhandtohand_comboe', [29, 35, 57], {
      approach: 3.1,
      lift: 1,
    }),
    et('dynamichandv1_combo_a', [30, 32, 38, 72], {
      approach: 4.6,
      pursue: 3.4,
      strain: 0.18,
      description: 'Drive forward through four punches and break the ground on the last.',
    }),
    et('dynamichandv1_combo_b', [28, 55], {
      strafe: 2.1,
      description: 'Punish a missed swing with a quick jab and cross.',
    }),
    et('dynamichandv1_combo_c', [84], {
      approach: 2.7,
      lift: 1.2,
      description: 'Start a whirlwind with one quick rising jab.',
    }),
    et('dynamichandv1_combo_d', [76], {
      lift: 1.3,
      range: 3,
    }),
    et('dynamichandv1_combo_e', [26, 30, 35, 57], {
      approach: 2.7,
      range: 4.2,
      description: 'Open with a jab and work toward a wide crossing punch.',
    }),
    et('dynamichandv2_combo_a', [26, 29, 32, 34, 68], {
      approach: 4.3,
      pursue: 3.3,
      description: 'Keep the target in front through five punches, ending with a heavy straight.',
    }),
    et('dynamichandv2_combo_b', [36, 41, 72], {
      approach: 3.5,
      strain: 0.22,
      description: 'Follow a slow opening punch with two heavier blows.',
    }),
    et('dynamichandv2_combo_c', [26, 27, 29, 31, 32, 63], {
      approach: 3.8,
      pursue: 3.2,
      range: 4.1,
      description: 'Turn through six blows and call down lightning on the last.',
    }),
    et('grz_attack_3combo_all', [42, 69], {
      approach: 2.9,
      strain: 0.16,
      description: 'Drive forward with body blows that crack the floor.',
    }),
    et('grz_attack_4combo_all', [26, 29, 35, 64], {
      approach: 5.8,
      pursue: 4,
    }),
    et('grz_attack_5combo_a_all', [26, 28, 33, 65], {
      approach: 5.1,
      range: 4.5,
      description: 'Rush in with a flurry of punches and turn the final blow into a whirlwind.',
    }),
    et('grz_attack_5combo_b_all', [19, 20, 21, 22, 23, 25, 27, 72], {
      approach: 4.4,
      pursue: 4.8,
      description: 'Stay on the target through a long rush of eight punches.',
    }),
    et('grz_attack_5combo_c_all', [32, 36, 76], {
      approach: 2.6,
      range: 4.2,
      strain: 0.15,
    }),
    et('grz_attack_gauntlet_3combo_a_all', [31, 34, 64], {
      approach: 4.3,
      pursue: 3.1,
      description: 'Press forward with three gauntlet blows, ending with a straight punch.',
    }),
    et('grz_attack_gauntlet_3combo_b_all', [30, 33, 60], {
      approach: 3.4,
      strain: 0.12,
      description: 'Open with a quick gauntlet strike and finish with two heavier blows.',
    }),
    et('grz_rage_mode', [0], {
      support: 'power',
    }),
    as(et),
  ]

export { Mw, kw }
