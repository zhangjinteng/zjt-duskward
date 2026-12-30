/** @import { LionStart,FightOptions,LionPlayer,LionUnit,LionContext,Lens,Attack,Grab,CaptureRoute,Capture,Team,RecoilEvent } from '../../combat/lion.ts' */
/** @import { Ultimate } from '../../combat/runtime.ts' */
/** @import { LionEffects } from '../../../types/platform.ts' */
// 战斗初始化和场地攻击。
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import { e as position, f as Ot, h as ri } from '../../scenes/environment.js'
import { createPlayerRead, updatePlayerRead, lionAttacks, meetsAttackNeeds } from '../../combat/ai.js'
import { g as ai, h as ci, q as pt } from '../../animation/lion.js'
import { d as de } from '../../animation/locomotion.js'
import { b as Ds, l as Zs } from '../../combat/moves.js'
import { b as _e } from '../../config/evasion.ts'
import { expScalar, clamp } from '../../combat/unit.js'
import { clamp as clampRef, lerp as lerpRef, distanceBetween, yawTowards, angleDelta, smoothStep } from '../../animation/idle.ts'
import { difficultyRules, weaponRegistry, weaponLook } from '../../config/rules.js'
import { ln, co, ze, us } from './grapple.js'
import { fn, vo, go, LionPresentation, Co, Fo } from './driver.js'

var pl = {
    health: 2080,
    force: 0.57,
    cap: 48,
    lead: 0.54,
    recovery: 0.48,
    answer: 0.17,
    respite: 3.1,
    rules: {
      ..._e(difficultyRules.easy),
      jumpCancel: !0,
      startEnergy: 0.4,
      energyPerFill: 420,
      ultimateStun: 0.72,
      strainWhileStunned: !1,
      hurtImmunity: 1,
    },
  },
  fl = {
    health: 3300,
    force: 1,
    cap: 80,
    lead: 0.28,
    recovery: 0.22,
    cadence: {
      link: 0.32,
      reset: 0.72,
      miss: 1.12,
      rise: 0.8,
      bite: 0.68,
      commit: 0.33,
    },
    answer: 0.07,
    respite: 2.2,
    rules: _e(difficultyRules.hard),
  },
  ml = {
    health: 4150,
    force: 1.29,
    cap: 100,
    lead: 0.12,
    recovery: 0.14,
    cadence: {
      link: 0.2,
      reset: 0.55,
      miss: 0.94,
      rise: 0.65,
      bite: 0.59,
      commit: 0.28,
    },
    answer: 0,
    respite: 1.4,
    rules: _e(difficultyRules.nightmare),
  }
