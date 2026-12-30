/** @import { Attack, Interruptible, LionContext, LionMove, LionAttack, LionBoss, LionArena, HuntState, Hunting, Intercept, ContinueBattle, Reaction, HuntPlan, Grab, LionEncounter, Decision } from '../../combat/lion.ts' */
/** @import { Heading, Action } from '../../combat/runtime.ts' */
/** @import { PlanarPoint } from '../../../types/index.ts' */
/** @import { EscapeRoute, FloorHit } from './contracts.ts' */
// 撕咬、抓取、腾空与抛掷。
/** @import * as ContractsTypes from './contracts.ts' */
import {
  A as Bi,
  chooseHuntAttack,
  checkHuntContact,
  attackWeight,
  chooseLionAttack,
  setLionMotion,
  beginLionAttack,
  checkLionContact,
  huntSpeedLimits,
  huntRadius,
  distanceToArenaEdge,
  predictIntercept,
  steerLion,
  moveLion,
  updateLionGait,
  separateLionAndPlayer,
  v as Ht,
  w as Cn,
  huntMoveKey,
  availableHuntMoves,
} from '../../combat/ai.js'
import { E as ui, H as Le, I as di, q as pt, r as li, t as hi } from '../../animation/lion.js'
import {
  clampToRing,
  sinAngle,
  cosAngle,
  expScalar,
  square,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  distanceXZ,
  yawTo,
  moveWithinRadius,
} from '../../combat/unit.js'
import { setClip } from '../../animation/idle.ts'
import { beginPredatorMove, stepPredatorMove } from './physics-math.js'
import { createRagdoll } from './ragdoll.js'

var io = 9.81,
  from2 = 1.84,
  Nc = 0.33,
  es = 0.61,
  from3 = 2.56,
  is = 0.74,
  oo = 0.83,
  ss = 0.34,
  Qn = [
    {
      angle: 1.13,
      speed: 8.74,
      lift: 2.86,
      beats: [
        [0.165, -0.67, 1.05],
        [0.36, 0.97, 1.63],
        [0.535, -1.04, 1.4],
        [0.737, 0.82, 1.73],
        [0.935, -0.88, 1.19],
      ],
    },
    {
      angle: 1.26,
      speed: 9.38,
      lift: 3.36,
      beats: [
        [0.153, -0.61, 1.03],
        [0.344, 0.88, 1.58],
        [0.606, -1.07, 1.27],
        [0.79, 0.89, 1.72],
        [0.959, -0.85, 1.5],
        [1.188, 0.95, 1.48],
        [1.37, -0.87, 1.14],
      ],
    },
    {
      angle: 0.98,
      speed: 8.15,
      lift: 2.28,
      beats: [
        [0.172, -0.74, 1.23],
        [0.412, 1.04, 1.72],
        [0.646, -0.94, 1.12],
      ],
    },
  ]
