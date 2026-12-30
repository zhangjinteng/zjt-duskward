// 对决阶段的逐帧调度与战斗初始化。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
/** @import * as CombatTypes from '../../../types/combat.ts' */
import { CombatSimulation, fighterDriver } from '../../combat/damage.js'
import { d as Ft } from '../../animation/locomotion.js'
import { T as Ve } from '../../skills/techniques.js'
import { b as hp } from '../../config/evasion.ts'
import { Fc as K } from '../../vendor/three-webgl.js'
import {
  turnTowards,
  clampToRing,
  createRingConstraint,
  setAnimationClip,
  INTERCEPTED,
  a as PI,
  sinAngle,
  cosAngle,
  clamp,
  shortestAngleDelta,
} from '../../combat/unit.js'
import { Pp, _a, di, outerRadius, Fp, Dp, Ep } from './mirror-panes.js'
import { lh, uh } from './reflection.js'
import { t1, La, Gi, eu, tu, o1, za } from './arrival-effects.js'
import { pn, Gu, k0, b0, z0, Br, Go, qu, R0, W0 } from './duel-timing.js'
import { rt, setDuelIntent, Vu } from './prediction.js'
import { Ku, ev, tv, nv, lv } from './clinch.js'
import { vv, ju, xv, dt, yv, zv } from './signature.js'
import { Yv, xt, Xv } from './air-combo.js'
import { e2, i2, mn, o2, f2, M2, Wa, z2, S2 } from './followups.js'
import { T2, bf, E2, la, W2 } from './feints.js'
import { U2, N2, en, Ga, ng, ig, rg } from './pursuit.js'
import {
  Lf,
  Rf,
  pg,
  hg,
  mg,
  Df,
  ts,
  vg,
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
  Mk,
  Bf,
  bk,
  riposte,
  qa,
  bt,
  Wf,
  Cg,
  zk,
} from './glass-break.js'
import { _g, Sk, Pk, Tk, bg, Ak, Qc, Ck } from './finisher.js'

