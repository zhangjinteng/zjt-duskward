// 对战应答、语音队列与重复控制。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as THREE from 'three' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
import { distanceXZ, yawTo } from '../../combat/unit.js'
import { _a } from './mirror-panes.js'
import { ea } from './forge-materials.js'
import { Rc } from './signature.js'

/** @returns {(battle:DuelTypes.BattleView, cue:PresentationTypes.DialogueCue)=>void} */
function sy() {
  let t = 0,
    e = !1,
    /** @type {RuntimeTypes.Heading | null | undefined} */ n,
    /** @type {number} */ a
  return ({ unit, foe, combat }, s) => {
    let { cast, warning, tactics } = foe.mind
    if (!cast?.flank) {
      let escapes = tactics.escapes,
        x = /** @type {number} */ (escapes.at(-1))
      ;((t = escapes.length >= 2 && x === escapes.at(-2) ? x : 0), (e = !t && escapes.length === 3 && escapes[0] === x), (n = null))
      return
    }
    if (
      (!t && !e) ||
      (!n &&
        warning?.locked &&
        !cast.next &&
        (n = {
          x: unit.x,
          z: unit.z,
          yaw: yawTo(unit, foe),
        }),
      !n || !cast.next)
    )
      return
    let { x: f, z: d, yaw } = /** @type {RuntimeTypes.Heading} */ (n)
    n = null
    let h = (unit.z - d) * Math.sin(yaw) - (unit.x - f) * Math.cos(yaw)
    if (Math.abs(h) < 0.85) return
    let m = Math.sign(h)
    if (m !== Math.sign(/** @type {number} */ (cast.bias))) {
      cast.landed || s('switch')
      return
    }
    cast.landed &&
      (combat.rules.tier === 'nightmare' && (e || a === m) ? s('answer') : t === m && s(m > 0 ? 'right' : 'left'),
      (a = m))
  }
}
/** @returns {PresentationTypes.Observer} */
function Sv() {
  let t = sy(),
    /** @type {number} */ e,
    /** @type {number} */ n,
    a = 0,
    /** @type {number} */ i,
    /** @type {number} */ r,
    /** @type {DuelTypes.Pattern | null} */ o,
    s = -1 / 0,
    c = -1 / 0,
    l = 0
  return (/** @type {DuelTypes.BattleView} */ u, f, d) => {
    let { combat, unit, foe } = u,
      mind = foe.mind
    if (combat.result || ea(mind) || mind.decision || mind.verdict || foe.health <= 0.1 * foe.maxHealth) return
    t(u, d)
    let x = mind.mindgame.active,
      marker = mind.marker
    if (
      x?.kind === 'signature' &&
      x.stage === 'slip' &&
      !x.struck &&
      marker?.heavy &&
      !marker.ranged &&
      !marker.landed &&
      !marker.defended &&
      mind.recording &&
      mind.recording.start === x.threatStart &&
      mind.recording.outcome === 'miss'
    ) {
      let T = distanceXZ(unit, foe) - combat.reach(foe, unit, marker.reach)
      T > 0 && T < 0.35 && d('near')
    }
    combat.rules.tier === 'nightmare' &&
      mind.adapt.active &&
      mind.cast?.move.adapt &&
      mind.cast.landed &&
      unit.health < i &&
      unit.health > 0 &&
      d('read')
    let y = unit.x - foe.x,
      w = unit.z - foe.z,
      M = e == null ? 0 : (unit.x - e) * y + (unit.z - n) * w
    ;((a =
      foe.present &&
      !unit.held &&
      !unit.action &&
      !unit.ultimate &&
      !unit.hitstop &&
      M > 0 &&
      M > 1.5 * combat.tick * Math.hypot(y, w)
        ? a + 1
        : 0),
      a === Math.round(1.5 / combat.tick) && d('retreat'),
      (e = unit.x),
      (n = unit.z))
    let z = unit.maxHealth * 0.1
    ;(i > z && unit.health > 0 && unit.health <= z && d('low'), (i = unit.health))
    let P = mind.recording?.serial === mind.serial,
      b = P ? mind.recording : mind.memory.at(-1)
    if (mind.serial !== l && ((l = mind.serial), b?.serial === l && b.id !== 'attack')) {
      let T = P ? -1 : -2,
        C = mind.memory.at(T - 1)
      C?.serial === l - 2 &&  /** @type {DuelTypes.Recording} */ (b).start - C.start <= 14 && _a(/** @type {DuelTypes.Recording} */ (b), C) && _a(/** @type {DuelTypes.Recording} */ (b), /** @type {DuelTypes.Recording} */ (mind.memory.at(T))) && d('repeat')
    }
    for (let T of f) {
      if (
        (T.kind === 'morrow' && T.unit === foe.id && T.cue === 'respect' && d('respect'),
        T.cue === 'shatter' &&
          o &&
          foe.health < r &&
          mind.serial > mind.read &&
          b?.serial === mind.serial &&
          !_a(o, b) &&
          d('lie'),
        T.kind !== 'parry' || T.unit !== unit.id)
      )
        continue
      T.perfect || (!u.kit.moves.get('guard')?.perfect && unit.clock - u.lastUse.guard <= 5 * combat.tick + 1e-9)
        ? (combat.clock - c <= 12 && !Rc(mind.mindgame, combat.rules.tier) && d('counter'), (c = combat.clock))
        : (combat.clock - s <= 12 && d('block'), (s = combat.clock))
    }
    ;((o = mind.stage === 'predict' ? /** @type {DuelTypes.Cast} */ (mind.cast).move : null), (r = foe.health))
  }
}
/** @param {DuelTypes.Beat} t @param {DuelTypes.BattleView['combat']} e */
function cy(t, e) {
  let lead = t.move.lead,
    a = Math.ceil(0.2 / e.tick)
  if (lead.length < a) return !1
  let position = /** @type {DuelTypes.Sample} */ (lead.at(-1))
  for (let index = 0; index < a; index++) {
    let position2 = lead[lead.length - 1 - index]
    if (
      position2.tick !== position.tick - index ||
      position2.clip !== e.content.weapons.get(position2.weapon).idle ||
      Math.hypot(position2.x - position.x, position2.z - position.z) > 0.05
    )
      return !1
  }
  return !0
}
/** @param {DuelTypes.Beat[]} t @param {DuelTypes.BattleView['combat']} e @param {PresentationTypes.DialogueCue} a */
function ly(t, e, /** @type {boolean} */ n, a) {
  let i = t.filter((r) => !r.trap && !r.broken && r.next === r.move.hits.length)
  n && i.length === 3
    ? a('combo')
    : i.some((r, /** @type {number} */ index) => index && i[index - 1].index === r.index - 1 && cy(r, e)) && a('perfect')
}
function uy(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {RuntimeTypes.Heading} */ position2) {
  let n = position.x - position2.x,
    a = position.z - position2.z
  return n * Math.sin(position2.yaw) + a * Math.cos(position2.yaw) < -0.5 * Math.hypot(n, a)
}
/** @returns {PresentationTypes.Observer} */
function Pv() {
  let /** @type {DuelTypes.Beat[] | null | undefined} */ t,
    /** @type {DuelTypes.Mind['execution'] | undefined} */ e,
    /** @type {DuelTypes.Mind['aerial'] | undefined} */ n,
    a = !1
  return ({ combat, foe, unit }, s, c) => {
    let mind = foe.mind
    if (combat.result || ea(mind) || mind.decision || mind.verdict || foe.health <= 0.1 * foe.maxHealth) return
    let u = combat.rules.tier === 'nightmare',
      { execution, aerial } = mind
    ;(mind.perfect && (t = mind.perfect.beats),
      execution?.stage === 'recover' &&
        execution.frame >= 18 &&
        e !== execution &&
        ((e = execution), execution.reversed ? u && c('again') : c('execution')),
      aerial && !aerial.gravity && aerial.frame >= aerial.surface + 42 && n !== aerial && ((n = aerial), c('aerial')))
    let p = u && mind.phase === 2 && mind.splits === 2 && foe.health <= 0.18 * foe.maxHealth
    p && !a && (mind.stage === 'hunt' || mind.stage === 'stunned') && ((a = !0), c('final'))
    for (let h of s)
      if (!(h.kind !== 'morrow' || h.unit !== foe.id))
        switch (h.cue) {
          case 'fracture':
          case 'reversal':
            p || c('false')
            break
          case 'foresee':
            c('future')
            break
          case 'survive':
            combat.rules.tier === 'easy' &&
              mind.future?.steps &&
              mind.future.index === mind.future.steps.length - 1 &&
              c('inversion')
            break
          case 'restore':
            combat.rules.tier !== 'easy' && c('inversion')
            break
          case 'drawGlass':
            !mind.blades?.theft && !Rc(mind.mindgame, combat.rules.tier) && c('blades')
            break
          case 'usurp':
            c('stolen')
            break
          case 'forge':
            mind.cast?.move?.weapon && mind.cast.move.weapon !== foe.weapon && c('weapon')
            break
          case 'step':
            mind.transit?.stage === 'land' && uy(foe, unit) && c('behind')
            break
          case 'perfectEnd':
            ;(t && ly(t, combat, u, c), (t = null))
            break
        }
  }
}
var af = {
  left: [0.12, 2.6629],
  right: [2.9029, 2.5434],
  retreat: [5.5663, 3.5328],
  block: [9.2191, 3.7519],
  repeat: [13.091, 2.7802],
  switch: [15.9912, 3.266],
  lie: [19.3772, 2.8373],
  counter: [22.3345, 2.849],
  low: [25.3035, 3.7575],
  false: [29.181, 2.9132],
  execution: [32.2142, 3.0822],
  future: [35.4164, 3.6848],
  stolen: [39.2212, 3.9769],
  aerial: [43.3181, 3.4868],
  perfect: [46.9249, 3.3223],
  blades: [50.3672, 3.6588],
  weapon: [54.1461, 4.2111],
  behind: [58.4772, 2.1568],
  inversion: [60.7539, 3.2891],
  answer: [64.163, 3.0222],
  again: [67.3052, 1.801],
  combo: [69.2262, 3.5843],
  final: [72.9305, 4.0622],
  near: [77.1126, 2.168],
  respect: [79.4006, 2.3983],
  read: [81.9189, 3.9215],
}
var /** @type {Record<string, string>} */ Tv = {
  left: 'Always to your left.',
  right: 'Always to your right.',
  retreat: 'How much farther do you intend to run?',
  block: 'You mistake survival for resistance.',
  repeat: 'You have shown me this already.',
  switch: 'Ah\u2026 so you were listening.',
  lie: 'You taught me that lie.',
  counter: 'Now you have my attention.',
  low: 'There. That is the look I wanted.',
  false: 'Which one of us did you trust?',
  execution: 'Allow me to correct your stance.',
  future: 'You have already died here.',
  stolen: 'Let me show you what your power was meant to do.',
  aerial: 'Who told you the ground was yours?',
  perfect: 'Even your hesitation belongs to me.',
  blades: 'There is a way out. Find it.',
  weapon: 'An interesting choice. Let us share it.',
  behind: 'Behind you.',
  inversion: 'Let us dispense with gravity.',
  answer: 'I knew your answer before you did.',
  again: 'Again.',
  combo: 'Do you recognize the man who taught me this?',
  final: 'Enough distractions. Look at me.',
  near: 'Was that it?',
  respect: 'There you are.',
  read: "You thought I'd make the same mistake twice?",
}
var Av = '/app/motions/audio/morrow/dialogue.mp3',
  fy = {
    respect: 6,
    read: 6,
    near: 5,
    lie: 5,
    again: 5,
    switch: 4,
    counter: 4,
    answer: 4,
    left: 4,
    right: 4,
    low: 3,
    retreat: 3,
    block: 3,
    repeat: 3,
    combo: 3,
    final: 3,
  },
  dy = {
    near: 0.16,
    respect: 0.24,
    read: 0.48,
    left: 0.48,
    right: 0.48,
    answer: 0.48,
    low: 0.48,
    final: 0.45,
    inversion: 0.05,
    behind: 0.05,
  },
  py = new Set([
    'commit',
    'vision',
    'seal',
    'cleave',
    'perfectLock',
    'airLock',
    'toll',
    'tell',
    'predict',
    'warn',
  ])