/** @param {LionArena} s @param {Heading} t */
function qc(s, t, /** @type {number} */ n, /** @type {number} */ e) {
  let i
  for (let side of [n, -n])
    for (let index = 0; index <= 14; index++) {
      let spin = side * (0.12 + index * 0.11),
        yaw = t.yaw + spin + side * e,
        position2 = pt(t, t.yaw + spin, from3, side * es)
      if (lengthXZ(position2.x, position2.z) > s.radius - 0.08) continue
      let space = hi(s, position2, yaw) - 0.85,
        d = Math.min(9.8, space) - index * 0.173 - (side === n ? 0 : 1.06)
      ;(!i || d > i.value) &&
        (i = {
          yaw,
          spin,
          start: position2,
          space,
          side,
          value: d,
        })
    }
  return i
}
/** @param {Attack} t @returns {Grab} */
function Lc(/** @type {ContractsTypes.AttackContext} */ s, t) {
  let { radius } = s.arena,
    { boss, player } = s,
    o = s.grabs
      ? (s.lastGrab + 1 + Math.floor(s.random() * (Qn.length - 1))) % Qn.length
      : t.retaliation
        ? 1
        : lengthXZ(boss.x, boss.z) > radius * 0.58
          ? 2
          : 0
  ;((s.lastGrab = o), s.grabs++)
  let { beats, angle, speed, lift } = Qn[o],
    h = t.side || s.predator?.side || 1,
    unit = t.hunting
      ? pt(boss, boss.yaw, square(boss.speed) / (2 * huntSpeedLimits.brake))
      : {
          x: boss.x,
          z: boss.z,
        }
  t.hunting && clampToRing(unit, huntRadius(s.arena))
  let {
      spin,
      start,
      space,
      yaw,
      side,
    } = /** @type {NonNullable<ReturnType<typeof qc>>} */ (qc(
      s.arena,
      {
        ...unit,
        yaw: boss.yaw,
      },
      h,
      angle,
    )),
    w = (lift + Math.sqrt(square(lift) + 2 * io * (from2 - Nc))) / io,
    release = /** @type {number[]} */ (beats.at(-1))[0] + (side === h ? 0.213 : 0.335),
    land = release + w,
    M = Math.min(speed, Math.max(0, space) / (w + 0.19)),
    landing = pt(start, yaw, M * w)
  return /** @type {Grab} */ ({
    age: 0,
    grip: 0,
    phase: 'hold',
    shake: 0,
    side,
    yaw,
    spin,
    variant: o,
    beats,
    first: h,
    release,
    land,
    duration: land + oo + is,
    riseAt: 1 / 0,
    getUp: 0,
    lastImpact: -1 / 0,
    lift,
    velocity: M,
    landing,
    start,
    initialYaw: boss.yaw,
    initial: {
      x: player.x,
      y: player.y,
      z: player.z,
    },
    local: {
      x: 0,
      y: 1.2,
      z: 2.7,
    },
    point: {
      x: player.x,
      y: player.y + 1.18,
      z: player.z,
    },
    strength: clamp((M + lift) / 11, 0.81, 1.17),
  })
}
/** @param {Attack} t */
function ro(/** @type {ContractsTypes.AttackContext} */ s, t, /** @type {string|undefined} */ n) {
  if (t.hunting) return t.kind === 'bite'
  if (t.seizes !== 'any' && !(t.seizes === 'gold' && n === 'gold')) return !1
  let { boss, player } = s
  return player.y < Le.height && distanceXZ(pt(boss, boss.yaw, Le.reach), player) < Le.grab
}
/** @param {Attack} t */
function ao(/** @type {ContractsTypes.AttackContext} */ battle2, t, /** @type {number} */ n) {
  let { boss, battle: battle3, player } = battle2,
    grab = Lc(battle2, t),
    a = player.hp * battle3.heroHealth
  ;((grab.fatal = n >= a),
    (grab.ragdoll = createRagdoll(grab, battle2.arena)),
    (battle2.grab = grab),
    battle3.hurt(grab.fatal ? a * 0.83 : n, 0),
    (/** @type {Action} */ (battle3.attack).length = grab.duration),
    (battle3.queue = null),
    (battle3.airSpent = !1),
    (player.dashing = !1),
    (player.stride = null),
    (player.trail = 0),
    t.hunting || (boss.speed = 0),
    (boss.pendingBrace = boss.reaction = null),
    battle2.predator && ((battle2.predator.provoked = null), (battle2.predator.accel = 0)),
    (t.caught = !0),
    t.hunting ||
      ((t.kind = 'bite'),
      (t.live = !1),
      t.zones && (t.zones.length = 0),
      t.objects && (t.objects.length = 0)),
    (battle2.integrated || !boss.speed) && (battle3.freeze = 0.071),
    battle2.emit('clamp', grab.point, grab.strength))
}
function Jn(/** @type {number} */ from, /** @type {number} */ to2, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ progress) {
  return lerp(from, to2, smoothStep01(progress)) + e * n * progress * progress * (progress - 1)
}
/** @param {Grab} s @param {LionBoss} t */
function Wc(s, t) {
  let { age, beats, release, side, local } = s,
    a = /** @type {number[]} */ (beats.at(-1))[0],
    c = age - a
  if (
    ((s.grip = smoothStep01(age / 0.087) * (1 - smoothStep01((age - release - 0.055) / (ss - 0.055)))),
    (t.yaw = s.initialYaw + s.spin * smoothStep01((age - 0.096) / (release - 0.19))),
    c <= 0)
  ) {
    let l = 0,
      from = 0,
      from4 = 1.2
    for (let [u, f, to2] of beats) {
      if (age <= u) {
        let fraction = clamp((age - l) / (u - l))
        ;((local.x = lerp(from, f * s.first, smoothStep01(fraction))),
          (local.y = lerp(from4, to2, smoothStep01(fraction)) + 0.13 * square(sinAngle(Math.PI * fraction))),
          (local.z =
            2.58 + 0.12 * (1 - smoothStep01(age / 0.16)) - 0.395 * local.x * local.x - 0.12 * smoothStep01(age / 0.15)))
        break
      }
      ;((l = u), (from = f * s.first), (from4 = to2))
    }
  } else if (age <= release) {
    let [, l, h] = /** @type {number[]} */ (beats.at(-1)),
      d = release - a,
      u = c / d,
      angle = s.yaw - t.yaw,
      m = s.first !== side ? 1.08 * square(sinAngle(Math.PI * u)) : 0
    ;((local.x = Jn(l * s.first, es * side, sinAngle(angle) * s.velocity, d, u) - side * m),
      (local.y = Jn(h, from2, s.lift, d, u) - 0.115 * square(sinAngle(Math.PI * u))),
      (local.z = Jn(2.46 - 0.395 * l * l, from3, cosAngle(angle) * s.velocity, d, u)))
  } else {
    let fraction2 = clamp((age - release) / ss),
      h = 4.5 * fraction2 * expScalar(-6.5 * fraction2)
    ;((local.x = side * (es * (1 - smoothStep01(fraction2)) + 0.81 * h)),
      (local.y = lerp(from2, 1.23, smoothStep01(fraction2)) + 0.31 * h),
      (local.z = lerp(from3, 2.5, smoothStep01(fraction2)) + 0.29 * h))
  }
  s.shake = local.x
}
/** @param {LionArena} arena @param {Grab} t @param {Heading} position2 */
function Vc({ radius }, t, position2, /** @type {number} */ e) {
  let { age, release, point, local } = t
  if (age >= t.riseAt) {
    t.getUp = t.fatal ? 0 : clamp((age - t.riseAt) / is)
    return
  }
  if (age < release) {
    let position3 = pt(position2, position2.yaw, local.z, local.x)
    if (
      ((point.x = lerp(t.initial.x, position3.x, t.grip)),
      (point.y = lerp(t.initial.y + 1.18, local.y, t.grip)),
      (point.z = lerp(t.initial.z, position3.z, t.grip)),
      lengthXZ(point.x, point.z) > radius)
    ) {
      clampToRing(point, radius)
      let d = point.x - position2.x,
        u = point.z - position2.z
      ;((local.x = d * cosAngle(position2.yaw) - u * sinAngle(position2.yaw)), (local.z = d * sinAngle(position2.yaw) + u * cosAngle(position2.yaw)))
    }
    t.ragdoll.step(e, point)
    return
  }
  t.phase === 'hold' && (t.phase = 'flight')
  let c = t.ragdoll.step(e),
    position4 = t.ragdoll.parts.waist.position
  return ((point.x = position4.x), (point.y = position4.y), (point.z = position4.z), clampToRing(point, radius), c)
}
/** @param {Grab} t @param {FloorHit|null|undefined} landing */
function jc(/** @type {ContractsTypes.AttackContext} */ battle2, t, /** @type {number} */ n, landing) {
  let { point, age, release, strength } = t
  for (let index = 1; index < t.beats.length; index++) {
    let l = t.beats[index][0] - 0.026
    n < l && age >= l && battle2.emit('wrench', point, index % 2 ? 0.95 : 1.1)
  }
  if ((n < release && age >= release && battle2.emit('fling', point, strength), !!landing)) {
    if (t.phase === 'flight' && !landing.major) {
      ;(age - t.lastImpact > 0.08 && battle2.emit('body', landing, landing.weight * 0.63), (t.lastImpact = age))
      return
    }
    t.phase === 'flight'
      ? ((t.phase = 'ground'),
        (t.land = age),
        (t.lastImpact = age),
        (t.landing = landing),
        (t.riseAt = age + (t.fatal ? 2.25 : oo)),
        (t.duration = t.riseAt + (t.fatal ? 0 : is)),
        (/** @type {Action} */ (battle2.battle.attack).length = t.duration),
        battle2.emit('slam', landing, clamp(0.69 * strength + 0.46 * landing.weight, 0.82, 1.29)),
        (battle2.integrated || !battle2.boss.speed) && (battle2.battle.freeze = 0.076),
        t.fatal && ((battle2.player.hp = 0), battle2.battle.end(!1)))
      : landing.speed > 1.35 && age - t.lastImpact > 0.073 && (battle2.emit('body', landing, landing.weight), (t.lastImpact = age))
  }
}
/** @param {(state:LionContext,attack:Attack)=>void} n */
function ln(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t, n) {
  let { boss, grab, player, battle: battle2 } = /** @type {LionContext & {grab:Grab}} */ (s),
    age = grab.age
  if (((grab.age = Math.min(grab.duration, grab.age + t)), s.attack)) {
    let attack2 = s.attack
    ;((attack2.elapsed = attack2.wind + grab.age),
      (attack2.progress = clamp(grab.age / attack2.active)),
      (attack2.live = grab.age < attack2.active),
      (boss.motionTime = attack2.frame / 24 + Math.min(grab.age, 0.18)),
      boss.speed > 0 && steerLion(s, boss.yaw, 0, t),
      Wc(grab, boss),
      grab.age >= grab.release + ss && n(s, attack2))
  }
  let c = Vc(s.arena, grab, boss, t)
  ;((player.x = grab.point.x),
    (player.y = Math.max(0, grab.point.y - 1.18)),
    (player.z = grab.point.z),
    battle2.result || (player.yaw += shortestAngleDelta(player.yaw, yawTo(player, boss)) * Math.min(1, t * 13)),
    !s.attack && s.hunt && !battle2.result && ((s.hunt.sinceStrike += t), Ht(s, predictIntercept(s), t)),
    grab.age >= grab.duration - 0.48 && !grab.fatal
      ? setClip(player, battle2.kit.idle, 0.48 + grab.age - grab.duration, !0)
      : battle2.result || setClip(player, battle2.kit.hit, Math.min(0.26, grab.age)),
    jc(s, grab, age, c),
    grab.age >= grab.duration &&
      !grab.fatal &&
      ((s.grab = null),
      (battle2.attack = battle2.queue = null),
      (battle2.invulnerable = battle2.clock + 0.17),
      s.hunt &&
        ((s.hunt.mode = 'chase'),
        (s.hunt.rest = s.profile?.cadence?.rise ?? 0),
        (s.hunt.linked = !1),
        (s.hunt.deadline = s.time + s.hunt.rest + 0.27),
        (s.cool = 0.04))))
}
/** @param {HuntState} s */
function kt(s, /** @type {string} */ mode) {
  s.mode !== mode && ((s.mode = mode), (s.age = 0))
}
/** @returns {HuntState} */
function co() {
  return /** @type {HuntState} */ ({
    mode: 'watch',
    side: 1,
    age: 0,
    effort: 0,
    accel: 0,
    last: null,
    sinceStrike: 10,
    until: 0,
    opening: 0,
    rest: 0,
    linked: !1,
    brakeTime: 0,
    spring: !1,
    closeStreak: 0,
    pursuitStreak: 0,
    outflanked: 0,
    brakeEarly: !1,
    exit: null,
    provoked: null,
    retaliateAt: 0,
  })
}
function Oc(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t) {
  let { boss, hunt } = s,
    i = (/** @type {number} */ r) => li(s.arena, pt(boss, t, -4.8, r * 6.5), 2.1),
    target = i(hunt.side)
  ;((hunt.exit = distanceXZ(boss, target) >= 6 ? target : i(-hunt.side)),
    (hunt.until = 2.12 + s.random() * 0.72),
    (hunt.outflanked = hunt.closeStreak = 0),
    kt(hunt, 'circle'))
}
/** @param {Intercept} t */
function Hc(/** @type {ContractsTypes.AttackContext} */ s, t, /** @type {boolean} */ n) {
  let { hunt, random, boss, hard } = s,
    { crossing, radial, gap, line } = t,
    d = distanceToArenaEdge(s.arena, boss, line + 1.14),
    u = distanceToArenaEdge(s.arena, boss, line - 1.14),
    f = hard && Math.abs(crossing) > 1.1
  ;((hunt.side = f ? Math.sign(crossing) : Math.min(d, u) < 4 ? Math.sign(d - u) || 1 : random() < 0.5 ? 1 : -1),
    (hunt.spring = Bi(s, 'pounce', 'rush', Math.abs(crossing) > 2 ? 0.35 : 0.65)))
  let m = !s.integrated && (hunt.closeStreak >= 2 || (hunt.closeStreak && random() < 0.22))
  if (
    ((hunt.brakeEarly = hunt.pursuitStreak >= 2 || (hard && !!hunt.last?.moving && Math.abs(crossing) > 2.1)),
    m && gap < 5.2 && radial < 1.8)
  )
    return Oc(s, line)
  let g = hard && radial > 1.4,
    y = random(),
    w = n || (!g && radial < -1.8 && gap > 6 && y < 0.64),
    v = gap < 6.1,
    b = !g && !w && gap < 10 && (y < 0.47 || hunt.effort > 0.66)
  ;(kt(hunt, w ? 'watch' : b ? 'circle' : gap > 9 || g ? 'chase' : 'stalk'),
    (hunt.until =
      (w ? 0.4 + 0.54 * random() : b ? 0.75 + 0.89 * random() : v ? 0.2 + 0.54 * random() : 0.65 + random()) * (hard ? 0.82 : 1)))
}
/** @param {Intercept} t */
function os(/** @type {ContractsTypes.AttackContext} */ s, t, /** @type {boolean} */ n) {
  let { hunt, hard, random } = s
  if ((Hc(s, t, n), !s.integrated)) return
  let { gap, radial, crossing } = t,
    l = gap > 6.35,
    h = radial > 1.1 || s.read.volley > 0.36 || Math.abs(s.read.orbit) > 0.44,
    d = s.decisions.at(-1),
    u = gap > 4.25 && gap < 12.5,
    f = h ? 0.82 : u ? 0.65 : 0.48
  ;((hunt.available = availableHuntMoves(s)),
    (hunt.ambush = !d?.kind && !d?.retaliation && hunt.available.size > 0 && s.remaining.length >= 3 && random() < f),
    (hunt.range = l ? 3.6 + random() * 1.9 : 3.25 + random() * 1.27))
  let cool = ((l ? (h ? 0.46 : 0.58) : 0.18) + random() * (l ? 0.32 : 0.17)) * (hard ? 0.86 : 1.05)
  ;((hunt.deadline = s.time + cool + (hunt.ambush && u ? 0.54 : 0.12)),
    (hunt.until = Math.min(0.29, cool)),
    (hunt.brakeEarly = !1),
    Math.abs(crossing) > 1.3 && (hunt.side = Math.sign(crossing)),
    kt(hunt, h || gap > 4.4 || n || hunt.ambush ? 'chase' : 'stalk'),
    (s.cool = cool))
}
function ze(/** @type {ContractsTypes.AttackContext} */ s, t = !0) {
  ;((s.cool = 0),
    os(s, predictIntercept(s), t),
    t &&
      s.profile &&
      (s.hard || (s.hunt.ambush = !1),
      (s.cool += s.profile.lead),
      (s.hunt.deadline += s.profile.lead),
      (s.hunt.retaliateAt = s.battle.clock + s.profile.respite)))
}
/** @param {Attack} t */
function lo(/** @type {ContractsTypes.AttackContext} */ s, t) {
  let cadence = s.profile?.cadence
  if (!cadence) return
  let predator = s.predator,
    i = !t.damaged && (t.seizes || t.moving || t.roles?.includes('displacement'))
  ;((predator.linked = !predator.linked && !i && !t.retaliation && !t.floodsArena),
    (predator.rest = i ? cadence.miss : predator.linked ? cadence.link : cadence.reset),
    (predator.provoked = null))
}
function hn(/** @type {ContractsTypes.AttackContext} */ s, t = 0) {
  let { boss, hunt, attack: attack2 } = s
  if (((hunt.exit = null), (hunt.outflanked = 0), attack2)) {
    ;((hunt.closeStreak = attack2.moving ? 0 : hunt.closeStreak + 1),
      (hunt.pursuitStreak = attack2.moving ? hunt.pursuitStreak + 1 : 0))
    let r = attack2.damaged ? 'hit' : attack2.evaded ? 'evaded' : t ? 'interrupt' : 'miss'
    ;((/** @type {Decision} */ (s.decisions.at(-1)).result = r), (hunt.last = attack2), (hunt.sinceStrike = 0), (s.attack = null))
  }
  let o = attack2 && !attack2.damaged && !t
  if (s.integrated && !t && attack2) {
    ;((hunt.opening = o ? 0.29 : 0),
      (hunt.accel = 0),
      (hunt.age = 0),
      os(s, predictIntercept(s), !1),
      (s.cool = Math.min(s.cool, s.hard ? 0.14 : 0.23)),
      updateLionGait(boss, !0))
    return
  }
  ;((hunt.opening = o ? (/** @type {Attack} */ (attack2).moving ? 1.45 : 0.73) : 0),
    (hunt.until = t || (o ? 0.68 : 0.31) + 0.38 * hunt.effort + s.random() * 0.29),
    (hunt.brakeTime = boss.speed / 7),
    (s.cool = hunt.until + (t ? 0 : hunt.brakeTime)),
    kt(hunt, !t && boss.speed > 0.46 ? 'brake' : 'recover'),
    (hunt.age = 0),
    t ? ((boss.speed = 0), (hunt.accel = 0)) : updateLionGait(boss))
}
/** @param {Intercept} t */
function Gc(/** @type {ContractsTypes.AttackContext} */ s, t, /** @type {number} */ n) {
  let { hunt, boss } = s,
    interrupted = boss.recovery?.interrupted
  if (hunt.mode === 'brake') {
    let r = hunt.age < Math.min(0.36, hunt.brakeTime * 0.65)
    ;(moveLion(s, r ? boss.yaw : boss.yaw + clamp(t.angle, -0.38, 0.38), 0, n), boss.speed < 0.16 && kt(hunt, 'recover'))
    return
  }
  if (!interrupted) {
    let r = hunt.age < hunt.until * 0.48 ? boss.yaw : t.line
    moveLion(s, r, 0, n)
  }
  hunt.age >= hunt.until && (interrupted && updateLionGait(boss), (boss.recovery = null), (s.cool = 0), os(s, t, !1))
}
/** @param {Intercept} t @param {ContinueBattle} e */
function Dc(/** @type {ContractsTypes.AttackContext} */ s, t, /** @type {number} */ n, e) {
  let { boss, hunt } = s
  if (s.cool > 0 || s.time < s.thinkAt) return !1
  let { gap, angle, line } = t,
    l = (boss.speed * boss.speed) / (2 * huntSpeedLimits.brake),
    h = s.remaining.length < 8 && !s.remaining.some((f) => attackWeight(s, f) > 0),
    d = gap - l > hunt.range && s.time < hunt.deadline && Math.abs(angle) < 1.1,
    u = hunt.outflanked > 0.36 || s.time >= hunt.deadline + 0.19
  if (h || d || (!u && Math.abs(angle) > 0.59)) return !1
  if (boss.speed > 1.95 && s.time < hunt.deadline + 0.13) {
    let f = Math.abs(angle) > 0.42 ? t.intercept : line
    return (moveLion(s, f, 0, n), !0)
  }
  return e(s)
}
/** @param {HuntPlan} t */
function Yc(/** @type {ContractsTypes.AttackContext} */ s, t) {
  return s.integrated
    ? s.remaining.length >= 3 && s.time <= s.hunt.deadline && (/** @type {number} */ (t.speed) > 0 || s.cool <= 0.135)
    : !0
}
/** @param {ContinueBattle} n */
function rs(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t, n) {
  let { hunt, boss } = s
  ;((hunt.age += t),
    (hunt.sinceStrike += t),
    (hunt.opening = Math.max(0, hunt.opening - t)),
    (s.cool = Math.max(0, s.cool - t)))
  let o = boss.speed > 4 ? boss.speed / 45 : hunt.mode === 'strike' ? 0.13 : -0.18
  if (((hunt.effort = clamp(hunt.effort + o * t)), s.attack)) return stepPredatorMove(s, t)
  let view = predictIntercept(s)
  if (hunt.mode === 'brake' || hunt.mode === 'recover') return Gc(s, view, t)
  let { gap, line, radial } = view
  if (hunt.rest > 0) return gap > 4.35 ? Ht(s, view, t) : moveLion(s, hunt.opening > 0 ? boss.yaw : line, 0, t)
  if ((hunt.mode === 'watch' && s.integrated && s.cool <= 0 && kt(hunt, 'chase'), hunt.mode === 'watch')) {
    if (hunt.age < hunt.until && gap > 4.5 && radial < 1.25) return moveLion(s, line, 0, t)
    ;(kt(hunt, radial > 0.85 ? 'chase' : 'stalk'), (hunt.until = 0.55 + s.random() * 0.81))
  }
  if (hunt.exit) {
    if (gap < 8.16 && hunt.age < hunt.until && distanceXZ(boss, hunt.exit) > 2.3) return Cn(s, view, t)
    ;((hunt.exit = null), kt(hunt, 'chase'))
  }
  let h = radial > 1.68 || (gap > 13 && hunt.age > 0.61)
  hunt.mode !== 'chase' && (h || hunt.age >= hunt.until) && kt(hunt, 'chase')
  let d = hunt.mode === 'chase' && gap < 4.35 && Math.abs(view.angle) > 0.86 && boss.speed < 1.6
  if (
    ((hunt.outflanked = d ? hunt.outflanked + t : 0),
    (hunt.mode === 'chase' || (gap < 3.7 && hunt.mode === 'stalk' && hunt.age > 0.15)) && (!s.integrated || hunt.ambush))
  ) {
    let plan = chooseHuntAttack(s, view)
    if (plan && Yc(s, plan))
      return (
        kt(hunt, 'strike'),
        beginPredatorMove(s, huntMoveKey(plan.kind), {
          plan,
          view,
        }),
        stepPredatorMove(s, t)
      )
  }
  ;(s.integrated && Dc(s, view, t, n)) ||
    (s.integrated &&
      Math.abs(view.angle) > 1.25 &&
      gap < 5.1 &&
      hunt.age > 0.35 &&
      s.cool <= 0 &&
      s.time >= s.thinkAt &&
      n(s)) ||
    (hunt.mode === 'chase' ? Ht(s, view, t) : Cn(s, view, t))
}
/** @param {LionContext} s @param {PlanarPoint} [player] */
function as(s, player = s.player) {
  let { boss, hunt } = s
  return !hunt || hunt.opening <= 0 ? 1 : Math.abs(shortestAngleDelta(boss.yaw, yawTo(boss, player))) > 1.12 ? 1.4 : 1
}
/** @param {Reaction} reaction */
function un(/** @type {ContractsTypes.AttackContext} */ s, reaction) {
  let predator = s.predator
  if (
    !predator ||
    s.grab ||
    s.phase !== 'fight' ||
    (s.integrated && !s.remaining.length) ||
    s.attack?.retaliation ||
    predator.rest > 0 ||
    (s.profile && s.battle.clock < predator.retaliateAt) ||
    (s.profile?.cadence && s.attack && (predator.linked || s.attack.seizes))
  )
    return
  let heavy = Math.max(reaction.power, reaction.targetPower ?? 0) >= 0.62
  if (!reaction.broken && !reaction.barrage) {
    if (predator.provoked) {
      heavy && (predator.provoked.heavy = !0)
      return
    }
    if (!heavy && s.battle.clock < predator.retaliateAt) return
  }
  predator.provoked = {
    reaction,
    heavy,
    pursuit: 0,
  }
}
/** @param {Intercept} t @returns {HuntPlan} */
function Uc(/** @type {ContractsTypes.AttackContext} */ s, t) {
  let { angle, crossing, radial, gap } = t,
    r = s.decisions.at(-1),
    a = r?.kind ?? r?.retaliation,
    c = Math.abs(crossing) > 1.35 || Math.abs(angle) > 0.39,
    l = a === 'bite' || (a !== 'swipe' && (c || (gap > 3 && radial > 0.8) || s.random() < 0.24)),
    side = Math.abs(angle) > 0.24 ? Math.sign(angle) : Math.abs(crossing) > 0.52 ? Math.sign(crossing) : -s.predator.side,
    d = Math.max(0, Math.abs(angle) - 0.31) / 2.6,
    u = (l ? 0.404 : 0.353) + (s.hard ? 0 : 0.097) + d,
    f = Math.max(u + (s.profile?.answer ?? 0), s.battle.stun + 0.065)
  return {
    kind: l ? 'swipe' : 'bite',
    side,
    predicted: {
      x: s.player.x,
      z: s.player.z,
    },
    wind: f,
    airTime: 0,
    retaliation: !0,
  }
}
/** @param {Interruptible} s @param {Intercept} t */
function Xc(s, t) {
  return (
    !s.hunting &&
    !s.gate &&
    !s.focus &&
    !s.flood &&
    !s.shade &&
    !s.flight &&
    !s.coursing &&
    !s.resolved &&
    s.wind - s.elapsed > 0.18 &&
    t.gap < 5.4
  )
}
/** @param {typeof pn} n */
function ho(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t, n) {
  let { predator, boss, battle: battle2 } = s,
    provoked = predator?.provoked
  if (!provoked) return !1
  let { reaction } = provoked,
    c = reaction.duration - reaction.age,
    l = s.plate && s.remaining.every((y) => y.floodsArena)
  if ((s.integrated && !s.remaining.length) || l || battle2.result) return ((predator.provoked = null), !1)
  if (!(reaction.broken ? c < 0.39 : reaction.age >= (s.hard ? 0.083 : 0.11)) || battle2.charging || battle2.stun > 0.39 || boss.y > 0.08)
    return !1
  let view = predictIntercept(s)
  if (s.attack) {
    if (!provoked.heavy || !Xc(s.attack, view)) return (!provoked.heavy && reaction !== boss.reaction && (predator.provoked = null), !1)
    n(s, 0, 'interrupt')
  }
  let u = 3.91 + clamp((boss.speed - 1) * 0.14, 0, 0.52),
    f = view.gap + clamp(view.radial * 0.19, -0.3, 0.55) <= u,
    m = Math.abs(view.angle) < (f ? 0.98 : 0.54) && boss.speed < 4.3
  if (
    (s.hunt || ((s.hunt = predator), (predator.last = null), (predator.sinceStrike = 10), (predator.accel = boss.speed = 0)),
    (boss.recovery = null),
    (predator.exit = null),
    (predator.age = predator.opening = predator.outflanked = s.cool = 0),
    !f || !m)
  )
    return (
      (predator.mode = 'chase'),
      (predator.sinceStrike += t),
      (provoked.pursuit += t),
      Ht(s, view, t),
      provoked.pursuit > (s.hard ? 1.43 : 1.21) && ((predator.provoked = null), (predator.deadline = s.time), (predator.ambush = !1)),
      !0
    )
  let plan = Uc(s, view)
  return (
    (predator.provoked = null),
    (predator.retaliateAt = battle2.clock + (s.profile?.respite ?? (s.hard ? 1.96 : 2.42))),
    (predator.mode = 'strike'),
    (predator.side = /** @type {number} */ (plan.side)),
    beginPredatorMove(s, huntMoveKey(plan.kind), {
      plan,
      view,
    }),
    stepPredatorMove(s, t),
    !0
  )
}
var ls = (/** @type {ContractsTypes.AttackContext} */ s) => /** @type {LionEncounter} */ (s.battle.combat.encounter)
/** @param {string} [n] */
function pn(/** @type {ContractsTypes.AttackContext} */ battle2, /** @type {number} */ t, n) {
  let { radius } = battle2.arena,
    boss = battle2.boss,
    attack2 = battle2.attack
  ;(battle2.hunt
    ? hn(battle2, t)
    : attack2 &&
      (attack2.floodsArena && (battle2.plate = null),
      battle2.emit('spent', boss, attack2.id),
      (/** @type {Decision} */ (battle2.decisions.at(-1)).result = n ?? (attack2.damaged ? 'hit' : attack2.evaded ? 'evaded' : 'miss'))),
    (boss.recovery =
      t > 0
        ? {
            duration: t,
            time: 0,
            clipTime: n === 'interrupt' ? 0 : boss.motionTime,
            move: attack2?.key,
            interrupted: n === 'interrupt',
          }
        : null),
    (battle2.attack = null),
    (battle2.cool = t),
    (boss.y = 0),
    clampToRing(boss, radius - 1),
    n === 'interrupt' &&
      t > 0 &&
      (setLionMotion(
        boss,
        attack2?.soars && t === 2.6
          ? 'tumble'
          : attack2?.countered && t >= 1.23
            ? 'countered'
            : t === 0.87
              ? 'break'
              : 'stagger',
        boss.yaw,
      ),
      (boss.motionTime = 0)))
}
/** @param {LionContext} battle2 @param {boolean} t */
function $c(battle2, t) {
  ;(t && (battle2.grab = null),
    battle2.integrated && (/** @type {{hunt:HuntState|null}} */ (battle2).hunt = null),
    (battle2.phase = t ? 'victory' : 'defeat'),
    (battle2.shade = battle2.plate = null),
    (battle2.boss.y = 0),
    (battle2.endAge = 0),
    (battle2.boss.reaction = battle2.boss.pendingBrace = null),
    battle2.predator && (battle2.predator.provoked = null),
    (battle2.boss.speed = 0),
    battle2.boss.motion !== 'defeat' && (battle2.boss.motionTime = 0),
    setLionMotion(battle2.boss, t ? 'defeat' : 'roar', battle2.boss.yaw),
    battle2.emit(t ? 'win' : 'down', t ? (battle2.sun ?? battle2.boss) : battle2.player))
}
function Zc(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t) {
  return s.profile
    ? Math.min(s.profile.cap, Math.round(t * s.profile.force))
    : s.hard
      ? Math.min(119, Math.round(t * 1.42))
      : t
}
/** @param {Attack} battle3 */
function uo(/** @type {ContractsTypes.AttackContext} */ battle2, battle3) {
  let { battle: battle4, player, boss } = battle2
  if (battle3.disarmed || battle3.stagger) {
    ;(battle4.cancelBoss(battle3.stagger || 1.23), battle2.emit('counter', boss))
    return
  }
  let o = battle3.hunting ? checkHuntContact(/** @type {Hunting} */ (battle2)) : checkLionContact(battle3, player)
  if (
    (!battle3.resolved &&
      battle3.elapsed >= battle3.wind &&
      ((battle3.resolved = !0), battle2.emit(battle3.floodsArena ? 'flood' : (battle3.landing ?? 'land'), boss)),
    o && !battle3.damaged && !battle3.evaded)
  ) {
    let power = Zc(battle2, battle3.hit),
      unavoidable = o === 'flood',
      c = battle4.verdict({
        power,
        parry: o === 'gold',
        unavoidable,
      })
    if (c === 'parried') {
      let l = battle3.alwaysPerfect || battle4.clock - /** @type {Action} */ (battle4.attack).start < di,
        h = l && !battle3.hunting && !battle2.plate && battle2.remaining.some((d) => d.floodsArena)
      ;(h &&
        (battle2.plate = {
          x: player.x,
          z: player.z,
        }),
        battle4.parry(l),
        battle2.emit('counter', player),
        l && !h && battle4.damageBoss(164))
      return
    }
    if (c === 'hurt') {
      if (((battle3.damaged = !0), ro(battle2, battle3, o))) return ao(battle2, battle3, power)
      if ((battle4.takeHit(power, !!battle3.launches), battle4.result)) return
    } else !unavoidable && (c === 'immune' || c === 'evaded') && ((battle3.evaded = !0), battle4.evade(c))
  }
  if (battle3.elapsed >= battle3.wind + battle3.active)
    if ((lo(battle2, battle3), battle3.hunting)) hn(battle2)
    else {
      let floodsArena = battle3.floodsArena,
        a = battle2.integrated && battle2.remaining.length > 0,
        c = floodsArena ? 1 : battle2.hard ? 0.78 : 1,
        l = battle2.profile?.recovery ?? 0
      if (
        (pn(battle2, a ? l : battle3.recovery * c),
        a && !battle2.profile && battle2.nightmare && !floodsArena && battle2.spent.length % 3 === 1 && dn(battle2))
      )
        return
      a && !l && hs(battle2, battle3.coursing)
    }
}
/** @param {LionContext} battle2 @param {LionMove} t @param {LionAttack} attack2 @param {EscapeRoute} escape */
function Kc(battle2, t, attack2, escape) {
  ;((/** @type {{hunt:HuntState|null}} */ (battle2).hunt = null),
    (battle2.remaining = battle2.remaining.filter((i) => i !== t)),
    (battle2.boss.recovery = null),
    (battle2.boss.speed = 0),
    (battle2.attack = attack2),
    (attack2.escape = escape),
    battle2.spent.push(attack2.id),
    battle2.history.unshift(t),
    (battle2.history.length = Math.min(3, battle2.history.length)),
    battle2.decisions.push({
      time: battle2.time,
      id: attack2.id,
      motion: attack2.motion,
      shape: attack2.shape,
      response: attack2.response,
      origin: attack2.origin,
      target: attack2.target,
      gate: attack2.gate?.yaw,
      remaining: battle2.remaining.length,
    }),
    setLionMotion(battle2.boss, attack2.motion, battle2.boss.yaw),
    (battle2.boss.motionTime = 0),
    attack2.gate && battle2.emit('charge', attack2.gate),
    battle2.emit('tell', attack2.origin, attack2.id))
}
/** @param {LionMove} t @param {LionAttack} attack2 @param {EscapeRoute} escape */
function po(/** @type {ContractsTypes.AttackContext} */ s, t, attack2, escape) {
  return (
    beginPredatorMove(s, t.key, {
      attack: attack2,
      escape,
    }),
    !0
  )
}
function dn(/** @type {ContractsTypes.AttackContext} */ s) {
  let t = s.integrated && Math.abs(shortestAngleDelta(s.boss.yaw, yawTo(s.boss, s.player))) > 1.28,
    n = [...s.remaining],
    e
  for (; n.length;) {
    let spec =
      (t &&
        chooseLionAttack(
          s,
          n.filter((d) => d.punishesRear),
        )) ||
      chooseLionAttack(s, n)
    if (!spec) break
    n.splice(n.indexOf(spec), 1)
    let r = beginLionAttack(s, spec),
      route = ls(s).escape(s, r)
    if (
      (!route &&
        s.remaining.length === 1 &&
        ((r.wind += Math.min(3.5, s.reposition * 0.25)), s.nightmare && ui(s, r), (route = ls(s).escape(s, r))),
      !route)
    )
      continue
    let c = route.stop || Number.isFinite(route.jump) || Number.isFinite(route.roll),
      l = s.decisions.at(-1),
      h = l && (l.id === r.id || (l.response === r.response && l.shape === r.shape))
    if (s.integrated && s.remaining.length > 2 && (h || !c)) {
      ;(!e || c) &&
        (e = {
          spec,
          m: r,
          route,
        })
      continue
    }
    return ((s.reposition = 0), po(s, spec, r, route))
  }
  return e
    ? ((s.reposition = 0), po(s, e.spec, e.m, e.route))
    : (s.reposition++, (s.thinkAt = s.time + (s.integrated ? 0.13 : 0.12)), !1)
}
function Qc(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t) {
  let { radius } = s.arena,
    { boss, player } = s
  if (s.time >= s.thinkAt && dn(s)) return
  let distance = distanceXZ(player, boss),
    yaw = yawTo(boss, player),
    a = distance > 2.45 ? yaw : yaw + (s.reposition % 60 < 30 ? 1 : -1) * 1.9,
    angle = shortestAngleDelta(boss.yaw, a),
    l = boss.yaw + clamp(angle, -4.25 * t, 4.25 * t),
    h = Math.min(s.hard ? 10.65 : 9.3, 2.5 + 0.92 * distance),
    d = h * Math.max(0.12, cosAngle(angle))
  ;((boss.speed += clamp(d - boss.speed, -t * 31, t * 17)),
    (boss.recovery = null),
    setLionMotion(boss, h < 5 ? 'walk' : 'run', l),
    moveWithinRadius(boss, l, boss.speed * t, radius - 1.2))
}
function hs(/** @type {ContractsTypes.AttackContext} */ s, t = !1) {
  let n = (s.hunt = s.predator),
    { boss } = s
  ;((n.last = null),
    (n.sinceStrike = 10),
    (n.age = n.accel = n.opening = n.outflanked = 0),
    (n.effort *= 0.52),
    (boss.recovery = null),
    t || (boss.speed = 0),
    ze(s, !1),
    t && (n.mode = 'chase'),
    (s.cool = Math.min(s.hard ? 0.17 : 0.27, s.cool)))
}
/** @param {Attack} t */
function us(/** @type {ContractsTypes.AttackContext} */ s, t) {
  ;(t.hunting ? hn(s) : (pn(s, 0), s.integrated && s.remaining.length && hs(s)),
    s.hunt && ((s.hunt.sinceStrike = /** @type {Grab} */ (s.grab).age), (s.hunt.mode = 'chase'), (s.boss.recovery = null)))
}
function Jc(/** @type {ContractsTypes.AttackContext} */ battle2, /** @type {number} */ t) {
  let { radius } = battle2.arena,
    { boss, player, attack: attack2 } = battle2
  if (battle2.phase === 'entry') {
    ;(ls(battle2).entrance(battle2, t), battle2.hunt && /** @type {string} */ (battle2.phase) === 'fight' && ze(battle2))
    return
  }
  if (battle2.phase === 'fight') {
    if (battle2.grab) return ln(battle2, t, us)
    if ((battle2.predator?.rest > 0 && (battle2.predator.rest = Math.max(0, battle2.predator.rest - t)), ho(battle2, t, pn))) {
      ;(separateLionAndPlayer(battle2), clampToRing(player, radius))
      return
    }
    if (battle2.hunt) {
      ;(rs(battle2, t, dn),
        attack2 && uo(battle2, attack2),
        battle2.hunt && !battle2.grab && !battle2.battle.result && separateLionAndPlayer(battle2),
        clampToRing(player, radius))
      return
    }
    if (attack2) (stepPredatorMove(battle2, t), uo(battle2, attack2))
    else if ((battle2.cool -= t) <= 0)
      battle2.remaining.length && battle2.integrated
        ? (hs(battle2), rs(battle2, t, dn))
        : battle2.remaining.length
          ? Qc(battle2, t)
          : ((battle2.phase = 'exposed'),
            (battle2.exposedAt = battle2.battle.clock),
            (battle2.sun = {
              x: boss.x + sinAngle(boss.yaw) * 2.7,
              z: boss.z + cosAngle(boss.yaw) * 2.7,
            }),
            clampToRing(battle2.sun, radius - 0.5),
            setLionMotion(boss, 'countered', boss.yaw),
            battle2.emit('land', battle2.sun))
    else if (battle2.integrated && boss.recovery && !boss.recovery.interrupted && boss.recovery.time > 0.16) {
      let r = shortestAngleDelta(boss.yaw, yawTo(boss, player))
      boss.yaw += clamp(r * 4.3, -2.45, 2.45) * t
    }
    ;(!battle2.grab &&
      !player.dashing &&
      boss.y < 0.6 &&
      player.y < 0.6 &&
      distanceXZ(boss, player) < 1.47 &&
      battle2.phase === 'fight' &&
      !attack2?.extra &&
      moveWithinRadius(player, yawTo(boss, player), 1.47 - distanceXZ(boss, player), radius),
      clampToRing(player, radius))
  }
}

export { ln, co, ze, as, un, pn, $c, Kc, us, Jc }
