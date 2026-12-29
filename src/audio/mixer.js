import { cueCounts, voiceClips, voiceFiles } from '../skills/labels.js'
import { isHero, isBoss, isRival, isAlly } from '../animation/idle.js'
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
    constructor(t) {
      ;((this.bank = t), (this.previous = new Map()), (this.active = null))
    }
    take(t, s, i) {
      if (this.active && i < this.active.until && H[t] <= this.active.priority) return
      let e = this.previous.get(t),
        n = Math.floor(Math.random() * s.length)
      return (n === e && (n = (n + 1) % s.length), this.previous.set(t, n), s[n])
    }
    start(t, s, i, e) {
      this.stop(e)
      let n = t === 'hero_hurt' ? 0.48 : 0.74
      this.active = {
        source: s,
        level: i,
        until: e + n,
        priority: H[t],
      }
    }
    stop(t) {
      if (!this.active) return
      let { source: s, level: i } = this.active
      ;(i.setTargetAtTime(0, t, 0.012), s.stop(t + 0.05), (this.active = null))
    }
  }
var N = Math.PI * 2,
  { sin: k, exp: w } = Math,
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
  return s > 0 ? s * w(1 - s) : 0
}
function tt(o, t, s, i, e, n) {
  let { hz: a, decay: l, latch: u } = o,
    r = N * a * s * t,
    m = (0.86 * (k(r) + 0.48 * k(r * 1.96) + 0.28 * k(r * 3.81)) + 0.96 * i + 0.6 * e) * w(-l * t),
    g = (1.28 * n + 1.7 * e + 0.42 * k(r * 8.4)) * w(-155 * t),
    p = t - u * s,
    c = k(r * 8.63) + 0.62 * k(r * 22.9),
    h = (1.42 * n + 1.4 * e + 0.33 * c) * G(p, 0.0028),
    v = (0.29 * i + 0.52 * e + 0.09 * c) * w(-0.46 * l * t)
  return m + g + h + v
}
function st(o, t, s, i, e, n) {
  if (o === 'link') {
    let a = N * 146.83 * t,
      l = k(a) + 0.56 * k(a * 1.5) + 0.28 * k(a * 3.03),
      u = k(a * 5.29) + 0.43 * k(a * 8.24)
    return 0.35 * l * w(-11 * t) + 0.13 * u * w(-16 * t) + (1.8 * e + i + 0.83 * n) * w(-42 * t)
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
    e = o.createBuffer(2, i, P),
    n = e.getChannelData(0),
    a = e.getChannelData(1),
    l = [1, 0.964, 1.027][s],
    u = 94251 + s * 65537 + i,
    r = 0,
    f = 0,
    m = 0,
    g = 0
  for (let p = 0; p < i; p++) {
    u = (Math.imul(u, 1664525) + 1013904223) >>> 0
    let c = u / 2147483648 - 1
    ;((r += (c - r) * 0.77), (f += (r - f) * 0.31), (m += (f - m) * 0.068), (g += (m - g) * 0.012))
    let h = st(t, p / P, l, (m - g) * 3, f - m, r - f),
      v = Math.min(1, p / 10, (i - p - 1) / 640),
      y = 0.71 * Math.tanh(h),
      b = p > 287 ? a[p - 287] * 0.14 : 0,
      d = p > 433 ? n[p - 433] * 0.15 : 0
    ;((n[p] = v * (y + b)), (a[p] = v * (y + d)))
  }
  return e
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
  let { kind: s, hand: i, skill: e, finisher: n, index: a = 0, count: l = 1 } = t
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
  if (s === 'bolt') {
    let r = e === 'ult',
      f = (nt[e] ?? 1) * [1, 0.974, 1.024, 0.95, 1.012][a % 5],
      m = r ? 0.38 : e === 'attack' || n ? 0.65 : 0.48,
      g = r ? [0, -0.33, 0.33][a % 3] : i === 'left' ? -0.19 : 0.19
    ;(u(n ? 'break' : 'pulse', m, f, g), n && (!r || a === 17) && u('hit_boss_heavy', 0.32, 0.94))
  } else if (s === 'swap')
    (u('wind', 0.31, 1.31, weaponLook(t.weapon).cold ? 0.24 : -0.24), u('block', 0.17, 1.03))
  else if (s === 'mark') u('link', 0.23, [1, 0.75, 0.89, 1][t.marks])
  else if (s === 'link') u('link', 0.41, ot[Math.min(l, 6)])
  else {
    let r = s === 'airjump' ? (J[t.style ?? t.actor?.weapon] ?? J.nodachi) : it[s]
    if (!r) return !1
    for (let f of r) u(...f)
  }
  return !0
}
var foleyUrl = (o) => '/app/haven/foley/' + o + '.mp3',
  stoneSamples = ['stone-a', 'stone-b'].map(foleyUrl),
  rt = ['water-a', 'water-b', 'water-c'].map(foleyUrl),
  x = {
    stone: {
      files: stoneSamples,
      gain: 0.14,
    },
    water: {
      files: rt,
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
function Y(o, t, s, i) {
  let e = i ?? u,
    n = new Map(),
    a = new Set(),
    l = 0
  async function u(c) {
    let h = await fetch(c)
    if (h.ok) return o.decodeAudioData(await h.arrayBuffer())
  }
  function r(c) {
    if (n.has(c)) return n.get(c).ready
    let h = {
      clips: [],
      last: null,
    }
    return (
      n.set(c, h),
      (h.ready = Promise.all(
        c.files.map(async (v) => {
          try {
            let y = await e(v)
            y && h.clips.push(y)
          } catch {}
        }),
      ).then(() => {
        h.clips.length || n.delete(c)
      })),
      h.ready
    )
  }
  function f(c = 'stone') {
    let h = Object.hasOwn(x, c) ? x[c] : x.stone
    return h.landing ? Promise.all([r(h), r(h.landing)]) : r(h)
  }
  function m() {
    l = o.currentTime + 0.21
  }
  function g() {
    l = 0
    for (let c of a) s.delete(c) && c.stop()
    a.clear()
  }
  function p(c = 'stone', h = !1) {
    if (o.state !== 'running' || globalThis.document?.hidden || (!h && o.currentTime < l)) return
    let v = Object.hasOwn(x, c) ? x[c] : x.stone,
      y = h && v.landing ? v.landing : v,
      b = n.get(y)
    if (!b) {
      f(c)
      return
    }
    let { clips: d } = b
    if (!d.length) return
    let L = Math.floor(Math.random() * d.length)
    ;((b.last = d[L] === b.last ? d[(L + 1) % d.length] : d[L]), h ? m() : (l = o.currentTime + 0.145))
    let _ = o.createBufferSource()
    ;((_.buffer = b.last), (_.playbackRate.value = (h ? 0.85 : 1) * (1 + (Math.random() * 2 - 1) * 0.06)))
    let T = o.createGain()
    ;((T.gain.value = y.gain * (h ? 1.25 : 1)),
      _.connect(T),
      T.connect(t),
      s.add(_),
      a.add(_),
      (_.onended = () => {
        ;(s.delete(_), a.delete(_), _.disconnect(), T.disconnect())
      }),
      _.start())
  }
  return {
    prepare: f,
    play: p,
    landed: m,
    reset: g,
  }
}
var ct = new Set([...voiceClips, 'boss_atk', 'boss_roar_5', 'boss_death_3']),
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
    loadLoops: t = !0,
    fighterVoice: s,
    attackVoices: i = !0,
    phaseVoice: e = !0,
    smoothLevels: n = !1,
    createMusic: a,
    signals: l = {},
    effectMix: u,
    floor: r = 'stone',
    preload: f = lt,
  } = {}) {
    ;((this.floor = r),
      (this.preload = f),
      (this.createMusic = a),
      (this.smoothLevels = n),
      (this.attackVoices = i),
      (this.phaseVoice = e),
      (this.signals = l),
      (this.effectMix = u),
      (this.fighter = s ? new SamplePicker(s) : null),
      (this.levels = {
        music: 1,
        effects: 1,
        voices: 1,
      }),
      (this.loadLoops = t),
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
        for (let t of this.preload) this.loadsClip(t) && this.load(t)
      }
      ;((this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') &&
        this.ctx.resume().catch(() => {}),
        this.syncMusic())
    }
  }
  connectContext(t) {
    ;((this.ctx = t),
      (this.limiter = t.createDynamicsCompressor()),
      (this.limiter.threshold.value = -10),
      this.limiter.connect(t.destination),
      this.connectOutput(this.limiter),
      (this.music = this.channel()),
      (this.effects = this.channel()),
      (this.footsteps = Y(t, this.effects, this.voices, (s) => this.sampleFile(s))),
      (this.dialogue = this.channel()),
      this.applyLevels(!0))
  }
  connectOutput(t) {
    ;((this.output = this.ctx.createGain()), this.output.connect(t), this.applyVolume(!0))
  }
  channel() {
    let t = this.ctx.createGain()
    return (t.connect(this.output), t)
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
    let { gain: e } = t
    if (!this.smoothLevels || i || this.ctx.state !== 'running') {
      ;(this.smoothLevels && !i && e.cancelScheduledValues(0), (e.value = s))
      return
    }
    let n = this.ctx.currentTime
    ;(e.cancelScheduledValues(n), e.setTargetAtTime(s, n, 0.005), e.setValueAtTime?.(s, n + 0.05))
  }
  applyLevels(t = !1) {
    ;(this.setGain(this.music, this.levels.music, t),
      this.setGain(this.effects, this.levels.effects, t),
      this.setGain(this.dialogue, this.speech ? this.levels.voices : 0, t),
      (!this.speech || !this.levels.voices) && this.fighter?.stop(this.ctx?.currentTime))
  }
  sampleFile(t, s) {
    let i = audioUrl(t),
      e = this.samples
    if (e.has(i)) return e.get(i)
    let n = () => {
        e.get(i) === a && e.delete(i)
      },
      a = fetch(i, {
        signal: s,
      })
        .then(async (l) => {
          if (!l.ok) throw new Error('Missing audio ' + t)
          let u = await l.arrayBuffer()
          return (s?.throwIfAborted(), this.ctx.decodeAudioData(u))
        })
        .catch(n)
        .finally(() => s?.removeEventListener('abort', n))
    return (
      e.set(i, a),
      s?.addEventListener('abort', n, {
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
  play(t, s, i = 1, e = !1, n = 0, a) {
    let l = this.clips.get(t)
    if (!l?.length || (!e && !this.audible)) return
    let u = Object.hasOwn(this.signals, t),
      r = u ? this.activeSignals : this.voices
    if (!e && r.size >= (u ? 3 : 22)) return
    let f = ct.has(t) || this.effectMix?.[t]?.vocal,
      m = t.startsWith('music_')
    if (
      (f && (!this.speech || !this.levels.voices)) ||
      (!e && !f && !(m ? this.levels.music : this.levels.effects))
    )
      return
    let g = voiceClips.has(t) && this.fighter,
      p = g ? g.take(t, l, this.ctx.currentTime) : l[a?.take ?? Math.floor(Math.random() * l.length)]
    if (!p) return
    let c = this.ctx.createBufferSource()
    ;((c.buffer = p), (c.loop = e), (c.playbackRate.value = i))
    let h = this.ctx.createGain(),
      v = !a && !e ? this.effectMix?.[t] : null
    h.gain.value = s * (v?.gain ?? 1)
    let y = c.connect(h)
    if (a?.position && this.ctx.createPanner) {
      let d = this.ctx.createPanner()
      ;((d.panningModel = 'HRTF'),
        (d.refDistance = 4),
        (d.rolloffFactor = 0.22),
        (d.positionX.value = a.position.x),
        (d.positionY.value = a.position.y),
        (d.positionZ.value = a.position.z),
        (y = y.connect(d)))
    } else if (n && this.ctx.createStereoPanner) {
      let d = this.ctx.createStereoPanner()
      ;((d.pan.value = n), (y = y.connect(d)))
    }
    let b = f ? this.dialogue : m ? this.music : this.effects
    return (
      y.connect(b ?? this.output),
      g && g.start(t, c, h.gain, this.ctx.currentTime),
      e || (r.add(c), (c.onended = () => r.delete(c))),
      a ? c.start(0, a.offset, a.gate) : c.start(),
      v?.tail && q(c, h.gain, this.ctx.currentTime, v.tail),
      h.gain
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
  run(t) {
    ;((this.running = t),
      !t || !this.enabled
        ? (this.footsteps?.reset(),
          this.streams?.silence(),
          this.fighter && !this.enabled && this.stopShots(),
          this.ctx?.suspend().catch(() => {}))
        : this.unlock())
  }
  toggle() {
    ;((this.enabled = !this.enabled), soundPreference('sound', this.enabled), this.run(this.running))
  }
  setVolume(t, { persist: s = !0 } = {}) {
    ;((this.volume = Math.min(1, Math.max(0, t))),
      this.volume || this.footsteps?.reset(),
      s && volumePreference(this.volume),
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
    for (let t of this.voices) t.stop()
    this.voices.clear()
    for (let t of this.activeSignals) t.stop()
    this.activeSignals.clear()
  }
  reset(t = !1) {
    ;((this.preview = t), (this.theme = 'music_combat'), this.stopShots(), this.mix())
  }
  footstep(t = this.floor, s = !1) {
    this.audible && this.levels.effects && this.voices.size < 22 && this.footsteps?.play(t, s)
  }
  update(t, s = pt) {
    for (let i of t) {
      let { kind: e, actor: n } = i
      if (e === 'footstep') {
        isHero(n) && this.footstep(i.surface, i.landing)
        continue
      }
      if ((e === 'land' && isHero(n) && this.footsteps?.landed(), isAlly(n))) continue
      let a = i.stolen ? (i.weapon ?? n.weapon) : (n.visualWeapon ?? n.weapon)
      if (
        !(this.audible && s(a, this, i)) &&
        !(
          (supportsScore(a, '*') ||
            supportsScore(n.weapon, e) ||
            i.cross ||
            (i.fusion && !i.hybrid) ||
            e === 'airjump' ||
            e === 'swap' ||
            e === 'mark' ||
            e === 'bolt') &&
          this.audible &&
          X(this, i)
        )
      ) {
        if (e === 'death' || e === 'rage') {
          if (
            ((this.theme = e === 'rage' ? 'music_rage' : null), this.mix(), e === 'rage' && !this.phaseVoice)
          )
            continue
          e === 'death' && isBoss(n) && (this.play('boss_death_3', 0.57), this.play('music_victory', 0.48))
        }
        for (let l of ft[e] ?? []) (l[0] === 'hero_hurt' && isRival(n)) || this.play(...l)
        ;(this.attackVoices && e === 'hit' && !isRival(n) && this.play('hero_atk', 0.19),
          this.attackVoices &&
            e === 'heavy' &&
            this.fighter &&
            isHero(n) &&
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
