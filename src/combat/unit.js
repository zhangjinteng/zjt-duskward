// 场地移动按水平面坐标和朝向计算。来袭攻击先分类，再结合无敌与格挡窗口结算。
import { reduceMobilityCooldown } from './mobility.ts'
var PI = 3.141592653589793,
  TAU = 6.283185307179586,
  HALF_PI = 1.5707963267948966,
  HALF_PI_TAIL = 6123233995736766e-32,
  QUARTER_PI = 0.7853981633974483,
  EIGHTH_PI = 0.39269908169872414,
  TAN_EIGHTH_PI = 0.41421356237309503,
  TAN_SIXTEENTH_PI = 0.198912367379658,
  LN2 = 0.6931471805599453,
  LN2_HI = 0.6931471803691238,
  LN2_LO = 19082149292705877e-26,
  SQRT_2 = 1.4142135623730951,
  INV_SQRT_2 = 0.7071067811865476,
  sinCoefficients = [1 / 6227020800, -1 / 39916800, 1 / 362880, -1 / 5040, 1 / 120, -1 / 6],
  cosCoefficients = [-1 / 87178291200, 1 / 479001600, -1 / 3628800, 1 / 40320, -1 / 720, 1 / 24, -1 / 2],
  atanCoefficients = [1 / 17, -1 / 15, 1 / 13, -1 / 11, 1 / 9, -1 / 7, 1 / 5, -1 / 3],
  expCoefficients = [
    1 / 6227020800,
    1 / 479001600,
    1 / 39916800,
    1 / 3628800,
    1 / 362880,
    1 / 40320,
    1 / 5040,
    1 / 720,
    1 / 120,
    1 / 24,
    1 / 6,
    1 / 2,
  ],
  logCoefficients = [1 / 21, 1 / 19, 1 / 17, 1 / 15, 1 / 13, 1 / 11, 1 / 9, 1 / 7, 1 / 5, 1 / 3]
function evaluatePolynomial(coefficients, input) {
  let sum = 0
  for (let coefficient of coefficients) sum = (sum + coefficient) * input
  return sum
}
var sinSeries = (angle) => angle + angle * evaluatePolynomial(sinCoefficients, angle * angle),
  cosSeries = (angle) => 1 + evaluatePolynomial(cosCoefficients, angle * angle),
  atanSeries = (slope) => slope + slope * evaluatePolynomial(atanCoefficients, slope * slope)
// 先将输入约化到半圆周的象限，再计算多项式。低位补偿和运算顺序都影响回放结果。
function quadrantSin(angle, quarterTurns) {
  let turns = Math.round(angle / HALF_PI),
    residual = angle - turns * HALF_PI - turns * HALF_PI_TAIL,
    quadrant = (turns + quarterTurns) & 3
  return quadrant === 0 ? sinSeries(residual) : quadrant === 1 ? cosSeries(residual) : quadrant === 2 ? -sinSeries(residual) : -cosSeries(residual)
}
function atanPositive(slope) {
  let offset = 0,
    reduced = slope
  return (
    reduced > TAN_EIGHTH_PI && ((offset = QUARTER_PI), (reduced = (reduced - 1) / (reduced + 1))),
    reduced > TAN_SIXTEENTH_PI ? ((offset += EIGHTH_PI), (reduced = (reduced - TAN_EIGHTH_PI) / (1 + reduced * TAN_EIGHTH_PI))) : reduced < -TAN_SIXTEENTH_PI && ((offset -= EIGHTH_PI), (reduced = (reduced + TAN_EIGHTH_PI) / (1 - reduced * TAN_EIGHTH_PI))),
    offset + atanSeries(reduced)
  )
}
var sinAngle = (radians) => quadrantSin(radians, 0),
  cosAngle = (radians) => quadrantSin(radians, 1)