function Fc(/** @type {DuelTypes.BattleView} */ t, /** @type {string} */ e) {
  let { foe, result: result2 } = t,
    mind = foe.mind
  return result2 ||
    mind.verdict ||
    ea(mind) ||
    mind.decision ||
    mind.split ||
    mind.awake !== 1 ||
    foe.health <= foe.maxHealth * 0.1 ||
    mind.future?.stage === 'fall'
    ? !1
    : mind.stage === 'turn'
      ? (e === 'inversion' && mind.phase < 1.31 - 0.025) || (e === 'aerial' && mind.phase >= 1.88)
      : !0
}
function hy(/** @type {PresentationTypes.Speaking} */ t, /** @type {DuelTypes.BattleView} */ e, /** @type {THREE.PerspectiveCamera} */ n, /** @type {number} */ a, /** @type {boolean} */ i) {
  let { boss: boss2, hero } = e,
    s = boss2.x - hero.x,
    c = boss2.z - hero.z,
    elements = n.matrixWorld.elements,
    u = s * elements[0] + c * elements[2],
    f = c * elements[0] - s * elements[2],
    magnitude = Math.hypot(u, f)
  function p(/** @type {AudioParam} */ m, /** @type {number} */ v) {
    i ? (m.value = v) : m.setTargetAtTime(v, a, 0.055)
  }
  let pan = t.pan
  return (
    pan?.positionX
      ? (p(pan.positionX, u), p(pan.positionY, boss2.y - hero.y), p(pan.positionZ, f))
      : pan && p(pan.pan, (0.85 * u) / Math.max(1, magnitude)),
    pan?.positionX ? 1 : 1 / (1 + 0.025 * Math.max(0, magnitude - 5))
  )
}
function createDuelDialogue(/** @type {PresentationTypes.Mixer} */ t, /** @type {THREE.PerspectiveCamera} */ e, /** @type {Pick<ReturnType<typeof import('./audio.js').Nf>, 'speech'>} */ n) {
  let a = Sv(),
    i = Pv(),
    /** @type {Set<string>} */ set = new Set(),
    /** @type {AudioBuffer | null | undefined} */ buffer,
    /** @type {Promise<void> | null | undefined} */ s,
    /** @type {PresentationTypes.Speaking | null | undefined} */ c,
    /** @type {(PresentationTypes.SpokenLine & {rank:number}) | null} */ l,
    /** @type {PresentationTypes.SpokenLine | null} */ u,
    f = -1 / 0,
    d = 0
  function p(/** @type {string} */ g, y = 0) {
    if (u || set.has(g)) return
    let rank = fy[/** @type {keyof typeof fy} */ (g)] ?? 1,
      M = rank >= 6 ? 5 : 11
    y < f + M ||
      ((!l || rank > l.rank) &&
        (l = {
          id: g,
          rank,
          age: 0,
        }))
  }
  function h(/** @type {DuelTypes.BattleView} */ g, /** @type {DuelTypes.DuelEvent[]} */ y) {
    for (let k of y)
      ((py.has(/** @type {string} */ (k.cue)) || k.kind === 'parry') && (d = 0.22),
        (k.cue === 'plunge' ||
          k.cue === 'vanish' ||
          k.cue === 'ingress' ||
          k.cue === 'shatter' ||
          k.cue === 'turnback') &&
          ((l = null), u && (u.interrupted = !0)))
    ;(l && !Fc(g, l.id) && (l = null), u && !Fc(g, u.id) && (u.interrupted = !0))
    let clock = g.combat.clock,
      M = (/** @type {string} */ k) => p(k, clock)
    ;(a(g, y, M), i(g, y, M))
  }
  function m() {
    if (!c) return
    let { source, gain } = c
    if (t.voices.delete(source)) {
      let currentTime = /** @type {AudioContext} */ (t.ctx).currentTime
      ;(gain.cancelScheduledValues(currentTime), gain.setTargetAtTime(0, currentTime, 0.014), source.stop(currentTime + 0.075))
    }
    ;(n.speech(0), (c = null))
  }
  function v(/** @type {number} */ g, /** @type {number} */ y) {
    let { ctx, voices } = /** @type {PresentationTypes.Mixer & {ctx:AudioContext}} */ (t)
    if (!buffer || voices.size >= 22 ||  /** @type {PresentationTypes.SpokenLine} */ (u).age >= y - 0.12 || (!/** @type {PresentationTypes.SpokenLine} */ (u).resuming && /** @type {PresentationTypes.SpokenLine} */ (u).age > 0.15)) return
    let bufferSource = ctx.createBufferSource(),
      gain = ctx.createGain(),
      pan = ctx.createPanner?.() ?? ctx.createStereoPanner?.()
    ;(pan?.positionX && ((pan.panningModel = 'HRTF'), (pan.refDistance = 5), (pan.rolloffFactor = 0.13)),
      (bufferSource.buffer = buffer),
      bufferSource.connect(gain),
      pan ? (gain.connect(pan), pan.connect(/** @type {GainNode} */ (t.dialogue))) : gain.connect(/** @type {GainNode} */ (t.dialogue)))
    let currentTime = ctx.currentTime,
      gain2 = gain.gain
    ;((gain2.value = 0),
      (c = {
        source: bufferSource,
        gain: gain2,
        pan,
        at: currentTime - /** @type {PresentationTypes.SpokenLine} */ (u).age,
        fresh: !0,
      }),
      (bufferSource.onended = () => voices.delete(bufferSource)),
      voices.add(bufferSource))
    let C = y - /** @type {PresentationTypes.SpokenLine} */ (u).age
    ;(n.speech(Math.max(0.05, C - 0.48)), bufferSource.start(currentTime, g + /** @type {PresentationTypes.SpokenLine} */ (u).age, C), (/** @type {PresentationTypes.SpokenLine} */ (u).started = !0))
  }
  function x(/** @type {DuelTypes.BattleView} */ g, /** @type {number} */ y) {
    if (!y) return
    let w = t.audible && t.speech && t.levels.voices > 0
    if (
      (!s &&
        !buffer &&
        w &&
        !g.result &&
        !g.foe.mind.verdict &&
        !ea(g.foe.mind) &&
        !g.foe.mind.decision &&
        (s = t.sampleFile(Av).then(
          (M) => {
            M ? (buffer = M) : (s = null)
          },
          () => {
            s = null
          },
        )),
      u && (u.age = c ? Math.max(0, /** @type {AudioContext} */ (t.ctx).currentTime - c.at) : u.age + y),
      l)
    ) {
      l.age += y
      let { id: M, age } = l,
        { tactics } = g.foe.mind,
        P = M === 'blades' && tactics.escapes.length >= 2 && tactics.escapes.at(-1) === tactics.escapes.at(-2),
        b = M === 'final' && (g.unit.action || g.unit.ultimate)
      !Fc(g, M) || P || b
        ? (l = null)
        : age >= (dy[/** @type {keyof typeof dy} */ (M)] ?? 0.17) &&
          (d <= 0.04 || age >= 0.36) &&
          (!w || buffer || age >= 0.6) &&
          ((u = {
            id: M,
            age: 0,
          }),
          (l = null),
          set.add(M),
          (f = g.combat.clock + af[/** @type {keyof typeof af} */ (M)][1]))
    }
    if (u) {
      let [M, k] = af[/** @type {keyof typeof af} */ (u.id)]
      if (u.interrupted || !Fc(g, u.id) || u.age >= k) (m(), (u = null))
      else if (!w)
        (c && ((u.age = Math.max(0, /** @type {AudioContext} */ (t.ctx).currentTime - c.at)), (u.started = !1), (u.resuming = !0)), m())
      else if ((u.started || v(M, k), c)) {
        let currentTime = /** @type {AudioContext} */ (t.ctx).currentTime,
          P = hy(c, g, e, currentTime, c.fresh),
          b = d > 0 && t.levels.effects ? 0.58 : 0.95
        ;(c.gain.setTargetAtTime(P * b, currentTime, c.fresh || b < 0.9 ? 0.013 : 0.053), (c.fresh = !1))
      }
    }
    d = Math.max(0, d - y)
  }
  return {
    observe: h,
    update: x,
    seeked() {
      ;((l = null), (d = 0))
    },
    pause() {
      ;(c && ((/** @type {PresentationTypes.SpokenLine} */ (u).age = /** @type {AudioContext} */ (t.ctx).currentTime - c.at), (/** @type {PresentationTypes.SpokenLine} */ (u).started = !1), (/** @type {PresentationTypes.SpokenLine} */ (u).resuming = !0)), m())
    },
    dispose() {
      ;(m(), (u = l = null), (buffer = s = null), t.samples?.delete(Av))
    },
    get busy() {
      return !!(u || l)
    },
    get caption() {
      return u ? Tv[u.id] : ''
    },
  }
}
var my = new Set(['tell', 'perfectLock', 'airLock', 'toll', 'heartbeat', 'huntWarn', 'seal']),
  vy = new Set([
    'riposte',
    'huntHit',
    'huntClash',
    'deflect',
    'bind',
    'egress',
    'shatter',
    'fracture',
    'reversal',
    'turnback',
    'airReverse',
    'slam',
    'airCrash',
    'caught',
    'win',
    'loss',
  ]),
  gy = new Set([
    'crack',
    'scatter',
    'wind',
    'bow',
    'depth',
    'pulse',
    'pass',
    'through',
    'hush',
    'perfectGap',
    'drawGlass',
    'shed',
    'forge',
  ]),
  /** @type {Record<string, string>} */ Cv = {
    commit: 'cast',
    swing: 'cast',
    huntCut: 'cast',
    cleave: 'cast',
    shear: 'cast',
    strike: 'cast',
    airDraw: 'cast',
    airCut: 'cast',
    drawGlass: 'cast',
    shed: 'cast',
    forge: 'cast',
    dash: 'mirror',
    ingress: 'mirror',
    egress: 'mirror',
    pass: 'mirror',
    through: 'mirror',
    huntPortal: 'mirror',
    huntVanish: 'mirror',
    deflect: 'defense',
    bind: 'defense',
    huntClash: 'defense',
    riposte: 'contact',
    miss: 'outcome',
    huntEvade: 'outcome',
    slam: 'floor',
    airLand: 'floor',
    land: 'floor',
    depth: 'floor',
  },
  xy = [1, 1.055, 0.945],
  jn = [1, 1.045, 0.955],
  wy = [1.14, 1.21, 1.07],
  _v = [0.89, 0.95],
  yy = [1.07, 1.13, 1.02]
