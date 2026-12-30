// 信号、心跳、环境与音乐的生命周期。
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
import { a as ie } from '../../shaders/forge-glsl.js'
import { b as ml, c as Ss } from '../../audio/playback.js'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  _d as ShaderMaterial,
  dd as ce,
  j as ze,
  nc as et,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { mirrorPaneCenter, Un } from './mirror-panes.js'
import { Ue, groundOffset } from './reflection.js'
import { ea } from './forge-materials.js'
import { Eo } from './duel-timing.js'
import { Xo, Lv, Rv, Fv, nf, Dv, of } from './dialogue.js'

var signals = {
    morrow_signal: '/app/motions/audio/morrow/hall.mp3',
  },
  Ik = '/app/motions/audio/morrow/dialogue.mp3',
  Bk = new Set(['tell', 'perfectLock', 'airLock', 'toll', 'heartbeat', 'huntWarn', 'seal']),
  Ek = new Set(['crack', 'scatter', 'wind', 'bow', 'depth', 'pulse', 'pass', 'through']),
  Uf = {
    crack: 0.085,
    scatter: 0.09,
    swing: 0.075,
    depth: 0.13,
    bow: 0.055,
    warn: 0.16,
    huntCut: 0.075,
    miss: 0.075,
    shear: 0.075,
    cleave: 0.075,
    dash: 0.09,
    commit: 0.09,
    airLand: 0.08,
    land: 0.08,
  }
