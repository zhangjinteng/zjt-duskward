// 蓄势、镜面破碎与易伤判定。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
import { T as Ve } from '../../skills/techniques.js'
import {
  moveWithinArena,
  turnTowards,
  clampToRing,
  setStun,
  setAnimationClip,
  advanceLoopingClip,
  damageAndFlash,
  a as PI,
  sinAngle,
  ca as executeParry,
  cosAngle,
  da as hurtFighter,
  atan2Angle,
  fa as inParryWindow,
  ha as resolveIncomingHit,
  clamp,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { _a, vt, di, pi, Cs, outerRadius, zl, Sl, _s, pr, Rp, Wp } from './mirror-panes.js'
import { La, eu, tu, za, Ha } from './arrival-effects.js'
import { pn, Br, At, kt } from './duel-timing.js'
import { recordTacticalChoice, G0, rt, setDuelIntent, Vt, applyCrossingBias, kc, bc } from './prediction.js'
import { dt } from './signature.js'
import { xt } from './air-combo.js'
import { mn, Jo, Wa } from './followups.js'
import { C2, bf, la } from './feints.js'
import { Ga, Pi, mk, vk } from './pursuit.js'

function Lf(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint} */ n) {
  let mind = enemy.mind,
    bladePlan = mind.bladePlan
  if (!bladePlan || mind.phase >= 2 || mind.tactics.crossing || enemy.clock < bladePlan.next) return
  let r = battle2.rules.tier === 'nightmare',
    o = di(mind),
    s = battle2.rules.tier === 'easy'
  if (s && (!o || o.serial <= (bladePlan.lastStolen ?? 0))) return
  let c = !s && (bladePlan.practice || (bladePlan.crossed && bladePlan.stolen)),
    l = o && (s || c || !bladePlan.stolen),
    lanes = !l || c ? zl(mind, n, o?.pane) : []
  if (!l && !lanes.length) {
    bladePlan.next = enemy.clock + 1
    return
  }
  let lock2 = l ? (lanes.length ? 1.25 : 1.5) : 1,
    theft = l ? mk(enemy, n, /** @type {DuelTypes.Recording} */ (o), lock2, lanes.length ? (r ? 3.6 : 3.85) : 2.1, battle2.tick) : null,
    echo = r && theft && lanes.length ? vk(mind, theft) : null
  if (echo && lanes.some((lane) => lane.pane === /** @type {DuelTypes.EchoBlade} */ (echo).pane)) {
    let m = zl(mind, n, /** @type {DuelTypes.Theft} */ (theft).pane, echo.pane)
    m.length ? lanes.splice(0, 2, ...m) : (echo = null)
  }
  for (let [m, v] of lanes.entries())
    ((v.lock = 1), (v.at = (r ? [2.15, 2.6] : [2.25, 2.85])[m]), (v.broken = !1))
  let /** @type {number} */ h = theft ? (theft.delay + /** @type {DuelTypes.Recording} */ (o).frames.length) * battle2.tick : /** @type {DuelTypes.TimedLane} */ (lanes[1]).at + 0.42
  if (!(mind.splits < mind.phase && enemy.clock + h + 0.5 >= mind.deadline))
    return {
      frame: 0,
      time: 0,
      lock: lock2,
      lanes: /** @type {DuelTypes.TimedLane[]} */ (lanes),
      theft: /** @type {DuelTypes.Theft|null} */ (theft),
      echo: /** @type {DuelTypes.EchoBlade|null} */ (echo),
      end: h,
      landed: !1,
    }
}
function ug(/** @type {IdleTypes.PlanarPoint} */ target, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {DuelTypes.Blades} */ n) {
  n.time <= 1 && Sl(n.lanes, origin)
  let { theft, echo } = n
  !theft ||
    theft.broken ||
    ((theft.x = origin.x),
    (theft.z = origin.z),
    echo &&
      n.time <= n.lock &&
      ((echo.yaw = yawTo(origin, target)),
      (echo.x = origin.x - echo.side * 2.7 * cosAngle(echo.yaw)),
      (echo.z = origin.z + echo.side * 2.7 * sinAngle(echo.yaw)),
      clampToRing(echo, outerRadius - 0.25)))
}
function Rf(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Blades} */ blades) {
  let mind = origin.mind
  if (
    ((mind.blades = blades),
    (mind.routePane = -1),
    Vt(origin, yawTo(origin, target), battle2.tick),
    ug(origin, target, blades),
    blades.lanes.length && Pi(battle2, origin, 'drawGlass', blades.lanes[0]),
    blades.theft)
  ) {
    let { site, move } = blades.theft
    ;(Pi(battle2, origin, 'usurp', blades.theft),
      battle2.emit('charge', origin, site.x, 1, site.z, {
        stolen: !0,
        weapon: move.weapon,
        fusion: move.paired,
        hybrid: move.hybrid,
        count: move.count,
        marks: move.marks,
        technique: move.technique,
      }))
  }
  blades.theft ? setAnimationClip(origin, 'parry_l', 0) : dg(origin, blades)
}
var [Cf, , _f] = Ha
function fg(/** @type {DuelTypes.Morrow} */ actor, /** @type {number} */ time) {
  if (time < _f.end) return setAnimationClip(actor, _f.clip, time)
  setAnimationClip(actor, Ve.idle, time - _f.end, !0)
}
function dg(/** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Blades} */ e) {
  let {
    time,
    lanes: [a, i],
  } = e
  if (i && (!i.broken || actor.clip === 'combo_attack_01_04') && time >= i.at - 0.268)
    return setAnimationClip(actor, 'combo_attack_01_04', time - i.at + 0.268)
  if (a && (!a.broken || actor.clip === 'combo_attack_01_03') && time >= a.at - 0.19)
    return setAnimationClip(actor, 'combo_attack_01_03', time - a.at + 0.19)
  let r = time - 1
  if (r < -Cf.end) return setAnimationClip(actor, Ve.idle, time, !0)
  if (r < 0) return setAnimationClip(actor, Cf.clip, Cf.end + r)
  fg(actor, r)
}
function Ff(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {{pane:number;broken?:boolean}} */ n) {
  pi(enemy.mind, n.pane) < 0 || ((n.broken = !0), Pi(t, enemy, 'shatter', n))
}
function pg(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ origin, /** @type {number} */ a) {
  let blades = /** @type {DuelTypes.Blades} */ (enemy.mind.blades),
    r = (/** @type {IdleTypes.PlanarPoint} */ target) => distanceXZ(origin, target) <= Math.min(3.6, (a ?? 3) + 0.75) && cosAngle(yawTo(origin, target) - origin.yaw) > 0.33,
    o = blades.lanes.find((lane) => !lane.broken && blades.time < lane.at && r(lane))
  o && Ff(t, enemy, o)
}
function gk(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ e, /** @type {DuelTypes.Blades} */ n) {
  let a = n.lanes.filter((lane) => !lane.broken)
  if ((n.echo && !pr(e, enemy, a, [n.echo]) && (n.echo = null), !pr(e, enemy, a))) for (let o of a) o.broken = !0
  let bladePlan = /** @type {NonNullable<DuelTypes.Mind["bladePlan"]>} */ (enemy.mind.bladePlan),
    r = n.lanes.some((lane) => !lane.broken)
  ;(r && (bladePlan.crossed = !0),
    n.theft && ((bladePlan.stolen = !0), (bladePlan.lastStolen = n.theft.move.serial)),
    n.theft && r && (bladePlan.combined = !0))
}
function lg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ fighter, /** @type {DuelTypes.Blades} */ a, /** @type {DuelTypes.Lane | DuelTypes.EchoBlade} */ i, /** @type {number} */ r, /** @type {boolean} */ parry) {
  let incomingHit = resolveIncomingHit(battle2, fighter, {
    power: Math.round(r * pn[battle2.rules.tier].power),
    parry,
    clearance: parry ? 1.48 : null,
  })
  incomingHit === 'hurt'
    ? ((a.landed = !0), parry && fighter.action?.id === 'hurt' && turnTowards(fighter, i))
    : incomingHit === 'parried'
      ? (enemy.mind.tactics.reversals++, Ff(battle2, enemy, i))
      : (incomingHit === 'evaded' || incomingHit === 'cleared') && Pi(battle2, enemy, 'evade', i)
}
function xk(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ n, /** @type {DuelTypes.Blades} */ a) {
  let theft = /** @type {DuelTypes.Theft} */ (a.theft),
    { move } = theft
  theft.index = a.frame
  let o = theft.index - theft.delay
  if (o < 0) {
    let frame2 = move.frames[a.frame - 1]
    if (a.frame <= move.hits[0].frame && frame2?.events)
      for (let event of frame2.events)
        event.kind === 'skillAudio' &&
          battle2.emit(event.kind, actor, theft.site.x, 1, theft.site.z, {
            ...event,
            stolen: !0,
          })
    ;(a.frame === Math.round(theft.delay * 0.28) && Pi(battle2, actor, 'shed', theft),
      a.time < 0.29 ? setAnimationClip(actor, 'parry_l', a.time) : fg(actor, a.time - 0.29))
    return
  }
  let frame3 = move.frames[o]
  if (!frame3) return
  if (
    ((actor.weapon = frame3.weapon),
    (actor.secondary = frame3.weapon === move.weapon ? move.secondary : move.weapon),
    (actor.y = frame3.y),
    (actor.trail = frame3.trail),
    setAnimationClip(actor, frame3.clip, frame3.time, frame3.loop, frame3.pitch),
    frame3.events)
  )
    for (let event2 of frame3.events) {
      let position = event2.kind === 'split' || event2.kind === 'dive' ? theft : actor,
        /** @type {Partial<DuelTypes.DuelEvent>} */ h = {
          ...event2,
          stolen: !0,
        }
      ;(event2.kind === 'split' && (h.angle = Math.atan2(actor.z - theft.z, actor.x - theft.x)),
        battle2.emit(event2.kind, actor, position.x, actor.y + 1, position.z, h))
    }
  if (move.hits[theft.next]?.frame !== o) return
  if (!theft.next && inParryWindow(battle2, n))
    return (
      executeParry(battle2, n),
      actor.mind.tactics.reversals++,
      Ff(battle2, actor, theft),
      (actor.y = 0),
      {
        landed: !1,
        opening: 1.65,
      }
    )
  for (; move.hits[theft.next]?.frame === o;) {
    let hit = /** @type {DuelTypes.Contact & {kind:string}} */ (move.hits[theft.next++])
    battle2.emit(hit.kind, actor, theft.x, 1, theft.z, {
      ...hit.bolt,
      weapon: hit.weapon,
      index: hit.index,
      technique: move.technique,
      fusion: move.paired,
      hybrid: move.hybrid,
      stolen: !0,
    })
  }
  let c = ++theft.landed === theft.beats
  ;(c || theft.impact == null || a.time - theft.impact >= 0.38) && (theft.impact = a.time)
  let l = Math.round(104 * pn[battle2.rules.tier].power),
    u = Math.floor((l * 0.65) / Math.max(1, theft.beats - 1)),
    f = c ? l - u * (theft.beats - 1) : u
  ;(theft.landed === 1 || c ? hurtFighter(battle2, n, f) : damageAndFlash(battle2, n, f), (a.landed = !0))
}
function hg(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    blades = /** @type {DuelTypes.Blades} */ (mind.blades)
  blades.time = ++blades.frame * t.tick
  for (let lane of blades.lanes) mind.panes[lane.pane].broken && (lane.broken = !0)
  ;(blades.theft && mind.panes[blades.theft.pane].broken && (blades.theft.broken = !0),
    blades.echo && mind.panes[blades.echo.pane].broken && (blades.echo.broken = !0),
    ug(origin, target, blades),
    blades.theft?.broken && blades.echo && (blades.echo.broken = !0),
    blades.time <= blades.lock && Vt(origin, yawTo(origin, target), t.tick),
    blades.frame === Math.round(blades.lock / t.tick) && gk(origin, target, blades))
  let { theft, echo, lanes } = blades
  if (blades.frame === Math.round((lanes.length ? 1 : blades.lock) / t.tick)) {
    let l = lanes.find((lane2) => !lane2.broken) ?? theft
    l && !l.broken && Pi(t, origin, 'seal', l)
  }
  for (let [l, u] of lanes.entries())
    if (
      !(u.broken || blades.frame !== Math.round(u.at / t.tick)) &&
      (Pi(t, origin, l ? 'cleave' : 'shear', u), _s(u, target) && lg(t, origin, target, blades, u, 58, !0), !target.alive)
    )
      return
  if (
    echo &&
    !echo.broken &&
    blades.frame === Math.round(echo.at / t.tick) &&
    (Pi(t, origin, 'seal', echo), distanceXZ(target, echo) <= echo.radius && lg(t, origin, target, blades, echo, 53, !1), !target.alive)
  )
    return
  if (theft && !theft.broken) {
    if (blades.frame === theft.delay + theft.move.hits[0].frame - 27)
      for (let fighter of Object.values(target.decks)) fighter.cooldown.guard = target.clock
    let l = xk(t, origin, target, blades)
    if (l) return ((/** @type {NonNullable<DuelTypes.Mind["bladePlan"]>} */ (mind.bladePlan).next = origin.clock + 9), l)
  } else {
    let l = lanes.findLast((u) => !u.broken)
    ;((blades.end = Math.min(blades.end, l ? l.at + 0.42 : blades.time)), dg(origin, blades))
  }
  if (blades.time < blades.end) return
  let bladePlan = /** @type {NonNullable<DuelTypes.Mind["bladePlan"]>} */ (mind.bladePlan)
  return (
    (bladePlan.next = origin.clock + (bladePlan.practice ? 3 : bladePlan.combined || !di(mind) ? 9 : 2.7)),
    {
      landed: blades.landed,
      wait: 0.37,
      opening: blades.landed ? 0 : theft ? 1.65 : 1.07,
    }
  )
}
function mg(/** @type {DuelTypes.Morrow} */ enemy, /** @type {string} */ e) {
  let mind = enemy.mind,
    a =
      (e === 'easy' || e === 'hard') &&
      mind.finalOpener &&
      mind.splits === 1 &&
      enemy.health > enemy.floor &&
      enemy.clock < mind.deadline,
    i = mind.splits === 2 && enemy.health <= 0.1 * enemy.maxHealth
  return (
    !mind.final &&
    !mind.verdict &&
    mind.phase === 2 &&
    (a || i) &&
    !mind.cast &&
    !mind.chain &&
    !mind.landing &&
    !mind.execution &&
    !mind.transit &&
    !mind.split &&
    !mind.blades &&
    !mind.perfect &&
    !mind.fragment &&
    !mind.future &&
    enemy.clock >= mind.followThrough &&
    (mind.stage === 'hunt' || mind.stage === 'stunned')
  )
}
function Df(/** @type {DuelTypes.Morrow} */ enemy, e = !1) {
  let mind = enemy.mind
  ;((mind.final = {
    start: enemy.clock,
    fade: 0,
    round: 0,
    beats: [],
    next: 0,
    guardAt: 0,
    lastGuard: -1,
    parries: 0,
    missed: 0,
    ...(e && {
      temporary: !0,
    }),
  }),
    (mind.routePane = -1),
    e || (mind.bladePlan = null),
    (mind.tactics.crossing = null),
    (mind.tactics.bait = !1),
    (mind.wait = Math.max(mind.wait, enemy.clock + 0.29)))
}
function ts(/** @type {DuelTypes.Morrow} */ enemy) {
  let mind = enemy.mind
  return (
    mind.phase === 2 && mind.finalOpener && delete mind.finalOpener,
    mind.final?.temporary ? ((mind.final = null), !0) : !1
  )
}
function vg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy) {
  let final = /** @type {DuelTypes.Finale} */ (enemy.mind.final)
  final.temporary || (battle2.rules.tier !== 'easy' && !enemy.mind.decision && (final.fade = clamp((enemy.clock - final.start) / 2.35)))
}
function as(/** @type {DuelTypes.Mind} */ t, e = !1) {
  let n = (/** @type {DuelTypes.Recording} */ r) =>
      r?.hits?.length &&
      r.frames?.length &&
      r.id !== 'ult' &&
      r.outcome !== 'blocked' &&
      (e || t.rehearsal || vt(t, r)),
    a = t.form?.filter(n)
  return a?.length ? a : t.memory.filter(n).slice(-3)
}
function Jr(/** @type {DuelTypes.Morrow} */ enemy) {
  let final = enemy.mind.final
  final && ((final.beats.length = final.next = 0), (final.missed = 0))
}
function wk(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Selection} */ n) {
  let mind = enemy.mind,
    tactics = mind.tactics,
    final = /** @type {DuelTypes.Finale} */ (mind.final),
    tier = battle2.rules.tier,
    { opening: opening2, quick, sweep, pursuit } = n,
    f = as(mind),
    d = tactics.intent === 'cutoff' || tactics.rolls > 0.55 || tactics.flight > 1.35,
    p = Math.abs(tactics.drift) > 1.7,
    h = d ? pursuit : p ? sweep : tactics.pressure > 1 ? quick : opening2,
    m = /** @type {DuelTypes.Pattern} */ (bc(battle2, enemy, opening2, sweep, pursuit, quick)),
    v = m.frames && !vt(mind, m) ? h : m,
    x = tactics.guards > 0.55 || tactics.reversals > 0 || final.parries > 0
  ;(final.round++,
    (final.next = 0),
    tier === 'easy'
      ? (final.beats = [v])
      : tier === 'hard'
        ? (final.beats = [d ? pursuit : v, p || d ? sweep : quick])
        : ((final.beats = f.length ? f.slice() : [v]),
          final.beats.length === 1 && final.beats.push(p ? sweep : quick),
          final.beats.length === 2 && final.beats.push(d ? pursuit : sweep),
          final.round > 1 && (d || final.parries) && (final.beats[0] = h)),
    (final.check = tier === 'easy' ? -1 : x ? 0 : final.beats.length - 1),
    (final.parries = 0))
}
/** @param {DuelTypes.Selection} [a] */
function If(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin, /** @type {DuelTypes.Selection} */ a) {
  let mind = target.mind,
    final = /** @type {DuelTypes.Finale} */ (mind.final),
    distance = distanceXZ(origin, target),
    c = (final.beats[final.next] ?? as(mind)[0])?.hits?.[0].reach ?? 0
  if (!kc(battle2, target, origin, distance, c > 6 ? Math.min(c, 10) : 0)) return
  if (!final.beats.length) {
    if (mind.decision) return
    if (battle2.rules.tier !== 'easy' && target.clock >= final.guardAt) {
      let u = mind.memory.at(-3),
        f = mind.memory.at(-2),
        move = /** @type {DuelTypes.Recording} */ (mind.memory.at(-1))
      if (
        (final.round > 0 || (u && _a(u, move) && move.start - u.start < 3)) &&
        f &&
        move.serial !== final.lastGuard &&
        _a(f, move) &&
        move.start - f.start < 2.1 &&
        origin.clock - move.start < 2.5 &&
        move.outcome === 'hit' &&
        (mind.rehearsal || vt(mind, move))
      )
        return (
          (final.lastGuard = move.serial),
          (final.guardAt = target.clock + 4),
          {
            move,
            kind: 'predict',
          }
        )
    }
    wk(battle2, target, /** @type {DuelTypes.Selection} */ (a))
  }
  let beat = final.beats[final.next]
  return {
    move: beat,
    kind: beat.frames ? 'copy' : 'strike',
  }
}
function gg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Pattern} */ n, /** @type {string} */ a) {
  let mind = enemy.mind,
    final = /** @type {DuelTypes.Finale} */ (mind.final),
    decision = /** @type {DuelTypes.Decision} */ (mind.decision),
    tier = battle2.rules.tier,
    beat = final.next,
    l = Math.max(1, final.beats.length),
    warning = {
      final: !0,
      beat,
      total: l,
      late: !1,
    }
  if (a === 'predict' || a === 'counter')
    return {
      warning,
    }
  let beat2 = final.beats[beat - 1],
    d = beat2?.frames && n.frames ? La(/** @type {DuelTypes.Recording} */ (n)) - La(/** @type {DuelTypes.Recording} */ (beat2), /** @type {DuelTypes.Recording} */ (beat2).hits.at(-1)) : 0,
    p = d > 0 ? clamp((d - 31) / 60, 0, 0.4) : 0,
    h = final.check === beat
  warning.late = h || p > 0.18
  let lead =
    Math.max(beat ? 0.33 : 0.48, (tier === 'easy' ? 0.51 : tier === 'hard' ? 0.37 : 0.29) + (n.frames ? 0.13 : 0)) +
    Math.max(p, h ? 0.31 : 0) +
    (decision && !beat ? 0.34 : 0)
  return {
    warning,
    lead,
  }
}
function xg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Cast} */ n) {
  let mind = enemy.mind,
    final = /** @type {DuelTypes.Finale} */ (mind.final)
  if ((n.landed || final.missed++, ++final.next >= final.beats.length)) {
    let missed = final.missed
    Jr(enemy)
    let s = battle2.rules.tier === 'easy' ? 0.91 : 0.49
    return ((mind.wait = enemy.clock + s + (missed ? 0.34 : 0)), final.temporary && ts(enemy), !0)
  }
  let r = battle2.rules.tier === 'nightmare'
  return (
    (mind.wait = enemy.clock + (r ? 0.105 : 0.19)),
    (mind.tactics.intent = 'press'),
    (mind.tactics.until = mind.wait),
    !1
  )
}
function ns(/** @type {DuelTypes.Morrow} */ enemy, /** @type {string} */ stage) {
  let decision = /** @type {DuelTypes.Decision} */ (enemy.mind.decision)
  ;((decision.stage = stage), (decision.since = enemy.clock), (decision.progress = 0))
}
function wg(/** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin) {
  let mind = /** @type {DuelTypes.Mind & {final:DuelTypes.Finale}} */ (target.mind),
    yaw = yawTo(origin, target),
    i = sinAngle(yaw),
    r = cosAngle(yaw),
    o = origin.x * i + origin.z * r,
    s = Math.sqrt(Math.max(0, outerRadius ** 2 - origin.x ** 2 - origin.z ** 2 + o ** 2)) - o,
    exit = /** @type {import("../../combat/runtime.ts").Heading} */ ({
      x: origin.x + i * s,
      z: origin.z + r * s,
    })
  ;((exit.yaw = yawTo(exit, {
    x: 0,
    z: 0,
  })),
    (mind.decision = /** @type {DuelTypes.Decision} */ ({
      exit,
      locked: origin.locked,
      fade: mind.final.fade,
      steps: 0,
      passed: !1,
      moves: as(mind, !0),
    })),
    ns(target, 'leave'),
    (origin.target = null),
    (origin.locked = !1),
    (target.present = target.solid = !1))
}
function yg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ unit, /** @type {DuelTypes.Challenger} */ origin) {
  let mind = /** @type {DuelTypes.Mind & {final:DuelTypes.Finale}} */ (unit.mind),
    decision = /** @type {DuelTypes.Decision} */ (mind.decision),
    r = unit.clock - decision.since
  if (decision.stage === 'leave') {
    ;((decision.progress = clamp(r / 1.42)),
      (mind.final.fade = decision.fade + (1 - decision.fade) * smoothStep01(decision.progress)),
      turnTowards(unit, decision.exit, 0.16),
      r > 0.28 && moveWithinArena(battle2, unit, unit.yaw, 1.6 * battle2.tick),
      setAnimationClip(unit, 'walk_combat_loop_f_0', Math.max(0, r - 0.28), !0),
      (unit.y = -2.26 * smoothStep01((r - 0.43) / 0.99)),
      decision.progress >= 1 &&
        ((unit.opacity = 0),
        (decision.origin = {
          x: origin.x,
          z: origin.z,
        }),
        ns(unit, 'still')))
    return
  }
  if (decision.stage === 'still') {
    if (
      (distanceXZ(origin, /** @type {IdleTypes.PlanarPoint} */ (decision.origin)) > 0.9 && (decision.moved = !0),
      (decision.progress = clamp(r / 2.28)),
      decision.steps < 2 &&
        r >= 0.49 + decision.steps * 0.51 &&
        battle2.emit('morrow', unit, origin.x, 0, origin.z, {
          cue: 'behind',
          step: decision.steps++,
        }),
      r < (decision.moved ? 1.43 : 2.28))
    )
      return
    let yaw = yawTo(origin, decision.exit)
    ;((unit.x = origin.x - 3.1 * sinAngle(yaw)),
      (unit.z = origin.z - 3.1 * cosAngle(yaw)),
      clampToRing(unit, outerRadius),
      (unit.opacity = 1),
      ns(unit, 'return'))
    return
  }
  if (
    ((decision.progress = clamp(r / 1.35)),
    (mind.final.fade = 1 - smoothStep01(decision.progress)),
    (unit.y = -2.26 * mind.final.fade),
    turnTowards(unit, origin),
    advanceLoopingClip(unit, battle2.content.weapons.get(unit.weapon).idle, battle2.tick),
    !(decision.progress < 1))
  )
    return (
      (unit.present = unit.solid = !0),
      (origin.target = unit.id),
      (origin.locked = decision.locked),
      decision.moves.length || (decision.moves = as(mind, !0)),
      !0
    )
}
function Zc(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy) {
  let mind = /** @type {DuelTypes.Mind & {final:DuelTypes.Finale}} */ (enemy.mind),
    decision = /** @type {DuelTypes.Decision} */ (mind.decision)
  if (!decision.moves.length) return Jc(t, enemy)
  ;(ns(enemy, 'challenge'),
    (decision.caught = !1),
    (mind.final.beats = decision.moves.slice()),
    (mind.final.next = 0),
    (mind.final.check = decision.moves.length - 1),
    (mind.wait = enemy.clock + 0.74),
    (mind.tactics.intent = 'press'),
    (mind.tactics.until = mind.wait))
}
function Jc(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ fighter) {
  let mind = fighter.mind
  ;(Jr(fighter),
    ns(fighter, 'opening'),
    (fighter.stun = fighter.y = fighter.trail = 0),
    (mind.openUntil = fighter.clock + 3.2),
    battle2.emit('morrow', fighter, fighter.x, 0, fighter.z, {
      cue: 'opening',
    }))
}
var Ai = 6,
  is = [0.7, 0.35, 0],
  weakSet2 = new WeakSet(),
  floor2 = 1