function Xo(/** @type {number} */ t) {
  return Number.isFinite(t) ? Math.max(-1, Math.min(1, t)) : 0
}
function Lv(/** @type {string} */ t) {
  return Object.hasOwn(Cv, t) ? Cv[t] : null
}
function Rv(/** @type {string} */ t) {
  return my.has(t) ? 0 : vy.has(t) ? 1 : gy.has(t) ? 3 : 2
}
function Fv(/** @type {IdleTypes.PlanarPoint & {y?:number}} */ position, /** @type {IdleTypes.PlanarPoint & {y?:number}} */ position2, /** @type {THREE.PerspectiveCamera} */ n) {
  let a = position.x - position2.x,
    i = position.z - position2.z,
    r = (position.y ?? 0) - (position2.y ?? 0),
    elements = n.matrixWorld.elements,
    s = a * elements[0] + i * elements[2],
    c = i * elements[0] - a * elements[2],
    magnitude = Math.hypot(s, c),
    magnitude2 = Math.hypot(s, r, c),
    stereoPan = (0.84 * s) / Math.max(1, magnitude),
    stereoAtten = 1 / (1 + 0.045 * Math.max(0, magnitude2 - 4)),
    rearScale = c > 1.5 ? 0.92 : 1
  return {
    x: s,
    y: r - 0.75,
    z: c,
    planar: magnitude,
    distance: magnitude2,
    stereoPan,
    stereoAtten,
    rearScale,
  }
}
function nf(/** @type {{distance:number;z:number}} */ t, /** @type {boolean} */ e) {
  if (!t || t.distance <= 0.5) return 1
  let n = Math.max(0, t.distance - 4),
    a = 1 / (1 + 0.012 * n)
  if (e) {
    let i = 4 / (4 + 0.22 * n),
      r = t.z > 1.5 ? 1.12 : 1
    return Math.min(1.85, (a / i) * r)
  }
  return a
}
function Dv(/** @type {number} */ t, /** @type {number} */ e, n = 0, a = !1) {
  if (t === 0) return 1
  let i = 1
  return (
    (e > 0 || n > 6) &&
      (t === 1
        ? (i = Math.max(0.8, 1 / (1 + 0.07 * Math.max(0, e - 2) + 0.018 * Math.max(0, n - 8))))
        : t === 3
          ? (i = Math.max(0.52, 1 / (1 + 0.22 * e + 0.04 * Math.max(0, n - 4))))
          : (i = Math.max(0.66, 1 / (1 + 0.14 * Math.max(0, e - 1) + 0.03 * Math.max(0, n - 6))))),
    a && (i *= t === 1 ? 0.88 : t === 3 ? 0.62 : 0.78),
    i
  )
}
function ja(/** @type {PresentationTypes.Streak} */ t, /** @type {string} */ e, /** @type {number} */ n, /** @type {number} */ a) {
  return (
    t.key === e && n - t.at < a ? (t.streak = (t.streak + 1) % 3) : ((t.key = e), (t.streak = 0)),
    (t.at = n),
    t.streak
  )
}
function Iv(/** @type {string} */ t, /** @type {string} */ sample, /** @type {number} */ gain, /** @type {number} */ a, /** @type {PresentationTypes.Streak} */ i, /** @type {number} */ r) {
  let rate = a
  if (t === 'deflect') {
    let s = ja(i, 'deflect', r, 0.7)
    rate = wy[s]
  } else if (t === 'brace') {
    let s = ja(i, 'brace', r, 0.7)
    rate = _v[s % _v.length]
  } else if (t === 'quickstep') {
    let s = ja(i, 'quickstep', r, 0.8)
    rate = yy[s]
  } else t === 'turnblade' && ((i.key = 'turnblade'), (i.streak = 0), (i.at = r))
  return {
    sample,
    gain,
    rate,
  }
}
function Bv(/** @type {PresentationTypes.Located} */ t, /** @type {PresentationTypes.Streak} */ e, /** @type {number} */ n) {
  if (
    !t ||
    !!!(
      t.mirrorExit ||
      t.airPursuit ||
      t.airborne ||
      t.slam ||
      t.fullLunge ||
      t.lunge ||
      t.native ||
      t.comboRole ||
      t.warnKind ||
      t.heavy ||
      t.castSerial != null
    )
  )
    return null
  let sample = 'swing',
    gain = 0.26,
    rate = 1,
    s = t.native || 'swing'
  t.mirrorExit
    ? ((sample = 'shear'),
      (gain = t.fullLunge ? 0.3 : 0.27),
      (rate = t.fullLunge ? 1.06 : 1.12),
      (s = t.fullLunge ? 'mirrorExitCut' : 'mirrorExitClose'))
    : t.airPursuit === 'dash'
      ? ((sample = 'airCut'),
        (gain = 0.27),
        (rate = t.airExtended ? 0.96 : 1.06),
        (s = t.airExtended ? 'airKite' : 'airDash'))
      : t.airPursuit === 'slam' || t.slam
        ? ((sample = 'airCut'), (gain = 0.24), (rate = 0.84), (s = 'airSlam'))
        : t.native === 'cleaveCut'
          ? ((sample = 'cleave'), (gain = 0.29), (rate = 0.94), (s = 'cleaveCut'))
          : t.native === 'moonArc'
            ? ((sample = 'cleave'), (gain = 0.27), (rate = 1.1), (s = 'moonArc'))
            : t.native === 'drawCut'
              ? ((sample = 'shear'), (gain = 0.26), (rate = 1.02), (s = 'drawCut'))
              : t.warnKind === 'counter'
                ? ((sample = 'strike'), (gain = 0.29), (rate = 1.06), (s = 'counter'))
                : t.fullLunge
                  ? ((sample = 'huntCut'), (gain = 0.31), (rate = 1.04), (s = 'fullLunge'))
                  : t.native === 'sweep'
                    ? ((sample = 'swing'), (gain = 0.28), (rate = 0.9), (s = 'sweep'))
                    : t.native === 'quick'
                      ? ((sample = 'swing'), (gain = 0.24), (rate = 1.12), (s = 'quick'))
                      : t.airborne
                        ? ((sample = 'airCut'), (gain = 0.25), (rate = 1), (s = 'air'))
                        : t.heavy
                          ? ((sample = 'cleave'), (gain = 0.28), (rate = 0.98), (s = 'heavy'))
                          : t.lunge && ((sample = 'huntCut'), (gain = 0.27), (rate = 1.08), (s = 'lunge'))
  let c = ja(e, s, n, 2.6)
  return (
    c > 0 && (rate *= xy[c]),
    {
      sample,
      gain,
      rate,
    }
  )
}
function Ev(/** @type {string} */ t, /** @type {PresentationTypes.Located} */ e, /** @type {PresentationTypes.Streak} */ n, /** @type {number} */ a) {
  if (t === 'evade') {
    let c = !!(e?.airPursuit || e?.airborne),
      l = e?.mirrorExit ? 'evadeMirror' : c ? 'evadeAir' : 'evade',
      gain = c ? 0.25 : 0.24,
      rate = e?.mirrorExit ? 1.24 : c ? 1.22 : 1.18,
      d = ja(n, l, a, 2)
    return (
      d > 0 && (rate *= jn[d]),
      {
        sample: 'huntEvade',
        gain,
        rate,
      }
    )
  }
  let gain2 = 0.22,
    rate2 = 1.05,
    o = 'whiff'
  e?.slam
    ? ((gain2 = 0.16), (rate2 = 0.84), (o = 'whiffSlam'))
    : e?.mirrorExit
      ? ((gain2 = 0.25), (rate2 = 1.12), (o = 'whiffMirror'))
      : e?.airPursuit === 'dash' || e?.airborne
        ? ((gain2 = 0.24), (rate2 = 1.14), (o = 'whiffAir'))
        : e?.fullLunge || e?.lunge
          ? ((gain2 = 0.28), (rate2 = 0.92), (o = 'whiffLunge'))
          : (e?.heavy || e?.native === 'cleaveCut') && ((gain2 = 0.26), (rate2 = 0.89), (o = 'whiffHeavy'))
  let s = ja(n, o, a, 2.4)
  return (
    s > 0 &&
      ((rate2 *= jn[s]),
      (o === 'whiffLunge' || o === 'whiffHeavy' || o === 'whiffSlam') && (rate2 = Math.min(0.97, rate2))),
    {
      sample: 'miss',
      gain: gain2,
      rate: rate2,
    }
  )
}
function rf(/** @type {string} */ t, /** @type {PresentationTypes.Located} */ e, /** @type {PresentationTypes.Streak} */ n, /** @type {number} */ a) {
  if (t === 'slam') {
    if (e?.outcome === 'parried')
      return {
        sample: 'slam',
        gain: 0.19,
        rate: 1.05,
      }
    if (e?.outcome === 'hit')
      return {
        sample: 'slam',
        gain: 0.27,
        rate: 0.96,
      }
    if (e?.outcome === 'whiff' || e?.outcome === 'evaded') {
      let i = ja(n, 'slamMiss', a, 2.4)
      return {
        sample: 'slam',
        gain: 0.29,
        rate: 0.92 * jn[i],
      }
    }
    return null
  }
  if (e?.mirrorLand || /** @type {number} */ (e?.pane) >= 0) {
    let i = ja(n, 'mirrorLand', a, 2)
    return {
      sample: 'airLand',
      gain: 0.26,
      rate: 1.05 * jn[i],
    }
  }
  if (e?.move === 'evasiveLand') {
    let i = ja(n, 'evasiveLand', a, 2)
    return {
      sample: 'airLand',
      gain: 0.22,
      rate: 0.95 * jn[i],
    }
  }
  if (e?.landing) {
    let i = (e.height ?? 0) >= 1.5,
      o = ja(n, i ? 'highLand' : 'dropLand', a, 2)
    return {
      sample: i ? 'land' : 'airLand',
      gain: i ? 0.22 : 0.2,
      rate: (i ? 1.02 : 0.98) * jn[o],
    }
  }
  return null
}
function of(/** @type {DuelTypes.DuelEvent} */ position, /** @type {boolean} */ e, /** @type {{parry:PresentationTypes.Streak,hurt:PresentationTypes.Streak}} */ n, /** @type {number} */ a) {
  let i = !!(position.fullLunge || position.heavy || position.slam),
    r = !!(position.airPursuit || position.airborne),
    s = (Number.isFinite(position.x) && Number.isFinite(position.z)) || i || r || !!position.mirrorExit || !!position.lunge || !!position.native
  if (position.kind === 'parry') {
    if (position.perfect) {
      let rate = 1
      if (s) {
        rate = position.mirrorExit ? 1.06 : i ? 0.95 : r ? 1.04 : 1
        let m = ja(n.parry, 'perfect', a, 2)
        m > 0 && (rate *= jn[m])
      }
      return {
        sample: 'riposte',
        gain: 0.43,
        rate,
      }
    }
    let sample = e ? 'bind' : 'deflect',
      rate2 = 1
    if (s) {
      rate2 = position.mirrorExit ? 1.08 : r ? 1.06 : i ? 0.93 : 1.02
      let h = ja(n.parry, sample, a, 2)
      h > 0 && (rate2 *= jn[h])
    }
    return {
      sample,
      gain: 0.31,
      rate: rate2,
    }
  }
  let gain = 0.31,
    rate3 = 1.04,
    u = 'light'
  position.slam
    ? ((gain = 0.36), (rate3 = 0.86), (u = 'slam'))
    : i
      ? ((gain = 0.36), (rate3 = 0.94), (u = 'heavy'))
      : position.mirrorExit
        ? ((gain = 0.34), (rate3 = 1.1), (u = 'mirror'))
        : r && ((gain = 0.33), (rate3 = 1.08), (u = 'air'))
  let f = ja(n.hurt, u, a, 2)
  return (
    f > 0 && (rate3 *= jn[f]),
    {
      sample: 'huntHit',
      gain,
      rate: rate3,
    }
  )
}
var Wv = {
    awaken: 0.24,
    duel: 0.31,
    warn: 0.28,
    feint: 0.21,
    predict: 0.29,
    caught: 0.26,
    shatter: 0.26,
    swing: 0.26,
    pulse: 0.135,
    win: 0.28,
    loss: 0.28,
    vanish: 0.29,
    reflections: 0.24,
    tell: 0.32,
    fracture: 0.235,
    reversal: 0.25,
    drawGlass: 0.21,
    seal: 0.25,
    shear: 0.24,
    cleave: 0.27,
    usurp: 0.2,
    shed: 0.18,
    forge: 0.19,
    ingress: 0.24,
    egress: 0.34,
    recall: 0.28,
    release: 0.23,
    execution: 0.26,
    commit: 0.24,
    catch: 0.22,
    clinch: 0.26,
    turnback: 0.22,
    slam: 0.31,
    foresee: 0.27,
    vision: 0.3,
    toll: 0.31,
    rewind: 0.25,
    survive: 0.29,
    plunge: 0.36,
    restore: 0.29,
    airDraw: 0.18,
    airLock: 0.24,
    airCut: 0.22,
    airReverse: 0.3,
    airRuin: 0.23,
    airLand: 0.19,
    airCrash: 0.26,
    perfectStart: 0.26,
    perfectDraw: 0.18,
    perfectLock: 0.25,
    perfectCut: 0.24,
    perfectGap: 0.13,
    perfectTrap: 0.29,
    perfectEnd: 0.22,
  },
  sf = 60 / 78,
  cf = (/** @type {number} */ t) => 2 ** (t / 12),
  Gv = [0, 0, 3, -2].map(cf),
  ky = [0, -1, -5, -7].map(cf),
  Ov = [-6, 1, -3, 4, 6].map(cf),
  /** @type {Record<string,[sample:string,gain:number,rate:number]>} */ qv = {
    quickstep: ['huntEvade', 0.19, 1.07],
    deflect: ['deflect', 0.285, 1.14],
    brace: ['bind', 0.27, 0.89],
    turnblade: ['huntClash', 0.36, 0.92],
  },
  /** @type {Record<string,[sample:string,gain:number,rate:number]>} */ Uv = {
    adapt: ['feint', 0.22, 1.24],
    adaptFailed: ['shatter', 0.22, 1.28],
    signatureSlip: ['huntEvade', 0.21, 1.18],
    signatureHold: ['bind', 0.18, 1.12],
    signatureOpen: ['perfectGap', 0.2, 1.15],
    falseVuln: ['hush', 0.16, 1.18],
    bluffBreak: ['fracture', 0.24, 1.16],
    intimidate: ['depth', 0.2, 0.78],
    intimidateEnd: ['release', 0.15, 1.08],
    conditionGap: ['feint', 0.16, 0.92],
    conditionTrap: ['huntWarn', 0.28, 1.08],
    arenaHerd: ['huntPortal', 0.18, 0.96],
    arenaTrap: ['seal', 0.26, 0.94],
    arenaAbort: ['perfectGap', 0.18, 1.22],
    slip: ['huntEvade', 0.18, 1.26],
    decoyFracture: ['fracture', 0.18, 1.32],
    respect: ['bow', 0.22, 1.05],
  },
  My = new Set(['shatter', 'fracture', 'reversal', 'turnback', 'caught', 'airReverse'])
