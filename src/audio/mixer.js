// 音量偏好与实际播放增益分开维护。脚步和语音按角色身份选择音源，避免把同一套提示用于所有角色。
import { cueCounts, voiceClips, voiceFiles } from '../skills/labels.js'
import { isHero, isBoss, isRival, isAlly } from '../animation/idle.ts'
import { assetRoot } from '../core/assets.ts'
import { weaponRegistry, weaponLook, supportsScore } from '../config/rules.js'
function soundPreference(o, t) {
  try {
    if (t === void 0) return globalThis.localStorage?.getItem('duskward.' + o) !== 'off'
    globalThis.localStorage?.setItem('duskward.' + o, t ? 'on' : 'off')
  } catch {
    return !0
  }
}
function volumePreference(o, t = 'volume', s = 1) {
  try {
    if (o !== void 0) return globalThis.localStorage?.setItem('duskward.' + t, String(o))
    let i = Number(globalThis.localStorage?.getItem('duskward.' + t) ?? s)
    return i >= 0 && i <= 1 ? i : s
  } catch {
    return s
  }
}
function q(o, t, s, i, e = 0) {
  if ((o.buffer.duration - e) / o.playbackRate.value <= i + 0.12) return
  let a = s + i
  ;(t.setTargetAtTime(0, a, 0.023), o.stop(a + 0.12))
}
var H = {
    hero_atk: 1,
    hero_kiai_heavy: 2,
    hero_hurt: 3,
  },
  SamplePicker = class {
    constructor(bank) {
      ;((this.bank = bank), (this.previous = new Map()), (this.active = null))
    }
    take(t, s, i) {
      if (this.active && i < this.active.until && H[t] <= this.active.priority) return
      let previou = this.previous.get(t),
        n = Math.floor(Math.random() * s.length)
      return (n === previou && (n = (n + 1) % s.length), this.previous.set(t, n), s[n])
    }
    start(t, source, level, e) {
      this.stop(e)
      let n = t === 'hero_hurt' ? 0.48 : 0.74
      this.active = {
        source,
        level,
        until: e + n,
        priority: H[t],
      }
    }
    stop(t) {
      if (!this.active) return
      let { source, level } = this.active
      ;(level.setTargetAtTime(0, t, 0.012), source.stop(t + 0.05), (this.active = null))
    }
  }
var N = Math.PI * 2,
  { sin, exp } = Math,
  P = 32e3,
  U = {
    pulse: 0.26,
    break: 0.39,
    wind: 0.42,
    prism: 0.64,
    link: 0.49,
    nova: 1.1,
  },
  Q = {
    pulse: 3,
    break: 2,
    wind: 2,
  },
  $ = {
    pulse: {
      hz: 86,
      decay: 32,
      latch: 0.021,
    },
    break: {
      hz: 68,
      decay: 19,
      latch: 0.032,
    },
    nova: {
      hz: 49,
      decay: 6,
      latch: 0.049,
    },
  }
