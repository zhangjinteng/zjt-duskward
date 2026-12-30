// 失手、追击与后续连招选择。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
import {
  moveWithinArena,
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
import { Ye, to2, mirrorPaneCenter, vt, ho } from './mirror-panes.js'
import { Ha } from './arrival-effects.js'
import { Sa } from './motion-library.js'
import { ca, kt } from './duel-timing.js'
import { rt, Vt, Gr, Qa, ha, ya } from './prediction.js'
import { ma, _c, iv, move3, drawCut2, moonArc, pv } from './clinch.js'
import { $r } from './signature.js'
import { Ko, ei, move4, Nv, xt, By, at, Ea } from './air-combo.js'

function jv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a) {
  let mind = origin.mind,
    combo = mind.combo,
    o = combo?.active
  if (
    mind.final ||
    mind.decision ||
    mind.mindgame?.active ||
    mind.arena?.active ||
    mind.adapt?.active ||
    a.move.mindgame ||
    a.move.arena ||
    a.move.adapt
  )
    return null
  let lastOutcome = a.outcome ?? (a.landed ? 'hit' : 'whiff'),
    c = !a.landed && !!a.escape && origin.clock - mind.tactics.lastRoll <= 0.85,
    l = lastOutcome === 'evaded' || c,
    u = ha(origin, target),
    f =
      combo &&
      !mind.spar &&
      origin.stun <= 0 &&
      !battle2.result &&
      origin.health > origin.floor &&
      !(mind.splits < mind.phase && origin.clock >= mind.deadline) &&
      !mind.chain &&
      mind.routePane < 0 &&
      !a.move.mirrorExit &&
      !a.move.habitRead &&
      !a.flank &&
      a.move.id !== 'counter' &&
      !a.move.air &&
      !a.move.airborne &&
      (a.hits[0]?.reach ?? 0) <= Ko &&
      a.outcome !== 'parried' &&
      l &&
      u,
    d = f && !o && origin.clock >= combo.cooldownUntil && !ya(battle2, origin, target),
    p = !!o && o.beats < o.maxBeats && o.phase !== 'rangedSwitch' && o.phase !== 'habitRead'
  if (f && (d || p)) {
    let distance = distanceXZ(origin, target),
      g = mind.tactics.recentNative ?? [],
      y = g.length >= 2 && g[0] === 'pursuit' && g[1] === 'pursuit',
      w = kt(origin.x, origin.z, yawTo(origin, target), battle2.rules.ring),
      M = !!o && o.phase !== 'probe',
      move =
        (battle2.rules.tier === 'easy' || M) && distance <= 3.5 && a.move.id !== 'moonArc'
          ? {
              ...moonArc,
              responseLead: 0.28,
            }
          : !y && !a.move.lunge && distance <= move3.reach
            ? {
                ...move3,
                responseLead: 0.28,
              }
            : distance <= 3.5 && a.move.id !== 'moonArc'
              ? {
                  ...moonArc,
                  responseLead: 0.28,
                }
              : distance <= drawCut2.reach && a.move.id !== 'drawCut' && w >= 1.85
                ? {
                    ...drawCut2,
                    responseLead: 0.28,
                  }
                : null
    if (move) {
      let z = o ?? Ea(battle2, origin, 'probe', 'escapeChase', 1)
      return (
        at(combo, z.phase === 'probe' ? 'followup' : 'finisher'),
        z.beats++,
        (z.probeEscape = a.escape || z.probeEscape || 0),
        z.history.push('escapeEndChase'),
        {
          move,
          kind: 'strike',
        }
      )
    }
  }
  if (!o) return null
  if (origin.health <= origin.floor || (mind.splits < mind.phase && origin.clock >= mind.deadline)) return (xt(origin, 'threshold'), null)
  let fighter = ei[battle2.rules.tier]
  if (((o.lastOutcome = lastOutcome), o.phase === 'rangedSwitch')) {
    if (!a.landed)
      return (xt(origin, 'escapedOnSwitch', fighter.cooldown), (mind.wait = Math.max(mind.wait, origin.clock + 0.34)), null)
    if (o.weaponSwapped) return (xt(origin, 'weaponSwapAfterShot', fighter.cooldown * 0.7), null)
    if (fighter.mirrorReturn && o.beats < o.maxBeats && mind.phase < 2 && !mind.spar) {
      let transit = By(origin, target)
      if (transit)
        return (
          at(combo, 'mirrorTransit'),
          (o.entryPane = transit.entry),
          (o.exitPane = transit.exit),
          o.history.push('mirrorReturn'),
          {
            transit,
          }
        )
      o.history.push('noMirror')
    }
    let distance3 = distanceXZ(origin, target)
    return o.beats < o.maxBeats && distance3 <= 3.65 && fighter.airDepth >= 2
      ? (at(combo, 'launch'),
        o.beats++,
        o.history.push('launch'),
        {
          move: move4,
          kind: 'strike',
        })
      : o.beats < o.maxBeats && distance3 <= 4.9
        ? (at(combo, 'followup'),
          o.beats++,
          o.history.push('closeCut'),
          {
            move: move3,
            kind: 'strike',
          })
        : (xt(origin, 'complete', fighter.cooldown), null)
  }
  if (o.phase === 'habitRead')
    return (xt(origin, a.landed ? 'habitCaught' : 'habitMissed', fighter.cooldown * 0.85), null)
  if (!a.landed && o.phase === 'followup' && a.move?.comboRole)
    return (
      o.history.push('whiffOpen'),
      xt(origin, 'whiffFinisher', fighter.cooldown),
      (mind.wait = Math.max(mind.wait ?? 0, origin.clock + (battle2.rules.tier === 'easy' ? 0.36 : 0.28))),
      (mind.openUntil = Math.max(mind.openUntil ?? 0, origin.clock + 0.42)),
      null
    )
  if (!a.landed && o.phase === 'probe' && lastOutcome === 'whiff')
    return (
      o.history.push('whiffOpen'),
      xt(origin, 'whiffProbe', fighter.cooldown),
      (mind.wait = Math.max(mind.wait ?? 0, origin.clock + (battle2.rules.tier === 'easy' ? 0.36 : 0.26))),
      null
    )
  let v =
    a.landed && Qa(origin, target)
      ? battle2.rules.tier === 'easy'
        ? 0.35
        : battle2.rules.tier === 'hard'
          ? 0.3
          : 0.22
      : fighter.cooldown
  return (xt(origin, a.landed ? 'complete' : lastOutcome, v), a.landed || (mind.wait = Math.max(mind.wait, origin.clock + 0.26)), null)
}
function e2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target) {
  let combo = origin.mind.combo,
    i = combo?.active,
    fighter = ei[battle2.rules.tier]
  if (!i || i.phase !== 'mirrorTransit') return null
  if (i.weaponSwapped) return (xt(origin, 'weaponSwapInMirror', fighter.cooldown * 0.6), null)
  let distance = distanceXZ(origin, target)
  return distance <= 3.75
    ? (at(combo, 'launch'),
      i.beats++,
      i.history.push('launch'),
      {
        move: move4,
        kind: 'strike',
      })
    : distance <= 12.6
      ? (at(combo, 'mirrorReturn'),
        (i.chaseUntil = origin.clock + 1.85),
        i.history.push('mirrorClose'),
        {
          chase: !0,
        })
      : (xt(origin, 'escapedMirror', fighter.cooldown), null)
}
function t2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    combo = mind.combo,
    r = combo?.active
  if (!r || r.phase !== 'mirrorReturn') return null
  let fighter = ei[battle2.rules.tier]
  if (origin.clock >= r.chaseUntil || r.weaponSwapped || origin.health <= origin.floor)
    return (xt(origin, r.weaponSwapped ? 'weaponSwapChase' : 'chaseExpired', fighter.cooldown * 0.7), null)
  let distance = distanceXZ(origin, target),
    yaw = yawTo(origin, target)
  if ((Vt(origin, yaw, battle2.tick), distance <= 3.65 && Math.abs(shortestAngleDelta(origin.yaw, yaw)) <= 1)) {
    rt(mind.tactics)
    let u = target.y > 0.45
    return (
      at(combo, u ? 'airPursuit' : 'launch'),
      r.beats++,
      r.history.push(u ? 'airPursuit' : 'launch'),
      {
        move: u ? Nv : move4,
        kind: 'strike',
      }
    )
  }
  if (distance > 4.6 && distance <= 8.4 && ma(battle2, origin))
    for (let u of [0, 1, 7]) {
      let f = Sa(battle2, origin, target, u)
      if (!f) continue
      let distance3 = lengthXZ(f.endX - target.x, f.endZ - target.z)
      if (distance3 >= 1.45 && distance3 < distance - 1.5 && _c(battle2, origin, f, 'mirrorDash'))
        return (
          r.history.push('mirrorDash'),
          {
            stage: 'footwork',
          }
        )
    }
  return (
    moveWithinArena(battle2, origin, yaw, Math.min(7.4 * battle2.tick, Math.max(0, distance - 1.7))),
    advanceLoopingClip(origin, 'run_combat_fast_loop', battle2.tick),
    {
      chasing: !0,
    }
  )
}
function pf(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {ContractsTypes.WarningArc} */ i, /** @type {number} */ r) {
  if (pv(battle2, actor, target, a, i, r)) return !0
  let { move, delay, hits } = /** @type {DuelTypes.Cast & {move:DuelTypes.Pattern & {clip:string; height:number; lift:number}}} */ (a),
    hit = hits[0]
  if (!move.launches && !move.airborne) return !1
  if ((a.startY == null && (a.startY = actor.y), r < 0)) {
    let fraction = clamp(a.index / Math.max(1, delay))
    return (
      move.launches
        ? ((actor.y = lerp(a.startY, 0, smoothStep01(fraction))), setAnimationClip(actor, Ha[0].clip, a.index * battle2.tick))
        : move.slam
          ? ((actor.y = lerp(a.startY, move.height, smoothStep01(fraction))),
            setAnimationClip(actor, 'attack_air_to_floor_02_start', Math.min(0.28, a.index * battle2.tick)))
          : ((actor.y = lerp(a.startY, move.height, smoothStep01(fraction))),
            setAnimationClip(actor, 'jump_combat_loop_0', a.index * battle2.tick, !0)),
      !0
    )
  }
  if (move.launches) {
    setAnimationClip(actor, move.clip, r * battle2.tick)
    let fraction2 = clamp((r - (hit.frame - 5)) / 10),
      progress = r > hit.frame + 6 ? clamp((r - (hit.frame + 6)) / 12) : 0
    return (
      (actor.y = move.lift * smoothStep01(fraction2) * (1 - smoothStep01(progress))),
      (actor.trail = Math.abs(r - hit.frame) <= 7 ? 1 : 0),
      !0
    )
  }
  if (move.slam) {
    r === 0 && (a.peakY = actor.y)
    let fraction3 = clamp(r / Math.max(1, hit.frame))
    return (
      (actor.y = r <= hit.frame ? (a.peakY ?? move.height) * (1 - fraction3 * fraction3) : 0),
      r <= hit.frame
        ? setAnimationClip(actor, 'attack_air_to_floor_02_loop', r * battle2.tick, !0)
        : setAnimationClip(actor, 'attack_air_to_floor_02_end', (r - hit.frame) * battle2.tick),
      (actor.trail = r <= hit.frame + 5 ? 1 : 0),
      !0
    )
  }
  if ((r === 0 && (a.drive = clamp(distanceXZ(actor, target) - 1.55, 0, 2.5)), r > 0 && r <= hit.frame && /** @type {number} */ (a.drive) > 0)) {
    let f = /** @type {number} */ (a.drive) / hit.frame
    moveWithinArena(battle2, actor, i.yaw, Math.min(f, Math.max(0, distanceXZ(actor, target) - actor.radius - target.radius)))
  }
  let u = move.height - actor.y
  return (
    (actor.y += clamp(u, -9 * battle2.tick, 9 * battle2.tick)),
    setAnimationClip(actor, move.clip, r * battle2.tick),
    (actor.trail = Math.abs(r - hit.frame) <= 8 ? 1 : 0),
    !0
  )
}
var a2 = to2 - 0.86,
  Ey = 4.2,
  Wy = 6.1,
  Xr = {
    easy: {
      obsDelay: ca.easy,
      disguise: !1,
      trapFinisher: !1,
      flankStep: !1,
      herdRim: 4.5,
      trapRim: 0,
      cooldown: 11,
    },
    hard: {
      obsDelay: ca.hard,
      disguise: !1,
      trapFinisher: !0,
      flankStep: !0,
      herdRim: 5.2,
      trapRim: 3.15,
      cooldown: 7.2,
    },
    nightmare: {
      obsDelay: ca.nightmare,
      disguise: !0,
      trapFinisher: !0,
      flankStep: !0,
      herdRim: 5.8,
      trapRim: 3.35,
      cooldown: 5.4,
    },
  },
  hf = {
    id: 'trapFinish',
    clip: 'combo_attack_01_04',
    at: 0.29,
    length: 0.66,
    reach: 3.9,
    responseLead: 0.52,
    heavy: !0,
    power: 52,
    halfAngle: 0.88,
    arena: 'trapFinish',
  }
