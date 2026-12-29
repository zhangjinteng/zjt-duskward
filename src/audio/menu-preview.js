import { h as dt } from './playback.js'
import { outfits } from '../config/outfits.js'
import { SampleBank } from './sample-bank.js'
import { SamplePicker, audioUrl, AudioMixer } from './mixer.js'
import { cueCounts, voiceClips } from '../skills/labels.js'

var previewClips = {
    dash: 'dash',
    roll: 'evade',
    guard: 'block',
  },
  MenuAudio = class extends AudioMixer {
    constructor(t, i) {
      ;(super({
        loadLoops: !1,
        attackVoices: !1,
        smoothLevels: !0,
        effectMix: dt,
      }),
        (this.encounter = t?.ctx ? t : null),
        this.connectContext(this.encounter?.ctx ?? new AudioContext()),
        this.encounter?.limiter.disconnect(),
        (this.controller = new AbortController()),
        (this.samples = i.samples),
        (this.bankCues = i.bankCues),
        (this.shared = t?.samples),
        (this.files = new Map()),
        (this.indices = new Map()),
        (this.generation = 0))
    }
    sampleFile(t, i) {
      return this.shared?.get(audioUrl(t)) ?? super.sampleFile(t, i)
    }
    resetSamples() {
      ;(this.controller.abort(),
        (this.controller = new AbortController()),
        this.clips.clear(),
        this.files.clear(),
        this.indices.clear())
    }
    sample(t, i, n = !1) {
      let r = voiceClips.has(t)
      if (r ? !this.speech || !this.levels.voices : !this.levels.effects) return
      let o = i ?? this.indices.get(t) ?? 0,
        l = this.fighter.bank,
        a = r ? l + '/' + t : t
      this.files.has(a) || (this.files.set(a, this.filesFor(t)), this.bankCues.add(t))
      let s = this.files.get(a),
        c = s[o]
      if (c)
        return (
          n && i == null && this.indices.set(t, (o + 1) % s.length),
          this.sampleFile(c, this.controller.signal)
        )
    }
    prime(t, i) {
      this.fighter = new SamplePicker(outfits[t].voice)
      for (let n of i) previewClips[n] && this.sample(previewClips[n])
      i.includes('guard') && this.sample('hero_kiai_heavy')
    }
    play(t, i, n, r, o, l) {
      if (!this.audible || r || t.startsWith('music_') || t.startsWith('ambience_')) return
      if (!cueCounts[t]) return super.play(t, i, n, !1, o, l)
      let a = this.sample(t, l?.take, !0)
      if (!a) return
      let s = this.generation,
        c = performance.now() + 100
      a.then((u) => {
        !u ||
          this.generation !== s ||
          performance.now() > c ||
          (this.clips.set(t, [u]),
          super.play(
            t,
            i,
            n,
            !1,
            o,
            l && {
              ...l,
              take: 0,
            },
          ))
      })
    }
    silence() {
      this.enabled &&
        ((this.enabled = !1), this.generation++, this.stopShots(), this.ctx.suspend().catch(() => {}))
    }
    dispose() {
      ;(this.controller.abort(),
        this.limiter.disconnect(),
        this.encounter
          ? this.encounter.limiter.connect(this.ctx.destination)
          : this.ctx.close().catch(() => {}))
    }
  }

function createPreviewAudio(e, t) {
  let i = new SampleBank(),
    n,
    r,
    o,
    l,
    a,
    s,
    c,
    u,
    f
  function h(d) {
    !a || a.playing === d || ((a.playing = d), f?.(d))
  }
  function b() {
    if (!a) return
    let d = e.enabled('effects') ? e.level('effects') : 0,
      g = e.speech ? e.level('voices') : 0
    if (!u || document.hidden || !e.volume || !(d || g)) {
      ;(h(!1), s?.silence(), o?.silence())
      return
    }
    if (!o) {
      if (!window.AudioContext) return
      try {
        o = new MenuAudio(l, i)
      } catch {
        return
      }
    }
    if (
      (d || h(!1),
      (o.enabled = !0),
      (o.volume = e.volume),
      (o.speech = e.speech),
      o.applyVolume(),
      o.setLevels({
        music: 0,
        effects: d,
        voices: g,
      }),
      o.ctx.resume().catch(() => {}),
      a.ready)
    )
      return s?.warm()
    let v = a
    ;(o.prime(v.plan.id, v.bindings),
      (v.ready = import('../audio/combat.js').then(({ createCombatAudio: E }) => {
        if (a === v) return ((s ??= E(o)), s.prepare(v.plan, v.bindings, v.partner))
      })))
  }
  function m() {
    ;(h(!1), s?.stop(), a && o?.silence(), (a = null))
  }
  function p() {
    ;(m(),
      c?.(),
      document.removeEventListener('visibilitychange', b),
      s?.dispose(),
      o?.dispose(),
      l && i.clear(),
      (s = c = o = null))
  }
  return {
    attach(d) {
      ;((o || a || c) && p(), (l = d), i.stage(d))
    },
    onPlayback(d) {
      return (
        (f = d),
        () => {
          f = null
        }
      )
    },
    prepare(d, g, v) {
      return (
        m(),
        (n !== d.id || r !== v?.id) &&
          (s?.dispose(), (s = null), o?.resetSamples(), i.clear(), (n = d.id), (r = v?.id)),
        (a = {
          plan: d,
          bindings: g,
          partner: v,
          playing: !1,
        }),
        c
          ? b()
          : (document.addEventListener('visibilitychange', b),
            (c = t.listen((E, P) => {
              ;((u = !E && P), b())
            }))),
        a.ready
      )
    },
    update(d) {
      ;(a && !a.playing && o?.audible && o.levels.effects && h(!0), s?.update(d))
    },
    sync: b,
    stop: m,
    dispose: p,
  }
}

export { createPreviewAudio }
