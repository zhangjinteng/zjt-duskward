import { b as S, c as w, e as q, f as A, h as C } from './playback.js'
import { outfits } from '../config/outfits.js'
import { isHero } from '../animation/idle.js'
var p = (e) => 'cues/' + e + '.mp3',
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
  E = (e) => e.type === 'vent' && !e.fired
function h(e, t, s) {
  let n = e.play(t, s)
  return (n && e.streams?.duck(0.77, 0.32), n)
}
function V(e, t) {
  ;(t.kind !== 'parry' && t.kind !== 'finish') ||
    !isHero(t.actor) ||
    !e.levels.effects ||
    (t.kind === 'finish' ? e.streams?.duck(0.71, 0.27) : e.streams?.duck(0.83, 0.13))
}
function G(e) {
  let t = 0,
    s = !1,
    n
  function i() {
    ;(n?.setTargetAtTime(0, e.ctx.currentTime, 0.015), (n = void 0))
  }
  function c(l) {
    if (l.result) return i()
    let d = l.boss.phase
    ;(e.streams?.phase(d),
      t !== d &&
        l.foe.cast &&
        ((t = d),
        i(),
        t === 1 && (n = h(e, 'vigil', 0.44)),
        t === 2 && (n = h(e, 'caldera', 0.52)),
        t === 3 && (n = h(e, 'lastToll', 0.54))),
      t === 3 && !s && l.dangers.some(E) && ((s = !0), i(), h(e, 'fracture', 0.76)))
    let { events: u } = l
    for (let o = 0; o < u.length; o++) {
      let a = u[o]
      a.kind === 'overload' ? h(e, 'quench', 0.58) : V(e, a)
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
function L(e) {
  let t = !1
  return {
    update(s) {
      if (s.battle.result) return
      let n = s.phase === 'exposed'
      ;(e.streams?.phase(n ? 3 : s.remaining.length ? 1 : 2), !t && n && ((t = !0), e.play('sunrise', 0.24)))
      let { events: i } = s.battle
      for (let c = 0; c < i.length; c++) V(e, i[c])
    },
    reset() {
      ;(e.streams?.reset(), (t = !1))
    },
  }
}
function _(e = A) {
  return new Map([
    ['music_combat', e[0]],
    ['music_rage', e.at(-1)],
  ])
}
function O(e) {
  let t = {
    ...C,
  }
  for (let [s, n] of _(e))
    t[s] = {
      files: [n.file],
    }
  return t
}
function j(e, t, s, n) {
  if (!s.Audio || !e.createMediaElementSource) return
  let i = _(n),
    c = e.createGain()
  c.connect(t)
  let f = w(s, e, c, v),
    l = new Map()
  for (let [r, g] of Object.entries(q))
    l.set(r, {
      ...g,
      onEnded: v,
    })
  let { duck: d, restore: u } = S(e, c.gain),
    o,
    a = 1,
    k = !1,
    m
  function v() {
    let r = m
    ;((m = null), r?.())
  }
  function b(r, g) {
    if (k) return
    ;((k = !0), u())
    let x = o && l.get(r ? 'victory' : 'defeat')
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
      o && f.active && d(r, g)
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
        u())
    },
    silence() {
      ;((o = void 0), f.silence(), u(), v())
    },
    dispose() {
      ;((m = null), f.dispose(), c.disconnect())
    },
  }
}
function N(e, t, s) {
  return {
    fighterVoice: outfits[e].voice,
    attackVoices: !1,
    phaseVoice: !1,
    smoothLevels: !0,
    signals: t,
    effectMix: O(s),
    createMusic: (n, i, c) => j(n, i, c, s),
  }
}
export { D as a, F as b, G as c, L as d, N as e }
