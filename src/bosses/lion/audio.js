/** @import { LionContext, LionBoss, LionMixer, CuePlayer, HuntState, Attack, Reaction, Grab } from '../../combat/lion.ts' */
/** @import { Camera } from 'three' */
/** @typedef {(pan:number, gain:number)=>void} FollowCue */
// 脚步、咆哮与命中反馈。
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as PlatformTypes from '../../../types/platform.ts' */
import { m as me } from '../../scenes/environment.js'
import { seededRandom } from '../../core/random.ts'
import { foleyUrl, stoneSamples } from '../../audio/mixer.js'
import { clamp as clampRef, q as TAU } from '../../animation/idle.ts'
import { Zo, $t } from './camera.js'

var Il = Object.fromEntries(
    /** @type {Record<string,import("../../combat/lion.ts").SoundCue>} */
    Object.entries($t).map(([s, t]) => [
      s,
      {
        gap: t.gap,
        layers: [/** @type {import("../../combat/lion.ts").Layer} */ ([t.bank, t.gain, 1, 0.034])],
        call: t,
      },
    ]),
  ),
  /** @type {Record<string,import("../../combat/lion.ts").SoundCue>} */
  tr = {
    ...Il,
    pad: {
      gap: 44,
      layers: [
        ['stone', 0.29, 0.71, 0.1],
        ['body', 0.16, 1.87, 0.1],
      ],
    },
    landing: {
      gap: 95,
      layers: [
        ['stone', 0.59, 0.58, 0.08],
        ['body', 0.48, 1.03, 0.09],
        ['land', 0.98, 0.58, 0.07, 0.1],
        ['dash', 0.32, 0.72, 0.07],
      ],
    },
    skid: {
      gap: 139,
      layers: [['grit', 0.2, 0.92, 0.13]],
    },
    scuff: {
      gap: 290,
      layers: [
        ['grit', 0.29, 1.09, 0.11],
        ['stone', 0.18, 0.75, 0.08],
      ],
    },
    brace: {
      gap: 370,
      layers: [
        ['grit', 0.34, 0.77, 0.1],
        ['stone', 0.29, 0.61, 0.08],
        ['land', 0.55, 0.66, 0.06, 0.09],
      ],
    },
    breath: {
      gap: 940,
      yields: $t.growl,
      layers: [['breath', 0.16, 1, 0.06]],
    },
    swat: {
      gap: 155,
      layers: [
        ['wind', 0.49, 1.26, 0.1],
        ['dash', 0.42, 1.29, 0.08, 0.06],
      ],
    },
    rush: {
      gap: 350,
      layers: [
        ['wind', 0.54, 0.76, 0.04],
        ['dash', 0.48, 0.76, 0.05],
      ],
    },
    lunge: {
      gap: 500,
      layers: [
        ['bk_leap', 0.46, 0.92, 0.11],
        ['wind', 0.39, 0.97, 0.07],
      ],
    },
    draw: {
      gap: 440,
      layers: [
        ['boss_swing', 0.36, 1.01, 0.09],
        ['prism', 0.21, 0.84, 0.06],
      ],
    },
    paw: {
      gap: 100,
      layers: [
        ['land', 0.56, 0.71, 0.055],
        ['stone', 0.095, 0.64, 0.05],
      ],
    },
    clamp: {
      gap: 350,
      priority: !0,
      layers: [
        ['body', 0.54, 1.39, 0.09],
        ['armor_ring', 0.19, 0.84, 0.11],
        ['grit', 0.31, 1.12, 0.07],
      ],
    },
    wrench: {
      gap: 115,
      priority: !0,
      layers: [
        ['wind', 0.45, 1.47, 0.13],
        ['grit', 0.29, 0.9, 0.21],
        ['body', 0.18, 1.81, 0.11],
      ],
    },
    fling: {
      gap: 450,
      resonant: !0,
      priority: !0,
      layers: [
        ['wind', 0.83, 0.66, 0.04],
        ['dash', 0.72, 0.71, 0.05, 0.09],
        ['armor_ring', 0.1, 1.14, 0.08],
      ],
    },
    slam: {
      gap: 450,
      resonant: !0,
      priority: !0,
      duck: {
        hold: 0.37,
        duck: 0.44,
      },
      layers: [
        ['body', 0.82, 0.96, 0.04],
        ['bk_slam', 0.48, 0.86, 0.07, 0.013],
        ['land', 0.93, 0.64, 0.07, 0.11],
        ['stone', 0.46, 0.71, 0.09],
        ['hero_hurt', 0.36, 0.94, 0.06],
      ],
    },
    body: {
      gap: 54,
      priority: !0,
      layers: [
        ['body', 0.46, 1.34, 0.088],
        ['grit', 0.32, 0.87, 0.18],
        ['stone', 0.41, 0.94, 0.16],
      ],
    },
    bounce: {
      gap: 260,
      priority: !0,
      layers: [
        ['body', 0.31, 1.58, 0.08],
        ['grit', 0.44, 0.65, 0.06],
        ['stone', 0.36, 0.86, 0.1],
      ],
    },
    crush: {
      gap: 230,
      resonant: !0,
      layers: [
        ['body', 0.41, 1.13, 0.06],
        ['bk_slam', 0.3, 0.87, 0.07, 0.02],
        ['land', 0.68, 0.62, 0.11, 0.079],
        ['armor_ring', 0.11, 0.71, 0.09],
      ],
    },
    collapse: {
      gap: 800,
      resonant: !0,
      layers: [
        ['body', 0.73, 0.79, 0.04],
        ['land', 0.91, 0.54, 0.04, 0.08],
        ['stone', 0.47, 0.62, 0.11],
        ['grit', 0.28, 0.73, 0.05],
      ],
    },
    land: {
      gap: 240,
      resonant: !0,
      layers: [
        ['body', 0.52, 1.02, 0.04],
        ['bk_slam', 0.46, 1.01],
        ['land', 0.8, 0.83, 0.06, 0.1],
      ],
    },
    charge: {
      gap: 770,
      resonant: !0,
      layers: [['sk_trinity_charge', 0.27, 0.93, 0]],
    },
    flood: {
      gap: 590,
      resonant: !0,
      layers: [
        ['nova', 0.65, 0.92, 0.04],
        ['sk_trinity_slam', 0.53, 1.06],
        ['armor_ring', 0.15, 0.73],
      ],
    },
  }