function createHallAudio(/** @type {PresentationTypes.Mixer} */ t, /** @type {THREE.PerspectiveCamera} */ e) {
  let map = /** @type {Map<string, number>} */ (new Map()),
    map2 = /** @type {Map<string, number>} */ (new Map()),
    set = /** @type {Set<PresentationTypes.HallSignal>} */ (new Set()),
    /** @type {BoundariesTypes.Position | null} */ r,
    /** @type {Promise<AudioBuffer|void> | PresentationTypes.HallBuffer | null} */ o = null,
    /** @type {AudioBuffer | null} */ s = null
  function c() {
    /** @type {Promise<AudioBuffer | void> | PresentationTypes.HallBuffer | null} */
    let p = /** @type {typeof o} */ (t.samples?.get?.(Ik) ?? null)
    p !== o &&
      ((o = p),
      (s = null),
      p && typeof p.then == 'function'
        ? p.then(
            (h) => {
              o === p && (s = h ?? null)
            },
            () => {},
          )
        : p && (s = p))
  }
  function l() {
    if (!t.speech || !t.levels?.voices || !t.voices?.size) return !1
    c()
    for (let voice of t.voices) {
      /** @type {PresentationTypes.HallBuffer | null} */
      let buffer = voice?.buffer
      if (buffer && ((s && buffer === s) || (typeof buffer.file == 'string' && buffer.file.includes('dialogue')))) return !0
    }
    return !1
  }
  function u(/** @type {number} */ p) {
    if (!t.voices?.size && !t.activeSignals?.size) {
      set.clear()
      return
    }
    for (let h of set) h.expires <= p && set.delete(h)
  }
  function f(/** @type {string|string[]} */ p, h = 0.016, /** @type {AudioParam | PresentationTypes.HallBus | null} */ m = null, /** @type {AudioParam | null} */ v = null) {
    if (!set.size) return
    let x = t.ctx?.currentTime ?? 0
    u(x)
    let g = !!(m && typeof m == 'object' && (Object.hasOwn(m, 'force') || Object.hasOwn(m, 'exceptGain'))),
      y = g ? !!/** @type {PresentationTypes.HallBus} */ (m).force : !1,
      w = v ?? (g ? (/** @type {PresentationTypes.HallBus} */ (m).exceptGain ?? null) : m),
      M = p === 'all',
      k = Array.isArray(p) ? p : null
    for (let z of set)
      (w && z.gain === w) ||
        (!y && (z.priority === 0 || (M && z.priority <= 1))) ||
        ((M || (k ? k.includes(/** @type {string} */ (z.group)) : z.group === p)) &&
          (z.gain?.setTargetAtTime?.(0, x, h), set.delete(z)))
  }
  /** @param {PresentationTypes.Located} [position] @param {PresentationTypes.HallPlay|null} [g] */
  function d(/** @type {string} */ p, /** @type {number} */ h, m = 1, v = 0, position, g = null) {
    let y = p === 'pulse' || p === 'bow'
    if (!t.audible || !(y ? t.levels.music : t.levels.effects)) return
    let clip = t.clips.get('morrow_signal')
    if (!clip?.length || !Object.hasOwn(Eo, p)) return
    let currentTime = /** @type {AudioContext} */ (t.ctx).currentTime
    if ((u(currentTime), Ek.has(p) && t.voices.size >= 14)) return
    let k = position?.castSerial ?? g?.castSerial ?? null
    if (Object.hasOwn(Uf, p)) {
      let G = map.get(p)
      if ((k == null || k === map2.get(p)) && G != null && currentTime >= G && currentTime - G < Uf[/** @type {keyof typeof Uf} */ (p)]) return
    }
    let [offset, gate] = Eo[/** @type {keyof typeof Eo} */ (p)],
      b = Bk.has(p) ? 'morrow_signal' : y ? 'music_morrow' : 'morrow_hall'
    t.clips.get(b) !== clip && t.clips.set(b, clip)
    let /** @type {BoundariesTypes.MixPlayOptions} */ T = {
        offset,
        gate,
      },
      priority = g?.priority ?? Rv(p),
      S = y ? 1 : Dv(priority, set.size, t.voices?.size ?? 0, l()),
      _ = h * S,
      L = !!(position && Number.isFinite(position.x) && Number.isFinite(position.z)),
      A = Number.isFinite(m) && m > 0 ? m : 1,
      R = p === 'egress' && L && A === 1 ? 1.06 : A,
      F = Xo(v),
      D = !!(g?.carry || (p === 'egress' && L))
    if (L && r) {
      let position2 = Fv(/** @type {IdleTypes.PlanarPoint} */ (position), r, e)
      position2.distance > 0.5 && /** @type {Partial<AudioContext>} */ (t.ctx).createPanner
        ? ((T.position = {
            x: position2.x,
            y: position2.y,
            z: position2.z,
          }),
          (F = 0),
          D && (_ = Math.min(0.95, _ * nf(position2, !0))))
        : position2.distance > 0.5 && ((F = Xo(position2.stereoPan)), (_ *= D ? nf(position2, !1) : position2.stereoAtten * position2.rearScale))
    }
    let gain = t.play(b, _, R, !1, F, T)
    if (
      gain &&
      (Object.hasOwn(Uf, p) && (map.set(p, currentTime), k != null ? map2.set(p, k) : map2.delete(p)),
      y ||
        set.add({
          gain,
          group: g?.group !== void 0 ? g.group : Lv(p),
          priority,
          expires: currentTime + gate / Math.max(0.5, R),
          name: p,
        }),
      p === 'egress' && L && !g?.layered)
    ) {
      let G = {
        group: 'mirror',
        priority: 1,
        carry: !0,
        layered: !0,
      }
      ;(d('shed', Math.min(0.42, h * 1.12), 1.08, v, position, G), d('catch', Math.min(0.38, h), 1.08, v, position, G))
    }
    return gain
  }
  return {
    play: d,
    choke: f,
    listen(/** @type {BoundariesTypes.Position} */ p) {
      r = p
    },
    reset() {
      ;(f('all', 0.014, {
        force: !0,
      }),
        map.clear(),
        map2.clear(),
        set.clear(),
        (r = null))
    },
  }
}
function createBossScore(/** @type {PresentationTypes.Mixer} */ t) {
  let e = !1,
    set = new Set(),
    a = {
      parry: {
        key: '',
        streak: 0,
        at: -1 / 0,
      },
      hurt: {
        key: '',
        streak: 0,
        at: -1 / 0,
      },
    },
    i = (/** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2) => {
      if (!position || !position2) return !1
      let s = Number.isFinite(position.x),
        c = Number.isFinite(position2.x),
        l = Number.isFinite(position.z),
        u = Number.isFinite(position2.z)
      return !s && !c && !l && !u ? !0 : s && c && l && u && Math.hypot(position.x - position2.x, position.z - position2.z) < 0.05
    }
  return {
    update(/** @type {DuelTypes.EventFrame} */ { events, hero }) {
      set.clear()
      let /** @type {IdleTypes.PlanarPoint[]} */ s = [],
        /** @type {IdleTypes.PlanarPoint[]} */ c = [],
        l = t.ctx?.currentTime ?? 0
      for (let event of events)
        if (!(event.actor && (event.actor.rival || (hero && event.actor !== hero)))) {
          if (event.kind === 'parry') {
            if (s.some((p) => i(p, event))) {
              set.add(event)
              continue
            }
            let f = Number.isFinite(event.x) && Number.isFinite(event.z) ? event : void 0,
              d = of(event, e, a, l)
            ;(t.audible && t.levels.effects && t.hall?.choke?.(['cast', 'outcome'], 0.014),
              t.hall?.play(d.sample, d.gain, d.rate, 0, f) && (set.add(event), s.push(event), event.perfect || (e = !e)))
          } else if (event.kind === 'hurt') {
            if (event.damage === 0) {
              set.add(event)
              continue
            }
            if (c.some((p) => i(p, event))) {
              set.add(event)
              continue
            }
            let f = Number.isFinite(event.x) && Number.isFinite(event.z) ? event : void 0,
              d = of(event, e, a, l)
            ;(t.audible && t.levels.effects && t.hall?.choke?.('cast', 0.014),
              t.hall?.play(d.sample, d.gain, d.rate, 0, f) &&
                (set.add(event), c.push(event), t.play?.('hero_hurt', 0.46)))
          }
        }
    },
    covers(/** @type {DuelTypes.DuelEvent} */ r) {
      return set.has(r)
    },
    reset() {
      ;((e = !1),
        set.clear(),
        (a.parry = {
          key: '',
          streak: 0,
          at: -1 / 0,
        }),
        (a.hurt = {
          key: '',
          streak: 0,
          at: -1 / 0,
        }))
    },
  }
}
var Wk = [0, 7, 3, 0, -5, 7, 12, 3]
function cameraRelativePan(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number[]} */ e, /** @type {Partial<IdleTypes.PlanarPoint> | undefined} */ position2) {
  if (!position || !e || !position2 || !Number.isFinite(position2.x) || !Number.isFinite(position2.z)) return 0
  let a = /** @type {number} */ (position2.x) - position.x,
    i = /** @type {number} */ (position2.z) - position.z
  return (e[0] * a + e[2] * i) / Math.max(1, Math.hypot(a, i))
}
function Hf(/** @type {PresentationTypes.Mixer} */ t, /** @type {THREE.PerspectiveCamera} */ e) {
  let n = {
      pane: -1,
      age: 0,
    },
    a = -1,
    i = 0,
    pane = -1,
    o = 0,
    /** @type {DuelTypes.Transit | null} */ s = null,
    c = !1,
    l = -1,
    /** @type {AudioParam | null} */ u = null,
    /** @type {string | null} */ f = null,
    /** @type {DuelTypes.Cast | null} */ d = null,
    /** @type {string | null} */ p = null,
    h = !1,
    m = !1,
    /** @type {Set<AudioParam>} */ set = new Set()
  function x(/** @type {DuelTypes.Transit} */ P) {
    return !!P && P.stage === 'land' && !P.aborted && (P.progress == null || P.progress >= 1 - 1e-6)
  }
  function g(/** @type {AudioParam | null} */ P, b = 0.016) {
    P && P.setTargetAtTime?.(0, t.ctx?.currentTime ?? 0, b)
  }
  function y() {
    let P = t.ctx?.currentTime ?? 0
    for (let b of set) b.setTargetAtTime?.(0, P, 0.016)
    set.clear()
  }
  function w(P = !1) {
    ;(g(u, P ? 0.014 : 0.016),
      (u = null),
      P && t.hall?.choke?.('mirror', 0.014),
      (s = null),
      (c = !1),
      (l = -1))
  }
  function M() {
    ;(y(),
      w(!1),
      (pane = n.pane = -1),
      (a = -1),
      (i = 0),
      (f = null),
      (d = null),
      (p = null),
      (h = !1),
      (m = !1))
  }
  function k(/** @type {boolean} */ P, /** @type {number} */ b, /** @type {number} */ T, /** @type {number} */ C) {
    if (!t.audible || !(P ? t.levels.music : t.levels.effects) || t.voices.size >= 16) return
    let S = t.hall?.play(P ? 'bow' : 'depth', b, T, C)
    if (P && S) {
      if (set.size >= 3) {
        let _ = /** @type {AudioParam} */ (set.values().next().value)
        ;(_.setTargetAtTime(0, /** @type {AudioContext} */ (t.ctx).currentTime, 0.022), set.delete(_))
      }
      set.add(S)
    }
  }
  function z(/** @type {DuelTypes.BattleView} */ P, /** @type {number} */ b) {
    if (!b) return n
    let { foe, hero, boss: boss2, events, combat } = P,
      mind = foe.mind,
      clock = combat.clock
    if (P.result || mind.awake !== 1 || ea(mind) || mind.decision || mind.verdict)
      return (s && !x(s) && t.hall?.choke?.('mirror', 0.014), M(), n)
    let F = mind.stage === 'turn' && f !== 'turn',
      D = (!!mind.split && !h) || (!!mind.future && !m)
    ;(mind.stage === 'stunned' && f !== 'stunned') || F || D
      ? (y(), t.hall?.choke?.(['cast', 'mirror'], 0.014))
      : ((d && mind.cast !== d && f === 'cast' && d.next < (d.hits?.length ?? 1)) ||
          (p === 'launch' && mind.stage !== 'airPursuit' && mind.stage !== 'cast')) &&
        t.hall?.choke?.('cast', 0.014)
    let elements = e.matrixWorld.elements,
      transit = mind.transit
    if (transit) {
      if (
        (transit !== s
          ? (g(u, 0.016), (u = null), (s = transit), (c = !1), (l = transit.exit))
          : transit.stage === 'through' && c && transit.exit !== l && (g(u, 0.014), (u = null), (c = !1), (l = transit.exit)),
        transit.stage === 'through' && !c && transit.progress >= 0.42)
      ) {
        if (
          ((c = !0),
          (l = transit.exit),
          transit.exit >= 0 && !mind.panes[transit.exit]?.broken && t.audible && t.levels.effects && t.voices.size < 14)
        ) {
          let J = mirrorPaneCenter(transit.exit)
          u = t.hall?.play('pass', 0.12, 1.04, 0.84 * cameraRelativePan(hero, elements, J), J) ?? null
        }
      } else (transit.stage === 'exit' || transit.stage === 'land') && (g(u, 0.014), (u = null))
    } else if (s) {
      let J = !x(s) || mind.stage === 'stunned' || mind.stage === 'turn' || !!mind.split || !!mind.future
      w(J)
    }
    let H = (mind.stage === 'hunt' || mind.stage === 'stunned') && mind.phase <= 1
    if (
      (H || (pane = n.pane = -1),
      n.pane >= 0 && ((n.age += b), n.age >= 0.46 && (n.pane = -1)),
      pane >= 0 &&
        (o -= b) <= 0 &&
        (mind.panes[pane].broken ||
          ((n.pane = pane),
          (n.age = 0),
          t.audible &&
            t.levels.effects &&
            t.voices.size < 16 &&
            t.play('morrow_step_return', 0.043, 0.78, !1, 0.92 * cameraRelativePan(hero, elements, mirrorPaneCenter(pane)))),
        (pane = -1)),
      H &&
        events.some((event) => event.kind === 'footstep' && event.actor === hero) &&
        ((pane = Un(mind.panes, hero, boss2, () => !0)), pane >= 0))
    ) {
      let position = mirrorPaneCenter(pane)
      o = 0.063 + (2 * Math.hypot(position.x - hero.x, position.z - hero.z)) / 343
    }
    ;(mind.split || mind.future || mind.stage === 'turn') && y()
    let Z = 0,
      N = 1,
      B,
      Y = !1
    for (let event of events) event.kind === 'hurt' && (!event.actor || event.actor === hero) && (Y = !0)
    for (let event2 of events) {
      if (event2.kind === 'parry' && !event2.actor?.rival) {
        ;((Z = event2.perfect ? 0.21 : 0.14), (B = boss2))
        continue
      }
      if (event2.kind === 'morrow') {
        if (
          ((event2.cue === 'shatter' || event2.cue === 'perfectGap') && y(),
          event2.cue === 'egress' && (g(u, 0.014), (u = null)),
          event2.cue === 'resonate' || event2.cue === 'perfectCut')
        ) {
          let pane2 = /** @type {number} */ (event2.pane),
            O = event2.site ?? (pane2 >= 0 ? mirrorPaneCenter(pane2) : boss2),
            U = Wk[(Math.max(0, pane2) + /** @type {number} */ (event2.note)) % 8],
            q = combat.rules.tier === 'hard' ? 0.749 : 1
          k(!0, event2.cue === 'perfectCut' ? 0.095 : 0.07, q * 2 ** (U / 12), 0.74 * cameraRelativePan(hero, elements, O))
        }
        event2.cue === 'airReverse' || event2.cue === 'reversal' || event2.cue === 'turnback'
          ? ((Z = 0.43), (N = 0.88), (B = boss2))
          : !Z &&
            (event2.cue === 'shatter' || event2.cue === 'caught' || event2.cue === 'slam') &&
            ((Z = event2.cue === 'slam' && Y ? 0.19 : 0.27),
            (B = event2.site ?? event2),
            (N = event2.cue === 'caught' ? 0.71 : 1.13))
      }
    }
    return (
      Z && (clock - a > 0.16 || Z > i) && (k(!1, Z, N, 0.36 * cameraRelativePan(hero, elements, B)), (a = clock), (i = Z)),
      (f = mind.stage),
      (d = mind.cast),
      (p = mind.airPursuit?.stage ?? null),
      (h = !!mind.split),
      (m = !!mind.future),
      n
    )
  }
  return {
    update: z,
    reset: M,
  }
}
/** @type {Record<string,{src:string;gain:number}[]>} */
var Vf = {}
for (let t of ['easy', 'hard', 'nightmare'])
  Vf[t] = [1, 2, 3].map((e) => ({
    src: '/app/motions/audio/morrow/' + t + '-' + e + '.mp3',
    gain: 0.51,
  }))