function Pg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy) {
  return battle2.rules.tier === 'nightmare' && !enemy.mind.verdict && !enemy.mind.spar && !enemy.mind.focus
}
function kk(/** @type {DuelTypes.Duel} */ battle2) {
  if (!battle2.unit('p1').alive) return '战败'
  let enemy = battle2.unit('morrow')
  return enemy.health <= floor2 && (!Pg(battle2, enemy) || enemy.mind.decision?.passed)
    ? '胜利'
    : enemy.mind.focus && battle2.state.frame >= Math.round(60 / battle2.tick)
      ? 'Timeout'
      : null
}
var Gf = /** @type {const} */ ([null, 0.54, 0.18]),
  tn = /** @param {string} [move] */ (/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ position, /** @type {string} */ cue, move) =>
    battle2.emit('morrow', position, position.x, 0, position.z, {
      cue,
      move,
    }),
  ii = (/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor) => advanceLoopingClip(actor, Ve.idle, t.tick)
/** @param {Pick<DuelTypes.Pattern,"weapon"|"secondary"> | null} [e] */
function sn(/** @type {DuelTypes.Morrow} */ t, e) {
  ;((t.weapon = e?.weapon ?? Ve.id), (t.secondary = e?.secondary ?? null))
}
function Ce(/** @type {DuelTypes.Morrow} */ enemy, /** @type {string} */ stage) {
  let mind = enemy.mind,
    stage2 = mind.stage
  if (
    (mind.tactics.crossing && (mind.tactics.crossing = null),
    stage2 === 'split' || stage2 === 'future' || stage2 === 'perfect' || stage2 === 'blades' || stage2 === 'execution' || stage2 === 'turn')
  ) {
    let tactics = mind.tactics
    if (tactics.sample) {
      let r = Math.max(0, (enemy.ticks - tactics.sample.tick) / 60)
      ;((tactics.pressure = Math.max(0, tactics.pressure - r * 0.47)),
        (tactics.guards = Math.max(0, tactics.guards - r * 0.15)),
        (tactics.rolls = Math.max(0, tactics.rolls - r * 0.16)))
    }
    tactics.sample = null
  }
  ;(mind.execution && ((enemy.radius = mind.execution.radius), (enemy.solid = enemy.present = !0), (mind.execution = null)),
    (mind.transit = mind.fragment = mind.blades = mind.perfect = mind.mirrorPursuit = null),
    (enemy.opacity = 1),
    stage !== 'footwork' && stage !== 'ward' && (mind.duelist.active = null),
    stage !== 'hunt' && (mind.duelist.close = !1),
    stage !== 'hunt' && stage !== 'cast' && stage !== 'footwork' && stage !== 'transit' && xt(enemy, stage),
    stage !== 'hunt' && stage !== 'cast' && stage !== 'footwork' && stage !== 'mindgame' && dt(enemy, stage),
    stage !== 'hunt' &&
      stage !== 'cast' &&
      stage !== 'footwork' &&
      stage !== 'arena' &&
      mn(enemy, stage, stage === 'end' || stage === 'turn' || stage === 'split' || stage === 'future' || stage === 'perfect'),
    stage !== 'hunt' && stage !== 'cast' && stage !== 'footwork' && stage !== 'ward' && stage !== 'adapt' && Wa(enemy, stage),
    stage !== 'hunt' &&
      stage !== 'cast' &&
      stage !== 'airPursuit' &&
      la(enemy, stage, {
        groundImmediate: stage !== 'stunned' && stage !== 'turn',
      }),
    (mind.stage = stage),
    (mind.since = enemy.clock),
    (mind.warning = null),
    (mind.cast = null),
    (mind.expected = null))
}
function ti(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor, /** @type {number} */ n) {
  if (
    !actor.alive ||
    !actor.present ||
    battle2.result ||
    actor.mind.decision ||
    actor.mind.blades ||
    actor.mind.execution?.reversed ||
    actor.mind.stage === 'record'
  )
    return
  let a = battle2.unit('p1')
  actor.mind.execution && a.held && ((a.held = !1), (a.opacity = 1), (a.y = 0))
  let mind = actor.mind,
    r =
      mind.final?.temporary &&
      (mind.stage === 'predict' ||
        mind.final.next > 0 ||
        (mind.stage === 'cast' && mind.cast && mind.cast.index > mind.cast.delay))
  ;(C2(battle2, actor),
    la(actor, 'interrupted', {
      cooldown: bf(battle2.rules.tier),
    }),
    Ga(actor, a),
    sn(actor),
    Ce(actor, 'stunned'),
    (actor.mind.followThrough = 0),
    (actor.mind.landing = null),
    rt(actor.mind.tactics),
    (actor.mind.chain = null),
    xt(actor, 'interrupted', 1.2),
    dt(actor, 'interrupted'),
    mn(actor, 'interrupted'),
    r ? ts(actor) : Jr(actor),
    (actor.trail = 0),
    setStun(actor, n),
    setAnimationClip(actor, 'hit_combat_f', 0))
}
/** @param {ContractsTypes.Approach|null} [a] */
function Tg(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {ContractsTypes.Approach | null | undefined} */ a) {
  ;(Ce(enemy, 'hunt'),
    (enemy.solid = enemy.present = !0),
    (n.target = enemy.id),
    (n.locked = !0),
    (enemy.mind.awake = 1),
    applyCrossingBias(enemy, n, a),
    enemy.mind.bladePlan && (enemy.mind.bladePlan.next += enemy.clock),
    turnTowards(enemy, n),
    tn(t, enemy, 'duel'))
}
function jr(/** @type {IdleTypes.PlanarPoint} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {number} */ n) {
  let distance = distanceXZ(origin, target)
  if (distance >= n) return
  let angle = distance < 0.001 ? target.yaw : yawTo(target, origin),
    r = sinAngle(angle),
    o = cosAngle(angle),
    magnitude = Math.hypot(target.x, target.z)
  if (magnitude + n > outerRadius) {
    let c = target.x / magnitude,
      l = target.z / magnitude,
      u = (outerRadius * outerRadius - magnitude * magnitude - n * n) / (2 * magnitude * n)
    if (c * r + l * o > u) {
      let fraction = clamp(u, -1, 1),
        d = Math.sqrt(Math.max(0, 1 - fraction * fraction)) * (r * l - o * c < 0 ? -1 : 1)
      ;((r = c * fraction + l * d), (o = l * fraction - c * d))
    }
  }
  ;((origin.x = target.x + r * n), (origin.z = target.z + o * n))
}
function Mk(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ unit, /** @type {DuelTypes.Challenger} */ target, /** @type {number} */ a) {
  let mind = unit.mind
  if (mind.stage === 'mirror') {
    let s = Math.hypot(target.x - mind.lastX, target.z - mind.lastZ) > 0.002
    ;((mind.lastX = target.x),
      (mind.lastZ = target.z),
      (mind.still = s ? 0 : mind.still + battle2.tick),
      (unit.x = target.x + 1.95),
      (unit.z = -target.z),
      clampToRing(unit, outerRadius),
      (unit.yaw = PI - target.yaw),
      (unit.y = target.y),
      sn(unit, target),
      (unit.trail = target.trail),
      setAnimationClip(unit, target.clip, target.time, target.loop, target.pitch))
    let early = Br(target.action)
    if (
      (early && !mind.recording?.serial && a < 5) ||
      target.y > 0.05 ||
      (!early && target.z > 1.65 && a < 5 && (mind.still < 0.6 || a < 1.45))
    )
      return
    ;(Ce(unit, 'step'), (mind.early = early), (mind.stepYaw = yawTo(unit, target)))
    return
  }
  if ((jr(unit, target, 1.65), turnTowards(unit, target, 0.15), (unit.y = Math.max(0, unit.y - battle2.tick * 9)), mind.stage === 'step')) {
    let s = smoothStep01(a / 0.39) - smoothStep01((a - battle2.tick) / 0.39)
    ;(moveWithinArena(battle2, unit, /** @type {number} */ (mind.stepYaw), 0.48 * s), ii(battle2, unit), a >= 0.36 && (tn(battle2, unit, 'step'), Ce(unit, 'awaken')))
    return
  }
  let r = mind.early ? 0.08 : 0.46,
    o = a - r
  if (o < 0) return ii(battle2, unit)
  ;(mind.awake || tn(battle2, unit, 'awaken'),
    (mind.awake = smoothStep01((o + battle2.tick) / 0.86)),
    setAnimationClip(unit, 'parry_l', Math.min(0.34, o)),
    o >= 0.83 && Tg(battle2, unit, target))
}
function Bf(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ fighter, /** @type {DuelTypes.Challenger} */ n) {
  let mind = fighter.mind
  ;(Ga(fighter, n),
    Ce(fighter, 'turn'),
    (mind.chain = mind.roll = mind.sight = null),
    xt(fighter, 'phaseTurn'),
    dt(fighter, 'phaseTurn'),
    mn(fighter, 'phaseTurn', !0),
    Wa(fighter, 'phaseTurn'),
    la(fighter, 'phaseTurn', {
      groundImmediate: !0,
    }),
    (mind.read = mind.serial),
    mind.targetPhase++,
    mind.targetPhase === 2
      ? ((mind.repeats = Math.min(mind.repeats, 1)), (mind.habit = 0), tu(mind), (mind.form = mind.phrase))
      : mind.book && (mind.book.recent.length = mind.book.steps.length = 0),
    (mind.routePane = -1),
    (mind.recording = mind.flying = null),
    (fighter.solid = fighter.present = !1),
    (fighter.stun = fighter.y = fighter.trail = 0),
    turnTowards(fighter, n),
    tn(t, fighter, 'transition'),
    mind.targetPhase === 2 && Rp(t, fighter, n))
}
function bk(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {number} */ a) {
  let mind = origin.mind,
    r = mind.targetPhase === 2
  if (mind.aerial) {
    let aerial = mind.aerial,
      c = Wp(t, origin, target)
    if (t.result || (aerial.frame >= aerial.surface && jr(origin, target, 2.35), !c)) return
    let l = aerial.reversed && !aerial.missed
    ;(kg(t, origin, target, l ? 1.65 : 0.32), l && (origin.mind.openUntil = origin.clock + 1.65))
    return
  }
  let fraction = clamp(a / (r ? 4.7 : 3.5))
  if (
    ((mind.phase = mind.targetPhase - 1 + fraction),
    jr(origin, target, Math.min(2.35, Math.max(1.35, distanceXZ(origin, target) + t.tick * 3.4))),
    turnTowards(origin, target, 0.16),
    a < 0.62)
  )
    setAnimationClip(origin, 'parry_l', Math.min(0.38, a))
  else {
    let { dismiss, flourish } = za,
      time = a - 0.62
    time < dismiss.end
      ? setAnimationClip(origin, dismiss.clip, time)
      : time < dismiss.end + flourish.end
        ? setAnimationClip(origin, flourish.clip, time - dismiss.end)
        : ii(t, origin)
  }
  if (r && fraction >= 0.39 && !mind.moved) {
    mind.moved = !0
    let yaw = yawTo(target, origin)
    ;((origin.x = target.x + 4.8 * sinAngle(yaw + 0.48)),
      (origin.z = target.z + 4.8 * cosAngle(yaw + 0.48)),
      clampToRing(origin, outerRadius - 0.2),
      jr(origin, target, 3.8))
  }
  fraction >= 1 && kg(t, origin, target, 0.32)
}
function kg(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {number} */ a) {
  let mind = enemy.mind,
    r = mind.targetPhase === 2
  ;((enemy.floor = (r && mind.phrase?.length ? eu : /** @type {number} */ (Gf[mind.targetPhase])) * enemy.maxHealth),
    (mind.deadline = enemy.clock + (r ? 10 : 13)),
    (enemy.solid = enemy.present = !0),
    Ce(enemy, 'hunt'),
    (mind.wait = enemy.clock + a),
    r
      ? ((mind.fragmentAt = mind.wait), weakSet2.has(t) && (mind.finalOpener = !0))
      : mind.bladePlan && (mind.bladePlan.next = mind.wait),
    setDuelIntent(enemy),
    (mind.resumed = n.clock),
    (n.target = enemy.id),
    (n.locked = /** @type {boolean} */ (mind.locked)))
}
var opening3 = {
    id: 'attack',
    native: 'opening',
    clip: 'combo_attack_01_01',
    at: 0.384,
    length: 0.62,
    reach: 3.15,
  },
  quick2 = {
    id: 'attack',
    native: 'quick',
    clip: 'combo_attack_01_02',
    at: 0.274,
    length: 0.52,
    reach: 3.08,
  },
  pursuit2 = {
    id: 'attack',
    native: 'pursuit',
    clip: 'combo_attack_01_03',
    at: 0.19,
    length: 0.49,
    reach: 3.68,
  },
  sweep2 = {
    id: 'attack',
    native: 'sweep',
    clip: 'combo_attack_01_04',
    at: 0.268,
    length: 0.64,
    reach: 3.48,
  },
  riposte = {
    id: 'counter',
    native: 'riposte',
    clip: 'parry_counter_r',
    at: 0.2,
    length: 0.63,
    reach: 3.6,
  },
  qa = {
    opening: opening3,
    quick: quick2,
    pursuit: pursuit2,
    sweep: sweep2,
    riposte,
  },
  qf = (/** @type {DuelTypes.Pattern} */ t) =>
    !t.frames &&
    (t.native === 'sweep' || (t.clip === sweep2.clip && t.halfAngle == null && t.id !== 'trapFinish')),
  Ef = (/** @type {DuelTypes.Pattern} */ t) => !t.frames && (t.native === 'pursuit' || t.clip === pursuit2.clip),
  Mg = (/** @type {DuelTypes.Pattern} */ t) => !t.frames && (t.native === 'quick' || t.clip === quick2.clip)
