// 通用动作音效。根据片段名稳定选择音色，按命中、接触与脚步时序投放。
import { cueCounts, cueFiles } from '../labels.js'

/** @import * as Wm from './contracts.ts' */
var /** @type {Record<string,number>} */ i4 = {
    'hit_hero_1.mp3': 0.05,
    'hit_hero_2.mp3': 0.061,
    'hit_hero_3.mp3': 0.144,
    'hit_boss_heavy_2.mp3': 0.21,
    'hero_swing_heavy_1.mp3': 0.17,
    'hero_swing_heavy_2.mp3': 0.125,
    'land_1.mp3': 0.108,
    'land_2.mp3': 0.086,
  },
  /** @type {Record<string,number>} */
  Za = {
    bk_leap: 0.17,
    block: 0.046,
    sk_trinity_cut: 0.145,
    hero_swing: 0.197,
    'hit_boss_heavy_1.mp3': 0.128,
    'hit_boss_heavy_2.mp3': 0.107,
  }
/** @param {(at:number, cue:string, strength:number, rate?:number, pan?:number)=> void} t @param {string | undefined} o @param {boolean | undefined} s */
function l4(t, o, s) {
  switch (o) {
    case 'rally':
      ;(t(0, 'sk_trinity_charge', 0.23, 1.27), t(0.07, 'surge', 0.23, 1.25), t(0.17, 'surge', 0.19, 1.5))
      return
    case 'ward':
      ;(t(0, 'land', 0.34, 0.84), t(0.035, 'surge', 0.19, 1.5))
      return
    case 'bash':
      ;(t(0.016, 'hit_hero', 0.39, 0.88), t(0.058, 'depth', 0.32, 0.7))
      return
    case 'slam':
    case 'rift':
      ;(t(0, 'bk_slam', 0.25, 0.93), t(0.048, 'stone', 0.37, 0.97), t(0.181, 'depth', 0.26, 0.68))
      return
    case 'storm':
      ;(t(0, 'spark', 0.37, 0.96),
        t(s ? 0.063 : 0.137, 'spark', 0.28, 1.29, -0.41),
        t(s ? 0.126 : 0.274, 'nova', 0.29, 0.84, 0.39))
      return
    case 'nova':
      ;(t(0.025, 'nova', 0.43, 0.83), t(0.119, 'surge', 0.16, 0.73))
      return
    case 'cyclone':
      ;(t(0.014, 'sk_spin', 0.21, 1.19),
        t(0.193, 'wind', 0.33, 0.72, -0.38),
        t(0.395, 'wind', 0.24, 0.66, 0.38))
      return
    case 'volley':
      ;(t(0.033, 'string', 0.23, 1.22, -0.47), t(0.066, 'string', 0.19, 1.42, 0.47))
      return
    case 'barrage':
      ;(t(0.054, 'pulse', 0.25, 1.31, -0.27), t(0.108, 'pulse', 0.18, 0.95, 0.27))
      return
    case 'flare':
      ;(t(0.034, 'spark', 0.24, 1.19), t(0.096, 'surge', 0.17, 1.47))
      return
    case 'lance':
      ;(t(0.013, 'spark', 0.29, 1.36), t(0.043, 'wind', 0.26, 1.55, 0.38))
      return
    case 'crescent':
      ;(t(0.037, 'sk_trinity_cut', 0.29, 1.03), t(0.094, 'wind', 0.23, 1.17, -0.41))
      return
    case 'slash':
      t(0.029, 'wind', 0.21, 1.33)
  }
}
/** @type {(cue: Wm.Timing, end: number, rate?: number) => number} */
function Uu(t, o, rate = t.rate) {
  let e = Math.min(o - t.offset, t.gate ?? 1 / 0) / rate
  return t.sync ? e : Math.min(e, 1.27)
}
/** @type {(skill: Wm.Motion & {voice: Wm.Voice}, onBeat?: (index: number, cues: Wm.Timing[], contact: number, tail: Wm.Timing[]) => void) => Wm.Score} */
function Qa(t, o) {
  let { clip, hits, contacts = hits, charge, voice } = t,
    a = voice.pattern?.(clip),
    /** @type {Wm.Timing[]} */
    l = [],
    i = 0
  for (let clipItem of clip) i = (Math.imul(i, 31) + clipItem.charCodeAt(0)) >>> 0
  let pitch = voice.pitch * (1 + ((i % 151) - 75) * 0.001),
    p = 0
  /** @param {number} u @param {string} f @param {number} level */
  function h(u, f, level, rate = 1, pan = 0, impact = !1) {
    let w = f === 'hit_hero' ? p++ : l.length,
      y = /** @type {string | undefined} */ (cueCounts[f] && cueFiles(f)[(i + w) % cueCounts[f]]),
      gate = Za[/** @type {string} */ (y)] ?? Za[f]
    l.push({
      at: Math.max(0, u),
      name: y ?? f,
      offset: i4[/** @type {string} */ (y)] ?? 0,
      gate,
      level,
      rate,
      pan,
      impact,
    })
  }
  for (let u of a?.cues ?? []) h(...u)
  charge && h(0.032, 'sk_trinity_charge', 0.16, pitch * 1.11)
  for (let [u, f] of contacts.entries()) {
    let m = l.length,
      _ = u === hits.length - 1,
      g = f > hits[u] && (t.ranged || t.shots?.includes(u)),
      b = a?.contacts[u] ?? t.beats?.[u] ?? t.style,
      w = b === 'ward' || b === 'bash',
      y = b === 'rally',
      V = u > 0 && hits[u] - hits[u - 1] < 0.28,
      S = _ ? 1 : V ? 0.53 : 0.72,
      L = pitch * (1 + (((i + u * 73) % 9) - 4) * 0.021) * (_ ? 0.949 : 1.04),
      Z = (u % 2 ? -1 : 1) * (_ ? 0.113 : 0.283),
      Q = V ? 0.096 : 0.172
    ;(h(hits[u] - Q, 'wind', 0.27 * S, (0.132 / Q) * L, -Z),
      V || h(hits[u] - 0.206, voice.swing, 0.31 * S, L, -Z),
      g && h(hits[u], /** @type {string} */ (voice.shot), 0.57 * S, L, -Z))
    let j = w ? 'block' : y ? 'surge' : voice.hit
    ;(h(f, j, (w ? 0.31 : 0.43) * S, w ? 0.74 * L : L, Z),
      h(f, 'depth', (y ? 0.21 : 0.5) * S, Math.sqrt(L), 0, !0))
    let P = l.length
    ;(!y && voice.edge !== 'depth' && h(f, voice.edge, 0.27 * S, L, Z),
      l4(
        (A, F, H, G = 1, J = Z) => {
          h(f + A, F, H * S, G * Math.sqrt(L), J)
        },
        b,
        g,
      ),
      o?.(u, l.slice(m), f, l.slice(P)))
  }
  return (
    t.soundLayers && l.push(...t.soundLayers(t)),
    {
      cues: l.sort((u, f) => u.at - f.at),
      pitch,
      charge,
    }
  )
}
/** @type {(skill: Wm.Motion, score: Wm.Score, sections?: {cues: Wm.Timing[]}[]) => Wm.Advance} */
function P1(t, o, s) {
  return function (battle, position, c, time) {
    let { section = 0, cursor = 0 } = c,
      { cues } = s?.[section] ?? o,
      cursor2 = cursor
    for (; cursor2 < cues.length && cues[cursor2].at <= time;) cursor2++
    cursor !== cursor2 &&
      ((c.cursor = cursor2),
      battle.emit('skillAudio', position, position.x, position.y, position.z, {
        technique: t.clip,
        section,
        from: cursor,
        to: cursor2,
        time,
      }))
  }
}
/** @type {Wm.AudioFactory} */
function wn(t, voice, s) {
  let e = t.contacts ?? t.hits,
    /** @type {Wm.Section[] | undefined} */
    n = s?.map(() => ({
      cues: [],
    })),
    /** @type {Map<Wm.Timing, Wm.Section> | undefined} */
    r = s && new Map(),
    c = /** @param {number} _ */ (_) => /** @type {Wm.Section[]} */ (n)[/** @type {readonly number[]} */ (s).findLastIndex((g) => g <= _)],
    a = /** @param {number} _ @param {Wm.Timing[]} g @param {number} b */ (_, g, b) => {
      let w = c(b)
      w.last = b
      for (let y of g) /** @type {Map<Wm.Timing,Wm.Section>} */ (r).set(y, w)
    },
    /** @type {Wm.Timing[][]} */
    l = [],
    /** @type {Wm.Timing[][]} */
    i = [],
    /** @type {WeakSet<Wm.Timing>} */
    weakSet = new WeakSet(),
    score = Qa(
      {
        ...t,
        voice,
      },
      (_, g, b, w) => {
        s ? a(_, g, b) : t.ranged && (l[_] = g.filter((y) => y.at >= b))
        for (let y of g) y.at >= b && weakSet.add(y)
        i[_] = w
      },
    )
  if (n) for (let cue of score.cues) (/** @type {Map<Wm.Timing,Wm.Section>} */ (r).get(cue) ?? c(cue.at)).cues.push(cue)
  let h = /** @type {number} */ (e.at(-1)),
    advance = P1(t, score, n)
  /** @param {Wm.CueSink} _ @param {Wm.Playback} g @param {Map<Wm.Timing, Wm.Timing>} [b] */
  function f(_, g, b) {
    if (g.contact != null) {
      if (b) return
      for (let L of l[g.contact]) _.play(L, Math.max(0, L.at - g.time))
      return
    }
    let w = n?.[g.section] ?? score,
      y = w.last ?? h,
      { cues } = w
    if (cues[g.from].at > y) return
    let S = g.time >= y ? cues.length : g.to
    for (let index = g.from; index < S; index++) {
      let Z = b ? b.get(cues[index]) : cues[index]
      Z && _.play(Z, Math.max(0, Z.at - g.time))
    }
  }
  /** @param {Wm.SwingVoice} _ @param {Wm.SwingVoice} [g] */
  function m(_, g) {
    let b = g ?? _,
      /** @type {Map<Wm.Timing, Wm.Timing>} */
      map = new Map()
    for (let cue2 of score.cues) {
      if (weakSet.has(cue2) || cue2.name.startsWith('hit_hero_')) continue
      let L = b.windup(cue2)
      L && map.set(cue2, L)
    }
    let y = g
        ? []
        : i.map((S) =>
            S.map((L) => ({
              ...L,
              level: L.level * 0.76,
            })),
          ),
      V = g ? g.score.cues : y.flat()
    return {
      score: {
        ...score,
        cues: [...map.values(), ...V],
      },
      play: /** @param {Wm.CueSink} S @param {Wm.Playback} L */ (S, L) => f(S, L, map),
      /** @param {Wm.CueSink} S @param {Wm.WeaponEvent} L @param {number} Z */
      contact(S, L, Z) {
        b.play(S, L, Z)
        let { index } = /** @type {Wm.WeaponEvent & {index:number}} */ (L)
        if (y[index]) for (let j of y[index]) S.play(j, j.at - e[index])
      },
    }
  }
  return {
    clip: t.clip,
    score,
    advance,
    play: f,
    swings: m,
  }
}

export { P1, wn, Uu, Qa }
