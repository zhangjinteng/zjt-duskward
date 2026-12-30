// 闪避、偏转、推撞与擒抱。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as CombatTypes from '../../../types/combat.ts' */
/** @import * as ProgressTypes from '../../core/progress.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
import { startSkillCooldown } from '../../combat/damage.js'
import { h as ln } from '../../combat/moves.js'
import {
  moveWithinArena,
  turnTowards,
  setAnimationClip,
  advanceLoopingClip,
  damageAndFlash,
  a as PI,
  sinAngle,
  ca as executeParry,
  cosAngle,
  ea as rewardEvade,
  ga as classifyIncomingHit,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { cooldownReady, isMobilityAction } from '../../combat/mobility.ts'
import { pi } from './mirror-panes.js'
import { au, Hs, nu, u1 } from './arrival-effects.js'
import { Sa, p1, Xn, wa } from './motion-library.js'
import { Go, At, kt } from './duel-timing.js'
import { recordTacticalChoice, rt, Qa, $o, ha, Xu, K0, Or, hn, Rn, Pa, Ba, bi, ya, Nw } from './prediction.js'

function Yw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Finish} */ a) {
  let { ring } = battle2.rules,
    r = Xu * battle2.tick,
    o = Math.max(1, a.prepare - a.frame + 1),
    s = Math.min(1 / o, r / Math.max(0.001, distanceXZ(origin, a.origin))),
    origin2 = hn(origin)
  if (
    ((origin.yaw = a.yaw),
    Ba(origin, origin, a.origin, s, ring),
    a.take === 'shove' && distanceXZ(origin, target) < Math.min(a.spacing, distanceXZ(origin2, target)))
  ) {
    let u = Pa(target, yawTo(target, origin), a.spacing)
    Ba(origin, origin2, u, Math.min(1, r / Math.max(0.001, distanceXZ(origin2, u))), ring)
  }
  let l = distanceXZ(origin2, origin) > 0.001
  a.progress === 1 || (a.frame >= a.prepare && !l)
    ? setAnimationClip(origin, Xn(a.take + '_a').clip, (a.frame - a.prepare) * battle2.tick)
    : l
      ? advanceLoopingClip(origin, 'run_combat_fast_loop', battle2.tick)
      : setAnimationClip(origin, 'parry_l', Math.min(0.24, a.frame * battle2.tick))
}
/** @param {IdleTypes.PlanarPoint} [o] */
function Pc(/** @type {DuelTypes.Challenger} */ actor, /** @type {IdleTypes.PlanarPoint} */ e, /** @type {number} */ n, /** @type {string} */ a, /** @type {number} */ time, /** @type {number} */ r, /** @type {IdleTypes.PlanarPoint | undefined} */ o, s = 1) {
  let actor2 = Xn(a, time),
    l = Pa(e, n, actor2.forward, actor2.lateral)
  ;(Ba(actor, o ?? l, l, s, r), (actor.yaw = n + actor2.yaw), setAnimationClip(actor, actor2.clip, time))
}
function Xw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ origin, /** @type {DuelTypes.Finish} */ a) {
  let mind = enemy.mind,
    r = Or[battle2.rules.tier],
    o = distanceXZ(origin, a.mark) <= /** @type {DuelTypes.ActiveWarning} */ (mind.warning).reach
  ;((mind.warning = null), (a.perfect = !1))
  let s =
    o &&
    classifyIncomingHit(battle2, origin, {
      power: r.power,
      parry: !0,
      clearance: 1.12,
    })
  if (s === 'parried') {
    if ((mind.tactics.reversals++, origin.clock - /** @type {DuelTypes.Skill} */ (origin.action).start >= r.perfect * battle2.tick - 1e-9)) {
      executeParry(battle2, origin, enemy)
      return
    }
    ;(executeParry(battle2, origin, null, !0), (a.reversed = !0), ([a.entry, a.exit] = [a.exit, a.entry]))
  } else if (s !== 'hurt') {
    ;(s === 'evaded' && rewardEvade(battle2, origin),
      Rn(battle2, enemy, 'evade', origin),
      (enemy.radius = a.radius),
      (a.miss = a.take === 'tackle' ? 'slide' : 'pivot'),
      (a.start = hn(enemy)),
      bi(a, 'miss', Math.round(wa(a.miss).end / battle2.tick)))
    return
  }
  ;((origin.held = !0),
    (origin.action = origin.queue = origin.airJump = origin.stride = null),
    (origin.air = origin.trail = origin.combo = 0),
    (origin.dashing = origin.airSpent = !1),
    Go(battle2, enemy, origin),
    (enemy.solid = !1),
    (enemy.recoil = origin.recoil = null),
    (origin.hitstop = enemy.hitstop = a.reversed ? 0.083 : 0.05))
  let c = a.reversed ? origin : enemy,
    position = a.reversed ? enemy : origin
  ;((a.start = {
    ...hn(c),
    y: c.y,
  }),
    (a.caught = {
      ...hn(position),
      y: position.y,
    }),
    (a.leadYaw = a.yaw + (a.reversed ? PI : 0)))
  let u = Xn(a.take + '_a', a.contact),
    position2 = Pa(c, a.leadYaw, u.spacing - u.forward, -u.lateral)
  ;((a.socket = {
    x: lerp(position2.x, position.x, 0.5),
    z: lerp(position2.z, position.z, 0.5),
  }),
    (a.base = Pa(a.socket, a.leadYaw, -u.spacing)),
    (a.mark = {
      ...a.caught,
    }),
    Rn(battle2, enemy, a.reversed ? 'turnback' : 'clinch', position),
    bi(a, 'clinch', a.take === 'tackle' ? 6 : a.reversed ? 10 : 12))
}
function Kw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Finish} */ e, /** @type {DuelTypes.Challenger} */ n, /** @type {DuelTypes.Challenger} */ a) {
  let fraction = smoothStep01(e.progress * 1.6),
    release = e.contact + e.frame * battle2.tick
  if (
    (Pc(n, e.base, e.leadYaw, e.take + '_a', release, battle2.rules.ring, e.start, fraction),
    Pc(a, e.socket, e.leadYaw + PI, e.take + '_v', release, battle2.rules.ring, e.caught, fraction),
    (n.y = /** @type {DuelTypes.Sample} */ (e.start).y * (1 - fraction)),
    (a.y = e.caught.y * (1 - fraction)),
    e.progress < 1)
  )
    return
  ;((e.release = release),
    (e.sinceRelease = 0),
    (e.from = hn(a)),
    (e.to = Pa(e.entry, e.entry.yaw, 0.41)),
    (e.launchYaw = yawTo(e.from, e.to)),
    (e.follow = hn(n)))
  let o = e.reversed
    ? clamp(distanceXZ(e.from, e.to) / 34, 0.18, 0.28)
    : clamp(distanceXZ(e.from, e.to) / 30, 0.2, 0.36)
  bi(e, 'launch', Math.round(o / battle2.tick))
}
function Zw(/** @type {DuelTypes.Challenger} */ actor, /** @type {DuelTypes.Finish} */ e, /** @type {DuelTypes.Duel} */ battle2) {
  let time = (e.sinceRelease += battle2.tick)
  if (e.take === 'tackle') {
    let i = wa('slide', time)
    if ((Ba(actor, e.follow, Pa(e.follow, e.leadYaw, i.forward, i.lateral), 1, battle2.rules.ring), time <= i.end))
      (setAnimationClip(actor, i.clip, time), (actor.yaw = e.leadYaw))
    else {
      actor.yaw = e.leadYaw + PI
      let idle = battle2.content.weapons.get(actor.weapon).idle
      advanceLoopingClip(actor, idle, battle2.tick)
    }
  } else Pc(actor, e.base, e.leadYaw, 'shove_a', e.release + time, battle2.rules.ring)
}
var Vo = 15 / 30,
  No = wa('push', Vo),
  Yu = wa('push', No.end),
  zc = Yu.end - Vo,
  J0 = zc + 0.4,
  Sc = 0.26,
  Q0 = 0.08,
  j0 = 1.65,
  X0 = 1.55
