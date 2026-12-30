// 对决动作时序、音效触发点与镜像记录。
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
/** @import * as CombatTypes from '../../skills/combat.ts' */
/** @import * as LoadoutTypes from '../../core/loadout.ts' */
import { h as ln } from '../../combat/moves.js'
import { c as np } from '../../skills/hammer.js'
import { c as op } from '../../effects/skills.js'
import {
  clampToRing,
  setAnimationClip,
  a as PI,
  sinAngle,
  cosAngle,
  atan2Angle,
  acosAngle,
  ha as resolveIncomingHit,
  clamp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { _a, Un, Ml, vt, pi } from './mirror-panes.js'
import { Ql, a1, n1 } from './arrival-effects.js'

var Eo = {
  awaken: [0.08, 1.18],
  duel: [1.34, 1.36],
  warn: [2.78, 0.54],
  feint: [3.4, 0.36],
  predict: [3.84, 0.73],
  caught: [4.65, 0.49],
  shatter: [5.22, 0.85],
  swing: [6.15, 0.57],
  pulse: [6.8, 1.38],
  win: [8.26, 1.72],
  loss: [10.06, 1.21],
  vanish: [11.35, 0.55],
  reflections: [11.98, 0.66],
  tell: [12.72, 0.46],
  fracture: [13.26, 0.68],
  reversal: [14.02, 1.18],
  drawGlass: [15.28, 0.98],
  seal: [16.34, 0.32],
  shear: [16.74, 0.42],
  cleave: [17.24, 0.63],
  usurp: [17.95, 1],
  shed: [19.03, 0.42],
  forge: [19.53, 0.68],
  ingress: [20.29, 0.58],
  egress: [20.95, 0.8],
  recall: [21.83, 0.84],
  release: [22.75, 0.44],
  execution: [23.27, 0.65],
  commit: [24, 0.32],
  catch: [24.4, 0.23],
  clinch: [24.71, 0.38],
  turnback: [25.17, 0.62],
  slam: [25.87, 0.77],
  foresee: [26.72, 1.34],
  vision: [28.14, 1.45],
  toll: [29.67, 1.37],
  rewind: [31.12, 0.98],
  survive: [32.18, 0.82],
  plunge: [33.08, 1.16],
  restore: [34.32, 1.39],
  airDraw: [35.79, 0.52],
  airLock: [36.39, 0.19],
  airCut: [36.66, 0.34],
  airReverse: [37.08, 0.63],
  airRuin: [37.79, 0.43],
  airLand: [38.3, 0.3],
  airCrash: [38.68, 0.64],
  perfectStart: [39.4, 0.85],
  perfectDraw: [40.33, 0.34],
  perfectLock: [40.75, 0.17],
  perfectCut: [41, 0.39],
  perfectGap: [41.47, 0.42],
  perfectTrap: [41.97, 0.62],
  perfectEnd: [42.67, 0.9],
  pass: [43.65, 0.94],
  rift: [44.67, 1.56],
  jump: [46.31, 0.37],
  dash: [46.76, 0.52],
  miss: [47.36, 0.82],
  fall: [48.26, 1.48],
  gate: [49.82, 0.74],
  through: [50.64, 1.18],
  land: [51.9, 1.08],
  lift: [53.06, 1.84],
  collision: [54.98, 1.96],
  hush: [57.02, 0.54],
  wind: [57.64, 2.2],
  turn: [59.92, 0.98],
  strike: [60.98, 0.73],
  heartbeat: [61.79, 0.59],
  ascent: [62.46, 1.55],
  depth: [64.09, 1.39],
  bow: [65.56, 0.76],
  crack: [66.4, 0.32],
  scatter: [66.8, 0.39],
  collapse: [67.27, 1.1],
  huntVanish: [68.45, 0.53],
  huntSplit: [69.06, 0.91],
  huntPortal: [70.05, 0.78],
  huntWarn: [70.91, 0.48],
  huntCut: [71.47, 0.5],
  huntClash: [72.05, 0.94],
  huntEvade: [73.07, 0.57],
  huntHit: [73.72, 0.69],
  deflect: [74.49, 0.57],
  bind: [75.14, 0.67],
  riposte: [75.89, 1.07],
}
var g0 = {
    pass: 0.25,
    rift: 0.36,
    jump: 0.16,
    dash: 0.26,
    miss: 0.18,
    fall: 0.22,
    gate: 0.26,
    through: 0.29,
    land: 0.35,
    lift: 0.21,
    collision: 0.38,
    hush: 0.17,
  },
  x0 = 0.18
function createDuelCues(/** @type {PresentationTypes.Mixer} */ t) {
  let /** @type {AudioParam[]} */ e = [],
    n = 0,
    a = 0
  function i() {
    for (let s of e) s.setTargetAtTime(0, /** @type {AudioContext} */ (t.ctx).currentTime, 0.045)
    e.length = n = a = 0
  }
  function r(/** @type {string} */ s) {
    Object.hasOwn(g0, s) &&
      ((s === 'land' || s === 'hush' || s === 'miss') && i(),
      t.audible && t.levels.effects && /** @type {NonNullable<PresentationTypes.Mixer["hall"]>} */ (t.hall).play(s, g0[/** @type {keyof typeof g0} */ (s)]))
  }
  function o(/** @type {number} */ s, /** @type {number} */ c) {
    if (!t.audible || !t.levels.effects) return i()
    if (s <= 0) return
    let l = c > 0.01 ? Math.min(1, c) : 0
    if (Math.abs(l - a) > 0.01 || (!l && a)) {
      a = l
      for (let d of e) d.setTargetAtTime(x0 * l, /** @type {AudioContext} */ (t.ctx).currentTime, 0.064)
    }
    if (((n -= s), n > 0 || !l)) return
    let u = 0.72 + 0.43 * l,
      f = /** @type {NonNullable<PresentationTypes.Mixer["hall"]>} */ (t.hall).play('wind', x0 * l, u)
    ;(f && (e.length === 2 && /** @type {AudioParam} */ (e.shift()).setTargetAtTime(0, /** @type {AudioContext} */ (t.ctx).currentTime, 0.064), e.push(f)),
      (n = (Eo.wind[1] * 0.5) / u))
  }
  return {
    cue: r,
    update: o,
    reset: i,
  }
}
var pn = {
    easy: {
      hp: 1900,
      guard: 20,
      read: 76,
      commit: 24,
      strike: 34,
      damage: 104,
      power: 1,
      pace: 4.45,
    },
    hard: {
      hp: 2250,
      guard: 16,
      read: 56,
      commit: 18,
      strike: 30,
      damage: 132,
      power: 1.18,
      pace: 5.05,
    },
    nightmare: {
      hp: 2600,
      guard: 13,
      read: 42,
      commit: 13,
      strike: 28,
      damage: 166,
      power: 1.42,
      pace: 5.7,
    },
  },
  Aw = [
    {
      clip: 'combo_attack_01_02',
      hold: 0.086,
      at: 0.274,
    },
    {
      clip: 'attack_up_floor_to_air_02',
      hold: 0.075,
      at: 0.366,
    },
    {
      clip: 'combo_attack_01_03',
      hold: 0.04,
      at: 0.19,
    },
  ],
  target4 = {
    x: 0,
    z: 0,
  },
  Xi = 5.2,
  Wo = 0.83,
  Ki = /** @param {Partial<DuelTypes.DuelEvent>} [a] */ (/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ position, /** @type {string} */ cue, a) =>
    battle2.emit('morrow', position, position.x, 0, position.z, {
      cue,
      ...a,
    })
function Gu(/** @type {number} */ angle, /** @type {IdleTypes.PlanarPoint} */ position) {
  let n = (position?.z || 0) * sinAngle(angle) - (position?.x || 0) * cosAngle(angle)
  return n < -0.34 ? 0 : n > 0.34 ? 2 : 1
}
function y0(/** @type {DuelTypes.Mind} */ t, /** @type {IdleTypes.PlanarPoint} */ position) {
  let { x: n, z: a, yaw } = /** @type {NonNullable<DuelTypes.Mind["roll"]>} */ (t.roll)
  t.roll = null
  let r = position.x - n,
    o = position.z - a,
    distance = lengthXZ(r, o)
  if (distance < 0.45) return
  let side =
    Gu(yaw, {
      x: r / distance,
      z: o / distance,
    }) - 1
  ;((t.repeats = side && side === t.side ? t.repeats + 1 : 1), (t.side = side))
}
function k0(/** @type {DuelTypes.Mind} */ t, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Challenger} */ origin) {
  let action = origin.action
  action?.id === 'roll' || action?.id === 'dash'
    ? (t.roll && t.roll.start !== action.start && y0(t, origin),
      t.roll ||
        (t.roll = {
          start: action.start,
          x: origin.x,
          z: origin.z,
          yaw: t.split?.yaw ?? yawTo(origin, target),
        }))
    : t.roll && y0(t, origin)
}
function M0(/** @type {DuelTypes.Split} */ t, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {number} */ outerRadius2) {
  let distance = lengthXZ(origin.x, origin.z),
    i = outerRadius2 - Xi - 3
  if (distance > i) {
    let yaw = yawTo(origin, target4),
      l = acosAngle(clamp((distance * distance + Xi * Xi - outerRadius2 * outerRadius2) / (2 * distance * Xi), -1, 1)) - Wo,
      u = distance < outerRadius2 - Xi ? PI - 2 * Wo * ((distance - i) / 3) : Math.min(PI - 2 * Wo, l)
    t.yaw = yaw + clamp(shortestAngleDelta(yaw, t.yaw), -u, u)
  }
  let r = (origin.z - t.lastZ) * sinAngle(t.yaw) - (origin.x - t.lastX) * cosAngle(t.yaw)
  ;((t.drift = t.drift * 0.9 + clamp(r * 1.5, -0.12, 0.12)), (t.lastX = origin.x), (t.lastZ = origin.z))
  let fraction = clamp(t.lead + t.drift, -1.34, 1.34),
    unit = {
      x: origin.x - cosAngle(t.yaw) * fraction,
      z: origin.z + sinAngle(t.yaw) * fraction,
    }
  clampToRing(unit, outerRadius2)
  for (let index = 0; index < 3; index++) {
    let angle = t.yaw + (1 - index) * Wo,
      point = t.points[index]
    ;((point.startX = point.x = origin.x + Xi * sinAngle(angle)),
      (point.startZ = point.z = origin.z + Xi * cosAngle(angle)),
      (point.yaw = yawTo(point, unit)),
      (point.targetDistance = distanceXZ(point, unit)),
      (point.length = point.targetDistance + 4.5))
  }
}
function _w(/** @type {DuelTypes.SplitPoint} */ t, /** @type {IdleTypes.PlanarPoint} */ position) {
  let n = position.x - t.startX,
    a = position.z - t.startZ,
    i = sinAngle(t.yaw),
    r = cosAngle(t.yaw),
    o = i * n + r * a
  return o >= 0 && o <= t.length && Math.abs(n * r - a * i) <= t.halfWidth
}
function b0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin) {
  let mind = target.mind,
    i = pn[battle2.rules.tier],
    r = (/** @type {string} */ d, /** @type {number} */ p) => ln(battle2.state.seed, mind.splits, 'morrow-' + d, p),
    o = r('attack', 3),
    s = battle2.rules.tier === 'easy' ? null : mind.escapeLane,
    real = s ?? r('body', 3),
    l = battle2.rules.tier === 'nightmare' && mind.splits > 0 && (mind.splitParried || s != null),
    u = mind.splitParried || l ? 12 : 0,
    f = (mind.split = {
      stage: 'vanish',
      frame: 0,
      progress: 0,
      locked: origin.locked,
      lastX: origin.x,
      lastZ: origin.z,
      drift: 0,
      origin: {
        x: target.x,
        z: target.z,
      },
      yaw: yawTo(origin, target),
      real,
      bait: l ? (real + 1 + r('decoy', 2)) % 3 : -1,
      lead: mind.repeats >= 2 ? mind.side * 1.12 : 0,
      times: {
        vanish: 38,
        rise: 46,
        read: i.read + r('breath', 16) - 6 * mind.splits,
        commit: i.commit + u,
        strike: i.strike,
      },
      points: [0, 1, 2].map((d) => /** @type {DuelTypes.SplitPoint} */ ({
        move: (d + o) % 3,
        halfWidth: d === 1 ? 1.65 : battle2.rules.tier === 'easy' ? 2.58 : 2.68,
      })),
    })
  ;(M0(f, origin, battle2.rules.ring),
    mind.splits++,
    (mind.recording = mind.flying = mind.chain = null),
    (mind.read = mind.serial),
    (target.solid = target.present = !1),
    (target.stun = target.y = target.trail = 0),
    (origin.target = null),
    (origin.locked = !1),
    Ki(battle2, target, 'vanish'))
}
function Lw(/** @type {DuelTypes.Split} */ t, /** @type {IdleTypes.PlanarPoint} */ position) {
  let n = position.x - t.lastX,
    a = position.z - t.lastZ
  if (lengthXZ(n, a) < 1.55) return null
  let i = 1 / 0,
    r = null
  for (let index = 0; index < 3; index++) {
    let angle = t.yaw + (1 - index) * Wo,
      c = Math.abs(n * cosAngle(angle) - a * sinAngle(angle))
    c < i && ((i = c), (r = index))
  }
  return r
}
function Rw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ source, /** @type {DuelTypes.Challenger} */ fighter, /** @type {DuelTypes.Split} */ a) {
  let mind = source.mind,
    r = pn[battle2.rules.tier],
    point = a.points[a.real]
  ;((source.solid = source.present = !0), (source.y = 0), (fighter.target = source.id), (fighter.locked = a.locked), (mind.split = null))
  let s = fighter.action?.id === 'guard' && fighter.clock - fighter.action.start <= battle2.rules.parryWindow,
    parry = s && /** @type {DuelTypes.Skill} */ (fighter.action).lane === a.real,
    l = s && !parry,
    perfect = parry && fighter.clock - /** @type {RuntimeTypes.Action} */ (fighter.action).start <= 7 * battle2.tick + 1e-9,
    power = l ? Math.round(r.damage * 0.4) : r.damage,
    d = _w(point, fighter)
      ? resolveIncomingHit(battle2, fighter, {
          source,
          power,
          parry,
          perfect,
        })
      : 'miss'
  if (battle2.result) return
  ;((mind.splitParried = d === 'parried'),
    (mind.escapeLane = d === 'miss' || d === 'evaded' || d === 'immune' ? Lw(a, fighter) : null),
    d === 'evaded' && Ki(battle2, source, 'evade'))
  let pane = mind.splitParried
    ? pi(
        mind,
        Un(mind.panes, fighter, source, (h) => !!h.move),
      )
    : -1
  ;(Ki(battle2, source, mind.splitParried ? 'reversal' : 'fracture', {
    pane,
    copies: a.points
      .filter((point2) => point2 !== point && !point2.spent)
      .map(({ x: h, z: m }) => ({
        x: h,
        z: m,
      })),
  }),
    mind.splitParried || (mind.followThrough = source.clock + 0.28),
    (mind.resumed = fighter.clock),
    (mind.wait = source.clock + (d === 'hurt' ? 0.48 : 0.32)))
}
var Fw = /** @type {const} */ ({
  vanish: 'rise',
  rise: 'read',
  read: 'commit',
  commit: 'strike',
})
function z0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ n) {
  let split = /** @type {DuelTypes.Split} */ (actor.mind.split)
  ;(split.frame++,
    split.frame >= split.times[split.stage] &&
      split.stage !== 'strike' &&
      ((split.stage = Fw[split.stage]),
      (split.frame = 0),
      split.stage === 'rise' && Ki(battle2, actor, 'reflections'),
      split.stage === 'commit' &&
        Ki(battle2, actor, 'tell', {
          pan: split.real - 1,
        }),
      split.stage === 'strike' && Ki(battle2, actor, 'swing')))
  let { stage, points, frame: frame2 } = split,
    progress = (split.progress = frame2 / split.times[stage])
  if (stage === 'vanish') {
    ;(setAnimationClip(actor, 'parry_l', Math.min(0.34, frame2 * battle2.tick)), (actor.y = -2.26 * smoothStep01(progress * 1.2)))
    return
  }
  ;(stage === 'rise' || stage === 'read') && M0(split, n, battle2.rules.ring)
  let c = stage === 'rise',
    l = stage === 'strike'
  for (let point of points) {
    let d = Aw[point.move]
    if (((point.y = c ? -2.26 * (1 - smoothStep01(progress)) : 0), (point.clip = d.clip), (point.trail = 0), point.spent)) continue
    let p = stage === 'commit' && point === points[split.bait]
    if (l || p) {
      let h = p ? Math.min(split.times.strike, split.times.commit - 1) : split.times.strike,
        m = (point.targetDistance - 1.45) * smoothStep01(frame2 / h)
      ;((point.x = point.startX + m * sinAngle(point.yaw)),
        (point.z = point.startZ + m * cosAngle(point.yaw)),
        (point.trail = frame2 > 0.27 * h ? 1 : 0),
        (point.time = Math.max(d.hold, d.at - (h - frame2) * battle2.tick)),
        p &&
          frame2 === h &&
          ((point.spent = !0),
          Ki(battle2, actor, 'decoy', {
            copies: [
              {
                x: point.x,
                z: point.z,
              },
            ],
            pan: split.bait - 1,
          })))
    } else point.time = c ? Math.min(d.hold, frame2 * battle2.tick) : d.hold
  }
  let point2 = points[split.real]
  ;((actor.x = point2.x),
    (actor.z = point2.z),
    (actor.y = point2.y),
    (actor.yaw = point2.yaw),
    (actor.trail = point2.trail),
    setAnimationClip(actor, point2.clip, point2.time),
    l && progress >= 1 && Rw(battle2, actor, n, split))
}
var set4 = new Set(['guard', 'roll', 'counter', 'hurt']),
  Br = /** @returns {t is RuntimeTypes.Action} */ (/** @type {RuntimeTypes.Action | null} */ t) => !!t && t.id !== 'ult' && !set4.has(t.id) && (t.id !== 'dash' || !!t.hits?.length),
  S0 = (/** @type {{air?:boolean; aerial?:boolean; airborne?:boolean}} */ t) => !!(t.air ?? t.aerial ?? t.airborne)
