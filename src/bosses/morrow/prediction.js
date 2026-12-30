// 应对预判、反击、模仿与追击的动作选择。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
import { T as Ve } from '../../skills/techniques.js'
import { h as ln } from '../../combat/moves.js'
import {
  clampToRing,
  advanceLoopingClip,
  a as PI,
  sinAngle,
  cosAngle,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { to2, mirrorPaneCenter, Un, vt } from './mirror-panes.js'
import { Xn } from './motion-library.js'
import { pn, vc, $u, I0, Zi, Uo, Wr, xc, At, Uw, kt, gc } from './duel-timing.js'

function copyTacticalChoice(/** @type {DuelTypes.Choice} */ t) {
  return {
    ...t,
    streak: {
      ...t.streak,
    },
    context: {
      ...t.context,
    },
    alternatives: t.alternatives.slice(),
    candidates: t.candidates.map((candidate) => ({
      ...candidate,
    })),
  }
}
function recordTacticalChoice(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Choice} */ e) {
  let mind = enemy.mind
  return (
    (mind.choice = copyTacticalChoice(e)),
    mind.choices || (mind.choices = []),
    mind.choices.length >= Uw && mind.choices.shift(),
    mind.choices.push(copyTacticalChoice(e)),
    copyTacticalChoice(e)
  )
}
function G0(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Pattern | null} */ e, /** @type {string} */ n) {
  let tactics = enemy.mind.tactics
  if (!e) return
  let i = (tactics.recentNative ??= []),
    r = gc(e)
  if (n === 'predict' || e.frames || r === 'counter' || r === 'trapFinish') {
    ;((i.length = 0), (tactics.lastChosenId = e.frames ? 'copy' : r))
    return
  }
  ;(i.push(r), i.length > 2 && i.shift(), (tactics.lastChosenId = e.native ?? r))
}
var Ja = (/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Tactics} */ e, /** @type {string} */ n, /** @type {number} */ a) => ln(battle2.state.seed, e.exchange, n, a)
function rt(/** @type {DuelTypes.Tactics} */ t) {
  t.vxStep = t.vzStep = 0
}
function setDuelIntent(/** @type {DuelTypes.Morrow} */ enemy, intent = 'circle', n = !1, a = 0) {
  let tactics = enemy.mind.tactics
  ;(a > 0 ? ((tactics.vxStep = sinAngle(enemy.yaw) * a), (tactics.vzStep = cosAngle(enemy.yaw) * a)) : rt(tactics),
    (!n || (tactics.sample && enemy.ticks - tactics.sample.tick > 30)) &&
      (n || (tactics.vx = tactics.vz = tactics.orbit = tactics.flight = tactics.drift = 0), (tactics.sample = null)),
    (tactics.intent = intent),
    (tactics.chasing = n && intent === 'pursue'),
    (tactics.bait = !1),
    (tactics.until = enemy.mind.wait))
}
function Vu(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    tactics = mind.tactics,
    { delay } = Wr[battle2.rules.tier],
    yaw = yawTo(origin, target),
    action = target.action
  tactics.sample ||
    (tactics.sample = {
      x: target.x,
      z: target.z,
      tick: origin.ticks,
      yaw,
    })
  let sample = tactics.sample,
    l = origin.ticks - sample.tick
  if (l >= delay) {
    let d = l * battle2.tick,
      p = target.x - sample.x,
      h = target.z - sample.z,
      m = Math.min(1, (6.1 * d) / Math.max(0.01, lengthXZ(p, h))),
      to3 = (p * m) / d,
      to4 = (h * m) / d
    ;((tactics.vx = lerp(tactics.vx, to3, 0.72)), (tactics.vz = lerp(tactics.vz, to4, 0.72)))
    let g = to3 * sinAngle(sample.yaw) + to4 * cosAngle(sample.yaw),
      y = to3 * cosAngle(sample.yaw) - to4 * sinAngle(sample.yaw)
    ;((tactics.flight = lerp(tactics.flight, g, 0.62)),
      (tactics.drift = lerp(tactics.drift, y, 0.6)),
      (tactics.orbit = lerp(tactics.orbit, shortestAngleDelta(sample.yaw, yaw) / d, 0.56)),
      (tactics.pressure = Math.max(0, tactics.pressure - d * 0.47)),
      (tactics.guards = Math.max(0, tactics.guards - d * 0.15)),
      (tactics.rolls = Math.max(0, tactics.rolls - d * 0.16)),
      tactics.chaseResets &&
        !mind.cast &&
        ((battle2.rules.tier === 'hard' ? tactics.pressure < 0.45 : tactics.pressure === 0) ||
          origin.clock - tactics.lastMeleeAttack >= 3.4) &&
        (tactics.chaseResets = 0),
      Object.assign(sample, {
        x: target.x,
        z: target.z,
        yaw,
        tick: origin.ticks,
      }))
  }
  if (action && action.start !== tactics.seen && target.clock - action.start >= delay * battle2.tick) {
    let d = origin.clock - (target.clock - action.start)
    ;(action.id === 'guard'
      ? ((tactics.lastGuard = d), (tactics.guards = Math.min(3, tactics.guards + 1)))
      : (action.id === 'roll' || action.id === 'dash') && ((tactics.lastRoll = d), (tactics.rolls = Math.min(3, tactics.rolls + 1))),
      (tactics.seen = action.start))
  }
  let cast = mind.cast
  if (cast?.origin && cast.index - cast.delay === cast.hits[0].frame) {
    cast.contactTick = origin.ticks
    let { x: d, z: p, yaw: yaw2 } = cast.origin,
      m = (target.x - d) * cosAngle(yaw2) - (target.z - p) * sinAngle(yaw2),
      v = (target.x - d) * sinAngle(yaw2) + (target.z - p) * cosAngle(yaw2)
    ;(Math.abs(m) >= 0.85 && (cast.escape = Math.sign(m)),
      v >= 0.72 && Math.abs(m) < 0.85 ? (cast.retreatEscape = !0) : v < 0.35 && (cast.stoodGround = !0))
  }
  cast?.hits?.length && cast.index - cast.delay === /** @type {DuelTypes.Contact} */ (cast.hits.at(-1)).frame && (cast.lastContactTick = origin.ticks)
  let recording = mind.recording
  ;(sample.ready &&
    origin.ticks >= sample.ready &&
    ((sample.ready = 0),
    (tactics.pressure = Math.min(4, tactics.pressure + 1)),
    (tactics.lastAttack = origin.clock),
    !/** @type {DuelTypes.Observation} */ (sample).ranged && /** @type {DuelTypes.Observation} */ (sample).range <= 4.35 && ((tactics.lastMeleeAttack = origin.clock), (tactics.lastMeleeStart = /** @type {DuelTypes.Observation} */ (sample).meleeStart ?? -10)),
    (tactics.heavy = /** @type {DuelTypes.Observation} */ (sample).heavy),
    (tactics.missed = /** @type {DuelTypes.Observation} */ (sample).missed),
    (tactics.range = lerp(tactics.range, clamp(/** @type {DuelTypes.Observation} */ (sample).range, 1.4, 4.2), 0.45))),
    recording?.serial &&
      recording.serial > tactics.observed &&
      ((tactics.observed = recording.serial),
      (sample.ready = origin.ticks + delay),
      (sample.range = recording.range),
      (sample.ranged = recording.hits.some((hit) => !!hit.bolt || (hit.reach ?? 0) > 6)),
      (sample.missed = recording.outcome === 'miss'),
      (sample.heavy = recording.hits.some((hit) => hit.heavy) || recording.id !== 'attack'),
      (sample.meleeStart = Number.isFinite(recording.start) ? origin.clock - (target.clock - recording.start) : -10)),
    I0(battle2, origin, target))
}
function Ji(/** @type {DuelTypes.Duel} */ battle2, /** @type {IdleTypes.PlanarPoint} */ position) {
  return lengthXZ(position.x, position.z) > battle2.rules.ring - 2.1
}
function Vt(/** @type {{yaw:number}} */ t, /** @type {number} */ e, /** @type {number} */ n, a = 6.4) {
  t.yaw += clamp(shortestAngleDelta(t.yaw, e), -a * n, a * n)
}
function Gr(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ unit, /** @type {number} */ angle, /** @type {number} */ a, /** @type {number} */ i) {
  let tactics = unit.mind.tactics,
    o = sinAngle(angle),
    s = cosAngle(angle),
    c = o * a + s * i - tactics.vxStep,
    l = s * a - o * i - tactics.vzStep,
    fraction = clamp((battle2.tick * 24) / Math.max(0.01, lengthXZ(c, l)))
  ;((tactics.vxStep += c * fraction),
    (tactics.vzStep += l * fraction),
    (unit.x += tactics.vxStep * battle2.tick),
    (unit.z += tactics.vzStep * battle2.tick),
    clampToRing(unit, battle2.rules.ring),
    advanceLoopingClip(unit, lengthXZ(tactics.vxStep, tactics.vzStep) > 2.2 ? 'run_combat_fast_loop' : Ve.idle, battle2.tick))
}
function applyCrossingBias(/** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {ContractsTypes.Approach|null|undefined} */ n) {
  let tactics = origin.mind.tactics,
    distance = distanceXZ(origin, target),
    r = distance > 3.7
  if (
    ((tactics.openFloor = distance > 6.5),
    (origin.mind.wait = origin.clock + (r ? 1.55 : 0.8)),
    setDuelIntent(origin, r ? 'study' : 'circle'),
    (tactics.openingWait = origin.mind.wait),
    (tactics.until = origin.clock + (r ? 1.08 : 0.58)),
    !n)
  )
    return
  let { route, left = 0, right = 0, dodges = 0, counters = 0, attacks = 0 } = n,
    d = Math.sign(right - left),
    bias = Math.max(left, right) >= 2 ? d * 0.5 : 0,
    h = Math.max(0, dodges - 1),
    plan = counters > Math.max(attacks, h) ? 'feint' : attacks > h ? 'withdraw' : dodges || bias ? 'intercept' : 'study'
  tactics.crossing = {
    shoulder: d || (route === 'mirrors' ? 1 : route === 'towers' ? -1 : tactics.side),
    plan,
    bias,
    until: origin.clock + 4,
  }
}
function $w(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Cast} */ e) {
  let tactics = enemy.mind.tactics
  ;((e.landed || !e.escape || enemy.clock - tactics.lastEscape > xc) && (tactics.escapes.length = 0),
    e.retreatEscape
      ? ((tactics.retreatReads = Math.min(4, (tactics.retreatReads ?? 0) + (e.landed ? 1 : 2))),
        (tactics.lastRetreatRead = enemy.clock))
      : (e.stoodGround || enemy.clock - (tactics.lastRetreatRead ?? -10) > xc) && (tactics.retreatReads = 0),
    !(e.landed || !e.escape) &&
      ((tactics.lastEscape = enemy.clock), tactics.escapes.push(e.escape), tactics.escapes.length > 3 && tactics.escapes.shift()))
}
function Hw(/** @type {string} */ t, /** @type {number[]} */ e) {
  let n = /** @type {number} */ (e.at(-1))
  return t === 'easy'
    ? e.length === 3 && e.every((a) => a === n)
      ? n
      : 0
    : n === e.at(-2)
      ? n
      : t === 'nightmare' && e.length === 3 && e[0] === n
        ? -n
        : 0
}
function q0(/** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint | null} */ target = null, n = 2) {
  let mind = origin.mind,
    tactics = mind.tactics
  return mind.spar ||
    tactics.exchange < n ||
    tactics.observed < 2 ||
    tactics.pressure < 1.15 ||
    origin.clock - tactics.lastMeleeAttack >= 3.4 ||
    tactics.range > 3.65 ||
    (tactics.retreatReads ?? 0) >= 2
    ? !1
    : !target || distanceXZ(origin, target) <= 4.65
}
function U0(/** @type {DuelTypes.Morrow} */ enemy, /** @type {number} */ e, /** @type {number} */ n) {
  let tactics = enemy.mind.tactics
  return (
    tactics.observed >= 2 &&
    tactics.pressure >= e &&
    enemy.clock - tactics.lastMeleeAttack < n &&
    tactics.range <= 3.75 &&
    (tactics.retreatReads ?? 0) < 2
  )
}
function Qa(/** @type {DuelTypes.Morrow} */ t, /** @type {IdleTypes.PlanarPoint | null} */ e = null) {
  return q0(t, e, 2)
}
function $o(/** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint | null} */ e = null) {
  let mind = enemy.mind
  if (mind.spar || mind.practiceExecution || mind.bladePlan?.practice || !q0(enemy, e, 1)) return !1
  let a = enemy.clock - mind.tactics.lastRoll
  return a >= 0 && a <= 0.85
}
function ha(/** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint | null} */ e = null) {
  if (!Qa(enemy, e)) return !1
  let mind = enemy.mind,
    tactics = mind.tactics,
    evidence = tactics.habits?.evidence
  return (
    tactics.rolls >= 1.05 ||
    tactics.escapes.length >= 2 ||
    (mind.repeats >= 2 && enemy.clock - tactics.lastRoll <= 6.5) ||
    Math.max(evidence?.escapeLeft ?? 0, evidence?.escapeRight ?? 0) >= 1.35
  )
}
function $0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Cast} */ n, a = !1) {
  let mind = origin.mind,
    tactics = mind.tactics,
    o = !!n.landed,
    s = n.flank && !o
  if (((s || !o) && (mind.chain = null), $w(origin, n), $u(battle2, origin, n), n.flank && battle2.rules.tier !== 'nightmare')) {
    let C = Math.sign(n.bias || tactics.side || 1),
      S = C > 0 ? 'escapeLeft' : 'escapeRight',
      activeRead = tactics.habits?.activeRead
    ;((!activeRead || activeRead.plan !== 'flankCutoff' || activeRead.habit !== S) && Zi(battle2, origin, S, C, 'flankCutoff', origin.yaw),
      Uo(battle2, origin, o, o ? 'caught' : 'baited', S))
  } else
    n.move?.habitRead &&
      battle2.rules.tier !== 'nightmare' &&
      Uo(battle2, origin, o, o ? 'caught' : n.outcome === 'parried' ? 'parried' : 'baited', n.move.habitRead)
  ;((tactics.whiffs = o ? 0 : tactics.whiffs + 1), (tactics.reversals = 0))
  let target = battle2.unit('p1'),
    l = tactics.pressure > 1.35 || (tactics.heavy && origin.clock - tactics.lastAttack < 2),
    u = tactics.guards > 0.48 || tactics.rolls > 0.46,
    f = Qa(origin, target),
    d = ha(origin, target),
    p = mind.combo?.active,
    h = !!p && p.beats >= p.maxBeats,
    m = !o && !s && (n.outcome === 'evaded' || (!!n.escape && origin.clock - tactics.lastRoll <= 0.85)),
    v = origin.clock - tactics.lastRoll,
    x =
      battle2.rules.tier === 'hard' &&
      !mind.spar &&
      !mind.practiceExecution &&
      !mind.bladePlan?.practice &&
      tactics.exchange >= 1 &&
      U0(origin, 0.45, 3.4) &&
      v >= 0 &&
      v <= 0.85 &&
      (!target || distanceXZ(origin, target) <= 4.65),
    g =
      !h &&
      !n.move?.comboRole &&
      p?.phase !== 'followup' &&
      p?.phase !== 'finisher' &&
      (d || x) &&
      m &&
      (tactics.chaseResets ?? 0) < 1,
    y =
      !mind.final && !mind.chain && !mind.mindgame?.active && !mind.arena?.active && !mind.adapt?.active && !n.move?.windup,
    w =
      yc(battle2, mind) &&
      y &&
      !h &&
      a &&
      mind.phase === 2 &&
      n.outcome !== 'parried' &&
      (o || (n.outcome === 'evaded' && (tactics.chaseResets ?? 0) < 1)),
    M = (o && f) || g || w
  ;(Ja(battle2, tactics, 'shoulder', 3) !== 0 && (tactics.side *= -1),
    mind.chain
      ? (tactics.intent = 'press')
      : Ji(battle2, origin)
        ? (tactics.intent = 'escape')
        : s || (tactics.whiffs >= 2 && !u)
          ? (tactics.intent = 'watch')
          : M
            ? (tactics.intent = 'press')
            : l && !tactics.bait
              ? (tactics.intent = 'withdraw')
              : u || tactics.whiffs || Ja(battle2, tactics, 'probe', 4) < 2
                ? (tactics.intent = 'circle')
                : (tactics.intent = 'watch'),
    tactics.intent === 'withdraw' && (tactics.gaveGround = origin.clock),
    (tactics.chasing = w && tactics.intent === 'press'),
    (tactics.bait = !1))
  let k = o && y && ((!mind.combo?.active && !u && !l) || f),
    z = !k && y && g,
    P = tactics.chasing && !o
  ;(k && tactics.intent === 'watch' && (tactics.intent = 'press'),
    z || P
      ? (tactics.chaseResets = (tactics.chaseResets ?? 0) + 1)
      : (battle2.rules.tier === 'hard' ? o || tactics.pressure < 0.45 || origin.clock - tactics.lastMeleeAttack >= 3.4 : o || !d) &&
        (tactics.chaseResets = 0))
  let b =
      k || z || tactics.chasing
        ? (Wr[battle2.rules.tier].confirm + Ja(battle2, tactics, 'rest', 6)) * battle2.tick
        : (mind.phase === 2 ? 0.44 : 0.66) + Ja(battle2, tactics, 'rest', 20) / 60,
    T = o || z || tactics.chasing ? 0 : s ? 0.65 : 0.28
  ;((mind.wait = origin.clock + (mind.chain ? 0.25 : b + T)),
    (tactics.until = origin.clock + (tactics.intent === 'withdraw' ? 0.61 : tactics.intent === 'watch' ? 0.45 : 0.74)),
    s && tactics.intent === 'watch' && (tactics.until = mind.wait))
}
function H0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, a = 0, i = 1) {
  let tactics = origin.mind.tactics,
    o = Wr[battle2.rules.tier].anticipation * i,
    distance = distanceXZ(origin, target),
    unit = {
      x: target.x + tactics.vx * o,
      z: target.z + tactics.vz * o,
    }
  clampToRing(unit, battle2.rules.ring - 0.45)
  let l = a || (tactics.bait && origin.mind.repeats >= 2 ? origin.mind.side * 0.24 : 0)
  if (distance < 2.8 && Math.abs(tactics.orbit) > 0.62 && Math.abs(tactics.drift) > 1) {
    let u = i < 1 ? 0.58 : 0.94
    return yawTo(origin, target) + clamp(tactics.orbit * o + l, -u, u)
  }
  return yawTo(origin, unit) + l
}
function wc(/** @type {DuelTypes.Morrow} */ t, /** @type {DuelTypes.Tactics} */ e) {
  return e.intent === 'withdraw' && e.missed && e.lastAttack > e.gaveGround && t.clock - e.lastAttack < 0.57
}
function yc(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Mind} */ e) {
  return battle2.rules.tier === 'hard' && !e.spar && !e.focus && !e.practiceExecution && !e.bladePlan?.practice
}
function Ho(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {Pick<DuelTypes.Challenger,"ranged"> | null} */ n) {
  let mind = enemy.mind,
    tactics = mind.tactics,
    duelist = mind.duelist,
    o = duelist?.spentAt >= 0 ? enemy.ticks - duelist.spentAt : -1
  return (
    !!n?.ranged &&
    yc(t, mind) &&
    !tactics.exchange &&
    tactics.intent === 'pursue' &&
    tactics.observed >= 2 &&
    duelist?.previous === 'footwork' &&
    o >= 0 &&
    o <= 150 &&
    (mind.airPursuit?.rangedSpam?.length ?? 0) >= 2
  )
}
function V0(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {number} */ a) {
  let mind = enemy.mind,
    tactics = mind.tactics
  return (
    tactics.intent === 'pursue' &&
    mind.duelist.previous === 'footwork' &&
    (a <= 4.5 || (!tactics.escapes.length && !tactics.bait && a <= 12.5 && Ho(t, enemy, n)))
  )
}
function kc(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {number} */ a, i = 0, /** @type {DuelTypes.SensedThreat|null} */ r = null) {
  let mind = origin.mind,
    tactics = mind.tactics,
    yaw = yawTo(origin, target)
  ;(tactics.crossing && origin.clock >= tactics.crossing.until && (tactics.crossing = null),
    tactics.crossing?.plan === 'withdraw' &&
      tactics.intent === 'study' &&
      a < 3.9 &&
      origin.clock < tactics.until &&
      ((tactics.gaveGround = origin.clock),
      (tactics.intent = 'withdraw'),
      (tactics.until = origin.clock + 0.54),
      (mind.wait = Math.max(mind.wait, tactics.until))))
  let l = Math.abs(tactics.drift) > 1.9 || Math.abs(tactics.orbit) > 1.1,
    u = tactics.flight > 1.3 || l,
    f = u || a > 6.5
  ;(tactics.escapes.length &&
    origin.clock - tactics.lastEscape > xc &&
    ((tactics.escapes.length = 0), tactics.intent === 'cutoff' && (tactics.intent = 'circle')),
    tactics.retreatReads && origin.clock - tactics.lastRetreatRead > xc && (tactics.retreatReads = 0))
  let d = ha(origin, target)
  if (
    (tactics.intent === 'cutoff' && battle2.rules.tier !== 'nightmare' && d && (tactics.intent = 'press'),
    tactics.escapes.length >= 2 &&
      tactics.intent !== 'cutoff' &&
      !mind.chain &&
      !Ji(battle2, origin) &&
      !Ji(battle2, target) &&
      !(battle2.rules.tier !== 'nightmare' && d))
  ) {
    let side = Hw(battle2.rules.tier, tactics.escapes),
      R = side > 0 ? 'escapeLeft' : side < 0 ? 'escapeRight' : null
    side &&
      (battle2.rules.tier === 'nightmare' || !R || !vc(tactics.habits, R, origin.clock)) &&
      ((tactics.intent = 'cutoff'), (tactics.side = side), (tactics.until = origin.clock + 0.64))
  }
  if (tactics.intent !== 'cutoff' && Ji(battle2, origin)) {
    let A = origin.z * sinAngle(yaw) - origin.x * cosAngle(yaw)
    Math.abs(A) > 1.5 && (tactics.side = Math.sign(A))
  }
  let p = tactics.flight > 1.3 && a > 3.25 && (!tactics.whiffs || origin.clock >= mind.wait),
    h =
      mind.phase >= 1 &&
      !mind.spar &&
      !mind.practiceExecution &&
      !mind.bladePlan?.practice &&
      !tactics.whiffs &&
      !tactics.reversals &&
      origin.clock >= mind.wait &&
      a > 3.9 &&
      tactics.flight > 0.65
  ;(!mind.final &&
    !mind.chain &&
    !tactics.bait &&
    tactics.exchange &&
    !tactics.escapes.length &&
    !Ji(battle2, origin) &&
    (p || h) &&
    (tactics.intent === 'circle' || tactics.intent === 'withdraw' || tactics.intent === 'watch') &&
    ((tactics.intent = 'pursue'), (tactics.until = origin.clock)),
    tactics.intent !== 'pursue' &&
      !mind.chain &&
      !tactics.bait &&
      tactics.intent !== 'cutoff' &&
      tactics.intent !== 'withdraw' &&
      !Ji(battle2, origin) &&
      !d &&
      tactics.pressure > 1.35 &&
      origin.clock - tactics.lastAttack < 0.32 &&
      a < 3.1 &&
      origin.clock - tactics.gaveGround > 3.5 &&
      origin.clock >= mind.wait - 0.34 &&
      ((tactics.gaveGround = origin.clock),
      (tactics.intent = 'withdraw'),
      (tactics.until = origin.clock + 0.48),
      (mind.wait = Math.max(mind.wait, tactics.until))),
    battle2.rules.tier === 'hard' &&
      !mind.spar &&
      !mind.practiceExecution &&
      !mind.bladePlan?.practice &&
      !mind.final &&
      !mind.rehearsal &&
      !mind.mindgame?.active &&
      !mind.arena?.active &&
      !mind.adapt?.active &&
      !mind.combo?.active &&
      !mind.airPursuit?.active &&
      tactics.intent === 'withdraw' &&
      !wc(origin, tactics) &&
      origin.clock >= tactics.until &&
      !tactics.bait &&
      !mind.chain &&
      (Qa(origin, target) || (a <= 3.35 && tactics.flight < 1.2 && U0(origin, 0.7, 2.2))) &&
      (tactics.intent = 'press'))
  let m = tactics.crossing?.shoulder ?? tactics.side,
    v = a > 4.05 && (tactics.openFloor || (l && !tactics.crossing)) && origin.clock - mind.since >= 0.45
  tactics.intent === 'study' &&
    !tactics.exchange &&
    !r &&
    mind.wait === tactics.openingWait &&
    !mind.final &&
    (v || (tactics.flight > 1.3 && a > 3.7)) &&
    ((tactics.intent = 'pursue'),
    (tactics.until = origin.clock),
    (mind.wait = Math.min(mind.wait, origin.clock + Wr[battle2.rules.tier].confirm * battle2.tick)))
  let x = tactics.intent === 'study' && origin.clock < tactics.until && !u,
    g = tactics.intent === 'watch' && origin.clock < tactics.until && a < 3.3 && tactics.flight < 1.3,
    y = tactics.intent === 'withdraw' && origin.clock < tactics.until && a < 3.9 && !Ji(battle2, origin),
    w = tactics.intent === 'pursue',
    M = w || tactics.intent === 'press',
    k = 2.68
  ;(a < 2.65 && (tactics.chasing = !1), a > 3.25 && !x && !y && (tactics.chasing = !0))
  let z = tactics.chasing && (f || tactics.flight > 0.7 || a > 5 || w),
    P = z ? H0(battle2, origin, target) : yaw
  Vt(origin, P, battle2.tick)
  let b, T
  if (x) ((b = clamp((a - 2.8) * 1.6, 0, 1.65)), (T = m * 0.83))
  else if (y) ((b = clamp((a - Math.max(3.55, tactics.range + 0.85)) * 3.6, -3.6, 0)), (T = m * 0.6))
  else if (g) ((b = clamp((a - 2.35) * 1.8, -0.8, 0.8)), (T = m * 1.35))
  else if (tactics.chasing) {
    let A = Wr[battle2.rules.tier],
      R = mind.spar ? A.sprint : A.huntSprint,
      F = z ? (w || a > 6.5 ? R : A.pursuit) : pn[battle2.rules.tier].pace
    ;((b = clamp((a - 2.05) * 4.2 + Math.max(0, tactics.flight), 0, F)), (T = z ? 0 : m * 0.74))
  } else {
    let A = M ? 1.9 : tactics.bait ? 2.25 : 2.45,
      R = tactics.exchange && origin.clock >= mind.wait && a > k ? Math.max(0, tactics.flight) : 0
    b = clamp((a - A) * 3.4 + R, -2.8, 3.7)
    let F = tactics.intent === 'escape' ? 3.8 : tactics.intent === 'cutoff' ? 2.95 : 1.75
    T = m * (origin.clock < tactics.until ? F : 0.31)
  }
  if ((Gr(battle2, origin, P, b, T), origin.clock < mind.wait || Math.abs(shortestAngleDelta(origin.yaw, yaw)) > 1.06)) return !1
  let C = tactics.recentNative ?? [],
    S = C.length >= 2 && C[0] === 'pursuit' && C[1] === 'pursuit',
    _ = tactics.flight > 2.5 && !l ? 3.45 : 4.05,
    L = k
  if (!mind.spar && !tactics.escapes.length && !tactics.bait && tactics.intent !== 'cutoff')
    if (Ho(battle2, origin, target) && Math.abs(tactics.drift) > 2.75) ((_ = Math.min(_, 2.65)), (L = Math.min(L, 2.65)))
    else if (tactics.flight > 4.6 && !l && w) {
      let A = kt(target.x, target.z, yaw, battle2.rules.ring),
        R = Math.min(A, tactics.flight * 0.567)
      _ = clamp(5.65 + 0.4 - R, 2.75, 4.45)
    } else
      tactics.openFloor && tactics.flight > 1.3 && !l && w
        ? (_ = 3.72)
        : tactics.retreatReads > 0 && !l
          ? ((L = S ? 2.42 : 3.3), (_ = Math.min(_, L)))
          : mind.phase >= 1 &&
            !mind.practiceExecution &&
            !mind.bladePlan?.practice &&
            !tactics.whiffs &&
            !tactics.reversals &&
            Qa(origin, target) &&
            tactics.flight < 0.65 &&
            (L = Math.max(L, 2.95))
  return a <= i || a <= (f || (w && z) || tactics.bait || wc(origin, tactics) ? _ : L)
}
function Mc(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target) {
  let mind = origin.mind,
    tactics = mind.tactics
  if (mind.chain || tactics.bait || tactics.intent === 'cutoff' || tactics.exchange - tactics.feinted < 2 || distanceXZ(origin, target) > 3.35)
    return !1
  if (!tactics.exchange) return tactics.crossing?.plan === 'feint'
  if (
    !mind.spar &&
    tactics.observed >= 2 &&
    tactics.guards <= 0.36 &&
    tactics.reversals < 2 &&
    tactics.range <= 3.65 &&
    tactics.flight < 2.2 &&
    tactics.pressure >= 1 &&
    origin.clock - tactics.lastMeleeAttack < 4.5
  )
    return !1
  let r = tactics.guards > 0.36 || tactics.rolls > 0.38 || tactics.reversals >= 2,
    o = !!mind.mindgame?.respected && tactics.exchange >= 2 && Ja(t, tactics, 'respectFeint', 3) === 0
  return r || o || (tactics.exchange >= 2 && Ja(t, tactics, 'feint', 5) === 0)
}
function E0(/** @type {DuelTypes.Pattern | null | undefined} */ t) {
  let hit = t?.hits?.[0]
  return hit
    ? hit.reach > 6
      ? Math.min(8.5, hit.reach * 0.85)
      : Math.min(6, hit.reach + Math.min(2.6, /** @type {DuelTypes.Pattern} */ (t).forwardTravel ?? 0) * 0.85)
    : 0
}
function Vw(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Pattern} */ n, /** @type {DuelTypes.Pattern} */ a, /** @type {DuelTypes.Pattern} */ i, /** @type {DuelTypes.Pattern} */ r) {
  let mind = enemy.mind,
    tactics = mind.tactics,
    c = mind.memory.findLast((f) => vt(mind, f)),
    l = c && c.serial !== tactics.lastMove,
    u = Math.abs(tactics.drift) > 2 || Math.abs(tactics.orbit) > 1.35
  return tactics.intent === 'cutoff' ||
    (tactics.bait && (enemy.clock - tactics.lastRoll < 0.76 || (tactics.rolls > 0.45 && mind.repeats >= 2))) ||
    wc(enemy, tactics)
    ? i
    : (tactics.exchange || tactics.intent === 'pursue') && u
      ? a
      : tactics.flight > 1.4 || (tactics.chasing && tactics.whiffs)
        ? i
        : l && (!tactics.whiffs || /** @type {DuelTypes.Recording} */ (c).outcome === 'hit' || tactics.exchange < 2)
          ? /** @type {DuelTypes.Recording} */ (c)
          : tactics.crossing?.plan === 'intercept'
            ? i
            : tactics.pressure > 1.35 || tactics.bait
              ? r
              : c && tactics.whiffs < 2 && Ja(t, tactics, 'recall', 3)
                ? (mind.memory.findLast((f) => vt(mind, f) && f.outcome === 'hit' && f.serial !== tactics.lastMove) ?? c)
                : tactics.exchange
                  ? [r, a, n][Ja(t, tactics, 'cut', 3)]
                  : n
}
function Nu(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger | null} */ n, /** @type {DuelTypes.Selection} */ a) {
  let mind = origin.mind,
    tactics = mind.tactics,
    { opening: opening2, sweep, pursuit, quick, pursuitCut = null, shot = !1, reply = null } = a,
    target = n ?? battle2.unit('p1'),
    h = target ? distanceXZ(origin, target) : 2.4,
    m = target ? yawTo(origin, target) : origin.yaw,
    v = kt(origin.x, origin.z, m, battle2.rules.ring),
    x = mind.memory.findLast((fe) => vt(mind, fe)),
    g = x && mind.memory.findLast((fe) => vt(mind, fe) && fe.outcome === 'hit' && fe.serial !== tactics.lastMove),
    y = shot && reply && vt(mind, reply) ? reply : x,
    w = !!(x && x.serial !== tactics.lastMove),
    M = Math.abs(tactics.drift) > 1.85 || Math.abs(tactics.orbit) > 1.15,
    k = tactics.flight > 1.35,
    z = tactics.flight > 4.6,
    P = (tactics.retreatReads ?? 0) > 0,
    b = !!(tactics.chasing && tactics.whiffs),
    T = tactics.intent === 'cutoff',
    C = tactics.intent === 'pursue',
    S = C && mind.duelist.previous === 'footwork' && h <= 4.5,
    _ = tactics.recentNative ?? [],
    previousKey = _.at(-1) ?? null,
    runLength = previousKey ? (_.length >= 2 && _.at(-2) === previousKey ? 2 : 1) : 0,
    R = target ? Mc(battle2, origin, target) : !1,
    context = {
      gap: At(h),
      flight: At(tactics.flight),
      drift: At(tactics.drift),
      orbit: At(tactics.orbit),
      pressure: At(tactics.pressure),
      whiffs: tactics.whiffs,
      retreatReads: tactics.retreatReads ?? 0,
      escapes: tactics.escapes.length,
      charges: mind.duelist.charges,
      intent: tactics.intent,
      rimClear: At(v),
    }
  if (mind.spar) {
    let move = Vw(battle2, origin, opening2, sweep, pursuit, quick),
      attackKey = /** @type {string} */ (gc(move))
    return {
      move,
      decision: {
        tick: origin.ticks,
        exchange: tactics.exchange,
        source: 'selector',
        chosen: move.native ?? attackKey,
        attackKey,
        role: attackKey === 'sweep' ? 'sweep' : attackKey === 'pursuit' ? 'cutoff' : attackKey === 'quick' ? 'pressure' : 'opener',
        reason: 'sparControl',
        seeded: !1,
        streak: {
          previousKey,
          runLength,
          capped: !1,
        },
        context,
        eligibleCount: 1,
        eligibleNativeCount: move.frames ? 0 : 1,
        alternatives: [],
        candidates: [
          {
            id: move.native ?? attackKey,
            attackKey,
            role: 'spar',
            native: !move.frames,
            eligible: !0,
            rejectReason: null,
            score: 1,
          },
        ],
      },
    }
  }
  let /** @type {DuelTypes.Ranked[]} */ D = [],
    I = (/** @type {string} */ fe, /** @type {DuelTypes.Pattern | null} */ move2, /** @type {string} */ role, /** @type {boolean} */ native, /** @type {boolean} */ eligible, /** @type {string | null} */ me) => {
      D.push({
        id: fe,
        move: move2,
        attackKey: move2 ? gc(move2) : null,
        role,
        native,
        eligible,
        rejectReason: eligible ? null : me,
        score: null,
      })
    },
    G = shot ? (y?.hits?.[0]?.reach ?? 0) : E0(y) + 0.25
  ;(y
    ? T
      ? I('copy', y, 'mirror', !1, !1, 'cutoffLocked')
      : vt(mind, y)
        ? h > G
          ? I('copy', y, 'mirror', !1, !1, 'outOfRange')
          : I('copy', y, 'mirror', !1, !0, null)
        : I('copy', y, 'mirror', !1, !1, 'copyUnavailable')
    : I('copy', null, 'mirror', !1, !1, 'noCopy'),
    I('pursuit', pursuit, 'cutoff', !0, T || h <= (k || C ? 4.45 : 4.15), 'outOfRange'))
  let Z = k || P ? 2.45 : 3.15
  ;(pursuitCut
    ? T
      ? I('closeCut', pursuitCut, 'lunge', !0, !1, 'cutoffLocked')
      : tactics.escapes.length
        ? I('closeCut', pursuitCut, 'lunge', !0, !1, 'escapeReadActive')
        : tactics.bait
          ? I('closeCut', pursuitCut, 'lunge', !0, !1, 'baitLocked')
          : v < 2.65
            ? I('closeCut', pursuitCut, 'lunge', !0, !1, 'rimBlocked')
            : h < Z
              ? I('closeCut', pursuitCut, 'lunge', !0, !1, 'tooClose')
              : h > (z ? 5.55 : 4.55)
                ? I('closeCut', pursuitCut, 'lunge', !0, !1, 'outOfRange')
                : I('closeCut', pursuitCut, 'lunge', !0, !0, null)
    : I('closeCut', null, 'lunge', !0, !1, 'unavailable'),
    T
      ? I('sweep', sweep, 'sweep', !0, !1, 'cutoffLocked')
      : (tactics.flight > 2.5 && !M && h > 2.65) || (P && h > 2.58)
        ? I('sweep', sweep, 'sweep', !0, !1, 'tooSlowForRetreat')
        : h > 3.75
          ? I('sweep', sweep, 'sweep', !0, !1, 'outOfRange')
          : I('sweep', sweep, 'sweep', !0, !0, null),
    T
      ? I('quick', quick, 'pressure', !0, !1, 'cutoffLocked')
      : (tactics.flight > 1.4 && h > 2.15) || (P && h > 2.05)
        ? I('quick', quick, 'pressure', !0, !1, 'tooSlowForRetreat')
        : h > 3.05
          ? I('quick', quick, 'pressure', !0, !1, 'outOfRange')
          : I('quick', quick, 'pressure', !0, !0, null),
    T
      ? I('opening', opening2, 'opener', !0, !1, 'cutoffLocked')
      : M
        ? I('opening', opening2, 'opener', !0, !1, 'tooSlowForOrbit')
        : tactics.flight > 1.2 || P
          ? I('opening', opening2, 'opener', !0, !1, 'tooSlowForRetreat')
          : h > 3.15
            ? I('opening', opening2, 'opener', !0, !1, 'outOfRange')
            : I('opening', opening2, 'opener', !0, !0, null),
    I('feint', null, 'delay', !1, R, h > 3.35 ? 'outOfRange' : 'notTriggered'))
  let N = (/** @type {string} */ fe) => D.find((ue) => ue.id === fe),
    capped = !1
  if (!T && runLength >= 2 && previousKey && D.filter((ue) => ue.native && ue.eligible && ue.attackKey !== previousKey).length > 0)
    for (let ue of D)
      ue.native &&
        ue.eligible &&
        ue.attackKey === previousKey &&
        ((ue.eligible = !1), (ue.rejectReason = 'streakCap'), (capped = !0))
  let Y = D.filter((fe) => fe.eligible && fe.move),
    J = /** @type {(DuelTypes.Ranked & {score:number})[]} */ (Y.filter((fe) => fe.native))
  for (let fe of Y) {
    let ue = 2,
      Pe = previousKey && fe.attackKey === previousKey
    ;(fe.id === 'copy'
      ? (ue = shot ? 6 : w && (!tactics.whiffs || /** @type {DuelTypes.Recording} */ (x).outcome === 'hit' || tactics.exchange < 2) ? 4.8 : 2.1)
      : fe.id === 'pursuit'
        ? T
          ? (ue = 7)
          : M
            ? (ue = 3.45 + (h >= 2.2 ? 0.45 : 0) + (tactics.whiffs ? 0.35 : 0) - (Pe ? 1.4 : 0))
            : k || P || C || b
              ? (ue =
                  (k && !z && !tactics.openFloor && !P && !tactics.whiffs && h <= 4.15 ? 4.8 : b && !P ? 4.4 : 3.55) +
                  (h <= 3.15 ? 0.65 : -0.25) +
                  (P ? 0.45 : 0) +
                  (b ? 0.45 : 0) -
                  (Pe ? 1.2 : 0) -
                  (tactics.lastChosenId === 'pursuit' ? 0.55 : 0))
              : (ue =
                  2.05 +
                  (h > 2.65 ? 0.85 : 0) +
                  (tactics.crossing?.plan === 'intercept' ? 1.8 : 0) -
                  (Pe ? 1.1 : 0))
        : fe.id === 'closeCut'
          ? z
            ? (ue = 6.2 - (Pe ? 1.2 : 0) - (tactics.lastChosenId === 'pursuitCut' ? 0.6 : 0))
            : S && h > 2.85 && h <= 4.05 && Math.abs(tactics.drift) < 1.9 && tactics.flight < 1.3
              ? (ue = 5.4)
              : k || P || C || b
                ? (ue =
                    (k && !z && !tactics.openFloor && !P && !tactics.whiffs && h <= 4.15 ? 2.6 : 3.9) +
                    (h >= 2.65 ? 0.85 : -0.15) +
                    (P ? 0.6 : 0) -
                    (Pe ? 1.25 : 0) -
                    (tactics.lastChosenId === 'pursuitCut' ? 0.6 : 0))
                : M
                  ? (ue =
                      3.25 +
                      (h >= 2.4 ? 0.7 : -0.35) -
                      (Pe ? 1.45 : 0) -
                      (tactics.lastChosenId === 'pursuitCut' ? 0.65 : 0))
                  : (ue = 2.1 + (h >= 2.75 ? 0.95 : -0.6) - (Pe ? 1.1 : 0))
          : fe.id === 'sweep'
            ? M
              ? (ue = tactics.exchange ? 2.75 + (Math.abs(tactics.orbit) > 1.8 ? 0.35 : 0) - (Pe ? 2.45 : 0) : 5.2)
              : k || P || C
                ? (ue = 2.95 + (P && h <= 2.4 ? 0.85 : -0.2) - (Pe ? 2.2 : 0))
                : (ue = 2.25 - (Pe ? 1.8 : 0))
            : fe.id === 'quick'
              ? M
                ? (ue = 3.2 + (h <= 2.75 ? 0.55 : -0.65) + (tactics.pressure > 0.8 ? 0.45 : 0) - (Pe ? 1.5 : 0))
                : tactics.pressure > 1.35 || tactics.bait
                  ? (ue = 4.3 - (Pe ? 1.2 : 0))
                  : k || P || C
                    ? (ue = 2.45 + (h <= 2 ? 0.7 : -0.5) - (Pe ? 1.35 : 0))
                    : (ue = 2.4 - (Pe ? 1.1 : 0))
              : fe.id === 'opening' && (ue = tactics.exchange ? 2.35 - (Pe ? 1.15 : 0) : 4.9),
      (fe.score = At(ue)))
  }
  let E = null,
    reason = 'seededMix',
    seeded = !1,
    q = N('copy'),
    Q = N('pursuit'),
    he = N('closeCut'),
    ne = N('sweep'),
    X = N('quick'),
    re = N('opening')
  if (shot && q?.eligible) ((E = q), (reason = 'rangedCopy'))
  else if (T && Q?.eligible) ((E = Q), (reason = 'flankCutoff'))
  else if (tactics.bait && (origin.clock - tactics.lastRoll < 0.76 || (tactics.rolls > 0.45 && mind.repeats >= 2)) && Q?.eligible)
    ((E = Q), (reason = 'baitCatch'))
  else if (wc(origin, tactics) && (Q?.eligible || he?.eligible)) ((E = Q?.eligible ? Q : he), (reason = 'punishOverextend'))
  else if (S && !tactics.bait && h > 2.85 && h <= 4.05 && Math.abs(tactics.drift) < 1.9 && tactics.flight < 1.3 && he?.eligible)
    ((E = he), (reason = 'closingCarryLunge'))
  else if (Ho(battle2, origin, n) && !tactics.escapes.length && !tactics.bait && Math.abs(tactics.drift) > 2.75 && ne?.eligible)
    ((E = ne), (reason = 'rangedDashSweep'))
  else if (q?.eligible && w && (!tactics.whiffs || /** @type {DuelTypes.Recording} */ (x).outcome === 'hit' || tactics.exchange < 2))
    ((E = q), (reason = 'freshCopy'))
  else if (M) {
    if (!tactics.exchange && ne?.eligible) ((E = ne), (reason = 'orbitOpenSweep'))
    else {
      let fe = J.slice().sort((Re, $e) => $e.score - Re.score),
        ue = fe[0],
        Pe = ue ? fe.filter((Re) => ue.score - Re.score <= 0.85) : []
      Pe.length > 1
        ? ((E = Pe[Ja(battle2, tactics, 'orbitMix', Pe.length)]),
          (seeded = !0),
          (reason = capped
            ? 'streakBreakOrbit'
            : E.id === 'sweep'
              ? 'orbitSweepMix'
              : E.id === 'quick'
                ? 'orbitPressure'
                : 'orbitCutoff'))
        : ue && ((E = ue), (reason = J.length === 1 ? 'onlySafeMove' : capped ? 'streakBreakOrbit' : 'orbitCutoff'))
    }
  } else if (
    battle2.rules.tier === 'hard' &&
    !tactics.exchange &&
    C &&
    !tactics.bait &&
    !tactics.crossing &&
    !tactics.escapes.length &&
    tactics.flight < -1.8 &&
    h <= 2.9 &&
    X?.eligible
  )
    ((E = X), (reason = 'rushIntercept'))
  else if (k || P || C || b) {
    let fe = J.slice().sort((Re, $e) => $e.score - Re.score),
      ue = fe[0],
      Pe = ue ? fe.filter((Re) => ue.score - Re.score <= 0.7) : []
    Pe.length > 1
      ? ((E = Pe[Ja(battle2, tactics, 'pursueMix', Pe.length)]),
        (seeded = !0),
        (reason = capped ? 'streakBreakPursuit' : P ? 'retreatPunish' : 'pursuitMix'))
      : ue &&
        ((E = ue),
        (reason = J.length === 1 ? 'onlySafeMove' : z ? 'pursuitLunge' : P ? 'retreatPunish' : 'pursuitIntercept'))
  } else if (tactics.crossing?.plan === 'intercept' && Q?.eligible) ((E = Q), (reason = 'crossingIntercept'))
  else if ((tactics.pressure > 1.35 || tactics.bait) && X?.eligible) ((E = X), (reason = 'pressureQuick'))
  else if (q?.eligible && tactics.whiffs < 2 && Ja(battle2, tactics, 'recall', 3)) {
    let move2 = g && h <= E0(g) + 0.25 ? g : q.move,
      attackKey2 = gc(move2)
    ;((q.attackKey = attackKey2),
      (E = {
        ...q,
        move: move2,
        attackKey: attackKey2,
      }),
      (reason = 'copyRecall'),
      (seeded = !0))
  } else if (!tactics.exchange && re?.eligible) ((E = re), (reason = 'neutralOpener'))
  else {
    let ue = [X, ne, re][Ja(battle2, tactics, 'cut', 3)]
    if (ue?.eligible && !(ue.id === 'sweep' && previousKey === 'sweep' && J.length > 1))
      ((E = ue), (seeded = !0), (reason = capped ? 'streakBreakNeutral' : 'seededNeutral'))
    else {
      let Pe = J.slice().sort((me, Me) => Me.score - me.score),
        Re = Pe[0],
        $e = Re ? Pe.filter((me) => Re.score - me.score <= 0.65) : []
      $e.length > 1
        ? ((E = $e[Ja(battle2, tactics, 'neutralMix', $e.length)]),
          (seeded = !0),
          (reason = capped ? 'streakBreakNeutral' : 'seededNeutral'))
        : Re && ((E = Re), (reason = J.length === 1 ? 'onlySafeMove' : capped ? 'streakBreakNeutral' : 'neutralBest'))
    }
  }
  E ||
    ((E = Y[0] ?? {
      id: 'pursuit',
      move: pursuit,
      attackKey: 'pursuit',
      role: 'cutoff',
      native: !0,
    }),
    (reason = 'fallbackSafe'))
  let we = D.filter((fe) => fe.eligible && fe.id !== 'feint'),
    alternatives = we.filter((fe) => fe.id !== E.id).map((fe) => fe.id),
    decision = {
      tick: origin.ticks,
      exchange: tactics.exchange,
      source: 'selector',
      chosen: E.id,
      attackKey: E.attackKey,
      role: E.role,
      reason,
      seeded,
      streak: {
        previousKey,
        runLength,
        capped,
      },
      context,
      eligibleCount: we.length,
      eligibleNativeCount: J.length,
      alternatives,
      candidates: D.map(
        ({ id: fe, attackKey: attackKey3, role, native, eligible, rejectReason, score }) => ({
          id: fe,
          attackKey: attackKey3,
          role,
          native,
          eligible,
          rejectReason,
          score,
        }),
      ),
    }
  return {
    move: E.move,
    decision,
  }
}
function bc(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Armed} */ opening2, /** @type {DuelTypes.Armed} */ sweep, /** @type {DuelTypes.Armed} */ pursuit, /** @type {DuelTypes.Armed} */ quick, /** @type {(Pick<DuelTypes.Selection,"pursuitCut"|"reply"|"shot"> & {player?:DuelTypes.Challenger})|null} */ o = null) {
  return Nu(t, e, o?.player ?? t.unit('p1'), {
    opening: opening2,
    sweep,
    pursuit,
    quick,
    pursuitCut: o?.pursuitCut ?? null,
    shot: !!o?.shot,
    reply: o?.reply ?? null,
  }).move
}
function N0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Cast & {plant:number;range:number}} */ a, /** @type {number} */ i) {
  let tactics = origin.mind.tactics,
    o = a.plant - i,
    distance = distanceXZ(origin, target),
    c = a.orbitScale ?? 1,
    l =
      a.leadAim != null
        ? a.leadAim
        : a.flank
          ? yawTo(origin, target) + /** @type {number} */ (a.bias)
          : a.move?.habitBias
            ? yawTo(origin, target) + a.move.habitBias
            : a.intercept
              ? H0(battle2, origin, target, a.bias, c)
              : yawTo(origin, target)
  if ((Vt(origin, l, battle2.tick, a.pivot ? 12.8 : 6.4), o <= 0)) {
    ;(a.flank ||
      (a.origin = {
        x: target.x,
        z: target.z,
        yaw: yawTo(origin, target),
      }),
      rt(tactics))
    return
  }
  if (a.move.airborne || a.move.air) return
  let u = a.intercept && (tactics.flight > 1.3 || !!a.move.fullLunge),
    f = Wr[battle2.rules.tier],
    d = origin.mind.spar ? f.sprint : f.huntSprint,
    p = u ? d : a.intercept ? f.pursuit : 3.9,
    fraction = clamp((distance - a.range) * 5 + (a.intercept ? Math.max(0, tactics.flight) * (u ? 1.5 : 1) : 0), 0, p),
    m = a.move.fullLunge ? Math.min(1, o / 5) : Math.min(1, o / 7)
  Gr(battle2, origin, l, fraction * m, 0)
}
var Xu = 7.5,
  K0 = 5.4,
  Or = {
    easy: {
      lead: 30,
      perfect: 12,
      cooldown: 20,
      power: 72,
      delay: 13,
      commit: 21,
      reach: 1.16,
      pursuit: 7,
      predict: 8,
    },
    hard: {
      lead: 20,
      perfect: 10,
      cooldown: 16,
      power: 91,
      delay: 11,
      commit: 16,
      reach: 1.28,
      pursuit: 9,
      predict: 15,
    },
    nightmare: {
      lead: 20,
      perfect: 10,
      cooldown: 13,
      power: 110,
      delay: 9,
      commit: 13,
      reach: 1.32,
      pursuit: 10,
      predict: 13,
      feint: 47,
    },
  },
  hn = (/** @type {IdleTypes.PlanarPoint} */ { x: t, z: e }) => ({
    x: t,
    z: e,
  }),
  Y0 = (/** @type {number} */ pane) => {
    let { yaw } = /** @type {import('../../combat/runtime.ts').Heading} */ (mirrorPaneCenter(pane))
    return {
      pane,
      yaw,
      x: -to2 * sinAngle(yaw),
      z: -to2 * cosAngle(yaw),
    }
  },
  Rn = /** @param {Partial<DuelTypes.DuelEvent>} [i] */ (/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ e, /** @type {string} */ cue, /** @type {IdleTypes.PlanarPoint} */ position, i) =>
    battle2.emit('morrow', e, position.x, 0, position.z, {
      cue,
      ...i,
    })