function Jw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Finish} */ n, /** @type {DuelTypes.Challenger} */ actor) {
  let progress = n.progress
  if (n.stage === 'launch') {
    let time = (n.frame - n.frames) * battle2.tick + 0.23333333333333334
    if (
      (time < 0
        ? setAnimationClip(actor, Xn(n.take + '_v').clip, n.release + n.frame * battle2.tick)
        : setAnimationClip(actor, wa('push').clip, time),
      Ba(actor, n.from, n.to, progress * (1.32 - 0.32 * progress), battle2.rules.ring),
      (actor.yaw = n.leadYaw + PI + shortestAngleDelta(n.leadYaw, n.launchYaw) * smoothStep01(progress)),
      (actor.y = 1.05 * progress + 0.6 * sinAngle(PI * progress)),
      (actor.opacity = 1 - smoothStep01((progress - 0.84) / 0.16)),
      progress < 1)
    )
      return
    if (
      (Rn(battle2, enemy, 'ingress', n.entry, {
        pane: n.entry.pane,
      }),
      n.reversed)
    ) {
      enemy.present = !1
      let pane = pi(enemy.mind, n.entry.pane)
      Rn(battle2, enemy, 'shatter', n.entry, {
        pane,
        site: n.entry,
      })
    }
    bi(n, 'through', n.reversed ? 9 : 13)
  } else if (n.stage === 'through') {
    if (((actor.opacity = 0), progress < 1)) return
    ;((n.lip = Pa(n.exit, n.exit.yaw, 0.41)),
      (n.outYaw = n.exit.yaw + n.steer * 0.48),
      (n.floor = Pa(n.lip, n.outYaw, 4.45)),
      Ba(actor, n.lip, n.lip, 1, battle2.rules.ring),
      (actor.yaw = n.outYaw + PI),
      Rn(battle2, enemy, 'egress', n.exit, {
        pane: n.exit.pane,
      }),
      bi(n, 'exit', n.reversed ? 8 : 10))
  } else {
    if (
      (Ba(actor, n.lip, n.floor, progress * (1.26 - 0.26 * progress), battle2.rules.ring),
      (actor.y = 1.05 * (1 - progress * progress)),
      (actor.opacity = smoothStep01(progress / 0.24)),
      setAnimationClip(actor, wa('push').clip, lerp(7 / 30, Vo, progress)),
      progress < 1)
    )
      return
    n.rest = Pa(n.floor, n.outYaw, No.forward - Yu.forward, No.lateral - Yu.lateral)
    let r = n.reversed ? J0 + wa('rise').end : Sc + Q0 + wa('rise').end / j0
    ;(bi(n, 'recover', Math.round(r / battle2.tick)), Rn(battle2, enemy, 'slam', actor))
    let o = n.reversed ? battle2.events.at(-1) : null
    n.reversed ? ((enemy.present = !0), (battle2.unit('p1').held = !1)) : battle2.emit('hurt', actor, actor.x, 0.24, actor.z)
    let damage = damageAndFlash(battle2, actor, n.reversed ? 88 : Or[battle2.rules.tier].power)
    o && ((o.reversed = !0), (o.damage = damage))
  }
}
function Ku(/** @type {DuelTypes.Challenger} */ fighter, /** @type {DuelTypes.Finish} */ e, /** @type {string} */ n) {
  return (
    !!fighter.held &&
    e?.stage === 'recover' &&
    !e.reversed &&
    !e.rise &&
    !e.dodge &&
    isMobilityAction(n) &&
    cooldownReady(fighter.decks[fighter.weapon].cooldown[n] ?? 0, fighter.clock)
  )
}
function ev(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Challenger} */ e, /** @type {DuelTypes.Finish} */ n, /** @type {CombatTypes.FrameInput} */ a) {
  let i = a?.dodge && !e.pressed.dodge
  if (((e.pressed.dodge = !!a?.dodge), n.rise || n.dodge)) return
  let r =
    a?.skills ??
    (i
      ? [
          {
            action: 'roll',
          },
        ]
      : [])
  for (let fighter of r) {
    if (fighter.up || !fighter.action || fighter.cancel) continue
    let s = t.skill(e, fighter.action)
    if (s?.weapon === e.weapon && Ku(e, n, s.id)) {
      n.dodge = s.id
      return
    }
  }
}
function Qw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Finish} */ e, /** @type {DuelTypes.Challenger} */ actor, /** @type {IdleTypes.PlanarPoint} */ target) {
  let i = e.frame * battle2.tick,
    r = e.reversed ? zc : Sc,
    o = e.reversed ? J0 : e.dodge ? Sc : Sc + Q0
  if (((actor.yaw = e.outYaw + PI), i <= r)) {
    let d = r > 0 ? i / r : 1,
      p = wa('push', Vo + d * zc),
      h = Pa(e.floor, e.outYaw, No.forward - p.forward, No.lateral - p.lateral)
    ;(Ba(actor, h, h, 1, battle2.rules.ring), setAnimationClip(actor, p.clip, Vo + d * zc))
    return
  }
  if (i < o) {
    setAnimationClip(actor, wa('prone').clip, i - r)
    return
  }
  e.rise ||
    ((e.rise = 'rise'),
    (e.riseAt = Math.min(i, o)),
    !e.reversed &&
      e.dodge &&
      cooldownReady(actor.decks[actor.weapon].cooldown[e.dodge] ?? 0, actor.clock) &&
      (startSkillCooldown(battle2, actor, actor.weapon, e.dodge),
      (e.rise = 'roll'),
      (e.riseAt = Math.max(o, i - battle2.tick)),
      (e.frames = Math.round((e.riseAt + wa(e.rise).end / X0) / battle2.tick)),
      (e.progress = clamp(e.frame / e.frames))))
  let s = e.reversed ? 1 : e.rise === 'roll' ? X0 : j0,
    time = (i - (e.riseAt ?? o)) * s,
    l = wa(e.rise, time),
    u = Pa(e.rest, e.outYaw, -l.forward, -l.lateral)
  ;(Ba(actor, u, u, 1, battle2.rules.ring), setAnimationClip(actor, l.clip, time))
  let f = e.rise === 'roll' ? 0.57 : 1.05
  actor.yaw += shortestAngleDelta(actor.yaw, yawTo(actor, target)) * smoothStep01((time - f) / (l.end - f))
}
function tv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ n) {
  let mind = origin.mind,
    execution = /** @type {DuelTypes.Finish} */ (mind.execution),
    { ring } = battle2.rules
  if (((execution.progress = clamp(++execution.frame / execution.frames)), execution.stage === 'windup' || execution.stage === 'rush')) {
    let c = execution.stage === 'windup' ? execution.frame : execution.lead + execution.frame
    if (
      ((/** @type {DuelTypes.ActiveWarning} */ (mind.warning).progress = c / (execution.lead + execution.rush)),
      execution.locked || Nw(battle2, origin, n, execution, execution.lead + execution.rush - c),
      execution.stage === 'windup')
    )
      (Yw(battle2, origin, n, execution), execution.progress === 1 && bi(execution, 'rush', execution.rush))
    else {
      let l = execution.frames - execution.frame
      if (execution.take === 'shove') {
        let u = Math.min(1 / (l + 1), (K0 * battle2.tick) / Math.max(0.001, distanceXZ(origin, execution.origin)))
        ;(Ba(origin, origin, execution.origin, u, ring), setAnimationClip(origin, Xn('shove_a').clip, execution.contact - l * battle2.tick))
      } else {
        let origin2 = hn(origin)
        Pc(origin, execution.origin, execution.yaw, 'tackle_a', execution.frame * battle2.tick, ring)
        let f = 11 * battle2.tick,
          distance = distanceXZ(origin2, origin)
        distance > f && Ba(origin, origin2, origin, f / distance, ring)
      }
      ;(!execution.perfect &&
        l <= Or[battle2.rules.tier].perfect &&
        ((/** @type {DuelTypes.ActiveWarning} */ (mind.warning).perfect = execution.perfect = !0), Rn(battle2, origin, 'catch', origin)),
        execution.progress === 1 && Xw(battle2, origin, n, execution))
    }
    return
  }
  if (execution.stage === 'miss') {
    let time = execution.frame * battle2.tick,
      actor = wa(execution.miss, time)
    return (
      Ba(origin, execution.start, Pa(execution.start, execution.yaw, actor.forward, actor.lateral), 1, ring),
      setAnimationClip(origin, actor.clip, time),
      (origin.yaw = execution.yaw + actor.yaw),
      execution.progress === 1
        ? (execution.miss === 'slide' && ((origin.yaw += PI), setAnimationClip(origin, 'idle_combat', 0, !0)), 0.48)
        : void 0
    )
  }
  let o = execution.reversed ? n : origin,
    position = execution.reversed ? origin : n
  if (execution.stage === 'clinch') Kw(battle2, execution, o, position)
  else if (execution.stage === 'recover') {
    if (
      (execution.reversed || (advanceLoopingClip(origin, 'idle_combat', battle2.tick), turnTowards(origin, n, 0.18)),
      Qw(battle2, execution, position, o),
      execution.progress === 1)
    )
      return ((origin.solid = !0), (n.held = !1), execution.reversed ? 0.86 : 0.26)
  } else (Zw(o, execution, battle2), Jw(battle2, origin, execution, position))
  Object.assign(execution.mark, {
    x: position.x,
    y: position.y,
    z: position.z,
  })
}
var av = {
  easy: {
    stock: 1,
    refill: 200,
    rest: 71,
    read: 1,
    angle: 0,
  },
  hard: {
    stock: 2,
    refill: 161,
    rest: 48,
    read: 2,
    angle: 1,
  },
  nightmare: {
    stock: 3,
    refill: 135,
    rest: 35,
    read: 3,
    angle: 2,
  },
}
function nv(/** @type {ProgressTypes.Tier} */ t) {
  return {
    charges: av[t].stock,
    next: 0,
    ready: 0,
    count: 0,
    last: -1,
    active: null,
    close: !1,
    previous: null,
    spentAt: -1,
    answered: -1,
  }
}
function jw(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin, /** @type {DuelTypes.Threat|null} */ a, /** @type {boolean} */ press) {
  let tactics = target.mind.tactics,
    yaw = yawTo(origin, target),
    yaw2 = yawTo(target, origin),
    c = 0.28,
    l = origin.x + tactics.vx * c,
    u = origin.z + tactics.vz * c,
    distance = distanceXZ(origin, target),
    /** @type {DuelTypes.Step|undefined} */ d,
    p = -1 / 0
  for (let index = 0; index < 8; index++) {
    let m = Sa(battle2, target, origin, index)
    if (!m) continue
    let v = m.endX - l,
      x = m.endZ - u,
      g = v * cosAngle(yaw) - x * sinAngle(yaw),
      distance3 = lengthXZ(v, x),
      w = battle2.rules.ring - lengthXZ(m.endX, m.endZ)
    if ((press && distance3 > distance - 1.1) || (a?.area && distance3 < a.range + 0.25) || (!press && !a?.area && Math.abs(g) < 1.25))
      continue
    let M = tactics.drift > 1 ? 1 : tactics.drift < -1 ? -1 : tactics.side,
      k = Math.max(0, 2.5 - w) * 2 + Math.abs(distance3 - 2.2) * (press ? 1.25 : 0.74) + (distance3 < 1.6 ? 1 : 0),
      P =
        Math.min(2.4, Math.abs(g)) * (a?.area ? 0.2 : press ? 0.98 : 1) -
        k +
        (g * M < 0 ? 0.37 : 0) +
        (a?.area ? Math.min(distance3 - a.range, 1.5) : 0)
    P <= p || ((p = P), (d = m))
  }
  return (d && ((d.line = yaw2), (d.avoid = a?.start ?? -1), (d.area = !!a?.area), (d.press = press)), d)
}
function Cc(/** @type {DuelTypes.Morrow} */ enemy, /** @type {ReturnType<typeof qr>} */ e, /** @type {DuelTypes.Footwork} */ n, /** @type {{start?:number} | null} */ a) {
  let duelist = enemy.mind.duelist
  ;(duelist.charges === e.stock && (duelist.next = enemy.ticks + e.refill),
    duelist.charges--,
    (duelist.ready = enemy.ticks + e.rest),
    duelist.count++,
    (duelist.last = a?.start ?? duelist.last),
    (duelist.active = n),
    (duelist.spentAt = enemy.ticks),
    (duelist.close = !1),
    rt(enemy.mind.tactics))
}
function qr(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy) {
  let duelist = enemy.mind.duelist,
    a = av[battle2.rules.tier]
  for (; duelist.charges < a.stock && enemy.ticks >= duelist.next;) (duelist.charges++, (duelist.next += a.refill))
  return a
}
function ma(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy) {
  let duelist = enemy.mind.duelist
  return (qr(t, enemy), duelist.charges > 0 && enemy.ticks >= duelist.ready)
}
function _c(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Step} */ n, /** @type {string} */ a) {
  return Lc(t, e, n, 'combo', a, null)
}
function Ur(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Step} */ n, /** @type {string} */ a, /** @type {DuelTypes.Threat|null} */ i = null) {
  return Lc(t, e, n, 'mindgame', a, i)
}
function Lc(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Step} */ n, /** @type {'arena'|'combo'|'mindgame'|'adapt'} */ a, /** @type {string} */ i, /** @type {DuelTypes.Threat|null} */ target) {
  let duelist = origin.mind.duelist,
    s = qr(battle2, origin)
  if (duelist.charges <= 0 || origin.ticks < duelist.ready || !n) return !1
  ;((n[a] = i), target && ((n.line = yawTo(origin, target)), (n.avoid = target.start ?? -1), (n.area = !!target.area)), Cc(origin, s, n, target))
  let yaw = origin.yaw + (n.dir * PI) / 4
  return (
    battle2.emit('morrow', origin, origin.x, 0.08, origin.z, {
      cue: 'quickstep',
      dir: n.dir,
      yaw,
      length: lengthXZ(n.endX - origin.x, n.endZ - origin.z),
    }),
    (duelist.previous = 'footwork'),
    setAnimationClip(origin, n.clip, 0),
    !0
  )
}
function iv(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Step} */ n) {
  return Lc(t, e, n, 'arena', 'arenaFlank', null)
}
function rv(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Step} */ n, /** @type {string} */ a, /** @type {number|null} */ i = null) {
  return n ? ((n.line = i ?? e.yaw), (n.adaptSlip = !0), (n.area = !1), Lc(t, e, n, 'adapt', a, null)) : !1
}
function ov(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {number} */ n, /** @type {string} */ adapt, i = !1) {
  let duelist = enemy.mind.duelist,
    o = qr(t, enemy)
  if (duelist.charges <= 0 || enemy.ticks < duelist.ready) return !1
  let /** @type {DuelTypes.Ward} */ s = au(
    enemy,
    {
      ranged: !1,
      eta: i ? 6 : 12,
    },
    n,
    i,
  )
  return ((s.adapt = adapt), Cc(enemy, o, s, null), (duelist.previous = 'ward'), Hs(t, enemy, s), !0)
}
function sv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin, /** @type {DuelTypes.SensedThreat|null} */ a, /** @type {{defendOnly?:boolean}} */ i) {
  let mind = target.mind,
    tactics = mind.tactics,
    duelist = mind.duelist,
    c = qr(battle2, target),
    l = !!i?.defendOnly || !!mind.chain
  if (
    !duelist.charges ||
    target.ticks < duelist.ready ||
    tactics.bait ||
    tactics.intent === 'cutoff' ||
    mind.routePane >= 0 ||
    mind.practiceExecution ||
    mind.bladePlan?.practice ||
    mind.verdict ||
    mind.rehearsal ||
    mind.final
  )
    return
  let distance = distanceXZ(origin, target),
    f = mind.wait - target.clock
  duelist.close && (distance <= 4.5 || target.clock - mind.since > 0.36) && (duelist.close = !1)
  let p = !tactics.exchange && !duelist.count ? (tactics.intent === 'study' ? 1.4 : 0.67) : tactics.whiffs ? 0 : 0.32
  if (f > p) return
  let h =
    a &&
    a.start !== duelist.last &&
    distance <= a.range + 0.38 &&
    a.eta <= 22 &&
    (a.ranged || a.eta > 0) &&
    cosAngle(yawTo(target, a) - target.yaw) > 0.2
  if ((h && /** @type {DuelTypes.SensedThreat} */ (a).ranged && distance <= 4.5 && duelist.answered === tactics.exchange) || (duelist.close && f > 0 && h && /** @type {DuelTypes.SensedThreat} */ (a).ranged)) return
  let v =
      (!mind.spar &&
        !a &&
        !tactics.exchange &&
        !duelist.count &&
        tactics.intent === 'pursue' &&
        distance > 7.15 &&
        tactics.flight > 2.5 &&
        Math.abs(tactics.drift) < 1.5 &&
        !tactics.crossing &&
        cosAngle(yawTo(target, origin) - target.yaw) > 0.96) ||
      (!a &&
        f <= 0 &&
        distance > 7.35 &&
        tactics.flight > 2.5 &&
        Math.abs(tactics.drift) < 1.5 &&
        tactics.intent === 'pursue' &&
        !tactics.crossing &&
        cosAngle(yawTo(target, origin) - target.yaw) > 0.96),
    x =
      !mind.spar &&
      !h &&
      f <= 0 &&
      distance > 4.2 &&
      !tactics.escapes.length &&
      (tactics.retreatReads ?? 0) >= 1 &&
      tactics.intent !== 'withdraw' &&
      tactics.exchange >= 1,
    g =
      v ||
      x ||
      ((!h || (duelist.close && /** @type {DuelTypes.SensedThreat} */ (a).ranged)) &&
        f <= 0 &&
        distance > 4.5 &&
        (tactics.exchange || mind.spar || duelist.close) &&
        (duelist.close ||
          (tactics.flight > 1.25 && tactics.exchange && !tactics.escapes.length) ||
          (distance > 7.5 && tactics.observed && tactics.intent !== 'withdraw'))),
    y =
      !g &&
      !h &&
      f < 0.16 &&
      distance < 3.35 &&
      tactics.exchange &&
      tactics.pressure > 1.25 &&
      !tactics.escapes.length &&
      tactics.lastAttack > mind.since - 0.7 &&
      (duelist.previous !== 'footwork' || target.ticks - duelist.spentAt > 135) &&
      (c.angle === 2 || tactics.intent === 'withdraw')
  if (
    (!h && (l || mind.combo?.active || mind.mindgame?.active || mind.arena?.active || mind.adapt?.active)) ||
    (!h && !g && !y) ||
    (y && !mind.spar && f > 0 && ya(battle2, target, origin))
  )
    return
  let w = h ? a : null,
    M = ln(battle2.state.seed, duelist.count, 'blade', 4),
    k = w && !w.ranged && !w.area && M < c.read,
    z =
      w &&
      w.eta >= 10 &&
      (w.area ||
        (!w.ranged && (w.heavy || duelist.previous === 'ward' || M >= c.read)) ||
        (w.ranged && duelist.previous === 'ward' && c.angle && distance > 4.5))
  if (g || z || y) {
    let b = v
      ? Sa(battle2, target, origin, 0, {
          fullStride: !0,
        })
      : jw(battle2, target, origin, w, !!g || !!w?.ranged)
    if (b) {
      ;(v
        ? Object.assign(b, {
            fullStride: !0,
            press: !0,
            avoid: -1,
          })
        : x &&
          Object.assign(b, {
            press: !0,
            retreatDrive: !0,
          }),
        Cc(target, c, b, w))
      let yaw = target.yaw + (b.dir * PI) / 4
      if (!mind.spar && (v || x)) {
        let C = kt(target.x, target.z, yawTo(target, origin), battle2.rules.ring),
          S = tactics.recentNative ?? []
        recordTacticalChoice(target, {
          tick: target.ticks,
          exchange: tactics.exchange,
          source: 'pursuitStep',
          chosen: 'quickstep',
          attackKey: null,
          role: 'mobility',
          reason: v ? 'fullStridePursuit' : 'retreatDriveStep',
          seeded: !1,
          streak: {
            previousKey: S.at(-1) ?? null,
            runLength: S.length >= 2 && S[0] === S[1] ? 2 : S.length ? 1 : 0,
            capped: !1,
          },
          context: {
            gap: At(distance),
            flight: At(tactics.flight),
            drift: At(tactics.drift),
            orbit: At(tactics.orbit),
            pressure: At(tactics.pressure),
            whiffs: tactics.whiffs,
            retreatReads: tactics.retreatReads ?? 0,
            escapes: tactics.escapes.length,
            charges: duelist.charges,
            intent: tactics.intent,
            rimClear: At(C),
          },
          eligibleCount: 1,
          eligibleNativeCount: 0,
          alternatives: [],
          candidates: [
            {
              id: 'quickstep',
              attackKey: null,
              role: 'mobility',
              native: !1,
              eligible: !0,
              rejectReason: null,
              score: 1,
            },
          ],
        })
      }
      return (
        battle2.emit('morrow', target, target.x, 0.08, target.z, {
          cue: 'quickstep',
          dir: b.dir,
          yaw,
          length: lengthXZ(b.endX - target.x, b.endZ - target.z),
        }),
        (duelist.previous = 'footwork'),
        setAnimationClip(target, b.clip, 0),
        'footwork'
      )
    }
  }
  if (!h || /** @type {DuelTypes.Threat} */ (w).area || /** @type {DuelTypes.Threat} */ (w).eta > (k ? 9 : 16) || (/** @type {DuelTypes.Threat} */ (w).eta < 3 && !/** @type {DuelTypes.Threat} */ (w).ranged)) return
  let P = au(target, /** @type {DuelTypes.Threat} */ (w), tactics.side, /** @type {boolean} */ (k))
  return (Cc(target, c, P, w), (duelist.previous = 'ward'), Hs(battle2, target, P), 'ward')
}
function cv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    duelist = mind.duelist,
    r = /** @type {DuelTypes.Footwork} */ (duelist.active),
    o = mind.stage === 'footwork'
  if (!(o ? p1(battle2, origin, target, /** @type {DuelTypes.Step} */ (r)) : Hs(battle2, origin, /** @type {DuelTypes.Ward} */ (r)))) return
  let distance = distanceXZ(origin, target),
    met = o ? !r.blocked : /** @type {DuelTypes.Ward} */ (r).contacts > 0
  if (((duelist.active = null), r.adapt))
    return (
      met || (duelist.ready = Math.max(duelist.ready, origin.ticks + Math.ceil(0.43 / battle2.tick))),
      {
        rest: met ? 0 : 0.43,
        adapt: r.adapt,
        ward: !o,
        met,
        blocked: o ? !met : !1,
        counter: !o && r.turned && distance <= 3.6 ? nu(/** @type {DuelTypes.Ward} */ (r)) : null,
      }
    )
  if (o && (r.combo || r.mindgame || r.arena)) {
    met || (duelist.ready = Math.max(duelist.ready, origin.ticks + Math.ceil(0.43 / battle2.tick)))
    let /** @type {'combo' | 'mindgame' | 'arena'} */ l = r.combo ? 'combo' : r.mindgame ? 'mindgame' : 'arena'
    return {
      rest: met ? 0 : 0.43,
      [l]: r[l],
      blocked: !met,
    }
  }
  if (!met)
    return (
      (duelist.ready = Math.max(duelist.ready, origin.ticks + Math.ceil(0.43 / battle2.tick))),
      {
        rest: 0.43,
      }
    )
  if (r.fullStride) {
    if (!mind.spar) {
      let tactics = mind.tactics,
        u = tactics.recentNative ?? [],
        f = u.length >= 2 && u[0] === 'pursuit' && u[1] === 'pursuit',
        d = cosAngle(yawTo(origin, target) - origin.yaw) > 0.72,
        h = tactics.flight > 1.35 ? 2.45 : 2.55,
        m = tactics.flight > 4.6 ? 2.85 : 3.72,
        v = kt(origin.x, origin.z, yawTo(origin, target), battle2.rules.ring)
      return d && !f && v >= 2.65 && distance >= h && distance <= m
        ? {
            rest: 0,
            pursue: !0,
            keepRead: !0,
            attack: 'pursuitCut',
          }
        : {
            rest: 0,
            pursue: !0,
            keepRead: !0,
            carrySpeed: 5.6,
          }
    }
    return {
      rest: 0,
      pursue: !0,
    }
  }
  if (!mind.spar && !mind.tactics.exchange && !r.ranged && !r.press)
    return {
      rest: 0.12,
    }
  if (r.turned && distance <= 3.6)
    return {
      counter: nu(/** @type {DuelTypes.Ward} */ (r)),
    }
  if (((duelist.close = distance > 4.5 && (r.ranged || /** @type {boolean} */ (r.press)) && duelist.charges > 0), duelist.close))
    return {
      rest: Math.max(0, duelist.ready - origin.ticks) * battle2.tick,
      pursue: !0,
    }
  if (!mind.spar && !mind.tactics.exchange && r.ranged)
    return {
      rest: 0.11,
      pursue: !0,
    }
  if (r.retreatDrive)
    return {
      rest: 0,
      pursue: !0,
      keepRead: !0,
    }
  if (distance <= 4.05 && cosAngle(yawTo(origin, target) - origin.yaw) > 0.54) {
    let attack = distance > (Qa(origin, target) ? 3.05 : 2.65) ? 'pursuit' : 'quick',
      u = mind.tactics.recentNative ?? []
    return !mind.spar && u.length >= 2 && u[0] === attack && u[1] === attack && distance <= (attack === 'quick' ? 3.15 : 3.75)
      ? {
          rest: 0,
          pursue: !!(r.ranged || r.press),
          keepRead: !0,
        }
      : {
          attack,
        }
  }
  return {
    rest: 0.11,
    pursue: !!(r.ranged || r.press),
  }
}
function lv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ fighter, /** @type {DuelTypes.Marker|null} */ a) {
  let mind = enemy.mind,
    position = /** @type {DuelTypes.Footwork|null} */ (mind.duelist.active)
  if (!position || !a) return !1
  if (mind.stage === 'ward') return u1(battle2, enemy, fighter, a, /** @type {DuelTypes.Ward} */ (position))
  let o = position.adaptSlip ? !a.ranged : position.avoid === /** @type {{start?:number}} */ (fighter.action ?? fighter).start
  if (mind.stage !== 'footwork' || position.fullStride || position.area || a.area || !o || /** @type {DuelTypes.Step} */ (position).frame < 6 || /** @type {DuelTypes.Step} */ (position).frame > 19)
    return !1
  let s = (enemy.x - /** @type {DuelTypes.Step} */ (position).x) * cosAngle(/** @type {number} */ (position.line)) - (enemy.z - /** @type {DuelTypes.Step} */ (position).z) * sinAngle(/** @type {number} */ (position.line))
  return Math.abs(s) < (a.ranged ? 0.55 : 1.02)
    ? !1
    : (battle2.emit('morrow', enemy, enemy.x, 0.7, enemy.z, {
        cue: 'slip',
      }),
      !0)
}
var Zu = 3.86955,
  move3 = {
    id: 'attack',
    clip: 'run_attack_01',
    at: 0.25,
    length: 0.68,
    reach: 4.15,
    responseLead: 0.31,
    lunge: !0,
  },
  pursuitCut2 = {
    id: 'attack',
    native: 'pursuitCut',
    clip: 'run_attack_01',
    at: 0.25,
    length: 0.68,
    reach: 5.65,
    halfAngle: 0.44,
    responseLead: 0.31,
    lunge: !0,
    fullLunge: !0,
  },
  Tc = [0, 0.5275, 1.0612, 1.5958, 2.1261, 2.6469, 3.1529, 3.6391, 4.1]