function Wc(/** @type {DuelTypes.Morrow} */ enemy) {
  let mind = enemy.mind
  return !!mind.spar || !!mind.final || !!mind.decision || !!mind.verdict || (!mind.focus && enemy.health <= enemy.maxHealth * 0.1)
}
function Zo(/** @type {DuelTypes.Mind['arena']} */ t) {
  t.stage = t.active?.stage ?? null
}
function i2() {
  return {
    stage: null,
    cooldownUntil: 0,
    lastReason: null,
    plansCompleted: 0,
    spoils: 0,
    active: null,
    decoy: null,
  }
}
var Bc = (/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ position, /** @type {string} */ cue, /** @type {Partial<DuelTypes.DuelEvent> | undefined} */ a) =>
    battle2.emit('morrow', position, position.x, 0, position.z, {
      cue,
      ...a,
    }),
  Ec = Array.from(
    {
      length: Ye,
    },
    (t, e) => {
      let n = mirrorPaneCenter(e)
      return {
        x: -a2 * sinAngle(n.yaw),
        z: -a2 * cosAngle(n.yaw),
        yaw: n.yaw,
      }
    },
  )
function Gy(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ angle, /** @type {number} */ n, /** @type {number} */ angle2, /** @type {IdleTypes.PlanarPoint} */ position2) {
  let r = position2.x - position.x,
    o = position2.z - position.z,
    distance = lengthXZ(r, o)
  return distance <= n && (distance < 1e-6 || r * sinAngle(angle) + o * cosAngle(angle) >= distance * cosAngle(angle2))
}
function n2(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {IdleTypes.PlanarPoint} */ position3, /** @type {number} */ a) {
  let i = position2.x - position.x,
    r = position2.z - position.z,
    o = i * i + r * r
  if (o < 1e-6) return lengthXZ(position3.x - position.x, position3.z - position.z) >= a
  let fraction = clamp(((position3.x - position.x) * i + (position3.z - position.z) * r) / o)
  return lengthXZ(position3.x - (position.x + fraction * i), position3.z - (position.z + fraction * r)) >= a
}
function Gc(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ origin2, /** @type {IdleTypes.PlanarPoint} */ a, /** @type {number} */ i, /** @type {number} */ r, /** @type {number} */ o, s = 0.48) {
  let ring = battle2.rules.ring,
    l =
      lengthXZ(origin2.x, origin2.z) > 0.4
        ? yawTo(origin2, {
            x: 0,
            z: 0,
          })
        : yawTo(origin, origin2),
    u = Ey * s,
    position = a ?? origin,
    d = [
      l + 1.24,
      l - 1.24,
      l + 1.02,
      l - 1.02,
      i + 1.48,
      i - 1.48,
      l + 0.78,
      l - 0.78,
      l,
      i + PI,
      i + 2.28,
      i - 2.28,
      i + 2.56,
      i - 2.56,
    ],
    p = null,
    h = -1 / 0
  for (let yaw of d) {
    let v = origin2.x + sinAngle(yaw) * u,
      x = origin2.z + cosAngle(yaw) * u,
      rim = ring - lengthXZ(v, x)
    if (
      rim < 0.08 ||
      !n2(
        origin2,
        {
          x: v,
          z: x,
        },
        origin,
        origin.radius + origin2.radius + 0.2,
      ) ||
      (a &&
        a !== origin &&
        !n2(
          origin2,
          {
            x: v,
            z: x,
          },
          a,
          origin.radius + origin2.radius + 0.18,
        )) ||
      Gy(position, i, r, o, {
        x: v,
        z: x,
      })
    )
      continue
    let distance = lengthXZ(v - position.x, x - position.z)
    if (distance < 1.55) continue
    let w = distance + Math.min(2.5, rim) * 0.45
    w > h &&
      ((h = w),
      (p = {
        x: v,
        z: x,
        yaw,
        width: distance,
        rim,
      }))
  }
  return p
}
function Oy(/** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin) {
  let yaw = yawTo(origin, target),
    a = shortestAngleDelta(origin.yaw, yaw)
  if (Math.abs(a) > 0.14) return a > 0 ? -1 : 1
  let drift = target.mind.tactics.drift
  return Math.abs(drift) > 0.6 ? -Math.sign(drift) : target.mind.tactics.side || 1
}
function r2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let mind = origin.mind,
    tactics = mind.tactics,
    ring = battle2.rules.ring,
    distance = lengthXZ(target.x, target.z),
    playerRim = ring - distance,
    distance3 = distanceXZ(origin, target),
    l =
      distance > 0.5
        ? yawTo(target, {
            x: 0,
            z: 0,
          })
        : yawTo(target, origin),
    yaw = yawTo(target, origin),
    centerBlocked = distance > 2.5 && cosAngle(yaw - l) > 0.42 && distance3 <= 5.2,
    targetPane = -1,
    p = 1 / 0,
    fracturedPane = -1,
    fracturedDist = 1 / 0,
    v = mind.phase < 2 && !mind.spar
  if (v) {
    let b = lengthXZ(tactics.vx, tactics.vz) > 0.8 ? atan2Angle(tactics.vx, tactics.vz) : yawTo(origin, target)
    for (let index = 0; index < Ye; index++) {
      let C = Ec[index],
        distance4 = lengthXZ(target.x - C.x, target.z - C.z)
      if (mind.panes[index].broken) {
        distance4 < fracturedDist && ((fracturedDist = distance4), (fracturedPane = index))
        continue
      }
      let _ = cosAngle(yawTo(target, C) - b),
        L = distance4 - _ * 2.2 - (mind.panes[index].move ? 0.8 : 0)
      distance4 <= 11.2 && L < p && ((p = L), (targetPane = index))
    }
  }
  let decoyPane = -1,
    g = -1 / 0,
    blindSide = Oy(origin, target)
  if (v && targetPane >= 0) {
    let yaw2 = yawTo(target, origin)
    for (let index2 = 0; index2 < Ye; index2++) {
      if (index2 === targetPane || mind.panes[index2].broken) continue
      let C = Ec[index2],
        S = lengthXZ(target.x - C.x, target.z - C.z)
      if (S < 3.4 || S > 13.5) continue
      let angle = shortestAngleDelta(yaw2, yawTo(target, C)),
        L = Math.sign(angle) === blindSide ? 2 : 0,
        A = sinAngle(Math.abs(angle)),
        R = L + A * 1.4 + cosAngle(angle) - S * 0.12
      R > g && ((g = R), (decoyPane = index2))
    }
  }
  let nearFracture = fracturedPane >= 0 && fracturedDist <= 4.35,
    trapped = (playerRim <= 3.35 || nearFracture) && centerBlocked && distance3 <= 4.7,
    obviousYaw = distance > 2.2 ? l : yawTo(origin, target) + PI,
    fraction = clamp(distance3 * 0.55, 1.85, 3.15),
    cutoff = {
      x: target.x + sinAngle(obviousYaw) * fraction,
      z: target.z + cosAngle(obviousYaw) * fraction,
      yaw: obviousYaw + PI,
    }
  return (
    clampToRing(cutoff, ring - 1.1),
    {
      playerRim,
      gap: distance3,
      centerBlocked,
      targetPane,
      fracturedPane,
      fracturedDist,
      decoyPane,
      blindSide,
      trapped,
      nearFracture,
      cutoff,
      obviousYaw,
    }
  )
}
/** @returns {DuelTypes.Decoy} */
function qy(/** @type {DuelTypes.Morrow} */ t, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {number} */ pane) {
  let origin = mirrorPaneCenter(pane),
    yaw = yawTo(origin, target),
    r = Math.max(1.2, distanceXZ(origin, target) - 1.55),
    o = {
      x: origin.x + sinAngle(yaw) * r,
      y: 0,
      z: origin.z + cosAngle(yaw) * r,
    }
  return (
    clampToRing(o, 12.1),
    {
      pane,
      stage: 'emerge',
      tell: 'shimmer',
      origin: {
        x: origin.x,
        y: 0,
        z: origin.z,
      },
      target: o,
      x: origin.x,
      y: 0,
      z: origin.z,
      yaw,
      clip: 'parry_l',
      time: 0,
      opacity: 0,
      start: t.ticks,
      frame: 0,
      duration: 58,
      progress: 0,
      aborted: !1,
      abortReason: null,
      abortTicks: 0,
    }
  )
}
function mn(/** @type {DuelTypes.Morrow} */ enemy, lastReason = 'reset', n = !1) {
  let arena = enemy.mind.arena
  arena &&
    (arena.active && ((arena.lastReason = lastReason), (arena.active = null)), n ? (arena.decoy = null) : arena.decoy && ho(arena, lastReason), Zo(arena))
}
function o2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint} */ n) {
  let arena = enemy.mind.arena,
    decoy = arena?.decoy
  if (arena?.active && (enemy.mind.duelist.active?.arena || enemy.mind.warning?.locked === !1)) {
    let spoiled = Oc(t, enemy, n, arena.active)
    spoiled && ((arena.active.spoiled = spoiled), ho(arena, spoiled))
  }
  if (decoy) {
    if (
      Wc(enemy) ||
      enemy.mind.phase >= 2 ||
      enemy.mind.stage === 'turn' ||
      enemy.mind.split ||
      enemy.mind.future ||
      enemy.mind.perfect
    ) {
      arena.decoy = null
      return
    }
    if ((!decoy.aborted && enemy.mind.panes[decoy.pane]?.broken && ho(arena, 'lostPane'), decoy.aborted)) {
      ;((decoy.opacity *= (decoy.abortTicks - 1) / decoy.abortTicks),
        decoy.abortTicks--,
        (decoy.time += t.tick),
        decoy.abortTicks <= 0 && (arena.decoy = null))
      return
    }
    if ((decoy.frame++, (decoy.progress = clamp(decoy.frame / decoy.duration)), decoy.frame <= 10))
      ((decoy.stage = 'emerge'),
        (decoy.tell = 'shimmer'),
        (decoy.clip = 'parry_l'),
        (decoy.time = Math.min(0.22, decoy.frame * t.tick)),
        (decoy.opacity = 0.72 * smoothStep01(decoy.frame / 10)))
    else if (decoy.frame <= 46) {
      let r = (46 - decoy.frame) / 36,
        fraction = 1 - r * r
      ;((decoy.stage = 'rush'),
        (decoy.tell = 'falseRush'),
        (decoy.x = lerp(decoy.origin.x, decoy.target.x, fraction)),
        (decoy.z = lerp(decoy.origin.z, decoy.target.z, fraction)),
        (decoy.clip = decoy.frame > 32 ? 'combo_attack_01_03' : 'run_combat_fast_loop'),
        (decoy.time = decoy.frame > 32 ? (decoy.frame - 32) * t.tick : (decoy.frame - 10) * t.tick),
        (decoy.opacity = 0.72))
    } else
      ((decoy.stage = 'dissolve'),
        (decoy.tell = 'fracture'),
        (decoy.clip = 'combo_attack_01_03'),
        (decoy.time += t.tick),
        (decoy.opacity = 0.72 * Math.max(0, 1 - (decoy.frame - 46) / 12)))
    decoy.frame >= decoy.duration && (arena.decoy = null)
  }
}
function Yr(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {string} */ reason, a = !1) {
  let mind = enemy.mind,
    arena = mind.arena,
    pane = arena.active?.targetPane ?? -1
  ;(a && arena.spoils++,
    mn(enemy, reason, !1),
    (arena.cooldownUntil = Math.max(arena.cooldownUntil, enemy.clock + Xr[battle2.rules.tier].cooldown * 0.75)),
    Bc(battle2, enemy, 'arenaAbort', {
      reason,
      pane,
    }),
    a &&
      ((mind.openUntil = Math.max(mind.openUntil, enemy.clock + 0.68)),
      (mind.wait = Math.max(mind.wait, enemy.clock + 0.74)),
      (mind.tactics.intent = 'watch')))
}
function Uy(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {number} */ a) {
  let yaw = yawTo(origin, target),
    r = a > 0 ? [1, 2, 7] : [7, 6, 1],
    o = null,
    s = -1 / 0
  for (let c of r) {
    let l = Sa(battle2, origin, target, c)
    if (!l) continue
    let distance = lengthXZ(l.endX - target.x, l.endZ - target.z),
      f = battle2.rules.ring - lengthXZ(l.endX, l.endZ)
    if (f < 1 || distance < 1.45 || distance > 3.7) continue
    let d = (l.endX - origin.x) * cosAngle(yaw) - (l.endZ - origin.z) * sinAngle(yaw),
      h = (Math.sign(d) === a ? 1 : -0.3) - Math.abs(distance - 2.35) * 0.7 + Math.min(2, f) * 0.35
    h > s && ((s = h), (o = l))
  }
  return o
}
function s2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.SensedThreat|null} */ a) {
  let mind = origin.mind,
    tactics = mind.tactics,
    arena = mind.arena,
    s = Xr[battle2.rules.tier]
  if (
    !arena ||
    Wc(origin) ||
    arena.active ||
    mind.combo?.active ||
    mind.mindgame?.active ||
    mind.adapt?.active ||
    mind.chain ||
    mind.routePane >= 0 ||
    mind.practiceExecution ||
    mind.bladePlan?.practice ||
    mind.rehearsal ||
    origin.stun > 0 ||
    origin.clock < mind.openUntil ||
    origin.clock < mind.wait ||
    origin.clock < arena.cooldownUntil ||
    a ||
    tactics.bait ||
    tactics.intent === 'cutoff' ||
    tactics.escapes.length >= 2 ||
    tactics.pressure > 1.35
  )
    return null
  let bait = mind.mindgame?.bait
  if (
    $r(origin, battle2.rules.tier) ||
    (bait && bait.rushes >= 2 && origin.clock >= bait.at) ||
    tactics.exchange < 1 ||
    (mind.splits < mind.phase && origin.clock >= mind.deadline) ||
    ya(battle2, origin, target)
  )
    return null
  let l = r2(battle2, origin, target)
  if (tactics.observed < 1 && l.playerRim > 5) return null
  let yaw = yawTo(origin, target),
    f = c2(s, l) && l2(battle2, origin, target, yaw),
    d = !mind.spar && mind.memory.findLast((v) => vt(mind, v))
  if (
    (!f && d && d.serial !== tactics.lastMove) ||
    (!f &&
      (l.playerRim > s.herdRim ||
        l.gap < 2.1 ||
        l.gap > 7.4 ||
        (l.targetPane < 0 && l.fracturedPane < 0 && mind.phase < 2)))
  )
    return null
  let escape = f || Gc(battle2, origin, target, l.cutoff, yaw, 3.68, 0.96, 0.5)
  if (!escape) return null
  let h = !f && s.disguise && l.decoyPane >= 0 && l.gap >= 2.2 && l.gap <= 7.2,
    kind = f ? 'trap' : h ? 'disguise' : 'herd'
  if (
    ((arena.active = {
      kind,
      stage: f ? 'finisher' : kind,
      start: origin.ticks,
      deadline: origin.clock + 2.2,
      targetPane: l.targetPane,
      fracturedPane: l.fracturedPane,
      decoyPane: h ? l.decoyPane : -1,
      cutoff: l.cutoff,
      escape,
      blindSide: l.blindSide,
      originRim: l.playerRim,
      spoilFirst: -1,
      struck: !1,
      stepped: !1,
    }),
    Zo(arena),
    f)
  )
    return u2(battle2, origin, f)
  if (h) {
    let position = (arena.decoy = qy(origin, target, l.decoyPane))
    Bc(battle2, origin, 'arenaDecoy', {
      pane: position.pane,
      x: position.x,
      z: position.z,
      yaw: position.yaw,
    })
  }
  return (
    Bc(battle2, origin, 'arenaHerd', {
      pane: l.targetPane,
      fracturedPane: l.fracturedPane,
      side: l.blindSide,
    }),
    rt(tactics),
    {
      stage: 'arena',
    }
  )
}
function c2(/** @type {(typeof Xr)[keyof typeof Xr]} */ t, /** @type {ReturnType<typeof r2>} */ e) {
  return t.trapFinisher && e.trapped && (e.playerRim <= t.trapRim || e.nearFracture)
}
function l2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Challenger} */ n, /** @type {number} */ a) {
  return Gc(t, e, n, e, a, hf.reach, hf.halfAngle, 0.58)
}
function u2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Escape} */ escape) {
  let arena = enemy.mind.arena,
    i = /** @type {DuelTypes.Plan} */ (arena.active)
  return (
    (i.stage = 'finisher'),
    (i.escape = escape),
    Zo(arena),
    Bc(t, enemy, 'arenaTrap', {
      pane: i.targetPane,
      fracturedPane: i.fracturedPane,
    }),
    {
      move: hf,
      kind: 'strike',
    }
  )
}
function Oc(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {DuelTypes.Plan} */ a) {
  if (a.spoiled) return a.spoiled
  let mind = enemy.mind,
    r = Xr[battle2.rules.tier]
  if (
    (a.targetPane >= 0 && mind.panes[a.targetPane]?.broken) ||
    (a.decoyPane >= 0 && mind.panes[a.decoyPane]?.broken)
  )
    return 'lostPane'
  let distance = lengthXZ(position.x, position.z),
    s = battle2.rules.ring - distance,
    c = s >= a.originRim + 1.1 && s >= 3.6,
    u = battle2.rules.ring - lengthXZ(enemy.x, enemy.z) + 1.25 < s && s >= 3.8
  if (c || u) {
    if ((a.spoilFirst < 0 && (a.spoilFirst = enemy.ticks), enemy.ticks - a.spoilFirst >= r.obsDelay)) return 'cutback'
  } else a.spoilFirst = -1
  return null
}
function f2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Selection} */ a) {
  let mind = origin.mind,
    arena = mind.arena,
    o = arena?.active,
    s = Xr[battle2.rules.tier]
  if (!o || Wc(origin) || origin.health <= origin.floor)
    return (
      mn(origin, 'aborted'),
      {
        stage: 'hunt',
      }
    )
  let c = Oc(battle2, origin, target, o)
  if (c)
    return (
      Yr(battle2, origin, c, !0),
      {
        stage: 'hunt',
      }
    )
  if (o.struck || origin.clock >= o.deadline)
    return (
      Yr(battle2, origin, o.struck ? 'interrupted' : 'expired', !1),
      {
        stage: 'hunt',
      }
    )
  let distance = distanceXZ(origin, target),
    yaw = yawTo(origin, target),
    yaw2 = yawTo(target, {
      x: 0,
      z: 0,
    }),
    d = o.fracturedPane >= 0 && distanceXZ(target, Ec[o.fracturedPane]) <= 8.5,
    p = d ? o.fracturedPane : o.targetPane,
    h = p < 0 ? yaw2 : yawTo(Ec[p], target),
    m = clamp(shortestAngleDelta(yaw2, h), -0.8, 0.8) * (d ? 0.82 : 0.4),
    angle = yaw2 + m - o.blindSide * 0.32,
    cutoff = o.cutoff
  ;((cutoff.x = target.x + sinAngle(angle) * 2.45),
    (cutoff.z = target.z + cosAngle(angle) * 2.45),
    (cutoff.yaw = angle + PI),
    clampToRing(cutoff, battle2.rules.ring - 1))
  let g = s.flankStep && distance < 3.3 ? 1.1 : Wy,
    y = distance > 2.15 ? clamp((distanceXZ(origin, cutoff) - 0.28) * 5, 0, g) : 0
  ;(Vt(origin, yaw, battle2.tick), Gr(battle2, origin, yawTo(origin, cutoff), y, 0))
  let w = origin.ticks - o.start,
    M = o.kind === 'disguise' ? 24 : 16
  if (!o.stepped && w >= M && s.flankStep && ma(battle2, origin) && distance >= 2 && distance <= 5.2) {
    let z = Uy(battle2, origin, target, o.blindSide)
    if (z && iv(battle2, origin, z))
      return (
        (o.stepped = !0),
        (o.stage = 'cutoff'),
        Zo(arena),
        {
          stage: 'footwork',
        }
      )
  }
  return w >= (o.kind === 'disguise' ? 28 : 20) && distance <= 4.1 && Math.abs(shortestAngleDelta(origin.yaw, yaw)) <= 0.92
    ? p2(battle2, origin, target, a)
    : null
}
function d2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {boolean} */ a, /** @type {DuelTypes.Selection} */ i) {
  let arena = enemy.mind.arena,
    o = arena.active
  if (!o) return null
  let s = Oc(t, enemy, n, o)
  return a || o.struck || s || enemy.clock >= o.deadline || Wc(enemy)
    ? (Yr(t, enemy, s ?? (a ? 'stepBlocked' : 'interrupted'), !!s), null)
    : p2(t, enemy, n, i)
}
function p2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Selection} */ a) {
  let arena = origin.mind.arena,
    r = /** @type {DuelTypes.Plan} */ (arena.active),
    yaw = yawTo(origin, target),
    distance = distanceXZ(origin, target)
  if (distance > 4.3 || Math.abs(shortestAngleDelta(origin.yaw, yaw)) > 0.92)
    return (
      Yr(battle2, origin, 'escaped'),
      {
        stage: 'hunt',
      }
    )
  let c = r2(battle2, origin, target),
    l = c2(Xr[battle2.rules.tier], c) && l2(battle2, origin, target, yaw)
  if (l) return u2(battle2, origin, l)
  let u = distance > 3.15 ? a.pursuit : a.quick,
    escape = Gc(battle2, origin, target, origin, yaw, u.reach, 0.96, 0.5)
  return escape
    ? ((r.stage = 'flank'),
      (r.escape = escape),
      Zo(arena),
      {
        move: {
          ...u,
          responseLead: r.stepped ? 0.32 : 0.36,
          arena: 'flank',
        },
        kind: 'strike',
      })
    : (Yr(battle2, origin, 'noEscape', !0),
      {
        stage: 'hunt',
      })
}
function h2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {ContractsTypes.WarningArc & {reach:number;halfAngle:number}} */ a, /** @type {number} */ i) {
  let r = /** @type {DuelTypes.Plan} */ (enemy.mind.arena.active),
    o = r.struck ? 'interrupted' : Oc(t, enemy, n, r)
  if (o) return (Yr(t, enemy, o, o !== 'interrupted'), !1)
  let escape = Gc(t, enemy, n, enemy, a.yaw, a.reach, a.halfAngle, Math.max(0.36, (i - 2) * t.tick))
  return (escape && (r.escape = escape), !0)
}
function m2(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Cast} */ n) {
  let mind = enemy.mind,
    arena = mind.arena,
    r = arena?.active
  if (!r) return
  let fighter = Xr[battle2.rules.tier],
    s = r.stage === 'finisher'
  ;(arena.plansCompleted++,
    mn(enemy, s ? (n.landed ? 'trappedHit' : 'trappedAvoided') : n.landed ? 'complete' : 'escaped', !1),
    (arena.cooldownUntil = Math.max(arena.cooldownUntil, enemy.clock + fighter.cooldown)),
    s &&
      !n.landed &&
      ((mind.openUntil = Math.max(mind.openUntil, enemy.clock + 0.55)),
      (mind.wait = Math.max(mind.wait, enemy.clock + 0.72)),
      (mind.tactics.intent = 'watch')))
}
var budgetCap = 42,
  g2 = 600,
  mf = 360,
  tr = ['parry', 'evadeLeft', 'evadeRight', 'evadeBack', 'evadeAir', 'counterAttack'],
  x2 = 18,
  $y = 5.5,
  Hy = 9,
  y2 = 480,
  Vy = 8,
  yf = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ angle) => -t * cosAngle(angle) + e * sinAngle(angle),
  k2 = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ angle) => t * sinAngle(angle) + e * cosAngle(angle)
