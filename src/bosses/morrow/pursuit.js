// 截击、追猎和腾空落地分支。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
import { T as Ve } from '../../skills/techniques.js'
import {
  moveWithinArena,
  turnTowards,
  clampToRing,
  setAnimationClip,
  advanceLoopingClip,
  a as PI,
  sinAngle,
  cosAngle,
  atan2Angle,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { Ye, to2, mirrorPaneCenter, vt, Cs, outerRadius } from './mirror-panes.js'
import { za } from './arrival-effects.js'
import { Mr, xi } from './motion-library.js'
import { kt } from './duel-timing.js'
import { rt, Vt, Ho, ya } from './prediction.js'
import { qr, ma } from './clinch.js'
import {
  tk,
  F2,
  ak,
  Uc,
  L2,
  maxDrive,
  maxDrive2,
  nk,
  ik,
  Zr,
  $c,
  nr,
  rk,
  I2,
  ok,
  Qo,
  R2,
  jo,
  B2,
  la,
} from './feints.js'

function sk(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy) {
  let duelist = enemy.mind.duelist,
    a = qr(t, enemy)
  return duelist.charges <= 0 || enemy.ticks < duelist.ready
    ? !1
    : (duelist.charges === a.stock && (duelist.next = enemy.ticks + a.refill),
      duelist.charges--,
      (duelist.ready = enemy.ticks + a.rest),
      (duelist.spentAt = enemy.ticks),
      (duelist.close = !1),
      rt(enemy.mind.tactics),
      !0)
}
function Hc(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Challenger} */ unit, /** @type {DuelTypes.Challenger} */ position, /** @type {number} */ angle, /** @type {number} */ i) {
  if (i <= 0) return 0
  let r = sinAngle(angle),
    o = cosAngle(angle),
    s = position.x - unit.x,
    c = position.z - unit.z,
    l = s * r + c * o,
    u = Math.abs(s * o - c * r),
    f = unit.radius + position.radius + 0.04,
    distance = i
  if (l > 0 && u < f) {
    let m = Math.max(0, l - Math.sqrt(Math.max(0, f * f - u * u)))
    distance = Math.min(distance, m)
  }
  if (distance <= 0) return 0
  let p = unit.x,
    h = unit.z
  return (moveWithinArena(battle2, unit, angle, distance), lengthXZ(unit.x - p, unit.z - h))
}
function ck(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {keyof typeof nr} */ a, i = 0.45) {
  let mind = origin.mind,
    tactics = mind.tactics,
    airPursuit = mind.airPursuit,
    c = nr[a],
    yaw = yawTo(origin, target),
    u = airPursuit.strafeDir !== 0 && airPursuit.strafeTicks >= c.obsDelay,
    f = u ? Math.min(i * 0.92, c.strafeLeadSec) : c.leadSec,
    d = target.x + tactics.vx * f,
    p = target.z + tactics.vz * f
  if (u) {
    let v = clamp(tactics.drift, -3.6, 3.6) * Math.max(0, f - c.leadSec) * 0.35
    ;((d += cosAngle(yaw) * v), (p -= sinAngle(yaw) * v))
  }
  let unit = {
    x: d,
    z: p,
  }
  clampToRing(unit, battle2.rules.ring - 0.45)
  let yaw2 = yawTo(origin, unit)
  return yaw + clamp(shortestAngleDelta(yaw, yaw2), -0.52, 0.52)
}
function G2(/** @type {DuelTypes.Morrow} */ t, /** @type {DuelTypes.Challenger} */ e) {
  let n = t.y - e.y,
    a = e.y - t.y
  return n <= 1.15 && a <= 1.45
}
function O2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.SensedThreat|null} */ a) {
  let mind = origin.mind,
    airPursuit = mind.airPursuit,
    tactics = mind.tactics
  if (
    !airPursuit ||
    airPursuit.active ||
    B2(origin) ||
    mind.chain ||
    mind.combo?.active ||
    mind.mindgame?.active ||
    mind.arena?.active ||
    mind.adapt?.active ||
    mind.mindgame?.respectPending ||
    mind.routePane >= 0 ||
    tactics.bait ||
    tactics.intent === 'cutoff' ||
    origin.clock < mind.wait ||
    origin.clock < mind.openUntil ||
    origin.clock < airPursuit.cooldownUntil ||
    origin.stun > 0 ||
    mind.landing ||
    !origin.present ||
    !origin.alive ||
    origin.health <= origin.floor ||
    (mind.splits < mind.phase && origin.clock >= mind.deadline) ||
    !target.alive ||
    target.held ||
    target.ultimate
  )
    return null
  let distance = distanceXZ(origin, target),
    c = nr[battle2.rules.tier],
    l = target.ranged && distance >= 4.4 && distance <= 8.6 && airPursuit.kiteTicks >= c.kiteObs && airPursuit.rangedSpam.length >= 2
  if (
    (a &&
      a.start !== mind.duelist.last &&
      distance <= a.range + 0.38 &&
      (!a.ranged || a.area || (!l && a.eta <= (distance >= 5 ? 8 : 22))) &&
      a.eta <= 22 &&
      (a.ranged || a.eta > 0) &&
      cosAngle(yawTo(origin, a) - origin.yaw) > 0.2) ||
    (!mind.focus && ya(battle2, origin, target))
  )
    return null
  let yaw = yawTo(origin, target),
    d = kt(origin.x, origin.z, yaw, battle2.rules.ring)
  if (d < 2.2) return null
  let p = Math.min(ak, Math.max(0, d - 1.4)),
    h = Math.max(0, d - p - 0.1)
  if (h < 1.3) return null
  let m = Math.min(I2.reach, Math.min(maxDrive2, h) + 1.68),
    v = kt(target.x, target.z, yaw, battle2.rules.ring),
    x = Math.min(v, Math.max(0, tactics.flight) * F2 * battle2.tick),
    g = Math.min(8.6, p + m - 0.2 - x)
  if (distance > g) return null
  let y = target.y >= 0.45 && airPursuit.airTicks >= c.obsDelay && distance >= 1.6 && distance <= g,
    w = l && Ho(battle2, origin, target),
    M =
      !y &&
      (tactics.exchange >= 1 || w) &&
      airPursuit.kiteTicks >= c.kiteObs &&
      distance >= 4.2 &&
      distance <= g &&
      (l || tactics.flight >= 0.75 || (target.ranged && distance >= 4.6 && (tactics.flight >= -0.45 || Math.abs(tactics.drift) >= 1.5))) &&
      cosAngle(yaw - origin.yaw) > 0.45
  if ((!y && !M) || !ma(battle2, origin) || !sk(battle2, origin)) return null
  ;(airPursuit.count++, (airPursuit.kiteTicks = 0))
  let trigger = y ? 'jump' : 'kite',
    targetPeakY = trigger === 'jump' ? clamp(Math.max(1.95, Math.max(target.y, airPursuit.airPeakY) + 0.15), 1.95, 2.6) : 1.95
  return (
    (airPursuit.active = {
      id: airPursuit.count,
      stage: 'launch',
      trigger,
      rangedSpam: trigger === 'kite' && l,
      frame: 0,
      launchYaw: yaw,
      targetPeakY,
      dashHit: !1,
      land: null,
    }),
    jo(airPursuit),
    {
      stage: 'airPursuit',
    }
  )
}
function q2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {string} */ reason) {
  let airPursuit = target.mind.airPursuit,
    r = airPursuit.active
  if (!r)
    return {
      stage: 'hunt',
    }
  let yaw = yawTo(origin, target),
    s = target.mind.tactics.side || 1,
    c = [
      yaw + s * 0.52,
      yaw - s * 0.52,
      yaw,
      yawTo(target, {
        x: 0,
        z: 0,
      }),
    ],
    yaw2 = c[0],
    distance = 0
  for (let f of c) {
    let d = Math.min(2.15, Math.max(0, kt(target.x, target.z, f, battle2.rules.ring) - 0.45))
    d > distance && ((distance = d), (yaw2 = f))
  }
  return (
    (r.stage = 'evasiveLand'),
    (r.frame = 0),
    (r.land = {
      startY: Math.max(0, target.y),
      yaw: yaw2,
      distance,
      reason,
      touched: !1,
    }),
    jo(airPursuit),
    {
      stage: 'airPursuit',
    }
  )
}
function U2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    airPursuit = mind.airPursuit,
    r = airPursuit?.active
  if (!r || B2(origin))
    return (
      la(origin, 'aborted', {
        scheduleLanding: !0,
      }),
      {
        stage: 'hunt',
      }
    )
  let fighter = nr[battle2.rules.tier]
  if (origin.health <= origin.floor || (mind.splits < mind.phase && origin.clock >= mind.deadline) || !target.alive)
    return (
      la(origin, 'threshold', {
        cooldown: fighter.cooldown * 0.5,
        scheduleLanding: !0,
      }),
      {
        stage: 'hunt',
      }
    )
  if ((r.frame++, r.stage === 'launch')) {
    let tick = battle2.tick,
      c = r.frame * tick,
      l = (r.frame - 1) * tick,
      yaw = yawTo(origin, target)
    ;(Vt(origin, yaw, tick),
      r.frame === 1 && R2(battle2, origin, 'airDraw', 'airLaunch'),
      setAnimationClip(origin, 'attack_up_floor_to_air_02', tk + c))
    let f = Math.max(0, Qo(Uc, c, 1) - Qo(Uc, l, 1)),
      d = kt(origin.x, origin.z, origin.yaw, battle2.rules.ring),
      distance = distanceXZ(origin, target),
      h = Math.min(f, Math.max(0, d - 0.4), Math.max(0, distance - 1.55))
    Hc(battle2, origin, target, origin.yaw, h)
    let m = Qo(Uc, c, 0),
      v = r.targetPeakY / /** @type {number[]} */ (Uc.at(-1))[0],
      x = m * v
    if (((origin.y = Math.max(0, origin.y + clamp(x - origin.y, -0.24, 0.24))), (origin.trail = 0), r.frame < F2)) return null
    let distance3 = distanceXZ(origin, target),
      move = r.trigger === 'kite' || distance3 > 4.6 ? I2 : rk,
      w = (9 + Math.round(move.at / tick)) * tick,
      leadAim = ck(battle2, origin, target, battle2.rules.tier, w),
      k = kt(origin.x, origin.z, leadAim, battle2.rules.ring),
      z = Math.min(move.reach, Math.min(move.maxDrive ?? maxDrive, Math.max(0, k - 0.1)) + 1.68)
    return distance3 > z - 0.15 || k < 1.3
      ? q2(battle2, origin, target, 'launchOutOfReach')
      : ((r.stage = 'airDash'),
        (r.frame = 0),
        jo(airPursuit),
        {
          move,
          kind: 'strike',
          options: {
            source: 'closeCarry',
            role: 'airIntercept',
            reason: r.trigger === 'jump' ? 'airInterceptJump' : 'airInterceptKite',
            leadAim,
          },
        })
  }
  if (r.stage === 'evasiveLand') {
    let land = /** @type {NonNullable<typeof r.land>} */ (r.land),
      tick2 = battle2.tick
    if ((Vt(origin, yawTo(origin, target), tick2), r.frame <= Zr)) {
      let fraction = clamp(r.frame / Zr),
        fraction2 = clamp((r.frame - 1) / Zr),
        d = (smoothStep01(fraction) - smoothStep01(fraction2)) * land.distance
      ;(Hc(battle2, origin, target, land.yaw, d),
        (origin.y = r.frame === Zr ? 0 : land.startY * (1 - smoothStep01(fraction))),
        setAnimationClip(origin, 'attack_air_to_floor_02_loop', r.frame * tick2, !0),
        r.frame === Zr && !land.touched && ((land.touched = !0), (origin.y = 0), R2(battle2, origin, 'step', 'evasiveLand')))
    } else ((origin.y = 0), setAnimationClip(origin, 'attack_air_to_floor_02_end', (r.frame - Zr) * tick2))
    if (r.frame < ik) return null
    origin.y = 0
    let l = land.reason ?? 'evasiveLand'
    return (
      la(origin, l, {
        cooldown: fighter.cooldown,
        groundImmediate: !0,
      }),
      (mind.wait = Math.max(mind.wait, origin.clock + fighter.landRecovery)),
      (mind.tactics.intent = 'withdraw'),
      (mind.tactics.until = Math.max(mind.tactics.until, mind.wait)),
      rt(mind.tactics),
      {
        stage: 'hunt',
      }
    )
  }
  return (
    la(origin, 'unknownStage', {
      scheduleLanding: !0,
    }),
    {
      stage: 'hunt',
    }
  )
}
function $2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {ContractsTypes.WarningArc} */ position) {
  let { move } = a
  if (!move?.airPursuit) return
  let o = kt(position.x, position.z, position.yaw, battle2.rules.ring)
  if (move.airPursuit === 'dash') {
    let s = move.maxDrive ?? maxDrive
    ;((a.drive = Math.min(s, Math.max(0, o - 0.1))), (a.driven = 0), (a.lockY = origin.y))
    let c = Math.max(0, (a.hits[0].frame - /** @type {number} */ (a.plant)) * battle2.tick),
      l = origin.mind.airPursuit?.airVy ?? 0,
      u = target.y < 0.45 ? 0 : Math.max(0, target.y + l * c - 4.5 * c * c)
    ;((a.targetY = u < 0.45 ? $c : clamp(u - 0.12, 0.35, 2.2)),
      (position.reach = clamp(a.drive + 1.68, 2.55, move.reach)),
      (position.halfAngle = move.halfAngle))
  } else if (move.airPursuit === 'slam') {
    let distance = distanceXZ(origin, target)
    ;((a.drive = Math.min(nk, Math.max(0, distance - 1.35), Math.max(0, o - 0.1))),
      (a.driven = 0),
      (position.reach = clamp(a.drive + 2.75, 2.75, move.reach)),
      (position.halfAngle = move.halfAngle))
  }
}
function zf(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ n, /** @type {DuelTypes.Cast} */ a, /** @type {ContractsTypes.WarningArc} */ i, /** @type {number} */ r) {
  let { move, delay, hits } = /** @type {DuelTypes.Cast & {move:DuelTypes.Pattern & {clip:string; height:number}}} */ (a)
  if (!move?.airPursuit) return !1
  let hit = hits[0],
    tick = t.tick
  if ((a.startY == null && (a.startY = actor.y), move.airPursuit === 'dash')) {
    if (r < 0) {
      if (i.locked) {
        let from = a.lockY ?? a.startY,
          to3 = a.targetY ?? $c,
          fraction = clamp((r - /** @type {number} */ (a.plant)) / Math.max(1, -/** @type {number} */ (a.plant)))
        actor.y = Math.max(0, lerp(from, lerp(from, to3, 0.22), smoothStep01(fraction)))
      } else {
        let fraction2 = clamp(Math.max(1.25, n.y), 1.25, 2.45)
        actor.y = Math.max(0, actor.y + clamp(fraction2 - actor.y, -0.14, 0.14))
      }
      return (setAnimationClip(actor, 'jump_combat_loop_0', a.index * tick, !0), !0)
    }
    if ((r === 0 && (a.dashStartY = actor.y), r > 0 && r <= hit.frame)) {
      let d = a.drive ?? move.maxDrive ?? maxDrive,
        p = Math.max(0, d - (a.driven ?? 0)),
        h = Qo(L2, r * tick) - Qo(L2, (r - 1) * tick),
        m = Hc(t, actor, n, i.yaw, Math.min(p, Math.max(0, h)))
      a.driven = (a.driven ?? 0) + m
    }
    let to4 = a.targetY ?? $c
    if (r <= hit.frame) {
      let fraction3 = clamp(r / Math.max(1, hit.frame))
      actor.y = Math.max(0, lerp(a.dashStartY ?? a.lockY ?? a.startY, to4, smoothStep01(fraction3)))
    } else actor.y = Math.max($c, actor.y - 0.6 * tick)
    return (setAnimationClip(actor, move.clip, r * tick), (actor.trail = r >= 2 && r <= hit.frame + 6 ? 1 : 0), !0)
  }
  if (move.airPursuit === 'slam') {
    if (r < 0) {
      let fraction4 = clamp(a.index / Math.max(1, delay))
      return (
        (actor.y = lerp(a.startY, move.height, smoothStep01(fraction4))),
        setAnimationClip(actor, 'attack_air_to_floor_02_start', Math.min(0.36, a.index * tick)),
        !0
      )
    }
    if ((r === 0 && (a.peakY = actor.y), r > 0 && r <= hit.frame && (a.drive ?? 0) > 0)) {
      let d = Math.max(0, /** @type {number} */ (a.drive) - (a.driven ?? 0)),
        p = /** @type {number} */ (a.drive) / Math.max(1, hit.frame),
        h = Hc(t, actor, n, i.yaw, Math.min(d, p))
      a.driven = (a.driven ?? 0) + h
    }
    let f = clamp(r / Math.max(1, hit.frame))
    return (
      (actor.y = r < hit.frame ? (a.peakY ?? move.height) * (1 - f * f) : 0),
      r < hit.frame
        ? setAnimationClip(actor, 'attack_air_to_floor_02_loop', r * tick, !0)
        : setAnimationClip(actor, 'attack_air_to_floor_02_end', (r - hit.frame) * tick),
      (actor.trail = r <= hit.frame + 4 ? 1 : 0),
      !0
    )
  }
  return !1
}
function H2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {number} */ i) {
  let mind = origin.mind,
    airPursuit = mind.airPursuit,
    s = airPursuit?.active
  if (
    !s ||
    s.stage !== 'airDash' ||
    a.move?.airPursuit !== 'dash' ||
    origin.stun > 0 ||
    battle2.result ||
    origin.health <= origin.floor ||
    !target.alive ||
    (mind.splits < mind.phase && origin.clock >= mind.deadline) ||
    a.outcome === 'parried' ||
    a.next < a.hits.length
  )
    return null
  let c = /** @type {DuelTypes.Contact} */ (a.hits.at(-1)).frame + 6
  return i !== c || i >= a.frames - 1 || !a.landed || !nr[battle2.rules.tier].allowSlam || distanceXZ(origin, target) > 4.45
    ? null
    : ((s.dashHit = !0),
      (s.stage = 'airSlam'),
      (s.frame = 0),
      jo(airPursuit),
      {
        kind: 'cast',
        move: ok,
        warnKind: 'strike',
        options: {
          source: 'closeCarry',
          role: 'airSlam',
          reason: 'airInterceptSlam',
        },
      })
}
function V2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {DuelTypes.Cast} */ a) {
  let mind = enemy.mind
  if (!mind.airPursuit?.active || !a.move?.airPursuit) return null
  let fighter = nr[battle2.rules.tier]
  if (enemy.health <= enemy.floor || (mind.splits < mind.phase && enemy.clock >= mind.deadline) || !n.alive)
    return (
      la(enemy, 'threshold', {
        cooldown: fighter.cooldown * 0.5,
        scheduleLanding: !0,
      }),
      null
    )
  if (a.move.airPursuit === 'dash') {
    let c = a.landed ? 'dashOutOfSlamRange' : (a.outcome ?? 'whiff')
    return q2(battle2, enemy, n, c)
  }
  if (a.move.airPursuit === 'slam') {
    enemy.y = 0
    let c = !a.landed && a.outcome !== 'parried'
    return (
      la(enemy, c ? 'missedSlam' : 'slamHit', {
        cooldown: fighter.cooldown,
        groundImmediate: !0,
      }),
      c &&
        ((mind.wait = Math.max(mind.wait, enemy.clock + fighter.slamMissRecovery)),
        (mind.openUntil = Math.max(mind.openUntil, enemy.clock + 0.45)),
        (mind.tactics.intent = 'watch'),
        (mind.tactics.until = Math.max(mind.tactics.until, mind.wait)),
        rt(mind.tactics)),
      null
    )
  }
  return (
    la(enemy, 'complete', {
      cooldown: fighter.cooldown,
      scheduleLanding: !0,
    }),
    null
  )
}
function N2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {number} */ a) {
  let mind = enemy.mind,
    airPursuit = mind.airPursuit,
    o = airPursuit?.active
  return !o || mind.stage !== 'airPursuit'
    ? null
    : o.stage === 'launch' && ((!n.ranged && a >= 12) || a >= 28)
      ? {
          interruptSeconds: 0.72,
          bonus: 1.25,
        }
      : null
}
var Nc = 0.58,
  Y2 = PI / 2,
  X2 = to2 - 0.86,
  Oa = Mr[0],
  time4 = 6 / 30,
  J2 = 7,
  lk = J2 / 30,
  K2 = Oa.root[J2],
  Z2 = (Oa.root.length - 1) / 30,
  Q2 = /** @type {number} */ (Oa.root.at(-1)),
  j2 = 12.6,
  uk = 9.8,
  eg = 0.18,
  fk = 1.35,
  dk = Object.freeze({
    id: 'attack',
    native: 'pursuitCut',
    clip: 'run_attack_01',
    at: 0.25,
    length: 0.68,
    reach: 5.65,
    halfAngle: 0.76,
    responseLead: 0.26,
    lunge: !0,
    fullLunge: !0,
    power: 34,
    mirrorExit: !0,
  }),
  pk = Object.freeze({
    id: 'attack',
    native: 'pursuit',
    clip: 'combo_attack_01_03',
    at: 0.19,
    length: 0.49,
    reach: 3.68,
    halfAngle: 0.88,
    responseLead: 0.26,
    power: 34,
    mirrorExit: !0,
  })