var morrowDriver = {
    step(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor) {
      let mind = actor.mind,
        a = battle2.unit('p1'),
        i = actor.clock - mind.since
      if ((battle2.flashes.fade(actor, battle2.tick * 6.8), (actor.trail = 0), !battle2.result && actor.health <= floor2 && Pg(battle2, actor)))
        return Ck(battle2, actor, a)
      if (
        ((actor.clock >= mind.followThrough || mind.stage !== 'hunt' || actor.health <= actor.floor) && sn(actor),
        battle2.result === '战败')
      )
        return ju(actor, i)
      if (battle2.result || actor.health <= floor2) return ii(battle2, actor)
      for (let pane of mind.panes) pane.move && (pane.age += battle2.tick)
      if ((o2(battle2, actor, a), mind.awake < 1 || mind.stage === 'awaken')) return Mk(battle2, actor, a, i)
      if (mind.stage === 'turn') return bk(battle2, actor, a, i)
      if (
        (!mind.focus &&
          mg(actor, battle2.rules.tier) &&
          (xt(actor, 'final'),
          dt(actor, 'final'),
          mn(actor, 'final', !0),
          Wa(actor, 'final'),
          la(actor, 'final', {
            groundImmediate: !0,
          }),
          Df(actor, mind.splits === 1)),
        mind.final && vg(battle2, actor),
        mind.future)
      ) {
        uh(battle2, actor, a) && Bf(battle2, actor, a)
        return
      }
      if (mind.split) {
        ;(z0(battle2, actor, a),
          !mind.split &&
            mind.bladePlan?.pending &&
            !di(mind) &&
            ((mind.bladePlan.pending = !1), (actor.floor = is[1] * actor.maxHealth)),
          !mind.split && mind.stage === 'split' && (Ce(actor, 'hunt'), setDuelIntent(actor, 'press')))
        return
      }
      if (a.ultimate) {
        ;(actor.stun > 0 && (actor.stun = Math.max(0, actor.stun - battle2.tick)),
          (mind.airPursuit?.active || mind.cast?.move?.airPursuit) &&
            (la(actor, 'ultimate', {
              cooldown: bf(battle2.rules.tier),
            }),
            actor.y > 0 && (mind.airPursuit.ultDrop = !0)),
          actor.y > 0 &&
            !mind.aerial &&
            (mind.airPursuit?.ultDrop || mind.stage === 'stunned') &&
            ((actor.y = Math.max(0, actor.y - battle2.tick * 9.5)),
            actor.y <= 0 && mind.airPursuit && (mind.airPursuit.ultDrop = !1)),
          (mind.tactics.sample = null),
          (mind.ultHeld = !0))
        return
      }
      if (mind.ultHeld) {
        if (
          ((mind.ultHeld = !1),
          (mind.tactics.sample = null),
          mind.airPursuit?.ultDrop && ((mind.airPursuit.ultDrop = !1), actor.y > 0.01 && !mind.landing))
        ) {
          let fraction = clamp(Math.sqrt(actor.y / 14), 0.13, 0.4)
          ;((mind.landing = {
            y: actor.y,
            length: fraction,
            since: actor.clock,
          }),
            (mind.wait = Math.max(mind.wait, actor.clock + fraction + 0.14)))
        }
        if (actor.stun > 0) {
          let o = battle2.rules.tier === 'easy' ? 0.72 : 0.42
          ;((actor.stun = actor.stunLength = Math.min(actor.stun, o)), (mind.since = actor.clock))
        } else mind.stage === 'stunned' && (Ce(actor, 'hunt'), (mind.wait = actor.clock + 0.24), setDuelIntent(actor, 'withdraw'))
      }
      if (mind.perfect) {
        o1(battle2, actor, a) && Ak(battle2, actor, a)
        return
      }
      if (mind.stage === 'record') {
        ;(turnTowards(actor, a, 0.18), ii(battle2, actor))
        let o = [mind.recording, mind.flying].some((s) => s && s.frames[0].tick <= Gi)
        return battle2.state.frame >= Gi && /** @type {NonNullable<DuelTypes.Mind['book']>} */ (mind.book).best.length && !o ? (tu(mind), bg(battle2, actor, a)) : void 0
      }
      if (mind.blades) {
        let theft = mind.blades.theft
        if ((!theft || theft.broken) && (actor.health <= actor.floor || (mind.splits < mind.phase && actor.clock >= mind.deadline)))
          ((actor.y = 0),
            sn(actor),
            mind.bladePlan && (mind.bladePlan.next = Math.max(mind.bladePlan.next, actor.clock + 4.5)),
            Ce(actor, 'hunt'))
        else {
          let s = hg(battle2, actor, a)
          s &&
            (Ce(actor, 'hunt'),
            sn(actor),
            s.landed ? ((mind.wait = actor.clock + /** @type {{wait:number}} */ (s).wait), setDuelIntent(actor, 'press')) : ti(battle2, actor, s.opening))
          return
        }
      }
      if (mind.execution) {
        let execution = mind.execution
        if (actor.health <= actor.floor && !a.held && execution.stage !== 'recover') Ce(actor, 'hunt')
        else {
          let s = tv(battle2, actor, a)
          s !== void 0 &&
            (Ce(actor, 'hunt'),
            (mind.wait = actor.clock + s),
            setDuelIntent(actor, execution.reversed || execution.stage === 'miss' ? 'withdraw' : 'press'))
          return
        }
      }
      ;(Vu(battle2, actor, a), Xv(battle2, actor, a))
      let r = R0(battle2, actor, a)
      if (
        (yv(battle2, actor, a, r),
        S2(battle2, actor),
        W2(battle2, actor, a),
        mind.landing ||
          (mind.stage === 'hunt' &&
            mind.airPursuit?.active &&
            (la(actor, 'staleHunt', {
              scheduleLanding: !0,
            }),
            mind.landing)))
      )
        return Qc(actor)
      if (mind.stage === 'hunt' && actor.y > 0.01) {
        let fraction2 = clamp(Math.sqrt(actor.y / 14), 0.13, 0.44)
        return (
          (mind.landing = {
            y: actor.y,
            length: fraction2,
            since: actor.clock,
          }),
          Qc(actor)
        )
      }
      if (
        (mind.transit && actor.present && actor.health <= actor.floor && (Ga(actor, a), xt(actor, 'threshold'), Ce(actor, 'hunt')),
        mind.transit &&
          mind.transit.stage === 'run' &&
          (!en(mind, mind.transit.entry) || !en(mind, mind.transit.exit)) &&
          (Ga(actor, a), xt(actor, 'lostPane', 1.2), Ce(actor, 'hunt')),
        mind.transit)
      ) {
        let transit = mind.transit
        if (ig(battle2, actor, a)) {
          if ((Ga(actor, a), Ce(actor, 'hunt'), sn(actor), transit.aborted)) {
            transit.aborted === 'blocked'
              ? (xt(actor, 'transitBlocked', 1.2), rt(mind.tactics), (mind.wait = actor.clock + 0.42), setDuelIntent(actor, 'withdraw'))
              : transit.aborted === 'lostPane'
                ? (xt(actor, 'lostPane', 1.2), rt(mind.tactics), (mind.wait = actor.clock + 0.28), setDuelIntent(actor, 'withdraw'))
                : xt(actor, transit.aborted)
            return
          }
          let s = e2(battle2, actor, a)
          if (s?.move) return (setDuelIntent(actor, 'press'), bt(battle2, actor, a, s.move, s.kind))
          if (s?.chase) {
            ;((mind.wait = actor.clock + 0.05), setDuelIntent(actor, 'press'))
            return
          }
          let /** @type {DuelTypes.Response|null|undefined} */ c = rg(battle2, actor, a, transit)
          if (c?.move) return (setDuelIntent(actor, 'press'), bt(battle2, actor, a, c.move, c.kind, c.options))
          if (c?.pursue) {
            ;((mind.wait = actor.clock), setDuelIntent(actor, 'pursue', !0))
            return
          }
          ;((mind.wait = actor.clock + 0.17), setDuelIntent(actor, 'press'))
        }
        return
      }
      if (mind.stage === 'cast') return _g(battle2, actor, a)
      if (!mind.focus) {
        if (mind.phase === 2 && mind.phrase?.length && actor.health <= actor.floor) return bg(battle2, actor, a)
        if (mind.splits < mind.phase && (actor.health <= actor.floor || actor.clock >= mind.deadline)) {
          ;(ts(actor), Ce(actor, 'split'))
          let bladePlan = mind.bladePlan
          return (
            mind.phase === 1 && bladePlan?.stolen && bladePlan.crossed && !bladePlan.combined && di(mind)
              ? ((bladePlan.pending = !0), (actor.floor = 0.46 * actor.maxHealth))
              : (mind.phase !== 2 || !mind.phrase?.length) &&
                (actor.floor = Math.max(floor2, is[mind.targetPhase] * actor.maxHealth)),
            mind.book && (mind.book.recent.length = mind.book.steps.length = 0),
            b0(battle2, actor, a)
          )
        }
        if (mind.bladePlan?.pending && actor.health <= actor.floor && actor.stun <= 0) {
          let bladePlan2 = mind.bladePlan
          if (((bladePlan2.pending = !1), (actor.floor = is[1] * actor.maxHealth), di(mind))) {
            bladePlan2.next = actor.clock
            let s = Lf(battle2, actor, a)
            if (s?.lanes.length) return (Ce(actor, 'blades'), rt(mind.tactics), Rf(battle2, actor, a, s))
          }
        }
        if (actor.health <= actor.floor && actor.floor > 0 && !mind.bladePlan?.pending)
          return ((mind.locked = a.locked), mind.phase === 1 ? (Ce(actor, 'future'), lh(battle2, actor, a)) : Bf(battle2, actor, a))
      }
      if (actor.clock < mind.openUntil && !actor.stun) return (rt(mind.tactics), turnTowards(actor, a, 0.2), ii(battle2, actor))
      if (mind.stage === 'feint') return Sk(battle2, actor, a, i)
      if (mind.stage === 'mindgame') {
        let o = zv(battle2, actor, a, r, qa)
        o?.stage
          ? Ce(actor, o.stage)
          : o?.move &&
            bt(battle2, actor, a, o.move, o.kind, {
              source: 'mindgame',
            })
        return
      }
      if (mind.stage === 'arena') {
        let /** @type {DuelTypes.Response|null|undefined} */ o = f2(battle2, actor, a, qa)
        o?.stage ? Ce(actor, o.stage) : o?.move && bt(battle2, actor, a, o.move, o.kind)
        return
      }
      if (mind.stage === 'adapt') {
        let o = T2(battle2, actor, a, qa)
        o?.stage
          ? Ce(actor, o.stage)
          : o?.move &&
            bt(
              battle2,
              actor,
              a,
              o.move,
              o.kind,
              o.leadAim != null
                ? {
                    leadAim: o.leadAim,
                  }
                : null,
            )
        return
      }
      if (mind.stage === 'airPursuit') {
        let /** @type {DuelTypes.Response|null|undefined} */ o = U2(battle2, actor, a)
        o?.stage ? Ce(actor, o.stage) : o?.move && bt(battle2, actor, a, o.move, o.kind, o.options)
        return
      }
      if (mind.stage === 'predict') return zk(battle2, actor, a, i)
      if (actor.stun > 0) {
        if (
          ((actor.stun = Math.max(0, actor.stun - battle2.tick)),
          actor.y > 0 && (actor.y = Math.max(0, actor.y - battle2.tick * 9.5)),
          vv(battle2, actor, i),
          !actor.stun)
        ) {
          if (actor.y > 0.01) {
            let fraction3 = clamp(Math.sqrt(actor.y / 14), 0.13, 0.44)
            mind.landing = {
              y: actor.y,
              length: fraction3,
              since: actor.clock,
            }
          }
          Ce(actor, 'hunt')
          let o = mind.tactics.reversals > 1 && mind.tactics.reversals % 2 === 0
          ;((mind.wait = actor.clock + (o ? 0.29 : 0.44)), setDuelIntent(actor, o ? 'press' : 'withdraw'))
        }
        return
      }
      if (actor.clock < mind.followThrough) {
        ;(setAnimationClip(actor, actor.clip, actor.time + battle2.tick), (actor.trail = mind.followThrough - actor.clock > 0.16 ? 1 : 0))
        return
      }
      if (mind.duelist.active) return Pk(battle2, actor, a)
      Tk(battle2, actor, a, r)
    },
    interrupt: ti,
    restrain(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor, /** @type {IdleTypes.PlanarPoint & {time:number; cycle:number}} */ position) {
      ;((actor.x = position.x), (actor.z = position.z), setAnimationClip(actor, 'hit_combat_f', position.time % position.cycle))
    },
    absorb(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ fighter, /** @type {DuelTypes.Challenger} */ fighter2, /** @type {number} */ a) {
      let mind = fighter.mind
      if (mind.decision) return mind.decision.stage !== 'opening' || a <= 0 ? null : ((mind.decision.passed = !0), a)
      let r = fighter2.action ?? /** @type {DuelTypes.Challenger & {start:number;id:string}} */ (fighter2),
        o = fighter2.action ? mind.marker : mind.shotMarker
      function s(/** @type {number} */ p) {
        let h = Math.min(p * fighter.armor, Math.max(0, fighter.health - fighter.floor))
        return (
          o && ((o.landed = !0), (o.damage = (o.damage ?? 0) + h)),
          h > 0 && fighter2.action?.id !== 'guard' && fighter2.action?.id !== 'counter' && z2(t, fighter),
          p
        )
      }
      let c = mind.flying?.start === r.start ? mind.flying : mind.recording
      if (c?.outcome === 'blocked' && c.start === r.start) return null
      if (
        fighter.clock < mind.openUntil ||
        mind.execution?.stage === 'miss' ||
        (mind.execution?.stage === 'recover' && mind.execution.reversed)
      )
        return s(a * 1.25)
      if (mind.stage === 'feint') return ((mind.tactics.bait = !1), ti(t, fighter, 0.62), s(a * 1.25))
      if (lv(t, fighter, fighter2, o)) return ((/** @type {DuelTypes.Marker} */ (o).defended = !0), INTERCEPTED)
      if (mind.mindgame?.active) {
        mind.mindgame.active.struck = !0
        let p = mind.mindgame.active
        if (
          mind.stage === 'mindgame' &&
          ((p.kind === 'signature' && p.stage === 'hold') || (p.kind === 'falseVuln' && p.stage === 'lure'))
        )
          return (ti(t, fighter, p.kind === 'signature' ? 0.72 : 0.62), s(a * 1.25))
        if (mind.stage === 'mindgame' && p.kind === 'intimidate') return (ti(t, fighter, 0.58), s(a * 1.25))
      }
      if (
        (mind.arena?.active && (mind.arena.active.struck = !0),
        mind.adapt?.active && ((mind.adapt.active.struck = !0), mind.stage === 'adapt'))
      )
        return (ti(t, fighter, 0.62), s(a * 1.25))
      let l = N2(t, fighter, fighter2, a)
      if (l) return (ti(t, fighter, l.interruptSeconds), s(a * l.bonus))
      let u = ng(t, fighter, fighter2, a, o)
      if (u) return (ti(t, fighter, u.interruptSeconds), s(a * u.bonus))
      if (mind.stage !== 'predict') return s(fighter.stun ? a * 1.25 : a)
      if (
        (!fighter2.action && mind.flying && mind.flying.start <= (mind.cast?.triggerStart ?? -1)) ||
        (c?.serial === mind.read && c.start === r.start) ||
        (c && c.start === mind.cast?.triggerStart)
      )
        return s(a)
      let d = c?.start === r.start
      return _a(/** @type {DuelTypes.Cast} */ (mind.cast).move, d ? c : r, fighter2.weapon) && Wf(/** @type {DuelTypes.ActiveWarning} */ (mind.warning), fighter2)
        ? (d && (/** @type {DuelTypes.Recording} */ (c).outcome = 'blocked'),
          tn(t, fighter, 'caught', /** @type {string} */ (mind.expected)),
          bt(t, fighter, fighter2, riposte, 'counter', {
            source: 'counter',
            reason: 'caughtPredict',
            tickOffset: fighter.hitstop > 0 ? 0 : 1,
          }),
          null)
        : (Cg(t, fighter), s(a * 1.25))
    },
    finish(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ unit) {
      sn(unit)
      let n = battle2.unit('p1')
      ;((n.held = !1),
        (n.opacity = unit.mind.future?.stage === 'fall' ? 0 : 1),
        unit.mind.transit && (Ga(unit, n), clampToRing(unit, battle2.rules.ring)),
        (unit.mind.aerial = null),
        xt(unit, 'finish'),
        dt(unit, 'finish'),
        mn(unit, 'finish', !0),
        Wa(unit, 'finish'),
        la(unit, 'finish', {
          groundImmediate: !0,
        }),
        Ce(unit, 'end'),
        (unit.y = unit.trail = 0),
        unit.mind.future && (unit.opacity = 0),
        (unit.stun = 0),
        turnTowards(unit, n),
        battle2.result === '战败' ? ju(unit, 0) : setAnimationClip(unit, Ve.idle, 0, !0),
        tn(battle2, unit, battle2.result === '胜利' ? 'win' : battle2.result === '战败' ? 'loss' : 'timeout'))
    },
  },
  Lk = {
    ...fighterDriver,
    finish(/** @type {DuelTypes.Duel} */ t, /** @type {RuntimeTypes.Fighter} */ e) {
      ;(fighterDriver.finish(t, e), t.result === 'Timeout' && ((e.ultimate = null), (e.staged = !1)))
    },
    attackMarker(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Challenger} */ fighter, /** @type {number} */ reach, /** @type {string} */ a, /** @type {DuelTypes.Challenger | RuntimeTypes.Projectile} */ i) {
      let mind = battle2.unit('morrow').mind
      if (mind.aerial) return Dp(mind.aerial, fighter, i)
      if (mind.split || mind.future || mind.perfect || mind.stage === 'turn') return
      if (i === fighter.projectile) {
        mind.shotMarker = {
          reach,
          heavy: a === 'heavy',
          landed: !1,
          ...qu(fighter, i, reach, a),
        }
        return
      }
      if (!Br(fighter.action)) return
      mind.blades && pg(battle2, battle2.unit('morrow'), fighter, reach)
      let o = (mind.marker ??= {
        reach: 0,
        heavy: !1,
        landed: !1,
      })
      ;((o.reach = Math.max(o.reach, reach ?? battle2.rules.ring * 2)),
        (o.heavy ||= a === 'heavy'),
        Object.assign(o, qu(fighter, i, reach, a)))
    },
    permits(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Challenger} */ e, /** @type {string} */ n) {
      let {
        execution,
        future,
        split,
        blades,
        aerial,
        perfect,
        decision,
        stage,
      } = t.unit('morrow').mind
      return aerial
        ? Fp(aerial, n)
        : (blades || perfect || decision || stage === 'record') && n === 'ult'
          ? !1
          : e.held
            ? Ku(e, /** @type {DuelTypes.Finish} */ (execution), n)
            : future
              ? n === 'roll' || n === 'jump' || n === 'dash'
              : !split || (n !== 'ult' && n !== 'sky')
    },
    command(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Challenger} */ e, /** @type {CombatTypes.FrameInput} */ position) {
      if (e.held) {
        let execution = t.unit('morrow').mind.execution
        if (
          (execution?.stage === 'recover' && !execution.reversed ? ev(t, e, execution, position) : (e.pressed.dodge = !!position?.dodge),
          execution && !execution.reversed && (execution.stage === 'launch' || execution.stage === 'through'))
        ) {
          let o = (position?.x || 0) * cosAngle(/** @type {DuelTypes.Finish} */ (execution).exit.yaw) - (position?.z || 0) * sinAngle(/** @type {DuelTypes.Finish} */ (execution).exit.yaw)
          Math.abs(o) > 0.15 && (/** @type {DuelTypes.Finish} */ (execution).steer = clamp(o, -1, 1))
        }
        return
      }
      let queue = e.queue
      fighterDriver.command(t, e, position)
      let split = t.unit('morrow').mind.split
      split && e.queue !== queue && e.queue?.id === 'guard' && (e.queue.lane = Gu(split.yaw, /** @type {IdleTypes.PlanarPoint} */ (position)))
    },
    step(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Challenger} */ fighter, /** @type {CombatTypes.FrameInput} */ n) {
      let lane = fighter.queue?.lane,
        enemy = t.unit('morrow'),
        mind = enemy.mind
      if (((mind.marker = mind.shotMarker = null), mind.aerial)) return Ep(t, fighter, n, enemy)
      if (
        (fighterDriver.step(t, fighter, n),
        !(t.result || mind.perfect || mind.future || mind.stage === 'turn' || (mind.transit && !enemy.present)))
      ) {
        if (fighter.held) return Go(t, enemy, fighter)
        if ((k0(mind, enemy, fighter), mind.side && mind.repeats >= 2 && (mind.habit = mind.side), !mind.split)) return Go(t, enemy, fighter)
        fighter.action?.id === 'guard' &&
          ((fighter.action.lane ??= lane ?? 1), turnTowards(fighter, mind.split.points[/** @type {number} */ (fighter.action.lane)]))
      }
    },
  }
