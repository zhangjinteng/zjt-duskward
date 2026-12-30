// 按当前技能分批准备音效，切换战斗时取消旧加载。静音和重置都应覆盖尚未播放的提示。
/** @import * as App from '../../types/index.ts' */
/** @import * as Wm from '../skills/weapon-motions/contracts.ts' */
import { b as ct } from './sample-bank.js'
import { keyName } from '../input/keyboard.js'
import { nextFrame } from '../core/next-frame.ts'
import { a as tt, b as et, c as nt } from '../skills/hammer.js'
import { b as ot, c as rt } from '../effects/skills.js'
import { B as Y, J as Z, y as U, z as X } from '../skills/weapon-motions.js'
import { a as J, b as K } from '../skills/attack-preview.js'
import { c as it, e as at } from './mixer.js'
import { a as airUltimateClip, b as weaponClips } from '../config/clip-names.js'
import { isHero, isPrimaryEcho, clamp, q as TAU } from '../animation/idle.ts'
/**
 * @param {number} t
 * @param {string} e
 * @param {number} level
 */
function O(t, e, level, impact = !1) {
  return {
    at: t,
    name: 'cues/ember-trinity/' + e + '.mp3',
    level,
    impact,
    recorded: !0,
    rate: 1,
    offset: 0,
  }
}
var W = {
  cues: [
    O(0.008, 'mirror', 0.569282),
    O(0.298, 'flurry-1', 0.596917),
    O(0.568, 'flurry-2', 0.436162),
    O(0.838, 'flurry-3', 0.507134),
    O(1.108, 'flurry-4', 0.565932),
    O(1.282, 'converge', 0.52413),
    O(1.87, 'sunfall', 0.899512, !0),
    O(2.026, 'cinders', 0.248232),
  ],
}
var /** @type {Partial<Record<App.Weapon, { skills: readonly Wm.Motion[]; voice: Wm.Voice }>>} */ lt = {
    nodachi: ot,
    'gun-sword': Z,
  },
  set = new Set(['charge', 'split', 'cut', 'dive', 'finish']),
  set2 = new Set(['hit', 'heavy', 'bolt']),
  set3 = new Set(['swing', 'arc', 'sky'])
/**
 * @param {NonNullable<typeof lt[App.Weapon]>} t
 * @param {string} e
 * @param {boolean} a
 */
function _t(t, e, a) {
  let i = /* Each configured weapon clip is registered in its motion library. */
    /** @type {Wm.Motion} */ (t.skills.find((skill) => skill.clip === e)),
    /** @type {App.SoundBeat[]} */ beats = [],
    score = X(
      {
        ...i,
        voice: t.voice,
      },
      (c, n, l, accents) => {
        let hit = i.hits[c],
          lead = n.filter((s) => s.at < hit).sort((s, y) => s.at - y.at),
          impact = n.filter((s) => s.at >= hit),
          shot = impact.filter((s) => s.at < l)
        beats.push({
          release: hit,
          lead,
          impact,
          at: l,
          shot,
          accents,
        })
      },
    )
  return (
    a && e === airUltimateClip && (score.cues = beats.flatMap((beat) => beat.lead)),
    {
      score,
      beats,
    }
  )
}
/**
 * @param {App.SoundBeat[]} t
 * @returns {App.SoundSelection['beat']}
 */
function wt(t) {
  return (e, a) => {
    let i = e.hits?.length ?? 0
    if (!(i < 2 || e.aerial)) return t[Math.round((a * (t.length - 1)) / (i - 1))]
  }
}
/**
 * @param {string} t
 * @param {App.SoundResolver} e
 * @returns {App.SoundSelection | undefined}
 */
