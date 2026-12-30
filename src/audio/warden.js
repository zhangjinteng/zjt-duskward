// 招式事件驱动语音与效果音，阶段变化会调整混音。增益按音频时钟平滑过渡。
import { b as S, c as w, e as q, f as A, h as C } from './playback.js'
import { outfits } from '../config/outfits.js'
import { isHero } from '../animation/idle.ts'
var p = /** @param {string} e */ (e) => 'cues/' + e + '.mp3',
  D = {
    vigil: p('ors-vigil'),
    caldera: p('ors-caldera'),
    lastToll: p('ors-last-toll'),
    fracture: p('ors-fracture'),
    quench: p('ors-quench'),
  },
  F = {
    sunrise: p('aurel-sunrise'),
  },
  /** @type {(e: import('../../types/index.ts').PhaseDanger) => boolean} */
  E = (e) => e.type === 'vent' && !e.fired
/**
 * @param {import('../../types/index.ts').PhaseMixer} e
 * @param {string} t
 * @param {number} s
 */
function h(e, t, s) {
  let n = e.play(t, s)
  return (n && e.streams?.duck(0.77, 0.32), n)
}
/**
 * @param {import('../../types/index.ts').PhaseMixer} e
 * @param {import('../../types/index.ts').PhaseSound} t
 */
function V(e, t) {
  ;(t.kind !== 'parry' && t.kind !== 'finish') ||
    !isHero(/** @type {import('../../types/index.ts').ActorIdentity} */ (t.actor)) ||
    !e.levels.effects ||
    (t.kind === 'finish' ? e.streams?.duck(0.71, 0.27) : e.streams?.duck(0.83, 0.13))
}
/** @param {import('../../types/index.ts').PhaseMixer} e */
function G(e) {
  let t = 0,
    s = !1,
    /** @type {AudioParam | undefined} */
    n
  function i() {
    ;(n?.setTargetAtTime(0, /** @type {AudioContext} */ (e.ctx).currentTime, 0.015), (n = void 0))
  }
  /** @param {import('../../types/index.ts').WardenAudioFrame} l */
  function c(l) {
    if (l.result) return i()
    let phase = l.boss.phase
    ;(e.streams?.phase(phase),
      t !== phase &&
        l.foe.cast &&
        ((t = phase),
        i(),
        t === 1 && (n = h(e, 'vigil', 0.44)),
        t === 2 && (n = h(e, 'caldera', 0.52)),
        t === 3 && (n = h(e, 'lastToll', 0.54))),
      t === 3 && !s && l.dangers.some(E) && ((s = !0), i(), h(e, 'fracture', 0.76)))
    let { events } = l
    for (let index = 0; index < events.length; index++) {
      let event = events[index]
      event.kind === 'overload' ? h(e, 'quench', 0.58) : V(e, event)
    }
  }
  function f() {
    ;(i(), e.streams?.reset(), (t = 0), (s = !1))
  }
  return {
    update: c,
    reset: f,
  }
}
/** @param {import('../../types/index.ts').PhaseMixer} e */
function L(e) {
  let t = !1
  return {
    /** @param {{battle: import('../../types/index.ts').PhaseAudioFrame, phase: string, remaining: readonly object[]}} s */
    update(s) {
      if (s.battle.result) return
      let n = s.phase === 'exposed'
      ;(e.streams?.phase(n ? 3 : s.remaining.length ? 1 : 2), !t && n && ((t = !0), e.play('sunrise', 0.24)))
      let { events } = s.battle
      for (let index = 0; index < events.length; index++) V(e, events[index])
    },
    reset() {
      ;(e.streams?.reset(), (t = !1))
    },
  }
}
/** @param {readonly import('../../types/index.ts').MusicTrack[]} [e] */
function _(e = A) {
  return /** @type {Map<string | null, import('../../types/index.ts').MusicTrack | undefined>} */ (new Map([
    ['music_combat', e[0]],
    ['music_rage', e.at(-1)],
  ]))
}
/** @param {readonly import('../../types/index.ts').MusicTrack[]} [e] */
function O(e) {
  /** @type {import('../../types/index.ts').AudioMix} */
  let t = {
    ...C,
  }
  for (let [s, n] of _(e))
    t[/** @type {string} */ (s)] = {
      files: [/** @type {import('../../types/index.ts').MusicTrack} */ (n).file],
    }
  return t
}
/**
 * @param {AudioContext} audio
 * @param {AudioNode} t
 * @param {import('../../types/index.ts').AudioHost} s
 * @param {readonly import('../../types/index.ts').MusicTrack[]} [n]
 * @returns {import('../../types/index.ts').StreamControl | undefined}
 */
function j(audio, t, s, n) {
  if (!s.Audio || !audio.createMediaElementSource) return
  let i = _(n),
    gain = audio.createGain()
  gain.connect(t)
  let f = w(s, audio, gain, v),
    /** @type {Map<string, import('../../types/index.ts').MusicTrack>} */
    map = new Map()
  for (let [r, g] of Object.entries(q))
    map.set(r, {
      ...g,
      onEnded: v,
    })
  let { duck, restore } = S(audio, gain.gain),
    /** @type {import('../../types/index.ts').MusicTrack | undefined} */
    o,
    a = 1,
    k = !1,
    /** @type {(() => void) | null | undefined} */
    m
  function v() {
    let r = m
    ;((m = null), r?.())
  }
  /**
   * @param {boolean} r
   * @param {() => void} [g]
   */
  function b(r, g) {
    if (k) return
    ;((k = !0), restore())
    let x = o && map.get(r ? 'victory' : 'defeat')
    ;((o = void 0), f.select(null), x && ((m = g), f.select(x)))
  }
  function M() {
    f.select(o && (n?.[a - 1] ?? o))
  }
  return {
    handles: (r) => i.has(r) || r === 'music_victory',
    finish: b,
    get starting() {
      return f.starting
    },
    get ending() {
      return !!m
    },
    select(r) {
      k || ((o = i.get(r)), M())
    },
    duck(r, g) {
      o && f.active && duck(r, g)
    },
    phase(r) {
      !n || a === r || ((a = r), o && M())
    },
    reset() {
      ;((a = 1),
        (k = !1),
        (m = null),
        f.silence({
          rewind: !0,
        }),
        restore())
    },
    silence() {
      ;((o = void 0), f.silence(), restore(), v())
    },
    dispose() {
      ;((m = null), f.dispose(), gain.disconnect())
    },
  }
}
/**
 * @param {import('../../types/index.ts').Weapon} e
 * @param {Record<string, string>} signals
 * @param {readonly import('../../types/index.ts').MusicTrack[]} [s]
 */
function N(e, signals, s) {
  return {
    fighterVoice: outfits[e].voice,
    attackVoices: !1,
    phaseVoice: !1,
    smoothLevels: !0,
    signals,
    effectMix: O(s),
    createMusic: /** @param {AudioContext} n @param {AudioNode} i @param {import('../../types/index.ts').AudioHost} c */ (n, i, c) => j(n, i, c, s),
  }
}
export { D as a, F as b, G as c, L as d, N as e }
