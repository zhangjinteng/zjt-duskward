/** @import { Hazard, HazardKind, Threat, Enemy } from './warden.ts' */
/** @import { PlanarPoint, LiveUnit } from '../../types/index.ts' */
/** @import { Battle, Fighter } from './runtime.ts' */
// 按时间推进危险区域的位置、范围与生效阶段。预警和伤害判定需使用同一份运动参数。
import {
  circleArea,
  outsideArea,
  frontalArea,
  stripArea,
  inArea,
} from './actions.ts'
import { sinAngle, cosAngle, ha as resolveIncomingHit, distanceXZ } from './unit.js'
/** @param {Hazard} origin @param {PlanarPoint} target */
function z(origin, target) {
  let a = Math.min(1, distanceXZ(origin, target) / origin.radius)
  return origin.impact + (origin.end - origin.impact) * a
}
/** @type {Readonly<Record<HazardKind, Threat>>} */
var threatInfo = Object.freeze({
  strike: {
    name: '锤落',
    parry: !0,
    labels: {
      kick: 'Front Kick',
      rising: 'Rising Strike',
      breaker: 'Breaker Combo',
      charge: 'Charging Slam',
      backstep: 'Backstep Combo',
      rush: 'Running Strike',
      spin: 'Spinning Finish',
      whirlwind: 'Whirlwind',
      pursuit: 'Double Advance',
    },
  },
  counter: {
    name: '反击',
    parry: !0,
  },
  lane: {
    name: '地裂',
  },
  brand: {
    name: '喷发',
  },
  wave: {
    name: '冲击波',
    clearance: 0.62,
    arrival: z,
  },
  nova: {
    name: '火山口',
    safeInside: !0,
    labels: {
      refuge: 'Safe Circle',
    },
  },
  vent: {
    name: '逆火',
  },
})
/** @param {Battle} battle
 * @param {Enemy} enemy
 * @param {{key:string}} a
 * @param {HazardKind} r
 * @param {PlanarPoint} position
 * @param {number} radius
 * @param {number} c
 * @param {number} impact
 * @param {Partial<Hazard>} [o] */