function kt(t, e) {
  if (t === 'arc') {
    let beat = e('gun_sword_combo_attack_shoot_all').beats[1],
      beat2 = e('gun_sword_dodge_shoot_b').beats[0]
    return {
      beat: ({ phase }) => (phase === 'shot' ? beat : phase === 'retreat' ? beat2 : null),
    }
  }
  if (t === 'sky') {
    let beat3 = e('gun_sword_combo_attack_air_shoot_all').beats[1]
    return {
      beat: (c) => (!c.retreat && c.shotStart != null ? beat3 : null),
    }
  }
  let a = /** @type {Partial<Record<string, string>>} */ (weaponClips['gun-sword'])[t]
  if (!a) return
  let { score, beats } = e(a)
  if (t === 'attack') {
    let beat4 = e('gun_sword_combo_attack_shoot_all').beats[0],
      c = [beats[0], beats[2], beat4, beats[3]]
    return {
      beat: (action) => c[/** @type {number} */ (action.beat)],
    }
  }
  return t === 'undertow'
    ? {
        score,
        beat: (r) => beats[r.phase === 'finish' ? 1 : 0],
      }
    : {
        score,
        beat: () => beats[0],
      }
}
/**
 * @param {App.Weapon} t
 * @param {string} e
 * @param {App.SoundResolver} a
 * @returns {App.SoundSelection | undefined}
 */
function bt(t, e, a) {
  if (!lt[t]) return
  if (t === 'gun-sword') return kt(e, a)
  if (e === 'drawcut') {
    let beat = a('nodachi_combo_attack_03_all').beats[0],
      beat2 = a('nodachi_combo_attack_02_all').beats[5]
    return {
      beat: (l) => (l.second == null ? beat : beat2),
    }
  }
  let i = /** @type {Partial<Record<App.Weapon, Partial<Record<string, string>>>>} */ (weaponClips)[t]?.[keyName(e)]
  if (!i) return
  let { score, beats } = a(i)
  if (e === 'attack') {
    let beats2 = a('nodachi_combo_attack_air_all').beats
    return {
      beat: (n) => beats[/** @type {readonly (string | undefined)[]} */ (J).indexOf(n.clip)] ?? beats2[/** @type {readonly (string | undefined)[]} */ (K).indexOf(n.clip)],
    }
  }
  return score.charge
    ? {
        score,
        beat: () => beats.at(-1),
      }
    : {
        beat: wt(beats),
      }
}
/**
 * @param {App.Weapon} t
 * @param {App.SoundLoadout} e
 * @param {boolean} a
 */
function St(t, e, a) {
  let /** @type {Map<string, App.SoundSelection>} */ map = new Map(),
    /** @type {App.SoundScore[]} */ scores = [],
    /** @type {Map<string, App.SoundSection>} */ map2 = new Map()
  /**
   * @param {string} l
   * @returns {App.SoundSection}
   */
  function c(l) {
    if (!map2.has(l)) {
      let u = _t(/** @type {NonNullable<typeof lt[App.Weapon]>} */ (lt[t]), l, a)
      ;(map2.set(l, u), scores.push(u.score))
    }
    return /** @type {App.SoundSection} */ (map2.get(l))
  }
  let trinity
  for (let skill of e.skills) {
    let { id: u } = skill
    if (skill.labClip || skill.classic) continue
    if (u === 'ult') {
      if (t === 'nodachi') {
        scores.push(W)
        let { cues } = W,
          o = a ? cues.findIndex((cue) => cue.impact) : cues.length
        trinity = {
          ground: cues.slice(0, o),
          air: c(airUltimateClip).score.cues,
          landing: cues.slice(o).map((d) => ({
            ...d,
            level: d.level * 0.74,
          })),
        }
      }
      continue
    }
    let m = bt(t, u, c)
    m && (m.score?.charge && (m.fullCharge = skill.perfectStart ?? m.score.charge), map.set(u, m))
  }
  return {
    scores,
    tracks: map,
    trinity,
  }
}
/**
 * @param {App.Weapon} t
 * @param {App.SoundLoadout} e
 * @returns {App.SoundTrack}
 */