/** @param {import('./contracts.ts').DuelOptions} [options] @returns {DuelTypes.Duel} */
function createDuelSimulation({
  seed = 1,
  stage = 'arena',
  tier = 'easy',
  start,
  image,
  approach,
  primary = Ve.id,
  secondary = null,
} = {}) {
  let practice = stage === 'blades',
    l =
      (tier === 'easy' || tier === 'hard') && (stage === 'arena' || stage === 'pursuit' || stage === 'return' || stage === 'duel'),
    rules = hp({
      perfectWindows: Object.freeze({
        nodachi: 0.12,
        gunner: 0.12,
        'gun-sword': 0.17,
      }),
      tier,
      ring: outerRadius,
      startEnergy: practice ? 1 : 0,
      parryWindow: pn[tier].guard / 60 + 1e-9,
      jumpCancel: !0,
    }),
    combatSimulation = /** @type {DuelTypes.Duel & CombatSimulation} */ (new CombatSimulation({
      seed,
      rules,
      content: Ft,
      arena: createRingConstraint({
        fighter: outerRadius,
      }),
      judge: kk,
      engaged: !0,
    }))
  ;(l && weakSet2.add(combatSimulation), combatSimulation.drive('fighter', Lk).drive('morrow', morrowDriver))
  let d = (stage === 'pursuit' && tier === 'hard') || (stage === 'return' && tier === 'nightmare'),
    p = stage === 'reflection',
    h = stage === 'perfect',
    practiceExecution = stage === 'execution',
    v = stage === 'future',
    x = stage === 'aerial' && tier !== 'easy',
    rehearsal = stage === 'final',
    verdict = stage === 'verdict',
    spar = stage === 'spar',
    M = stage === 'focus',
    k = stage === 'duel' || M || spar || rehearsal || p || practiceExecution || v || verdict || practice || x || h,
    unit = /** @type {DuelTypes.Challenger} */ (combatSimulation.add('p1', {
      driver: 'fighter',
      seat: 0,
      x: start?.x ?? 0,
      z: start?.z ?? (k ? 2.75 : 6.1),
      yaw: start?.yaw ?? PI,
      health: 246,
      loadout: [primary, secondary],
    }))
  clampToRing(unit, outerRadius)
  let unit2 = /** @type {DuelTypes.Morrow} */ (combatSimulation.add('morrow', {
    driver: 'morrow',
    team: 'foe',
    kind: 'enemy',
    x: p || d ? 0 : (image?.x ?? 1.95),
    z: d ? 0 : (image?.z ?? -unit.z),
    health: pn[tier].hp,
    glare: 0.52,
  }))
  if (
    (sn(unit2, k || d ? null : unit),
    (unit2.floor = spar || M ? floor2 : unit2.maxHealth * is[0]),
    (unit2.present = !1),
    (unit2.mind = {
      spar,
      ...(M && {
        focus: !0,
      }),
      duelist: nv(tier),
      combo: Yv(primary),
      mindgame: xv(),
      arena: i2(),
      adapt: M2(),
      airPursuit: E2(),
      sight: null,
      stage: 'mirror',
      final: null,
      decision: null,
      verdict,
      rehearsal,
      since: 0,
      phase: 0,
      targetPhase: 0,
      awake: 0,
      still: 0,
      lastX: unit.x,
      lastZ: unit.z,
      wait: 0,
      cooldown: 0,
      serial: 0,
      read: 0,
      resumed: -1,
      memory: [],
      recording: null,
      flying: null,
      marker: null,
      shotMarker: null,
      broken: 0,
      book: t1(),
      phrase: null,
      perfect: null,
      habit: 0,
      openUntil: 0,
      reserveUltimate: !0,
      blades: null,
      bladePlan:
        spar || M
          ? null
          : {
              next: practice ? 0 : stage === 'duel' || practiceExecution ? 5 : 1.45,
              practice,
              stolen: !1,
              crossed: !1,
            },
      panes: Pp(),
      nextPane: 0,
      fragment: null,
      fragmentAt: 0,
      transit: null,
      routePane: -1,
      routeAt: 0,
      mirrorPursuit: null,
      aerial: null,
      future: null,
      execution: null,
      executionAt: practiceExecution ? 0 : 5.5,
      practiceExecution,
      cast: null,
      warning: null,
      expected: null,
      chain: null,
      choice: null,
      choices: [],
      tactics: W0(seed),
      feintAt: -1,
      landing: null,
      ultHeld: !1,
      followThrough: 0,
      splits: 0,
      split: null,
      splitParried: !1,
      escapeLane: null,
      deadline: 0,
      roll: null,
      side: 0,
      repeats: 0,
    }),
    clampToRing(unit2, outerRadius),
    (unit2.yaw = PI - unit.yaw),
    setAnimationClip(unit2, /** @type {{idle:string}} */ (Ft.weapons.get(unit2.weapon)).idle, 0, !0),
    (k || d) && Tg(combatSimulation, unit2, unit, d ? approach : null),
    practice && (unit2.mind.wait = 2.4),
    practiceExecution && (unit2.mind.wait = 0.8),
    (p || v || x) && ((unit2.mind.phase = unit2.mind.targetPhase = 1), (unit2.health = unit2.floor = unit2.maxHealth * Gf[1])),
    (v || x) && ((unit2.mind.splits = 1), (unit2.health = unit2.floor = unit2.maxHealth * is[1])),
    x && ((unit2.mind.locked = unit.locked), Bf(combatSimulation, unit2, unit)),
    h &&
      (Ce(unit2, 'record'),
      (unit2.mind.phase = unit2.mind.targetPhase = 2),
      (unit2.mind.splits = 2),
      (unit2.health = unit2.maxHealth * 0.35),
      (unit2.floor = unit2.maxHealth * eu)),
    rehearsal)
  ) {
    let mind = unit2.mind
    ;((mind.phase = mind.targetPhase = mind.splits = 2),
      (unit2.floor = floor2),
      (unit2.health =
        unit2.maxHealth * 0.1 +
        {
          easy: 29,
          hard: 31.6,
          nightmare: 34.2,
        }[tier]),
      (mind.wait = 2.35),
      (mind.bladePlan = null))
  }
  return (
    verdict &&
      ((unit2.mind.phase = unit2.mind.targetPhase = unit2.mind.splits = 2),
      (unit2.floor = floor2),
      (unit2.health = floor2 + 1),
      (unit2.mind.wait = 3)),
    combatSimulation
  )
}
function createDueTickCounter(/** @type {number} */ t) {
  let e = 0
  function n(/** @type {number} */ a) {
    if (a <= 0) return 0
    e += a
    let i = Math.max(0, Math.floor((e + 0.002 + 1e-9) / t))
    return ((e -= i * t), i)
  }
  return (
    Object.defineProperty(n, 'alpha', {
      get: () => Math.max(0, Math.min(1, e / t)),
    }),
    n
  )
}
function Fg() {
  let /** @type {keyof typeof za|null} */ t,
    /** @type {number} */ time,
    n = 0,
    a = 0,
    i = -2,
    r = 0,
    o = 0
  function s(/** @type {keyof typeof za} */ c, l = 0) {
    ;((t = c), (time = l))
  }
  return (/** @type {DuelTypes.Actor} */ actor, /** @type {DuelTypes.Morrow} */ enemy, /** @type {RuntimeTypes.Heading} */ position, /** @type {number} */ f, /** @type {number} */ d) => {
    actor.fullBodyAccent = !1
    let { stage, tactics, cast, mindgame } = enemy.mind,
      footwork = actor.footwork
    if (
      !(
        stage === 'hunt' ||
        stage === 'arena' ||
        (stage === 'cast' && cast && !cast.move?.frames && cast.index <= cast.delay) ||
        (stage === 'mindgame' && mindgame.active?.kind === 'respect')
      ) ||
      !footwork?.full ||
      actor.weapon !== Ve.id ||
      actor.dashing
    )
      return
    ;(i !== enemy.ticks - 1 && ((t = null), (n = a = 0)), (i = enemy.ticks))
    let y = ((actor.x - position.x) * Math.sin(actor.yaw) + (actor.z - position.z) * Math.cos(actor.yaw)) / f,
      w = tactics.intent === 'withdraw' || tactics.intent === 'watch' || tactics.intent === 'study' || tactics.intent === 'circle',
      M = y < -0.4 && (tactics.intent === 'withdraw' || stage === 'mindgame' || (d < 3.2 && (w || stage === 'arena'))),
      k = shortestAngleDelta(position.yaw, actor.yaw)
    a = d < 1.1 ? a * 0.92 + k : 0
    let z = t === 'brace_walk'
    ;(t && ((time += f), (z ? !M : time >= za[t].end || d > 2) && (t = null)),
      M
        ? t !== 'brace_walk' && s('brace_walk')
        : z && d < 1.2
          ? s('settle', 0.55)
          : d <= 1.8 && n >= 2.65 && enemy.clock >= r
            ? (n >= 4.45 ? s('sprint_stop', 0.567) : s('brake', 1), (r = enemy.clock + 1.1), (n = 0))
            : Math.abs(a) >= 0.58 &&
              enemy.clock >= o &&
              (s(a > 0 ? 'turn_l' : 'turn_r'), (o = enemy.clock + 1.1), (a = 0)),
      (n = M || d < 0.35 ? 0 : Math.max(d, n - 3.6 * f)),
      t &&
        ((actor.clip = za[t].clip),
        (actor.loop = t === 'brace_walk'),
        (actor.time = time),
        (footwork.full = !1),
        (actor.fullBodyAccent = t !== 'brace_walk')))
  }
}
function Rk(/** @type {DuelTypes.Sample[]} */ t, /** @type {number} */ e) {
  let n = 0,
    a = t.length
  for (; a - n > 1;) {
    let i = (n + a) >> 1
    t[i].tick <= e ? (n = i) : (a = i)
  }
  return t[n]
}
function Fk(/** @type {DuelTypes.Actor} */ actor, /** @type {DuelTypes.Beat} */ e, /** @type {number} */ n) {
  let { move, lane } = e,
    frame2 = move.frames[move.hits[0].frame],
    o = La(move) + n - e.at,
    s = o < move.frames[0].tick && move.lead.length ? move.lead : move.frames,
    actor2 = Rk(s, o),
    angle = lane.yaw - frame2.yaw,
    u = actor2.x - frame2.x,
    f = actor2.z - frame2.z,
    d = 1 / Math.max(1, Math.hypot(u, f) / 1.76),
    h = 0.48 + (move.hits[0].reach > 6 ? 0 : K.smoothstep(n, e.lock, e.at)) * Math.max(0, lane.travel - 1.91)
  ;((actor.x = lane.x + Math.sin(lane.yaw) * h + (u * Math.cos(angle) + f * Math.sin(angle)) * d),
    (actor.z = lane.z + Math.cos(lane.yaw) * h + (f * Math.cos(angle) - u * Math.sin(angle)) * d),
    (actor.y = actor2.y),
    (actor.yaw = actor.displayYaw = actor2.yaw + angle),
    (actor.weapon = actor2.weapon),
    (actor.secondary = actor2.secondary),
    (actor.clip = /** @type {string} */ (actor2.clip)),
    (actor.pitch = actor2.pitch),
    (actor.time = actor2.time),
    (actor.loop = actor2.loop),
    (actor.trail = actor2.trail),
    (actor.flash = (n >= e.lock ? 0.21 : 0) + 0.32 * (1 - K.smoothstep(n - e.pulse, 0, 8))),
    (actor.opacity =
      0.94 * K.smoothstep(n, e.show, e.show + 12) * (1 - K.smoothstep(n, e.until + 2, e.until + 18))))
}
function Dg(/** @type {DuelTypes.BattleView} */ t, /** @type {NonNullable<DuelTypes.Mind['perfect']>} */ e) {
  for (let beat of e.beats) {
    if (beat.trap || beat.broken || e.frame < beat.show || e.frame >= beat.until + 18) continue
    if (e.easy) {
      let beat2 = e.beats[beat.index - 1],
        beat3 = e.beats[beat.index + 1]
      if (
        (beat2 && !beat2.broken && e.frame <= beat2.until) ||
        (beat3 && !beat3.broken && e.frame > beat.until && e.frame >= beat3.show)
      )
        continue
    }
    let copy = t.copies[e.easy ? 0 : beat.index]
    ;(Fk(copy, beat, e.frame), t.actors.push(copy))
  }
}

export { createDuelSimulation, createDueTickCounter, Fg, Dg }