function G(o, t) {
  let s = o / t
  return s > 0 ? s * exp(1 - s) : 0
}
function tt(o, t, s, i, e, n) {
  let { hz: a, decay, latch } = o,
    r = N * a * s * t,
    m = (0.86 * (sin(r) + 0.48 * sin(r * 1.96) + 0.28 * sin(r * 3.81)) + 0.96 * i + 0.6 * e) * exp(-decay * t),
    g = (1.28 * n + 1.7 * e + 0.42 * sin(r * 8.4)) * exp(-155 * t),
    p = t - latch * s,
    c = sin(r * 8.63) + 0.62 * sin(r * 22.9),
    h = (1.42 * n + 1.4 * e + 0.33 * c) * G(p, 0.0028),
    v = (0.29 * i + 0.52 * e + 0.09 * c) * exp(-0.46 * decay * t)
  return m + g + h + v
}
function st(o, t, s, i, e, n) {
  if (o === 'link') {
    let a = N * 146.83 * t,
      l = sin(a) + 0.56 * sin(a * 1.5) + 0.28 * sin(a * 3.03),
      u = sin(a * 5.29) + 0.43 * sin(a * 8.24)
    return 0.35 * l * exp(-11 * t) + 0.13 * u * exp(-16 * t) + (1.8 * e + i + 0.83 * n) * exp(-42 * t)
  }
  if (o === 'wind' || o === 'prism') {
    let a = o === 'prism',
      l = G(t, a ? 0.087 : 0.032),
      u = G(t - (a ? 0.128 : 0.071), a ? 0.07 : 0.038)
    return (1.8 * i + 0.75 * e) * l + (0.88 * e + 0.14 * n + 0.32 * i) * u
  }
  return tt($[o], t, s, i, e, n)
}
function et(o, t, s = 0) {
  let i = Math.ceil(P * U[t]),
    buffer = o.createBuffer(2, i, P),
    channelData = buffer.getChannelData(0),
    channelData2 = buffer.getChannelData(1),
    l = [1, 0.964, 1.027][s],
    u = 94251 + s * 65537 + i,
    r = 0,
    f = 0,
    m = 0,
    g = 0
  for (let index = 0; index < i; index++) {
    u = (Math.imul(u, 1664525) + 1013904223) >>> 0
    let c = u / 2147483648 - 1
    ;((r += (c - r) * 0.77), (f += (r - f) * 0.31), (m += (f - m) * 0.068), (g += (m - g) * 0.012))
    let h = st(t, index / P, l, (m - g) * 3, f - m, r - f),
      v = Math.min(1, index / 10, (i - index - 1) / 640),
      y = 0.71 * Math.tanh(h),
      b = index > 287 ? channelData2[index - 287] * 0.14 : 0,
      d = index > 433 ? channelData[index - 433] * 0.15 : 0
    ;((channelData[index] = v * (y + b)), (channelData2[index] = v * (y + d)))
  }
  return buffer
}
var it = {
    dash: [
      ['wind', 0.53, 1.08],
      ['dash', 0.38, 0.98],
    ],
    roll: [
      ['wind', 0.39, 0.92],
      ['evade', 0.31, 1.03],
    ],
    arc: [['prism', 0.29, 1.18]],
    sky: [
      ['wind', 0.4, 0.91],
      ['prism', 0.29, 1.12],
    ],
    guard: [
      ['prism', 0.26, 1.28],
      ['block', 0.3, 0.92],
    ],
    parry: [
      ['prism', 0.37, 0.92],
      ['parry', 0.64],
      ['hero_kiai_heavy', 0.2],
    ],
    charge: [
      ['prism', 0.46, 0.89],
      ['sk_trinity_charge', 0.23, 1.13],
    ],
    split: [
      ['wind', 0.43, 0.82],
      ['sk_trinity_split', 0.36, 1.07],
    ],
    dive: [
      ['wind', 0.54, 1.24],
      ['hero_swing_heavy', 0.49, 1.08],
    ],
    finish: [
      ['nova', 0.79],
      ['sk_trinity_slam', 0.55, 0.91],
      ['link', 0.24, 0.75],
    ],
  },
  J = {
    gunner: [
      ['wind', 0.34, 1.23, -0.19],
      ['pulse', 0.24, 0.91, 0.16],
    ],
    nodachi: [
      ['wind', 0.36, 0.94, 0.17],
      ['hero_swing', 0.23, 1.1, -0.14],
    ],
    paired: [
      ['wind', 0.29, 1.06, -0.16],
      ['hero_swing', 0.18, 1.03, -0.14],
      ['break', 0.19, 1.05, 0.18],
    ],
  },
  nt = {
    attack: 1,
    arc: 1.05,
    sky: 0.96,
    counter: 0.89,
    ult: 0.99,
  },
  ot = [1, 1, 1, 1.125, 1.189, 1.335, 1.498]