function ft(t, e, a = !1) {
  if (t === 'gunner') return Y(e, a)
  let { scores, tracks, trinity } = St(t, e, a),
    /** @type {Set<Wm.WeaponEvent>} */ set4 = new Set(),
    /** @type {{cue: App.SoundCue; due: number}[]} */ n = [],
    /** @type {App.SoundAction | null | undefined} */ l,
    /** @type {boolean | 0 | null | undefined} */ u,
    /** @type {App.SoundTrinity | null | undefined} */ m,
    /** @type {number} */ k,
    /** @type {number} */ o
  /**
   * @param {App.SoundBeat | null | undefined} g
   * @param {number} w
   */
  function d(g, w) {
    if (g)
      for (let leadItem of g.lead)
        n.push({
          cue: leadItem,
          due: w + leadItem.at - g.release,
        })
  }
  /**
   * @param {number} g
   * @param {App.SoundSink} w
   */
  function s(g, w) {
    let M = 0
    for (let h of n) h.due <= g ? w.play(h.cue) : (n[M++] = h)
    n.length = M
  }
  /**
   * @param {App.SoundTrinity | null | undefined} g
   * @param {number} w
   * @param {Wm.WeaponEvent[]} M
   * @param {App.SoundSink} h
   */
  function y(g, w, M, h) {
    if ((g && g !== m && ((m = g), (o = 0)), !m)) return
    g && (k = w - g.t)
    let I = g?.t ?? w - k,
      S = m.aerial ? /** @type {NonNullable<typeof trinity>} */ (trinity).air : /** @type {NonNullable<typeof trinity>} */ (trinity).ground
    for (; o < S.length && S[o].at <= I;) h.play(S[o++])
    if (!m.aerial && /** @type {NonNullable<typeof trinity>} */ (trinity).landing.length && M.some((q) => q.weapon === t && q.kind === 'finish' && q.impact))
      for (let landingItem of /** @type {NonNullable<typeof trinity>} */ (trinity).landing) h.play(landingItem, landingItem.at - /** @type {NonNullable<typeof trinity>} */ (trinity).landing[0].at)
    !g && o === S.length && (m = null)
  }
  /**
   * @param {App.CueFrame} g
   * @param {App.SoundSink} w
   */
  function T(g, w) {
    set4.clear()
    let { clock, attack, events } = g,
      S = g.weapon === t,
      q = trinity && S && !g.trinity?.paired ? g.trinity : null
    y(q, clock, events, w)
    let p = attack ?? (g.result === '胜利' ? l : null),
      action = S && p && tracks.get(p.id),
      score = /** @type {App.SoundSelection | null | undefined} */ (action)?.score
    if (
      attack !== l &&
      ((l = attack),
      (n.length = 0),
      action && attack?.hits && attack.hits.forEach(({ at: b }, index) => d(action.beat(attack, index), attack.start + b)),
      attack && score?.charge)
    ) {
      let cue = /** @type {App.ChargedScore} */ (score).cues[0]
      n.push({
        cue,
        due: /** @type {App.SoundAction} */ (attack).start + cue.at,
      })
    }
    let x = attack && score?.charge && attack.release == null
    ;(x ? w.charge(/** @type {App.ChargedScore} */ (score).pitch, Math.min(1, (clock - /** @type {App.SoundAction} */ (attack).start) / /** @type {{fullCharge: number}} */ (action).fullCharge)) : u && w.charge(null, null),
      (u = x),
      s(clock, w))
    for (let event of events) {
      let { actor, kind, index = 0 } = event
      if (event.technique || event.fusion || !actor) continue
      if (q && set.has(kind) && (isHero(actor) || isPrimaryEcho(actor))) {
        set4.add(event)
        continue
      }
      if (!action || !isHero(actor) || (event.skill && event.skill !== /** @type {App.SoundAction} */ (p).id) || (!set3.has(kind) && !set2.has(kind))) continue
      let R = action.beat(/** @type {App.SoundAction} */ (p), index)
      if (R) {
        if ((set4.add(event), set3.has(kind))) {
          /** @type {App.SoundAction} */ (p).hits || (d(R, /** @type {App.SoundAction} */ (p).start + (/** @type {App.SoundAction} */ (p).impact ?? 0)), s(clock, w))
          continue
        }
        if (kind === 'bolt' && !/** @type {App.SoundAction} */ (p).hits) for (let leadItem of R.lead) w.play(leadItem)
        if (a) {
          for (let shotItem of R.shot) (kind !== 'bolt' || shotItem.name !== 'pulse') && w.play(shotItem)
          if (event.impact)
            for (let accent of R.accents)
              (kind === 'bolt' && accent.name === 'pulse' && accent.at === R.at) || w.play(accent, accent.at - R.at)
        } else for (let impactItem of R.impact) w.play(impactItem, Math.max(0, impactItem.at - R.at))
      }
    }
  }
  return {
    scores,
    update: T,
    covers: (g) => set4.has(g),
  }
}
var map3 = new Map(
  [...nt.flatMap((t) => Object.values(t.moves)), ...Object.values(rt).flat(), tt, et].map((t) => [
    t.skill.clip,
    t,
  ]),
)
/**
 * @param {App.SoundWeapon} t
 * @param {readonly string[] | undefined} e
 * @param {App.SoundWeapon | null | undefined} a
 * @param {App.SoundSurface | undefined} i
 * @returns {App.SoundTrack}
 */