function Iw(/** @type {DuelTypes.Recording} */ t) {
  let frames = t.frames
  if (!frames?.length || !t.hits?.length) return
  if (t.hits[0].reach > 6 || !!t.hits[0].bolt) {
    t.forwardTravel = 0
    return
  }
  let frame2 = frames[0],
    i = sinAngle(frame2.yaw ?? 0),
    r = cosAngle(frame2.yaw ?? 0),
    forwardTravel = 0
  for (let hit of t.hits) {
    let frame3 = frames[Math.min(hit.frame, frames.length - 1)],
      fraction = clamp((frame3.x - frame2.x) * i + (frame3.z - frame2.z) * r, 0, 3.2)
    ;((hit.travel = fraction), fraction > forwardTravel && (forwardTravel = fraction))
  }
  t.forwardTravel = forwardTravel
}
function P0(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Recording} */ e, /** @type {IdleTypes.PlanarPoint} */ n, /** @type {IdleTypes.PlanarPoint} */ a) {
  e.hits.length &&
    (Iw(e), Ml(t, e, n, a), n1(t, e), t.memory.push(e), t.memory.length > 6 && t.memory.shift())
}
/** @param {DuelTypes.DuelEvent} [a] */
function T0(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Recording} */ e, /** @type {DuelTypes.Marker} */ n, /** @type {DuelTypes.DuelEvent | undefined} */ a) {
  let /** @type {DuelTypes.Contact} */ i = {
    frame: e.frames.length - 1,
    reach: n.reach,
    heavy: n.heavy,
  }
  if (a) {
    let { hand, index, skill, finisher, count } = a
    ;((i.bolt = {
      hand,
      index,
      skill,
      finisher,
      count,
    }),
      (i.heavy ||= !!finisher))
  }
  ;(n.defended && (i.defended = !0),
    e.hits.push(i),
    (e.damage += n.damage ?? 0),
    n.landed && e.outcome !== 'blocked' && (e.outcome = 'hit'),
    e.serial || (e.serial = ++t.serial))
}
function Bw(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Challenger} */ e, /** @type {IdleTypes.PlanarPoint} */ n, /** @type {DuelTypes.Duel} */ battle2) {
  let { projectile } = e,
    flying = t.flying
  if (flying) {
    if (projectile?.start === flying.start) {
      let o = /** @type {DuelTypes.Sample} */ (flying.frames.at(-1))
      if (
        (flying.frames.push({
          ...o,
          tick: battle2.state.frame,
          time: o.time + battle2.tick,
        }),
        t.shotMarker && T0(t, flying, t.shotMarker),
        !projectile.impact || projectile.nextShot)
      )
        return
    }
    ;(P0(t, flying, e, n), (t.flying = null))
  }
}
function Ew(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let { mind } = origin,
    ultimate = target.ultimate,
    ultimateRecording = mind.ultimateRecording
  if (!ultimateRecording) {
    if (ultimate?.target !== origin.id || mind.targetPhase === 2) return
    let g = t.events.find((event) => event.unit === target.id && event.kind === 'charge')
    if (!g) return
    ultimateRecording = mind.ultimateRecording = /** @type {DuelTypes.UltimateRecording} */ ({
      id: 'ult',
      start: target.clock,
      weapon: target.weapon,
      secondary: target.secondary,
      paired: ultimate.paired,
      hybrid: g.hybrid,
      technique: g.technique,
      count: g.count,
      marks: g.marks,
      air: S0(ultimate),
      range: distanceXZ(origin, target),
      frames: [],
      hits: [],
      outcome: 'hit',
      origin: {
        x: ultimate.center?.x ?? origin.x,
        z: ultimate.center?.z ?? origin.z,
        yaw: target.yaw,
      },
    })
  }
  let { clip, time, pitch, loop, trail, x: f, y: d, z: p, yaw } = target,
    weapon = target.shown ?? target.weapon,
    frame2 = ultimateRecording.frames.length,
    /** @type {Omit<DuelTypes.Sample,"tick">} */ x = {
      clip,
      time,
      pitch,
      loop,
      trail,
      x: f,
      y: d,
      z: p,
      yaw,
      weapon,
    }
  ;(ultimate?.echoes?.length &&
    (x.doubles = ultimate.echoes.map((echoe) => ({
      x: echoe.x - ultimateRecording.origin.x,
      z: echoe.z - ultimateRecording.origin.z,
      y: echoe.y,
      yaw: echoe.yaw,
      clip: echoe.clip,
      time: echoe.time,
      pitch: echoe.pitch,
      loop: echoe.loop,
      trail: echoe.trail,
      weapon: echoe.shown ?? echoe.weapon,
      secondary: echoe.secondary,
      opacity: echoe.opacity,
    }))),
    ultimateRecording.frames.push(x))
  for (let event of t.events) {
    if (event.unit !== target.id || (event.skill && event.skill !== 'ult') || (event.technique && event.technique !== ultimateRecording.technique))
      continue
    if (event.kind === 'skillAudio' || event.kind === 'arrow' || event.kind === 'split' || event.kind === 'dive') {
      let { unit, x: k, y: z, z: P, ...b } = event
      ;(x.events ??= []).push(b)
      continue
    }
    if (event.kind !== 'cut' && event.kind !== 'bolt' && event.kind !== 'finish') continue
    let final = event.kind === 'finish',
      /** @type {DuelTypes.Contact} */ w = {
        frame: frame2,
        kind: event.kind,
        weapon: event.weapon ?? weapon,
        index: event.index,
        echo: event.echo,
        reach: distanceXZ(target, origin),
        heavy: final || !!event.finisher,
        final,
      }
    ;(event.kind === 'bolt' &&
      (w.bolt = {
        hand: event.hand,
        index: event.index,
        skill: 'ult',
        finisher: event.finisher,
        count: event.count,
      }),
      ultimateRecording.hits.push(w))
  }
  ultimate || ((mind.ultimateRecording = null), ultimateRecording.hits.at(-1)?.final && ((ultimateRecording.serial = ++mind.serial), Ml(mind, ultimateRecording, target, origin)))
}
function Go(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    /** @type {DuelTypes.Challenger["action"]} */ action = target.action,
    recording = mind.recording
  if (
    (recording &&
      (recording.start !== action?.start || recording.weapon !== target.weapon || recording.id !== action.id) &&
      (target.projectile?.start === recording.start ? (mind.flying = recording) : P0(mind, recording, target, origin), (recording = mind.recording = null)),
    Bw(mind, target, origin, t),
    (target.ultimate || mind.ultimateRecording) && Ew(t, origin, target),
    !Br(action) || action.start <= mind.resumed)
  )
    return a1(mind, t, target)
  if (
    (recording ||
      ((recording = mind.recording =
        /** @type {DuelTypes.Recording} */ ({
          id: /** @type {RuntimeTypes.Action} */ (action).id,
          start: /** @type {RuntimeTypes.Action} */ (action).start,
          range: distanceXZ(origin, target),
          weapon: target.weapon,
          secondary: target.secondary,
          air: S0(/** @type {RuntimeTypes.Action} */ (action)),
          frames: /** @type {DuelTypes.Sample[]} */ ([]),
          hits: /** @type {DuelTypes.Contact[]} */ ([]),
          outcome: 'miss',
          serial: 0,
          damage: 0,
          lead: mind.book?.steps ?? [],
        })),
      mind.book && (mind.book.steps = [])),
    recording.frames.push(Ql(t, target)),
    !mind.marker)
  )
    return
  let o = t.events.find((event) => event.unit === target.id && event.kind === 'bolt' && event.skill === /** @type {RuntimeTypes.Action} */ (action).id)
  T0(mind, recording, mind.marker, o)
}
function A0(/** @type {DuelTypes.Mind} */ t, /** @type {number} */ e) {
  let { memory } = t,
    a = t.recording?.serial ? t.recording : null,
    i = a ?? memory.at(-1)
  if (!i || e - i.start > 2.8 || i.serial <= t.read || t.phase < 1) return null
  let r = a ? memory.at(-1) : memory.at(-2)
  if (r && _a(r, i) && i.start - r.start <= 4.2 && i.pane >= 0 && vt(t, i)) return i
  for (let index = memory.length - (a ? 2 : 3); index >= 0; index--) {
    let s = memory[index],
      c = memory[index + 1]
    if (!(c.pane < 0 || !vt(t, c) || !_a(s, i)) && !(c.start - s.start > 3.6)) return c
  }
  return null
}
var ca = {
    easy: 16,
    hard: 12,
    nightmare: 9,
  },
  map4 = /** @type {Map<string,DuelTypes.TimingWindow>} */ (new Map())