function X(o, t) {
  let { kind, hand, skill, finisher, index = 0, count = 1 } = t
  function u(r, f, m = 1, g = 0) {
    if (Object.hasOwn(U, r) && !o.clips.has(r)) {
      let p = Q[r] ?? 1
      o.clips.set(
        r,
        Array.from(
          {
            length: p,
          },
          (c, h) => et(o.ctx, r, h),
        ),
      )
    }
    o.play(r, f, m, !1, g)
  }
  if (kind === 'bolt') {
    let r = skill === 'ult',
      f = (nt[skill] ?? 1) * [1, 0.974, 1.024, 0.95, 1.012][index % 5],
      m = r ? 0.38 : skill === 'attack' || finisher ? 0.65 : 0.48,
      g = r ? [0, -0.33, 0.33][index % 3] : hand === 'left' ? -0.19 : 0.19
    ;(u(finisher ? 'break' : 'pulse', m, f, g), finisher && (!r || index === 17) && u('hit_boss_heavy', 0.32, 0.94))
  } else if (kind === 'swap')
    (u('wind', 0.31, 1.31, weaponLook(t.weapon).cold ? 0.24 : -0.24), u('block', 0.17, 1.03))
  else if (kind === 'mark') u('link', 0.23, [1, 0.75, 0.89, 1][t.marks])
  else if (kind === 'link') u('link', 0.41, ot[Math.min(count, 6)])
  else {
    let r = kind === 'airjump' ? (J[t.style ?? t.actor?.weapon] ?? J.nodachi) : it[kind]
    if (!r) return !1
    for (let f of r) u(...f)
  }
  return !0
}
var foleyUrl = (o) => '/app/haven/foley/' + o + '.mp3',
  stoneSamples = ['stone-a', 'stone-b'].map(foleyUrl),
  files = ['water-a', 'water-b', 'water-c'].map(foleyUrl),
  x = {
    stone: {
      files: stoneSamples,
      gain: 0.14,
    },
    water: {
      files,
      gain: 0.14,
      landing: {
        files: [foleyUrl('water-land')],
        gain: 0.16,
      },
    },
    light: {
      files: [foleyUrl('bridge')],
      gain: 0.092,
    },
  },
  kt = Object.values(x).flatMap((o) => o.files.concat(o.landing?.files ?? []))
function Y(battle, t, s, i) {
  let e = i ?? u,
    map = new Map(),
    set = new Set(),
    l = 0
  async function u(c) {
    let h = await fetch(c)
    if (h.ok) return battle.decodeAudioData(await h.arrayBuffer())
  }
  function r(c) {
    if (map.has(c)) return map.get(c).ready
    let h = {
      clips: [],
      last: null,
    }
    return (
      map.set(c, h),
      (h.ready = Promise.all(
        c.files.map(async (file) => {
          try {
            let y = await e(file)
            y && h.clips.push(y)
          } catch {}
        }),
      ).then(() => {
        h.clips.length || map.delete(c)
      })),
      h.ready
    )
  }
  function f(c = 'stone') {
    let h = Object.hasOwn(x, c) ? x[c] : x.stone
    return h.landing ? Promise.all([r(h), r(h.landing)]) : r(h)
  }
  function m() {
    l = battle.currentTime + 0.21
  }
  function g() {
    l = 0
    for (let c of set) s.delete(c) && c.stop()
    set.clear()
  }
  function p(c = 'stone', h = !1) {
    if (battle.state !== 'running' || globalThis.document?.hidden || (!h && battle.currentTime < l)) return
    let v = Object.hasOwn(x, c) ? x[c] : x.stone,
      y = h && v.landing ? v.landing : v,
      b = map.get(y)
    if (!b) {
      f(c)
      return
    }
    let { clips } = b
    if (!clips.length) return
    let L = Math.floor(Math.random() * clips.length)
    ;((b.last = clips[L] === b.last ? clips[(L + 1) % clips.length] : clips[L]), h ? m() : (l = battle.currentTime + 0.145))
    let bufferSource = battle.createBufferSource()
    ;((bufferSource.buffer = b.last), (bufferSource.playbackRate.value = (h ? 0.85 : 1) * (1 + (Math.random() * 2 - 1) * 0.06)))
    let gain = battle.createGain()
    ;((gain.gain.value = y.gain * (h ? 1.25 : 1)),
      bufferSource.connect(gain),
      gain.connect(t),
      s.add(bufferSource),
      set.add(bufferSource),
      (bufferSource.onended = () => {
        ;(s.delete(bufferSource), set.delete(bufferSource), bufferSource.disconnect(), gain.disconnect())
      }),
      bufferSource.start())
  }
  return {
    prepare: f,
    play: p,
    landed: m,
    reset: g,
  }
}
var set2 = new Set([...voiceClips, 'boss_atk', 'boss_roar_5', 'boss_death_3']),
  ht = 0.78,
  lt = Object.keys(cueCounts)
