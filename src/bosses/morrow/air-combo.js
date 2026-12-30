// 挑空、追击、下劈与被打断后的状态恢复。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { d as Ft } from '../../animation/locomotion.js'
import { T as Ve } from '../../skills/techniques.js'
import { clampToRing, sinAngle, cosAngle, lengthXZ, shortestAngleDelta, distanceXZ, yawTo } from '../../combat/unit.js'
import { Ye, to2, mirrorPaneCenter, vt } from './mirror-panes.js'
import { Sa } from './motion-library.js'
import { qo, Zi, B0, Uo, kt } from './duel-timing.js'
import { Qa, $o, ha, yc, ya } from './prediction.js'
import { ma, _c, move3, drawCut2, cleaveCut2, moonArc, fv, dv } from './clinch.js'
import { $r } from './signature.js'

var Ko = 6,
  launch3 = 0.86,
  ei = {
    easy: {
      maxBeats: 2,
      dashOpen: !0,
      backCancel: !1,
      mirrorReturn: !1,
      airDepth: 0,
      leadSec: 0.26,
      cooldown: 2.3,
      obsDelay: 16,
      switchReach: !1,
    },
    hard: {
      maxBeats: 3,
      dashOpen: !0,
      backCancel: !0,
      mirrorReturn: !1,
      airDepth: 2,
      leadSec: 0.38,
      cooldown: 2.4,
      obsDelay: 12,
      switchReach: !0,
    },
    nightmare: {
      maxBeats: 6,
      dashOpen: !0,
      backCancel: !0,
      mirrorReturn: !0,
      airDepth: 3,
      leadSec: 0.52,
      cooldown: 1.8,
      obsDelay: 9,
      switchReach: !0,
    },
  },
  move4 = {
    id: 'launch',
    clip: 'attack_up_floor_to_air_02',
    at: 0.31,
    length: 0.64,
    reach: 3.45,
    responseLead: 0.42,
    launches: !0,
    launch: launch3,
    knockback: 1.9,
    power: 34,
    lift: 1.35,
  },
  Nv = {
    id: 'airPursuit',
    clip: 'dash_air_attack',
    at: 0.24,
    length: 0.5,
    reach: 3.85,
    responseLead: 0.26,
    airborne: !0,
    chases: !0,
    launch: launch3,
    knockback: 2.1,
    power: 34,
    height: 1.65,
  },
  Ly = {
    id: 'airSlam',
    clip: 'attack_air_to_floor_02_loop',
    at: 0.26,
    length: 0.56,
    reach: 3.95,
    responseLead: 0.26,
    airborne: !0,
    slam: !0,
    heavy: !0,
    knockback: 5.8,
    power: 48,
    height: 2.05,
  }