function vf(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ angle, /** @type {IdleTypes.PlanarPoint} */ position2) {
  let r = position2.x - position.x,
    o = position2.z - position.z,
    distance = lengthXZ(r, o)
  return distance <= n && (distance < 1e-6 || k2(r, o, e) >= distance * cosAngle(angle))
}
function ar(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Duel} */ battle2) {
  let mind = enemy.mind
  return (
    battle2.rules.tier !== 'nightmare' ||
    !!mind.spar ||
    !!mind.final ||
    !!mind.rehearsal ||
    !!mind.decision ||
    !!mind.verdict ||
    (!mind.focus && enemy.health <= enemy.maxHealth * 0.1)
  )
}
function ji(/** @type {DuelTypes.Mind['adapt']} */ t) {
  t.stage = t.active?.stage ?? null
}
function M2() {
  return {
    stage: null,
    cooldownUntil: 0,
    lastReason: null,
    adaptations: 0,
    hits: 0,
    failures: 0,
    budget: 0,
    pending: [],
    pendingHits: [],
    solutions: {},
    recent: [],
    pooledAbandoned: {},
    lastDecision: null,
    active: null,
  }
}
var b2 = (/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ position, /** @type {string} */ cue, /** @type {Partial<DuelTypes.DuelEvent> | undefined} */ a) =>
  battle2.emit('morrow', position, position.x, 0, position.z, {
    cue,
    ...a,
  })
