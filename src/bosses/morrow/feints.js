// 假动作、侧步、换招与延迟横扫。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import {
  clampToRing,
  setAnimationClip,
  sinAngle,
  cosAngle,
  atan2Angle,
  clamp,
  lerp,
  lengthXZ,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { vt } from './mirror-panes.js'
import { rt, Vt, ha, ya } from './prediction.js'
import { ma, rv, ov, move3, moonArc } from './clinch.js'
import { $r } from './signature.js'
import { budgetCap, tr, x2, $y, Hy, y2, yf, vf, ar, ji, b2, Jo, wf, Wa, Kr, Xy, Ky, Zy, Jy, gf } from './followups.js'

function Qy(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {string} */ a, /** @type {DuelTypes.Selection} */ i) {
  let mind = origin.mind,
    tick = battle2.tick,
    distance = distanceXZ(origin, target),
    yaw = yawTo(origin, target),
    ring = battle2.rules.ring,
    u = ma(battle2, origin),
    f = []
  if (distance <= 4.1) {
    let p = Math.round(0.36 / tick),
      h = Math.round(i.sweep.at / tick),
      position = gf(origin, yaw, distance, 2.07, 0.36, tick, ring)
    f.push({
      id: 'feintDelay',
      steps: ['feint', 'wait', 'strike'],
      costCharges: 0,
      waitTicks: 28,
      contactTick: 28 + p + h,
      exposedUntil: 28,
      reach: i.sweep.reach,
      halfAngle: 0.96,
      power: 52,
      recoverySec: 0.78,
      commitYaw: yaw,
      endX: position.x,
      endZ: position.z,
      pane: -1,
    })
  }
  if (u && distance <= 4.8) {
    let p = Math.round(0.28 / tick),
      h = Math.round(i.pursuit.at / tick)
    for (let side of [1, -1]) {
      let step = Jy(battle2, origin, target, side)
      if (!step) continue
      let unit = {
        x: target.x - cosAngle(yaw) * side * 3.15,
        z: target.z + sinAngle(yaw) * side * 3.15,
      }
      clampToRing(unit, ring - 0.4)
      let g = Math.abs(yf(step.endX - origin.x, step.endZ - origin.z, yaw))
      f.push({
        id: side > 0 ? 'stepRightCatch' : 'stepLeftCatch',
        steps: ['step', 'strike'],
        side,
        step,
        costCharges: 1,
        waitTicks: 0,
        contactTick: step.frames + p + h,
        exposedUntil: 6,
        slipClear: g,
        reach: i.pursuit.reach,
        halfAngle: 0.82,
        power: 46,
        recoverySec: 0.78,
        commitYaw: yawTo(
          {
            x: step.endX,
            z: step.endZ,
          },
          unit,
        ),
        endX: step.endX,
        endZ: step.endZ,
        pane: -1,
      })
    }
  }
  if (u && distance <= 3.7) {
    let p = Math.round(0.28 / tick),
      h = Math.round(i.quick.at / tick)
    f.push({
      id: 'wardCounter',
      steps: ['ward', 'strike'],
      costCharges: 1,
      waitTicks: 0,
      wardStart: 3,
      wardEnd: 18,
      contactTick: 22 + p + h,
      exposedUntil: 3,
      reach: i.quick.reach,
      halfAngle: 0.96,
      power: 43,
      recoverySec: 0.78,
      commitYaw: yaw,
      endX: origin.x,
      endZ: origin.z,
      pane: -1,
    })
  }
  if (distance <= 5.4) {
    let fraction = clamp(distance - 1.62, 0, 2.4),
      unit2 = {
        x: origin.x + sinAngle(yaw) * fraction,
        z: origin.z + cosAngle(yaw) * fraction,
      }
    clampToRing(unit2, ring - 0.4)
    let m = Math.round(0.3 / tick),
      v = Math.round(move3.at / tick)
    f.push({
      id: 'lungeBackCatch',
      steps: ['wait', 'strike'],
      costCharges: 0,
      waitTicks: 10,
      contactTick: 10 + m + v,
      exposedUntil: 14,
      reach: move3.reach,
      halfAngle: 0.96,
      power: 46,
      recoverySec: 0.76,
      commitYaw: yaw,
      endX: unit2.x,
      endZ: unit2.z,
      pane: -1,
    })
  }
  let d = Zy(mind, a, distance)
  if (d) {
    let hit = d.hits[0],
      h = Math.round(0.84 / tick),
      position2 =
        hit.reach > 6
          ? {
              x: origin.x,
              z: origin.z,
            }
          : gf(origin, yaw, distance, 1.86, 0.84, tick, ring)
    f.push({
      id: 'switchBreak',
      steps: ['switch', 'strike'],
      copy: d,
      costCharges: 0,
      waitTicks: 6,
      contactTick: 6 + h + hit.frame,
      exposedUntil: 16,
      reach: hit.reach,
      halfAngle: hit.reach > 6 ? atan2Angle(1.45, hit.reach) : 0.96,
      ranged: hit.reach > 6,
      airborne: !!(d.airborne || d.air),
      power: hit.heavy ? 54 : 43,
      recoverySec: 0.82,
      commitYaw: yaw,
      endX: position2.x,
      endZ: position2.z,
      pane: d.pane ?? -1,
    })
  }
  if (distance <= 3.85) {
    let p = Math.round(0.38 / tick),
      h = Math.round(i.sweep.at / tick),
      position3 = gf(origin, yaw, distance, 2.07, 0.38, tick, ring)
    f.push({
      id: 'delayedSweep',
      steps: ['wait', 'strike'],
      costCharges: 0,
      waitTicks: 14,
      contactTick: 14 + p + h,
      exposedUntil: 18,
      reach: i.sweep.reach,
      halfAngle: 1.65,
      power: 54,
      recoverySec: 0.84,
      commitYaw: yaw,
      endX: position3.x,
      endZ: position3.z,
      pane: -1,
    })
  }
  return f
}
function xf(/** @type {DuelTypes.PredictionContext} */ t, /** @type {string} */ e, /** @type {number} */ n) {
  let baseContactTicks = t.baseContactTicks,
    unit = {
      x: t.px,
      z: t.pz,
      y: 0,
      parrying: !1,
      evading: !1,
    }
  if (e === 'parry') {
    let r = Math.max(8, baseContactTicks - 5)
    unit.parrying = n >= r && n <= r + Hy
  } else if (e === 'evadeRight' || e === 'evadeLeft') {
    let r = e === 'evadeRight' ? 1 : -1,
      o = Math.max(6, Math.min(baseContactTicks, n) - 9),
      fraction = clamp((n - o) / 19)
    ;((unit.x += -cosAngle(t.toPlayer) * r * 3.6 * fraction),
      (unit.z += sinAngle(t.toPlayer) * r * 3.6 * fraction),
      clampToRing(unit, t.ring),
      (unit.evading = n >= o && n <= o + 13))
  } else if (e === 'evadeBack') {
    let r = Math.max(4, baseContactTicks - 20),
      o = Math.min(2.65, (Math.max(0, n - r) * 4.45) / 60)
    ;((unit.x += sinAngle(t.toPlayer) * o), (unit.z += cosAngle(t.toPlayer) * o), clampToRing(unit, t.ring))
  } else if (e === 'evadeAir') {
    let r = Math.max(4, baseContactTicks - 16),
      o = (n - r) / 34
    o > 0 && o < 1 && (unit.y = 7.8 * o * (1 - o))
  } else if (e === 'counterAttack') {
    let r = Math.min(Math.max(0, t.gap - 2.1), 0.65)
    ;((unit.x -= sinAngle(t.toPlayer) * r), (unit.z -= cosAngle(t.toPlayer) * r), clampToRing(unit, t.ring))
  }
  return unit
}
function jy(/** @type {DuelTypes.PredictionContext} */ t, /** @type {ReturnType<typeof Qy>[number]} */ e, /** @type {string} */ n) {
  let a = !1,
    i = !1,
    r = !1,
    o = 0
  if (n === 'counterAttack') {
    let x = t.gap <= t.playerRange + 0.75
    if (e.wardEnd != null) {
      if (x && 16 >= e.wardStart && 16 <= e.wardEnd) {
        let y = xf(t, n, e.contactTick)
        a = vf(
          {
            x: e.endX,
            z: e.endZ,
          },
          e.commitYaw,
          e.reach,
          e.halfAngle,
          y,
        )
      }
    } else if (e.slipClear != null) {
      if (!(e.slipClear >= 1.02) && x) ((r = !0), (o = 46))
      else {
        let y = xf(t, n, e.contactTick)
        a = vf(
          {
            x: e.endX,
            z: e.endZ,
          },
          e.commitYaw,
          e.reach,
          e.halfAngle,
          y,
        )
      }
    } else x && e.exposedUntil >= 16 && ((r = !0), (o = 48))
  } else if (e.wardEnd == null) {
    let v = xf(t, n, e.contactTick),
      x = vf(
        {
          x: e.endX,
          z: e.endZ,
        },
        e.commitYaw,
        e.reach,
        e.halfAngle,
        v,
      ),
      g = !e.airborne && v.y > 1.48
    x && !g && (v.parrying ? (i = !0) : v.evading || (a = !0))
  }
  let damage = a ? e.power * 0.68 : 0,
    safety = -o * 0.95,
    l = t.ring - lengthXZ(e.endX, e.endZ),
    distance = lengthXZ(e.endX - t.px, e.endZ - t.pz),
    position = Math.min(3, l) * 1.4 - Math.abs(distance - 2.35) * 1.35 + (l < 1.3 ? -6 : 0),
    cost = -(e.costCharges ? (t.charges <= 1 ? 11.5 : 4.8) : 0) - (e.pane >= 0 ? 1.8 : 0),
    recovery = a ? -e.recoverySec * 2.5 : -e.recoverySec * 15.5,
    h = 1 + Math.min(1, t.punishes * 0.28),
    counterRisk = r ? -22 * h : i ? -25 * h : a ? 0 : -10.5 * h
  return {
    total: damage + safety + position + cost + recovery + counterRisk,
    damage,
    safety,
    position,
    cost,
    recovery,
    counterRisk,
  }
}
function P2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {string} */ attackKey, /** @type {DuelTypes.Solution} */ i, /** @type {DuelTypes.Selection} */ r) {
  let mind = origin.mind,
    adapt = mind.adapt
  if (!i || i.seen < 2) return null
  let c = null,
    evidenceCount = 0
  for (let y of tr) {
    if (Kr(i, y, origin.clock)) continue
    let w = i.counts[y] ?? 0
    w > evidenceCount && ((evidenceCount = w), (c = y))
  }
  if (!c || evidenceCount < 2) return null
  let /** @type {Record<string,number>} */ u = Ky(origin, i),
    f = Qy(battle2, origin, target, attackKey, r)
  if (!f.length) return null
  let d = {
      ring: battle2.rules.ring,
      gap: distanceXZ(origin, target),
      toPlayer: yawTo(origin, target),
      px: target.x,
      pz: target.z,
      charges: mind.duelist.charges,
      punishes: i.punishes,
      baseContactTicks: i.baseContactTicks || 46,
      playerRange: mind.tactics.range || 2.8,
    },
    p = 0,
    h = []
  for (let candidate of f) {
    let score = {
      total: 0,
      damage: 0,
      safety: 0,
      position: 0,
      cost: 0,
      recovery: 0,
      counterRisk: 0,
    }
    for (let M of tr) {
      if (p >= budgetCap) break
      p++
      let k = jy(d, candidate, M),
        z = u[M]
      ;((score.total += z * k.total),
        (score.damage += z * k.damage),
        (score.safety += z * k.safety),
        (score.position += z * k.position),
        (score.cost += z * k.cost),
        (score.recovery += z * k.recovery),
        (score.counterRisk += z * k.counterRisk))
    }
    h.push({
      candidate,
      score,
    })
  }
  ;(h.sort((y, w) => w.score.total - y.score.total), (adapt.budget = p))
  let m = h[0],
    v = h[1] ?? null,
    x = (/** @type {number} */ y) => Math.round(y * 100) / 100,
    g = {
      tick: origin.ticks,
      attackKey,
      targetReply: c,
      evidenceCount,
      confidence: Math.round(u[c] * 1e3) / 1e3,
      budgetUsed: p,
      budgetCap,
      chosenPlan: m.candidate.id,
      chosenScore: x(m.score.total),
      runnerUpPlan: v?.candidate.id ?? null,
      runnerUpScore: v ? x(v.score.total) : null,
      factors: {
        damage: x(m.score.damage),
        safety: x(m.score.safety),
        position: x(m.score.position),
        cost: x(m.score.cost),
        recovery: x(m.score.recovery),
        counterRisk: x(m.score.counterRisk),
      },
      candidates: h.map((y) => ({
        id: y.candidate.id,
        total: x(y.score.total),
      })),
    }
  return (
    (adapt.lastDecision = g),
    m.score.total < $y
      ? null
      : {
          candidate: m.candidate,
          decision: g,
          topReply: c,
        }
  )
}
function w2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {string} */ a, /** @type {DuelTypes.Selection} */ i) {
  return P2(t, enemy, n, a, enemy.mind.adapt.solutions[a], i)
}
function kf(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Pattern | null} */ a, /** @type {DuelTypes.Selection} */ i) {
  let mind = origin.mind,
    tactics = mind.tactics,
    adapt = mind.adapt
  if (
    !adapt ||
    ar(origin, battle2) ||
    adapt.active ||
    mind.combo?.active ||
    mind.mindgame?.active ||
    mind.arena?.active ||
    mind.chain ||
    mind.routePane >= 0 ||
    mind.practiceExecution ||
    mind.bladePlan?.practice ||
    origin.stun > 0 ||
    origin.clock < mind.openUntil ||
    origin.clock < mind.wait ||
    origin.clock < adapt.cooldownUntil ||
    tactics.bait ||
    (mind.splits < mind.phase && origin.clock >= mind.deadline) ||
    ya(battle2, origin, target)
  )
    return null
  let mindgame = mind.mindgame
  if (mindgame?.respectPending || $r(origin, battle2.rules.tier) || (mindgame?.bait && mindgame.bait.rushes >= 2 && origin.clock >= mindgame.bait.at))
    return null
  let l = Jo(a),
    attackKey = l && l !== 'counter' ? l : null,
    f = attackKey ? w2(battle2, origin, target, attackKey, i) : null
  if (!f) {
    let m = null,
      v = 0
    for (let [x, g] of Object.entries(adapt.solutions)) {
      if (x === attackKey || x === 'counter' || g.seen < 2 || origin.ticks - g.lastTick > 1200) continue
      let y = 0
      for (let w of tr) !Kr(g, w, origin.clock) && (g.counts[w] ?? 0) > y && (y = g.counts[w])
      y >= 2 && y > v && ((v = y), (m = x))
    }
    m && ((f = w2(battle2, origin, target, m, i)), f && (attackKey = m))
  }
  let d = !1
  if (!f && attackKey && ha(origin, target)) {
    let m = (adapt.recent ?? []).filter((y) => origin.ticks - y.tick <= y2),
      v = m.at(-1),
      streakReply = v && (v.reply === 'evadeLeft' || v.reply === 'evadeRight') ? v.reply : null,
      solution = adapt.solutions[attackKey]
    if (streakReply && !Xy(adapt, streakReply, origin.clock) && !(solution && Kr(solution, streakReply, origin.clock))) {
      let y = streakReply === 'evadeLeft' ? 'evadeRight' : 'evadeLeft',
        streak = 0,
        M = 0,
        k = 0,
        set = new Set()
      for (let index = m.length - 1; index >= 0; index--) {
        let b = m[index]
        if (b.reply !== streakReply) break
        let solution2 = adapt.solutions[b.attackKey]
        if (solution2 && Kr(solution2, streakReply, origin.clock)) break
        ;(streak++, set.add(b.attackKey), b.contactTicks && ((M += b.contactTicks), k++))
      }
      if (streak >= 2 && set.size >= 2) {
        let /** @type {Record<string,number>} */ counts = {
            parry: 0,
            evadeLeft: 0,
            evadeRight: 0,
            evadeBack: 0,
            evadeAir: 0,
            counterAttack: 0,
          },
          seen = 0,
          punishes = 0
        for (let L of m) {
          if (L.reply === 'hit') continue
          let solution3 = adapt.solutions[L.attackKey]
          ;(solution3 && Kr(solution3, L.reply, origin.clock)) || (L.reply in counts && (counts[L.reply]++, seen++), L.punished && punishes++)
        }
        let count = counts[streakReply],
          count2 = counts[y],
          _ = 0
        for (let L of tr) L !== streakReply && counts[L] > _ && (_ = counts[L])
        if (count >= 2 && count > _ && count >= count2 * 2) {
          let L = {
            seen,
            counts,
            punishes,
            streakReply,
            streak,
            baseContactTicks: k ? Math.round(M / k) : (solution?.baseContactTicks ?? 46),
            abandoned: solution?.abandoned ?? {},
            lastTick: origin.ticks,
            decayTick: 0,
          }
          ;((f = P2(battle2, origin, target, attackKey, L, i)), f && (d = !0))
        }
      }
    }
  }
  if (!f) return null
  let { candidate, topReply } = f
  return (
    adapt.adaptations++,
    (adapt.active = {
      attackKey: /** @type {string} */ (attackKey),
      predictedReply: topReply,
      planId: candidate.id,
      steps: candidate.steps,
      stage: candidate.steps[0],
      start: origin.ticks,
      deadline: origin.clock + 2.2,
      waitTicks: candidate.waitTicks,
      commitYaw: candidate.commitYaw,
      pane: candidate.pane,
      copySerial: candidate.copy?.serial ?? -1,
      lostPane: !1,
      struck: !1,
      side: candidate.side ?? 0,
      ...(d
        ? {
            pooled: !0,
          }
        : {}),
    }),
    ji(adapt),
    b2(battle2, origin, 'adapt', {
      attackKey,
      reply: topReply,
      plan: candidate.id,
    }),
    candidate.id === 'stepRightCatch' || candidate.id === 'stepLeftCatch'
      ? rv(battle2, origin, /** @type {DuelTypes.Step} */ (candidate.step), candidate.id, yawTo(origin, target))
        ? ((adapt.active.stage = 'step'),
          ji(adapt),
          {
            stage: 'footwork',
          })
        : (Wa(origin, 'stepUnavailable'), null)
      : candidate.id === 'wardCounter'
        ? ov(battle2, origin, tactics.side || 1, candidate.id)
          ? ((adapt.active.stage = 'ward'),
            ji(adapt),
            {
              stage: 'ward',
            })
          : (Wa(origin, 'wardUnavailable'), null)
        : (rt(tactics),
          {
            stage: 'adapt',
          })
  )
}
function er(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Adaptation} */ n, /** @type {string} */ reason, i = !0) {
  let mind = enemy.mind,
    adapt = mind.adapt,
    s = wf(adapt, n.attackKey),
    c = s.abandoned[n.predictedReply]
  if (
    ((s.abandoned[n.predictedReply] = {
      until: enemy.clock + x2,
      fails: (c?.fails ?? 0) + 1,
    }),
    (s.counts[n.predictedReply] = 0),
    n.predictedReply === 'counterAttack' && (s.punishes = 0),
    s.streakReply === n.predictedReply && ((s.streak = 0), (s.streakReply = null)),
    n.pooled || n.predictedReply === 'evadeLeft' || n.predictedReply === 'evadeRight')
  ) {
    let l = (adapt.pooledAbandoned ??= {}),
      u = l[n.predictedReply]
    ;((l[n.predictedReply] = {
      until: enemy.clock + x2,
      fails: (u?.fails ?? 0) + 1,
    }),
      adapt.recent && (adapt.recent.length = 0))
  }
  ;(adapt.failures++,
    (adapt.cooldownUntil = Math.max(adapt.cooldownUntil, enemy.clock + 4.2)),
    Wa(enemy, reason),
    b2(t, enemy, 'adaptFailed', {
      attackKey: n.attackKey,
      reply: n.predictedReply,
      plan: n.planId,
      reason,
    }),
    i &&
      ((mind.openUntil = Math.max(mind.openUntil, enemy.clock + 0.78)),
      (mind.wait = Math.max(mind.wait, enemy.clock + 0.84)),
      (mind.tactics.intent = 'watch'),
      (mind.chain = null)))
}
function ek(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Adaptation} */ e, /** @type {DuelTypes.Selection} */ n) {
  if (e.planId === 'feintDelay')
    return {
      ...n.sweep,
      power: 52,
      halfAngle: 0.96,
      responseLead: 0.36,
      adapt: e.planId,
    }
  if (e.planId === 'lungeBackCatch')
    return {
      ...move3,
      power: 46,
      responseLead: 0.3,
      adapt: e.planId,
    }
  if (e.planId === 'delayedSweep')
    return {
      ...n.sweep,
      id: 'sweep',
      halfAngle: 1.65,
      power: 54,
      responseLead: 0.38,
      adapt: e.planId,
    }
  if (e.planId === 'switchBreak') {
    let a = t.memory.find((i) => i.serial === e.copySerial && vt(t, i))
    return a
      ? {
          ...a,
          adapt: e.planId,
        }
      : null
  }
  return {
    ...n.pursuit,
    power: 46,
    responseLead: 0.28,
    adapt: e.planId,
  }
}
function T2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Selection} */ a) {
  let mind = actor.mind,
    adapt = mind.adapt,
    o = adapt?.active
  if (!o || ar(actor, t) || actor.health <= actor.floor)
    return (
      Wa(actor, 'aborted'),
      {
        stage: 'hunt',
      }
    )
  if (o.lostPane || (o.pane >= 0 && mind.panes[o.pane]?.broken))
    return (
      er(t, actor, o, 'lostPane', !0),
      {
        stage: 'hunt',
      }
    )
  if (o.struck || actor.clock >= o.deadline)
    return (
      er(t, actor, o, o.struck ? 'interrupted' : 'expired', !o.struck),
      {
        stage: 'hunt',
      }
    )
  Vt(actor, o.commitYaw, t.tick)
  let s = actor.ticks - o.start
  if (
    (o.planId === 'feintDelay'
      ? s < 8
        ? setAnimationClip(actor, 'combo_attack_01_02', Math.min(0.14, s * t.tick))
        : setAnimationClip(actor, 'parry_l', Math.min(0.23, (s - 8) * t.tick))
      : setAnimationClip(actor, 'parry_l', Math.min(0.24, s * t.tick)),
    s < o.waitTicks)
  )
    return null
  let move = ek(mind, o, a)
  if (!move)
    return (
      er(t, actor, o, 'lostPane', !0),
      {
        stage: 'hunt',
      }
    )
  let yaw = yawTo(actor, target)
  return (
    (o.commitYaw = yaw),
    (o.stage = 'strike'),
    ji(adapt),
    {
      move,
      kind: move.frames ? 'copy' : 'strike',
      leadAim: yaw,
    }
  )
}
function A2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.FootworkReply} */ a, /** @type {DuelTypes.Selection} */ i) {
  let mind = origin.mind,
    adapt = mind.adapt,
    s = adapt?.active
  if (!s || ar(origin, t)) return (Wa(origin, 'inactive'), null)
  if (a.ward) {
    if (a.met) {
      let yaw = yawTo(origin, target)
      return (
        (s.commitYaw = yaw),
        (s.stage = 'strike'),
        ji(adapt),
        a.counter
          ? {
              move: {
                ...i.riposte,
                ...a.counter,
                responseLead: 0.28,
                adapt: s.planId,
              },
              kind: 'counter',
              leadAim: yaw,
            }
          : {
              move: {
                ...i.quick,
                responseLead: 0.28,
                adapt: s.planId,
              },
              kind: 'strike',
              leadAim: yaw,
            }
      )
    }
    return (er(t, origin, s, 'predictionFailed', !0), null)
  }
  return a.blocked || s.struck
    ? (er(t, origin, s, a.blocked ? 'stepBlocked' : 'interrupted', !0), null)
    : ((s.stage = 'strike'),
      ji(adapt),
      {
        move: {
          ...i.pursuit,
          power: 46,
          halfAngle: 0.82,
          responseLead: 0.28,
          adapt: s.planId,
        },
        kind: 'strike',
        leadAim: s.commitYaw,
      })
}
function C2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy) {
  let adapt = enemy.mind.adapt,
    a = adapt?.active
  a && er(t, enemy, a, 'predictionFailed', !1)
}
function _2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {number} */ i) {
  let mind = origin.mind,
    adapt = mind.adapt,
    s = adapt?.active
  if (
    !s ||
    s.adjusted ||
    ar(origin, t) ||
    origin.stun > 0 ||
    t.result ||
    origin.health <= origin.floor ||
    mind.chain ||
    mind.fragment ||
    mind.blades ||
    (mind.splits < mind.phase && origin.clock >= mind.deadline) ||
    a.move?.adapt !== s.planId ||
    origin.y > 0.08 ||
    target.y > 0.45 ||
    a.move.air ||
    a.move.airborne ||
    (a.hits[0]?.reach ?? 0) > 6 ||
    a.hits.some((hit) => hit.bolt) ||
    (s.predictedReply !== 'evadeLeft' && s.predictedReply !== 'evadeRight') ||
    a.outcome === 'parried' ||
    a.landed ||
    a.next < a.hits.length
  )
    return null
  let c = /** @type {DuelTypes.Contact} */ (a.hits.at(-1)).frame + 4
  if (i !== c || i >= a.frames - 1) return null
  let l = !!a.escape && origin.clock - mind.tactics.lastRoll <= 0.85
  if ((a.outcome !== 'evaded' && !l) || !ha(origin, target)) return null
  let distance = distanceXZ(origin, target),
    move =
      distance <= 3.25
        ? {
            ...moonArc,
            responseLead: 0.28,
            adapt: s.planId,
          }
        : distance <= move3.reach
          ? {
              ...move3,
              responseLead: 0.28,
              adapt: s.planId,
            }
          : null
  if (!move) return null
  s.adjusted = !0
  let yaw = yawTo(origin, target)
  return (
    (s.commitYaw = yaw),
    {
      kind: 'cast',
      move,
      warnKind: 'strike',
      leadAim: yaw,
    }
  )
}
function Mf(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Cast} */ n) {
  let adapt = enemy.mind.adapt,
    i = adapt?.active
  i &&
    (n.landed
      ? (adapt.hits++,
        (adapt.cooldownUntil = Math.max(adapt.cooldownUntil, enemy.clock + 3.2)),
        adapt.recent && (adapt.recent.length = 0),
        Wa(enemy, 'counterHit'))
      : er(t, enemy, i, 'predictionFailed', !0))
}
var tk = 0.2,
  F2 = 22,
  ak = 1.812,
  Uc = [
    [0, 0.528],
    [0, 0.796],
    [0, 1.073],
    [0, 1.337],
    [0, 1.565],
    [0, 1.734],
    [0.338, 1.86],
    [0.714, 1.975],
    [1.075, 2.079],
    [1.42, 2.173],
    [1.75, 2.26],
    [2.065, 2.34],
  ],
  L2 = [0, 0.46, 0.916, 1.368, 1.814, 2.254, 2.689, 3.117, 3.538, 3.951, 4.357, 4.755, 5.143, 5.523, 5.893],
  maxDrive = 3.951,
  maxDrive2 = 5.523,
  nk = 1.15,
  ik = 24,
  Zr = 15,
  $c = 0.22,
  nr = {
    easy: {
      obsDelay: 10,
      kiteObs: 22,
      cooldown: 7.5,
      allowSlam: !0,
      leadSec: 0.24,
      strafeLeadSec: 0.46,
      slamMissRecovery: 0.78,
      landRecovery: 0.48,
    },
    hard: {
      obsDelay: 8,
      kiteObs: 18,
      cooldown: 6,
      allowSlam: !0,
      leadSec: 0.32,
      strafeLeadSec: 0.5,
      slamMissRecovery: 0.68,
      landRecovery: 0.4,
    },
    nightmare: {
      obsDelay: 6,
      kiteObs: 15,
      cooldown: 5,
      allowSlam: !0,
      leadSec: 0.38,
      strafeLeadSec: 0.54,
      slamMissRecovery: 0.62,
      landRecovery: 0.34,
    },
  },
  bf = (/** @type {import("../../core/progress.ts").Tier} */ t) => nr[t]?.cooldown ?? 6,
  rk = {
    id: 'airIntercept',
    clip: 'dash_air_attack',
    at: 0.3,
    length: 0.62,
    reach: 5.6,
    halfAngle: 0.52,
    responseLead: 0.2,
    airborne: !0,
    airPursuit: 'dash',
    maxDrive,
    knockback: 2.2,
    launch: 0.78,
    power: 38,
  },
  I2 = {
    id: 'airIntercept',
    clip: 'dash_air_attack',
    at: 13 / 30,
    length: 0.76,
    reach: 7.2,
    halfAngle: 0.48,
    responseLead: 0.2,
    airborne: !0,
    airPursuit: 'dash',
    maxDrive: maxDrive2,
    knockback: 2.2,
    launch: 0.78,
    power: 38,
  },
  ok = {
    id: 'airSlam',
    clip: 'attack_air_to_floor_02_loop',
    at: 0.28,
    length: 0.72,
    reach: 3.85,
    halfAngle: 1.05,
    responseLead: 0.42,
    airborne: !0,
    slam: !0,
    heavy: !0,
    airPursuit: 'slam',
    knockback: 4.8,
    power: 46,
    height: 2.25,
  }