function createHazard(battle, enemy, a, r, position, radius, c, impact, o) {
  let s = {
    id: enemy.mind.serial++,
    owner: enemy.id,
    key: a.key,
    volcanic: !0,
    clock: enemy.clock,
    type: r,
    x: position.x,
    z: position.z,
    radius,
    power: Math.round(c * enemy.mind.force),
    start: enemy.clock,
    impact,
    end: impact + 0.38,
    fired: !1,
    spent: !1,
    ...o,
  }
  return (battle.state.hazards.push(s), s)
}
/** @param {Hazard} position @param {number} n */
function S(position, n) {
  if (position.type === 'lane') {
    let a = {
      x: position.x + sinAngle(/** @type {number} */ (position.yaw)) * /** @type {number} */ (position.length),
      z: position.z + cosAngle(/** @type {number} */ (position.yaw)) * /** @type {number} */ (position.length),
    }
    return stripArea(position, a, 2 * position.radius)
  }
  return position.type === 'nova'
    ? outsideArea(position, /** @type {number} */ (position.inner))
    : position.type === 'wave'
      ? frontalArea(position, (position.radius * (n - position.impact)) / (position.end - position.impact))
      : circleArea(position, position.radius)
}
/** @param {Battle} battle @param {LiveUnit} fighter @param {PlanarPoint} position */
function C(battle, fighter, position) {
  let r = Math.round(battle.capacity(fighter) * 0.065)
  ;(battle.harm(fighter, r),
    !battle.result &&
      ((fighter.poise = 0),
      battle.flashes.set(fighter, 1),
      battle.emit('heavy', fighter, fighter.x, 1.15, fighter.z),
      battle.emit('overload', fighter, position.x, 0, position.z, {
        amount: r,
      }),
      battle.interrupt(fighter, 1.85)))
}
/** @param {Hazard[]} e @param {Hazard} n @param {number} [yaw] */
function j(e, n, yaw) {
  let { id: r, key, type, radius, inner = 0, impact, end, strike = 0 } = n,
    lanes = []
  if (type === 'lane')
    for (let position of e)
      position.type !== type ||
        position.owner !== n.owner ||
        position.impact !== impact ||
        lanes.push({
          x: position.x,
          z: position.z,
          length: position.length,
          yaw: position.yaw,
        })
  return {
    id: r,
    key,
    type,
    radius,
    inner,
    yaw,
    strike,
    swing: !!n.swing,
    duration: end - impact,
    lanes,
  }
}
/** @param {Battle} battle @param {Enemy} source @param {Fighter} a @param {Hazard} r */
function F(battle, source, a, r) {
  let i = r.type === 'wave'
  if (!r.fired && ((r.fired = !0), !r.silent)) {
    let p = r.type === 'brand' || r.type === 'lane' || r.type === 'vent' ? 'eruption' : 'slam',
      position = r.origin ?? r
    battle.emit(p, source, position.x, 0, position.z, {
      cinder: j(battle.state.hazards, r, source.yaw),
    })
  }
  let t = inArea(S(r, source.clock), a)
  if (i && !t) return
  if (((r.spent = !0), r.baited && !t)) return C(battle, source, r)
  if (!t) return
  let c = threatInfo[r.type]
  resolveIncomingHit(battle, a, {
    source,
    power: r.power,
    parry: !!c.parry,
    perfect: r.type === 'counter',
    unavoidable: i || !!c.safeInside,
    clearance: c.clearance ?? null,
  })
}
/** @param {Battle} battle @param {Enemy} target @param {Fighter} position */
function updateHazards(battle, target, position) {
  let hazards = battle.state.hazards
  for (let index = hazards.length - 1; index >= 0; index--) {
    let hazard = hazards[index]
    if (hazard.owner === target.id) {
      if (target.clock >= hazard.end) {
        hazards.splice(index, 1)
        continue
      }
      if (
        ((hazard.clock = target.clock),
        !hazard.spent &&
          (hazard.key === 'refuge' && ((hazard.heroX = position.x), (hazard.heroZ = position.z)),
          hazard.type === 'brand' &&
            (target.clock < /** @type {number} */ (hazard.lock) && ((hazard.x = position.x), (hazard.z = position.z)), (hazard.baited = distanceXZ(hazard, target) < hazard.radius)),
          target.clock >= hazard.impact && F(battle, target, position, hazard),
          target.stun > 0 || battle.result))
      )
        return
    }
  }
}
/** @param {Battle} battle @param {LiveUnit} n */
function removeHazards(battle, n) {
  let hazards = battle.state.hazards
  for (let index = hazards.length - 1; index >= 0; index--) hazards[index].owner === n.id && hazards.splice(index, 1)
}
var whirlwindMotion = Object.freeze({
    move: 'whirlwind',
    clip: 'hammer_skill_j_end_attack_all',
    contact: 0.7,
    seconds: 0.75,
    maxStride: 4.1,
    support: 0.13,
    height: 0.42,
    tuck: 0.32,
    compression: 0.14,
  }),
  hammerMotion = Object.freeze({
    idle: 'hammer_idle',
    clip: 'hammer_jog_fwd',
    left: 'hammer_turn_idle_l90',
    right: 'hammer_turn_idle_r90',
    turnSeconds: 0.7,
    pivot: whirlwindMotion,
    seconds: 0.9667,
    start: 0.54,
    distanceMm: [
      0, 60, 120, 210, 351, 463, 570, 673, 774, 869, 959, 1048, 1141, 1302, 1472, 1642, 1812, 1917, 2022,
      2127, 2232, 2318, 2446, 2588, 2708, 2821, 2929, 3033, 3126, 3204, 3286, 3377, 3519, 3660, 3793, 3952,
      4057, 4162, 4267, 4372,
    ].map((e) => e * 1.25),
  })
export {
  threatInfo,
  createHazard,
  updateHazards,
  removeHazards,
  whirlwindMotion,
  hammerMotion,
}