function Jo(/** @type {DuelTypes.Pattern | null | undefined} */ t) {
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
function wf(/** @type {DuelTypes.Mind['adapt']} */ t, /** @type {string} */ e) {
  return (t.solutions[e] ??= {
    seen: 0,
    counts: {
      parry: 0,
      evadeLeft: 0,
      evadeRight: 0,
      evadeBack: 0,
      evadeAir: 0,
      counterAttack: 0,
    },
    punishes: 0,
    streakReply: null,
    streak: 0,
    baseContactTicks: 46,
    abandoned: {},
    lastTick: 0,
    decayTick: 0,
  })
}
function Wa(/** @type {DuelTypes.Morrow} */ enemy, lastReason = 'reset') {
  let adapt = enemy.mind.adapt
  adapt && (adapt.active && ((adapt.lastReason = lastReason), (adapt.active = null)), ji(adapt))
}
function Ny(/** @type {IdleTypes.PlanarPoint} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ n, /** @type {DuelTypes.Contact} */ a) {
  if (n.landed) return 'hit'
  if (n.outcome === 'parried') return 'parry'
  let adaptOrigin = n.adaptOrigin
  if (!adaptOrigin) return null
  let r = target.x - adaptOrigin.x,
    o = target.z - adaptOrigin.z,
    distance = lengthXZ(r, o),
    c = n.outcome === 'evaded' || target.y > 0.45 || distance >= 0.78
  if (!adaptOrigin.inThreat || !c) return null
  if (target.y > 0.45) return 'evadeAir'
  let l = yf(r, o, adaptOrigin.yaw),
    u = k2(r, o, adaptOrigin.yaw),
    f = a?.reach ?? n.move?.reach ?? 3.4
  return Math.abs(l) >= 0.75
    ? l > 0
      ? 'evadeRight'
      : 'evadeLeft'
    : u >= 0.75 || distanceXZ(origin, target) > f + 0.2
      ? 'evadeBack'
      : Math.abs(l) >= 0.42
        ? l > 0
          ? 'evadeRight'
          : 'evadeLeft'
        : null
}
function qc(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n, /** @type {DuelTypes.Cast} */ a, /** @type {DuelTypes.Contact} */ i) {
  let mind = enemy.mind,
    adapt = mind.adapt
  if (!adapt || !a || a.adaptRecorded || ar(enemy, t) || a.move?.adapt || mind.fragment) return
  let attackKey = Jo(a.move)
  if (!attackKey || attackKey === 'counter') return
  let reply = Ny(enemy, n, a, i)
  if (!reply) return
  a.adaptRecorded = !0
  let contactTicks = a.delay + (i?.frame ?? 16)
  adapt.pending.push({
    readyTick: enemy.ticks + ca.nightmare,
    attackKey,
    reply,
    landed: !!a.landed,
    contactTicks,
    resolvedClock: enemy.clock,
    punishWatchEnd: enemy.ticks + 75 + ca.nightmare,
    punishLogged: !1,
    applied: !1,
  })
}
function z2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy) {
  let adapt = enemy.mind.adapt
  !adapt ||
    ar(enemy, t) ||
    adapt.pendingHits.push({
      readyTick: enemy.ticks + ca.nightmare,
      hitClock: enemy.clock,
    })
}
function Yy(/** @type {DuelTypes.Mind['adapt']} */ t, /** @type {DuelTypes.Morrow} */ e) {
  let ticks = e.ticks
  if (t.pooledAbandoned)
    for (let a of Object.keys(t.pooledAbandoned))
      e.clock >= t.pooledAbandoned[a].until && delete t.pooledAbandoned[a]
  t.recent?.length && (t.recent = t.recent.filter((a) => ticks - a.tick <= y2))
  for (let a of Object.values(t.solutions)) {
    for (let s of Object.keys(a.abandoned)) e.clock >= a.abandoned[s].until && delete a.abandoned[s]
    if (!a.lastTick || ticks - a.lastTick < g2) continue
    let i = Math.max(a.lastTick + g2 - mf, a.decayTick ?? 0),
      r = Math.floor((ticks - i) / mf)
    if (r <= 0) continue
    a.decayTick = i + r * mf
    let o = 0
    for (let s of tr)
      (a.counts[s] > 0 && (a.counts[s] = Math.max(0, a.counts[s] - r)), (o += a.counts[s] ?? 0))
    ;(a.punishes > 0 && (a.punishes = Math.max(0, a.punishes - r)),
      (a.seen = Math.min(a.seen, o)),
      (o === 0 || (a.streakReply && !(a.counts[a.streakReply] > 0))) &&
        ((a.streak = 0), (a.streakReply = null)))
  }
}
function S2(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy) {
  let adapt = enemy.mind.adapt
  if (!adapt) return
  if (ar(enemy, t)) {
    ;(adapt.active && Wa(enemy, 'silent'),
      (adapt.pending.length = adapt.pendingHits.length = 0),
      adapt.recent && (adapt.recent.length = 0))
    return
  }
  if ((Yy(adapt, enemy), !adapt.pending.length && !adapt.pendingHits.length)) return
  let a = [],
    pendingHits = []
  for (let pendingHit of adapt.pendingHits) enemy.ticks >= pendingHit.readyTick ? a.push(pendingHit.hitClock) : pendingHits.push(pendingHit)
  adapt.pendingHits = pendingHits
  let pending = []
  for (let pendingItem of adapt.pending)
    if (enemy.ticks >= pendingItem.readyTick && !pendingItem.applied) {
      pendingItem.applied = !0
      let s = wf(adapt, pendingItem.attackKey)
      ;((s.lastTick = enemy.ticks),
        (s.decayTick = 0),
        (s.baseContactTicks = pendingItem.contactTicks),
        pendingItem.landed
          ? ((s.streak = 0), (s.streakReply = null))
          : (s.seen++,
            (s.counts[pendingItem.reply] = (s.counts[pendingItem.reply] ?? 0) + 1),
            s.streakReply === pendingItem.reply ? s.streak++ : ((s.streakReply = pendingItem.reply), (s.streak = 1))))
      let c = (adapt.recent ??= [])
      ;(c.push({
        tick: enemy.ticks,
        resolvedClock: pendingItem.resolvedClock,
        attackKey: pendingItem.attackKey,
        reply: pendingItem.landed ? 'hit' : pendingItem.reply,
        contactTicks: pendingItem.contactTicks,
        punished: !1,
      }),
        c.length > Vy && c.shift())
    }
  for (let o of a) {
    let s = adapt.pending.findLast((u) => u.applied && o > u.resolvedClock)
    if (!s || s.landed || s.punishLogged || o > s.resolvedClock + 1.25) continue
    let c = wf(adapt, s.attackKey)
    ;(c.punishes++, c.counts.counterAttack++, (s.punishLogged = !0))
    let l = adapt.recent?.findLast((u) => u.attackKey === s.attackKey && u.resolvedClock === s.resolvedClock)
    l && (l.punished = !0)
  }
  for (let pendingItem2 of adapt.pending) (!pendingItem2.applied || enemy.ticks <= pendingItem2.punishWatchEnd) && pending.push(pendingItem2)
  adapt.pending = pending
}
function Kr(/** @type {DuelTypes.Solution} */ t, /** @type {string} */ e, /** @type {number} */ n) {
  let a = t.abandoned[e]
  return !!a && n < a.until
}
function Xy(/** @type {DuelTypes.Mind['adapt']} */ t, /** @type {string} */ e, /** @type {number} */ n) {
  let a = t.pooledAbandoned?.[e]
  return !!a && n < a.until
}
function Ky(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Solution} */ e) {
  let tactics = enemy.mind.tactics,
    /** @type {Record<string,number>} */ a = {},
    i = 0
  for (let o of tr) {
    let s = 0.12,
      c = e.counts[o] ?? 0
    ;(c > 0 && (s += c * 2.2),
      e.streakReply === o && e.streak >= 2 && (s += 1.65),
      o === 'parry' && (s += Math.min(0.7, tactics.guards * 0.3)),
      (o === 'evadeLeft' || o === 'evadeRight') && (s += Math.min(0.5, tactics.rolls * 0.22)),
      o === 'evadeBack' && tactics.flight > 0.8 && (s += 0.45),
      o === 'counterAttack' && (s += Math.min(1.5, e.punishes * 0.75)),
      Kr(e, o, enemy.clock) && (s *= 0.12),
      (a[o] = s),
      (i += s))
  }
  let /** @type {Record<string,number>} */ r = {}
  for (let o of tr) r[o] = a[o] / i
  return r
}
function Zy(/** @type {DuelTypes.Mind} */ t, /** @type {string} */ e, /** @type {number} */ n) {
  let a = null,
    i = -1 / 0
  for (let memoryItem of t.memory) {
    if (!vt(t, memoryItem) || e.startsWith(`copy:${memoryItem.weapon}:`)) continue
    let hit = memoryItem.hits?.[0]
    if (!hit) continue
    let s = hit.reach > 6
    if (s ? n > Math.min(9.5, hit.reach * 0.9) : n > hit.reach + 1.4) continue
    let c = (s ? 2.2 : 1) + (hit.heavy ? 1.2 : 0.5) + (memoryItem.air ? 1.4 : 0) + (memoryItem.outcome === 'hit' ? 0.6 : 0)
    c > i && ((i = c), (a = memoryItem))
  }
  return a
}
function Jy(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {number} */ a) {
  let yaw = yawTo(origin, target),
    r = a > 0 ? [7, 6, 0] : [1, 2, 0],
    o = null,
    s = -1 / 0
  for (let c of r) {
    let l = Sa(battle2, origin, target, c)
    if (!l) continue
    let u = battle2.rules.ring - lengthXZ(l.endX, l.endZ),
      distance = lengthXZ(l.endX - target.x, l.endZ - target.z)
    if (u < 0.95 || distance < 1.25 || distance > 4.4) continue
    let d = yf(l.endX - origin.x, l.endZ - origin.z, yaw),
      h = (Math.sign(d) === a ? 1.4 : -0.4) - Math.abs(distance - 2.35) * 0.65 + Math.min(2.5, u) * 0.35
    h > s && ((s = h), (o = l))
  }
  return o
}
function gf(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ angle, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ r, /** @type {number} */ o) {
  let s = Math.max(0, i - 15 * r),
    fraction = clamp(n - a, 0, 3.9 * s),
    unit = {
      x: position.x + sinAngle(angle) * fraction,
      z: position.z + cosAngle(angle) * fraction,
    }
  return (clampToRing(unit, o - 0.4), unit)
}

export {
  jv,
  e2,
  t2,
  pf,
  i2,
  mn,
  o2,
  s2,
  f2,
  d2,
  h2,
  m2,
  budgetCap,
  tr,
  x2,
  $y,
  Hy,
  y2,
  yf,
  vf,
  ar,
  ji,
  M2,
  b2,
  Jo,
  wf,
  Wa,
  qc,
  z2,
  S2,
  Kr,
  Xy,
  Ky,
  Zy,
  Jy,
  gf,
}