var Eg = {
    easy: [112, 66, 120],
    hard: [138, 132, 152],
    nightmare: [94, 144, 126],
  },
  Gk = new Set(['toll', 'seal', 'commit', 'airReverse', 'perfectLock', 'turnback'])
function Nf(/** @type {PresentationTypes.Mixer} */ t, e = globalThis) {
  let /** @type {GainNode} */ n,
    /** @type {BoundariesTypes.TrackPlayer} */ a,
    /** @type {{src:string; gain:number} | null | undefined} */ i,
    /** @type {number} */ r,
    o = !1,
    s = 0,
    /** @type {GainNode} */ c,
    /** @type {ReturnType<typeof ml>} */ l,
    /** @type {GainNode} */ u,
    /** @type {ReturnType<typeof ml>} */ f
  function d(/** @type {number} */ x) {
    if (x === r) return
    let currentTime = /** @type {AudioContext} */ (t.ctx).currentTime
    ;(n.gain.setTargetAtTime(x, currentTime, x < r ? 0.033 : 0.23), (r = x))
  }
  function p(rewind = !1) {
    ;(a?.silence({
      rewind,
    }),
      (i = null),
      l?.restore(),
      f?.restore(),
      rewind && (s = 0))
  }
  function h(/** @type {keyof typeof Eg} */ x, /** @type {number} */ g, /** @type {number} */ y) {
    if (!t.audible || !t.levels.music || !e.Audio || !t.ctx?.createMediaElementSource || o) return i && p()
    a ||
      ((n = t.ctx.createGain()),
      n.connect(/** @type {GainNode} */ (t.music)),
      (c = t.ctx.createGain()),
      (u = t.ctx.createGain()),
      u.connect(n),
      (f = ml(t.ctx, u.gain)),
      c.connect(u),
      (l = ml(t.ctx, c.gain)),
      (a = Ss(e, t.ctx, c, () => {
        ;((o = !0), p())
      })))
    let w = Vf[x][g]
    ;(g === 2 && i === Vf[x][1] && p(),
      i ? d(y) : (n.gain.cancelScheduledValues(0), (n.gain.value = r = y)),
      w !== i && ((i = w), a.select(w, g === 1 ? 60 / Eg[x][0] : 0)))
  }
  function m(/** @type {CrossingTypes.Traverse} */ action, /** @type {number} */ g) {
    if (!g) return
    let { tier, stage, active, t: k } = action
    if (stage === 'miss') {
      ;(i || s) && p(!0)
      return
    }
    let z = stage === 'rise' && k >= 0.72
    if ((!active && !z) || stage === 'suspend' || (stage === 'rise' && !z) || (tier === 'nightmare' && action.beat === 'arrival'))
      return i && p()
    ;(h(tier, 0, 0.94), stage === 'clash' && t.levels.effects && a?.active && l.duck(0.8, 0.18))
  }
  function v(/** @type {DuelTypes.BattleView} */ x, /** @type {number} */ g) {
    if (!g) return
    let { foe, combat, events } = x,
      mind = foe.mind,
      tier = combat.rules.tier
    if (x.result || ea(mind) || mind.decision || mind.verdict || mind.awake !== 1) {
      i && (l.restore(), f?.restore(), a.select(null), (i = null))
      return
    }
    s = Math.max(0, s - g)
    for (let event of events)
      (event.kind === 'morrow' &&
        (event.cue === 'shatter' || event.cue === 'perfectGap') &&
        (s = 60 / Eg[tier][mind.targetPhase]),
        event.kind === 'parry' && t.levels.effects && a?.active && l.duck(0.83, 0.13))
    let P = mind.targetPhase === 2 && mind.phase < 1.31,
      T = s || mind.split || P ? 0 : 1,
      C = P ? 1 : mind.targetPhase
    return (h(tier, C, T), !!i)
  }
  return {
    approach: m,
    update: v,
    silence: p,
    speech(/** @type {number} */ x) {
      x ? i && a?.active && f.duck(0.53, x) : f?.restore()
    },
    accent(/** @type {string} */ x) {
      i && r && a?.active && t.levels.effects && Gk.has(x) && l.duck(0.77, 0.24)
    },
    reset() {
      ;(p(!0), (o = !1))
    },
    dispose() {
      ;(a?.dispose(), c?.disconnect(), u?.disconnect(), n?.disconnect())
    },
  }
}
var Wg = 48,
  Xf = `
  attribute vec4 basis, extent, clock;
  uniform float reduced;`,
  Kf = `
  varying vec2 vLocal;
  varying vec3 vWorld;
  varying vec4 vBasis, vExtent, vClock;`,
  Gg = `
    vClock = clock;
    vBasis = basis;
    vExtent = extent;
    vec2 side = vec2(basis.w,-basis.z);
    vec2 p = basis.xy;`,
  Og = `
  const vec3 silver = vec3(.48,.92,1.63);
  const vec3 gold = vec3(2.15,.74,.095);
  const vec3 blood = vec3(2.3,.025,.048);
  vec3 lightOf(float locked, float trap) {
    return mix(mix(silver,gold,locked),mix(vec3(1.17,.08,.19),blood,locked),trap);
  }`,
  qg =
    Kf +
    Og +
    `
  uniform float reduced;
  float line(float d, float w) {
    float aa = clamp(.6*fwidth(d),.002,.06);
    return 1.-smoothstep(max(0.,w-aa),w+aa,abs(d));
  }
  float contact() {
    return step(0.,vClock.z)*(1.-smoothstep(0.,12.,vClock.z))*(1.-.8*reduced);
  }`,
  Ok =
    Xf +
    Kf +
    `
  void main() {
    ${Gg}
    vLocal = position.xz*extent.xy;
    p += side*vLocal.x+basis.zw*vLocal.y;
    vWorld = vec3(p.x,${groundOffset + 0.013},p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,
  qk =
    qg +
    `
  void main() {
    float w = vExtent.x, span = vExtent.y, trap = vExtent.z;
    float x = abs(vLocal.x), z = vLocal.y;
    float edge = min(w-x,min(z,span-z));
    float locked = step(0.,vClock.y);
    float t = clamp(vClock.y,0.,1.);
    float hit = contact();
    vec3 hue = lightOf(locked,trap);

    // The live knight's cut has paired fangs and a split spine. Both
    // stay distinguishable when colour or movement cues are unavailable.
    float fang = mod(z+.8*x,2.)-1.;
    float teeth = (line(fang,.036)+trap*line(fang+.22,.032)) *
      smoothstep(.22,.62,x/w)*(1.-smoothstep(.8,.95,x/w));
    float spine = line(x-.115*trap,.016+.023*locked);
    float rim = line(edge,.033+.026*locked);
    float bevel = exp(-max(0.,edge)*10.);
    float front = z+.75*x-t*(span+.75*w);
    float sweep = (1.-reduced)*locked*(1.-step(1.,t))*exp(-abs(front)*5.);
    float shine = rim+.77*teeth+.46*spine;
    float seam = exp(-x*6.);
    float heat = .18+.39*locked+.34*t;
    vec3 col = hue*(.068*heat+.28*bevel+heat*shine+.35*seam*heat+.64*sweep);
    col += vec3(1.3,.85,.5)*(sweep*.74+hit*(seam+.28*bevel));
    float alpha = .12+.17*heat+.16*bevel+.76*shine+.48*sweep+.36*hit*seam;
    if (dot(vWorld.xz,vWorld.xz) > ${Ue * Ue}) discard;
    gl_FragColor = vec4(col,min(.96,alpha)*vExtent.w);
    ${ie}
  }`,
  Uk =
    Xf +
    Kf +
    `
  void main() {
    ${Gg}
    vLocal = position.xz*vec2(1.46,3.69);
    p += side*vLocal.x-basis.zw*.42;
    vWorld = vec3(p.x,vLocal.y,p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,
  $k =
    qg +
    `
  void main() {
    vec3 view = normalize(cameraPosition-vWorld);
    vec2 shift = vec2(dot(view.xz,vec2(vBasis.w,-vBasis.z)),view.y)*.24;
    float face = smoothstep(-.08,.46,dot(view.xz,vBasis.zw));
    float trap = vExtent.z;
    float x = abs(vLocal.x), y = vLocal.y;
    float d = length(vec2(x+.56,max(0.,y-1.73)))-1.56;
    float inside = 1.-smoothstep(-.03,.0,d);
    float locked = step(0.,vClock.y);
    vec3 hue = lightOf(locked,trap);
    float hit = contact();

    vec2 p = vLocal-vec2(0.,1.62)+shift;
    float r = length(p);
    float spin = (1.-reduced)*vClock.x*.035;
    vec2 sun = vec2(cos(spin),sin(spin));
    float flare = pow(max(0.,dot(sun,p)/max(.001,r)),8.);
    float disc = abs(r-.721);
    float halo = exp(-disc*7.)*(.32+.6*flare);
    float ring = line(disc,.016)*(.44+.47*flare);
    float crown = line(abs(y-3.12)+1.72*x-.32,.024);
    float facet = abs(mod(y+1.65*d,.66)-.33);
    float cut = line(facet,.017)*line(d+.11,.058);
    float etch = line(d,.025)+.4*line(d+.163,.011)+.72*crown+.72*cut;
    float mist = exp(-abs(d)*9.);
    vec3 glass = vec3(.014,.027,.055)*smoothstep(.67,.93,r);
    vec3 col = glass+hue*(.27*mist+.52*halo+.44*etch+hit*mist);
    col += mix(silver,vec3(1.,.83,.42),locked)*(.6*etch+ring);
    float alpha = inside*.89+mist*.34+etch+ring;
    // Keep rear-facing panes from covering the player's silhouette.
    gl_FragColor = vec4(col,min(.96,alpha)*vExtent.w*mix(.08,1.,face));
    ${ie}
  }`,
  Hk =
    Xf +
    Og +
    `
  varying vec4 vLight;
  varying vec3 vWorld;
  void main() {
    float id = mod(float(gl_InstanceID),${Wg}.);
    vec3 seed = fract((id+.5)*vec3(.618034,.32472,.75488));
    vec2 side = vec2(basis.w,-basis.z);
    float signX = mod(id,2.)*2.-1.;
    float age = clock.z/60.;
    vec3 tint = lightOf(1.,extent.z);
    vec3 p = vec3(basis.x,.02,basis.y);
    bool broken = extent.z < 0.;
    if (!broken && id<2.) {
      float rise = 1.-exp(-age*15.);
      p.xz += basis.zw*(position.x+1.)*.5*extent.y;
      p.xz += side*(signX*(.045+rise*.13)+position.z*.05);
      p.y += .79+rise*.48+position.y*.124+signX*.66*position.x;
      vLight = vec4(tint+vec3(.82,.64,.41),.92*(1.-smoothstep(.02,.2,age)));
    } else {
      float fade = 1.-smoothstep(.045,broken ? .56 : .43,age);
      float scale = (.053+.31*seed.z*seed.z)*fade;
      float angle = 6.28*seed.y+age*(seed.z-.5)*22.;
      vec2 chip = mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*
        vec2(position.x,position.y*.17)*scale;
      float drift = (1.+1.82*seed.z)*age;
      if (broken) {
        tint = silver;
        p.xz += side*signX*(.48+.55*seed.x+drift*.56)-basis.zw*(.42-age*seed.y);
        p.y += 2.86*seed.y+age*(2.*seed.z-10.*age);
      } else {
        p.xz += basis.zw*extent.y*seed.x+side*signX*drift;
        p.y += age*(1.94+5.7*seed.y-10.*age);
      }
      p.xz += side*chip.x+basis.zw*position.z*scale*.14;
      p.y += chip.y;
      float glint = .28+.6*abs(position.z)+.18*position.y+.38*sin(angle)*sin(angle);
      vLight = vec4(tint*glint+vec3(.19*seed.x),fade);
    }
    vWorld = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  Vk = `
  varying vec4 vLight;
  varying vec3 vWorld;
  void main() {
    if (vWorld.y < .006) discard;
    gl_FragColor = vLight;
    ${ie}
  }`
function Yf(/** @type {THREE.Object3D} */ t, /** @type {string} */ e, /** @type {number} */ renderOrder, /** @type {string} */ vertexShader3, /** @type {string} */ fragmentShader3, /** @type {PresentationTypes.Uniform<number>} */ reduced, o = 1) {
  let s = o > 1,
    instancedBufferGeometry = new InstancedBufferGeometry(),
    l = s ? [-1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, -1, 0, 0, 0, -1] : [-1, 0, 0, -1, 0, 1, 1, 0, 1, 1, 0, 0]
  ;(instancedBufferGeometry.setAttribute('position', new ce(l, 3)),
    instancedBufferGeometry.setIndex(
      s ? [0, 3, 2, 0, 4, 3, 0, 5, 4, 0, 2, 5, 1, 2, 3, 1, 3, 4, 1, 4, 5, 1, 5, 2] : [0, 1, 2, 2, 3, 0],
    ))
  let [u, f, d] = ['basis', 'extent', 'clock'].map((y) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(16), 4, !1, o)
      return (instancedBufferGeometry.setAttribute(y, instancedBufferAttribute.setUsage(et)), instancedBufferAttribute)
    }),
    shaderMaterial = new ShaderMaterial({
      vertexShader: vertexShader3,
      fragmentShader: fragmentShader3,
      uniforms: {
        reduced,
      },
      transparent: !0,
      depthWrite: !1,
      side: ze,
      forceSinglePass: !0,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = e), (mesh.frustumCulled = !1), (mesh.renderOrder = renderOrder), t.add(mesh))
  let m = 0
  function v(/** @type {DuelTypes.Beat} */ y, /** @type {number} */ w, /** @type {number} */ M, /** @type {number} */ k, /** @type {number} */ z, /** @type {number} */ P, /** @type {number} */ b) {
    let { x: T, z: C, width: width2 } = y.lane
    ;(u.setXYZW(m, T, C, w, M),
      f.setXYZW(m, width2, k, y.broken ? -1 : y.trap ? 1 : 0, b),
      d.setXYZW(m, z - y.show, (z - y.lock) / Math.max(1, y.at - y.lock), P, z - y.until),
      m++)
  }
  function x() {
    ;((mesh.visible = !!m),
      (instancedBufferGeometry.instanceCount = m * o),
      m && (u.needsUpdate = f.needsUpdate = d.needsUpdate = !0),
      (m = 0))
  }
  function g() {
    ;(mesh.removeFromParent(), shaderMaterial.dispose(), instancedBufferGeometry.dispose())
  }
  return {
    add: v,
    flush: x,
    dispose: g,
  }
}
function Zf(/** @type {THREE.Object3D} */ t) {
  let e = {
      value: 0,
    },
    n = Yf(t, 'Morrow recall portals', 20, Uk, $k, e),
    a = Yf(t, 'Morrow recalled attacks', 22, Ok, qk, e),
    i = Yf(t, 'Morrow recall splinters', 23, Hk, Vk, e, Wg)
  function r() {
    ;(n.flush(), a.flush(), i.flush())
  }
  function o(/** @type {DuelTypes.BattleView} */ c, /** @type {boolean} */ l) {
    let perfect = c.foe.mind.perfect
    if (!perfect || perfect.frame >= perfect.end) return r()
    e.value = l ? 1 : 0
    let { frame: frame2, beats } = perfect,
      smoothstep = K.smoothstep
    for (let index = beats.length - 1; index >= 0; index--) {
      let beat = beats[index],
        lane = beat.lane
      if (!lane || frame2 < beat.show || frame2 >= beat.until + 34) continue
      let x = lane.endX - lane.x,
        g = lane.endZ - lane.z,
        magnitude = Math.hypot(x, g)
      if (magnitude < 0.001) continue
      let w = frame2 - (beat.broken ? beat.show : (beat.pulse ?? -100))
      if (
        (!l && w >= 0 && w < (beat.broken ? 34 : 26) && i.add(beat, x / magnitude, g / magnitude, magnitude, frame2, w, 1),
        beat.broken || frame2 >= beat.until + 12)
      )
        continue
      let M = smoothstep(frame2, beat.show - 1, beat.show + 7) * (1 - smoothstep(frame2, beat.until, beat.until + 12))
      a.add(beat, x / magnitude, g / magnitude, magnitude, frame2, w, M)
      let k = !1
      for (let index2 = 0; index2 < beats.length; index2++) {
        let beat2 = beats[index2],
          lane2 = beat2.lane
        index === index2 ||
          !lane2 ||
          beat2.broken ||
          frame2 < beat2.show ||
          frame2 > beat2.until ||
          ((index2 < index || frame2 > beat.until) && Math.hypot(lane.x - lane2.x, lane.z - lane2.z) < 0.28 && (k = !0))
      }
      k || n.add(beat, x / magnitude, g / magnitude, magnitude, frame2, w, M)
    }
    r()
  }
  function s() {
    ;(n.dispose(), a.dispose(), i.dispose())
  }
  return (
    r(),
    {
      update: o,
      reset: r,
      dispose: s,
    }
  )
}

export { signals, createHallAudio, createBossScore, cameraRelativePan, Hf, Nf, Zf }