function Ou(/** @type {DuelTypes.MoveTiming} */ move, /** @type {number} */ e) {
  ;(map4.set(move.clip, {
    move,
    range: move.range ?? e,
  }),
    move.air && Ou(move.air, e))
}
for (let t of np) for (let [e, n] of Object.entries(t.moves)) e !== 'ult' && Ou(n, t.range)
for (let t of Object.values(op)) for (let e of t) Ou(e, e.skill.ranged ? 23 : 3.9)
var L0 = (/** @type {DuelTypes.MoveTiming} */ t, /** @type {number} */ e) => t.skill.style === 'cyclone' || (e >= 4.8 && t.skill.style !== 'lance')
function qu(/** @type {DuelTypes.Challenger} */ fighter, /** @type {{clip:string|null,ranged?:boolean}} */ e, /** @type {number} */ n, /** @type {string} */ a) {
  let { move } = map4.get(/** @type {string} */ (e.clip)) ?? {},
    action = fighter.action,
    o = !!action?.slash && n > 6,
    ranged = a === 'bolt' || e.ranged || n >= 20 || o,
    area = !ranged && (move ? L0(move, n) : action?.id === 'sweep' || (action?.id === 'sky' && action.next > 0))
  return {
    ranged,
    area,
  }
}
function Ww(/** @type {DuelTypes.Challenger | RuntimeTypes.Projectile} */ t, /** @type {DuelTypes.AttackTiming} */ e, /** @type {number} */ n, /** @type {boolean} */ a) {
  let { move, range } = /** @type {DuelTypes.TimingWindow} */ (map4.get(/** @type {string} */ (t.clip)))
  if (move.support) return null
  let o = a ? n - /** @type {RuntimeTypes.Projectile} */ (t).start : /** @type {DuelTypes.Challenger} */ (t).time,
    s = a ? /** @type {RuntimeTypes.Projectile} */ (t).index : e.next,
    step = move.steps?.[e.section + 1]
  ;(step && move.hits[s]?.at >= step && s--,
    move.controls?.taps && s > 0 && o < /** @type {readonly number[]} */ (move.skill.pauses)[s - 1] + 0.06 && s--,
    (s = Math.min(s, move.hits.length - 1)))
  let hit = move.hits[s]
  if (!hit?.power) return null
  let u = move.skill.shots?.includes(s),
    ranged = !!(u || t.ranged || move.skill.ranged),
    heavy = s === move.hits.length - 1 && (e.id !== 'attack' || hit.power > 40),
    area = !ranged && L0(move, range),
    charged = /** @type {number} */ (move.skill?.charge) > 0
  return {
    index: s,
    seconds: hit.at - o,
    range: u ? 23 : range,
    ranged,
    heavy,
    area,
    charged,
  }
}
function Gw(/** @type {DuelTypes.Duel} */ battle2, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {DuelTypes.Challenger} */ n, /** @type {DuelTypes.AttackTiming} */ a) {
  let { id: i, hits, next, phase } = a,
    c = n.clock - a.start,
    weapon = battle2.content.weapons.get(n.weapon),
    range = battle2.rules.ring * 2
  if (hits?.length) {
    let p = Math.min(next, hits.length - 1),
      hit = hits[p],
      ranged = weapon.ranged || (/** @type {number} */ (hit.range) > 6 && !hit.kind)
    return {
      index: p,
      seconds: hit.at - c,
      ranged,
      range: hit.range ?? range,
      heavy: hit.kind === 'heavy',
      area: !ranged && i === 'sky' && p > 0,
    }
  }
  let move = /** @type {(RuntimeTypes.Move & {range:number; perfectStart?:number; rotation?:number})|undefined} */ (weapon.moves.get(i))
  if (!move) return null
  if (move.perfectStart) {
    let ranged2 = weapon.ranged || i === 'lastLight',
      h = a.impact ?? a.release ?? Math.max(c + 0.1, move.perfectStart),
      charged = a.release == null || a.release >= 0.18
    return {
      seconds: h - c,
      ranged: ranged2,
      heavy: charged || (a.power ?? 0) > 0.55,
      charged,
      area: !ranged2,
      range: weapon.ranged ? range : ranged2 ? 14 : 4.35,
    }
  }
  if (a.impact != null)
    return {
      seconds: a.impact - c,
      range: a.second == null ? 2.84 : 3.14,
      heavy: a.second != null,
    }
  if (weapon.ranged)
    return {
      seconds: (a.spin == null ? 0.145 : a.spin + 0.24 + Math.max(0, next - 1) * 0.056) - c,
      range,
      ranged: !0,
    }
  if (a.phaseStart != null) {
    let ranged3 = phase !== 'cut'
    return {
      seconds: a.phaseStart + 0.23 - n.clock,
      ranged: ranged3,
      range: ranged3 ? (phase === 'slide' ? 3.2 : 14) : 2.62,
    }
  }
  if (a.landAt != null) {
    let ranged4 = a.shotStart != null
    return {
      seconds: (ranged4 ? /** @type {number} */ (a.shotStart) + 0.22 : 0.25) - c,
      ranged: ranged4,
      range: ranged4 ? 14 : 2.65,
    }
  }
  let slash = a.slash
  if (slash && slash.hit == null) {
    let p = (position.x - slash.x) * slash.dx + (position.z - slash.z) * slash.dz,
      h = (position.x - slash.x) * slash.dz - (position.z - slash.z) * slash.dx
    return Math.abs(h) > 1.42 || p < slash.travel - 0.34 || p > move.range
      ? null
      : {
          seconds: (p - slash.travel) / 23,
          ranged: !0,
          range: move.range,
          x: slash.x,
          z: slash.z,
          yaw: atan2Angle(slash.dx, slash.dz),
        }
  }
  return move.rotation && a.release != null
    ? {
        seconds: a.release + 0.47 - c,
        range: 2.8,
        heavy: !0,
      }
    : null
}
function C0(/** @type {DuelTypes.Sight | null} */ t, /** @type {Omit<DuelTypes.Skill,"impact"> | null} */ e, /** @type {LoadoutTypes.Weapon | undefined} */ weapon, /** @type {number} */ a) {
  if (!e) return null
  let branch = e.phaseStart ?? e.shotStart ?? e.second ?? e.spin ?? null
  return t?.start === e.start && t.weapon === weapon && t.id === e.id && t.branch === branch
    ? t
    : {
        start: e.start,
        id: e.id,
        weapon,
        first: a,
        branch,
      }
}
function _0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Challenger} */ fighter, /** @type {DuelTypes.Sight | null} */ a, /** @type {DuelTypes.Challenger | RuntimeTypes.Projectile} */ actor, /** @type {boolean} */ r) {
  if (!a) return null
  let age = e.ticks - a.first
  if (age < ca[battle2.rules.tier]) return null
  let s = /** @type {DuelTypes.AttackTiming | RuntimeTypes.Projectile} */ (r ? actor : fighter.action),
    /** @type {DuelTypes.Forecast | null | false} */ position = map4.has(/** @type {string} */ (actor.clip)) ? Ww(actor, /** @type {DuelTypes.AttackTiming} */ (s), fighter.clock, r) : !r && Gw(battle2, e, fighter, /** @type {DuelTypes.AttackTiming} */ (s))
  if (!position) return null
  let l = Math.ceil(position.seconds / battle2.tick - 1e-7)
  return l < -12
    ? null
    : {
        start: a.start,
        weapon: a.weapon,
        id: a.id,
        age,
        eta: l,
        index: position.index ?? /** @type {DuelTypes.AttackTiming} */ (s).next,
        recent: l <= 0,
        ranged: !!position.ranged,
        heavy: !!position.heavy,
        area: !!position.area,
        charged: !!position.charged,
        range: position.range,
        x: position.x ?? actor.x,
        z: position.z ?? actor.z,
        yaw: position.yaw ?? actor.yaw,
        air: actor.y > 0.45 || !!/** @type {DuelTypes.AttackTiming} */ (s).aerial,
      }
}
function Ow(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Challenger} */ n, /** @type {NonNullable<DuelTypes.Mind['sight']>} */ a) {
  if (n.ranged && a.swing?.id === 'attack' && battle2.events.some((event) => event.kind === 'bolt' && event.unit === n.id)) {
    let { first, start, weapon, id: v } = a.swing,
      { x, z: g, yaw } = n
    a.flash = {
      first,
      tick: e.ticks,
      start,
      weapon,
      id: v,
      x,
      z: g,
      yaw,
      air: n.y > 0.45,
    }
  }
  if (!a.flash) return null
  let age = e.ticks - a.flash.first,
    eta = a.flash.tick - e.ticks
  if ((eta < -12 && (a.flash = null), !a.flash || age < ca[battle2.rules.tier])) return null
  let { start: start2, weapon: weapon2, id: c, x: l, z: u, yaw: yaw2, air } = /** @type {NonNullable<typeof a.flash>} */ (a.flash)
  return {
    start: start2,
    weapon: weapon2,
    id: c,
    x: l,
    z: u,
    yaw: yaw2,
    air,
    age,
    eta,
    index: 0,
    recent: !0,
    ranged: !0,
    heavy: !1,
    area: !1,
    range: battle2.rules.ring * 2,
  }
}
/** @returns {DuelTypes.SensedThreat | null} */
function R0(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n) {
  if (enemy.present === !1) return ((enemy.mind.sight = null), null)
  let { action, projectile } = n,
    r = (enemy.mind.sight ??= {
      swing: null,
      shot: null,
    }),
    o = n.alive && n.present && Br(action) && !n.ultimate && !n.held ? action : null,
    s = projectile && !projectile.impact ? projectile : null,
    swing = r.swing
  ;((r.swing = C0(swing, o, n.weapon, enemy.ticks)), (r.shot = C0(r.shot ?? swing, s, s?.weapon, enemy.ticks)))
  let l = Ow(t, enemy, n, r),
    u = _0(t, enemy, n, r.swing, n, !1) ?? l
  if (!s || s.start === o?.start) return u
  let f = _0(t, enemy, n, r.shot, s, !0)
  return !f || (u && !u.recent && u.eta < f.eta) ? u : f
}
var F0 = Object.freeze(['escapeLeft', 'escapeRight', 'escapeBack', 'parryGuard']),
  Mi = Object.freeze({
    easy: Object.freeze({
      delay: ca.easy,
      escapeThreshold: 1.8,
      parryThreshold: 1.8,
      backThreshold: 1.7,
      decayPerSec: 0.085,
      abandonSec: 14,
      cooldownSec: 4.2,
    }),
    hard: Object.freeze({
      delay: ca.hard,
      escapeThreshold: 1.65,
      parryThreshold: 1.65,
      backThreshold: 1.55,
      decayPerSec: 0.075,
      abandonSec: 14,
      cooldownSec: 3.4,
    }),
    nightmare: Object.freeze({
      delay: ca.nightmare,
      escapeThreshold: 1.55,
      parryThreshold: 1.55,
      backThreshold: 1.45,
      decayPerSec: 0.07,
      abandonSec: 15,
      cooldownSec: 2.8,
    }),
  }),
  Ln = (/** @type {number} */ t) => Math.round(t * 1e3) / 1e3 || 0