function To(/** @type {boolean} */ s, /** @type {boolean} */ t) {
  return t ? ml : s ? fl : pl
}
var yl = Object.freeze({
  ...de,
  bosses: Ds([...de.bosses.values(), fn]),
})
function vl(/** @type {boolean} */ s, /** @type {boolean} */ t, /** @type {boolean} */ n) {
  return s ? (n ? (t ? 4150 : 3800) : 2750) : 2300
}
/** @param {FightOptions} [options] @returns {LionContext} */
function createLionFight({
  hard = !1,
  nightmare = !1,
  solo = !1,
  bridge = !1,
  primary = 'nodachi',
  secondary = null,
  seed = Math.floor(Math.random() * 4294967296),
  random = null,
  emit = () => {},
  practice = 0,
  hunt = !1,
  showcase = !1,
  direct = !1,
  touch = !1,
  arena = ri,
} = {}) {
  hard ||= nightmare
  let g = lionAttacks.filter((lionAttack) => (hard || !lionAttack.hard) && meetsAttackNeeds(arena, lionAttack)),
    y = g.find((k) => k.id === practice),
    integrated = !y && !hunt,
    v = y ? null : co(),
    profile = solo && integrated ? To(hard, nightmare) : null,
    battle2 = /** @type {LionContext} */ (/** @type {LionStart} */ (/** @satisfies {LionStart} */ ({
      arena,
      hard,
      nightmare,
      integrated,
      showcase: integrated && showcase,
      predator: v,
      hunt: v,
      profile,
      maxHealth: profile?.health ?? vl(hard, nightmare, integrated),
      random,
      seed,
      emit,
      touch,
      practice: y?.id,
      phase: y ? 'fight' : 'entry',
      time: 0,
      path: bridge && !y ? 0 : 5,
      remaining: y ? [y] : hunt ? [] : g,
      spent: [],
      decisions: [],
      grab: null,
      grabs: 0,
      history: [],
      velocity: {
        x: 0,
        z: 0,
      },
      read: integrated ? createPlayerRead() : null,
      endAge: 0,
      cool: y ? 1.15 : 0,
      thinkAt: 0,
      reposition: 0,
    }))),
    z = (battle2.battle = new LionPresentation(battle2, primary, secondary, yl, {
      entrance: go,
      escape: Fo,
    })),
    enemy = /** @type {LionUnit} */ (z.combat.unit(fn.id))
  battle2.mind = enemy.mind
  let x = Zs(seed, fn.id)
  ;((battle2.random = random ?? (() => x(enemy.mind.rolls++))),
    Object.defineProperty(battle2, 'attack', {
      enumerable: !0,
      get: () => enemy.cast,
      set(cast) {
        enemy.cast = cast
      },
    }))
  let C = (battle2.player = /** @type {LionPlayer} */ (z.hero))
  ;((C.z = y ? 3.55 : bridge ? Ot : 17.5 + 2.3), y && (C.movementRadius = 12), (battle2.nearest = C.z))
  let B = (battle2.boss = z.boss)
  ;((B.gait = ai()), (B.speed = 0))
  let S = battle2.path === 0
  return (
    Object.assign(B, {
      x: S ? position.x : 0,
      y: S ? position.y : 0,
      z: S ? Ot + 3 : y ? 0 : 3.25,
      yaw: S ? Math.PI : 0,
      motion: 'idle',
      motionTime: 0,
    }),
    battle2.hunt &&
      direct &&
      !bridge &&
      ((battle2.phase = 'fight'),
      (C.movementRadius = 12),
      (B.z = hunt ? -12 + 1.33 : -4.25),
      (C.z = hunt ? B.z + 16 : -B.z),
      (battle2.nearest = C.z),
      ze(battle2)),
    battle2
  )
}
/** @param {LionContext} s */
function readLionStatus(s) {
  let t = !s.hunt || s.integrated
  return {
    health: s.boss.hp,
    stagger: s.battle.stagger,
    locks: t
      ? {
          left: s.remaining.length,
          total: s.practice ? 1 : s.hard ? 48 : 36,
        }
      : null,
    cast: s.attack?.name ?? '',
  }
}
function stepLionFight(/** @type {ContractsTypes.AttackContext} */ battle2, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ n) {
  let { battle: battle3, player, boss } = battle2,
    grab = battle2.grab,
    a = player.x,
    c = player.z,
    yaw = player.yaw,
    h = battle3.freeze > 0
  if (((battle2.time += n), battle3.result)) {
    let endAge = battle2.endAge
    ;((battle2.endAge += n),
      battle2.phase === 'victory' && endAge < battle2.collapseAt && battle2.endAge >= battle2.collapseAt && battle2.emit('collapse', boss))
  }
  battle3.freeze <= 0 &&
    ((boss.motionTime += n),
    vo(battle2, n),
    battle2.integrated && !grab && battle2.phase === 'fight' && updatePlayerRead(battle2, n),
    battle3.result && grab?.fatal && grab.age < grab.duration && ln(battle2, n, us))
  let d = boss.x,
    u = boss.z,
    yaw2 = boss.yaw,
    recovery = boss.recovery
  if (
    (battle3.step(
      n,
      grab
        ? {
            x: position2.x,
            z: position2.z,
          }
        : position2,
    ),
    recovery && boss.recovery === recovery && battle3.freeze <= 0 && (recovery.time += n),
    ci(battle2, d, u, yaw2, n),
    h || Co(battle2, a, c, yaw, n),
    battle2.grab || grab)
  ) {
    battle2.velocity.x = battle2.velocity.z = 0
    return
  }
  let g = 1 - expScalar(-n * 4)
  ;((battle2.velocity.x += (clamp((player.x - a) / n, -7, 7) - battle2.velocity.x) * g),
    (battle2.velocity.z += (clamp((player.z - c) / n, -7, 7) - battle2.velocity.z) * g))
}
/** @param {Lens} s @param {LionContext} t */
function No(s, t, /** @type {number} */ angle, /** @type {number} */ angle2, /** @type {boolean} */ i) {
  let { camera, chase } = s,
    { boss, player, attack: attack2, battle: battle2 } = t,
    sine = Math.sin(angle),
    cosine = Math.cos(angle),
    sine2 = Math.sin(angle2),
    cosine2 = Math.cos(angle2),
    g = Math.tan((camera.fov * Math.PI) / 360),
    y = g * camera.aspect
  function w(/** @type {number} */ x, /** @type {number} */ C, /** @type {number} */ B, /** @type {number} */ S, /** @type {number} */ k) {
    let P = x - chase.x,
      E = C - chase.z,
      F = P * sine + E * cosine,
      T = Math.abs(P * cosine - E * sine) + B,
      I = S - chase.y,
      W = k - chase.y
    return (
      F * cosine2 +
      Math.max(
        W * sine2 + T / (y * 0.88),
        W * sine2 + (W * cosine2 - F * sine2) / (g * 0.74),
        I * sine2 + (F * sine2 - I * cosine2) / (g * 0.64),
      )
    )
  }
  let sine3 = Math.sin(boss.yaw),
    cosine3 = Math.cos(boss.yaw),
    M = Math.max(
      w(boss.x + sine3 * 2.31, boss.z + cosine3 * 2.31, 1, boss.y, boss.y + 3.65),
      w(boss.x - sine3 * 2.2, boss.z - cosine3 * 2.2, 1.15, boss.y, boss.y + 2.48),
      i ? 0 : w(player.x, player.z, 0.88, player.y, player.y + 2.05),
    )
  if (i) return M
  let { party: party2 } = battle2
  if (party2) for (let party2Item of party2) party2Item !== player && party2Item.opacity > 0.01 && (M = Math.max(M, w(party2Item.x, party2Item.z, 0.76, party2Item.y, party2Item.y + 1.99)))
  let position2 = attack2?.focus ?? t.sun
  return (position2 && (M = Math.max(M, w(position2.x, position2.z, 0.92, 0, 2.1))), M)
}
/** @param {Lens} s @param {LionContext} t */
function qo(s, t, /** @type {number} */ n, /** @type {boolean} */ e) {
  let { camera, chase } = s,
    { boss, player } = t,
    distance = distanceBetween(boss, player),
    fraction = smoothStep((distance - 7) / 22),
    h = e ? boss.yaw - 1.43 : yawTowards(boss, player) - lerpRef(1.14, 0.159, fraction),
    d = s.yaw === null
  if (d) {
    let yaw = yawTowards(boss, s.from)
    s.yaw = h + (e && s.blend < 1 && Math.abs(angleDelta(yaw, h)) > Math.PI / 2 ? Math.PI : 0)
  }
  let u = angleDelta(s.yaw, h),
    f = Math.abs(u) > Math.PI / 2 ? u - Math.sign(u) * Math.PI : u,
    m = e ? 1.86 : lerpRef(0.38, 1.33, smoothStep((distance - 2) / 4)),
    g = clampRef(f * 4.8, -m, m)
  ;((s.pan = d ? 0 : lerpRef(s.pan, g, 1 - Math.exp(-n * 13))), (s.yaw += s.pan * n))
  let y = e ? Math.min(0.31, 1.14 / Math.max(1, distance)) : lerpRef(0.46, 0.87, fraction),
    w = Math.min(0.87, boss.speed * 0.082),
    v = d ? 1 : 1 - Math.exp(-n * 14)
  ;((chase.x = lerpRef(chase.x, lerpRef(boss.x, player.x, y) + Math.sin(boss.yaw) * w, v)),
    (chase.z = lerpRef(chase.z, lerpRef(boss.z, player.z, y) + Math.cos(boss.yaw) * w, v)),
    (chase.y = lerpRef(chase.y, 1.51 + boss.y * 0.54 + player.y * (e ? 0 : 0.21), v)))
  let b = e ? 0.096 : lerpRef(0.32, 0.14, fraction),
    M = Math.tan(((e ? 32 : 43) * Math.PI) / 360)
  ;((camera.fov = Math.min(92, (Math.atan(M * Math.max(1, 1.35 / camera.aspect)) * 360) / Math.PI)),
    Lo(s, t, n, d, b, e ? 10.45 : 8.17, e))
}
/** @param {Lens} s @param {LionContext} t */
function Lo(s, t, /** @type {number} */ n, /** @type {boolean} */ e, /** @type {number} */ angle, /** @type {number} */ o, r = !1) {
  let { camera, chase } = s,
    l = t.integrated && !r,
    h = Math.max(o, No(s, t, s.yaw, angle, r)),
    d = 1 - Math.exp(-n * (h > s.boom ? 19 : 5))
  s.boom = e ? h : Math.max(l ? h * 0.95 : 0, lerpRef(s.boom, h, d))
  let u = Math.cos(angle) * s.boom,
    target = camera.position.set(chase.x + Math.sin(s.yaw) * u, chase.y + Math.sin(angle) * s.boom, chase.z + Math.cos(s.yaw) * u),
    magnitude = Math.hypot(target.x, target.z),
    g = smoothStep(1 + (target.z - 12) / 11) * smoothStep((2.5 - Math.abs(target.x) / 5.3) / 1.5),
    y = (t.integrated ? s.arenaLimit : 13) + 12 * g,
    w = 0
  if (magnitude > y - 2) {
    let b = (y - Math.max(0, y + 2 - magnitude) ** 2 / 8) / magnitude
    ;((target.x *= b), (target.z *= b))
    let distance = distanceBetween(target, chase),
      z = Math.acos(clampRef(distance / s.boom)),
      A = No(s, t, yawTowards(chase, target), z, r),
      x = clampRef(A, s.boom, l ? s.boom * 1.21 : 1 / 0),
      root = Math.sqrt(Math.max(0, x ** 2 - distance ** 2))
    w = Math.max(0, chase.y + root - target.y)
  }
  ;((s.lift = e ? w : lerpRef(s.lift, w, 1 - Math.exp(-n * 9))), (target.y += s.lift))
  let origin = s.eye.copy(chase)
  ;(l && s.lift > 0.001 && gl(s, t, origin),
    (s.look.yaw = -yawTowards(origin, target)),
    (s.moveYaw = Math.PI - s.look.yaw),
    camera.lookAt(origin))
}
/** @param {Lens} s @param {LionContext} context */
function gl(s, { player, boss }, /** @type {BoundariesTypes.Position} */ position2) {
  let { camera } = s,
    position3 = camera.position,
    fraction = smoothStep((s.lift / s.boom) * 3),
    magnitude = Math.hypot(player.x - position3.x, player.y + 1 - position3.y, player.z - position3.z),
    magnitude2 = Math.hypot(boss.x - position3.x, boss.y + 1.5 - position3.y, boss.z - position3.z),
    l = magnitude2 / (magnitude + magnitude2)
  ;((position2.x = lerpRef(position2.x, lerpRef(boss.x, player.x, l), fraction)),
    (position2.y = lerpRef(position2.y, lerpRef(boss.y + 1.5, player.y + 1, l), fraction)),
    (position2.z = lerpRef(position2.z, lerpRef(boss.z, player.z, l), fraction)))
  let magnitude3 = Math.hypot(boss.x - player.x, boss.y - player.y + 0.5, boss.z - player.z),
    d = Math.acos(clampRef((magnitude * magnitude + magnitude2 * magnitude2 - magnitude3 * magnitude3) / (2 * magnitude * magnitude2), -1, 1))
  camera.fov = Math.min(107, lerpRef(camera.fov, Math.max(camera.fov + 11, (d * 180) / Math.PI + 19), fraction))
}
var set = new Set(['flood', 'scatter', 'cage', 'ring', 'rays', 'wall', 'pincer', 'burst', 'spiral'])
/** @param {Attack|null} s */
function Ae(s) {
  return !s || s.hunting || s.ascent || s.shape === 'rush'
    ? 0
    : set.has(s.shape)
      ? 1
      : s.family === 'paws'
        ? 0.24
        : 0.58
}
/** @param {Lens} s @param {LionContext} t */
function vs(s, t, /** @type {number} */ n, /** @type {boolean} */ e) {
  let { battle: battle2, time, showcase } = t
  ;(e && ((s.cross = 0), (s.ramp = -1)), (s.cross *= Math.exp(-n * 3.65)))
  for (let event of battle2.events)
    (event.kind === 'link' && event.cross && (s.cross = 1),
      (event.kind === 'parry' || event.kind === 'dive' || event.kind === 'death' || (event.kind === 'mark' && event.airborne)) &&
        (s.ramp = time))
  let a = time - s.ramp,
    c = battle2.result ? 0.31 : battle2.charging ? 0.24 : 0.13,
    l = smoothStep(a / 0.054) * (1 - smoothStep((a - c) / 0.17)),
    h = t.boss.motion === 'run' || t.attack?.running || t.boss.gait.forward > 3.15
  return (
    (s.playbackRate = showcase && !s.reduced && (!h || battle2.charging || battle2.result) ? 1 - 0.53 * l : 1),
    (s.trinity = lerpRef(s.trinity, +battle2.charging, 1 - Math.exp(-n * (battle2.charging ? 15 : 5)))),
    (s.pull = lerpRef(s.pull, +(t.player.dashing && !battle2.charging), 1 - Math.exp(-n * 12))),
    s.impact(battle2.events, n)
  )
}
/** @param {LionContext} context */
function xl({ boss, player }, /** @type {number} */ n) {
  let e = Math.sign(/** @type {number} */ (boss.impact?.side)) || 1,
    sine = Math.sin(boss.yaw),
    cosine = Math.cos(boss.yaw),
    r = player.x - boss.x,
    a = player.z - boss.z,
    c = r * cosine - a * sine,
    l = r * sine + a * cosine,
    h = -1 / 0,
    yaw = boss.yaw
  for (let index = -8; index <= 8; index++) {
    let angle = index * 0.15,
      cosine2 = Math.cos(angle),
      sine2 = Math.sin(angle),
      y = c * cosine2 - l * sine2,
      w = y + 0.71 * e * cosine2 + 1.82 * sine2,
      v = clampRef(Math.abs(y) / 2.6) + 1.6 * clampRef(Math.abs(w) / 1.95),
      b = Math.abs(angleDelta(n, boss.yaw + angle)),
      M = v + 0.64 * cosine2 + 0.37 * Math.abs(sine2) - 0.32 * b
    M > h && ((h = M), (yaw = boss.yaw + angle))
  }
  return yaw
}
/** @param {Lens} s @param {LionContext} t */
function bl(s, t, /** @type {number} */ n, /** @type {boolean} */ e, /** @type {number} */ i, /** @type {number} */ o) {
  let { battle: battle2, endAge } = t
  ;(e && ((s.sweep = null), (s.shoulder = -1), (s.pan = 0), (s.yaw = i - lerpRef(1.22, 0.31, o))),
    (e || !battle2.result) && (s.finale = null))
  let sine = Math.sin(s.yaw - i)
  Math.abs(sine) > 0.24 && (s.shoulder = Math.sign(sine))
  let l = lerpRef(1.22 + 0.27 * s.cross, battle2.kit.ranged ? 0.31 : 0.45, o),
    h = i + s.shoulder * l
  if (battle2.charging) {
    let fraction = smoothStep(/** @type {Ultimate} */ (battle2.trinity).t / 1.77)
    ;(s.sweep ||
      (s.sweep = {
        yaw: s.yaw,
        side: s.shoulder,
      }),
      (h = s.sweep.yaw - s.sweep.side * fraction * (s.reduced ? 0 : 1.14)))
  } else
    ((s.sweep = null),
      t.phase === 'victory' && !s.reduced
        ? ((s.finale ??= xl(t, s.yaw)), (h = s.finale))
        : battle2.result && !s.reduced && (h += s.shoulder * 0.58 * smoothStep(endAge / 3.2)))
  let d = s.reduced ? 0.59 : battle2.charging ? 1.17 : lerpRef(1.03, 1.63, o),
    u = clampRef(angleDelta(s.yaw, h) * 4.65, -d, d)
  ;((s.pan = lerpRef(s.pan, u, 1 - Math.exp(-n * 9))), (s.yaw += s.pan * n))
}
/** @param {Lens} s @param {LionContext} t */
function Wo(s, t, /** @type {number} */ n) {
  let { boss, player, attack: attack2, battle: battle2 } = t,
    { camera, chase } = s,
    l = s.yaw === null,
    distance = distanceBetween(boss, player),
    fraction = smoothStep((distance - 4.3) / 15.7),
    yaw = yawTowards(boss, player),
    f = vs(s, t, n, l)
  bl(s, t, n, l, yaw, fraction)
  let fraction2 = smoothStep((-Math.cos(s.yaw - yaw) - 0.19) / 0.76),
    g = (0.48 + 0.41 * fraction * (1 - 2 * fraction2)) * (1 - s.trinity),
    y = clampRef(boss.gait.forward * 0.056, -0.15, 0.74) * (1 - s.trinity),
    w = battle2.result ? smoothStep(t.endAge / 1.39) : 0,
    v = l ? 1 : 1 - Math.exp(-n * 15)
  ;((chase.x = lerpRef(chase.x, lerpRef(boss.x, player.x, g) + Math.sin(boss.yaw) * y, v)),
    (chase.z = lerpRef(chase.z, lerpRef(boss.z, player.z, g) + Math.cos(boss.yaw) * y, v)))
  let b = 1.49 + boss.y * (0.55 - 0.45 * fraction) + player.y * (0.29 + 0.36 * fraction) - w * 0.46
  chase.y = lerpRef(chase.y, lerpRef(b, 2.33, s.trinity), v)
  let M = Ae(attack2),
    fraction3 = smoothStep((3.52 - distance) / 2.03),
    fraction4 = smoothStep((0.76 - Math.abs(Math.sin(s.yaw - yaw))) / 0.61),
    x = Math.max(M * 0.41, fraction3 * (0.31 + 0.16 * fraction4)),
    C = Math.min(1.08, lerpRef(0.265 - 0.11 * s.cross, 0.084 - 0.018 * boss.y, fraction) + x + fraction2 * 0.43),
    B = lerpRef(lerpRef(C, 0.354, s.trinity), t.phase === 'victory' ? 0.194 : 0.105, w)
  s.elevation = l
    ? B
    : s.elevation + clampRef((B - s.elevation) * (1 - Math.exp(-n * 6)), -1.21 * n, 1.42 * n)
  let S = s.reduced ? 46 : 44 + 5 * s.pull + 4 * s.trinity + 3 * M - 3.6 * s.cross,
    k = Math.tan((S * Math.PI) / 360) * Math.max(1, 1.35 / camera.aspect),
    P = Math.min(95, (Math.atan(k) * 360) / Math.PI)
  camera.fov = s.lens = l ? P : lerpRef(s.lens, P, 1 - Math.exp(-n * 10))
  let E = lerpRef(7.11 + 3.69 * M - s.cross * 0.84, 11.41, s.trinity)
  ;(Lo(s, t, n, l, s.elevation, E),
    s.reduced || (camera.rotateZ(-s.pan * 0.012 + 0.014 * f * Math.sin(t.time * 91)), (camera.fov -= f * 1.96)))
}
var Ml = 180 / Math.PI,
  yn = 0.14,
  ke = 1.54,
  Vo = 1.8