function Pa(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ angle, /** @type {number} */ n, a = 0) {
  return {
    x: position.x + sinAngle(angle) * n + cosAngle(angle) * a,
    z: position.z + cosAngle(angle) * n - sinAngle(angle) * a,
  }
}
function Ba(/** @type {IdleTypes.PlanarPoint} */ unit, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ fraction, /** @type {number} */ outerRadius2) {
  ;((unit.x = lerp(position.x, position2.x, fraction)), (unit.z = lerp(position.z, position2.z, fraction)), clampToRing(unit, outerRadius2))
}
function bi(/** @type {DuelTypes.Finish} */ t, /** @type {string} */ stage, /** @type {number} */ frames) {
  ;((t.stage = stage), (t.frame = t.progress = 0), (t.frames = frames))
}
function ya(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    tactics = mind.tactics,
    distance = distanceXZ(origin, target)
  if (
    mind.focus ||
    mind.phase >= 2 ||
    mind.broken >= 7 ||
    distance > 6.2 ||
    origin.clock < mind.executionAt ||
    (!mind.practiceExecution &&
      (!tactics.exchange ||
        tactics.observed < 2 ||
        origin.clock - tactics.lastAttack > 2.15 ||
        !(tactics.pressure >= 0.95 || tactics.heavy || tactics.missed)))
  )
    return
  let o = Un(mind.panes, origin, target, () => !0),
    s = Un(mind.panes, target, origin, (w, /** @type {number} */ M) => M !== o && w.move && cosAngle(yawTo(target, mirrorPaneCenter(M)) - yawTo(target, origin)) > 0.62),
    c = s >= 0 ? s : Un(mind.panes, target, origin, (w, /** @type {number} */ M) => M !== o)
  if (o < 0 || c < 0) return
  let yaw = yawTo(origin, target),
    take = distance > 4.05 && battle2.rules.tier !== 'easy' ? 'tackle' : 'shove',
    { spacing, contact } = Xn(take + '_a'),
    mark = {
      ...hn(target),
      y: 0,
    },
    origin2 = Pa(mark, yaw, -spacing),
    m = Or[battle2.rules.tier],
    v = Math.max(m.lead, Math.ceil(distanceXZ(origin, origin2) / (Xu * battle2.tick))),
    x = Math.round(contact / battle2.tick),
    rush = take === 'shove' ? m.commit : x,
    y = {
      radius: origin.radius,
      entry: Y0(o),
      exit: Y0(c),
      take,
      yaw,
      mark,
      origin: origin2,
      reach: m.reach,
      locked: !1,
      feint: !1,
      ghost: null,
      samples: [hn(target)],
      spacing,
      prepare: v,
      contact,
      lead: v + x - rush,
      rush,
      reversed: !1,
      perfect: !1,
      steer: 0,
    }
  return (bi(/** @type {DuelTypes.Finish} */ (y), 'windup', y.lead), /** @type {DuelTypes.Finish} */ (y))
}
function Z0(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Finish} */ execution) {
  let mind = enemy.mind
  mind.execution = execution
  let i = execution.take === 'tackle' ? 0.66 : execution.spacing
  ;((enemy.radius = Math.max(0, i - battle2.unit('p1').radius)),
    (mind.practiceExecution = !1),
    (mind.executionAt = enemy.clock + Or[battle2.rules.tier].cooldown),
    (mind.warning = {
      ...hn(execution.mark),
      yaw: execution.yaw,
      halfAngle: PI,
      reach: execution.reach,
      locked: !1,
      perfect: !1,
      kind: 'execution',
      progress: 0,
    }),
    rt(mind.tactics),
    mind.tactics.exchange++,
    (enemy.yaw = execution.yaw),
    Rn(battle2, enemy, 'execution', execution.mark))
}
function Nw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ n, /** @type {DuelTypes.Finish} */ a, /** @type {number} */ i) {
  let r = /** @type {(typeof Or)[keyof typeof Or] & {feint?:number}} */ (Or[battle2.rules.tier]),
    samples = /** @type {IdleTypes.PlanarPoint[]} */ (a.samples)
  if (
    (samples.push(hn(n)),
    samples.length > r.delay + 7 && samples.shift(),
    i === r.feint &&
      ((a.ghost = {
        ...a.mark,
      }),
      (a.feint = !0),
      Rn(battle2, origin, 'feint', a.ghost)),
    a.feint && i > /** @type {number} */ (r.feint) - 9)
  )
    return
  a.feint = !1
  let s = samples.length - 1 - r.delay
  if (s <= 0) return
  let sample = samples[s],
    sample2 = samples[0],
    u = Math.min((r.delay + r.predict) / s, 1.95 / Math.max(0.001, distanceXZ(sample, sample2))),
    target = {
      x: sample.x + (sample.x - sample2.x) * u,
      z: sample.z + (sample.z - sample2.z) * u,
    },
    d = Math.min(0.5, (r.pursuit * battle2.tick) / Math.max(0.001, distanceXZ(a.mark, target)))
  Ba(a.mark, a.mark, target, d, battle2.rules.ring)
  let p = 5.4 * battle2.tick
  if (
    ((a.yaw += clamp(shortestAngleDelta(a.yaw, yawTo(origin, a.mark)), -p, p)),
    (a.origin = Pa(a.mark, a.yaw, -a.spacing)),
    a.take === 'shove')
  ) {
    let h = (Xu * (i - r.commit) + K0 * r.commit) * battle2.tick,
      distance = distanceXZ(origin, a.origin)
    distance > h &&
      (Ba(a.origin, origin, a.origin, h / distance, battle2.rules.ring),
      Object.assign(a.mark, Pa(a.origin, a.yaw, a.spacing)),
      clampToRing(a.mark, battle2.rules.ring))
  }
  ;(i === r.commit && ((a.locked = !0), (a.samples = null), Rn(battle2, origin, 'commit', a.mark)),
    Object.assign(/** @type {NonNullable<DuelTypes.Mind["warning"]>} */ (origin.mind.warning), {
      x: a.mark.x,
      z: a.mark.z,
      yaw: a.yaw,
      locked: a.locked,
    }))
}

export {
  recordTacticalChoice,
  G0,
  rt,
  setDuelIntent,
  Vu,
  Vt,
  Gr,
  applyCrossingBias,
  Qa,
  $o,
  ha,
  $0,
  yc,
  Ho,
  V0,
  kc,
  Mc,
  Nu,
  bc,
  N0,
  Xu,
  K0,
  Or,
  hn,
  Rn,
  Pa,
  Ba,
  bi,
  ya,
  Z0,
  Nw,
}