function Oo(/** @type {DuelTypes.Morrow} */ enemy) {
  let mind = enemy.mind
  return !!mind.spar || !!mind.final || !!mind.decision || !!mind.verdict || !!mind.rehearsal
}
function D0() {
  return {
    pending: [],
    evidence: {
      escapeLeft: 0,
      escapeRight: 0,
      escapeBack: 0,
      parryGuard: 0,
    },
    abandoned: {},
    activeRead: null,
    dominant: null,
    escapeSide: 0,
    cooldownUntil: 0,
    seenReversals: 0,
    seenGuardStart: -1,
    lastGuardSample: {
      start: -1,
      clock: -10,
      weight: 0,
    },
    lastCastClock: -10,
    lastDecayTick: 0,
    readsAttempted: 0,
    readsLanded: 0,
    readsBaited: 0,
    lastRead: null,
  }
}
function vc(/** @type {DuelTypes.Habits} */ t, /** @type {string} */ e, /** @type {number} */ n) {
  let a = t?.abandoned?.[e]
  return !!a && n < a.until
}
function qw(/** @type {(typeof Mi)[keyof typeof Mi]} */ t, /** @type {string} */ e) {
  return e === 'parryGuard' ? t.parryThreshold : e === 'escapeBack' ? t.backThreshold : t.escapeThreshold
}
function qo(/** @type {DuelTypes.Habits} */ t, /** @type {keyof typeof Mi} */ e, /** @type {number} */ n) {
  if (!t) return null
  let a = Mi[e] ?? Mi.easy,
    i = null,
    r = -1 / 0
  for (let habit of F0) {
    if (vc(t, habit, n)) continue
    let s = t.evidence[habit] ?? 0,
      c = qw(a, habit)
    if (s < c) continue
    let l = s - c
    l > r &&
      ((r = l),
      (i = {
        habit,
        weight: Ln(s),
        side: habit === 'escapeLeft' ? 1 : habit === 'escapeRight' ? -1 : 0,
      }))
  }
  return i
}
function Er(/** @type {DuelTypes.Morrow} */ enemy, /** @type {keyof typeof Mi} */ e, /** @type {string|null} */ habit, /** @type {number} */ weight, /** @type {number} */ i, /** @type {{dampen?:boolean}|null} */ r = null) {
  let habits = enemy.mind.tactics?.habits
  if (!habits || Oo(enemy)) return
  let s = Mi[e] ?? Mi.easy,
    c = i ?? enemy.ticks
  habits.pending.push({
    readyTick: c + s.delay,
    habit,
    weight,
    ...(r ?? {}),
  })
}
function Uu(/** @type {DuelTypes.Morrow} */ enemy, /** @type {keyof typeof Mi} */ e, /** @type {number} */ weight, /** @type {number} */ a, i = -1) {
  let habits = enemy.mind.tactics?.habits
  if (!habits || Oo(enemy)) return
  let o =
    habits.lastGuardSample ??
    (habits.lastGuardSample = {
      start: -1,
      clock: -10,
      weight: 0,
    })
  if ((i >= 0 && o.start === i) || enemy.clock - o.clock <= 0.85) {
    let c = Ln(Math.max(0, weight - o.weight))
    if ((i >= 0 && (o.start = i), c <= 0)) return
    ;((o.weight = weight), Er(enemy, e, 'parryGuard', c, a))
    return
  }
  ;((o.start = i), (o.clock = enemy.clock), (o.weight = weight), Er(enemy, e, 'parryGuard', weight, a))
}
function $u(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Cast} */ n, /** @type {DuelTypes.Challenger|null} */ a = null) {
  if (!enemy.mind.tactics?.habits || !n || n.habitQueued || n.flank || n.move?.habitRead || Oo(enemy)) return
  n.habitQueued = !0
  let tier = battle2.rules.tier,
    o = n.lastContactTick ?? n.contactTick ?? enemy.ticks
  if (n.landed)
    Er(enemy, tier, null, 0, o, {
      dampen: !0,
    })
  else if (n.outcome === 'immune') {
    let fighter = a ?? battle2.unit('p1'),
      c = fighter?.action?.id === 'guard' ? fighter.action.start : -1
    Uu(enemy, tier, 1.05, o, c)
  } else
    /** @type {number} */ (n.escape) > 0
      ? Er(enemy, tier, 'escapeLeft', 1.15, o)
      : /** @type {number} */ (n.escape) < 0
        ? Er(enemy, tier, 'escapeRight', 1.15, o)
        : n.retreatEscape && Er(enemy, tier, 'escapeBack', 1.15, o)
}
function I0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ fighter, /** @type {DuelTypes.Challenger} */ fighter2) {
  let mind = fighter.mind,
    tactics = mind.tactics,
    habits = tactics?.habits
  if (!habits) return
  if (Oo(fighter)) {
    ;((habits.pending.length = 0), (habits.activeRead = null), (habits.dominant = null), (habits.escapeSide = 0))
    return
  }
  let tier = battle2.rules.tier,
    s = Mi[tier] ?? Mi.easy,
    ticks = fighter.ticks
  if ((mind.cast && (habits.lastCastClock = fighter.clock), ticks > habits.lastDecayTick)) {
    let p = (ticks - habits.lastDecayTick) * battle2.tick
    if (
      ((habits.lastDecayTick = ticks),
      fighter.stun <= 0 &&
        (mind.stage === 'hunt' ||
          mind.stage === 'cast' ||
          mind.stage === 'footwork' ||
          mind.stage === 'ward' ||
          mind.stage === 'feint'))
    ) {
      let m = p * s.decayPerSec
      for (let v of F0) {
        let x = Math.max(0, (habits.evidence[v] ?? 0) - m)
        habits.evidence[v] = x < 0.015 ? 0 : Ln(x)
      }
    }
    for (let m of Object.keys(habits.abandoned)) fighter.clock >= habits.abandoned[m].until && delete habits.abandoned[m]
  }
  let action = fighter2.action
  if (tactics.reversals > habits.seenReversals) {
    let p = tactics.reversals - habits.seenReversals
    habits.seenReversals = tactics.reversals
    let seenGuardStart = action?.id === 'guard' ? action.start : -1
    ;(seenGuardStart >= 0 && (habits.seenGuardStart = seenGuardStart), Uu(fighter, tier, 1.25 * p, Math.max(0, ticks - 1), seenGuardStart))
  } else tactics.reversals < habits.seenReversals && (habits.seenReversals = tactics.reversals)
  action?.id === 'guard' &&
    action.start !== habits.seenGuardStart &&
    fighter2.clock - action.start + 1e-9 >= s.delay * battle2.tick &&
    (mind.cast || fighter.clock - habits.lastCastClock <= 1.15) &&
    ((habits.seenGuardStart = action.start), fighter.stun <= 0 && Uu(fighter, tier, 0.85, Math.max(0, ticks - s.delay), action.start))
  let cast = mind.cast,
    frame2 = cast?.hits?.at(-1)?.frame
  if (
    (cast && !cast.habitQueued && frame2 != null && cast.next >= cast.hits.length && cast.index - cast.delay > frame2 && $u(battle2, fighter, cast, fighter2),
    habits.pending.length)
  ) {
    let pending = []
    for (let pendingItem of habits.pending) {
      if (ticks < pendingItem.readyTick) {
        pending.push(pendingItem)
        continue
      }
      if (pendingItem.dampen) {
        for (let x of ['escapeLeft', 'escapeRight', 'escapeBack']) {
          let g = Math.max(0, (habits.evidence[x] ?? 0) - 0.55)
          habits.evidence[x] = g < 0.015 ? 0 : Ln(g)
        }
        continue
      }
      if (!pendingItem.habit || !(pendingItem.habit in habits.evidence)) continue
      let v = vc(habits, pendingItem.habit, fighter.clock) ? pendingItem.weight * 0.35 : pendingItem.weight
      ;((habits.evidence[pendingItem.habit] = Ln(clamp((habits.evidence[pendingItem.habit] ?? 0) + v, 0, 4))),
        pendingItem.habit === 'escapeLeft'
          ? (habits.evidence.escapeRight = Ln(Math.max(0, (habits.evidence.escapeRight ?? 0) - 0.5)))
          : pendingItem.habit === 'escapeRight' &&
            (habits.evidence.escapeLeft = Ln(Math.max(0, (habits.evidence.escapeLeft ?? 0) - 0.5))))
    }
    habits.pending = pending
  }
  let d = qo(habits, tier, fighter.clock)
  ;((habits.dominant = d?.habit ?? null), (habits.escapeSide = d?.side ?? 0))
}
function Zi(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {string} */ habit, /** @type {number} */ a, /** @type {string} */ plan, /** @type {number} */ r) {
  let habits = enemy.mind.tactics?.habits
  if (!habits || Oo(enemy)) return null
  let weight = Ln(habits.evidence[habit] ?? 0)
  return (
    habits.readsAttempted++,
    (habits.activeRead = {
      habit,
      side: a ?? 0,
      plan,
      tier: battle2?.rules?.tier ?? 'easy',
      tick: enemy.ticks,
      weight,
      commitYaw: Ln(r ?? enemy.yaw),
    }),
    (habits.lastRead = {
      ...habits.activeRead,
      outcome: 'pending',
    }),
    habits.activeRead
  )
}
function B0(/** @type {DuelTypes.Morrow} */ enemy) {
  let habits = enemy.mind.tactics?.habits
  habits && (habits.activeRead = null)
}
function Uo(/** @type {RuntimeTypes.Battle | null} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {boolean} */ n, /** @type {string|null} */ a = null, /** @type {string|null} */ i = null) {
  let mind = enemy.mind,
    tactics = mind.tactics,
    habits = tactics?.habits
  if (!habits || !habits.activeRead) return
  let activeRead = habits.activeRead
  if (i && activeRead.habit !== i) {
    habits.activeRead = null
    return
  }
  habits.activeRead = null
  let l = battle2?.rules?.tier ?? activeRead.tier ?? 'easy'
  if (l === 'nightmare') return
  let u = Mi[l] ?? Mi.easy
  if (n) {
    ;(habits.readsLanded++,
      (habits.cooldownUntil = Math.max(habits.cooldownUntil, enemy.clock + u.cooldownSec * 0.75)),
      habits.lastRead && (habits.lastRead.outcome = 'caught'))
    return
  }
  ;(habits.readsBaited++, (habits.evidence[activeRead.habit] = 0))
  let f = habits.abandoned[activeRead.habit]
  ;((habits.abandoned[activeRead.habit] = {
    until: Ln(enemy.clock + u.abandonSec),
    fails: (f?.fails ?? 0) + 1,
  }),
    (habits.cooldownUntil = Math.max(habits.cooldownUntil, enemy.clock + u.cooldownSec)),
    habits.lastRead && (habits.lastRead.outcome = a ?? 'baited'))
  let d = qo(habits, l, enemy.clock)
  ;((habits.dominant = d?.habit ?? null),
    (habits.escapeSide = d?.side ?? 0),
    a !== 'parried' &&
      ((mind.openUntil = Math.max(mind.openUntil ?? 0, enemy.clock + 0.68)),
      (mind.wait = Math.max(mind.wait ?? 0, enemy.clock + 0.74))))
}
var Wr = {
    easy: {
      delay: 13,
      pursuit: 6.15,
      sprint: 6.45,
      huntSprint: 7.15,
      anticipation: 0.38,
      confirm: 24,
    },
    hard: {
      delay: 11,
      pursuit: 6.55,
      sprint: 6.9,
      huntSprint: 7.15,
      anticipation: 0.45,
      confirm: 16,
    },
    nightmare: {
      delay: 9,
      pursuit: 6.96,
      sprint: 7.2,
      huntSprint: 7.2,
      anticipation: 0.5,
      confirm: 10,
    },
  },
  xc = 8,
  At = (/** @type {number} */ t) => Math.round(t * 1e3) / 1e3 || 0