function Ac(/** @type {number} */ t) {
  let fraction = clamp(t * 30, 0, Tc.length - 1),
    n = Math.min(Math.floor(fraction), Tc.length - 2)
  return lerp(Tc[n], Tc[n + 1], fraction - n)
}
function uv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Challenger} */ unit, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {ContractsTypes.WarningArc} */ i, /** @type {number} */ r) {
  if (a.move.fullLunge) {
    if (r <= 0) return
    let c = a.drive ?? Zu,
      l = Math.max(0, c - (a.driven ?? 0))
    if (l <= 0) return
    let u = Math.min(l, Ac(r * battle2.tick) - Ac((r - 1) * battle2.tick))
    if (u <= 0) return
    let f = sinAngle(i.yaw),
      d = cosAngle(i.yaw),
      p = target.x - unit.x,
      h = target.z - unit.z,
      m = p * f + h * d,
      v = Math.abs(p * d - h * f),
      x = unit.radius + target.radius,
      distance = u
    if (m > 0 && v < x) {
      let y = Math.max(0, m - Math.sqrt(Math.max(0, x * x - v * v)))
      distance = Math.min(distance, y)
    }
    if (distance > 0) {
      let y = unit.x,
        w = unit.z
      ;(moveWithinArena(battle2, unit, i.yaw, distance), (a.driven = (a.driven ?? 0) + lengthXZ(unit.x - y, unit.z - w)))
    }
    return
  }
  r === 0 && (a.drive = Math.min(2.4, Math.max(0, distanceXZ(unit, target) - 1.62)))
  let o = r > 0 ? Ac(r * battle2.tick) - Ac((r - 1) * battle2.tick) : 0,
    s = Math.min((/** @type {number} */ (a.drive) * o) / 3.86955, distanceXZ(target, unit) - unit.radius - target.radius)
  s > 0 && moveWithinArena(battle2, unit, i.yaw, s)
}
var drawCut = Object.freeze([
    0, 0.3674, 0.7523, 1.0814, 1.2811, 1.3095, 1.3095, 1.3095, 1.5034, 1.9657, 2.5175, 2.9798, 3.1736, 3.1736,
    3.1736,
  ]),
  cleaveCut = Object.freeze([
    0, 0.0327, 0.5341, 1.0084, 1.4466, 1.8423, 2.197, 2.5121, 2.7891, 3.0295, 3.2347, 3.4062, 3.5454, 3.6539,
    3.7331, 3.7844, 3.8094, 3.8124,
  ])