function ut(t, e, a, i) {
  if (!a) return $(t, e, i)
  let f = e?.map((n) => n.replace(/^other_/, '')),
    r = $(t, f, i, !0),
    c = $(a, f, i, !0)
  return {
    scores: [...r.scores, ...c.scores],
    update(n, l) {
      let u = n.weapon === t.id
      ;((u ? c : r).update(n, l), (u ? r : c).update(n, l))
    },
    covers: (n) => r.covers(n) || c.covers(n),
  }
}
/**
 * @param {App.SoundWeapon} t
 * @param {readonly string[] | undefined} e
 * @param {App.SoundSurface | undefined} a
 * @returns {App.SoundTrack}
 */
function $(t, e, a, paired = !1) {
  let f = t.id,
    skills = t.skills.filter((skill) => !(paired && skill.id === 'ult') && (!e || e.includes(skill.inputSlot ?? keyName(skill.id)))),
    c = a && t.impactAudio?.(a),
    n = ft(
      f,
      {
        skills,
        paired,
      },
      !!c,
    ),
    /** @type {Map<string | undefined, App.LoadedTrack>} */ map = new Map(),
    /** @type {Map<string, App.ChargedScore>} */ map2 = new Map(),
    scores = [...n.scores]
  c && scores.push(c.score)
  let /** @type {boolean | undefined} */ k
  /** @param {App.SoundTechnique | undefined} s */
  function o(s) {
    if (!s || map.has(s.skill.clip)) return
    let { audio } = s,
      T = c && !s.support ? /** @type {App.BindStrike} */ (audio.swings)(c, s.impactAudio?.(/** @type {App.SoundSurface} */ (a))) : audio
    ;(map.set(audio.clip, T), scores.push(T.score), audio.score.charge && map2.set(s.clip, /** @type {App.ChargedScore} */ (audio.score)), o(s.air))
  }
  for (let skill of skills) {
    if (!skill.technique) continue
    let y = t.techniques?.find((technique) => technique.skill.clip === skill.technique)
    o(y ?? map3.get(skill.technique))
  }
  /**
   * @param {App.CueFrame} s
   * @param {App.SoundSink} y
   */
  function d(s, y) {
    let { hero, events } = s,
      w = s.weapon === f && map2.get(hero.clip),
      M = w && (w.drone ? hero.time <= w.charge : hero.time < w.charge)
    ;(k && !M && y.charge(null, null),
      n.update(s, y),
      M && y.charge(/** @type {App.ChargedScore} */ (w).pitch, hero.time / /** @type {App.ChargedScore} */ (w).charge, /** @type {App.ChargedScore} */ (w).drone),
      (k = M))
    for (let event of events)
      if (!(!event.actor || !(isHero(event.actor) || isPrimaryEcho(event.actor)))) {
        if (event.kind === 'skillAudio') map.get(event.technique)?.play(y, /** @type {App.TrackEvent & Wm.Playback} */ (event))
        else if (event.weapon === f) {
          let I = event.impact && map.get(event.technique)?.contact
          I ? I(y, event, s.clock) : c?.play(y, event, s.clock)
        }
      }
  }
  return {
    scores,
    update: d,
    covers: (s) => !!(s.technique || n.covers(s) || (c && s.weapon === f && s.impact !== void 0)),
  }
}
var { exp, sin, tanh } = Math,
  pt = {
    depth: 0.56,
    shear: 0.145,
    stone: 0.64,
    wind: 0.26,
    pull: 0.51,
    surge: 0.52,
    string: 0.29,
    spark: 0.39,
    chain: 0.48,
    hum: 1,
  }
/**
 * @param {keyof typeof pt} t
 * @param {number} e
 * @param {number} a
 * @param {number} i
 * @param {number} f
 */