function atan2Angle(vertical, horizontal) {
  let absX = Math.abs(horizontal),
    absY = Math.abs(vertical)
  if (absX === 0 && absY === 0) return 0
  let acute = absX >= absY ? atanPositive(absY / absX) : HALF_PI - atanPositive(absX / absY),
    unsigned = horizontal < 0 ? PI - acute : acute
  return vertical < 0 ? -unsigned : unsigned
}
var asinAngle = (value) => atan2Angle(value, Math.sqrt((1 - value) * (1 + value))),
  acosAngle = (value) => atan2Angle(Math.sqrt((1 - value) * (1 + value)), value)
function scalePowerOfTwo(value, exponent) {
  let scaled = value
  for (let count = exponent; count > 0; count--) scaled *= 2
  for (let index = exponent; index < 0; index++) scaled *= 0.5
  return scaled
}
function expScalar(value) {
  if (value !== value) return value
  if (value > 710) return 1 / 0
  if (value < -746) return 0
  let exponent = Math.round(value / LN2),
    residual = value - exponent * LN2_HI - exponent * LN2_LO
  return scalePowerOfTwo(1 + residual + residual * evaluatePolynomial(expCoefficients, residual), exponent)
}
function naturalLog(value) {
  if (!(value > 0)) return value === 0 ? -1 / 0 : NaN
  if (value === 1 / 0) return value
  let mantissa = value,
    exponent = 0
  for (; mantissa >= SQRT_2;) ((mantissa *= 0.5), exponent++)
  for (; mantissa < INV_SQRT_2;) ((mantissa *= 2), exponent--)
  let reduced = (mantissa - 1) / (mantissa + 1)
  return exponent * LN2_HI + (exponent * LN2_LO + 2 * (reduced + reduced * evaluatePolynomial(logCoefficients, reduced * reduced)))
}
function integerPower(base, exponent) {
  let result = 1,
    factor = base
  for (let remaining = exponent; remaining > 0; remaining = Math.floor(remaining / 2)) (remaining % 2 && (result *= factor), (factor *= factor))
  return result
}
function powScalar(base, exponent) {
  return exponent === Math.round(exponent) && Math.abs(exponent) <= 1024
    ? exponent < 0
      ? 1 / integerPower(base, -exponent)
      : integerPower(base, exponent)
    : base === 0
      ? exponent > 0
        ? 0
        : 1 / 0
      : expScalar(exponent * naturalLog(base))
}
var square = (value) => value * value,
  clamp = (value, minimum = 0, maximum = 1) => Math.min(maximum, Math.max(minimum, value)),
  lerp = (start, end, ratio) => start + (end - start) * ratio,
  lengthXZ = (deltaX, deltaZ) => Math.sqrt(deltaX * deltaX + deltaZ * deltaZ)
function shortestAngleDelta(from, to) {
  let delta = to - from,
    wrapped = delta - TAU * Math.round(delta / TAU)
  return wrapped === -PI && delta > 0 ? PI : wrapped
}
function smoothStep01(progress) {
  let fraction = clamp(progress)
  return fraction * fraction * (3 - 2 * fraction)
}
function easeOutCubic(progress) {
  let inverse = 1 - clamp(progress)
  return 1 - inverse * inverse * inverse
}
var distanceXZ = (from, to) => lengthXZ(from.x - to.x, from.z - to.z),
  yawTo = (origin, target) => atan2Angle(target.x - origin.x, target.z - origin.z),
  relativeHeight = (origin, target) => target.ground + target.y - origin.ground