function Ag(/** @type {ContractsTypes.WarningArc} */ t, /** @type {DuelTypes.Pattern} */ e, /** @type {DuelTypes.Contact} */ n) {
  let a = e.frames && n.reach <= Ai && !n.bolt ? Math.min(2.6, n.travel ?? e.forwardTravel ?? 0) * 0.85 : 0,
    reach = t.kind === 'predict' ? Math.max(2.95, n.reach) : n.reach <= Ai ? Math.min(Ai, n.reach + a) : n.reach
  ;((t.reach = reach),
    (t.halfAngle = e.airPursuit
      ? e.halfAngle
      : reach > Ai
        ? atan2Angle(1.45, reach)
        : (e.halfAngle ?? (qf(e) ? 1.87 : e.id === 'sweep' ? 1.65 : Ef(e) ? 0.82 : 0.96))))
}
/** @param {DuelTypes.CastOptions|null} [r] */
/** @param {DuelTypes.CastOptions|null} [r] */
function bt(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Pattern} */ move, /** @type {string} */ kind, /** @type {DuelTypes.CastOptions|null|undefined} */ r) {
  let mind = origin.mind,
    s = Ef(move),
    c = !!move.fullLunge,
    tactics = mind.tactics,
    u = !mind.spar && !tactics.bait && Mg(move) && (Math.abs(tactics.drift) > 1.85 || Math.abs(tactics.orbit) > 1.15),
    f = s && tactics.intent === 'cutoff',
    bias = f ? tactics.side * 0.65 : s && tactics.crossing?.bias
  Ce(origin, kind === 'predict' ? 'predict' : 'cast')
  let { tick } = battle2,
    hits = move.hits ?? [
      {
        frame: Math.round(/** @type {number} */ (move.at) / tick),
        reach: /** @type {number} */ (move.reach),
        heavy: !!move.heavy,
      },
    ],
    intercept = s || qf(move) || c || u,
    v = !!(move.airborne || move.air),
    x = mind.final && gg(battle2, origin, move, kind),
    g =
      x?.lead ??
      move.responseLead ??
      (kind === 'predict'
        ? 1.14
        : kind === 'counter'
          ? 0.48
          : kind === 'copy'
            ? 0.84
            : intercept && !u
              ? 0.62
              : tactics.bait
                ? 0.39
                : mind.phase === 2
                  ? 0.43
                  : 0.63),
    y = Math.round(g / tick),
    frames = move.frames?.length ?? Math.ceil(/** @type {number} */ (move.length) / tick),
    pivot =
      !v &&
      !move.launches &&
      !move.habitRead &&
      !move.habitBias &&
      !f &&
      !c &&
      !move.mirrorExit &&
      ((/** @type {number} */ (mind.combo?.active?.beats) >= 2 && (move.comboRole || move.lunge || Ef(move))) ||
        (!!move.adapt && !!mind.adapt?.active?.adjusted)),
    plant = v ? -9 : move.launches || Mg(move) ? -11 : c ? -13 : move.mirrorExit ? -11 : (intercept && !bias) || pivot ? -5 : -15,
    z = kind === 'copy' && hits[0].reach > Ai,
    P = /** @type {number} */ (move.forwardTravel) > 1 ? Math.min(3.4, 1.86 + /** @type {number} */ (move.forwardTravel) * 0.55) : 1.86,
    range = z
      ? Math.min(8.5, hits[0].reach * 0.85)
      : c
        ? tactics.flight > 1.35 || (tactics.retreatReads ?? 0) > 0
          ? 2.35
          : 3.05
        : intercept && !u
          ? 1.86
          : tactics.intent === 'withdraw'
            ? 2.45
            : tactics.bait
              ? 1.75
              : kind === 'copy'
                ? P
                : 2.07
  if (
    ((mind.cast = {
      move,
      pane: move.pane ?? -1,
      delay: y,
      hits,
      frames,
      index: 0,
      next: 0,
      plant,
      intercept,
      range,
      landed: !1,
      hitsLanded: 0,
      outcome: null,
      launched: !1,
      pivot,
    }),
    u && (mind.cast.orbitScale = 0.65),
    r?.leadAim != null && (mind.cast.leadAim = r.leadAim),
    r?.decision)
  )
    mind.cast.choice = recordTacticalChoice(origin, r.decision)
  else {
    let T = kind === 'predict',
      attackKey = T ? null : Jo(move),
      source = T
        ? 'predict'
        : (r?.source ??
          (move.adapt
            ? 'adapt'
            : move.arena
              ? 'arena'
              : move.mindgame
                ? 'mindgame'
                : mind.combo?.active
                  ? 'combo'
                  : mind.final
                    ? 'final'
                    : kind === 'counter'
                      ? 'counter'
                      : 'forced')),
      chosen = /** @type {string} */ (T ? 'predict' : move.frames ? 'copy' : (move.native ?? attackKey ?? move.id)),
      role = T
        ? 'predict'
        : (r?.role ??
          (c
            ? 'lunge'
            : move.frames
              ? 'mirror'
              : kind === 'counter'
                ? 'counter'
                : source === 'combo' || source === 'mindgame' || source === 'arena' || source === 'adapt'
                  ? source
                  : attackKey === 'sweep'
                    ? 'sweep'
                    : attackKey === 'pursuit'
                      ? 'cutoff'
                      : attackKey === 'quick'
                        ? 'pressure'
                        : 'opener')),
      reason = T
        ? 'predictRead'
        : (r?.reason ??
          (typeof move.adapt == 'string'
            ? move.adapt
            : typeof move.arena == 'string'
              ? move.arena
              : typeof move.mindgame == 'string'
                ? move.mindgame
                : mind.combo?.active
                  ? (mind.combo.stage ?? 'combo')
                  : source)),
      R = tactics.recentNative ?? [],
      previousKey = R.at(-1) ?? null,
      runLength = previousKey ? (R.length >= 2 && R[0] === R[1] ? 2 : 1) : 0
    mind.cast.choice = recordTacticalChoice(origin, {
      tick: origin.ticks + (r?.tickOffset ?? 0),
      exchange: tactics.exchange,
      source,
      chosen,
      attackKey,
      role,
      reason,
      seeded: !1,
      streak: {
        previousKey,
        runLength,
        capped: !1,
      },
      context: {
        gap: At(distanceXZ(origin, target)),
        flight: At(tactics.flight),
        drift: At(tactics.drift),
        orbit: At(tactics.orbit),
        pressure: At(tactics.pressure),
        whiffs: tactics.whiffs,
        retreatReads: tactics.retreatReads ?? 0,
        escapes: tactics.escapes.length,
        charges: mind.duelist.charges,
        intent: tactics.intent,
        rimClear: At(kt(origin.x, origin.z, yawTo(origin, target), battle2.rules.ring)),
      },
      eligibleCount: 1,
      eligibleNativeCount: T || move.frames ? 0 : 1,
      alternatives: [],
      candidates: [
        {
          id: chosen,
          attackKey,
          role,
          native: !T && !move.frames,
          eligible: !0,
          rejectReason: null,
          score: 1,
        },
      ],
    })
  }
  ;(G0(origin, move, kind),
    bias && (mind.cast.bias = bias),
    f && ((mind.cast.flank = !0), (tactics.escapes.length = 0)),
    (mind.warning = {
      x: origin.x,
      z: origin.z,
      yaw: origin.yaw,
      progress: 0,
      locked: !1,
      kind,
    }),
    x && Object.assign(mind.warning, x.warning),
    Ag(mind.warning, move, hits[0]),
    kind === 'predict'
      ? (x || (mind.cast.site = Cs(origin, target, mind.cast.pane)),
        (mind.cast.triggerStart = (mind.recording?.serial ? mind.recording.start : mind.memory.at(-1)?.start) ?? -1),
        (mind.cast.windowStart = origin.clock),
        (mind.expected = /** @type {string} */ (move.id)),
        (mind.read = mind.serial),
        (mind.cooldown = origin.clock + 5),
        rt(tactics))
      : (tactics.exchange++,
        move.responseLead && (mind.duelist.answered = tactics.exchange),
        move.serial && (tactics.lastMove = move.serial),
        /** @type {number} */ (move.pane) >= 0 &&
          mind.phase < 2 &&
          mind.targetPhase < 2 &&
          origin.clock >= mind.routeAt &&
          !mind.combo?.active &&
          (mind.routePane = /** @type {number} */ (move.pane))),
    tn(battle2, origin, kind === 'predict' ? 'predict' : 'warn', move.id))
}
function Wf(/** @type {ContractsTypes.WarningArc} */ position, /** @type {IdleTypes.PlanarPoint} */ position2) {
  let n = position2.x - position.x,
    a = position2.z - position.z,
    magnitude = Math.hypot(n, a)
  return magnitude <= /** @type {number} */ (position.reach) && n * sinAngle(position.yaw) + a * cosAngle(position.yaw) >= magnitude * cosAngle(/** @type {number} */ (position.halfAngle))
}
function Cg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy) {
  battle2.rules.tier === 'hard' && /** @type {DuelTypes.Cast} */ (enemy.mind.cast).move?.frames && (enemy.mind.brokenRead = /** @type {DuelTypes.Cast} */ (enemy.mind.cast).move)
  let pane = enemy.mind.final ? -1 : pi(enemy.mind, /** @type {DuelTypes.Cast} */ (enemy.mind.cast).pane)
  ;(battle2.emit('morrow', enemy, enemy.x, 0, enemy.z, {
    cue: 'shatter',
    pane,
    site: /** @type {DuelTypes.Cast} */ (enemy.mind.cast).site,
  }),
    ti(battle2, enemy, 1.65))
}
function zk(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor, /** @type {IdleTypes.PlanarPoint} */ n, /** @type {number} */ a) {
  let mind = /** @type {DuelTypes.Mind & {cast:DuelTypes.Cast}} */ (actor.mind),
    warning = /** @type {DuelTypes.ActiveWarning} */ (mind.warning)
  ;((warning.locked = !0),
    mind.recording && mind.recording.start === mind.cast.triggerStart && a < 1.25 && (mind.cast.windowStart = actor.clock))
  let s = actor.clock - (mind.cast.windowStart ?? mind.since)
  warning.progress = clamp(s / 1.14)
  let [c] = Ha
  setAnimationClip(actor, c.clip, Math.min(c.end, a))
  let l =
    mind.recording &&
    mind.recording.serial > mind.read &&
    mind.recording.start > (mind.cast.triggerStart ?? -1) &&
    !_a(mind.cast.move, mind.recording)
  ;(s >= 1.14 || l) && Cg(t, actor)
}

export {
  Lf,
  Rf,
  pg,
  hg,
  mg,
  Df,
  ts,
  vg,
  Jr,
  If,
  xg,
  wg,
  yg,
  Zc,
  Jc,
  Ai,
  is,
  weakSet2,
  floor2,
  Pg,
  kk,
  Gf,
  tn,
  ii,
  sn,
  Ce,
  ti,
  Tg,
  jr,
  Mk,
  Bf,
  bk,
  opening3,
  quick2,
  pursuit2,
  sweep2,
  riposte,
  qa,
  qf,
  Ag,
  bt,
  Wf,
  Cg,
  zk,
}