function df(/** @type {DuelTypes.Mind['combo']} */ t) {
  t.stage = t.active?.phase ?? null
}
function Yv(/** @type {import('../../core/loadout.ts').Weapon} */ t = Ve.id) {
  return {
    serial: 0,
    stage: null,
    cooldownUntil: 0,
    lastReason: null,
    lastBranches: [],
    watch: {
      weapon: t,
      pending: t,
      since: 0,
      swappedAt: -1,
      guardSince: -1,
      guardSeen: !1,
    },
    active: null,
  }
}
function xt(/** @type {DuelTypes.Morrow} */ enemy, lastReason = 'reset', n = 0) {
  let combo = enemy.mind.combo
  combo &&
    ((lastReason === 'interrupted' || lastReason === 'stunned') && enemy.mind.tactics?.habits?.activeRead
      ? Uo(null, enemy, !1, 'parried')
      : combo.active?.phase === 'habitRead' && B0(enemy),
    combo.active && ((combo.lastReason = lastReason), (combo.lastBranches = combo.active.history.slice()), (combo.active = null)),
    df(combo),
    n > 0 && (combo.cooldownUntil = Math.max(combo.cooldownUntil, enemy.clock + n)))
}
function Ry(/** @type {DuelTypes.Recording} */ move) {
  if (!move) return null
  let learned = !!move.frames?.length,
    /** @type {DuelTypes.Contact[]} */ n = move.hits?.length
      ? move.hits
      : [
          {
            frame: Math.round((move.at ?? 0.28) * 60),
            reach: move.reach ?? 3.1,
            heavy: !!move.heavy,
          },
        ],
    frame2 = n[0].frame,
    frame3 = /** @type {DuelTypes.Contact} */ (n.at(-1)).frame,
    totalFrames = learned ? move.frames.length : Math.ceil((move.length ?? 0.6) * 60),
    reach = n.reduce((/** @type {number} */ w, M) => Math.max(w, M.reach ?? 0), move.reach ?? 0),
    ranged = reach > Ko || n.some((w) => !!w.bolt),
    c = Math.max(0, totalFrames - 1 - frame3),
    heavy = !!move.heavy || n.some((w) => !!w.heavy),
    multi = n.length >= 2,
    f = 0,
    d = 0,
    p = 0
  if (learned) {
    let frame4 = move.frames[0],
      M = move.frames[Math.min(frame3, move.frames.length - 1)],
      position = /** @type {DuelTypes.Sample} */ (move.frames.at(-1)),
      z = sinAngle(frame4.yaw ?? 0),
      P = cosAngle(frame4.yaw ?? 0)
    f = (M.x - frame4.x) * z + (M.z - frame4.z) * P
    let b = (position.x - frame4.x) * z + (position.z - frame4.z) * P
    d = Math.max(0, -b)
    let T = frame4.y ?? 0
    for (let C of move.frames) p = Math.max(p, (C.y ?? 0) - T)
  }
  let speed = frame2 <= 16 ? 'fast' : frame2 <= 28 ? 'medium' : 'slow',
    launch2 = !!move.launches || p >= 0.72 || (!!move.air && p >= 0.35),
    chase = !!move.lunge || !!move.chases || move.clip === 'combo_attack_01_03' || (!ranged && f >= 1.45),
    space = ranged || d >= 0.9,
    safeSwitch = (!learned || move.pane >= 0) && (ranged || chase || (frame2 <= 26 && !move.air)),
    roles = []
  return (
    ranged && roles.push('ranged'),
    chase && roles.push('chase'),
    launch2 && roles.push('launch'),
    space && roles.push('space'),
    !ranged && frame2 <= 20 && c <= 22 && roles.push('probe'),
    (heavy || multi || move.slam) && roles.push('finisher'),
    (move.air || move.airborne) && roles.push('air'),
    {
      move,
      learned,
      id: move.id,
      weapon: move.weapon ?? Ve.id,
      pane: move.pane ?? -1,
      reach,
      ranged,
      firstHit: frame2,
      lastHit: frame3,
      totalFrames,
      startup: frame2,
      speed,
      recovery: c,
      safeRecovery: c <= 18,
      heavy,
      multi,
      launch: launch2,
      chase,
      space,
      safeSwitch,
      forwardTravel: Math.max(0, f),
      air: !!(move.air || move.airborne),
      roles,
    }
  )
}
function Ic(/** @type {DuelTypes.Mind} */ t) {
  let all = []
  for (let index = 0; index < t.panes.length; index++) {
    let pane = t.panes[index]
    !pane.move || pane.broken || !vt(t, pane.move) || all.push(/** @type {NonNullable<ReturnType<typeof Ry>>} */ (Ry(pane.move)))
  }
  all.sort((u, f) => (f.move.serial ?? 0) - (u.move.serial ?? 0))
  let n = (/** @type {(item: NonNullable<ReturnType<typeof Ry>>) => boolean} */ u) => all.find(u) ?? null,
    ranged =
      n((u) => u.ranged && u.weapon !== Ve.id && u.safeSwitch) ??
      n((u) => u.ranged && u.safeSwitch) ??
      n((u) => u.ranged),
    space = n((u) => u.space && u.weapon !== Ve.id && u.safeSwitch) ?? n((u) => u.space && u.safeSwitch),
    chase = n((u) => u.chase && !u.ranged && u.safeSwitch) ?? n((u) => u.chase && !u.ranged),
    launch2 = n((u) => u.launch && !u.ranged && u.safeSwitch),
    heavy = n((u) => !u.ranged && (u.heavy || u.multi) && u.safeSwitch) ?? n((u) => !u.ranged && u.heavy),
    fast = n((u) => !u.ranged && u.speed === 'fast' && u.safeSwitch),
    altWeapon = n((u) => u.weapon !== Ve.id && !u.ranged && u.safeSwitch)
  return {
    all,
    ranged,
    space,
    chase,
    launch: launch2,
    heavy,
    fast,
    altWeapon,
  }
}
function Xv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ fighter) {
  let mind = enemy.mind,
    combo = mind.combo
  if (!combo) return
  let r = ei[battle2.rules.tier],
    watch = combo.watch
  ;(fighter.weapon !== watch.pending && ((watch.pending = fighter.weapon), (watch.since = enemy.ticks)),
    watch.weapon !== watch.pending &&
      enemy.ticks - watch.since >= r.obsDelay &&
      ((watch.weapon = watch.pending),
      (watch.swappedAt = enemy.ticks),
      combo.active && combo.active.seenWeapon !== watch.weapon && (combo.active.weaponSwapped = !0)),
    fighter.action?.id === 'guard'
      ? (watch.guardSince < 0 && (watch.guardSince = enemy.ticks), (watch.guardSeen = enemy.ticks - watch.guardSince >= r.obsDelay))
      : ((watch.guardSince = -1), (watch.guardSeen = !1)))
}
function Fy(/** @type {DuelTypes.Pattern} */ t, /** @type {DuelTypes.Cast} */ e, /** @type {number} */ n) {
  let frame2 = /** @type {DuelTypes.Contact} */ (e.hits.at(-1)).frame,
    move = /** @type {{switchAt?:number}|undefined} */ (Ft.weapons.get(t.weapon ?? Ve.id)?.moves?.get(/** @type {string} */ (t.id))),
    r = t.switchAt ?? move?.switchAt,
    o = r != null ? Math.ceil(r / n - 1e-7) : Math.max(frame2 + 4, e.frames - Math.round(0.22 / n))
  return Math.max(frame2 + 3, o)
}
function Kv(/** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Cast} */ e, /** @type {DuelTypes.Contact} */ n, /** @type {number} */ a) {
  let i = enemy.mind.combo?.active
  if (!i || i.beats <= 1) return a
  let o = n.bolt && e.hits.length >= 4 ? Math.min(a, 30) : a,
    s = Math.max(0.48, 1 - 0.14 * Math.min(4, i.hitsLanded))
  return o * s
}
function Vr(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {DuelTypes.Exchange} */ a) {
  let mind = origin.mind,
    tactics = mind.tactics,
    leadSec = ei[battle2.rules.tier].leadSec,
    c = target.x + tactics.vx * leadSec,
    l = target.z + tactics.vz * leadSec,
    yaw = yawTo(origin, target),
    distance = lengthXZ(tactics.vx, tactics.vz),
    d = mind.spar ? null : qo(tactics.habits, battle2.rules.tier, origin.clock),
    p = d && (d.habit === 'escapeLeft' || d.habit === 'escapeRight') ? d.side : 0,
    h = a?.probeEscape || p || (mind.repeats >= 2 ? mind.side : 0),
    m =
      a?.probeEscape ||
      (p && (distance >= 0.45 || Math.sign(tactics.drift) === h)) ||
      (distance >= 0.9 && distance < 2.6 && Math.sign(tactics.drift) === h)
  if (h && m) {
    let x = h * leadSec * 2.1
    ;((c += cosAngle(yaw) * x), (l -= sinAngle(yaw) * x))
  }
  let unit = {
    x: c,
    z: l,
  }
  return (clampToRing(unit, battle2.rules.ring - 0.45), yawTo(origin, unit))
}
function Dy(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let tactics = origin.mind.tactics,
    distance = distanceXZ(origin, target),
    r = tactics.side > 0 ? [7, 1] : [1, 7],
    o = null,
    s = -1 / 0
  for (let c of r) {
    let l = Sa(battle2, origin, target, c)
    if (!l) continue
    let distance3 = lengthXZ(l.endX - target.x, l.endZ - target.z)
    if (distance3 < 1.45 || distance3 > 3.75 || distance3 > distance - 0.55) continue
    let f = battle2.rules.ring - lengthXZ(l.endX, l.endZ)
    if (f < 1.1) continue
    let d = -Math.abs(distance3 - 2.35) + Math.min(2, f) * 0.4 + (c === r[0] ? 0.25 : 0)
    d > s && ((s = d), (o = l))
  }
  return o
}
function Iy(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target) {
  let distance = distanceXZ(origin, target),
    i = null,
    r = -1 / 0
  for (let o of [4, 3, 5]) {
    let s = Sa(battle2, origin, target, o)
    if (!s) continue
    let distance3 = lengthXZ(s.endX - target.x, s.endZ - target.z)
    if (distance3 < distance + 1) continue
    let l = battle2.rules.ring - lengthXZ(s.endX, s.endZ)
    if (l < 1.2) continue
    let u = (o === 4 ? 0.4 : 0.15) + Math.min(3.5, l) * 0.5 - Math.abs(distance3 - 5.8) * 0.35
    u > r && ((r = u), (i = s))
  }
  return i
}
function By(/** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint} */ position) {
  let mind = enemy.mind
  if (mind.phase >= 2 || mind.spar) return null
  let entry = -1,
    i = 1 / 0
  for (let index = 0; index < Ye; index++) {
    if (mind.panes[index].broken) continue
    let c = mirrorPaneCenter(index),
      l = -to2 * sinAngle(c.yaw),
      u = -to2 * cosAngle(c.yaw),
      distance = lengthXZ(enemy.x - l, enemy.z - u)
    distance < i && ((i = distance), (entry = index))
  }
  if (entry < 0) return null
  let exit = -1,
    o = 1 / 0
  for (let index2 = 0; index2 < Ye; index2++) {
    if (index2 === entry || mind.panes[index2].broken) continue
    let c = mirrorPaneCenter(index2),
      l = -to2 * sinAngle(c.yaw),
      u = -to2 * cosAngle(c.yaw),
      distance3 = lengthXZ(position.x - l, position.z - u)
    distance3 < o && ((o = distance3), (exit = index2))
  }
  return exit >= 0
    ? {
        entry,
        exit,
      }
    : null
}
function at(/** @type {DuelTypes.Combo} */ t, /** @type {string} */ phase) {
  ;(t.active && (t.active.phase = phase), df(t))
}
function Ea(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {string} */ phase, /** @type {string} */ a, beats = 0, hitsLanded = 0) {
  let mind = enemy.mind,
    combo = mind.combo,
    c = ei[battle2.rules.tier]
  return (
    (mind.routePane = -1),
    (combo.active = {
      id: ++combo.serial,
      phase,
      beats,
      hitsLanded,
      maxBeats: c.maxBeats,
      seenWeapon: combo.watch.weapon,
      weaponSwapped: !1,
      lostPane: -1,
      probeEscape: 0,
      lastOutcome: null,
      plannedPane: -1,
      entryPane: -1,
      exitPane: -1,
      chaseUntil: 0,
      history: [a],
    }),
    df(combo),
    combo.active
  )
}
function Zv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Selection} */ a) {
  let mind = origin.mind,
    tactics = mind.tactics,
    combo = mind.combo,
    s = ei[battle2.rules.tier]
  if (
    !combo ||
    combo.active ||
    mind.mindgame?.active ||
    mind.arena?.active ||
    mind.adapt?.active ||
    origin.clock < mind.wait ||
    (mind.splits < mind.phase && origin.clock >= mind.deadline) ||
    mind.final ||
    mind.decision ||
    mind.verdict ||
    mind.rehearsal ||
    mind.chain ||
    mind.routePane >= 0 ||
    mind.practiceExecution ||
    mind.bladePlan?.practice ||
    tactics.intent === 'cutoff' ||
    $r(origin, battle2.rules.tier) ||
    tactics.exchange < 1 ||
    target.y > 0.35
  )
    return null
  let c = Ic(mind),
    distance = distanceXZ(origin, target),
    yaw = yawTo(origin, target)
  if (Math.abs(shortestAngleDelta(origin.yaw, yaw)) > 1.15) return null
  if (
    !mind.spar &&
    battle2.rules.tier !== 'nightmare' &&
    tactics.exchange >= 2 &&
    tactics.habits &&
    origin.clock >= tactics.habits.cooldownUntil
  ) {
    let L = qo(tactics.habits, battle2.rules.tier, origin.clock)
    if (L) {
      let A = kt(origin.x, origin.z, yaw, battle2.rules.ring)
      if (L.habit === 'parryGuard' && distance <= cleaveCut2.reach) {
        let move =
          combo.serial % 2 === 1 && distance <= moonArc.reach
            ? {
                ...moonArc,
                responseLead: 0.52,
                habitRead: 'parryGuard',
              }
            : {
                ...cleaveCut2,
                responseLead: 0.44,
                habitRead: 'parryGuard',
              }
        return (
          (tactics.bait = !1),
          Zi(battle2, origin, 'parryGuard', 0, move.id, yaw),
          Ea(battle2, origin, 'habitRead', 'habit:parryGuard', s.maxBeats),
          {
            move,
            kind: 'strike',
          }
        )
      }
      if (!tactics.bait && L.habit === 'escapeBack' && distance >= 2.35 && distance <= drawCut2.reach && tactics.flight < 3.5 && A >= 1.9) {
        let move2 = {
          ...drawCut2,
          responseLead: 0.34,
          habitRead: 'escapeBack',
        }
        return (
          Zi(battle2, origin, 'escapeBack', 0, move2.id, yaw),
          Ea(battle2, origin, 'habitRead', 'habit:escapeBack', s.maxBeats),
          {
            move: move2,
            kind: 'strike',
          }
        )
      }
      if (
        !tactics.bait &&
        !ha(origin, target) &&
        (L.habit === 'escapeLeft' || L.habit === 'escapeRight') &&
        (c.all.length > 0 || tactics.observed >= 1) &&
        L.weight >= 1.8 &&
        distance <= drawCut2.reach
      ) {
        if (distance <= 3.25) {
          let habitBias = L.side * 0.56,
            F = {
              ...moonArc,
              responseLead: 0.36,
              habitRead: L.habit,
              habitBias,
            }
          return (
            Zi(battle2, origin, L.habit, L.side, F.id, yaw + habitBias),
            Ea(battle2, origin, 'habitRead', 'habit:' + L.habit, s.maxBeats),
            {
              move: F,
              kind: 'strike',
            }
          )
        }
        if (A >= 1.9) {
          let habitBias2 = L.side * 0.62,
            F = {
              ...drawCut2,
              responseLead: 0.36,
              habitRead: L.habit,
              habitBias: habitBias2,
            }
          return (
            Zi(battle2, origin, L.habit, L.side, F.id, yaw + habitBias2),
            Ea(battle2, origin, 'habitRead', 'habit:' + L.habit, s.maxBeats),
            {
              move: F,
              kind: 'strike',
            }
          )
        }
      }
    }
  }
  if (origin.clock < combo.cooldownUntil || tactics.bait) return null
  let f = mind.phase === 2 && yc(battle2, mind),
    d = !mind.spar && (tactics.observed >= 1 || tactics.pressure > 0.45 || tactics.guards > 0.35 || tactics.reversals >= 1),
    p = c.all.length > 0 || (mind.spar && tactics.observed >= 1) || (d && tactics.exchange >= 2)
  if (!p && !f) return null
  let h =
    battle2.rules.tier === 'easy'
      ? !mind.spar &&
        s.dashOpen &&
        tactics.exchange >= 2 &&
        (c.all.length > 0 || d) &&
        distance >= 3 &&
        distance <= 5.5 &&
        tactics.flight < 2 &&
        ma(battle2, origin)
      : s.dashOpen && distance >= 2.85 && distance <= 6.8 && ma(battle2, origin)
  if (
    p &&
    h &&
    (!((battle2.rules.tier === 'hard' || battle2.rules.tier === 'nightmare') && mind.duelist.charges < 2) || distance >= 4.8)
  ) {
    let A = Dy(battle2, origin, target)
    if (A && _c(battle2, origin, A, 'approach'))
      return (
        Ea(battle2, origin, 'approach', 'dash'),
        {
          stage: 'footwork',
        }
      )
  }
  let m = ha(origin, target),
    v = !m && Qa(origin, target) && (tactics.rolls >= 0.45 || tactics.escapes.length >= 1),
    x = tactics.intent !== 'withdraw' || origin.clock >= tactics.until,
    g = battle2.rules.tier === 'easy',
    y = tactics.recentNative ?? [],
    lastChosenId = tactics.lastChosenId,
    M = (/** @type {string} */ L) => y.length >= 2 && y[0] === L && y[1] === L,
    k = origin.clock - tactics.lastRoll,
    z = origin.clock - tactics.lastMeleeAttack,
    P =
      !mind.spar &&
      x &&
      tactics.observed >= 2 &&
      tactics.pressure >= 0.95 &&
      tactics.range <= 3.65 &&
      (tactics.retreatReads ?? 0) < 2 &&
      tactics.lastRoll > 0 &&
      (tactics.lastMeleeStart ?? -10) > tactics.lastRoll &&
      k <= (g ? 1.55 : 2.8) &&
      z >= 0 &&
      z <= (g ? 1.1 : 1.8),
    b = (m || v) && x && distance <= 3.85,
    T = !b && P && (g ? distance <= 2.95 && lastChosenId !== 'quick' && !M('quick') : distance <= 3.85)
  if (p && (b || T)) {
    let L = kt(origin.x, origin.z, yaw, battle2.rules.ring),
      A =
        distance > 3.15 && lastChosenId !== 'drawCut' && L >= 1.85
          ? {
              ...drawCut2,
              responseLead: 0.3,
            }
          : (distance > 2.95 || (battle2.rules.tier === 'hard' && lastChosenId !== 'pursuit')) &&
              !M('pursuit') &&
              distance <= a.pursuit.reach
            ? {
                ...a.pursuit,
                responseLead: 0.3,
              }
            : distance <= 3.05 && lastChosenId !== 'quick' && !M('quick')
              ? {
                  ...a.quick,
                  responseLead: 0.3,
                }
              : distance <= 3.15 && !M('opening')
                ? {
                    ...a.opening,
                    responseLead: 0.34,
                  }
                : distance <= a.pursuit.reach && !M('pursuit')
                  ? {
                      ...a.pursuit,
                      responseLead: 0.3,
                    }
                  : null
    if (A)
      return (
        Ea(battle2, origin, 'probe', 'escapePressProbe', 1),
        {
          move: A,
          kind: 'strike',
        }
      )
  }
  let C = tactics.whiffs >= 1 || tactics.observed >= 2 || tactics.pressure >= 1.1,
    S =
      !mind.spar &&
      d &&
      x &&
      ((battle2.rules.tier === 'easy' && (tactics.exchange >= 2 || (tactics.exchange >= 1 && C))) ||
        (battle2.rules.tier === 'hard' && (tactics.exchange >= 3 || (tactics.exchange >= 2 && C)))),
    _ = tactics.exchange >= 2 ? drawCut2.reach : 3.15
  if (p && S && distance <= _) {
    let L = kt(origin.x, origin.z, yaw, battle2.rules.ring),
      A = fv(battle2, origin, target, a, L, combo.serial)
    if (A)
      return (
        Ea(battle2, origin, A.phase, A.tag, A.terminal ? s.maxBeats : 1),
        {
          move: A.move,
          kind: 'strike',
        }
      )
  }
  if (f && x && distance > 3.15 && distance <= drawCut2.reach) {
    let L = kt(origin.x, origin.z, yaw, battle2.rules.ring),
      A =
        lastChosenId !== 'drawCut' && L >= 1.85
          ? {
              ...drawCut2,
              responseLead: 0.3,
            }
          : distance <= a.pursuit.reach && !M('pursuit')
            ? {
                ...a.pursuit,
                responseLead: 0.3,
              }
            : null
    if (A)
      return (
        Ea(battle2, origin, 'probe', 'phaseThreeMid', 1),
        {
          move: A,
          kind: 'strike',
        }
      )
  }
  if (p && distance <= 3.15 && tactics.intent !== 'withdraw') {
    let L =
        !mind.spar &&
        tactics.recentNative?.length >= 2 &&
        tactics.recentNative[0] === 'quick' &&
        tactics.recentNative[1] === 'quick',
      A =
        distance <= 2.9 && !L
          ? {
              ...a.quick,
              responseLead: 0.34,
            }
          : {
              ...a.opening,
              responseLead: 0.42,
            }
    return (
      Ea(battle2, origin, 'probe', 'probe', 1),
      {
        move: A,
        kind: 'strike',
      }
    )
  }
  return null
}
function Jv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {string} */ a, /** @type {boolean} */ i, /** @type {DuelTypes.Selection} */ r) {
  let mind = origin.mind,
    combo = mind.combo,
    c = combo?.active,
    fighter = ei[battle2.rules.tier]
  if (!c || i) return (xt(origin, i ? 'stepBlocked' : 'inactive', fighter.cooldown * 0.6), null)
  let distance = distanceXZ(origin, target),
    f = Ic(mind)
  if (a === 'approach') {
    if (
      (c.weaponSwapped &&
        ((c.seenWeapon = combo.watch.weapon), (c.weaponSwapped = !1), c.history.push('adaptSwap')),
      distance <= 4.3)
    ) {
      if (
        (at(combo, 'probe'),
        c.beats++,
        !mind.spar &&
          battle2.rules.tier === 'easy' &&
          distance >= 2.55 &&
          distance <= drawCut2.reach &&
          kt(origin.x, origin.z, yawTo(origin, target), battle2.rules.ring) >= 1.9)
      )
        return (
          c.history.push('role:drawCut'),
          {
            move: {
              ...drawCut2,
              responseLead: 0.34,
            },
            kind: 'strike',
          }
        )
      c.history.push('probe')
      let d =
        !mind.spar &&
        mind.tactics.recentNative?.length >= 2 &&
        mind.tactics.recentNative[0] === 'quick' &&
        mind.tactics.recentNative[1] === 'quick'
      return {
        move:
          distance <= 3.25 && !d
            ? {
                ...r.quick,
                responseLead: 0.31,
              }
            : {
                ...r.opening,
                responseLead: 0.36,
              },
        kind: 'strike',
      }
    }
    return fighter.switchReach && f.ranged && distance <= f.ranged.reach
      ? (at(combo, 'rangedSwitch'),
        (c.plannedPane = f.ranged.pane),
        c.beats++,
        c.history.push('copy:' + f.ranged.weapon),
        {
          move: {
            ...f.ranged.move,
            responseLead: 0.56,
          },
          kind: 'copy',
          leadAim: Vr(battle2, origin, target, c),
        })
      : distance <= 5
        ? (at(combo, 'followup'),
          c.beats++,
          c.history.push('closeCut'),
          {
            move: move3,
            kind: 'strike',
          })
        : (xt(origin, 'escapedDash', fighter.cooldown * 0.5), null)
  }
  if (a === 'backCancel') {
    if (c.weaponSwapped) {
      if (
        ((c.seenWeapon = combo.watch.weapon),
        (c.weaponSwapped = !1),
        c.history.push('swapReeval'),
        !!Ft.weapons.get(c.seenWeapon)?.ranged)
      )
        return distance <= 5.6
          ? (at(combo, 'followup'),
            c.beats++,
            c.history.push('closeOnSwap'),
            {
              move: move3,
              kind: 'strike',
            })
          : (xt(origin, 'weaponSwap', fighter.cooldown * 0.5), null)
      if (distance < 2.3)
        return (
          at(combo, 'followup'),
          c.beats++,
          c.history.push('sweepOnSwap'),
          {
            move: {
              ...r.sweep,
              responseLead: 0.36,
            },
            kind: 'strike',
          }
        )
    }
    let d = c.plannedPane >= 0 ? mind.panes[c.plannedPane]?.move : null
    if ((c.lostPane >= 0 && c.plannedPane < 0) || (c.plannedPane >= 0 && (!d || !vt(mind, d))))
      if ((c.history.push('lostPane'), (c.plannedPane = -1), (d = f.ranged?.move ?? null), d))
        c.plannedPane = d.pane
      else {
        let h = f.chase ? Math.min(Ko, f.chase.reach + Math.min(2.6, f.chase.forwardTravel) * 0.85) : 0
        return f.chase && distance <= h
          ? (at(combo, 'followup'),
            c.beats++,
            c.history.push('chaseFallback'),
            {
              move: {
                ...f.chase.move,
                responseLead: 0.42,
              },
              kind: 'copy',
              leadAim: Vr(battle2, origin, target, c),
            })
          : distance <= 4.4
            ? (at(combo, 'followup'),
              c.beats++,
              c.history.push('closeFallback'),
              {
                move: move3,
                kind: 'strike',
              })
            : (xt(origin, 'lostPane', fighter.cooldown * 0.5), null)
      }
    if (distance < 2.05)
      return (
        at(combo, 'followup'),
        c.beats++,
        c.history.push('crowdedSweep'),
        {
          move: {
            ...r.sweep,
            responseLead: 0.34,
          },
          kind: 'strike',
        }
      )
    if (d && vt(mind, d)) {
      let h = d.hits[0]?.reach ?? 16
      if (distance <= h)
        return (
          at(combo, 'rangedSwitch'),
          c.beats++,
          c.history.push('copy:' + d.weapon),
          {
            move: {
              ...d,
              responseLead: 0.56,
            },
            kind: 'copy',
            leadAim: Vr(battle2, origin, target, c),
          }
        )
    }
    let p = f.chase ? Math.min(Ko, f.chase.reach + Math.min(2.6, f.chase.forwardTravel) * 0.85) : 0
    return f.chase && distance <= p
      ? (at(combo, 'followup'),
        c.beats++,
        c.history.push('copy:' + f.chase.id),
        {
          move: {
            ...f.chase.move,
            responseLead: 0.42,
          },
          kind: 'copy',
          leadAim: Vr(battle2, origin, target, c),
        })
      : distance <= 4.8
        ? (at(combo, 'followup'),
          c.beats++,
          c.history.push('closeCut'),
          {
            move: move3,
            kind: 'strike',
          })
        : (xt(origin, 'escapedBackCancel', fighter.cooldown * 0.6), null)
  }
  return a === 'mirrorDash'
    ? distance <= 3.85
      ? (at(combo, 'launch'),
        c.beats++,
        c.history.push('launch'),
        {
          move: move4,
          kind: 'strike',
        })
      : (at(combo, 'mirrorReturn'), null)
    : null
}
/** @returns {{kind:string,move?:DuelTypes.Pattern,warnKind?:string,leadAim?:number} | null} */
function Qv(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Cast} */ a, /** @type {number} */ i, /** @type {DuelTypes.Selection} */ r) {
  let mind = origin.mind,
    combo = mind.combo
  if (
    !combo ||
    mind.chain ||
    mind.fragment ||
    mind.final ||
    mind.decision ||
    mind.blades ||
    mind.mindgame?.active ||
    mind.arena?.active ||
    mind.adapt?.active ||
    a.move.mindgame ||
    a.move.arena ||
    a.move.adapt ||
    origin.stun > 0 ||
    battle2.result ||
    origin.health <= origin.floor ||
    (mind.splits < mind.phase && origin.clock >= mind.deadline) ||
    a.outcome === 'parried' ||
    a.next < a.hits.length ||
    a.move.id === 'counter' ||
    a.flank ||
    a.move.habitRead ||
    a.move.id === 'cleaveCut'
  )
    return null
  let c = Fy(a.move, a, battle2.tick)
  if (i !== c || i >= a.frames - 1) return null
  let fighter = ei[battle2.rules.tier],
    distance = distanceXZ(origin, target),
    lastOutcome = a.outcome ?? (a.landed ? 'hit' : 'whiff'),
    d = !a.landed && !!a.escape && origin.clock - mind.tactics.lastRoll <= 0.65,
    p = combo.active
  if (!p) {
    if (
      origin.clock < combo.cooldownUntil ||
      a.move.lunge ||
      a.move.air ||
      a.move.airborne ||
      (a.hits[0]?.reach ?? 0) > Ko ||
      (!mind.spar && ya(battle2, origin, target))
    )
      return null
    let h = Ic(mind),
      m =
        mind.tactics.observed >= 1 ||
        mind.tactics.pressure > 0.45 ||
        mind.tactics.guards > 0.35 ||
        mind.tactics.reversals >= 1,
      v = Qa(origin, target),
      x = lastOutcome === 'evaded' || d,
      g = x && $o(origin, target),
      y = ha(origin, target) || g
    if (battle2.rules.tier === 'easy') {
      if (
        mind.spar ||
        (mind.tactics.exchange < 2 && !g) ||
        (!h.all.length && !m) ||
        !(lastOutcome === 'hit' || lastOutcome === 'immune' || combo.watch.guardSeen || x)
      )
        return null
      p = Ea(
        battle2,
        origin,
        'probe',
        a.move.frames ? 'copyProbe' : 'nativeProbe',
        1,
        lastOutcome === 'hit' ? Math.max(1, a.hitsLanded || 1) : 0,
      )
    } else if (battle2.rules.tier === 'hard') {
      let w =
        !mind.spar &&
        (mind.tactics.exchange >= 3 || y) &&
        (h.all.length > 0 || m) &&
        (lastOutcome === 'immune' || combo.watch.guardSeen || x)
      if (lastOutcome === 'hit') {
        if (
          (mind.tactics.pressure > 1.35 && !v) ||
          (!h.all.length && !(mind.spar && mind.tactics.observed >= 1) && !(m && (mind.tactics.exchange >= 3 || v)))
        )
          return null
        p = Ea(battle2, origin, 'probe', a.move.frames ? 'copyProbe' : 'probe', 1, Math.max(1, a.hitsLanded || 1))
      } else if (w) p = Ea(battle2, origin, 'probe', a.move.frames ? 'copyProbe' : 'nativeProbe', 1, 0)
      else return null
    } else {
      if (
        (mind.tactics.pressure > 1.35 && !v && !g) ||
        (!h.all.length && !(mind.spar && mind.tactics.observed >= 1) && !y) ||
        (lastOutcome !== 'hit' && !(y && x))
      )
        return null
      p = Ea(
        battle2,
        origin,
        'probe',
        a.move.frames ? 'copyProbe' : 'probe',
        1,
        lastOutcome === 'hit' ? Math.max(1, a.hitsLanded || 1) : 0,
      )
    }
  }
  if (((p.lastOutcome = lastOutcome), p.beats >= p.maxBeats)) return null
  if ((a.escape && (p.probeEscape = a.escape), p.phase === 'probe')) {
    let h = Ic(mind)
    if (p.weaponSwapped) {
      ;((p.seenWeapon = combo.watch.weapon), (p.weaponSwapped = !1), p.history.push('swapBranch'))
      let v = !!Ft.weapons.get(p.seenWeapon)?.ranged
      return v && distance <= 4.8
        ? (at(combo, 'followup'),
          p.beats++,
          {
            kind: 'cast',
            move: move3,
            warnKind: 'strike',
          })
        : !v && distance <= 3.7
          ? (at(combo, 'followup'),
            p.beats++,
            {
              kind: 'cast',
              move: {
                ...r.sweep,
                responseLead: 0.36,
              },
              warnKind: 'strike',
            })
          : (xt(origin, 'weaponSwap', fighter.cooldown * 0.5), null)
    }
    if (battle2.rules.tier === 'easy') {
      let v = kt(origin.x, origin.z, yawTo(origin, target), battle2.rules.ring),
        x = dv(battle2, origin, target, lastOutcome, h, r, p, v, combo.watch.guardSeen, d, a.move.id)
      return x
        ? (at(combo, 'followup'),
          p.beats++,
          p.history.push(x.tag),
          {
            kind: 'cast',
            move: x.move,
            warnKind: x.warnKind,
            ...(x.useLeadAim
              ? {
                  leadAim: Vr(battle2, origin, target, p),
                }
              : {}),
          })
        : null
    }
    if (lastOutcome === 'hit') {
      let v = h.ranged ?? h.space
      if (fighter.backCancel && v && ma(battle2, origin) && (battle2.rules.tier !== 'hard' || mind.duelist.charges >= 2)) {
        let g = Iy(battle2, origin, target)
        if (g && _c(battle2, origin, g, 'backCancel'))
          return (
            at(combo, 'backCancel'),
            (p.plannedPane = v.pane),
            p.history.push('backCancel'),
            {
              kind: 'footwork',
            }
          )
      }
      if (distance > 3.55)
        return v && distance <= v.reach
          ? (at(combo, 'rangedSwitch'),
            (p.plannedPane = v.pane),
            p.beats++,
            p.history.push('copy:' + v.weapon),
            {
              kind: 'cast',
              move: {
                ...v.move,
                responseLead: 0.56,
              },
              warnKind: 'copy',
              leadAim: Vr(battle2, origin, target, p),
            })
          : distance <= 4.6
            ? (at(combo, 'followup'),
              p.beats++,
              p.history.push('pursuitLate'),
              {
                kind: 'cast',
                move: {
                  ...r.pursuit,
                  responseLead: 0.31,
                },
                warnKind: 'strike',
              })
            : null
      if (ha(origin, target) && p.beats === 1 && distance <= move3.reach) {
        let move =
          a.move.id !== 'moonArc' && distance <= 3.35
            ? {
                ...moonArc,
                responseLead: 0.28,
              }
            : {
                ...move3,
                responseLead: 0.28,
              }
        return (
          at(combo, 'followup'),
          p.beats++,
          p.history.push(move.id === 'moonArc' ? 'escapeHitWide' : 'escapeHitClose'),
          {
            kind: 'cast',
            move,
            warnKind: 'strike',
          }
        )
      }
      if (fighter.airDepth >= 2 && target.y < 0.45) {
        let g = h.altWeapon ?? h.launch ?? h.heavy
        return g && combo.serial % 2 === 0 && !v && distance <= g.reach
          ? (at(combo, 'followup'),
            p.beats++,
            p.history.push('copy:' + g.weapon + ':' + g.id),
            {
              kind: 'cast',
              move: {
                ...g.move,
                responseLead: 0.46,
              },
              warnKind: 'copy',
            })
          : (at(combo, 'launch'),
            p.beats++,
            p.history.push('launch'),
            {
              kind: 'cast',
              move: move4,
              warnKind: 'strike',
            })
      }
      return null
    }
    if (lastOutcome === 'immune' || combo.watch.guardSeen) {
      if (distance <= cleaveCut2.reach) {
        let /** @type {DuelTypes.Pattern} */ move2 =
          h.heavy?.weapon === Ve.id && distance <= h.heavy.reach
            ? {
                ...h.heavy.move,
                responseLead: 0.48,
              }
            : {
                ...cleaveCut2,
              }
        return (
          at(combo, 'followup'),
          p.beats++,
          p.history.push(move2.frames ? 'guardBreakCopy' : 'guardBreakCleave'),
          {
            kind: 'cast',
            move: move2,
            warnKind: move2.frames ? 'copy' : 'strike',
          }
        )
      }
      return null
    }
    let m = ha(origin, target) || $o(origin, target)
    if ((lastOutcome === 'evaded' || ((battle2.rules.tier === 'hard' || m) && d)) && distance <= drawCut2.reach) {
      let v = kt(origin.x, origin.z, yawTo(origin, target), battle2.rules.ring)
      if (m) {
        let x = mind.tactics.recentNative ?? [],
          g = x.length >= 2 && x[0] === 'pursuit' && x[1] === 'pursuit',
          y =
            !g && distance > 2.65 && distance <= move3.reach
              ? {
                  move: {
                    ...move3,
                    responseLead: 0.28,
                  },
                  tag: 'escapeChaseClose',
                }
              : a.move.id !== 'moonArc' && distance <= 3.45
                ? {
                    move: {
                      ...moonArc,
                      responseLead: 0.28,
                    },
                    tag: 'escapeChaseWide',
                  }
                : !g && a.move.native !== 'pursuit' && distance <= r.pursuit.reach
                  ? {
                      move: {
                        ...r.pursuit,
                        responseLead: 0.28,
                      },
                      tag: 'escapeChasePursuit',
                    }
                  : !g && distance <= move3.reach
                    ? {
                        move: {
                          ...move3,
                          responseLead: 0.28,
                        },
                        tag: 'escapeChaseClose',
                      }
                    : a.move.id !== 'drawCut' && distance <= drawCut2.reach && v >= 1.85
                      ? {
                          move: {
                            ...drawCut2,
                            responseLead: 0.28,
                          },
                          tag: 'escapeChaseDraw',
                        }
                      : null
        if (y)
          return (
            at(combo, 'followup'),
            p.beats++,
            p.history.push(y.tag),
            {
              kind: 'cast',
              move: y.move,
              warnKind: 'strike',
            }
          )
      }
      return battle2.rules.tier === 'hard' && a.move.id !== 'drawCut' && distance <= 4.15 && v >= 1.85
        ? (at(combo, 'followup'),
          p.beats++,
          p.history.push('escapeDrawCut'),
          {
            kind: 'cast',
            move: {
              ...drawCut2,
              responseLead: 0.44,
            },
            warnKind: 'strike',
          })
        : battle2.rules.tier === 'hard' && a.move.id !== 'moonArc' && distance <= moonArc.reach
          ? (at(combo, 'followup'),
            p.beats++,
            p.history.push('escapeWide'),
            {
              kind: 'cast',
              move: {
                ...moonArc,
                responseLead: 0.38,
              },
              warnKind: 'strike',
            })
          : (at(combo, 'followup'),
            p.beats++,
            p.history.push('pursuitCatch'),
            {
              kind: 'cast',
              move: {
                ...r.pursuit,
                responseLead: 0.32,
              },
              warnKind: 'strike',
            })
    }
    return null
  }
  if (
    battle2.rules.tier !== 'easy' &&
    (p.phase === 'followup' || (battle2.rules.tier === 'nightmare' && p.phase === 'finisher')) &&
    p.beats < p.maxBeats &&
    ha(origin, target)
  ) {
    if ((lastOutcome === 'evaded' || d) && distance <= drawCut2.reach) {
      let h = mind.tactics.recentNative ?? [],
        m = h.length >= 2 && h[0] === 'pursuit' && h[1] === 'pursuit',
        v = kt(origin.x, origin.z, yawTo(origin, target), battle2.rules.ring),
        x =
          a.move.id !== 'moonArc' && distance <= (battle2.rules.tier === 'nightmare' ? 2.95 : 3.55)
            ? {
                ...moonArc,
                responseLead: 0.28,
              }
            : !m && a.move.native !== 'pursuit' && distance <= r.pursuit.reach
              ? {
                  ...r.pursuit,
                  responseLead: 0.28,
                }
              : !m && !a.move.lunge && distance <= move3.reach
                ? {
                    ...move3,
                    responseLead: 0.28,
                  }
                : a.move.id !== 'drawCut' && distance <= drawCut2.reach && v >= 1.85
                  ? {
                      ...drawCut2,
                      responseLead: 0.28,
                    }
                  : null
      if (x)
        return (
          at(combo, 'finisher'),
          p.beats++,
          p.history.push('escapeCatchFinisher'),
          {
            kind: 'cast',
            move: x,
            warnKind: 'strike',
          }
        )
    }
    if (lastOutcome === 'hit' && fighter.airDepth >= 2 && distance <= 3.55 && target.y < 0.45)
      return (
        at(combo, 'launch'),
        p.beats++,
        p.history.push('launch'),
        {
          kind: 'cast',
          move: move4,
          warnKind: 'strike',
        }
      )
  }
  return p.phase === 'launch'
    ? lastOutcome !== 'hit' || !a.launched || fighter.airDepth < 2 || (target.y < 0.22 && target.air <= target.clock + 0.18) || distance > 4.8
      ? null
      : (at(combo, 'airPursuit'),
        p.beats++,
        p.history.push('airPursuit'),
        {
          kind: 'cast',
          move: Nv,
          warnKind: 'strike',
        })
    : p.phase === 'airPursuit'
      ? lastOutcome !== 'hit' || fighter.airDepth < 3 || distance > 4.8
        ? null
        : (at(combo, 'airSlam'),
          p.beats++,
          p.history.push('airSlam'),
          {
            kind: 'cast',
            move: Ly,
            warnKind: 'strike',
          })
      : null
}

export { Ko, ei, move4, Nv, Yv, xt, Xv, Kv, By, at, Ea, Zv, Jv, Qv }
