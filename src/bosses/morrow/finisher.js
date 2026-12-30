// 终结攻击、释放与阶段切换。
/** @import * as Finish from './finisher-types.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { d as Ft } from '../../animation/locomotion.js'
import { h as ln } from '../../combat/moves.js'
import {
  turnTowards,
  clampToRing,
  setAnimationClip,
  advanceLoopingClip,
  sinAngle,
  cosAngle,
  atan2Angle,
  ha as resolveIncomingHit,
  clamp,
  lerp,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { vt, Tp } from './mirror-panes.js'
import { zo, r1 } from './arrival-effects.js'
import { pn, A0, At, kt } from './duel-timing.js'
import { recordTacticalChoice, rt, setDuelIntent, Vu, Vt, ha, $0, V0, kc, Mc, Nu, bc, N0, ya, Z0 } from './prediction.js'
import { sv, cv, Zu, move3, pursuitCut2, uv } from './clinch.js'
import { dt, wv, kv, tf, Mv, bv } from './signature.js'
import { xt, Kv, Zv, Jv, Qv } from './air-combo.js'
import { jv, t2, pf, mn, s2, d2, h2, m2, Jo, Wa, qc } from './followups.js'
import { kf, A2, _2, Mf, la } from './feints.js'
import { G2, O2, $2, zf, H2, V2, Ga, Tf, og, sg, Af } from './pursuit.js'
import {
  Lf,
  Rf,
  Df,
  ts,
  Jr,
  If,
  xg,
  wg,
  yg,
  Zc,
  Jc,
  Ai,
  floor2,
  Gf,
  tn,
  ii,
  sn,
  Ce,
  jr,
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
} from './glass-break.js'

function _g(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ source, /** @type {DuelTypes.Challenger} */ target) {
  let mind = source.mind,
    cast = /** @type {DuelTypes.Cast & {plant:number;range:number}} */ (mind.cast),
    { move, delay, hits, frames } = cast,
    warning = /** @type {DuelTypes.ActiveWarning & {halfAngle:number}} */ (mind.warning),
    u = cast.index++ - delay,
    hit = hits[cast.next]
  if (mind.fragment) Af(source, target, u)
  else if (hit) {
    if (!warning.locked) {
      if (
        (N0(battle2, source, target, cast, u),
        (warning.x = source.x),
        (warning.z = source.z),
        (warning.yaw = source.yaw),
        (warning.locked = u >= cast.plant),
        warning.locked && move.fullLunge && cast.drive == null)
      ) {
        let k = kt(warning.x, warning.z, warning.yaw, battle2.rules.ring)
        ;((cast.drive = Math.min(Zu, k)), (cast.driven = 0), (warning.reach = Math.min(/** @type {number} */ (move.reach), cast.drive + 1.78)))
      }
      if (
        (warning.locked && move.airPursuit && cast.drive == null && $2(battle2, source, target, cast, warning),
        warning.locked &&
          !cast.adaptOrigin &&
          (cast.adaptOrigin = {
            x: target.x,
            z: target.z,
            y: target.y,
            yaw: warning.yaw,
            inThreat: Wf(warning, target),
            gap: distanceXZ(source, target),
          }),
        warning.locked && mind.arena.active && !h2(battle2, source, target, warning, hit.frame - u))
      )
        return (Ce(source, 'hunt'), rt(mind.tactics), ii(battle2, source))
    }
    source.yaw = warning.yaw
    let M = hits[cast.next - 1]?.frame ?? -delay
    warning.progress = clamp((u - M) / Math.max(1, hit.frame - M))
  }
  if (u < 0) {
    if (mind.fragment) return
    if (mind.combo?.active && cast.pane >= 0 && mind.panes[cast.pane]?.broken) {
      ;(Ce(source, 'hunt'), xt(source, 'lostPane', 1.2), (mind.wait = source.clock + 0.36))
      return
    }
    if (mind.adapt?.active && cast.pane >= 0 && mind.panes[cast.pane]?.broken) {
      ;(Mf(battle2, source, cast), Ce(source, 'hunt'))
      return
    }
    if (move.airPursuit && source.health <= source.floor) {
      ;(la(source, 'threshold', {
        scheduleLanding: !0,
      }),
        Ce(source, 'hunt'))
      return
    }
    if (move.windup) return setAnimationClip(source, move.windup, (cast.index + /** @type {number} */ (move.offset)) * battle2.tick)
    if (move.lunge && (warning.locked || !move.fullLunge)) return setAnimationClip(source, 'parry_l', cast.index * battle2.tick)
    if (zf(battle2, source, target, cast, warning, u) || pf(battle2, source, target, cast, warning, u)) return
    if (mind.final && warning.locked && move.frames) {
      sn(source, move)
      let frame2 = move.frames[0]
      setAnimationClip(source, frame2.clip, frame2.time, frame2.loop, frame2.pitch)
      return
    }
    ;(move.frames && !mind.final && cast.index === Math.round(delay * 0.27) && tn(battle2, source, 'shed'),
      move.frames && !mind.final && cast.index === Math.round(delay * 0.77) && tn(battle2, source, 'forge'))
    let to3 = move.frames?.[0]?.y ?? 0
    if (to3 > 0.08 && !move.launches && !move.airborne) {
      cast.startY == null && (cast.startY = source.y)
      let k = Math.min(delay, 12)
      u >= -k && (source.y = lerp(cast.startY, to3, smoothStep01((u + k) / Math.max(1, k))))
    }
    if (warning.locked || Math.hypot(mind.tactics.vxStep, mind.tactics.vzStep) < 0.2) {
      let k = qf(move) || move.clip === sweep2.clip
      if (move.frames && !k && !cast.intercept) return ii(battle2, source)
      cast.readyAt ??= cast.index
      let time = (cast.index - cast.readyAt) * battle2.tick,
        P = (-u - 1) * battle2.tick,
        b = k ? 0.045 : 0.12
      cast.intercept && P <= b
        ? setAnimationClip(source, k ? 'combo_attack_01_03' : 'skill_04', b - P)
        : setAnimationClip(source, 'parry_l', time)
    }
    return
  }
  ;(u === 0 && tn(battle2, source, 'swing', move.id), move.lunge && hit && uv(battle2, source, target, cast, warning, u))
  let frame3 = move.frames?.[u]
  if (frame3 && !mind.fragment) {
    if (
      (sn(source, move),
      setAnimationClip(source, frame3.clip, frame3.time, frame3.loop, frame3.pitch),
      (source.y = frame3.y),
      (source.trail = frame3.trail),
      u > 0 && !move.lunge && (hits[0]?.reach ?? 0) <= Ai && !hits[0]?.bolt)
    ) {
      let frame4 = /** @type {DuelTypes.Sample[]} */ (move.frames)[u - 1],
        angle = /** @type {DuelTypes.Sample[]} */ (move.frames)[0].yaw ?? 0,
        P = frame3.x - frame4.x,
        b = frame3.z - frame4.z,
        fraction = clamp(P * sinAngle(angle) + b * cosAngle(angle), -0.22, 0.34),
        fraction2 = clamp(P * cosAngle(angle) - b * sinAngle(angle), -0.18, 0.18)
      if (Math.abs(fraction) > 1e-4 || Math.abs(fraction2) > 1e-4) {
        let angle2 = warning?.yaw ?? source.yaw,
          _ = source.x + fraction * sinAngle(angle2) + fraction2 * cosAngle(angle2),
          L = source.z + fraction * cosAngle(angle2) - fraction2 * sinAngle(angle2),
          A = source.radius + target.radius + 0.05,
          R = _ - target.x,
          F = L - target.z,
          magnitude = Math.hypot(R, F)
        if (magnitude < A && magnitude < distanceXZ(source, target)) {
          let angle3 = magnitude > 0.001 ? atan2Angle(R, F) : yawTo(target, source)
          ;((_ = target.x + sinAngle(angle3) * A), (L = target.z + cosAngle(angle3) * A))
        }
        ;((source.x = _), (source.z = L), clampToRing(source, battle2.rules.ring))
      }
    }
  } else
    !frame3 &&
      !zf(battle2, source, target, cast, warning, u) &&
      !pf(battle2, source, target, cast, warning, u) &&
      (setAnimationClip(source, /** @type {string} */ (move.clip), u * battle2.tick), (source.trail = Math.abs(u * battle2.tick - /** @type {number} */ (move.at)) < 0.15 ? 1 : 0))
  if (hit && u === hit.frame) {
    if ((cast.next++, cast.next === hits.length && (mind.warning = null), move.slam && tn(battle2, source, 'slam', move.id), mind.fragment)) {
      let travel = mind.fragment.travel
      battle2.emit('morrow', source, warning.x + travel * sinAngle(warning.yaw), 0, warning.z + travel * cosAngle(warning.yaw), {
        cue: 'release',
        pane: cast.pane,
        site: cast.site,
      })
    } else if (hit.bolt) {
      let k = Math.min(hit.reach, distanceXZ(source, target))
      battle2.emit('bolt', source, warning.x + k * sinAngle(warning.yaw), 1.35, warning.z + k * cosAngle(warning.yaw), {
        ...hit.bolt,
        weapon: move.weapon,
      })
    }
    if (!(move.airPursuit === 'dash' && !G2(source, target)) && Wf(warning, target)) {
      let k = move.power ?? (warning.kind === 'counter' ? 73 : hit.heavy ? 54 : 43),
        z = Kv(source, cast, hit, k),
        P = Math.round(z * pn[battle2.rules.tier].power),
        b = target.action?.id === 'guard' ? target.clock - target.action.start : 1 / 0,
        incomingHit = resolveIncomingHit(battle2, target, {
          source,
          power: P,
          parry: !0,
          clearance: move.airborne || move.air ? null : 1.48,
          knockback: move.knockback,
          launch: move.launch,
        })
      if (
        (incomingHit === 'hurt' &&
          ((cast.landed = !0),
          cast.hitsLanded++,
          (cast.outcome = 'hit'),
          mind.combo?.active && mind.combo.active.hitsLanded++,
          move.launches && target.alive && (cast.launched = !0),
          mind.decision && (mind.decision.caught = !0),
          mind.fragment && target.action?.id === 'hurt' && turnTowards(target, mind.fragment)),
        incomingHit === 'parried' &&
          ((cast.outcome = 'parried'),
          wv(battle2, source, target, b),
          qc(battle2, source, target, cast, hit),
          mind.tactics.reversals++,
          mind.final && mind.final.parries++,
          mind.decision))
      )
        return (Ce(source, 'hunt'), Jc(battle2, source))
      if (
        ((incomingHit === 'evaded' || incomingHit === 'cleared') && (cast.landed || (cast.outcome = 'evaded'), tn(battle2, source, 'evade')),
        incomingHit === 'immune' && !cast.landed && !cast.outcome && (cast.outcome = 'immune'),
        qc(battle2, source, target, cast, hit),
        battle2.result || mind.cast !== cast)
      )
        return
    } else !cast.landed && !cast.outcome && ((cast.outcome = 'whiff'), qc(battle2, source, target, cast, hit))
    mind.warning && !mind.fragment && Ag(warning, move, hits[cast.next])
  }
  let p = !cast.move.mirrorExit && /** @type {Finish.Interruption | null | undefined} */ (Qv(battle2, source, target, cast, u, qa) ?? _2(battle2, source, target, cast, u) ?? H2(battle2, source, target, cast, u))
  if (p) {
    if (p.kind === 'footwork') return Ce(source, 'footwork')
    if (p.kind === 'airPursuit') return Ce(source, 'airPursuit')
    if (p.kind === 'cast')
      return bt(
        battle2,
        source,
        target,
        p.move,
        p.warnKind,
        p.options ??
          (p.leadAim != null
            ? {
                leadAim: p.leadAim,
              }
            : null),
      )
  }
  if (u + 1 < frames) return
  let h = !!mind.fragment
  if (
    (Ce(source, 'hunt'),
    $0(battle2, source, cast, h),
    cast.move.mirrorExit &&
      !cast.landed &&
      cast.outcome !== 'parried' &&
      ((mind.wait = Math.max(mind.wait, source.clock + 0.45)),
      (mind.openUntil = Math.max(mind.openUntil ?? 0, source.clock + 0.36))),
    mind.final && xg(battle2, source, cast) && mind.decision)
  )
    if (/** @type {DuelTypes.Decision} */ (mind.decision).caught) Zc(battle2, source)
    else return Jc(battle2, source)
  if (h) return
  let v = !!mind.combo?.active,
    x = !!mind.arena?.active,
    g = !!mind.adapt?.active,
    y = !!mind.airPursuit?.active
  if ((x && m2(battle2, source, cast), g && Mf(battle2, source, cast), y)) {
    // 阶段推进入口共享两种后续处理，具体选择器当前有的只切阶段，有的只返回招式。
    let M = /** @type {Finish.Next} */ (V2(battle2, source, target, cast))
    if (M?.stage) return Ce(source, M.stage)
    if (M?.move) return bt(battle2, source, target, M.move, M.kind, M.options)
  }
  let /** @type {Finish.Chain|null|undefined} */ w = jv(battle2, source, target, cast)
  if (w?.transit) {
    if ((Ce(source, 'transit'), Tf(source, target, w.transit.entry, w.transit.exit, battle2))) return
    ;(Ce(source, 'hunt'), xt(source, 'transitFailed', 1.2))
  } else if (w?.move)
    return bt(
      battle2,
      source,
      target,
      w.move,
      w.kind,
      w.leadAim != null
        ? {
            leadAim: w.leadAim,
          }
        : null,
    )
  if (!v && !x && !g && !y && source.y <= 0.01) {
    let /** @type {Finish.Next | Finish.Skipped} */ M = !mind.chain && source.y <= 0.01 && bv(battle2, source, target, cast, qa)
    if (M?.stage) return Ce(source, M.stage)
    if (M?.move) return bt(battle2, source, target, M.move, M.kind)
  }
  if (source.y > 0.01) {
    let fraction3 = clamp(Math.sqrt(source.y / 14), 0.13, 0.44)
    ;((mind.landing = {
      y: source.y,
      length: fraction3,
      since: source.clock,
    }),
      (mind.wait = Math.max(mind.wait, source.clock + fraction3 + 0.16)))
  } else frames - /** @type {DuelTypes.Contact} */ (hits.at(-1)).frame < 6 && (mind.followThrough = source.clock + 0.16)
}
function Sk(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {number} */ a) {
  let mind = origin.mind,
    tactics = mind.tactics
  if (
    (Vt(origin, yawTo(origin, target), t.tick),
    a < 0.27
      ? setAnimationClip(origin, 'combo_attack_01_02', Math.min(0.14, a))
      : setAnimationClip(origin, 'parry_l', Math.min(0.23, a - 0.27)),
    a < 0.49)
  )
    return
  Ce(origin, 'hunt')
  let o = Math.max(tactics.lastGuard, tactics.lastRoll) >= mind.feintAt
  ;((tactics.intent = o ? 'press' : 'circle'), (tactics.until = mind.wait = origin.clock + (o ? 0.06 : 0.24)))
}
function Pk(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    /** @type {Finish.Footwork|undefined} */ i = cv(t, origin, target)
  if (i) {
    if ((Ce(origin, 'hunt'), (mind.wait = origin.clock + (i.rest ?? 0)), i.combo)) {
      let r = Jv(t, origin, target, i.combo, /** @type {boolean} */ (i.blocked), qa)
      return (
        setDuelIntent(origin, i.blocked ? 'withdraw' : 'press'),
        r?.move
          ? bt(
              t,
              origin,
              target,
              r.move,
              r.kind,
              r.leadAim != null
                ? {
                    leadAim: r.leadAim,
                  }
                : null,
            )
          : void 0
      )
    }
    if (i.mindgame) {
      let /** @type {Finish.Next} */ r = Mv(t, origin, target, i.mindgame, /** @type {boolean} */ (i.blocked), qa)
      return (
        setDuelIntent(origin, i.blocked ? 'withdraw' : 'press'),
        r?.stage ? Ce(origin, r.stage) : r?.move ? bt(t, origin, target, r.move, r.kind) : void 0
      )
    }
    if (i.arena) {
      let /** @type {Finish.Next} */ r = d2(t, origin, target, /** @type {boolean} */ (i.blocked), qa)
      return (
        setDuelIntent(origin, i.blocked ? 'withdraw' : 'press'),
        r?.stage ? Ce(origin, r.stage) : r?.move ? bt(t, origin, target, r.move, r.kind) : void 0
      )
    }
    if (i.adapt) {
      let r = /** @type {Finish.Next} */ (A2(t, origin, target, /** @type {DuelTypes.FootworkReply} */ (i), qa))
      return (
        setDuelIntent(origin, i.blocked || (i.ward && !i.met) ? 'withdraw' : 'press'),
        r?.stage
          ? Ce(origin, r.stage)
          : r?.move
            ? bt(
                t,
                origin,
                target,
                r.move,
                r.kind,
                r.leadAim != null
                  ? {
                      leadAim: r.leadAim,
                    }
                  : null,
              )
            : void 0
      )
    }
    if (
      (setDuelIntent(origin, i.pursue ? 'pursue' : /** @type {number} */ (i.rest) > 0.2 ? 'withdraw' : 'press', !!i.keepRead, i.carrySpeed ?? 0),
      i.counter)
    )
      return bt(
        t,
        origin,
        target,
        {
          ...riposte,
          ...i.counter,
          responseLead: 0.32,
        },
        'counter',
        {
          source: 'counter',
          reason: 'wardRiposte',
        },
      )
    if (i.attack) {
      let r =
          i.attack === 'quick'
            ? {
                ...quick2,
                responseLead: 0.33,
              }
            : i.attack === 'pursuitCut'
              ? pursuitCut2
              : ha(origin, target) && distanceXZ(origin, target) <= pursuit2.reach
                ? {
                    ...pursuit2,
                    responseLead: 0.3,
                  }
                : move3,
        o =
          i.attack === 'pursuitCut'
            ? {
                source: 'closeCarry',
                reason: 'stepCarryLunge',
              }
            : {
                source: 'defenseReply',
                reason: i.attack === 'quick' ? 'stepQuickReply' : 'stepCloseCut',
              }
      bt(t, origin, target, r, 'strike', o)
    }
  }
}
function Tk(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.SensedThreat|null} */ a) {
  let mind = origin.mind,
    tactics = mind.tactics
  if ((mind.practiceExecution || mind.bladePlan?.practice) && origin.clock < mind.wait) return ii(battle2, origin)
  if (mind.final) {
    let S = If(battle2, origin, target, {
      opening: opening3,
      sweep: sweep2,
      pursuit: pursuit2,
      quick: quick2,
    })
    S && bt(battle2, origin, target, S.move, S.kind)
    return
  }
  let o = !mind.spar && (mind.focus || origin.health > origin.maxHealth * 0.1),
    s =
      !mind.focus &&
      o &&
      origin.clock >= mind.cooldown &&
      !mind.chain &&
      !mind.combo?.active &&
      !mind.mindgame?.active &&
      !mind.arena?.active &&
      !mind.adapt?.active &&
      !mind.airPursuit?.active &&
      A0(mind, target.clock)
  if (
    o &&
    origin.clock >= mind.wait &&
    !mind.chain &&
    !mind.combo?.active &&
    !mind.mindgame?.active &&
    !mind.arena?.active &&
    !mind.adapt?.active &&
    !mind.airPursuit?.active &&
    !mind.rehearsal
  ) {
    let S = !mind.focus && !mind.bladePlan?.pending && Lf(battle2, origin, target)
    if (S) return (Ce(origin, 'blades'), rt(tactics), Rf(battle2, origin, target, S))
    if (!mind.focus && mind.phase === 2 && o && origin.clock >= mind.fragmentAt) {
      let L = Tp(mind)
      if (L >= 0) {
        if ((Ce(origin, 'cast'), rt(tactics), turnTowards(origin, target), sg(battle2, origin, target, L), mind.cast?.move)) {
          let attackKey = Jo(mind.cast.move),
            R = tactics.recentNative ?? [],
            previousKey = R.at(-1) ?? null,
            runLength = previousKey ? (R.length >= 2 && R[0] === R[1] ? 2 : 1) : 0
          mind.cast.choice = recordTacticalChoice(origin, {
            tick: origin.ticks,
            exchange: tactics.exchange,
            source: 'fragment',
            chosen: 'copy',
            attackKey,
            role: 'mirror',
            reason: 'fragmentProjection',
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
            eligibleNativeCount: 0,
            alternatives: [],
            candidates: [
              {
                id: 'copy',
                attackKey,
                role: 'mirror',
                native: !1,
                eligible: !0,
                rejectReason: null,
                score: 1,
              },
            ],
          })
        }
        return
      }
    }
    let _ = !mind.focus && !s && ya(battle2, origin, target)
    if (_) return (Ce(origin, 'execution'), Z0(battle2, origin, _))
    if (mind.routePane >= 0 && !s && !mind.mirrorPursuit) {
      if ((Ce(origin, 'transit'), Tf(origin, target, -1, -1, battle2))) {
        mind.routeAt =
          origin.clock +
          {
            easy: 16,
            hard: 13,
            nightmare: 10,
          }[battle2.rules.tier]
        return
      }
      Ce(origin, 'hunt')
    }
  }
  let distance = distanceXZ(origin, target),
    l =
      !!s &&
      origin.clock >= mind.wait &&
      !(mind.recording && !mind.recording.serial) &&
      distance <= (s.hits?.[0]?.reach > Ai ? Math.min(8.5, s.hits[0].reach * 0.85) : 3.2)
  if (!s && !mind.mirrorPursuit) {
    let S = kv(battle2, origin, target, a)
    if (S) return Ce(origin, S)
    let _ = O2(battle2, origin, target, a)
    if (_?.stage) return Ce(origin, _.stage)
  }
  if (!l) {
    let S = sv(battle2, origin, target, a, {
      defendOnly: !!s || !!mind.mirrorPursuit,
    })
    if (S)
      return (
        (mind.chain = null),
        (mind.mirrorPursuit = null),
        xt(origin, 'defend'),
        dt(origin, 'defend'),
        mn(origin, 'defend'),
        Wa(origin, 'defend'),
        la(origin, 'defend', {
          groundImmediate: !0,
        }),
        Ce(origin, S)
      )
  }
  let u = t2(battle2, origin, target)
  if (u) return u.stage === 'footwork' ? Ce(origin, 'footwork') : u.move ? bt(battle2, origin, target, u.move, u.kind) : void 0
  let /** @type {Finish.Mirror|null} */ f = og(battle2, origin, target)
  if (f) return f.move ? bt(battle2, origin, target, f.move, f.kind, f.options) : void 0
  if (!s && mind.mindgame?.respectPending) {
    let S = tf(battle2, origin, target, a, qa)
    if (S) {
      if (S.stage) return Ce(origin, S.stage)
      if (S.move) return bt(battle2, origin, target, S.move, S.kind)
    }
  }
  let d = mind.memory.findLast((S) => vt(mind, S)),
    reply = mind.chain ?? (d?.serial !== tactics.lastMove ? d : null),
    reach = reply?.hits?.[0]?.reach,
    m = V0(battle2, origin, target, distance),
    shot = !m && !mind.spar && distance > 4.05 && /** @type {number} */ (reach) > Ai && distance <= /** @type {number} */ (reach)
  if (!s && !mind.chain && !shot && distance <= 3.55 && origin.clock >= mind.wait) {
    let S = bc(battle2, origin, opening3, sweep2, pursuit2, quick2),
      _ = /** @type {Finish.Next} */ (kf(battle2, origin, target, S, qa))
    if (_) {
      if (_.stage) return Ce(origin, _.stage)
      if (_.move)
        return bt(
          battle2,
          origin,
          target,
          _.move,
          _.kind,
          _.leadAim != null
            ? {
                leadAim: _.leadAim,
              }
            : null,
        )
    }
  }
  if (!s) {
    let S = tf(battle2, origin, target, a, qa)
    if (S) {
      if (S.stage) return Ce(origin, S.stage)
      if (S.move) return bt(battle2, origin, target, S.move, S.kind)
    }
    let /** @type {Finish.Next} */ _ = s2(battle2, origin, target, a)
    if (_) {
      if (_.stage) return Ce(origin, _.stage)
      if (_.move) return bt(battle2, origin, target, _.move, _.kind)
    }
  }
  if (!s && !Mc(battle2, origin, target)) {
    let S = Zv(battle2, origin, target, qa)
    if (S) {
      if (S.stage === 'footwork') return Ce(origin, 'footwork')
      if (S.move) return bt(battle2, origin, target, S.move, S.kind)
    }
  }
  if (
    !kc(battle2, origin, target, distance, shot ? reach : 0, a) ||
    (!mind.memory.length && mind.recording?.hits.length) ||
    (s && mind.recording && !mind.recording.serial)
  )
    return
  if (s) return bt(battle2, origin, target, s, 'predict')
  let x = mind.chain
      ? null
      : Nu(battle2, origin, target, {
          opening: opening3,
          sweep: sweep2,
          pursuit: pursuit2,
          quick: quick2,
          pursuitCut: pursuitCut2,
          shot,
          reply,
        }),
    g = mind.chain ?? /** @type {DuelTypes.Pattern} */ (shot ? reply : /** @type {NonNullable<typeof x>} */ (x).move),
    y = tactics.recentNative ?? [],
    w =
      !mind.spar && y.length >= 2 && y[0] === y[1]
        ? [quick2, sweep2, pursuit2, opening3].filter((S) => S.native !== y[0])
        : [quick2, sweep2, pursuit2, opening3],
    M = w[ln(battle2.state.seed, tactics.exchange, 'fallback', w.length)],
    k = mind.panes.find((pane) => pane.move && !pane.broken && vt(mind, pane.move))?.move ?? null,
    /** @type {DuelTypes.Pattern} */ z = mind.spar && g.frames ? (distance > 2.65 ? pursuit2 : quick2) : vt(mind, g) ? g : k && tactics.exchange % 2 === 0 ? k : M
  if (!mind.chain && !shot) {
    let S = /** @type {Finish.Next} */ (kf(battle2, origin, target, z, qa))
    if (S) {
      if (S.stage) return Ce(origin, S.stage)
      if (S.move)
        return bt(
          battle2,
          origin,
          target,
          S.move,
          S.kind,
          S.leadAim != null
            ? {
                leadAim: S.leadAim,
              }
            : null,
        )
    }
  }
  if (
    mind.spar &&
    !mind.chain &&
    !shot &&
    !tactics.bait &&
    tactics.intent === 'pursue' &&
    (m || !z.frames) &&
    distance > 2.85 &&
    distance <= 4.05 &&
    Math.abs(tactics.drift) < 1.9 &&
    tactics.flight < 1.3
  )
    return bt(battle2, origin, target, move3, 'strike', {
      source: 'spar',
      reason: 'sparCloseCut',
    })
  if (Mc(battle2, origin, target)) {
    ;(x?.decision &&
      recordTacticalChoice(origin, {
        ...x.decision,
        source: 'feint',
        chosen: 'feint',
        attackKey: null,
        role: 'delay',
        reason: tactics.guards > 0.36 || tactics.rolls > 0.38 || tactics.reversals >= 2 ? 'feintHabit' : 'feintTempo',
      }),
      Ce(origin, 'feint'),
      rt(tactics),
      (tactics.feinted = tactics.exchange),
      (tactics.bait = !0),
      (mind.feintAt = origin.clock),
      tn(battle2, origin, 'feint'))
    return
  }
  let chain = mind.chain
  mind.chain = null
  let b = z
  if (o && !chain && mind.phase === 2 && mind.memory.length > 1 && tactics.exchange % 2 === 1) {
    let S = (/** @type {DuelTypes.Recording} */ _) => vt(mind, _) && _.pane !== b.pane
    mind.chain = mind.memory.findLast((_) => S(_) && _.outcome === 'hit') ?? mind.memory.findLast(S)
  }
  let decision = x && b === x.move ? x.decision : null,
    C = decision
      ? {
          decision,
        }
      : chain && b === chain
        ? {
            source: 'chain',
            reason: 'phaseChainCopy',
          }
        : shot && b === reply
          ? {
              source: 'rangedReply',
              reason: 'rangedCopyReply',
            }
          : mind.spar && g?.frames
            ? {
                source: 'spar',
                reason: 'sparNativeOverride',
              }
            : b === k
              ? {
                  source: 'fallback',
                  reason: 'brokenPaneSwap',
                }
              : {
                  source: 'fallback',
                  reason: 'brokenPaneFallback',
                }
  bt(battle2, origin, target, b, b.frames ? 'copy' : 'strike', C)
}
function bg(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n) {
  let mind = enemy.mind
  ;(ts(enemy), Ce(enemy, 'perfect'), rt(mind.tactics), (mind.followThrough = 0), r1(t, enemy, n))
}
function Ak(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n) {
  let mind = enemy.mind
  ;(Ce(enemy, 'hunt'),
    jr(enemy, n, 1.65),
    turnTowards(enemy, n),
    (mind.resumed = n.clock),
    (mind.openUntil = mind.wait = enemy.clock + zo),
    (mind.deadline = Math.max(mind.deadline, mind.wait + 0.9)),
    (mind.fragmentAt = mind.wait + 1.2),
    (enemy.floor = mind.splits < 2 ? Gf[2] * enemy.maxHealth : floor2),
    setDuelIntent(enemy, 'withdraw'))
}
function Qc(/** @type {DuelTypes.Morrow} */ actor) {
  let mind = actor.mind,
    n = (actor.clock - /** @type {NonNullable<DuelTypes.Mind['landing']>} */ (mind.landing).since) / /** @type {NonNullable<DuelTypes.Mind['landing']>} */ (mind.landing).length
  ;((actor.y = /** @type {NonNullable<DuelTypes.Mind['landing']>} */ (mind.landing).y * (1 - clamp(n) ** 2)),
    setAnimationClip(
      actor,
      n > 0.72 ? 'attack_air_to_floor_02_end' : 'attack_air_to_floor_02_loop',
      n > 0.72 ? (n - 0.72) * /** @type {NonNullable<DuelTypes.Mind['landing']>} */ (mind.landing).length : n * /** @type {NonNullable<DuelTypes.Mind['landing']>} */ (mind.landing).length,
    ),
    n >= 1 && (mind.landing = null))
}
function Ck(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ n) {
  let mind = actor.mind
  if (n.ultimate) return
  mind.decision ||
    ((n.held = !1),
    (n.opacity = 1),
    (actor.stun = actor.y = mind.followThrough = 0),
    (mind.chain = mind.landing = null),
    xt(actor, 'decision'),
    dt(actor, 'decision'),
    mn(actor, 'decision', !0),
    Wa(actor, 'decision'),
    la(actor, 'decision', {
      groundImmediate: !0,
    }),
    Ga(actor, n),
    sn(actor),
    Ce(actor, 'decision'),
    rt(mind.tactics),
    mind.final || Df(actor),
    Jr(actor),
    wg(actor, n))
  let decision = /** @type {DuelTypes.Decision} */ (mind.decision)
  if (
    ((decision.stage === 'return' || decision.stage === 'opening' || (decision.stage === 'challenge' && !mind.cast)) && sn(actor, n),
    !actor.present)
  ) {
    let o = yg(t, actor, n)
    ;(decision.stage === 'return' && jr(actor, n, 2.55), o && (Ce(actor, 'hunt'), Zc(t, actor)))
    return
  }
  if (mind.landing) return Qc(actor)
  if (decision.stage === 'opening') {
    ;(turnTowards(actor, n, 0.15),
      advanceLoopingClip(actor, /** @type {{idle:string}} */ (Ft.weapons.get(actor.weapon)).idle, t.tick),
      actor.clock >= mind.openUntil && Zc(t, actor))
    return
  }
  if ((Vu(t, actor, n), mind.cast)) return _g(t, actor, n)
  let r = If(t, actor, n)
  r && bt(t, actor, n, r.move, r.kind)
}

export { _g, Sk, Pk, Tk, bg, Ak, Qc, Ck }