function xt(t, e, a, i, f) {
  let r = TAU * (47 * e + 0.81 * (1 - exp(-68 * e)))
  if (t === 'depth')
    return (
      (0.93 * sin(r) + 0.33 * sin(1.82 * r) * exp(-27 * e) + 1.34 * a) * exp(-13 * e) + (i * 2.3 + f) * exp(-116 * e)
    )
  if (t === 'stone') {
    let n = (1 + sin(148 * e + 0.7 * sin(116 * e)) * sin(91 * e)) ** 4
    return (
      (1.88 * i + 0.66 * f) * (exp(-162 * e) + 0.14 * n * exp(-11 * e)) +
      (1.83 * a + 0.25 * sin(r * 1.31)) * exp(-7 * e)
    )
  }
  if (t === 'shear') {
    let n = (1.95 * i + 0.78 * f) * exp(-110 * e),
      l = (0.83 + 0.38 * sin(251 * e + 1.5 * sin(114 * e))) * i
    return n + (1.36 * a + 1.42 * l) * exp(-32 * e)
  }
  if (t === 'chain') {
    let l = ((e * (12 + 19 * e)) % 1) / (12 + 38 * e),
      u = Math.min(1, l * 1600) * exp(-116 * l)
    return ((1.4 * a + 2.2 * i + 1.52 * f) * u + 0.32 * i) * (0.59 + 0.41 * sin(83 * e))
  }
  if (t === 'wind' || t === 'pull') {
    let n = e / pt[t],
      u = t === 'pull' ? 1 - n : n,
      m = sin(Math.PI * n) ** 2 * (0.55 + (1 - u) ** 3 * 3)
    return (a * 1.48 + i * (1.56 - u) + 0.27 * f) * m
  }
  if (t === 'surge') {
    let n = (1 - exp(-48 * e)) * exp(-8.4 * e)
    return (2.18 * a + 1.56 * i * exp(-7 * e)) * n + 0.39 * f * exp(-31 * e)
  }
  if (t === 'string')
    return (
      (0.69 * sin(TAU * (124 * e + 0.33 * (1 - exp(-47 * e)))) + a) * exp(-37 * e) +
      (1.95 * i + 1.43 * f) * exp(-89 * e)
    )
  let c = (0.57 + 0.43 * sin(92 * e + 2.61 * sin(248 * e))) ** 4
  return (1.9 * i + 1.17 * f) * (c + 0.16) * exp(-10 * e) + 1.49 * a * exp(-29 * e)
}
/**
 * @param {AudioContext} t
 * @param {keyof typeof pt | 'pulse' | 'nova'} e
 */
function H(t, e) {
  if (e === 'pulse' || e === 'nova') return at(t, e)
  let a = 32e3,
    i = Math.ceil(pt[e] * a),
    buffer = t.createBuffer(2, i, a),
    channelData = buffer.getChannelData(0),
    channelData2 = buffer.getChannelData(1),
    n = 4919,
    l = 0,
    u = 0,
    m = 0,
    k = 0
  for (let index = 0; index < i; index++) {
    let d = index / a
    if (e === 'hum') {
      let g = TAU * d,
        w = 0.4 * sin(61 * g + 0.7 * sin(g)) + 0.21 * sin(93 * g + 0.57 * sin(2 * g))
      ;((channelData[index] = w * (0.81 + 0.19 * sin(3 * g))), (channelData2[index] = w * (0.81 + 0.19 * sin(4 * g))))
      continue
    }
    ;((n = (Math.imul(n, 1664525) + 1013904223) >>> 0),
      (l += (n / 2147483648 - 1 - l) * 0.84),
      (u += (l - u) * 0.24),
      (m += (u - m) * 0.043),
      (k += (m - k) * 0.009))
    let s = xt(e, d, 3.84 * (m - k), u - m, l - u),
      y = Math.min(1, index / 21, (i - index - 1) / 720),
      T = tanh(s * 1.4) * 0.77
    ;((channelData[index] = y * (T + (index > 829 ? channelData2[index - 829] * 0.17 : 0))),
      (channelData2[index] = y * (T + (index > 1331 ? channelData[index - 1331] * 0.18 : 0))))
  }
  return buffer
}
/**
 * @param {AudioContext} audio
 * @param {AudioNode} [destination]
 */