function translateAlongYaw(unit, yaw, distance) {
  ;((unit.x += sinAngle(yaw) * distance), (unit.z += cosAngle(yaw) * distance))
}
function moveWithinRadius(unit, yaw, distance, radius) {
  ;(translateAlongYaw(unit, yaw, distance), clampToRing(unit, radius))
}
function moveWithinArena(battle, unit, yaw, distance) {
  ;(translateAlongYaw(unit, yaw, distance), battle.arena?.(battle, unit))
}
function turnTowards(unit, target, amount = 1) {
  unit.yaw += shortestAngleDelta(unit.yaw, yawTo(unit, target)) * clamp(amount)
}
function clampToRing(unit, outer, inner = 0) {
  let distance = lengthXZ(unit.x, unit.z)
  if (distance === 0) {
    inner && (unit.z = inner)
    return
  }
  if (distance <= outer && distance >= inner) return
  let ratio = clamp(distance, inner, outer) / distance
  ;((unit.x *= ratio), (unit.z *= ratio))
}
function createRingConstraint({ fighter, solid = fighter, inner = 0 }) {
  return (o, unit) => clampToRing(unit, unit.solid ? solid : fighter, inner)
}
var SOLID_CLEARANCE = 0.6
function separateFromSolids(battle, unit) {
  if (!(unit.solid || !unit.alive || !unit.present || unit.staged || unit.dashing || unit.y >= SOLID_CLEARANCE))
    for (let obstacle of battle.state.units) {
      if (!obstacle.solid || !obstacle.present || obstacle.y >= SOLID_CLEARANCE || unit.team === obstacle.team || !battle.sees(unit, obstacle)) continue
      let minimum = unit.radius + obstacle.radius,
        distance = distanceXZ(unit, obstacle)
      if (distance >= minimum) continue
      let yaw = yawTo(obstacle, unit)
      ;(translateAlongYaw(unit, yaw, minimum - distance), battle.arena?.(battle, unit))
      let residual = minimum - distanceXZ(unit, obstacle)
      residual <= 0.01 || (translateAlongYaw(obstacle, yaw, -residual), battle.arena?.(battle, obstacle))
    }
}
function resolveSolidContacts(battle) {
  if (!battle.result) for (let unit of battle.state.units) separateFromSolids(battle, unit)
}
var PARTY_TEAM = 'party'
function createUnit(id, options = {}) {
  let {
    team = PARTY_TEAM,
    kind = 'fighter',
    driver = null,
    seat = null,
    zone = null,
    pool = null,
    solid = !1,
    vital = !0,
    x: m = 0,
    z: k = 0,
    yaw = 0,
    radius = 0.635,
    reach = 0,
    health = 100,
    capacity = health,
    poiseLimit = 0,
    glare = 1,
    endless = !1,
  } = options
  if (health > capacity) throw new RangeError('Health above capacity: ' + id)
  return {
    id,
    team,
    kind,
    driver,
    seat,
    zone,
    pool,
    solid,
    vital,
    x: m,
    y: 0,
    z: k,
    yaw,
    ground: 0,
    radius,
    reach,
    health,
    maxHealth: capacity,
    floor: 0,
    endless,
    alive: !0,
    present: !0,
    poise: 0,
    poiseLimit,
    armor: 1,
    immune: 0,
    stun: 0,
    stunLength: 0,
    hitstop: 0,
    ticks: 0,
    clock: 0,
    target: null,
    locked: !1,
    clip: null,
    time: 0,
    loop: !1,
    pitch: 0,
    shown: null,
    glare,
    trail: 0,
    dashing: !1,
    staged: !1,
    opacity: 1,
    recoil: null,
  }
}
var isImmune = (unit) => unit.clock < unit.immune
function setStun(unit, duration) {
  unit.stun = unit.stunLength = duration
}
function setAnimationClip(unit, clip, time, loop = !1, pitch = 0) {
  ;((unit.shown = null), (unit.clip = clip), (unit.time = Math.max(0, time)), (unit.loop = loop), (unit.pitch = pitch))
}
function advanceLoopingClip(unit, clip, delta, speed = 1) {
  setAnimationClip(unit, clip, unit.clip === clip ? unit.time + delta * speed : 0, !0)
}
var zeroDirection = Object.freeze({
    x: 0,
    z: 0,
  }),
  hasMovement = (direction) => direction.x * direction.x + direction.z * direction.z > 0.001,
  directionYaw = (direction) => atan2Angle(direction.x, direction.z),
  equippedWeapon = (battle, unit) => battle.content.weapons.get(unit.weapon)