var Tt = 22050,
  er = {
    growl: 1.43,
    snarl: 0.72,
    breath: 0.77,
    grit: 0.21,
    body: 0.48,
  }
function Zt(/** @type {number} */ s, /** @type {number} */ t) {
  let n = Math.exp((-Math.PI * t) / Tt),
    e = 1 - n,
    i = 2 * n * Math.cos((TAU * s) / Tt),
    o = 0,
    r = 0,
    a = 0
  return (/** @type {number} */ c) => {
    let l = e * (c - a) + i * o - n ** 2 * r
    return ((a = c), (r = o), (o = l), o)
  }
}
/** @param {()=>number} t */
function Fl(/** @type {Float32Array} */ s, t) {
  let n = 0.95 + t() * 0.1,
    e = Zt(83 * n, 109),
    i = Zt(728 * n, 831),
    o = Zt(2193 * n, 1252),
    angle = 0,
    a = 0
  for (let index = 0; index < s.length; index++) {
    let l = index / Tt,
      h = t() * 2 - 1,
      d = Math.exp(-l * 42),
      u = (46 + 124 * d + 43 * Math.exp(-l * 10)) * n
    angle += (TAU * u) / Tt
    let f = Math.sin(angle) + 0.37 * Math.sin(angle * 2.18) + 0.23 * Math.sin(angle * 3.7)
    ;((a *= 0.994), t() < 0.0017 && (a += t()))
    let m = i(h) * d * 2.7 + o(h) * (d + a * 0.29),
      g = (f * 0.73 + 4.2 * e(h)) * Math.exp(-l * 10.8),
      y = clampRef(l / 0.002) * clampRef((s.length - index - 1) / 810)
    s[index] = 0.92 * y * Math.tanh(g + m)
  }
}
function Tl(/** @type {AudioContext} */ s, /** @type {string} */ t, /** @type {number} */ n) {
  let e = er[/** @type {keyof typeof er} */ (t)],
    i = seededRandom(11719 + 301 * n + 83 * Math.round(e * Tt)),
    buffer = s.createBuffer(1, Math.ceil(Tt * e), Tt),
    channelData = buffer.getChannelData(0)
  if (t === 'body') return (Fl(channelData, i), buffer)
  let a = t === 'grit',
    c = t === 'breath',
    l = t === 'snarl',
    h = (0.83 + i() * 0.12) * (l ? 1.17 : 1),
    d = Zt(154 * h, 126),
    u = Zt(443 * h, 207),
    f = Zt(938 * h, 381),
    m = Zt(2310 * h, 1310),
    g = 0,
    y = 1,
    w = 0,
    v = 0,
    b = 0,
    M = 0,
    z = 0
  for (let index = 0; index < channelData.length; index++) {
    let x = index / Tt,
      C = index / (channelData.length - 1),
      B = i() * 2 - 1
    w += 0.026 * (B - w)
    let sine = Math.sin(Math.PI * C ** 0.81)
    b += (B - b) * 0.0019
    let k = (22 + 42 * sine + 9 * Math.sin(x * 34) + 140 * b) * h * y
    ;((g += k / Tt), g >= 1 && ((g -= 1), (y = 0.73 + 0.65 * i()), (z = 0.75 + 0.79 * i())))
    let P = B * (0.9 + 0.5 * Math.sin(TAU * g))
    M += (Math.exp(-g * 14) * z - M) * 0.24
    let E = c || a ? B : (M * sine + 0.28) * P * 3.5 + (M - 0.07) * 0.42,
      F = d(E),
      T = u(E),
      I = f(E),
      W = m(P),
      q = a
        ? (0.71 * W + I + 0.58 * T + 0.42 * F) * (0.4 + 3.8 * Math.abs(w))
        : c
          ? 2.8 * F + 0.77 * T + 0.28 * I + 0.075 * W
          : 2.6 * F + 1.6 * T + I * 0.37 * sine + 0.05 * W,
      G =
        clampRef(x / (a ? 0.006 : l ? 0.062 : c ? 0.145 : 0.23)) *
        (1 - C) *
        (0.31 + 1.36 * sine) *
        (0.72 + 0.39 * w + (c ? 4.4 : 2.4) * b)
    ;((channelData[index] = G * Math.tanh(q * 1.72)), (v = Math.max(v, Math.abs(channelData[index]))))
  }
  for (let index2 = 0; index2 < channelData.length; index2++) channelData[index2] *= 0.9 / v
  return buffer
}
function nr(/** @type {AudioContext} */ s, /** @type {string} */ t) {
  if (!Object.hasOwn(er, t)) return
  /** @type {AudioBuffer[]} */
  let n = []
  return {
    count: 3,
    previous: -1,
    take: (/** @type {number} */ e) => (n[e] ??= Tl(s, t, e)),
  }
}
/** @param {CuePlayer} s @param {FollowCue} [t] */
function sr(s, t, n = !1) {
  let e = n ? Zo(b) : null,
    i = 1,
    o = 0,
    /** @type {HuntState} */
    r,
    /** @type {Attack|null} */
    a,
    /** @type {boolean} */ c,
    /** @type {boolean} */ l,
    /** @type {LionBoss|null} */
    h,
    /** @type {number} */
    d,
    /** @type {Reaction|null} */
    u,
    /** @type {Attack} */
    f,
    /** @type {LionBoss} */
    m,
    /** @type {number} */ g,
    /** @type {Attack} */
    y,
    /** @type {Grab} */
    w,
    /** @type {Grab} */
    v
  /** @param {LionContext} B */
  function b(/** @type {string} */ x, /** @type {IdleTypes.PlanarPoint} */ position2, B, S = 1, k = 1) {
    let P = position2.x - B.player.x,
      E = position2.z - B.player.z,
      magnitude = Math.hypot(P, E),
      T = (0.81 * (P * i + E * o)) / Math.max(5.7, magnitude),
      I = 1 / (1 + (magnitude / 12.5) ** 2)
    s(x, T, S * I, k)
  }
  /** @param {LionContext} B */
  function M(/** @type {string} */ x, /** @type {IdleTypes.PlanarPoint} */ position2, B, /** @type {number} */ S) {
    if (B.phase === 'fight' && !(e && x === 'wound')) {
      if (e && x === 'landing') return b('marble', position2, B, S)
      if (x === 'pad' || x === 'landing' || x === 'skid' || x === 'scuff' || x === 'brace')
        b(x, position2, B, S, 1.08 - 0.14 * S)
      else if (x === 'wound') {
        let { reaction } = B.boss
        if (
          S < 0.64 ||
          B.grab ||
          B.attack?.retaliation ||
          (reaction?.broken && (reaction === u || reaction.duration - reaction.age < 0.4)) ||
          (!reaction?.broken && B.predator?.provoked && Math.hypot(position2.x - B.player.x, position2.z - B.player.z) < 4.2)
        )
          return
        ;((u = reaction), b('wound', position2, B, 0.54 + 0.65 * S, 1.21 - 0.29 * S))
      } else if (x === 'ambush' || (x === 'tell' && B.hunt))
        B.attack?.kind === 'pounce'
          ? b('lunge', position2, B, 1.04)
          : B.attack?.kind === 'rush' && b('draw', position2, B, 0.76, 1.13)
      else if (x === 'tell') {
        let k = B.attack?.flood || B.attack?.gate || /** @type {number} */ (B.attack?.wind) > 1.46
        ;(b(k ? 'roar' : 'growl', position2, B, k ? 1.24 : 1.02),
          me.has(/** @type {string} */ (B.attack?.key)) ? b('lunge', position2, B, 1.1, 0.89) : k || b('draw', position2, B, 0.86))
      } else x === 'roar' ? b('roar', position2, B, 1.18) : x === 'evade' && s(x)
    }
  }
  /** @param {LionContext} B */
  function z(/** @type {string} */ x, /** @type {IdleTypes.PlanarPoint} */ position2, B, S = 1) {
    let { player, grab, boss } = B,
      F = (position2.x - player.x) * i + (position2.z - player.z) * o,
      T = x === 'wrench' ? (grab?.shake ?? 0) : 0,
      angle = x === 'fling' ? (grab?.yaw ?? boss.yaw) : 0,
      W = T * (i * Math.cos(boss.yaw) - o * Math.sin(boss.yaw)),
      q = x === 'fling' ? i * Math.sin(angle) + o * Math.cos(angle) : 0,
      N = clampRef(0.31 * F + 0.36 * W + 0.32 * q, -0.66, 0.66),
      G = x === 'body' ? 1.31 - 0.41 * S : 1.13 - 0.13 * S,
      Y = x === 'body' ? S ** 0.72 : S
    s(x, N, Y, G)
  }
  /** @param {LionContext} x @param {Camera} [B] */
  function A(x, /** @type {number} */ C, B) {
    let { boss, attack: attack2, hunt } = x
    if (x.phase !== 'fight' || !C) return
    ;(B && ((i = B.matrixWorld.elements[0]), (o = B.matrixWorld.elements[2])), e?.update(x))
    let reaction = boss.reaction
    if (attack2?.retaliation && f !== attack2) {
      f = attack2
      let N = reaction?.broken || /** @type {number} */ (reaction?.power) > 0.7
      m !== boss || (N && x.time - g > 4.1)
        ? ((m = boss), (g = x.time), b('rage', boss, x, 1, attack2.kind === 'bite' ? 0.94 : 1.035))
        : attack2.kind === 'bite'
          ? ((y = attack2), b('bite', boss, x, 1.11, N ? 0.89 : 1.03))
          : b('snarl', boss, x, 1.09, N ? 0.91 : 1.04)
    }
    let { grab } = x
    if (grab) {
      if (
        (grab.age >= grab.release - 0.09 && v !== grab
          ? ((v = grab), b('roar', boss, x, 1.02, 1.1))
          : grab.age >= 0.43 &&
            grab.age < grab.release - 0.44 &&
            w !== grab &&
            y !== attack2 &&
            ((w = grab), b('bite', boss, x, 1.05, 0.91)),
        t && grab.age >= grab.release)
      ) {
        let N = boss.x - x.player.x,
          G = boss.z - x.player.z,
          magnitude = Math.hypot(N, G),
          L = (0.71 * (N * i + G * o)) / Math.max(5.7, magnitude),
          ut = 1 / (1 + (magnitude / 10.2) ** 2)
        ;/** @type {FollowCue} */ (t)(L, ut)
      }
      return
    }
    if (
      ((!reaction?.broken || reaction.age < 0) && (h = null),
      !attack2?.retaliation &&
        !x.predator?.provoked &&
        reaction?.broken &&
        reaction.age >= reaction.duration - 0.2 &&
        reaction.age < reaction.duration &&
        (h !== boss || d !== reaction.serial) &&
        ((h = boss), (d = reaction.serial), b('snarl', boss, x, 0.73 + 0.39 * reaction.power, 0.91 + 0.08 * reaction.power)),
      !hunt)
    )
      return
    let T = clampRef(hunt.effort),
      I = Math.cos(boss.gait.breath ?? 0) < 0
    if ((r !== hunt && ((r = hunt), (c = I), (l = !1), (a = null)), reaction && !attack2?.retaliation)) {
      c = I
      return
    }
    if (
      (hunt.mode === 'chase' && !l && boss.speed > 3.6 && (b('growl', boss, x, 0.87 + 0.36 * T), (l = !0)),
      hunt.mode !== 'chase' && (l = !1),
      !attack2 && !c && I && !boss.recovery?.interrupted && b('breath', boss, x, 0.32 + 0.79 * T, 0.86 + 0.36 * T),
      (c = I),
      !attack2 || a === attack2)
    )
      return
    let W = /** @type {Attack} */ (attack2).wind - /** @type {Attack} */ (attack2).elapsed,
      q = /** @type {Attack} */ (attack2).kind === 'pounce' ? /** @type {Attack} */ (attack2).airTime : /** @type {Attack} */ (attack2).kind === 'swipe' ? 0.09 : 0.17
    W > q ||
      ((a = attack2),
      /** @type {Attack} */ (attack2).retaliation ||
        (/** @type {Attack} */ (attack2).kind === 'bite'
          ? ((y = /** @type {Attack} */ (attack2)), b('bite', boss, x, 1, 1.06))
          : b('snarl', boss, x, 1, /** @type {Attack} */ (attack2).kind === 'pounce' ? 0.91 : /** @type {Attack} */ (attack2).kind === 'rush' ? 0.98 : 1.07)),
      !e && (/** @type {Attack} */ (attack2).kind === 'swipe' ? b('swat', boss, x) : /** @type {Attack} */ (attack2).kind === 'rush' && b('rush', boss, x)))
  }
  return {
    hunt: M,
    update: A,
    contact: z,
    resolve: e?.resolve,
  }
}
function Pl(/** @type {AudioContext} */ s) {
  let sampleRate = s.sampleRate,
    n = seededRandom(203111),
    buffer = s.createBuffer(2, Math.ceil(0.93 * sampleRate), sampleRate)
  for (let index = 0; index < 2; index++) {
    let channelData = buffer.getChannelData(index),
      r = index ? [0.049, 0.072, 0.119] : [0.038, 0.085, 0.106],
      a = 0
    for (let c = Math.ceil(0.054 * sampleRate); c < channelData.length; c++) {
      let l = c / sampleRate - 0.054
      ;((a += (n() * 2 - 1 - a) * 0.33), (channelData[c] = a * 0.0056 * Math.sqrt(48e3 / sampleRate) * Math.exp(-l * 7.4)))
    }
    for (let [c, l] of r.entries()) channelData[Math.floor(l * sampleRate)] += 0.124 * (-0.73) ** c
  }
  return buffer
}
/** @param {AudioNode} t */
function _l(/** @type {AudioContext} */ s, t) {
  if (!s.createWaveShaper || !s.createBiquadFilter) return
  let waveShaper = s.createWaveShaper()
  waveShaper.curve = Float32Array.from(
    {
      length: 1025,
    },
    (i, o) => 0.24 * Math.tanh((o / 512 - 1) * 4.8),
  )
  let biquadFilter = s.createBiquadFilter()
  return ((biquadFilter.type = 'highpass'), (biquadFilter.frequency.value = 255), (biquadFilter.Q.value = 0.68), waveShaper.connect(biquadFilter).connect(t), waveShaper)
}
/** @param {AudioNode} t */
function ir(/** @type {AudioContext} */ s, t) {
  let n = _l(s, t),
    buffer = /** @type {Partial<AudioContext>} */ (s).createConvolver ? Pl(s) : null,
    /** @type {ConvolverNode|null} */
    i
  /** @param {AudioNode} a @param {boolean} c @param {boolean} l */
  function o(a, c, l) {
    ;(a.connect(t),
      c && n && a.connect(n),
      !(!buffer || !(c || l)) &&
        (i || ((i = s.createConvolver()), (i.normalize = !1), (i.buffer = buffer), i.connect(t)), a.connect(i)))
  }
  function r() {
    ;(i?.disconnect(), (i = null))
  }
  return {
    route: o,
    reset: r,
  }
}
var or = {
  stone: stoneSamples,
  bell: [foleyUrl('bell')],
  arrival: [foleyUrl('arrival')],
}
var ar = {
  wind: 2,
  prism: 1,
  nova: 1,
}
/** @param {ReturnType<typeof ir>} t */
function Rl(/** @type {LionMixer} */ s, t) {
  /** @type {Map<string,{node:GainNode;channel:string; vocal:boolean;resonant:boolean}>} */
  let map = new Map(),
    e = (/** @type {string} */ a) => (a === 'voices' && !s.speech ? 0 : s.levels[a])
  /** @param {AudioNode} a @param {boolean} vocal @param {boolean} resonant */
  function i(a, vocal, resonant, /** @type {string} */ channel) {
    let d = vocal ? 'call' : resonant ? 'impact' : channel,
      u = map.get(d)
    if (!u) {
      let gain = s.ctx.createGain()
      ;((gain.gain.value = e(channel)),
        t.route(gain, vocal, resonant),
        (u = {
          node: gain,
          channel,
          vocal,
          resonant,
        }),
        map.set(d, u))
    }
    a.connect(u.node)
  }
  function o() {
    let a = !1
    for (let [c, l] of map) {
      let h = e(l.channel)
      ;(s.setGain(l.node, h, !1), !h && (map.delete(c), (l.vocal || l.resonant) && (a = !0)))
    }
    if ((s.ducking && !e(s.ducking) && s.duck(null), !!a)) {
      t.reset()
      for (let { node, vocal, resonant } of map.values())
        (!vocal && !resonant) || (node.disconnect(), t.route(node, vocal, resonant))
    }
  }
  function r() {
    for (let { node } of map.values()) node.disconnect()
    ;(map.clear(), t.reset())
  }
  return {
    route: i,
    applyLevels: o,
    reset: r,
  }
}

export { tr, nr, sr, ir, or, ar, Rl }