function en(/** @type {DuelTypes.Mind} */ t, /** @type {number} */ e) {
  return Number.isInteger(e) && e >= 0 && e < Ye && !!t?.panes?.[e] && !t.panes[e].broken
}
function Xc(/** @type {number} */ t) {
  let e = time4 + t,
    fraction = clamp(e * 30 - 6, 0, Oa.root.length - 1),
    a = Math.min(Math.floor(fraction), Oa.root.length - 2)
  return lerp(Oa.root[a], Oa.root[a + 1], fraction - a)
}
function tg(/** @type {number} */ t) {
  if (t <= 0) return 0
  let root2 = Oa.root
  if (t >= Q2) return Z2
  for (let index = 1; index < root2.length; index++)
    if (root2[index] >= t) {
      let a = Math.max(1e-6, root2[index] - root2[index - 1]),
        i = (t - root2[index - 1]) / a
      return (index - 1 + i) / 30
    }
  return Z2
}
function Kc(/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ r, /** @type {number} */ o, s = 0, c = 0) {
  let l = n - t,
    u = a - e,
    f = l * l + u * u
  if (f < 1e-8) {
    let v = i - t,
      x = r - e
    return !(s || c ? v * s + x * c > 0 : !0) || lengthXZ(v, x) >= o
  }
  let d = i - t,
    p = r - e,
    h = d * l + p * u
  if (h <= 0) return !0
  let m = Math.min(1, h / f)
  return lengthXZ(d - m * l, p - m * u) >= o
}
function Yc(/** @type {DuelTypes.Challenger} */ unit, /** @type {DuelTypes.Challenger} */ origin, /** @type {number} */ outerRadius2) {
  let a = unit.radius + origin.radius + 0.05,
    i = unit.x - origin.x,
    r = unit.z - origin.z,
    distance = lengthXZ(i, r)
  if (distance >= a) return
  let angle =
    distance > 0.001
      ? atan2Angle(i, r)
      : yawTo(origin, {
          x: 0,
          z: 0,
        })
  ;((unit.x = origin.x + sinAngle(angle) * a), (unit.z = origin.z + cosAngle(angle) * a), clampToRing(unit, outerRadius2))
}
function Pf(/** @type {number} */ t, /** @type {string} */ e, /** @type {number} */ n) {
  let yaw = mirrorPaneCenter(t).yaw,
    yaw2 = yaw + (e === 'left' ? Y2 : -Y2)
  return {
    x: -X2 * sinAngle(yaw) + n * sinAngle(yaw2),
    z: -X2 * cosAngle(yaw) + n * cosAngle(yaw2),
    yaw: yaw2,
  }
}
function ag(/** @type {DuelTypes.Mind} */ t, /** @type {number} */ e, /** @type {DuelTypes.Challenger} */ origin) {
  let tactics = t.tactics,
    i = t.repeats >= 2 ? t.side : tactics.side,
    r = origin.x + (tactics.vx ?? 0) * 0.45,
    o = origin.z + (tactics.vz ?? 0) * 0.45,
    target = mirrorPaneCenter(e),
    c = -1,
    l = 1 / 0
  for (let index = 1; index < Ye; index++) {
    let f = (e + index * i + Ye) % Ye
    if (!en(t, f)) continue
    let d = (f - e + Ye) % Ye <= 4 ? 'right' : 'left',
      forward = xi(d, xi(d).end).forward,
      h = Pf(f, d, forward),
      distance = distanceXZ(origin, h),
      distance3 = lengthXZ(h.x - r, h.z - o),
      x = Math.abs(shortestAngleDelta(yawTo(origin, target), yawTo(origin, h))),
      g = cosAngle(yawTo(origin, h) - origin.yaw),
      y = distance3 + (g < -0.45 ? 9.5 : 0) + (distance < 1.85 ? 3.2 : 0) + (x < 0.45 ? 1.2 : 0) + (index > 4 ? 0.45 : 0)
    y < l && ((l = y), (c = f))
  }
  return c
}
function Ga(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ e) {
  let transit = enemy.mind.transit
  transit &&
    ((enemy.present = enemy.solid = !0),
    (enemy.opacity = 1),
    e && transit.lockCleared && ((e.target = enemy.id), (e.locked = transit.locked), (transit.lockCleared = !1)),
    (enemy.mind.transit = null))
}
function Tf(/** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ position, n = -1, a = -1, /** @type {DuelTypes.Duel|null} */ battle2 = null) {
  let mind = origin.mind,
    o = n >= 0 ? n : mind.routePane
  if ((n < 0 && (mind.routePane = -1), mind.phase >= 2 || mind.targetPhase >= 2 || !en(mind, o))) return !1
  let exit = a >= 0 ? (a !== o && en(mind, a) ? a : -1) : ag(mind, o, position)
  if (!en(mind, exit) || exit === o) return !1
  let /** @type {"left"|"right"} */ side = (exit - o + Ye) % Ye <= 4 ? 'right' : 'left',
    l = xi(side),
    target = Pf(o, side, l.forward),
    distance = distanceXZ(origin, target),
    d = origin.radius + position.radius + 0.02,
    p = distance > 1e-4 ? (target.x - origin.x) / distance : sinAngle(target.yaw),
    h = distance > 1e-4 ? (target.z - origin.z) / distance : cosAngle(target.yaw)
  if (!Kc(origin.x, origin.z, target.x, target.z, position.x, position.z, d, p, h)) return !1
  let dashDur, dashDist, dashScale, run
  if (distance <= K2) {
    ;((run = dashDur = Math.max(eg, tg(distance))), (dashDist = distance))
    let w = Xc(dashDur)
    dashScale = w > 1e-4 ? Math.min(1, distance / w) : 0
  } else ((dashDur = lk), (dashDist = K2), (dashScale = 1), (run = dashDur + (distance - dashDist) / j2))
  let burstEmitted = !!battle2
  return (
    (mind.transit = {
      entry: o,
      exit,
      side,
      run,
      dashDur,
      dashDist,
      dashScale,
      gap: distance,
      stage: 'run',
      progress: 0,
      locked: position.locked,
      lockCleared: !1,
      burstEmitted,
      aborted: null,
      start: {
        x: origin.x,
        z: origin.z,
      },
      target,
      time: 0,
    }),
    rt(mind.tactics),
    origin.weapon === 'nodachi' && setAnimationClip(origin, Oa.clip, time4),
    battle2 &&
      battle2.emit('morrow', origin, origin.x, 0, origin.z, {
        cue: 'mirrorBurst',
        pane: o,
      }),
    !0
  )
}
function ng(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint} */ n, /** @type {number} */ a, /** @type {DuelTypes.Marker|null} */ i) {
  let mind = enemy.mind
  return mind.stage === 'transit' && mind.transit?.stage === 'run'
    ? i?.heavy || a >= 48
      ? {
          interruptSeconds: 0.62,
          bonus: 1.25,
        }
      : null
    : mind.stage === 'hunt' && mind.mirrorPursuit?.burst && (i?.heavy || a >= 48)
      ? {
          interruptSeconds: 0.58,
          bonus: 1.25,
        }
      : null
}
function ig(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ target) {
  let mind = actor.mind,
    transit = /** @type {DuelTypes.Transit} */ (mind.transit),
    { run, entry, side, start, target: l } = transit,
    u = (/** @type {string} */ cue, /** @type {number} */ pane) =>
      battle2.emit('morrow', actor, actor.x, 0, actor.z, {
        cue,
        pane,
      })
  if (mind.phase >= 2 || mind.targetPhase >= 2)
    return ((transit.aborted = 'inversion'), Yc(actor, target, battle2.rules.ring), Ga(actor, target), !0)
  !transit.burstEmitted && transit.stage === 'run' && ((transit.burstEmitted = !0), u('mirrorBurst', entry))
  let f = (transit.time += battle2.tick) - run
  if (f < 0) {
    if (!en(mind, entry) || !en(mind, transit.exit)) return ((transit.aborted = 'lostPane'), Ga(actor, target), !0)
    let z = (transit.progress = clamp(transit.time / run)),
      P = transit.gap ?? distanceXZ(start, l),
      b = transit.dashDur ?? run,
      T = transit.dashDist ?? P,
      C = transit.dashScale ?? 1,
      S = transit.time <= b,
      _ = S ? Math.min(T, Xc(transit.time) * C) : Math.min(P, T + (transit.time - b) * j2),
      fraction = P > 1e-4 ? clamp(_ / P) : 1,
      unit = {
        x: lerp(start.x, l.x, fraction),
        z: lerp(start.z, l.z, fraction),
      }
    clampToRing(unit, battle2.rules.ring)
    let R = actor.radius + target.radius + 0.02,
      F = P > 1e-4 ? (l.x - start.x) / P : sinAngle(l.yaw),
      D = P > 1e-4 ? (l.z - start.z) / P : cosAngle(l.yaw)
    if (!Kc(actor.x, actor.z, unit.x, unit.z, target.x, target.z, R, F, D)) return ((transit.aborted = 'blocked'), Ga(actor, target), !0)
    ;((actor.x = unit.x), (actor.z = unit.z))
    let I = P > 1e-4 ? yawTo(start, l) : l.yaw,
      G = I + shortestAngleDelta(I, l.yaw) * smoothStep01((z - 0.72) / 0.28),
      H = transit.time <= 0.1 ? 22 : 11
    return (
      (actor.yaw += clamp(shortestAngleDelta(actor.yaw, G), -H * battle2.tick, H * battle2.tick)),
      S || run - b < 0.15
        ? setAnimationClip(actor, Oa.clip, Math.min(Oa.end, time4 + transit.time))
        : advanceLoopingClip(actor, 'run_combat_fast_loop', battle2.tick),
      (actor.trail = run - transit.time > 0.12 ? 1 : 0),
      !1
    )
  }
  let { through, floor, end } = xi(side)
  if (transit.stage === 'run' && !en(mind, entry)) return ((transit.aborted = 'lostPane'), Ga(actor, target), !0)
  let stage = f < through ? 'enter' : f < through + Nc ? 'through' : f < floor + Nc ? 'exit' : 'land'
  if (!en(mind, transit.exit))
    if (stage === 'enter' || stage === 'through') {
      let exit = ag(mind, entry, target)
      if (en(mind, exit)) transit.exit = exit
      else if (en(mind, entry)) transit.exit = entry
      else
        return ((transit.aborted = 'lostPane'), clampToRing(actor, battle2.rules.ring), Yc(actor, target, battle2.rules.ring), Ga(actor, target), !0)
    } else
      return ((transit.aborted = 'lostPane'), clampToRing(actor, battle2.rules.ring), Yc(actor, target, battle2.rules.ring), Ga(actor, target), !0)
  let exit2 = transit.exit,
    x = stage === 'through' ? through : f - (stage === 'enter' ? 0 : Nc),
    { clip, forward } = xi(side, x),
    M = Pf(stage === 'enter' || stage === 'through' ? entry : exit2, side, forward)
  ;(Object.assign(actor, M),
    clampToRing(actor, battle2.rules.ring),
    stage === 'land' && Yc(actor, target, battle2.rules.ring),
    setAnimationClip(actor, clip, Math.min(x, end)))
  let progress = (transit.progress = clamp(
    stage === 'enter'
      ? x / through
      : stage === 'through'
        ? (f - through) / Nc
        : stage === 'exit'
          ? (x - through) / (floor - through)
          : (x - floor) / (end - floor),
  ))
  if (
    (transit.stage !== stage &&
      ((transit.stage = stage),
      stage === 'enter'
        ? ((transit.locked = target.locked),
          (transit.lockCleared = !0),
          (actor.present = actor.solid = !1),
          (target.target = null),
          (target.locked = !1))
        : stage === 'through'
          ? u('ingress', entry)
          : stage === 'exit'
            ? u('egress', exit2)
            : (u('step', exit2),
              (actor.present = actor.solid = !0),
              transit.lockCleared && ((target.target = actor.id), (target.locked = transit.locked), (transit.lockCleared = !1)))),
    (actor.opacity =
      stage === 'enter'
        ? 1 - smoothStep01((progress - 0.69) / 0.31)
        : stage === 'through'
          ? 0
          : stage === 'exit'
            ? smoothStep01(progress / 0.32)
            : 1),
    stage === 'land')
  ) {
    let yaw = yawTo(actor, target)
    actor.yaw += shortestAngleDelta(actor.yaw, yaw) * smoothStep01(progress)
  }
  return x >= end
}
function hk(/** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {number} */ n) {
  let yaw = yawTo(origin, target),
    tactics = origin.mind.tactics,
    r = tactics.vx ?? 0,
    o = tactics.vz ?? 0,
    s = r * cosAngle(yaw) - o * sinAngle(yaw),
    c = r * sinAngle(yaw) + o * cosAngle(yaw),
    l = c < -1 ? 0.12 : 0.22,
    u = c < -1 ? 0.16 : 0.26
  return yaw + clamp(atan2Angle(s * l, Math.max(2.4, n)), -u, u)
}
function Sf(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target) {
  let distance = distanceXZ(origin, target),
    yaw = yawTo(origin, target),
    r = kt(origin.x, origin.z, yaw, battle2.rules.ring),
    leadAim = hk(origin, target, distance)
  return distance <= 2.65 || (distance <= 3.6 && r < 2.25)
    ? {
        move: pk,
        kind: 'strike',
        options: {
          source: 'closeCarry',
          role: 'mirrorExit',
          reason: 'mirrorExitCloseCut',
          leadAim,
        },
      }
    : distance <= Math.min(5.55, r + 1.65) && r >= 2.25
      ? {
          move: dk,
          kind: 'strike',
          options: {
            source: 'closeCarry',
            role: 'mirrorExit',
            reason: 'mirrorExitCut',
            leadAim,
          },
        }
      : null
}
function rg(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Transit} */ a) {
  let mind = origin.mind
  if (
    !a ||
    a.aborted ||
    mind.phase >= 2 ||
    mind.targetPhase >= 2 ||
    mind.final ||
    mind.decision ||
    origin.health <= origin.floor ||
    !target.alive
  )
    return null
  turnTowards(origin, target)
  let r = Sf(t, origin, target)
  return (
    r ||
    (distanceXZ(origin, target) <= 14.5
      ? ((mind.mirrorPursuit = {
          until: origin.clock + fk,
          entry: a.entry,
          exit: a.exit,
          dashed: !1,
          burst: null,
        }),
        {
          pursue: !0,
        })
      : null)
  )
}
function og(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    mirrorPursuit = mind.mirrorPursuit
  if (!mirrorPursuit) return null
  if (
    origin.clock >= mirrorPursuit.until ||
    origin.health <= origin.floor ||
    !target.alive ||
    origin.stun > 0 ||
    mind.phase >= 2 ||
    mind.targetPhase >= 2 ||
    mind.final ||
    mind.decision ||
    mind.combo?.active
  )
    return ((mind.mirrorPursuit = null), rt(mind.tactics), (mind.wait = Math.max(mind.wait, origin.clock + 0.24)), null)
  let distance = distanceXZ(origin, target),
    yaw = yawTo(origin, target),
    s = origin.radius + target.radius + 0.02
  if (mirrorPursuit.burst) {
    let burst = mirrorPursuit.burst
    burst.time += battle2.tick
    let l = Math.min(burst.dist, Xc(burst.time) * burst.scale),
      unit = {
        x: burst.startX + sinAngle(burst.yaw) * l,
        z: burst.startZ + cosAngle(burst.yaw) * l,
      }
    clampToRing(unit, battle2.rules.ring)
    let f = !Kc(origin.x, origin.z, unit.x, unit.z, target.x, target.z, s, sinAngle(burst.yaw), cosAngle(burst.yaw))
    ;(f || ((origin.x = unit.x), (origin.z = unit.z)),
      setAnimationClip(origin, Oa.clip, Math.min(Oa.end, time4 + burst.time)),
      (origin.trail = 1))
    let distance3 = distanceXZ(origin, target)
    if (burst.time >= burst.dur || f || (burst.time >= 0.1 && distance3 <= 5.25)) {
      ;((mirrorPursuit.burst = null), (origin.trail = 0))
      let p = Sf(battle2, origin, target)
      if (p && Math.abs(shortestAngleDelta(origin.yaw, yawTo(origin, target))) <= 0.95)
        return ((mind.mirrorPursuit = null), rt(mind.tactics), p)
      if (f)
        return ((mind.mirrorPursuit = null), rt(mind.tactics), (mind.wait = Math.max(mind.wait, origin.clock + 0.32)), null)
    }
    return {
      pursuing: !0,
    }
  }
  if (
    ((origin.yaw += clamp(shortestAngleDelta(origin.yaw, yaw), -14 * battle2.tick, 14 * battle2.tick)),
    Math.abs(shortestAngleDelta(origin.yaw, yaw)) <= 0.72)
  ) {
    let c = Sf(battle2, origin, target)
    if (c) return ((mind.mirrorPursuit = null), rt(mind.tactics), c)
  }
  if (!mirrorPursuit.dashed && distance > 5 && Math.abs(shortestAngleDelta(origin.yaw, yaw)) <= 0.62) {
    let c = kt(origin.x, origin.z, yaw, battle2.rules.ring),
      l = Math.min(Q2, c - origin.radius, Math.max(2.6, distance - 3.6))
    if (l >= 2) {
      let u = origin.x + sinAngle(yaw) * l,
        f = origin.z + cosAngle(yaw) * l
      if (
        lengthXZ(u, f) <= battle2.rules.ring - origin.radius &&
        Kc(origin.x, origin.z, u, f, target.x, target.z, s, sinAngle(yaw), cosAngle(yaw))
      ) {
        let d = Math.max(eg, tg(l)),
          p = Xc(d)
        return (
          (mirrorPursuit.dashed = !0),
          (mirrorPursuit.burst = {
            startX: origin.x,
            startZ: origin.z,
            yaw,
            dist: l,
            dur: d,
            scale: p > 1e-4 ? Math.min(1, l / p) : 0,
            time: 0,
          }),
          setAnimationClip(origin, Oa.clip, time4),
          {
            pursuing: !0,
          }
        )
      }
    }
  }
  return (
    moveWithinArena(battle2, origin, yaw, Math.min(uk * battle2.tick, Math.max(0, distance - 1.75))),
    advanceLoopingClip(origin, 'run_combat_fast_loop', battle2.tick),
    {
      pursuing: !0,
    }
  )
}
function sg(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint} */ n, /** @type {number} */ pane) {
  let mind = enemy.mind,
    site = Cs(enemy, n, pane),
    { x: o, z: s } = site,
    { move } = /** @type {{move:DuelTypes.Recording}} */ (mind.panes[pane]),
    delay = {
      easy: 68,
      hard: 54,
      nightmare: 44,
    }[battle2.rules.tier]
  ;((mind.cast = /** @type {DuelTypes.Cast} */ ({
    move,
    pane,
    site,
    delay,
    hits: move.hits,
    index: 0,
    frames: move.frames.length,
    next: 0,
    landed: !1,
    hitsLanded: 0,
    outcome: null,
    launched: !1,
  })),
    (mind.nextPane = (pane + 1) % Ye),
    (mind.fragmentAt =
      enemy.clock +
      {
        easy: 9,
        hard: 7,
        nightmare: 5.6,
      }[battle2.rules.tier]),
    (mind.fragment = mind.warning =
      {
        kind: 'copy',
        ...site,
        progress: 0,
        locked: !1,
        reach: 0,
        halfAngle: 0,
        travel: 0,
        echo: {},
      }),
    battle2.emit('morrow', enemy, o, 2.6, s, {
      cue: 'recall',
      pane,
      site,
    }),
    Af(enemy, n, -delay))
}
function Af(/** @type {DuelTypes.Morrow} */ actor, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {number} */ n) {
  let { cast, fragment } = /** @type {DuelTypes.ActiveFragment} */ (actor.mind),
    { move, hits, next, delay, frames } = cast,
    hit = hits[0],
    fraction = clamp((n + delay) / (hit.frame + delay))
  if ((fragment.locked || ((fragment.yaw = yawTo(fragment, target)), (fragment.travel = distanceXZ(fragment, target)), (fragment.locked = fraction >= 0.52)), hits[next])) {
    let x = hits[next - 1]?.frame ?? -delay
    fragment.progress = clamp((n - x) / (hits[next].frame - x))
    let { reach, heavy } = hits[next],
      w = reach > 6 ? 1.12 : heavy ? 1.98 : 1.52
    ;((fragment.halfAngle = atan2Angle(w, Math.max(5, fragment.travel))),
      (fragment.reach = Math.min(27, fragment.travel + (reach > 6 ? 6 : 2.1))))
  }
  let frame2 = move.frames[Math.max(0, n)],
    p = hit.reach > 6 ? 0 : smoothStep01((fraction - 0.55) / 0.45),
    h = 0.48 + p * Math.max(0, fragment.travel - 1.85)
  Object.assign(fragment.echo, frame2, {
    x: fragment.x + h * sinAngle(fragment.yaw),
    z: fragment.z + h * cosAngle(fragment.yaw),
    yaw: fragment.yaw,
    y: frame2.y + (1 - p) * 1.58,
    weapon: move.weapon,
    secondary: move.secondary,
    opacity: 0.96 * smoothStep01(fraction * 5) * clamp((frames - n) / 9, 0.35, 1),
  })
  let time = 1 + (n - hit.frame) / 60,
    { flourish } = za
  time < 0
    ? setAnimationClip(actor, Ve.idle, (delay + n) / 60, !0)
    : time < flourish.end
      ? setAnimationClip(actor, flourish.clip, time)
      : setAnimationClip(actor, Ve.idle, time - flourish.end, !0)
}
function Pi(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ e, /** @type {string} */ cue, /** @type {{pane:number;site?:IdleTypes.PlanarPoint}} */ a) {
  let site = a.site ?? mirrorPaneCenter(a.pane)
  battle2.emit('morrow', e, site.x, 1, site.z, {
    cue,
    pane: a.pane,
    site,
  })
}
var cg = {
  fists: 3.8,
  'dual-swords': 3.9,
  'sword-shield': 4,
  'gun-sword': 4.1,
  nodachi: 4.35,
  gunner: 4.15,
  spear: 4.3,
  bow: 4.45,
  scythe: 4.5,
  greatsword: 4.55,
  hammer: 4.65,
  staff: 4.7,
}
function mk(/** @type {IdleTypes.PlanarPoint} */ target, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {DuelTypes.Recording} */ move, /** @type {number} */ lock2, /** @type {number} */ i, /** @type {number} */ r) {
  let o = Math.max(cg[move.weapon] ?? 4.2, move.paired ? (cg[/** @type {NonNullable<typeof move.secondary>} */ (move.secondary)] ?? 4.2) : 0),
    yaw = yawTo(origin, target),
    /** @type {DuelTypes.MirrorSite} */ site = /** @type {DuelTypes.MirrorSite} */ ({
      pane: move.pane,
      x: target.x + 0.92 * sinAngle(yaw) + 1.85 * cosAngle(yaw),
      z: target.z + 0.92 * cosAngle(yaw) - 1.85 * sinAngle(yaw),
    })
  ;(clampToRing(site, outerRadius), (site.yaw = yawTo(site, origin)))
  let l = Math.max(0, Math.round(i / r) - move.hits[0].frame),
    beats = new Set(move.hits.map((hit) => hit.frame)).size
  return {
    pane: move.pane,
    site,
    move,
    delay: l,
    beats,
    landed: 0,
    index: 0,
    next: 0,
    x: origin.x,
    z: origin.z,
    radius: o,
    lock: lock2,
    at: (l + move.hits[0].frame) * r,
    broken: !1,
    until: (l + /** @type {DuelTypes.Contact} */ (move.hits.at(-1)).frame) * r,
  }
}
function vk(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Theft} */ e) {
  if (t.repeats < 2 || !t.side) return null
  let move = t.memory.findLast((a) => vt(t, a) && a.pane !== e.pane)
  return move
    ? {
        pane: move.pane,
        move,
        side: t.side,
        radius: 1.43,
        lock: e.lock,
        at: e.at + 0.45,
        broken: !1,
      }
    : null
}

export { G2, O2, U2, $2, zf, H2, V2, N2, en, Ga, Tf, ng, ig, rg, og, sg, Af, Pi, mk, vk }