var Uw = 16
function kt(/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ angle, /** @type {number} */ a) {
  let i = sinAngle(angle),
    r = cosAngle(angle),
    o = t * i + e * r,
    s = t * t + e * e,
    c = Math.max(0, o * o + a * a - s)
  return Math.max(0, Math.sqrt(c) - o)
}
function gc(/** @type {DuelTypes.Pattern | null | undefined} */ t) {
  return t
    ? t.frames
      ? `copy:${t.weapon}:${t.id}${t.air ? ':air' : ''}`
      : t.id === 'trapFinish'
        ? 'trapFinish'
        : t.id === 'counter'
          ? 'counter'
          : t.clip === 'combo_attack_01_04'
            ? 'sweep'
            : t.clip === 'combo_attack_01_03' || t.lunge
              ? 'pursuit'
              : t.clip === 'combo_attack_01_02'
                ? 'quick'
                : t.clip === 'combo_attack_01_01'
                  ? 'opening'
                  : (t.id ?? null)
    : null
}
function W0(/** @type {number} */ t) {
  return {
    intent: 'watch',
    exchange: 0,
    side: ln(t, 0, 'stance', 2) ? 1 : -1,
    sample: null,
    vx: 0,
    vz: 0,
    drift: 0,
    orbit: 0,
    flight: 0,
    pressure: 0,
    escapes: [],
    lastEscape: -10,
    retreatReads: 0,
    lastRetreatRead: -10,
    recentNative: [],
    lastChosenId: null,
    guards: 0,
    rolls: 0,
    seen: -1,
    lastAttack: -10,
    lastMeleeAttack: -10,
    lastMeleeStart: -10,
    observed: 0,
    lastGuard: -10,
    lastRoll: -10,
    range: 2.4,
    heavy: !1,
    missed: !1,
    gaveGround: -10,
    whiffs: 0,
    reversals: 0,
    feinted: -3,
    chaseResets: 0,
    vxStep: 0,
    vzStep: 0,
    until: 0,
    chasing: !1,
    lastMove: null,
    bait: !1,
    habits: D0(),
  }
}

export {
  Eo,
  createDuelCues,
  pn,
  Gu,
  k0,
  b0,
  z0,
  Br,
  Go,
  A0,
  ca,
  qu,
  R0,
  vc,
  qo,
  $u,
  I0,
  Zi,
  B0,
  Uo,
  Wr,
  xc,
  At,
  Uw,
  kt,
  gc,
  W0,
}