function Qu(/** @type {readonly number[]} */ t, /** @type {number} */ e) {
  let fraction = clamp(e * 30, 0, t.length - 1),
    a = Math.min(Math.floor(fraction), t.length - 2)
  return lerp(t[a], t[a + 1], fraction - a)
}
var ay = Object.freeze({
    drawCut,
    cleaveCut,
  }),
  drawCut2 = Object.freeze({
    id: 'drawCut',
    native: 'drawCut',
    clip: 'review_nodachi_combo_attack_03_01',
    at: 0.41,
    switchAt: 0.62,
    length: 0.8,
    reach: 4.35,
    halfAngle: 0.9,
    responseLead: 0.36,
    power: 42,
    comboRole: 'escapeCatch',
    maxDrive: 2.35,
  }),
  cleaveCut2 = Object.freeze({
    id: 'cleaveCut',
    native: 'cleaveCut',
    clip: 'review_nodachi_combo_attack_02_04',
    at: 0.487,
    length: 0.96,
    reach: 4.05,
    halfAngle: 0.92,
    responseLead: 0.36,
    heavy: !0,
    power: 52,
    comboRole: 'guardBreak',
    maxDrive: 1.95,
  }),
  moonArc = Object.freeze({
    id: 'moonArc',
    native: 'moonArc',
    clip: 'review_nodachi_skill_06_stop',
    at: 0.18,
    switchAt: 0.38,
    length: 0.48,
    reach: 3.65,
    halfAngle: 1.58,
    responseLead: 0.34,
    heavy: !0,
    power: 48,
    comboRole: 'wideFinish',
    maxDrive: 0,
  }),
  sT = Object.freeze({
    drawCut: drawCut2,
    cleaveCut: cleaveCut2,
    moonArc,
  })