/** @param {number} [n] */
function Qo(/** @type {number[] | number[][]} */ t, /** @type {number} */ e, /** @type {number | undefined} */ n) {
  let fraction = clamp(e * 30, 0, t.length - 1),
    i = Math.min(Math.floor(fraction), t.length - 2),
    from = n == null ? /** @type {number[]} */ (t)[i] : /** @type {number[][]} */ (t)[i][n],
    to3 = n == null ? /** @type {number[]} */ (t)[i + 1] : /** @type {number[][]} */ (t)[i + 1][n]
  return lerp(from, to3, fraction - i)
}
function R2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ position, /** @type {string} */ cue, /** @type {string} */ move) {
  battle2.emit('morrow', position, position.x, position.y, position.z, {
    cue,
    move,
  })
}
function jo(/** @type {DuelTypes.Mind['airPursuit']} */ t) {
  t.stage = t.active?.stage ?? null
}
function B2(/** @type {DuelTypes.Morrow} */ enemy) {
  let mind = enemy.mind
  return (
    !!mind.spar ||
    !!mind.aerial ||
    !!mind.final ||
    !!mind.decision ||
    !!mind.verdict ||
    !!mind.rehearsal ||
    !!mind.blades ||
    !!mind.execution ||
    !!mind.split ||
    !!mind.future ||
    !!mind.perfect ||
    !!mind.transit ||
    !!mind.fragment ||
    !!mind.practiceExecution ||
    !!mind.bladePlan?.practice
  )
}
function E2() {
  return {
    stage: null,
    cooldownUntil: 0,
    lastReason: null,
    count: 0,
    airTicks: 0,
    airPeakY: 0,
    airVy: 0,
    prevPlayerY: 0,
    lastAirTick: -999,
    recentJumps: [],
    kiteTicks: 0,
    rangedSpam: [],
    lastRangedStart: -1,
    strafeDir: 0,
    strafeTicks: 0,
    ultDrop: !1,
    active: null,
  }
}
function la(/** @type {DuelTypes.Morrow} */ enemy, lastReason = 'reset', /** @type {{cooldown?:number; groundImmediate?:boolean; scheduleLanding?:boolean} | null} */ fighter = null) {
  let mind = enemy.mind,
    airPursuit = mind.airPursuit
  if (!airPursuit) return
  airPursuit.ultDrop = !1
  let r = !!airPursuit.active || !!mind.cast?.move?.airPursuit
  if (
    (airPursuit.active && ((airPursuit.lastReason = lastReason), (airPursuit.active = null)),
    jo(airPursuit),
    mind.cast?.move?.airPursuit &&
      ((mind.cast = null), (mind.warning = null), mind.stage === 'cast' && (mind.stage = 'hunt')),
    r && mind.stage === 'airPursuit' && (mind.stage = 'hunt'),
    !!r)
  ) {
    if (
      (/** @type {number} */ (fighter?.cooldown) > 0 && (airPursuit.cooldownUntil = Math.max(airPursuit.cooldownUntil, enemy.clock + /** @type {{cooldown:number}} */ (fighter).cooldown)),
      fighter?.groundImmediate && enemy.y > 0)
    )
      enemy.y = 0
    else if (fighter?.scheduleLanding && enemy.y > 0.01 && !mind.landing) {
      let fraction = clamp(Math.sqrt(enemy.y / 14), 0.13, 0.4)
      ;((mind.landing = {
        y: enemy.y,
        length: fraction,
        since: enemy.clock,
      }),
        (mind.wait = Math.max(mind.wait, enemy.clock + fraction + 0.14)))
    }
  }
}
function W2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    airPursuit = mind.airPursuit,
    tactics = mind.tactics
  if (!airPursuit || mind.spar || mind.aerial || !target.alive || target.held || target.ultimate) {
    airPursuit &&
      ((airPursuit.airTicks = 0),
      (airPursuit.airPeakY = 0),
      (airPursuit.airVy = 0),
      (airPursuit.prevPlayerY = target.y ?? 0),
      (airPursuit.kiteTicks = 0),
      (airPursuit.strafeDir = 0),
      (airPursuit.strafeTicks = 0))
    return
  }
  let o = nr[battle2.rules.tier],
    s = origin.ticks - 540
  for (; airPursuit.recentJumps.length && airPursuit.recentJumps[0] < s;) airPursuit.recentJumps.shift()
  for (; airPursuit.rangedSpam.length && airPursuit.rangedSpam[0] < s;) airPursuit.rangedSpam.shift()
  let c = (target.y - (airPursuit.prevPlayerY ?? target.y)) / battle2.tick
  ;((airPursuit.airVy = lerp(airPursuit.airVy ?? 0, clamp(c, -14, 14), 0.55)),
    (airPursuit.prevPlayerY = target.y),
    target.y >= 0.32
      ? (airPursuit.airTicks++, (airPursuit.airPeakY = Math.max(airPursuit.airPeakY, target.y)), (airPursuit.lastAirTick = origin.ticks))
      : target.y < 0.18 &&
        (airPursuit.airTicks >= 6 && (airPursuit.recentJumps.push(origin.ticks), airPursuit.recentJumps.length > 6 && airPursuit.recentJumps.shift()),
        (airPursuit.airTicks = 0),
        (airPursuit.airPeakY = 0)))
  let distance = distanceXZ(origin, target),
    u =
      mind.stage === 'hunt' ||
      mind.stage === 'ward' ||
      mind.stage === 'footwork' ||
      mind.stage === 'cast' ||
      mind.stage === 'transit'
  if (u && !airPursuit.active) {
    let action = target.action,
      x = target.ranged && !!action && !['roll', 'dash', 'guard', 'hurt', 'jump'].includes(action.id),
      g = mind.stage === 'ward' ? mind.duelist.active : null
    if (g?.ranged && /** @type {DuelTypes.Ward} */ (g).contacts > 0 && distance >= 4) {
      let lastRangedStart = mind.shotMarker?.defended
        ? (mind.flying?.start ?? target.projectile?.start ?? mind.duelist.last)
        : mind.marker?.defended
          ? (action?.start ?? mind.recording?.start ?? mind.duelist.last)
          : mind.duelist.last
      lastRangedStart > airPursuit.lastRangedStart &&
        ((airPursuit.lastRangedStart = lastRangedStart), airPursuit.rangedSpam.push(origin.ticks), airPursuit.rangedSpam.length > 6 && airPursuit.rangedSpam.shift())
    }
    x &&
      distance >= 4.2 &&
      target.clock - /** @type {NonNullable<typeof action>} */ (action).start >= o.obsDelay * battle2.tick &&
      /** @type {NonNullable<typeof action>} */ (action).start > airPursuit.lastRangedStart &&
      ((airPursuit.lastRangedStart = /** @type {NonNullable<typeof action>} */ (action).start),
      airPursuit.rangedSpam.push(origin.ticks),
      airPursuit.rangedSpam.length > 6 && airPursuit.rangedSpam.shift())
  }
  let f = target.ranged && distance >= 4.4 && distance <= 10.2 && (tactics.flight >= -0.5 || Math.abs(tactics.drift) >= 1.5),
    d = mind.stage === 'hunt' && mind.routePane < 0 && tactics.exchange >= 1 && distance >= 4.2 && distance <= 9 && tactics.flight >= 0.85
  u && !airPursuit.active && (d || ((tactics.exchange >= 1 || airPursuit.rangedSpam.length >= 1) && f))
    ? (airPursuit.kiteTicks = Math.min(120, airPursuit.kiteTicks + 1))
    : distance < 3.5 || (tactics.flight < -1.2 && (!target.ranged || Math.abs(tactics.drift) < 1.5))
      ? (airPursuit.kiteTicks = Math.max(0, airPursuit.kiteTicks - 2.5))
      : u
        ? (airPursuit.kiteTicks = Math.max(0, airPursuit.kiteTicks - 0.5))
        : (airPursuit.kiteTicks = Math.max(0, airPursuit.kiteTicks - 0.25))
  let strafeDir = Math.abs(tactics.drift) >= 1.05 ? Math.sign(tactics.drift) : 0
  strafeDir && strafeDir === airPursuit.strafeDir
    ? (airPursuit.strafeTicks = Math.min(60, airPursuit.strafeTicks + 1))
    : strafeDir
      ? ((airPursuit.strafeDir = strafeDir), (airPursuit.strafeTicks = 1))
      : ((airPursuit.strafeTicks = Math.max(0, airPursuit.strafeTicks - 2)), airPursuit.strafeTicks === 0 && (airPursuit.strafeDir = 0))
}

export {
  kf,
  T2,
  A2,
  C2,
  _2,
  Mf,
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
  bf,
  rk,
  I2,
  ok,
  Qo,
  R2,
  jo,
  B2,
  E2,
  la,
  W2,
}