/** @param {Lens} s @param {LionContext} t @param {Ultimate} shot */
function zl(s, t, shot, /** @type {number} */ e, /** @type {number} */ i) {
  let { camera, yaw } = s,
    { t: a, center } = shot,
    { boss } = t,
    { party: party2 } = /** @type {{party:Team}} */ (t.battle),
    d = s.wraith?.shot !== shot,
    u = d
      ? (s.wraith = {
          shot,
          pan: 0,
        })
      : /** @type {NonNullable<Lens["wraith"]>} */ (s.wraith),
    position2 = camera.position,
    sine = Math.sin(yaw),
    cosine = Math.cos(yaw),
    y = 1 / 0,
    w = -1 / 0,
    v = 1 / 0,
    b = -1 / 0
  function M(/** @type {number} */ I, /** @type {number} */ W, /** @type {number} */ q, /** @type {number} */ N, /** @type {number} */ G) {
    let Y = I - center.x,
      L = W - center.z,
      ut = Y * cosine - L * sine,
      vt = Math.max(0.1, s.boom - Y * sine - L * cosine)
    ;((y = Math.min(y, Math.atan2(ut - q, vt))),
      (w = Math.max(w, Math.atan2(ut + q, vt))),
      (v = Math.min(v, Math.atan2(position2.y - G, vt))),
      (b = Math.max(b, Math.atan2(position2.y - N, vt))))
  }
  for (let party2Item of party2) M(party2Item.x, party2Item.z, 0.74, party2Item.y, party2Item.y + weaponLook(party2Item.weapon).crest)
  let sine2 = Math.sin(boss.yaw),
    cosine2 = Math.cos(boss.yaw)
  ;(M(boss.x + 2.5 * sine2, boss.z + 2.5 * cosine2, 1.1, boss.y, boss.y + 3.55),
    M(boss.x - 2.4 * sine2, boss.z - 2.4 * cosine2, 1.1, boss.y, boss.y + 2.45))
  let fraction = smoothStep((a - Vo) / 0.13),
    C = angleDelta(yawTowards(t.player, position2), yaw) * 0.32,
    B = lerpRef((w + y) * 0.39, C, fraction)
  u.pan = lerpRef(u.pan, B, d ? 1 : 1 - Math.exp(-e * 7))
  let S = lerpRef(v, b, 0.5)
  s.elevation = d ? S : lerpRef(s.elevation, S, 1 - Math.exp(-e * 18))
  let k = Math.max(w - u.pan, u.pan - y),
    P = Math.max(s.elevation - v, b - s.elevation),
    E = Math.max(0.56 / camera.aspect, Math.tan(k) / (camera.aspect * 0.88), Math.tan(P) / 0.8),
    F = Math.max(42 + 6 * smoothStep((a - ke) / 0.29), 2 * Ml * Math.atan(E))
  ;((s.lens = d ? F : Math.max(F * 0.95, lerpRef(s.lens, F, 1 - Math.exp(-e * (F > s.lens ? 20 : 6))))),
    (camera.fov = s.lens))
  let T = yaw - u.pan
  ;((s.look.yaw = -T), (s.moveYaw = Math.PI + T), camera.rotation.set(-s.elevation, T, i, 'YXZ'))
}
/** @param {Lens} s @param {LionContext} t */
function jo(s, t, /** @type {number} */ n, /** @type {number} */ e) {
  let trinity = t.battle.trinity,
    { party: party2 } = /** @type {{party:Team}} */ (t.battle)
  if (!t.showcase || !trinity?.fusion || party2.length !== 3 || !weaponRegistry.get(party2[0].weapon)?.ranged)
    return ((s.wraith = null), !1)
  let { t: r, center } = trinity,
    c = smoothStep(r / 0.08) * (1 - smoothStep((r - 0.2) / 0.15)),
    l = smoothStep((r - 0.46) / 0.13) * (1 - smoothStep((r - 0.68) / 0.14)),
    h = smoothStep((r - 1.22) / 0.16) * (1 - smoothStep((r - ke) / 0.12))
  if (((s.playbackRate = Math.min(s.playbackRate, 1 - Math.max(0.59 * c, 0.64 * l, 0.68 * h))), r < yn))
    return !1
  let fraction = smoothStep((r - yn) / (ke - yn)),
    fraction2 = smoothStep((r - ke) / (Vo - ke)),
    yaw =
      Math.PI / 2 - trinity.angle + 1.13 + 0.77 * smoothStep((r - yn) / 0.4) - 0.66 * smoothStep((r - 0.68) / 0.84),
    sine = Math.sin(yaw),
    cosine = Math.cos(yaw),
    sine2 = Math.sin(Math.PI * fraction),
    w = 9.75 + 0.69 * sine2 - 1.23 * fraction2,
    v = center.x * cosine - center.z * sine,
    b = Math.sqrt(s.arenaLimit ** 2 - v ** 2) - center.x * sine - center.z * cosine,
    M = Math.max(0, w - b) + Math.max(0, 1 - Math.abs(b - w)) ** 2 / 4
  ;((s.yaw = yaw), (s.pan = 0), (s.shoulder = 1), (s.boom = w - M))
  let z = 3.62 + 1.28 * sine2 - 1.43 * fraction2 + 0.75 * M
  ;(s.chase.set(center.x, z, center.z), s.camera.position.set(center.x + sine * s.boom, z, center.z + cosine * s.boom))
  let A = -0.035 * sine2 + 0.009 * e * Math.sin(t.time * 91)
  return (zl(s, t, trinity, n, A), !0)
}
var vn = 180 / Math.PI
/** @param {Lens} s @param {LionContext & {intro:number}} context */
function Oo(s, { intro, boss }) {
  let { camera } = s,
    fraction = smoothStep((intro - 0.48) / 0.45),
    fraction2 = smoothStep(intro / 1.62),
    angle = boss.yaw + 0.43 - 0.26 * fraction2,
    a = 6.55 - 1.1 * fraction2
  ;(camera.position.set(boss.x + a * Math.sin(angle), 1.34 + 0.54 * fraction, boss.z + a * Math.cos(angle)),
    camera.lookAt(
      boss.x + 1.91 * Math.sin(boss.yaw),
      1.7 - 0.22 * smoothStep(intro / 0.35) + 1.15 * fraction,
      boss.z + 1.91 * Math.cos(boss.yaw),
    ),
    (camera.fov = 2 * vn * Math.atan(0.361 * Math.max(1, 1.24 / camera.aspect))))
}
/** @param {Lens} s */
function Al(s, /** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {boolean} */ i) {
  let o = lerpRef(0.82, 0.35, smoothStep((n - 2.2) / 6)) + 0.2 * s.cross
  i && ((s.yaw = t + o), (s.pan = 0), (s.shoulder = 1))
  let r = angleDelta(t, s.yaw)
  Math.abs(r) > 0.36 && (s.shoulder = Math.sign(r))
  let a = angleDelta(s.yaw, t + s.shoulder * o),
    c = lerpRef(1.68, 2.85, smoothStep((n - 1) / 5)),
    l = clampRef(4.9 * a, -c, c)
  ;((s.pan = lerpRef(s.pan, l, 1 - Math.exp(-e * 10))), (s.yaw += s.pan * e))
}
/** @param {Lens} s @param {LionContext} t */
function Ho(s, t, /** @type {number} */ n) {
  let { camera, chase } = s,
    { boss, player, attack: attack2 } = t,
    c = s.yaw === null,
    l = vs(s, t, n, c)
  if (jo(s, t, n, l)) return
  let distance = distanceBetween(boss, player),
    yaw = yawTowards(boss, player)
  Al(s, yaw, distance, n, c)
  let sine = Math.sin(s.yaw),
    cosine = Math.cos(s.yaw),
    fraction = smoothStep((0.4 - Math.cos(s.yaw - yaw)) / 0.93),
    fraction2 = smoothStep((4.1 - distance) / 2.9),
    fraction3 = smoothStep((player.y + boss.y) / 2.8),
    w = Math.max(Ae(attack2), fraction, fraction2 * 0.6),
    trinity = s.trinity,
    b = c ? 1 : 1 - Math.exp(-n * 17),
    M = c ? 1 : 1 - Math.exp(-n * 7),
    z = lerpRef(0.63 * fraction, 0.84, trinity)
  ;((chase.x = lerpRef(chase.x, lerpRef(player.x, boss.x, z), b)),
    (chase.z = lerpRef(chase.z, lerpRef(player.z, boss.z, z), b)),
    (chase.y = lerpRef(chase.y, 2.24 + 0.72 * player.y + 0.31 * boss.y + 1.86 * w + 0.54 * fraction3 + 1.47 * trinity, M)))
  let A = 4.48 + 1.24 * w + 0.49 * s.pull + 0.57 * fraction3 + fraction * distance * 0.57 + 4.91 * trinity
  s.boom = lerpRef(s.boom, A, M)
  let target = camera.position.set(chase.x + sine * s.boom, chase.y, chase.z + cosine * s.boom),
    magnitude = Math.hypot(target.x, target.z)
  if (magnitude > s.arenaLimit - 1) {
    let L = s.arenaLimit - Math.max(0, s.arenaLimit + 1 - magnitude) ** 2 / 4
    ;((target.x *= L / magnitude), (target.z *= L / magnitude), (target.y += (magnitude - L) * 0.69))
  }
  let yaw2 = yawTowards(player, target),
    S = angleDelta(yaw2, yawTowards(boss, target)),
    k = yaw2 + S * lerpRef(0.46, 0.68, trinity),
    P = Math.max(0.1, distanceBetween(target, player) * Math.cos(angleDelta(k, yaw2))),
    E = Math.max(0.1, distanceBetween(target, boss) * Math.cos(angleDelta(k, yaw2 + S))),
    F = Math.max(Math.atan2(target.y - player.y, P), Math.atan2(target.y - boss.y - 0.31, E)),
    T = Math.min(Math.atan2(target.y - player.y - 2.04, P), Math.atan2(target.y - boss.y - 3.11, E)),
    angle = (51 + 3.7 * s.pull + 2 * w - 3 * s.cross - 1.6 * l) / (2 * vn),
    W = Math.abs(S) * 0.59 + Math.atan2(0.99, Math.min(P, E)),
    q = Math.atan(Math.max(Math.tan(angle) * 1.35, Math.tan(Math.min(1.35, W))) / camera.aspect),
    N = Math.min(99, 2 * vn * Math.max(angle, q, (F - T) * 0.685))
  ;((s.lens = c ? N : lerpRef(s.lens, N, 1 - Math.exp(-n * (N > s.lens ? 17 : 6)))), (camera.fov = s.lens))
  let G = Math.tan(camera.fov / (2 * vn)),
    Y = lerpRef(F - Math.atan(0.61 * G), T + Math.atan(0.78 * G), 0.34)
  ;((s.elevation = c ? Y : lerpRef(s.elevation, Y, b)),
    (s.look.yaw = -k),
    (s.moveYaw = Math.PI + k),
    camera.rotation.set(-s.elevation, k, -s.pan * 0.008 + 0.011 * l * Math.sin(t.time * 91), 'YXZ'))
}
/** @param {Grab} t */
function kl(/** @type {IdleTypes.PlanarPoint} */ target, t) {
  let yaw = yawTowards(t.point, target),
    e
  for (let i of [-1, 1]) {
    let angle = t.initialYaw + i * 0.79,
      position2 = pt(t.point, angle, 4.8),
      a = Math.max(0, Math.hypot(position2.x, position2.z) - 12)
    for (let c of [-1, 1]) {
      let yaw2 = t.yaw + c * 1.54,
        position3 = pt(t.landing, yaw2, 6.2),
        d = Math.max(0, Math.hypot(position3.x, position3.z) - 12),
        cost = 1.45 * Math.abs(angleDelta(yaw, angle)) + Math.abs(angleDelta(angle + t.spin, yaw2)) + 0.82 * a + 0.77 * d
      ;(!e || cost < e.cost) &&
        (e = {
          angle,
          yaw: yaw2,
          cost,
          entry: 0.38 + 0.29 * smoothStep(Math.abs(angleDelta(yaw, angle)) / 2.05),
        })
    }
  }
  return /** @type {CaptureRoute} */ (e)
}
/** @param {Lens} s */
function Bl(s, /** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ to2, /** @type {number} */ o) {
  let { camera, eye, capture } = /** @type {Lens & {capture:Capture}} */ (s),
    { focus } = capture,
    position2 = camera.position,
    d = focus.distanceTo(position2)
  camera.getWorldDirection(eye)
  let angle = Math.atan2(-eye.x, -eye.z),
    f = angleDelta(angle, t),
    arc = capture.arc == null || to2 === 1 ? f : capture.arc + angleDelta(capture.arc, f)
  capture.arc = arc
  let angle2 = angle + arc * to2,
    angle3 = lerpRef(Math.asin(clampRef(-eye.y, -1, 1)), n, to2)
  eye.multiplyScalar(d).add(position2).lerp(focus, to2)
  let w = lerpRef(d, e, to2),
    v = w * Math.cos(angle3),
    b = eye.x + v * Math.sin(angle2),
    M = eye.z + v * Math.cos(angle2),
    magnitude = Math.hypot(b, M),
    A = lerpRef(Math.max(s.arenaLimit, Math.hypot(position2.x, position2.z)), 12 + 0.94, to2),
    x = Math.max(0, magnitude - A),
    angle4 = Math.atan2(x * 2.25, w)
  capture.rise = lerpRef(capture.rise ?? 0, angle4, 1 - Math.exp(-o * 13))
  let B = Math.min(1.33, angle3 + capture.rise * to2),
    S = Math.max(0.4, Math.min(w * Math.cos(B), v - x))
  ;(position2.set(eye.x + S * Math.sin(angle2), eye.y + w * Math.sin(B), eye.z + S * Math.cos(angle2)), camera.lookAt(eye))
}
/** @param {Lens} s @param {LionContext} t */
function Go(s, t, /** @type {number} */ n) {
  let { camera, eye } = s,
    { grab, boss } = t
  if (!grab || s.high || s.reduced || s.shot === 'hunt-profile') {
    s.capture = null
    return
  }
  let { age, point, land, release, duration } = grab
  s.capture?.grab !== grab &&
    (s.capture = {
      ...kl(camera.position, grab),
      grab,
      focus: eye.clone().copy(point),
    })
  let fraction = smoothStep(age / s.capture.entry),
    fraction2 = smoothStep((age - duration + 0.9) / 0.9),
    m = fraction * (1 - fraction2),
    g = age - release,
    y = age - land,
    fraction3 = smoothStep((g + 0.38) / 0.88),
    fraction4 = smoothStep((g + 0.12) / 0.46),
    b = smoothStep((y + 0.43) / 0.5),
    M = grab.phase === 'ground' ? Math.exp(-y * 10) : 0,
    z = smoothStep(age / 0.76) * (1 - fraction3),
    { focus, angle, yaw } = s.capture,
    S = angle + (g < 0 ? angleDelta(grab.initialYaw, boss.yaw) : grab.spin) + angleDelta(angle + grab.spin, yaw) * fraction3,
    k = 1 - Math.exp(-n * lerpRef(8, 21, fraction4)),
    P = lerpRef(0.68, 0.89, fraction4),
    E = 0.076 * grab.velocity * fraction4 * (1 - b)
  ;((focus.x = lerpRef(focus.x, lerpRef(boss.x, point.x, P) + Math.sin(grab.yaw) * E, k)),
    (focus.z = lerpRef(focus.z, lerpRef(boss.z, point.z, P) + Math.cos(grab.yaw) * E, k)))
  let F = lerpRef(1.43 + 0.37 * (point.y - 1.25), 0.78 + 0.48 * point.y + 0.39 * grab.getUp, fraction4)
  focus.y = lerpRef(focus.y, F, k)
  let T = 44 - 2.5 * z + 5 * fraction4 - 3 * b + 4.1 * M,
    I = (6.05 - 1.03 * z + 1.45 * fraction4 - 1.38 * b) * Math.max(1, (0.67 - 0.1 * b) / camera.aspect),
    W = 0.19 - 0.085 * z + 0.029 * fraction4 - 0.127 * b
  ;(Bl(s, S, W, I, m, n),
    (camera.position.y += 0.092 * m * M * Math.sin(y * 49)),
    camera.rotateZ(m * (0.023 * grab.shake * (1 - fraction4) - 0.043 * grab.side * fraction4 * (1 - b) + 0.031 * M * Math.sin(y * 44))))
  let q = Math.tan((T * Math.PI) / 360) * Math.max(1, 1.14 / camera.aspect)
  if (((camera.fov = lerpRef(camera.fov, (Math.atan(q) * 360) / Math.PI, m)), camera.view?.enabled)) {
    let { offsetX, offsetY } = camera.view
    camera.setViewOffset(camera.aspect, 1, offsetX * (1 - m), offsetY * (1 - m), camera.aspect, 1)
  }
  if (t.showcase) {
    let N = 1 - smoothStep(age / 0.26),
      G = 1 - smoothStep(Math.abs(g) / 0.23),
      Y = 1 - smoothStep(Math.abs(y) / 0.21)
    s.playbackRate = 1 - 0.58 * Math.max(0.86 * N, G, Y)
  }
}
/** @param {Lens} s */
function Do(s) {
  let /** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ i, /** @type {number} */ o
  function r() {
    ;((t = n = e = i = 0), (o = 1))
  }
  function a(/** @type {number} */ l, /** @type {number} */ h, /** @type {number} */ d, /** @type {number} */ u) {
    l <= e * (1 - i / o) ** 2 || ((t = h), (n = d), (e = l), (i = 0), (o = u))
  }
  /** @param {LionContext} l @param {number} h @param {readonly RecoilEvent[]} d @param {LionEffects} u */
  function c(l, h, d, u) {
    if (s.reduced || s.high || l.grab) return r()
    ;((i += h), i >= o && (e = 0))
    let { camera } = s,
      elements = camera.matrixWorld.elements,
      { player, boss } = l,
      w = player.x - boss.x,
      v = player.z - boss.z,
      b = (w * elements[0] + v * elements[2]) / Math.max(1, Math.hypot(w, v))
    for (let k of d)
      if (k.kind === 'parry') a(0.7, -0.42 * b, -0.83, 0.12)
      else if (k.kind === 'hurt') {
        let P = u.slash(),
          E = l.attack?.kind === 'swipe' || l.attack?.key === 'gold-claw',
          F = E && P ? clampRef(P.velocity.x * elements[0] + P.velocity.z * elements[2], -1, 1) : b
        a(0.71, F * 0.84, E ? 0.43 : 0.82, 0.145)
      } else if (/** @type {number} */ (k.impact?.kick) > 0 && k.joint) {
        let { kick, side = 1, overhead, travel } = /** @type {NonNullable<RecoilEvent["impact"]>} */ (k.impact),
          angle = /** @type {NonNullable<RecoilEvent["actor"]>} */ (k.actor).displayYaw ?? /** @type {NonNullable<RecoilEvent["actor"]>} */ (k.actor).yaw ?? 0,
          W = Math.cos(angle) * elements[0] - Math.sin(angle) * elements[2],
          q = overhead ? 0 : W * (travel?.x ?? 0.63 * side),
          N = overhead ? 1 : travel ? -travel.y : 0.61,
          G = clampRef(kick)
        a(0.92 * G, q, N, 0.083 + 0.102 * G)
      } else k.kind === 'dash' && a(0.11, 0, -0.69, 0.095)
    if ((u.ground > 0.015 && a(clampRef(u.ground / 0.094), 0.29 * b, 0.97, 0.19), !e)) return
    let M = i / o,
      z = Math.cos(2.45 * Math.PI * M) * (1 - M) ** 2,
      A = 0.013 * e * z * (1 - 0.68 * s.lift),
      { view, aspect } = camera,
      B = view?.enabled ? view.offsetX : 0,
      S = view?.enabled ? view.offsetY : 0
    camera.setViewOffset(aspect, 1, B + t * A, S + n * A, aspect, 1)
  }
  return (
    r(),
    {
      project: c,
      reset: r,
    }
  )
}

export { createLionFight, readLionStatus, stepLionFight, qo, Ae, Wo, Oo, Ho, Go, Do }