function mt(audio, destination = audio.destination) {
  let /** @type {Set<App.SoundSource>} */ set4 = new Set(),
    dynamicsCompressor = audio.createDynamicsCompressor()
  ;((dynamicsCompressor.threshold.value = -15),
    (dynamicsCompressor.knee.value = 12),
    (dynamicsCompressor.ratio.value = 5),
    (dynamicsCompressor.attack.value = 0.004),
    (dynamicsCompressor.release.value = 0.17))
  let gain = audio.createGain()
  ;((gain.gain.value = 0.82), dynamicsCompressor.connect(gain).connect(destination))
  let /** @type {App.SoundSource | null | undefined} */ r,
    c = !1
  /** @param {App.SoundSource} o */
  function n(o) {
    let currentTime = audio.currentTime,
      { source, gain: gain2 } = o
    ;(gain2.cancelScheduledValues(currentTime),
      gain2.setTargetAtTime(0, currentTime, 0.004),
      source.stop(currentTime + 0.025),
      set4.delete(o),
      o === r && (r = null))
  }
  /** @param {(source: App.SoundSource) => boolean} [o] */
  function l(o) {
    for (let set4Item of set4) (!o || o(set4Item)) && n(set4Item)
  }
  /**
   * @param {(App.SoundCue & {loop?: false}) | App.LoopCue} o
   * @param {AudioBuffer | undefined} buffer
   * @returns {App.SoundSource | undefined}
   */
  function u(o, buffer, currentTime = audio.currentTime, y = 1, T = 1, g = 0) {
    if (c || !buffer) return
    o.offset == null &&
      (o = {
        ...o,
        offset: 0,
      })
    let { offset, rate = 1, loop = !1 } = /** @type {typeof o & {offset: number}} */ (o),
      I = g * rate
    if (I >= Math.min(buffer.duration - offset, o.gate ?? 1 / 0)) return
    if (set4.size >= 36) {
      for (let set4Item of set4)
        if (!(set4Item === r || set4Item.impact)) {
          n(set4Item)
          break
        }
      if (set4.size >= 36) return
    }
    let bufferSource = audio.createBufferSource()
    ;((bufferSource.buffer = buffer), (bufferSource.loop = loop))
    let fraction = clamp(y ** (o.name === 'wind' ? 0.78 : 0.29), 0.52, 1.38)
    bufferSource.playbackRate.value = o.recorded ? y : rate * (o.sync ? y : fraction)
    let gain2 = audio.createGain(),
      gain3 = gain2.gain
    if (((gain3.value = 0), o.recorded)) gain3.value = o.level * T
    else if (!loop) {
      let b = U(/** @type {Wm.Timing} */ (o), buffer.duration, bufferSource.playbackRate.value),
        V = b * 0.72 - g / y,
        D = V < 0 ? Math.exp(V / (b * 0.05)) : 1
      ;(gain3.setValueAtTime(0, currentTime),
        gain3.linearRampToValueAtTime(/** @type {number} */ (o.level) * T * D, currentTime + 0.002),
        gain3.setTargetAtTime(0, currentTime + Math.max(0.002, V), b * 0.05))
    }
    bufferSource.connect(gain2)
    let _ = o.pan && audio.createStereoPanner?.()
    _
      ? ((_.pan.value = /** @type {number} */ (o.pan)),
        o.name === 'wind' && _.pan.linearRampToValueAtTime(-/** @type {number} */ (o.pan), currentTime + 0.18 / fraction),
        gain2.connect(_).connect(dynamicsCompressor))
      : gain2.connect(o.recorded ? destination : dynamicsCompressor)
    let x = {
      source: bufferSource,
      gain: gain3,
      when: currentTime,
      at: o.at,
      impact: o.impact,
      sync: o.sync,
    }
    return (
      set4.add(x),
      (bufferSource.onended = () => {
        ;(set4.delete(x), x === r && (r = null), bufferSource.disconnect(), gain2.disconnect(), _ && _.disconnect())
      }),
      bufferSource.start(currentTime, offset + I, o.gate == null ? void 0 : o.gate - I),
      !loop && !o.recorded && !o.sync && !o.gate && buffer.duration > bufferSource.playbackRate.value * 1.29 && bufferSource.stop(currentTime + 1.29),
      x
    )
  }
  /**
   * @param {AudioBuffer | undefined} o
   * @param {number | null} pitch
   * @param {number | null} level
   */
  function m(o, pitch, level) {
    if (level == null) {
      r && n(r)
      return
    }
    if (
      (r && r.source.buffer !== o && n(r),
      (r ??= u(
        {
          name: 'hum',
          rate: /** @type {number} */ (pitch) * 0.71,
          offset: 0,
          loop: !0,
        },
        o,
      )),
      !r || (level === r.level && pitch === r.pitch))
    )
      return
    ;((/** @type {App.SoundSource} */ (r).level = level), (/** @type {App.SoundSource} */ (r).pitch = /** @type {number} */ (pitch)))
    let currentTime = audio.currentTime
    ;(/** @type {App.SoundSource} */ (r).gain.setTargetAtTime(0.036 + 0.154 * level, currentTime, 0.043),
      /** @type {App.SoundSource} */ (r).source.playbackRate.setTargetAtTime(/** @type {number} */ (pitch) * (0.71 + 0.55 * level), currentTime, 0.064))
  }
  function k() {
    c || ((c = !0), l(), dynamicsCompressor.disconnect(), gain.disconnect())
  }
  return {
    play: u,
    charge: m,
    stop: l,
    dispose: k,
  }
}
var /** @type {Record<string, App.SampleVolume>} */ At = {
  wind: {
    gain: 0.42,
    overlap: 0.24,
  },
  dash: {
    gain: 0.59,
    overlap: 0.24,
    tail: 0.25,
  },
  hero_swing: {
    gain: 0.76,
    overlap: 0.23,
  },
  hero_swing_heavy: {
    gain: 0.66,
    overlap: 0.31,
    tail: 0.32,
  },
  sk_trinity_charge: {
    gain: 0.68,
    overlap: 0.4,
    tail: 0.42,
  },
  sk_trinity_split: {
    gain: 0.78,
    overlap: 0.31,
    tail: 0.39,
  },
  hit_hero: {
    gain: 0.91,
    tail: 0.26,
  },
  hit_boss_heavy: {
    gain: 0.92,
    tail: 0.36,
  },
  bk_slam: {
    gain: 0.75,
    overlap: 0.32,
    tail: 0.36,
  },
  shear: {
    gain: 0.78,
    overlap: 0.13,
  },
  stone: {
    gain: 0.73,
    overlap: 0.24,
  },
  spark: {
    gain: 0.7,
    overlap: 0.2,
  },
  surge: {
    gain: 0.72,
    overlap: 0.31,
  },
  chain: {
    gain: 0.84,
    overlap: 0.25,
  },
}
/**
 * @param {AudioContext} t
 * @param {AudioNode | undefined} e
 */