function Si() {
  return {
    key: '',
    streak: 0,
    at: -1 / 0,
  }
}
function createResponseCues(/** @type {PresentationTypes.Mixer} */ t) {
  let e = 0,
    n = 0,
    /** @type {AudioParam | undefined} */ a,
    i = -1,
    r = -1,
    o = -1,
    s = -1,
    /** @type {number | null} */ c = null,
    /** @type {number | null} */ l = null,
    /** @type {number | null} */ u = null,
    f = Si(),
    d = Si(),
    p = Si(),
    h = Si(),
    map = new Map()
  /** @param {PresentationTypes.Located} [T] @param {PresentationTypes.HallPlay} [C] */
  function v(/** @type {string} */ z, P = 1, b = 0, T, C) {
    if (!(!t.audible || !(z === 'pulse' ? t.levels.music : t.levels.effects)))
      return t.hall?.play(z, Wv[/** @type {keyof typeof Wv} */ (z)], P, b, T, C)
  }
  function x() {
    ;(a?.setTargetAtTime(0, /** @type {AudioContext} */ (t.ctx).currentTime, 0.018), (a = void 0))
  }
  function g() {
    ;(x(), (e = n = 0))
  }
  function y() {
    ;(g(),
      (i = -1),
      (r = -1),
      (o = -1),
      (s = -1),
      (c = null),
      (l = null),
      (u = null),
      (f = Si()),
      (d = Si()),
      (p = Si()),
      (h = Si()),
      map.clear())
  }
  function w() {
    ;(y(), t.hall?.choke?.('all', 0.014))
  }
  function M(/** @type {string} */ z, P = 0, b = 0, /** @type {PresentationTypes.Located} */ position) {
    let C = Xo(P),
      S = t.ctx?.currentTime ?? 0
    if (Object.hasOwn(qv, z)) {
      if (!t.audible || !t.levels.effects) return
      let [L, A, R] = qv[z]
      if (z !== 'quickstep') {
        if (z !== 'turnblade' && S >= i && S - i < 0.09) return
        i = S
      }
      z === 'turnblade' && t.hall?.choke?.(['cast', 'defense'], 0.014)
      let { sample, gain, rate } = Iv(z, L, A, R, f, S)
      return t.hall?.play(sample, gain, rate, 0.84 * C, position)
    }
    if (Object.hasOwn(Uv, z)) {
      if (!t.audible || !t.levels.effects) return
      let L = map.get(z) ?? -1 / 0
      if (S >= L && S - L < 0.12) return
      map.set(z, S)
      let [A, R, F] = Uv[z]
      return t.hall?.play(A, R, F, 0.84 * C, position)
    }
    if (z === 'mirrorBurst')
      return !t.audible || !t.levels.effects || (S >= s && S - s < 0.18)
        ? void 0
        : ((s = S), t.hall?.choke?.('cast', 0.016), t.hall?.play('dash', 0.24, 1.08, 0.84 * C, position))
    if (z === 'castLock') {
      if (!t.audible || !t.levels.effects || (!position?.fullLunge && !position?.lunge && !position?.mirrorExit && !position?.airPursuit))
        return
      if (position.castSerial != null) {
        if (position.castSerial === c) return
      } else if (S >= r && S - r < 0.45) return
      let L = position.mirrorExit ? 0.26 : position.fullLunge ? 0.22 : position.airPursuit ? 0.21 : 0.17,
        A = position.mirrorExit
          ? 1.22
          : position.airPursuit === 'slam'
            ? 0.92
            : position.airPursuit
              ? 1.18
              : position.fullLunge
                ? 1.16
                : 1.08,
        R = t.hall?.play('commit', L, A, 0.84 * C, position)
      return (R && ((r = S), (c = position.castSerial ?? null)), R)
    }
    if (z === 'whiff' || z === 'evade') {
      if (!t.audible || !t.levels.effects) return
      if (position?.castSerial != null) {
        if (position.castSerial === u) return
      } else if (S >= o && S - o < 0.08) return
      let L = Ev(z, position, p, S),
        A = t.hall?.play(L.sample, L.gain, L.rate, 0.84 * C, position)
      return (A && ((o = S), (u = position?.castSerial ?? null)), A)
    }
    if (z === 'swing') {
      if (!t.audible || !t.levels.effects || (position?.castSerial != null && position.castSerial === l)) return
      let L = Bv(position, d, S)
      if (L) {
        let A = t.hall?.play(L.sample, L.gain, L.rate, 0.84 * C, position)
        return (A && (t.hall?.choke?.('cast', 0.012, A), position?.castSerial != null && (l = position.castSerial)), A)
      }
    }
    if (z === 'slam' && position?.inversion && position.inversion !== 'easy')
      return v(z, position.inversion === 'nightmare' ? 0.76 : 1.12, 0.84 * C, position)
    if (z === 'slam' && position?.outcome) {
      if (!t.audible || !t.levels.effects) return
      let L = rf('slam', position, h, S)
      if (L) return (t.hall?.choke?.('cast', 0.014), t.hall?.play(L.sample, L.gain, L.rate, 0.84 * C, position))
    }
    if (z === 'airDraw' && position?.move === 'airLaunch')
      return !t.audible || !t.levels.effects ? void 0 : t.hall?.play('airDraw', 0.21, 1.06, 0.84 * C, position)
    if (z === 'vision' || z === 'toll') return v(z, Ov[b] ?? Ov[0], 0.78 * C)
    if (z === 'predict' || z === 'reflections') {
      v(z)
      return
    }
    if (z === 'step' || z === 'tell') {
      if (z === 'tell') {
        ;(v(z, 1, 0.76 * C), t.footstep('light', !0))
        return
      }
      if (!t.audible || !t.levels.effects) return
      if (position && Number.isFinite(position.x) && Number.isFinite(position.z)) {
        let L = rf('step', position, h, S)
        if (L) {
          let A = !!(position.mirrorLand || /** @type {number} */ (position.pane) >= 0),
            R = t.hall?.play(
              L.sample,
              L.gain,
              L.rate,
              0.84 * C,
              position,
              A
                ? {
                    carry: !0,
                  }
                : null,
            )
          if (R || t.clips?.get('morrow_signal')?.length) return R
        }
      }
      t.footstep('light', !0)
      return
    }
    return (
      (z === 'ingress' || z === 'egress') && t.hall?.choke?.('mirror', z === 'egress' ? 0.014 : 0.016),
      My.has(z) && t.hall?.choke?.(['cast', 'mirror'], 0.014),
      z === 'duel' || z === 'perfectEnd'
        ? (y(), t.hall?.choke?.(['cast', 'mirror', 'outcome'], 0.014), (e = sf))
        : z === 'shatter' || z === 'fracture' || z === 'reversal'
          ? (x(), (e += sf))
          : (z === 'vanish' || z === 'perfectStart' || z === 'win' || z === 'loss' || z === 'timeout') &&
            (y(), t.hall?.choke?.(['cast', 'mirror', 'outcome'], 0.014)),
      Object.hasOwn(Wv, z)
        ? v(z, z === 'perfectDraw' || z === 'perfectCut' ? (ky[b] ?? 1) : 1, 0.84 * C, position)
        : void 0
    )
  }
  function k(/** @type {number} */ z, /** @type {boolean} */ P) {
    if (!P) return g()
    if (z <= 0 || ((e -= z), e > 0)) return
    ;((a = v('pulse', Gv[n])), (n = (n + 1) % Gv.length))
    let b = 2 * sf
    e += b * (1 + Math.floor((-e + 1e-9) / b))
  }
  return {
    cue: M,
    update: k,
    reset: w,
  }
}

export { createDuelDialogue, Xo, Lv, Rv, Fv, nf, Dv, of, createResponseCues }