function audioUrl(o) {
  return o.startsWith('/') ? o : assetRoot + 'audio/' + o
}
var ft = {
  dash: [['dash', 0.68]],
  roll: [['evade', 0.53]],
  leap: [
    ['bk_leap', 0.61],
    ['boss_atk', 0.32],
  ],
  swing: [['hero_swing', 0.52]],
  windup: [['boss_swing', 0.52]],
  jump: [['evade', 0.3, 1.29]],
  hit: [['hit_boss', 0.54]],
  heavy: [
    ['hit_boss_heavy', 0.59],
    ['armor_ring', 0.21],
  ],
  guard: [['block', 0.31]],
  arc: [
    ['sk_spin', 0.66],
    ['hero_swing_heavy', 0.34],
  ],
  sky: [['sk_skyfall', 0.54]],
  parry: [
    ['parry', 0.74],
    ['hero_kiai_heavy', 0.21],
  ],
  land: [['land', 0.56]],
  slam: [['bk_slam', 0.84]],
  eruption: [['bk_slam', 0.48, 1.35]],
  quake: [['armor_ring', 0.48, 1.5]],
  eclipse: [['sk_trinity_charge', 0.37, 0.78]],
  riposte: [['block', 0.59, 0.85]],
  hurt: [
    ['hit_hero', 0.62],
    ['hero_hurt', 0.46],
  ],
  charge: [['sk_trinity_charge', 0.42, 1.58]],
  split: [['sk_trinity_split', 0.66, 1.48]],
  cut: [['sk_trinity_cut', 0.26, 1.3]],
  dive: [['sk_trinity_dive', 0.59, 1.32]],
  finish: [['sk_trinity_slam', 0.9]],
  rage: [['boss_roar_5', 0.55]],
}
function Z(o) {
  return (o.startsWith('music_') && o !== 'music_victory') || o === 'ambience_arena'
}
function pt(o, t, s) {
  return weaponRegistry.get(o)?.score?.(t, s)
}
var AudioMixer = class {
  constructor({
    loadLoops = !0,
    fighterVoice,
    attackVoices = !0,
    phaseVoice = !0,
    smoothLevels = !1,
    createMusic,
    signals = {},
    effectMix,
    floor = 'stone',
    preload = lt,
  } = {}) {
    ;((this.floor = floor),
      (this.preload = preload),
      (this.createMusic = createMusic),
      (this.smoothLevels = smoothLevels),
      (this.attackVoices = attackVoices),
      (this.phaseVoice = phaseVoice),
      (this.signals = signals),
      (this.effectMix = effectMix),
      (this.fighter = fighterVoice ? new SamplePicker(fighterVoice) : null),
      (this.levels = {
        music: 1,
        effects: 1,
        voices: 1,
      }),
      (this.loadLoops = loadLoops),
      (this.enabled = soundPreference('sound')),
      (this.speech = soundPreference('voices')),
      (this.volume = volumePreference()),
      (this.clips = new Map()),
      (this.samples = new Map()),
      (this.loops = new Map()),
      (this.theme = 'music_combat'),
      (this.running = !0),
      (this.preview = !1),
      (this.voices = new Set()),
      (this.activeSignals = new Set()))
  }
  get audible() {
    return this.enabled && this.running && this.volume > 0 && this.ctx?.state === 'running'
  }
  loadsClip(t) {
    return this.streams?.handles(t) ||
      (!this.attackVoices && t === 'hero_atk') ||
      (!this.phaseVoice && t === 'boss_roar_5')
      ? !1
      : this.loadLoops || !Z(t)
  }
  unlock() {
    if (!(!this.enabled || !this.running || !window.AudioContext)) {
      if (!this.ctx) {
        ;(this.connectContext(new AudioContext()),
          (this.streams = this.createMusic?.(this.ctx, this.music, window)))
        for (let t of Object.keys(this.signals)) this.load(t)
        this.footsteps.prepare(this.floor)
        for (let preloadItem of this.preload) this.loadsClip(preloadItem) && this.load(preloadItem)
      }
      ;((this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') &&
        this.ctx.resume().catch(() => {}),
        this.syncMusic())
    }
  }
  connectContext(ctx) {
    ;((this.ctx = ctx),
      (this.limiter = ctx.createDynamicsCompressor()),
      (this.limiter.threshold.value = -10),
      this.limiter.connect(ctx.destination),
      this.connectOutput(this.limiter),
      (this.music = this.channel()),
      (this.effects = this.channel()),
      (this.footsteps = Y(ctx, this.effects, this.voices, (s) => this.sampleFile(s))),
      (this.dialogue = this.channel()),
      this.applyLevels(!0))
  }
  connectOutput(t) {
    ;((this.output = this.ctx.createGain()), this.output.connect(t), this.applyVolume(!0))
  }
  channel() {
    let gain = this.ctx.createGain()
    return (gain.connect(this.output), gain)
  }
  setLevels(t) {
    ;((this.levels = {
      ...t,
    }),
      t.effects || this.footsteps?.reset(),
      this.applyLevels(),
      this.syncMusic())
  }
  setGain(t, s, i) {
    if (!t) return
    let { gain } = t
    if (!this.smoothLevels || i || this.ctx.state !== 'running') {
      ;(this.smoothLevels && !i && gain.cancelScheduledValues(0), (gain.value = s))
      return
    }
    let currentTime = this.ctx.currentTime
    ;(gain.cancelScheduledValues(currentTime), gain.setTargetAtTime(s, currentTime, 0.005), gain.setValueAtTime?.(s, currentTime + 0.05))
  }
  applyLevels(t = !1) {
    ;(this.setGain(this.music, this.levels.music, t),
      this.setGain(this.effects, this.levels.effects, t),
      this.setGain(this.dialogue, this.speech ? this.levels.voices : 0, t),
      (!this.speech || !this.levels.voices) && this.fighter?.stop(this.ctx?.currentTime))
  }
  sampleFile(t, signal) {
    let i = audioUrl(t),
      samples = this.samples
    if (samples.has(i)) return samples.get(i)
    let n = () => {
        samples.get(i) === a && samples.delete(i)
      },
      a = fetch(i, {
        signal,
      })
        .then(async (l) => {
          if (!l.ok) throw new Error('Missing audio ' + t)
          let u = await l.arrayBuffer()
          return (signal?.throwIfAborted(), this.ctx.decodeAudioData(u))
        })
        .catch(n)
        .finally(() => signal?.removeEventListener('abort', n))
    return (
      samples.set(i, a),
      signal?.addEventListener('abort', n, {
        once: !0,
      }),
      a
    )
  }
  filesFor(t) {
    return this.effectMix?.[t]?.files ?? voiceFiles(t, this.fighter?.bank)
  }
  async load(t) {
    let s = []
    this.clips.set(t, s)
    let i = Object.hasOwn(this.signals, t) ? [this.signals[t]] : this.filesFor(t)
    for (let e of i) {
      let n = await this.sampleFile(e)
      if (n && (s.push(n), Z(t))) {
        let a = this.play(t, 0, 1, !0)
        ;(this.loops.set(t, a), this.mix())
      }
    }
  }
  play(t, s, i = 1, loop = !1, n = 0, a) {
    let clip = this.clips.get(t)
    if (!clip?.length || (!loop && !this.audible)) return
    let u = Object.hasOwn(this.signals, t),
      r = u ? this.activeSignals : this.voices
    if (!loop && r.size >= (u ? 3 : 22)) return
    let f = set2.has(t) || this.effectMix?.[t]?.vocal,
      m = t.startsWith('music_')
    if (
      (f && (!this.speech || !this.levels.voices)) ||
      (!loop && !f && !(m ? this.levels.music : this.levels.effects))
    )
      return
    let g = voiceClips.has(t) && this.fighter,
      buffer = g ? g.take(t, clip, this.ctx.currentTime) : clip[a?.take ?? Math.floor(Math.random() * clip.length)]
    if (!buffer) return
    let bufferSource = this.ctx.createBufferSource()
    ;((bufferSource.buffer = buffer), (bufferSource.loop = loop), (bufferSource.playbackRate.value = i))
    let gain = this.ctx.createGain(),
      v = !a && !loop ? this.effectMix?.[t] : null
    gain.gain.value = s * (v?.gain ?? 1)
    let y = bufferSource.connect(gain)
    if (a?.position && this.ctx.createPanner) {
      let panner = this.ctx.createPanner()
      ;((panner.panningModel = 'HRTF'),
        (panner.refDistance = 4),
        (panner.rolloffFactor = 0.22),
        (panner.positionX.value = a.position.x),
        (panner.positionY.value = a.position.y),
        (panner.positionZ.value = a.position.z),
        (y = y.connect(panner)))
    } else if (n && this.ctx.createStereoPanner) {
      let stereoPanner = this.ctx.createStereoPanner()
      ;((stereoPanner.pan.value = n), (y = y.connect(stereoPanner)))
    }
    let b = f ? this.dialogue : m ? this.music : this.effects
    return (
      y.connect(b ?? this.output),
      g && g.start(t, bufferSource, gain.gain, this.ctx.currentTime),
      loop || (r.add(bufferSource), (bufferSource.onended = () => r.delete(bufferSource))),
      a ? bufferSource.start(0, a.offset, a.gate) : bufferSource.start(),
      v?.tail && q(bufferSource, gain.gain, this.ctx.currentTime, v.tail),
      gain.gain
    )
  }
  syncMusic() {
    this.streams &&
      (!this.running || !this.enabled || this.preview || !this.volume || !this.levels.music
        ? this.streams.silence()
        : this.streams.select(this.theme))
  }
  finishMusic(t, s) {
    ;((this.theme = null), this.streams?.finish(t, s), this.mix())
  }
  mix() {
    this.syncMusic()
    let t = this.streams && !this.theme ? 0 : 0.24
    for (let [s, i] of this.loops) {
      let e = s === 'ambience_arena' ? t : s === this.theme ? 0.43 : 0
      if (this.preview) {
        i.value = 0
        continue
      }
      i.setTargetAtTime(e, this.ctx.currentTime, 0.39)
    }
  }
  run(running) {
    ;((this.running = running),
      !running || !this.enabled
        ? (this.footsteps?.reset(),
          this.streams?.silence(),
          this.fighter && !this.enabled && this.stopShots(),
          this.ctx?.suspend().catch(() => {}))
        : this.unlock())
  }
  toggle() {
    ;((this.enabled = !this.enabled), soundPreference('sound', this.enabled), this.run(this.running))
  }
  setVolume(t, { persist = !0 } = {}) {
    ;((this.volume = Math.min(1, Math.max(0, t))),
      this.volume || this.footsteps?.reset(),
      persist && volumePreference(this.volume),
      this.applyVolume(),
      this.syncMusic())
  }
  applyVolume(t = !1) {
    this.setGain(this.output, ht * this.volume, t)
  }
  toggleVoices() {
    ;((this.speech = !this.speech), soundPreference('voices', this.speech), this.applyLevels())
  }
  stopShots() {
    ;(this.footsteps?.reset(), this.fighter?.stop(this.ctx?.currentTime))
    for (let voice of this.voices) voice.stop()
    this.voices.clear()
    for (let activeSignal of this.activeSignals) activeSignal.stop()
    this.activeSignals.clear()
  }
  reset(preview = !1) {
    ;((this.preview = preview), (this.theme = 'music_combat'), this.stopShots(), this.mix())
  }
  footstep(floor = this.floor, s = !1) {
    this.audible && this.levels.effects && this.voices.size < 22 && this.footsteps?.play(floor, s)
  }
  update(t, s = pt) {
    for (let i of t) {
      let { kind, actor } = i
      if (kind === 'footstep') {
        isHero(actor) && this.footstep(i.surface, i.landing)
        continue
      }
      if ((kind === 'land' && isHero(actor) && this.footsteps?.landed(), isAlly(actor))) continue
      let a = i.stolen ? (i.weapon ?? actor.weapon) : (actor.visualWeapon ?? actor.weapon)
      if (
        !(this.audible && s(a, this, i)) &&
        !(
          (supportsScore(a, '*') ||
            supportsScore(actor.weapon, kind) ||
            i.cross ||
            (i.fusion && !i.hybrid) ||
            kind === 'airjump' ||
            kind === 'swap' ||
            kind === 'mark' ||
            kind === 'bolt') &&
          this.audible &&
          X(this, i)
        )
      ) {
        if (kind === 'death' || kind === 'rage') {
          if (
            ((this.theme = kind === 'rage' ? 'music_rage' : null), this.mix(), kind === 'rage' && !this.phaseVoice)
          )
            continue
          kind === 'death' && isBoss(actor) && (this.play('boss_death_3', 0.57), this.play('music_victory', 0.48))
        }
        for (let l of ft[kind] ?? []) (l[0] === 'hero_hurt' && isRival(actor)) || this.play(...l)
        ;(this.attackVoices && kind === 'hit' && !isRival(actor) && this.play('hero_atk', 0.19),
          this.attackVoices &&
            kind === 'heavy' &&
            this.fighter &&
            isHero(actor) &&
            this.play('hero_kiai_heavy', 0.21))
      }
    }
  }
}
export {
  soundPreference,
  volumePreference,
  q as c,
  SamplePicker,
  et as e,
  foleyUrl,
  stoneSamples,
  Y as h,
  audioUrl,
  AudioMixer,
}