function ht(t, e) {
  let a = mt(t, e),
    /** @type {Map<App.SampleVolume, number>} */ map = new Map()
  /**
   * @param {App.SoundCue} c
   * @param {AudioBuffer | undefined} n
   * @param {number} l
   */
  function f(c, n, l) {
    if (!n) return
    let u = !c.impact && !c.recorded && !c.sync && At[c.name.replace(/_\d+\.mp3$/, '')]
    if (!u) return a.play(c, n, l)
    let gain = u.gain
    if (u.overlap) {
      let o = map.get(u) ?? -1 / 0,
        d = Math.abs(l - o)
      ;(d < u.overlap && (gain *= 0.35 + (0.65 * d) / u.overlap), l > o && map.set(u, l))
    }
    let k = a.play(c, n, l, 1, gain)
    return (k && u.tail && !c.gate && it(k.source, k.gain, l, u.tail, c.offset), k)
  }
  function r() {
    ;(map.clear(), a.stop())
  }
  return {
    play: f,
    charge: a.charge,
    stop: r,
    dispose: a.dispose,
  }
}
var Ct = {
    play() {},
    charge() {},
  },
  dt = [0.3, 1.2],
  /** @type {'shear'} */ F = 'shear'
/**
 * @param {import('../../types/index.ts').CueMixer} t
 * @param {'body' | 'hide' | 'plate' | 'glass'} [e]
 * @param {import('../../types/index.ts').CueLayer | null} [a]
 * @returns {import('../../types/index.ts').CombatAudio}
 */
