// 硬直、格挡与标志招式的判定。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { T as Ve } from '../../skills/techniques.js'
import {
  moveWithinArena,
  setAnimationClip,
  advanceLoopingClip,
  sinAngle,
  cosAngle,
  lengthXZ,
  shortestAngleDelta,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { vt } from './mirror-panes.js'
import { za, Ha } from './arrival-effects.js'
import { Sa } from './motion-library.js'
import { ca } from './duel-timing.js'
import { rt, Vt, Gr, ya } from './prediction.js'
import { ma, Ur, move3, drawCut2 } from './clinch.js'

var hv = Ha[2],
  mv = 0.6
function vv(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor, /** @type {number} */ n) {
  let i = za.break_guard.end - mv,
    r = hv.end - 0.24,
    o = 0.56 + i + r,
    s = actor.stun > 0 || actor.stunLength ? Math.max(o, actor.stunLength || n + Math.max(0, actor.stun)) : o,
    c = Math.max(0, n),
    l = Math.min(0.56, s * 0.5),
    u = Math.min(r, Math.max(0.18, s - l) * 0.45),
    f = Math.max(l + i, s - u)
  if (c < l) return setAnimationClip(actor, 'hit_combat_f', c)
  if (c < f) {
    let p = Math.max(0.01, f - l),
      h = Math.min(1, (c - l) / p)
    return setAnimationClip(actor, za.break_guard.clip, mv + h * i)
  }
  let d = c - f
  if (actor.stun > 0 || d < u) {
    let p = u > 0 ? Math.min(1, d / u) : 1
    return setAnimationClip(actor, hv.clip, 0.24 + p * r)
  }
  return advanceLoopingClip(actor, Ve.idle, t.tick)
}
function gv(/** @type {DuelTypes.Morrow} */ actor, /** @type {number} */ e, /** @type {number} */ n) {
  return setAnimationClip(actor, za.flourish.clip, Math.min(0.52, 0.18 + e * n))
}
function ju(/** @type {DuelTypes.Morrow} */ actor, /** @type {number} */ e) {
  let { end } = za.dismiss
  return setAnimationClip(actor, za.dismiss.clip, Math.min(end, Math.max(0, e)))
}
var clip2 = 'walk_combat_loop_f_0',
  clip3 = 'walk_combat_loop_b_180',
  zi = {
    easy: {
      obsDelay: ca.easy,
      condTakes: 2,
      condGap: 48,
      condPause: 24,
      condLead: 0.5,
      baitRushes: 1 / 0,
      lureTicks: 0,
      lowHp: 0.25,
      intimidateTicks: 114,
      intimidateCd: 18,
      respectAt: 5,
      signature: !1,
      holdTicks: 0,
      sigCd: 14,
    },
    hard: {
      obsDelay: ca.hard,
      condTakes: 1,
      condGap: 42,
      condPause: 21,
      condLead: 0.4,
      baitRushes: 2,
      lureTicks: 52,
      lowHp: 0.32,
      intimidateTicks: 99,
      intimidateCd: 15,
      respectAt: 4,
      signature: !0,
      holdTicks: 48,
      sigCd: 11,
    },
    nightmare: {
      obsDelay: ca.nightmare,
      condTakes: 1,
      condGap: 38,
      condPause: 19,
      condLead: 0.34,
      baitRushes: 2,
      lureTicks: 46,
      lowHp: 0.38,
      intimidateTicks: 87,
      intimidateCd: 13,
      respectAt: 3,
      signature: !0,
      holdTicks: 44,
      sigCd: 9,
    },
  }
function $r(/** @type {DuelTypes.Morrow} */ enemy, /** @type {keyof typeof zi} */ e) {
  let cond = enemy.mind.mindgame?.cond,
    a = zi[e]
  return !cond || !a || cond.offers <= 0 || cond.sprung ? !1 : cond.offers < 3 || cond.takes >= a.condTakes
}
function Rc(/** @type {DuelTypes.Mind['mindgame']} */ t, /** @type {keyof typeof zi} */ e) {
  return !t.respectShown && t.preciseCounters >= zi[e].respectAt - 1
}
function Yo(/** @type {DuelTypes.Morrow} */ enemy) {
  let mind = enemy.mind
  return !!mind.final || !!mind.decision || !!mind.verdict || (!mind.focus && enemy.health <= enemy.maxHealth * 0.1)
}
function Gt(/** @type {DuelTypes.Mind['mindgame']} */ t) {
  t.stage = t.active ? `${t.active.kind}:${t.active.stage}` : null
}
function xv() {
  return {
    stage: null,
    lastReason: null,
    cond: {
      offers: 0,
      takes: 0,
      sprung: 0,
      at: 0,
    },
    bait: {
      rushes: 0,
      at: 0,
      watch: null,
    },
    intimidateAt: 0,
    composed: 0,
    preciseCounters: 0,
    respectPending: !1,
    respectShown: !1,
    respected: !1,
    signatureAt: 0,
    signatureDone: 0,
    active: null,
  }
}
function dt(/** @type {DuelTypes.Morrow} */ enemy, lastReason = 'reset') {
  let mindgame = enemy.mind.mindgame
  mindgame && ((mindgame.bait.watch = null), mindgame.active && ((mindgame.lastReason = lastReason), (mindgame.active = null)), Gt(mindgame))
}
var Fn = /** @param {{offer?:number}} [a] */ (/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ position, /** @type {string} */ cue, a) =>
  battle2.emit('morrow', position, position.x, 0, position.z, {
    cue,
    ...a,
  })
function wv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {number} */ a) {
  let mindgame = enemy.mind.mindgame
  if (!mindgame || Yo(enemy)) return
  let r = battle2.events.find((event) => event.kind === 'parry' && event.unit === n.id)
  !r ||
    !(battle2.content.weapons.get(n.weapon).moves.get('guard').perfect ? r.perfect : a <= 5 * battle2.tick + 1e-9) ||
    (mindgame.preciseCounters++,
    !mindgame.respectShown && mindgame.preciseCounters >= zi[battle2.rules.tier].respectAt && (mindgame.respectPending = !0))
}
function yv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.SensedThreat|null} */ a) {
  let mind = origin.mind,
    mindgame = mind.mindgame
  if (!mindgame || battle2.result) return
  let o = zi[battle2.rules.tier],
    watch = mindgame.bait.watch
  if (watch) {
    if (origin.clock > watch.until || origin.stun > 0 || mind.stage === 'stunned')
      (!watch.counted && origin.clock > watch.until && (mindgame.bait.rushes = Math.max(0, mindgame.bait.rushes - 1)),
        (mindgame.bait.watch = null))
    else if (!watch.counted) {
      let c = /** @type {number} */ (a?.start) >= watch.at && !/** @type {DuelTypes.SensedThreat} */ (a).ranged && distanceXZ(origin, target) <= 4.1,
        l =
          target.action?.id === 'dash' &&
          target.action.start >= watch.at &&
          target.clock - target.action.start >= o.obsDelay * battle2.tick &&
          distanceXZ(origin, target) < watch.gap - 0.55
      ;(c || l) && ((watch.counted = !0), mindgame.bait.rushes++)
    }
  }
}
function ry(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin, /** @type {DuelTypes.SensedThreat} */ a) {
  let yaw = yawTo(origin, target),
    r = a.area || a.eta > 19,
    o = r ? [3, 5, 2, 6, 4] : [1, 7, 2, 6, 3, 5],
    s = null,
    c = -1 / 0
  for (let l of o) {
    let u = Sa(battle2, target, origin, l)
    if (!u) continue
    let distance = lengthXZ(u.endX - origin.x, u.endZ - origin.z),
      d = battle2.rules.ring - lengthXZ(u.endX, u.endZ)
    if (!(d < 0.85))
      if (r) {
        if (distance < a.range + 0.12 || distance > 6.6) continue
        let h =
          (l === 3 || l === 5 ? 0.7 : l === 4 ? 0.45 : 0) -
          Math.abs(distance - (a.range + 0.65)) * 0.65 +
          Math.min(2, d) * 0.35
        h > c && ((c = h), (s = u))
      } else {
        let p = (u.endX - origin.x) * cosAngle(yaw) - (u.endZ - origin.z) * sinAngle(yaw)
        if (Math.abs(p) < 1.1 || distance < 1.45 || distance > 4.4) continue
        let h = Math.min(2.4, Math.abs(p)) - Math.abs(distance - 2.3) * 0.8 + Math.min(2, d) * 0.35
        h > c && ((c = h), (s = u))
      }
  }
  return s
}
function ef(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let i = distanceXZ(origin, target) < 2.2 ? [1, 7, 2, 6] : [0, 1, 7],
    r = null,
    o = -1 / 0
  for (let s of i) {
    let c = Sa(battle2, origin, target, s)
    if (!c) continue
    let distance = lengthXZ(c.endX - target.x, c.endZ - target.z),
      u = battle2.rules.ring - lengthXZ(c.endX, c.endZ)
    if (u < 0.85 || distance < 1.25 || distance > 3.55) continue
    let f = -Math.abs(distance - 2.1) + Math.min(2, u) * 0.3
    f > o && ((o = f), (r = c))
  }
  return r
}
function oy(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let distance = distanceXZ(origin, target)
  for (let i of [4, 3, 5]) {
    let r = Sa(battle2, origin, target, i)
    if (!r) continue
    if (lengthXZ(r.endX - target.x, r.endZ - target.z) >= distance + 1 && battle2.rules.ring - lengthXZ(r.endX, r.endZ) >= 0.9)
      return r
  }
  return null
}
function kv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.SensedThreat|null} */ a) {
  let mind = origin.mind,
    mindgame = mind.mindgame,
    o = zi[battle2.rules.tier]
  if (
    !mindgame ||
    !o.signature ||
    Yo(origin) ||
    mindgame.active ||
    mind.combo?.active ||
    mind.arena?.active ||
    mind.adapt?.active ||
    mind.chain ||
    mind.routePane >= 0 ||
    mind.practiceExecution ||
    mind.bladePlan?.practice ||
    mind.rehearsal ||
    origin.clock < mindgame.signatureAt ||
    origin.clock < mind.openUntil ||
    origin.stun > 0
  )
    return null
  let c =
    !mind.tactics.exchange && !mind.duelist.count
      ? mind.tactics.intent === 'study'
        ? 1.4
        : 0.67
      : mind.tactics.whiffs
        ? 0
        : 0.32
  if (
    mind.wait - origin.clock > c ||
    !a ||
    a.ranged ||
    !(a.charged || (a.heavy && a.id !== 'attack' && a.eta >= 12)) ||
    a.eta < 6 ||
    a.eta > 54 ||
    a.start === mind.duelist.last ||
    distanceXZ(origin, target) > a.range + 1.15 ||
    !ma(battle2, origin)
  )
    return null
  let u = ry(battle2, origin, target, a)
  return !u || !Ur(battle2, origin, u, 'sigSlip', a)
    ? null
    : ((mindgame.signatureAt = origin.clock + o.sigCd),
      (mindgame.active = {
        kind: 'signature',
        stage: 'slip',
        start: origin.ticks,
        threatStart: a.start,
        struck: !1,
        guardFirst: -1,
      }),
      Gt(mindgame),
      Fn(battle2, origin, 'signatureSlip'),
      'footwork')
}
function tf(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.SensedThreat|null} */ a, /** @type {DuelTypes.Selection} */ i) {
  let mind = origin.mind,
    tactics = mind.tactics,
    mindgame = mind.mindgame,
    c = zi[battle2.rules.tier]
  if (
    !mindgame ||
    Yo(origin) ||
    mindgame.active ||
    mind.combo?.active ||
    mind.arena?.active ||
    mind.adapt?.active ||
    mind.chain ||
    mind.routePane >= 0 ||
    mind.practiceExecution ||
    mind.bladePlan?.practice ||
    mind.rehearsal ||
    origin.stun > 0 ||
    origin.clock < mind.openUntil ||
    origin.clock < mind.wait ||
    tactics.bait ||
    tactics.intent === 'cutoff'
  )
    return null
  if (mindgame.respectPending && !mindgame.respectShown && !a) {
    ;((mindgame.respectShown = !0),
      (mindgame.respectPending = !1),
      (mindgame.respected = !0),
      (tactics.side *= -1),
      (tactics.intent = 'circle'),
      (mindgame.cond.at = Math.min(mindgame.cond.at, origin.clock + 1.5)),
      Fn(battle2, origin, 'respect'))
    let p = ma(battle2, origin) ? oy(battle2, origin, target) : null
    return p && Ur(battle2, origin, p, 'respectBack')
      ? ((mindgame.active = {
          kind: 'respect',
          stage: 'step',
          start: origin.ticks,
        }),
        Gt(mindgame),
        {
          stage: 'footwork',
        })
      : ((mindgame.active = {
          kind: 'respect',
          stage: 'walk',
          start: origin.ticks,
          duration: 30,
        }),
        Gt(mindgame),
        {
          stage: 'mindgame',
        })
  }
  let distance = distanceXZ(origin, target)
  if (
    !a &&
    tactics.exchange >= 1 &&
    origin.clock >= mindgame.intimidateAt &&
    target.health > 0 &&
    target.health <= target.maxHealth * c.lowHp &&
    distance >= 2.1 &&
    distance <= 8.5 &&
    !tactics.escapes.length
  )
    return (
      (mindgame.intimidateAt = origin.clock + c.intimidateCd),
      rt(tactics),
      (mindgame.active = {
        kind: 'intimidate',
        stage: 'walk',
        start: origin.ticks,
        duration: c.intimidateTicks,
        panicKind: null,
        panicTick: -1,
      }),
      Gt(mindgame),
      Fn(battle2, origin, 'intimidate'),
      {
        stage: 'mindgame',
      }
    )
  mindgame.cond.offers >= 3 &&
    mindgame.cond.takes < c.condTakes &&
    ((mindgame.cond.offers = 0), (mindgame.cond.takes = 0), (mindgame.cond.at = Math.max(mindgame.cond.at, origin.clock + 4.5)))
  let u = !mind.spar && mind.memory.findLast((p) => vt(mind, p)),
    f = !!(u && u.serial !== tactics.lastMove),
    d = mindgame.bait.rushes >= c.baitRushes && origin.clock >= mindgame.bait.at
  if (
    !a &&
    !d &&
    tactics.exchange >= 1 &&
    tactics.observed >= 1 &&
    !tactics.escapes.length &&
    tactics.pressure <= 1.35 &&
    origin.clock >= mindgame.cond.at &&
    distance <= 3.45 &&
    Math.abs(shortestAngleDelta(origin.yaw, yawTo(origin, target))) <= 1.06 &&
    (mind.spar || !ya(battle2, origin, target))
  ) {
    let trap = mindgame.cond.offers >= 3 && mindgame.cond.takes >= c.condTakes
    if (trap || (!f && mindgame.cond.offers < 3 && (tactics.exchange >= 2 || mindgame.respected)))
      return (
        (mindgame.active = {
          kind: 'condition',
          stage: 'cut1',
          trap,
          start: origin.ticks,
          gapStartClock: 0,
          startGap: distance,
          taken: !1,
        }),
        Gt(mindgame),
        {
          move: {
            ...i.opening,
            responseLead: 0.42,
            mindgame: 'cond1',
          },
          kind: 'strike',
        }
      )
  }
  return null
}
function Mv(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {string} */ a, /** @type {boolean} */ i, /** @type {DuelTypes.Selection} */ r) {
  let mind = origin.mind,
    mindgame = mind.mindgame,
    c = mindgame?.active
  if (!c || i) return (dt(origin, i ? 'stepBlocked' : 'inactive'), null)
  let distance = distanceXZ(origin, target)
  if (a === 'respectBack')
    return (
      (c.stage = 'stance'),
      (c.start = origin.ticks),
      (c.duration = 20),
      Gt(mindgame),
      {
        stage: 'mindgame',
      }
    )
  if (a === 'panicDash')
    return (
      dt(origin, 'panicPunish'),
      distance <= 4.35
        ? {
            move:
              distance > 3.15
                ? move3
                : {
                    ...r.quick,
                    responseLead: 0.28,
                  },
            kind: 'strike',
          }
        : null
    )
  if (a === 'sigSlip') {
    if (c.struck || distance > 5.8) return (dt(origin, c.struck ? 'slipInterrupted' : 'slipEscaped'), null)
    let action = target.action
    return action &&
      action.start === c.threatStart &&
      (action.release != null ? target.clock < action.start + (action.impact ?? action.release + 0.18) : action.next === 0)
      ? ((c.stage = 'waitRelease'),
        (c.start = origin.ticks),
        (c.duration = 36),
        Gt(mindgame),
        {
          stage: 'mindgame',
        })
      : ((c.stage = 'cut1'),
        Gt(mindgame),
        {
          move:
            distance > 3.25
              ? {
                  ...move3,
                  power: 34,
                  responseLead: 0.28,
                  mindgame: 'sig1',
                }
              : {
                  ...r.quick,
                  power: 34,
                  responseLead: 0.28,
                  mindgame: 'sig1',
                },
          kind: 'strike',
        })
  }
  return a === 'sigDash'
    ? c.struck || distance > 4.4
      ? (dt(origin, c.struck ? 'dashInterrupted' : 'dashEscaped'), null)
      : ((c.stage = 'punish'),
        Gt(mindgame),
        {
          move: {
            ...r.sweep,
            power: 46,
            responseLead: 0.22,
            mindgame: 'sigPunish',
          },
          kind: 'strike',
        })
    : null
}
function bv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {DuelTypes.Selection} */ i) {
  let mind = origin.mind,
    tactics = mind.tactics,
    mindgame = mind.mindgame
  if (!mindgame || mind.combo?.active || mind.arena?.active || mind.adapt?.active || a.move.arena || a.move.adapt) return null
  if (Yo(origin) || origin.health <= origin.floor || (mind.splits < mind.phase && origin.clock >= mind.deadline))
    return (dt(origin, 'threshold'), null)
  let c = zi[battle2.rules.tier],
    l = mindgame.active,
    distance = distanceXZ(origin, target)
  if (l) {
    if (l.kind === 'condition') {
      if (l.stage === 'cut1')
        return a.outcome === 'parried' || (!a.landed && distance > 4.5)
          ? (dt(origin, 'condCut1Broken'), null)
          : ((l.stage = 'cut2'),
            Gt(mindgame),
            {
              move: {
                ...i.quick,
                responseLead: 0.3,
                mindgame: 'cond2',
              },
              kind: 'strike',
            })
      if (l.stage === 'cut2')
        return a.outcome === 'parried'
          ? (dt(origin, 'condCut2Parried'), null)
          : l.trap
            ? ((l.stage = 'trapPause'),
              (l.start = origin.ticks),
              (l.duration = c.condPause),
              Gt(mindgame),
              Fn(battle2, origin, 'conditionTrap'),
              {
                stage: 'mindgame',
              })
            : ((l.stage = 'gap'),
              (l.start = origin.ticks),
              (l.duration = c.condGap),
              (l.gapStartClock = target.clock),
              (l.startGap = distance),
              mindgame.cond.offers++,
              Gt(mindgame),
              Fn(battle2, origin, 'conditionGap', {
                offer: mindgame.cond.offers,
              }),
              {
                stage: 'mindgame',
              })
      if (l.stage === 'cut3')
        return (
          mindgame.cond.sprung++,
          (mindgame.cond.offers = 0),
          (mindgame.cond.takes = 0),
          (mindgame.cond.at = origin.clock + 7.5),
          dt(origin, a.landed ? 'condTrapHit' : 'condTrapWaited'),
          a.landed || ((mind.openUntil = origin.clock + 0.55), (mind.wait = origin.clock + 0.72), (tactics.intent = 'watch')),
          null
        )
    }
    if (l.kind === 'signature') {
      if (l.stage === 'cut1')
        return a.outcome === 'parried' || (!a.landed && distance > 3.7)
          ? (dt(origin, 'sigCut1Failed'), null)
          : ((l.stage = 'cut2'),
            Gt(mindgame),
            {
              move:
                battle2.rules.tier === 'hard' && a.outcome === 'evaded' && distance > i.quick.reach
                  ? {
                      ...drawCut2,
                      power: 34,
                      mindgame: 'sig2',
                    }
                  : {
                      ...i.quick,
                      power: 34,
                      responseLead: 0.28,
                      mindgame: 'sig2',
                    },
              kind: 'strike',
            })
      if (l.stage === 'cut2')
        return a.outcome === 'parried' || (!a.landed && distance > 4)
          ? (dt(origin, 'sigCut2Failed'), null)
          : ((l.stage = 'hold'),
            (l.start = origin.ticks),
            (l.duration = c.holdTicks),
            (l.guardFirst = -1),
            Gt(mindgame),
            Fn(battle2, origin, 'signatureHold'),
            {
              stage: 'mindgame',
            })
      if (l.stage === 'punish')
        return (
          mindgame.signatureDone++,
          dt(origin, a.landed ? 'sigPunishHit' : 'sigPunishMiss'),
          a.landed || (mind.wait = origin.clock + 0.62),
          null
        )
    }
    return l.kind === 'falseVuln' && l.stage === 'catch'
      ? (dt(origin, a.landed ? 'falseVulnCaught' : 'falseVulnMiss'), a.landed || (mind.wait = origin.clock + 0.58), null)
      : (dt(origin, 'castEnd'), null)
  }
  return a.outcome === 'parried' ||
    a.flank ||
    a.move.id === 'counter' ||
    mind.rehearsal ||
    mind.practiceExecution ||
    mind.bladePlan?.practice ||
    origin.stun > 0 ||
    origin.clock < mind.openUntil ||
    mind.fragment
    ? null
    : mindgame.bait.rushes >= c.baitRushes &&
        origin.clock >= mindgame.bait.at &&
        distance <= 4.35 &&
        tactics.pressure <= 1.35 &&
        (mind.spar || !ya(battle2, origin, target))
      ? ((mindgame.bait.rushes = 0),
        (mindgame.bait.at = origin.clock + 9.5),
        (mindgame.bait.watch = null),
        (mindgame.active = {
          kind: 'falseVuln',
          stage: 'lure',
          start: origin.ticks,
          duration: c.lureTicks,
          startGap: distance,
          rushTick: -1,
        }),
        Gt(mindgame),
        Fn(battle2, origin, 'falseVuln'),
        {
          stage: 'mindgame',
        })
      : (c.baitRushes < 1 / 0 &&
          (mindgame.bait.watch = {
            until: origin.clock + 1.15,
            at: target.clock,
            gap: distance,
            counted: !1,
          }),
        null)
}
function zv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.SensedThreat|null} */ a, /** @type {DuelTypes.Selection} */ i) {
  let mind = origin.mind,
    tactics = mind.tactics,
    mindgame = mind.mindgame,
    c = /** @type {DuelTypes.ScheduledFeint | null} */ (mindgame?.active),
    l = zi[battle2.rules.tier]
  if (!c || Yo(origin) || origin.health <= origin.floor)
    return (
      dt(origin, 'aborted'),
      {
        stage: 'hunt',
      }
    )
  let u = origin.ticks - c.start,
    distance = distanceXZ(origin, target),
    yaw = yawTo(origin, target)
  if (c.kind === 'respect') {
    if ((Vt(origin, yaw, battle2.tick), c.stage === 'walk')) {
      let p = 2.6 * battle2.tick,
        h = origin.x - sinAngle(yaw) * p,
        m = origin.z - cosAngle(yaw) * p
      return (
        lengthXZ(h, m) <= battle2.rules.ring - origin.radius && ((origin.x = h), (origin.z = m)),
        advanceLoopingClip(origin, clip3, battle2.tick),
        u >= c.duration && ((c.stage = 'stance'), (c.start = origin.ticks), (c.duration = 20), Gt(mindgame)),
        null
      )
    }
    return (
      gv(origin, u, battle2.tick),
      u >= c.duration
        ? (dt(origin, 'respected'),
          (mind.wait = origin.clock + 0.36),
          {
            stage: 'hunt',
          })
        : null
    )
  }
  if (c.kind === 'condition') {
    if ((Vt(origin, yaw, battle2.tick), c.stage === 'gap')) {
      if ((advanceLoopingClip(origin, Ve.idle, battle2.tick), !c.taken)) {
        let p = /** @type {number} */ (a?.start) >= c.gapStartClock,
          h = u >= l.obsDelay && distance <= c.startGap - 0.5 && distance <= 2.9
        ;(p || h) && ((c.taken = !0), mindgame.cond.takes++)
      }
      return u >= c.duration
        ? (mindgame.cond.offers >= 3 && mindgame.cond.takes < l.condTakes
            ? ((mindgame.cond.offers = 0), (mindgame.cond.takes = 0), (mindgame.cond.at = origin.clock + 4.5))
            : (mindgame.cond.at = origin.clock + 1.4),
          dt(origin, c.taken ? 'condGapTaken' : 'condGapIgnored'),
          (mind.wait = origin.clock + 0.25),
          {
            stage: 'hunt',
          })
        : null
    }
    if (c.stage === 'trapPause')
      return (
        setAnimationClip(origin, 'combo_attack_01_04', Math.min(0.045, u * battle2.tick)),
        u >= c.duration
          ? distance > 5.4
            ? ((mindgame.cond.offers = 0),
              (mindgame.cond.takes = 0),
              dt(origin, 'condTrapEscaped'),
              (mind.wait = origin.clock + 0.45),
              {
                stage: 'hunt',
              })
            : ((c.stage = 'cut3'),
              Gt(mindgame),
              {
                move:
                  distance > 3.7
                    ? {
                        ...move3,
                        responseLead: l.condLead,
                        mindgame: 'cond3',
                      }
                    : {
                        ...i.sweep,
                        responseLead: l.condLead,
                        mindgame: 'cond3',
                      },
                kind: 'strike',
              })
          : null
      )
  }
  if (c.kind === 'falseVuln' && c.stage === 'lure') {
    if (
      (Vt(origin, yaw, battle2.tick),
      u < 9
        ? setAnimationClip(origin, 'combo_attack_01_04', 0.49 + u * battle2.tick)
        : advanceLoopingClip(origin, Ve.idle, battle2.tick),
      a && !a.ranged && distance <= 3.9)
    )
      return (
        (c.stage = 'catch'),
        Gt(mindgame),
        {
          move: {
            ...i.quick,
            responseLead: 0.3,
            mindgame: 'falseCatch',
          },
          kind: 'strike',
        }
      )
    let p = target.action?.id === 'dash' && target.clock - target.action.start >= l.obsDelay * battle2.tick,
      h = tactics.flight < -2
    return (p || h) && distance <= Math.min(3.25, c.startGap - 0.4)
      ? ((c.stage = 'catch'),
        Gt(mindgame),
        {
          move: {
            ...i.quick,
            responseLead: 0.3,
            mindgame: 'falseCatch',
          },
          kind: 'strike',
        })
      : u >= c.duration
        ? (dt(origin, 'bluffCalled'),
          Fn(battle2, origin, 'bluffBreak'),
          (mind.openUntil = origin.clock + 0.78),
          (mind.wait = origin.clock + 0.84),
          (tactics.intent = 'watch'),
          {
            stage: 'hunt',
          })
        : null
  }
  if (c.kind === 'intimidate') {
    if (
      (Vt(origin, yaw, battle2.tick),
      distance > 2.2
        ? (moveWithinArena(battle2, origin, yaw, Math.min(1.55 * battle2.tick, distance - 2.1)), advanceLoopingClip(origin, clip2, battle2.tick))
        : Gr(battle2, origin, yaw, (distance - 2.05) * 1.5, tactics.side * 1.32),
      c.panicKind)
    ) {
      if (origin.ticks - c.panicTick >= l.obsDelay) {
        if (c.panicKind === 'guard') {
          if (target.action?.id === 'guard' && target.clock - target.action.start <= battle2.rules.parryWindow - 0.08) return null
          if (distance > 4.5 && ma(battle2, origin)) {
            let h = ef(battle2, origin, target)
            if (h && Ur(battle2, origin, h, 'panicDash'))
              return {
                stage: 'footwork',
              }
          }
          return (
            dt(origin, 'intimidateGuardPunish'),
            distance > 4.5
              ? ((tactics.intent = 'pursue'),
                (mind.wait = origin.clock),
                {
                  stage: 'hunt',
                })
              : {
                  move:
                    distance > 3.3
                      ? move3
                      : {
                          ...i.sweep,
                          responseLead: 0.3,
                        },
                  kind: 'strike',
                }
          )
        }
        if (c.panicKind === 'flee') {
          if (distance > 3.7 && ma(battle2, origin)) {
            let h = ef(battle2, origin, target)
            if (h && Ur(battle2, origin, h, 'panicDash'))
              return {
                stage: 'footwork',
              }
          }
          return (
            dt(origin, 'intimidateFleePunish'),
            distance > 4.5
              ? ((tactics.intent = 'pursue'),
                (mind.wait = origin.clock),
                {
                  stage: 'hunt',
                })
              : {
                  move:
                    distance > 3.25
                      ? move3
                      : {
                          ...i.pursuit,
                          responseLead: 0.3,
                        },
                  kind: 'strike',
                }
          )
        }
      }
    } else {
      let p = target.action?.id
      if (p === 'roll' || p === 'dash' || tactics.flight > 2.15) ((c.panicKind = 'flee'), (c.panicTick = origin.ticks))
      else if (p === 'guard') ((c.panicKind = 'guard'), (c.panicTick = origin.ticks))
      else if (a && !a.ranged && distance <= 3.8)
        return (
          dt(origin, 'intimidateSwing'),
          {
            move: {
              ...i.quick,
              responseLead: 0.32,
            },
            kind: 'strike',
          }
        )
    }
    return u >= c.duration && (!c.panicKind || origin.ticks - c.panicTick < l.obsDelay)
      ? (mindgame.composed++,
        (tactics.side *= -1),
        (tactics.intent = 'circle'),
        dt(origin, 'intimidateComposed'),
        Fn(battle2, origin, 'intimidateEnd'),
        (mind.wait = origin.clock + 0.32),
        {
          stage: 'hunt',
        })
      : null
  }
  if (c.kind === 'signature') {
    if ((Vt(origin, yaw, battle2.tick), c.stage === 'waitRelease')) {
      setAnimationClip(origin, 'parry_l', Math.min(0.22, u * battle2.tick))
      let action = target.action
      return !action ||
        action.start !== c.threatStart ||
        (action.release != null ? target.clock >= action.start + (action.impact ?? action.release + 0.18) : action.next > 0) ||
        u >= c.duration
        ? c.struck || distance > 5.8
          ? (dt(origin, 'sigWaitAborted'),
            {
              stage: 'hunt',
            })
          : ((c.stage = 'cut1'),
            Gt(mindgame),
            {
              move:
                distance > 3.25
                  ? {
                      ...move3,
                      power: 34,
                      responseLead: 0.28,
                      mindgame: 'sig1',
                    }
                  : {
                      ...i.quick,
                      power: 34,
                      responseLead: 0.28,
                      mindgame: 'sig1',
                    },
              kind: 'strike',
            })
        : null
    }
    if (c.stage === 'hold') {
      if (
        (u < 14
          ? setAnimationClip(origin, 'combo_attack_01_04', Math.min(0.048, u * battle2.tick))
          : setAnimationClip(origin, 'parry_l', Math.min(0.22, (u - 14) * battle2.tick)),
        target.action?.id === 'guard')
      ) {
        if ((c.guardFirst < 0 && (c.guardFirst = origin.ticks), origin.ticks - c.guardFirst >= l.obsDelay))
          return ((c.stage = 'waitGuard'), (c.start = origin.ticks), (c.duration = 45), Gt(mindgame), null)
      } else c.guardFirst = -1
      return u >= c.duration
        ? (mindgame.signatureDone++,
          dt(origin, 'signaturePatientOpen'),
          Fn(battle2, origin, 'signatureOpen'),
          (mind.openUntil = origin.clock + 0.8),
          (mind.wait = origin.clock + 0.85),
          (tactics.intent = 'watch'),
          {
            stage: 'hunt',
          })
        : null
    }
    if (c.stage === 'waitGuard') {
      if (
        (setAnimationClip(origin, 'parry_l', 0.22),
        target.action?.id === 'guard' &&
          target.clock - target.action.start <= battle2.rules.parryWindow + battle2.tick &&
          u < c.duration)
      )
        return null
      if (distance <= 6.2 && ma(battle2, origin)) {
        let h = ef(battle2, origin, target)
        if (h && Ur(battle2, origin, h, 'sigDash'))
          return {
            stage: 'footwork',
          }
      }
      return distance <= 4.35
        ? ((c.stage = 'punish'),
          Gt(mindgame),
          {
            move:
              distance > 3.35
                ? {
                    ...move3,
                    power: 46,
                    responseLead: 0.24,
                    mindgame: 'sigPunish',
                  }
                : {
                    ...i.sweep,
                    power: 46,
                    responseLead: 0.24,
                    mindgame: 'sigPunish',
                  },
            kind: 'strike',
          })
        : (dt(origin, 'sigNoDash'),
          {
            stage: 'hunt',
          })
    }
  }
  return null
}

export { vv, ju, $r, Rc, xv, dt, wv, yv, kv, tf, Mv, bv, zv }