function emitAfterimage(battle, unit) {
  equippedWeapon(battle, unit).afterImages &&
    battle.emit('afterimage', unit, unit.x, unit.y, unit.z, {
      clip: unit.clip,
      time: unit.time,
      yaw: unit.yaw,
      weapon: unit.weapon,
      secondary: unit.secondary,
    })
}
var AIM_DISTANCE = 2
function validTarget(battle, unit, candidate) {
  return !!candidate && candidate.alive && candidate.present && battle.hostile(unit, candidate) && battle.sees(unit, candidate)
}
function currentTarget(battle, unit) {
  if (unit.target === null) return null
  let target = battle.unit(unit.target)
  return validTarget(battle, unit, target) ? target : null
}
function acquireTarget(battle, unit) {
  let target = currentTarget(battle, unit)
  if (target && unit.locked) return target
  unit.locked = !1
  let nearest = battle.nearest(unit)
  return ((unit.target = nearest?.id ?? null), nearest)
}
function aimPoint(battle, unit) {
  return (
    currentTarget(battle, unit) ?? {
      x: unit.x + sinAngle(unit.yaw) * AIM_DISTANCE,
      y: unit.y,
      z: unit.z + cosAngle(unit.yaw) * AIM_DISTANCE,
      ground: unit.ground,
      reach: 0,
    }
  )
}
function targetAngle(origin, target) {
  return atan2Angle(target.x - origin.x, target.z - origin.z)
}
function sortedFoes(battle, unit) {
  return battle
    .foes(unit)
    .map((other) => ({
      other,
      angle: targetAngle(unit, other),
    }))
    .sort((t, o) => o.angle - t.angle || (t.other.id < o.other.id ? -1 : 1))
    .map((t) => t.other)
}
function lockTarget(unit, target) {
  return ((unit.target = target?.id ?? null), (unit.locked = !!target), target ?? null)
}
function lockNearest(battle, unit) {
  return lockTarget(unit, currentTarget(battle, unit) ?? battle.nearest(unit))
}
function releaseTarget(unit) {
  unit.locked = !1
}
function cycleTarget(battle, unit, step) {
  let foes = sortedFoes(battle, unit)
  if (!foes.length) return lockTarget(unit, null)
  let index = foes.indexOf(currentTarget(battle, unit))
  return index < 0 ? lockTarget(unit, battle.nearest(unit, foes)) : lockTarget(unit, foes[(index + step + foes.length) % foes.length])
}
var targetCommands = {
  lock: (e, n) => (n.locked ? releaseTarget(n) : lockNearest(e, n)),
  next: (e, n) => cycleTarget(e, n, 1),
  previous: (e, n) => cycleTarget(e, n, -1),
  clear: (e, n) => releaseTarget(n),
}
function applyTargetCommand(battle, unit, command) {
  targetCommands[command]?.(battle, unit)
}
function hitMultiplier(battle, unit, hit) {
  let extraHits = (hit.count ?? 1) - 1
  return !battle.rules.solo || !unit.secondary || extraHits < 2 ? 1 + 0.12 * extraHits : 1.12 + 0.03 * (extraHits - 1)
}
// 分段攻击先暂存部分能量，最后一段再结清。
function deferSkillEnergy(unit, gain) {
  let action = unit.action
  if (!action?.hits || action.hits.length < 2 || (action.id !== 'arc' && action.id !== 'sky')) return gain
  let held = action.heldEnergy ?? 0
  if (action.next + 1 === action.hits.length) return ((action.heldEnergy = 0), gain + held)
  let withheld = gain * 0.4
  return ((action.heldEnergy = held + withheld), gain - withheld)
}
function applyHitstop(battle, attacker, duration, victim = currentTarget(battle, attacker)) {
  ;((attacker.hitstop = duration), victim && battle.rules.victimHitstop && (victim.hitstop = duration))
}
var canStagger = (battle, victim) => !battle.result && victim.stun <= 0 && victim.armor >= 1
function applyRecoil(battle, victim, duration, strength) {
  canStagger(battle, victim) &&
    (victim.recoil = {
      age: 0,
      duration,
      strength,
    })
}
function addPoiseDamage(battle, victim, amount, stun) {
  canStagger(battle, victim) && ((victim.poise += amount), !(victim.poise < 1) && ((victim.poise = 0), battle.interrupt(victim, stun)))
}
function damageAndFlash(battle, victim, damage, spareLastHealth = !1) {
  let applied = battle.harm(victim, damage, spareLastHealth ? 0.001 * battle.capacity(victim) : 0)
  return (battle.flashes.set(victim, victim.glare), applied)
}
function damageFinisher(battle, victim, action, damage, finishing) {
  return ((action.finishing = finishing), damageAndFlash(battle, victim, damage, !finishing))
}
function impactPayload(battle, attacker, damage, armor, index = 0, options) {
  return !options?.weapon && !equippedWeapon(battle, attacker)?.impact
    ? options
    : {
        weapon: attacker.shown ?? attacker.weapon,
        index,
        ...options,
        damage,
        armor,
      }
}
function finisherPayload(battle, attacker, victim, action, damage, finishing, index) {
  let { armor } = victim,
    applied = damageFinisher(battle, victim, action, damage, finishing),
    payload = impactPayload(battle, attacker, applied, armor, index)
  return finishing
    ? {
        ...payload,
        impactPower: applied,
      }
    : payload
}
function markCrossAttack(battle, attacker, victim) {
  let action = attacker.action,
    marks = battle.content.pairing?.marks
  !marks ||
    !action?.cross ||
    action.marked ||
    ((action.marked = !0),
    (attacker.marks = Math.min(marks.max, attacker.marks + 1)),
    (attacker.markUntil = attacker.clock + marks.duration),
    battle.emit('mark', attacker, victim.x, relativeHeight(attacker, victim) + 1.55, victim.z, {
      marks: attacker.marks,
      airborne: action.airborne,
    }))
}
var INTERCEPTED = Symbol('intercepted')
function strikePower(battle, attacker, power, victim = currentTarget(battle, attacker), source = attacker) {
  return applyStrikeDamage(battle, attacker, power, victim, source) ?? 0
}
// 拦截用 null 传递，零伤害仍可进入命中特效逻辑。攻击归属和实际出手的残影可能不同。
function applyStrikeDamage(battle, attacker, power, victim, source) {
  if (!victim) return 0
  let absorbed = battle.absorb(victim, source, power)
  if (absorbed === INTERCEPTED) return null
  if (absorbed === null) return 0
  let damage = absorbed * victim.armor
  ;((attacker.struck = victim.id), attacker.strikes++, source === attacker && markCrossAttack(battle, attacker, victim))
  let spareLastHealth = source !== attacker && attacker.ultimate?.target === victim.id,
    applied = damageAndFlash(battle, victim, damage, spareLastHealth),
    solo = battle.rules.solo,
    rangedBasic = solo && source === attacker && attacker.ranged && attacker.action?.id === 'attack',
    energyBase = rangedBasic ? damage * solo.rangedBasicEnergy : damage,
    gain = source === attacker && solo && attacker.secondary ? deferSkillEnergy(attacker, energyBase) : energyBase
  if (((attacker.energy = clamp(attacker.energy + gain / battle.rules.energyPerFill)), victim.poiseLimit <= 0 || spareLastHealth)) return applied
  if (battle.rules.strainWhileStunned || victim.stun <= 0) {
    let poiseDamage = rangedBasic ? damage * solo.rangedBasicPoise : damage
    victim.poise += poiseDamage / victim.poiseLimit
  }
  return (victim.poise < 1 || battle.result || (battle.stagger(victim), (victim.poise = 0)), applied)
}
function resolveBolt(battle, attacker, power, marker = null) {
  battle.attackMarker(attacker, marker, 'bolt')
  let victim = currentTarget(battle, attacker),
    armor = victim?.armor ?? 1,
    damage = applyStrikeDamage(battle, attacker, power, victim, attacker)
  return damage === null
    ? {
        ...impactPayload(battle, attacker, 0, armor),
        intercepted: !0,
      }
    : impactPayload(battle, attacker, damage, armor)
}
function landedStrike(battle, attacker, power, reach, kind, height, options, source) {
  return resolveStrike(battle, attacker, power, reach, kind, height, options, source) === !0
}
// 先检查平面距离，再按腾空状态检查高度。命中后才结算闪光、后坐与停顿。
function resolveStrike(battle, attacker, power, reach, kind = 'hit', height = 1.46, options, source = attacker) {
  battle.attackMarker(attacker, reach, kind, source)
  let victim = currentTarget(battle, source)
  if (battle.result || !victim) return !1
  let elevation = relativeHeight(source, victim) - source.y
  if (distanceXZ(source, victim) > battle.reach(victim, source, reach)) return !1
  let extendedHeight = source.airJump || (options?.antiAir && elevation > 0) || (options?.aerialShot && elevation < 0)
  if (Math.abs(elevation) > (extendedHeight ? 4.65 : 2.65)) return !1
  let armor = victim.armor,
    damage = applyStrikeDamage(battle, attacker, power, victim, source)
  if (damage === null) return INTERCEPTED
  let yaw = yawTo(victim, source),
    heavy = kind === 'heavy',
    beat = attacker.action?.beat ?? attacker.action?.next,
    payload = impactPayload(battle, attacker, damage, armor, beat, options),
    impact =
      heavy && payload?.technique && damage > 0
        ? {
            ...payload,
            impactPower: damage,
          }
        : payload
  return (
    battle.emit(kind, attacker, victim.x + 0.36 * sinAngle(yaw), relativeHeight(attacker, victim) + height, victim.z + 0.36 * cosAngle(yaw), impact),
    battle.flashes.set(victim, heavy ? 0.54 : 0.32),
    applyRecoil(battle, victim, heavy ? 0.31 : 0.18, heavy ? 0.8 : 0.32),
    source === attacker && (damage > 0 || !options?.hitStop) && applyHitstop(battle, attacker, options?.hitStop ?? (heavy ? 0.046 : 0.022), victim),
    !0
  )
}
function executeParry(battle, unit, source = null, forcePerfect = !1) {
  let weapon = equippedWeapon(battle, unit),
    elapsed = unit.clock - unit.action.start,
    windowSeconds = battle.rules.perfectWindows?.[unit.weapon] ?? weapon.moves.get('guard').perfect,
    perfect = forcePerfect || (!!windowSeconds && elapsed <= windowSeconds)
  ;(source && battle.interrupt(source, perfect ? 1.65 : 1.23),
    (unit.immune = unit.clock + 0.73),
    weapon.moves.get('counter').begin(battle, unit, {
      perfect,
    }),
    battle.emit('parry', unit, unit.x, 1.23, unit.z, {
      perfect,
      weapon: unit.weapon,
    }),
    (unit.energy = clamp(unit.energy + (perfect ? 0.28 : 0.17))),
    applyHitstop(battle, unit, 0.064, source))
}
var HURT_SECONDS = 0.36
function beginHurt(battle, unit, source, knockback) {
  let target = source ?? currentTarget(battle, unit)
  ;(target && (unit.yaw = yawTo(unit, target)),
    (unit.action = {
      id: 'hurt',
      start: unit.clock,
      length: HURT_SECONDS,
      y: unit.y,
      knockback,
    }),
    (unit.combo = 0),
    (unit.air = 0),
    (unit.airJump = null))
}
function hurtFighter(battle, unit, power, source = null, knockback = 5.1, launch = 0) {
  ;(battle.flashes.set(unit, 1),
    (unit.immune = unit.clock + battle.rules.hurtImmunity),
    battle.rules.stagger && beginHurt(battle, unit, source, knockback),
    battle.emit('hurt', unit, unit.x, 1, unit.z),
    battle.harm(unit, power),
    !(battle.result || !unit.alive) &&
      (launch && (unit.air = unit.clock + launch),
      battle.rules.stagger &&
        equippedWeapon(battle, unit).moves.get('hurt').begin?.(battle, unit, {
          power,
        })))
}
// 边界保留原有时间容差，防止相邻两步重复结算翻滚奖励。
function perfectEvade(battle, unit, power) {
  let evade = battle.rules.evade,
    action = unit.action
  if (!evade || !action || action.evaded || power < evade.power) return !1
  let elapsed = unit.clock - action.start
  return evade.moves.includes(action.id) && elapsed < evade.within - 1e-9
}
function rewardEvade(battle, unit) {
  let { heal, refund, energy } = battle.rules.evade,
    { id } = unit.action
  if (((unit.action.evaded = !0), energy && (unit.energy = clamp(unit.energy + energy)), heal && battle.heal(unit, heal), unit.mobility))
    return reduceMobilityCooldown(unit, refund)
  for (let { cooldown } of Object.values(unit.decks)) cooldown[id] > unit.clock && (cooldown[id] = Math.max(unit.clock, cooldown[id] - refund))
}
var inParryWindow = (battle, unit) =>
  unit.alive && unit.action?.id === 'guard' && unit.clock - unit.action.start <= battle.rules.parryWindow