function createCombatAudio(t, e, a) {
  let /** @type {Map<string, AudioBuffer>} */ map = new Map(),
    /** @type {Map<string, { at: number; attempt: number }>} */ map2 = new Map(),
    /** @type {Set<string>} */ set4 = new Set(),
    abortController = new AbortController(),
    /** @type {App.SoundTrack | null} */ n,
    /** @type {ReturnType<typeof ht> | undefined} */ l,
    /** @type {boolean} */ u,
    /** @type {Promise<void[]> | null | undefined} */ m,
    /** @type {boolean} */ k,
    /** @type {AbortController | null} */ o
  /**
   * @param {string} p
   * @param {App.SoundTrack} v
   */
  async function d(p, v, _ = 0) {
    let x = await t.sampleFile(p, abortController.signal)
    n === v &&
      (x
        ? map.set(p, x)
        : _ < dt.length &&
          map2.set(p, {
            at: /** @type {AudioContext} */ (t.ctx).currentTime + dt[_],
            attempt: _ + 1,
          }))
  }
  function s() {
    for (let [p, v] of map2) /** @type {AudioContext} */ (t.ctx).currentTime < v.at || (map2.delete(p), d(p, /** @type {App.SoundTrack} */ (n), v.attempt))
  }
  /**
   * @param {string[]} p
   * @param {AbortSignal} v
   */
  async function y(p, v) {
    let _ = performance.now()
    for (let x of p) {
      if (performance.now() - _ > 1.5) {
        try {
          await nextFrame(v)
        } catch (b) {
          if (b === v.reason) return
          throw b
        }
        if (v.aborted) return
        _ = performance.now()
      }
      map.set(x, H(/** @type {AudioContext} */ (t.ctx), /** @type {Parameters<typeof H>[1]} */ (x)))
    }
  }
  function T() {
    if (!t.enabled || !t.ctx || !n || !t.levels.effects || m) return m
    ;((l ??= ht(t.ctx, t.effects)), e && !map.has(F) && map.set(F, H(t.ctx, F)))
    let p = [],
      v = []
    for (let set4Item of set4) map.has(set4Item) || (set4Item.endsWith('.mp3') ? p.push(d(set4Item, n)) : v.push(set4Item))
    return (v.length && ((o = new AbortController()), p.push(y(v, o.signal))), (m = Promise.all(p)), m)
  }
  /**
   * @param {App.SoundWeapon} p
   * @param {readonly string[]} [v]
   * @param {App.SoundWeapon | null} [_]
   */
  function g(p, v, _) {
    ;(S(), (u = !!v), (n = ut(p, v, _, e)))
    for (let score of n.scores) {
      score.charge && set4.add(score.drone ?? 'hum')
      for (let cue of score.cues) set4.add(cue.name)
    }
    return (ct(t, set4), T())
  }
  let /** @type {App.SoundSink} */ w = {
    play(p, v = 0) {
      if (!t.levels.effects) return
      let _ = map.get(p.name),
        x = /** @type {AudioContext} */ (t.ctx).currentTime + v
      if (_) /** @type {ReturnType<typeof ht>} */ (l).play(p, _, x)
      else if (p.contact && p.impact) {
        let { level, pan, rate = 1 } = p
        ;/** @type {ReturnType<typeof ht>} */ (l).play(
          {
            name: F,
            level,
            pan,
            rate: rate * 0.8,
            impact: !0,
          },
          map.get(F),
          x,
        )
      }
    },
    charge(p, v, _ = 'hum') {
      l?.charge(map.get(_), p, t.levels.effects ? v : null)
    },
  }
  /**
   * @param {App.Weapon} p
   * @param {App.CueOutput} v
   * @param {App.TrackEvent} _
   */
  function M(p, v, _) {
    return (u && !isHero(_.actor)) || a?.covers(_) || /** @type {App.SoundTrack} */ (n).covers(_)
  }
  function h() {
    ;(k && l?.stop(), (k = !1))
  }
  /** @param {App.CueFrame} p */
  function I(p) {
    n &&
      (t.audible && t.levels.effects ? (m || T(), map2.size && s(), (k = !0)) : h(),
      a?.update(p),
      n.update(p, k ? w : Ct),
      p.events.length && t.update(p.events, M))
  }
  function S() {
    ;(o?.abort(), (o = null), h(), a?.reset(), map2.clear(), set4.clear(), (n = m = null))
  }
  function q() {
    ;(S(), abortController.abort(), l?.dispose(), map.clear())
  }
  return {
    prepare: g,
    warm: T,
    update: I,
    silence: h,
    stop: S,
    dispose: q,
  }
}
export { createCombatAudio }