function fv(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Selection} */ a, /** @type {number} */ i, /** @type {number} */ r) {
  let tactics = origin.mind.tactics,
    distance = distanceXZ(origin, target),
    lastChosenId = tactics.lastChosenId,
    l = Math.abs(tactics.drift) > 1 || Math.abs(tactics.orbit) > 0.75
  if (distance <= 3.15 && (tactics.pressure > 0.75 || tactics.whiffs >= 1 || l || r % 3 === 1) && lastChosenId !== 'moonArc')
    return {
      move: {
        ...moonArc,
        responseLead: 0.34,
      },
      phase: 'probe',
      tag: 'role:moonArc',
      terminal: !1,
    }
  if (distance >= 2.55 && distance <= drawCut2.reach && i >= 1.9 && tactics.flight < 3.2 && lastChosenId !== 'drawCut')
    return {
      move: {
        ...drawCut2,
        responseLead: 0.34,
      },
      phase: 'probe',
      tag: 'role:drawCut',
      terminal: !1,
    }
  if (distance <= cleaveCut2.reach && (tactics.guards > 0.35 || tactics.reversals >= 1 || r % 3 === 2) && lastChosenId !== 'cleaveCut')
    return {
      move: {
        ...cleaveCut2,
        responseLead: 0.36,
      },
      phase: 'followup',
      tag: 'role:cleaveCut',
      terminal: !0,
    }
  if (distance <= drawCut2.reach && i >= 1.9 && lastChosenId !== 'drawCut')
    return {
      move: {
        ...drawCut2,
        responseLead: 0.34,
      },
      phase: 'probe',
      tag: 'role:drawCut',
      terminal: !1,
    }
  if (distance <= moonArc.reach && lastChosenId !== 'moonArc')
    return {
      move: {
        ...moonArc,
        responseLead: 0.34,
      },
      phase: 'probe',
      tag: 'role:moonArc',
      terminal: !1,
    }
  if (distance <= 3.15) {
    let u = tactics.recentNative?.length >= 2 && tactics.recentNative[0] === 'quick' && tactics.recentNative[1] === 'quick'
    return {
      move:
        distance <= 2.9 && !u
          ? {
              ...a.quick,
              responseLead: 0.34,
            }
          : {
              ...a.opening,
              responseLead: 0.42,
            },
      phase: 'probe',
      tag: 'probe',
      terminal: !1,
    }
  }
  return null
}
/** @returns {{move:DuelTypes.Pattern,warnKind:string,tag:string,useLeadAim:boolean} | null} */
function dv(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {string} */ a, /** @type {{fast?:DuelTypes.HitOption|null;heavy:DuelTypes.HitOption|null}} */ i, /** @type {DuelTypes.Selection} */ r, /** @type {DuelTypes.Exchange} */ o, /** @type {number} */ s, /** @type {boolean} */ c, l = !1, /** @type {string | null | undefined} */ u = null) {
  let tactics = origin.mind.tactics,
    distance = distanceXZ(origin, target),
    p = o?.seenWeapon ?? origin.mind.combo?.watch?.weapon
  if (a === 'hit') {
    let h = Math.abs(tactics.drift) > 1.25 || Math.abs(tactics.orbit) > 0.85 || !!o?.probeEscape
    if (Qa(origin, target)) {
      if (u !== 'moonArc' && distance <= 3.45)
        return {
          move: {
            ...moonArc,
            responseLead: 0.3,
          },
          warnKind: 'strike',
          tag: 'hitWide',
          useLeadAim: !1,
        }
      if (u !== 'drawCut' && distance <= drawCut2.reach && s >= 1.85)
        return {
          move: {
            ...drawCut2,
            responseLead: 0.28,
          },
          warnKind: 'strike',
          tag: 'hitClose',
          useLeadAim: !1,
        }
      if (distance <= r.pursuit.reach)
        return {
          move: {
            ...r.pursuit,
            responseLead: 0.28,
          },
          warnKind: 'strike',
          tag: 'hitClose',
          useLeadAim: !0,
        }
    }
    if (h && u !== 'moonArc' && distance <= moonArc.reach)
      return {
        move: {
          ...moonArc,
        },
        warnKind: 'strike',
        tag: 'hitWide',
        useLeadAim: !1,
      }
    if (distance > 3.05 && u !== 'drawCut' && distance <= drawCut2.reach && s >= 1.85)
      return {
        move: {
          ...drawCut2,
        },
        warnKind: 'strike',
        tag: 'hitClose',
        useLeadAim: !1,
      }
    let m = i.fast ?? i.heavy
    return m && m.weapon === p && distance <= m.reach && o.id % 2 === 0
      ? {
          move: {
            ...m.move,
            responseLead: 0.5,
          },
          warnKind: 'copy',
          tag: 'copy:' + m.id,
          useLeadAim: !1,
        }
      : u !== 'cleaveCut' && distance <= cleaveCut2.reach
        ? {
            move: {
              ...cleaveCut2,
            },
            warnKind: 'strike',
            tag: 'hitHeavy',
            useLeadAim: !1,
          }
        : u !== 'moonArc' && distance <= moonArc.reach
          ? {
              move: {
                ...moonArc,
              },
              warnKind: 'strike',
              tag: 'hitWide',
              useLeadAim: !1,
            }
          : null
  }
  if (a === 'immune' || c)
    return u !== 'cleaveCut' && distance <= cleaveCut2.reach
      ? {
          move: {
            ...cleaveCut2,
          },
          warnKind: 'strike',
          tag: 'guardBreakCleave',
          useLeadAim: !1,
        }
      : null
  if (a === 'evaded' || l) {
    let h = tactics.recentNative ?? [],
      m = h.length >= 2 && h[0] === 'pursuit' && h[1] === 'pursuit'
    if (ha(origin, target) || $o(origin, target)) {
      if (u !== 'moonArc' && distance <= 3.55)
        return {
          move: {
            ...moonArc,
            responseLead: 0.28,
          },
          warnKind: 'strike',
          tag: 'escapeWide',
          useLeadAim: !1,
        }
      if (a === 'evaded' && !m && distance <= r.pursuit.reach)
        return {
          move: {
            ...r.pursuit,
            responseLead: 0.28,
          },
          warnKind: 'strike',
          tag: 'escapePursuit',
          useLeadAim: !1,
        }
      if (!m && distance <= move3.reach)
        return {
          move: {
            ...move3,
            responseLead: 0.28,
          },
          warnKind: 'strike',
          tag: 'escapeCloseCut',
          useLeadAim: !1,
        }
      if (!m && distance <= r.pursuit.reach)
        return {
          move: {
            ...r.pursuit,
            responseLead: 0.28,
          },
          warnKind: 'strike',
          tag: 'escapePursuit',
          useLeadAim: !1,
        }
      if (u !== 'drawCut' && distance <= drawCut2.reach && s >= 1.85)
        return {
          move: {
            ...drawCut2,
            responseLead: 0.28,
          },
          warnKind: 'strike',
          tag: 'escapeDrawCut',
          useLeadAim: !1,
        }
    }
    return u !== 'moonArc' && distance <= 2.15
      ? {
          move: {
            ...moonArc,
            responseLead: 0.38,
          },
          warnKind: 'strike',
          tag: 'escapeWide',
          useLeadAim: !1,
        }
      : u !== 'drawCut' && distance <= drawCut2.reach && s >= 1.85
        ? {
            move: {
              ...drawCut2,
              responseLead: 0.44,
            },
            warnKind: 'strike',
            tag: 'escapeDrawCut',
            useLeadAim: !1,
          }
        : u !== 'moonArc' && distance <= moonArc.reach
          ? {
              move: {
                ...moonArc,
                responseLead: 0.38,
              },
              warnKind: 'strike',
              tag: 'escapeWide',
              useLeadAim: !1,
            }
          : distance <= r.pursuit.reach
            ? {
                move: {
                  ...r.pursuit,
                  responseLead: 0.3,
                },
                warnKind: 'strike',
                tag: 'escapePursuit',
                useLeadAim: !0,
              }
            : Qa(origin, target) && !m && distance <= move3.reach
              ? {
                  move: {
                    ...move3,
                    responseLead: 0.3,
                  },
                  warnKind: 'strike',
                  tag: 'escapeCloseCut',
                  useLeadAim: !1,
                }
              : null
  }
  return null
}
function pv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {ContractsTypes.WarningArc | null} */ position, /** @type {number} */ r) {
  let { move, hits } = /** @type {DuelTypes.Cast & {move:DuelTypes.Pattern & {id:string; at:number;clip:string}}} */ (a)
  if (!move?.comboRole) return !1
  let hit = hits[0]
  if (r < 0) {
    if (!position) return !1
    let u = lengthXZ(actor.mind.tactics.vxStep, actor.mind.tactics.vzStep) >= 0.2
    if (!position.locked && u) return !1
    a.readyAt ??= a.index
    let f = (a.index - a.readyAt) * battle2.tick
    return position.locked
      ? (move.id === 'drawCut' || move.id === 'moonArc'
          ? setAnimationClip(actor, move.clip, 0)
          : setAnimationClip(actor, 'parry_l', Math.min(0.28, f)),
        !0)
      : !1
  }
  ;(setAnimationClip(actor, move.clip, r * battle2.tick), (actor.trail = Math.abs(r * battle2.tick - move.at) <= 0.14 ? 1 : 0))
  let l = ay[/** @type {keyof typeof ay} */ (move.id)]
  if (!l || !move.maxDrive || !position) return !0
  if (r === 0) {
    let u = kt(position.x, position.z, position.yaw, battle2.rules.ring),
      f = Math.max(0, distanceXZ(actor, target) - 1.55),
      d = move.habitBias ? Math.max(f, 0.95) : f,
      p = Qu(l, move.at)
    return (
      (a.comboDrive = Math.min(move.maxDrive, p, u, d)),
      (a.comboDriven = 0),
      (a.comboCurveAtHit = Math.max(0.01, p)),
      !0
    )
  }
  if (r > 0 && r <= hit.frame && (a.comboDrive ?? 0) > 0) {
    let u = Math.max(0, /** @type {number} */ (a.comboDrive) - (a.comboDriven ?? 0))
    if (u <= 0) return !0
    let f = Math.max(0, Qu(l, r * battle2.tick) - Qu(l, (r - 1) * battle2.tick)),
      d = Math.min(1, /** @type {number} */ (a.comboDrive) / (a.comboCurveAtHit ?? 1)),
      p = Math.min(u, f * d)
    if (p <= 0) return !0
    let h = sinAngle(position.yaw),
      m = cosAngle(position.yaw),
      v = target.x - actor.x,
      x = target.z - actor.z,
      g = v * h + x * m,
      y = Math.abs(v * m - x * h),
      w = actor.radius + target.radius,
      distance = p
    if (g > 0 && y < w) {
      let k = Math.max(0, g - Math.sqrt(Math.max(0, w * w - y * y)))
      distance = Math.min(distance, k)
    }
    if (distance > 0) {
      let k = actor.x,
        z = actor.z
      ;(moveWithinArena(battle2, actor, position.yaw, distance), (a.comboDriven = (a.comboDriven ?? 0) + lengthXZ(actor.x - k, actor.z - z)))
    }
  }
  return !0
}

export {
  Ku,
  ev,
  tv,
  nv,
  qr,
  ma,
  _c,
  Ur,
  iv,
  rv,
  ov,
  sv,
  cv,
  lv,
  Zu,
  move3,
  pursuitCut2,
  uv,
  drawCut2,
  cleaveCut2,
  moonArc,
  fv,
  dv,
  pv,
}