function classifyIncomingHit(battle, unit, hit) {
  let { power = 0, parry = !1, unavoidable = !1, clearance = null } = hit
  if (!unit.alive) return 'down'
  let parrying = parry && inParryWindow(battle, unit)
  if (unavoidable) {
    if (unit.action?.id === 'hurt') return 'immune'
  } else if (!parrying && isImmune(unit)) return perfectEvade(battle, unit, power) ? 'evaded' : 'immune'
  return clearance !== null && unit.y >= clearance ? 'cleared' : parrying ? 'parried' : 'hurt'
}
function resolveIncomingHit(battle, unit, hit) {
  let { power, source = null, perfect = !1 } = hit,
    outcome = classifyIncomingHit(battle, unit, hit)
  return (
    outcome === 'evaded'
      ? rewardEvade(battle, unit)
      : outcome === 'parried'
        ? executeParry(battle, unit, source, perfect)
        : outcome === 'hurt' && hurtFighter(battle, unit, power, source, hit.knockback, hit.launch),
    outcome
  )
}
export {
  PI as a,
  TAU as b,
  sinAngle,
  cosAngle,
  atan2Angle,
  asinAngle,
  acosAngle,
  expScalar,
  powScalar,
  square,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  easeOutCubic,
  zeroDirection,
  hasMovement,
  directionYaw,
  equippedWeapon,
  emitAfterimage,
  distanceXZ,
  yawTo,
  relativeHeight,
  translateAlongYaw,
  moveWithinRadius,
  moveWithinArena,
  turnTowards,
  clampToRing,
  createRingConstraint,
  separateFromSolids,
  resolveSolidContacts,
  currentTarget,
  acquireTarget,
  aimPoint,
  lockTarget,
  applyTargetCommand,
  PARTY_TEAM,
  createUnit,
  isImmune,
  setStun,
  setAnimationClip,
  advanceLoopingClip,
  hitMultiplier as R,
  applyHitstop,
  canStagger,
  applyRecoil,
  addPoiseDamage,
  damageAndFlash,
  damageFinisher as X,
  finisherPayload as Y,
  INTERCEPTED,
  strikePower as _,
  resolveBolt as $,
  landedStrike as aa,
  resolveStrike as ba,
  executeParry as ca,
  hurtFighter as da,
  rewardEvade as ea,
  inParryWindow as fa,
  classifyIncomingHit as ga,
  resolveIncomingHit as ha,
}
