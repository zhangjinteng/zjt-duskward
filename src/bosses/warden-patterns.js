/** @import { LiveUnit, PlanarPoint } from '../../types/index.ts' */
/** @import { Battle, Fighter } from '../combat/runtime.ts' */
/** @import { Warden, WardenCast, WardenPattern, WardenAttack, TravelCast, RingBattle, Sample, Travel } from '../combat/warden.ts' */
// 招式先检查移动轨迹能否容纳于场地，再按时间采样位移和打击点。攻击预警与实际判定共用这些数据。
import { createHazard } from '../combat/hazards.js'
import { n as E } from '../combat/moves.js'
import { validateMove } from '../combat/actions.ts'
import {
  setAnimationClip,
  sinAngle,
  cosAngle,
  clamp,
  lerp,
  shortestAngleDelta,
  smoothStep01,
  yawTo,
} from '../combat/unit.js'
/** @template {WardenCast} C
 * @param {WardenAttack<C>} options */
function createWardenAttack({
  id: e,
  clip,
  wind,
  contact,
  recovery,
  prepare,
  animate,
  sound = 'windup',
}) {
  return validateMove({
    id: e,
    clip,
    /** @param {RingBattle} battle @param {Warden} origin @param {{prey:Fighter}} context */
    begin(battle, origin, { prey }) {
      origin.yaw = yawTo(origin, prey)
      let clock = origin.clock,
        cast = /** @type {C} */ ({
          key: e,
          start: clock,
          impact: clock + wind * origin.mind.wind,
          from: {
            x: origin.x,
            z: origin.z,
          },
          yaw: origin.yaw,
        })
      ;((origin.cast = cast), prepare(battle, origin, cast, prey), (cast.end = cast.impact + recovery), battle.emit(sound, origin, origin.x, 1, origin.z))
    },
    /** @param {RingBattle} n @param {Warden} actor @param {C} t */
    step(n, actor, t) {
      let i = actor.clock - t.impact,
        fraction = clamp((actor.clock - t.start) / (t.impact - t.start)),
        d = t.follow ? Math.min(Math.abs(i), Math.abs(actor.clock - t.follow)) : Math.abs(i)
      ;((actor.trail = clamp(1 - d * 3.5)),
        contact && setAnimationClip(actor, clip, contact * fraction + Math.max(0, i)),
        animate?.(n, actor, t, fraction, i),
        !(actor.clock < t.end) &&
          ((actor.cast = null), (actor.armor = 1), (actor.shelter = !1), (actor.wake = actor.clock + actor.mind.rest)))
    },
  })
}
var j = 30,
  _ = (1.65 * 1.25) / 100
/** @param {number[]} e
 * @param {PlanarPoint} position
 * @param {number} angle
 * @param {number} o
 * @param {number} [l] */
function travelFitsArena(e, position, angle, o, l = 0) {
  let p = cosAngle(angle) * _,
    u = sinAngle(angle) * _
  for (let s = l * 3; s < e.length; s += 3) {
    let n = position.x + p * e[s] + u * e[s + 2],
      r = position.z + p * e[s + 2] - u * e[s]
    if (n * n + r * r > o * o) return !1
  }
  return !0
}
/** @param {Battle} e @param {Sample} position @param {Travel} a @param {number[]} o @param {number} l */
function sampleWardenTravel(e, position, a, o, l) {
  let p = o.length / 3 - 1,
    fraction = clamp(l * j, 0, p),
    s = Math.min(p - 1, Math.floor(fraction)),
    fraction2 = fraction - s,
    r = s * 3,
    t = lerp(o[r], o[r + 3], fraction2) * _,
    i = lerp(o[r + 2], o[r + 5], fraction2) * _,
    c = cosAngle(a.yaw),
    d = sinAngle(a.yaw)
  ;((position.x = a.from.x + c * t + d * i),
    (position.z = a.from.z + c * i - d * t),
    (position.y = lerp(o[r + 1], o[r + 4], fraction2) * _),
    e.arena?.(e, /** @type {LiveUnit} */ (position)))
}
/** @param {PlanarPoint} position @param {PlanarPoint} position2 @param {number} angle */
function G(position, position2, angle) {
  let o = position.x - position2.x,
    l = position.z - position2.z
  return {
    x: position2.x + cosAngle(angle) * o + sinAngle(angle) * l,
    z: position2.z + cosAngle(angle) * l - sinAngle(angle) * o,
  }
}
/** @param {Battle} e
 * @param {Warden} m
 * @param {TravelCast} a
 * @param {number[]} o
 * @param {number} time
 * @param {PlanarPoint} target
 * @param {number} u */
function b(e, m, a, o, time, target, u) {
  let target2 = /** @type {LiveUnit} */ (e.unit(/** @type {string} */ (m.target))),
    origin = /** @type {Sample} */ ({
      solid: !0,
    })
  sampleWardenTravel(e, origin, a, o, time)
  let r = (target2.x - origin.x) * cosAngle(a.yaw) - (target2.z - origin.z) * sinAngle(a.yaw)
  if (Math.abs(r) < 0.5) return target
  let fraction = clamp(shortestAngleDelta(yawTo(origin, target), yawTo(origin, target2)), -u, u),
    yaw = a.yaw + fraction,
    c = G(a.from, origin, fraction)
  return travelFitsArena(o, c, yaw, E.solid, Math.ceil(time * j))
    ? ((a.redirect = {
        from: c,
        yaw,
        angle: fraction,
        time,
      }),
      G(target, origin, fraction))
    : target
}
/** @param {WardenPattern} pattern */
function I({ id: e, clip, travel, strikes, wind = strikes[0].at }) {
  let p = strikes[0].at,
    u = (travel.length / 3 - 1) / j
  /** @param {Battle} n @param {Warden} r @param {TravelCast} t @param {number} strike */
  function s(n, r, t, strike) {
    let { at: c, x: d, z: g, radius, power, pivot } = strikes[strike],
      position = /** @type {Sample} */ ({
        solid: !0,
      })
    sampleWardenTravel(n, position, t, travel, c)
    let B = cosAngle(t.yaw),
      H = sinAngle(t.yaw)
    ;((position.x += (B * d + H * g) * 1.25), (position.z += (B * g - H * d) * 1.25))
    let Z = pivot ? b(n, r, t, travel, strikes[strike - 1].at, position, pivot) : position,
      follow = t.impact + (c - p)
    ;(createHazard(n, r, t, 'strike', Z, radius, power, follow, {
      strike,
    }),
      (t.index = strike),
      (t.last = t.follow ?? follow),
      (t.follow = follow))
  }
  return createWardenAttack(/** @type {WardenAttack<TravelCast>} */ ({
    id: e,
    clip,
    wind,
    recovery: u - p,
    prepare(n, r, t) {
      s(n, r, t, 0)
    },
    animate(n, actor, t, i, c) {
      let time = c < 0 && t.impact - t.start < p ? i * p : p + c
      if (time < 0) return setAnimationClip(actor, 'hammer_guard_all', actor.clock - t.start)
      ;(setAnimationClip(actor, clip, time),
        actor.clock >= t.follow && t.index + 1 < strikes.length && s(n, actor, t, t.index + 1),
        sampleWardenTravel(n, actor, t.redirect ?? t, travel, time),
        t.redirect && (actor.yaw = t.yaw + t.redirect.angle * smoothStep01((time - t.redirect.time) / 0.31)))
      let g = Math.min(Math.abs(t.follow - actor.clock), Math.abs(actor.clock - t.last))
      actor.trail = e === 'kick' ? 0 : clamp(1 - g * 3.5)
    },
  }))
}
var travel2 = [
    0, 0, 0, -2, 0, -3, -3, 0, -6, -4, 0, -8, -5, 0, -10, -6, 0, -12, -6, 0, -13, -6, 0, -14, -6, 0, -14, -5,
    0, -14, -4, 0, -13, -3, 0, -10, -1, 0, -8, 0, 0, -7, 1, 0, -7, 3, 0, -8, 4, 0, -10, 5, 0, -12, 6, 0, -13,
    7, 0, -15, 8, 0, -16, 8, 0, -17, 8, 0, -17, 8, 0, -16, 8, 0, -14, 8, 0, -11, 8, 0, -6, 8, 0, 0, 8, 0, 7,
    8, 0, 19, 8, 0, 32, 8, 0, 38, 8, 0, 42, 8, 0, 42, 8, 0, 42, 8, 0, 39, 8, 0, 37, 8, 0, 35, 8, 0, 33, 8, 0,
    33, 8, 0, 33, 8, 0, 34, 8, 0, 34, 8, 0, 33, 8, 0, 20, 8, 0, 6, 8, 0, 0, 10, 0, 6, 12, 0, 21, 15, 0, 36,
    15, 0, 59, 15, 0, 83, 15, 0, 105, 15, 0, 115, 16, 0, 125, 15, 0, 134, 15, 0, 146, 14, 0, 158, 14, 0, 168,
    13, 0, 176, 13, 0, 183, 13, 0, 188, 12, 0, 191, 12, 0, 194, 12, 0, 197, 11, 0, 199, 11, 0, 202, 9, 0, 209,
    5, 0, 218, 4, 0, 224, 3, 0, 234, 2, 0, 257, 3, 0, 283, 3, 0, 302, 3, 0, 315, 3, 0, 321, 3, 0, 322, 3, 0,
    322, 3, 0, 320, 3, 0, 320, 3, 0, 321, 3, 0, 322, 3, 0, 323, 3, 0, 324, 3, 0, 323, 3, 0, 320, 3, 0, 319, 3,
    0, 318, 3, 0, 317, 3, 0, 316, 3, 0, 315, 3, 0, 315, 3, 0, 315, 3, 0, 316, 3, 0, 317, 3, 0, 320, 3, 0, 324,
    3, 0, 329, 3, 0, 334, 3, 0, 339, 3, 0, 345, 3, 0, 349, 3, 0, 353, 3, 0, 356, 3, 0, 360, 3, 0, 363, 3, 0,
    368, 1, 0, 375, -1, 0, 383, -3, 0, 391, -5, 0, 398, -6, 0, 403, -6, 0, 406, -5, 0, 407, -4, 0, 408, -3, 0,
    408, -2, 0, 407, -1, 0, 407, 0, 0, 408, 0, 0, 408,
  ],
  travel3 = [
    0, 0, 0, 1, 0, -11, 2, 0, -22, 3, 0, -35, 3, 0, -49, 4, 0, -66, 5, 0, -82, 5, 0, -95, 6, 0, -104, 6, 0,
    -108, 6, 0, -111, 7, 0, -111, 7, 0, -110, 7, 0, -108, 7, 0, -107, 6, 0, -105, 4, 0, -104, 2, 0, -103, 0,
    0, -102, -3, 0, -100, -5, 0, -99, -8, 0, -97, -10, 0, -95, -12, 0, -92, -14, 0, -89, -15, 0, -86, -15, 0,
    -81, -13, 0, -74, -11, 0, -65, -8, 0, -57, -6, 0, -50, -5, 0, -46, -5, 0, -44, -6, 0, -45, -7, 0, -47, -7,
    0, -49, -5, 0, -51, -2, 0, -53, 0, 0, -50, 3, 0, -33, 5, 0, -12, 1, 0, 4, -4, 0, 19, -8, 0, 30, -10, 0,
    39, -10, 0, 45, -11, 0, 50, -11, 0, 54, -11, 0, 57, -12, 0, 61, -12, 0, 63, -12, 0, 64, -10, 0, 64, -7, 0,
    62, -2, 0, 58, 3, 0, 52, 8, 0, 48, 11, 0, 45, 12, 0, 45, 12, 0, 48, 11, 0, 49, 10, 0, 48, 9, 0, 46, 8, 0,
    43, 8, 0, 41, 7, 0, 41, 7, 0, 42, 8, 0, 44, 9, 0, 46, 9, 0, 50, 8, 0, 53, 7, 0, 58, 4, 0, 63, 1, 0, 69,
    -2, 0, 74, -5, 0, 78, -8, 0, 80, -11, 0, 76, -12, 0, 75, -9, 0, 86, -4, 0, 101, -1, 0, 113, 0, 0, 121, 1,
    0, 129, 1, 0, 136, 0, 0, 142, -1, 0, 146, -4, 0, 150, -7, 0, 153, -10, 0, 155, -13, 0, 156, -17, 0, 158,
    -19, 0, 160, -22, 0, 162, -24, 0, 164, -25, 0, 166, -25, 0, 170, -24, 0, 175, -22, 0, 181, -20, 0, 188,
    -17, 0, 195, -15, 0, 202, -12, 0, 209, -9, 0, 217, -6, 0, 227, -5, 0, 235, -12, 0, 238, -19, 0, 240, -9,
    0, 247, -6, 0, 256, -5, 0, 262, -2, 0, 265, 1, 0, 265, 3, 0, 264, 3, 0, 263, 3, 0, 262, 3, 0, 260, 3, 0,
    258, 3, 0, 257, 3, 0, 254, 3, 0, 252, 3, 0, 250, 3, 0, 248, 3, 0, 247, 3, 0, 246, 3, 0, 246, 3, 0, 247, 3,
    0, 248, 3, 0, 249, 3, 0, 250, 3, 0, 251, 3, 0, 253, 3, 0, 255, 3, 0, 257, 3, 0, 260, 3, 0, 263, 3, 0, 266,
    3, 0, 269, 3, 0, 272, 3, 0, 274, 3, 0, 277, 3, 0, 277, 3, 0, 277, 3, 0, 276, 3, 0, 278, 2, 0, 283, 1, 0,
    289, 0, 0, 296, -1, 0, 302, -2, 0, 308, -2, 0, 313, -2, 0, 316, 0, 0, 317, 1, 0, 317, 3, 0, 318, 3, 0,
    318,
  ],
  hammerTravel = [
    0, 0, 0, 2, 0, 7, 4, 0, 14, 7, 0, 21, 11, 0, 26, 17, 0, 31, 18, 0, 37, 15, 0, 46, 9, 0, 56, 2, 0, 67, -4,
    0, 77, -8, 0, 87, -12, 0, 96, -12, 0, 107, -6, 0, 123, 4, 0, 140, 13, 0, 155, 20, 0, 160, 25, 0, 162, 24,
    0, 163, 17, 0, 165, -3, 0, 175, -11, 0, 180, -11, 0, 187, 5, 0, 189, 22, 0, 202, 22, 0, 181, 13, 0, 170,
    6, 0, 165, 17, 0, 165, -3, 0, 175, -11, 0, 180, -11, 0, 187, 5, 0, 189, 22, 0, 202, 22, 0, 181, 13, 0,
    170, 6, 0, 165, 17, 0, 165, -3, 0, 175, -11, 0, 180, -11, 0, 187, 5, 0, 189, 22, 0, 202, 22, 0, 181, 13,
    0, 170, 6, 0, 165, 17, 0, 165, -3, 0, 175, -11, 0, 180, -11, 0, 187, 5, 0, 189, 22, 0, 202, 22, 0, 181,
    13, 0, 170, 6, 0, 165, 17, 0, 165, -3, 0, 175, -10, 0, 182, -11, 0, 187, -5, 0, 194, 3, 0, 199, 9, 0, 202,
    10, 0, 196, 9, 0, 187, 10, 0, 182, 14, 0, 184, 20, 0, 189, 25, 0, 195, 29, 0, 200, 20, 0, 204, 16, 0, 208,
    12, 0, 211, 7, 0, 209, 3, 0, 205, 0, 0, 203, 0, 0, 203, 1, 0, 204, 2, 0, 204, 3, 0, 205, 4, 0, 206, 5, 0,
    207, 5, 0, 208, 5, 0, 209, 4, 0, 210, 4, 0, 211, 3, 0, 211, 3, 0, 211, 3, 0, 211, 3, 0, 211, 3, 0, 210, 3,
    0, 210, 4, 0, 210, 4, 0, 210, 4, 0, 211, 5, 0, 213, 6, 0, 215, 8, 0, 217, 9, 0, 219, 10, 0, 223, 11, 0,
    226, 11, 0, 231, 11, 0, 236, 9, 0, 243, 7, 0, 250, 6, 0, 258, 4, 0, 265, 2, 0, 271, 1, 0, 277, 0, 0, 280,
    0, 0, 281, 0, 0, 282, 0, 0, 282, 0, 0, 282, 0, 0, 282, 0, 0, 282, 0, 0, 282, 0, 0, 282, 0, 0, 282, 0, 0,
    282,
  ],
  travel4 = [
    0, 0, 0, 0, 0, 14, 0, 0, 29, 0, 0, 43, -1, 0, 55, -1, 0, 66, -1, 0, 76, -2, 0, 86, -2, 0, 96, -2, 0, 105,
    -2, 0, 114, -2, 0, 123, -2, 0, 138, -2, 0, 154, -2, 0, 169, -2, 0, 185, -3, 0, 201, -2, 0, 217, -2, 0,
    228, -1, 0, 238, -1, 0, 249, 0, 0, 264, 0, 0, 281, 0, 0, 296, 0, 0, 296,
  ],
  O = [
    0, 0, 0, -1, 0, 4, -2, 0, 7, -4, 0, 11, -5, 0, 14, -6, 0, 19, -8, 0, 26, -13, 0, 54, -10, 0, 81, -12, 0,
    82, -15, 0, 78, -15, 0, 78, -16, 0, 77, -16, 0, 77, -16, 0, 76, -16, 0, 74, -16, 0, 72, -15, 0, 69, -15,
    0, 65, -15, 0, 61, -14, 0, 57, -13, 0, 54, -12, 0, 49, -11, 0, 45, -9, 0, 40, -7, 0, 34, -4, 0, 27, 0, 0,
    19, 4, 0, 11, 6, 0, 4, 6, 0, 1, 5, 0, 0, 4, 0, 0, 3, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0,
  ],
  Q = [
    0, 0, 0, -1, 0, 12, -2, 0, 24, -2, 0, 36, -3, 0, 47, -3, 0, 59, -4, 0, 70, -4, 0, 80, -3, 0, 88, -1, 0,
    91, 2, 0, 90, 5, 0, 90, 7, 0, 93, 8, 0, 103, 8, 0, 118, 8, 0, 132, 9, 0, 145, 11, 0, 155, 12, 0, 154, 13,
    0, 154, 11, 0, 165, 8, 0, 180, 5, 0, 194, 2, 0, 204, -1, 0, 213, -3, 0, 221, -6, 0, 230, -8, 0, 235, -9,
    0, 234, -9, 0, 232, -8, 0, 228, -8, 0, 226, -8, 0, 226, -8, 0, 226, -8, 0, 226, -8, 0, 227, -8, 0, 227,
    -9, 0, 228, -9, 0, 228, -9, 0, 229, -8, 0, 229, -7, 0, 230, -6, 0, 230, -4, 0, 230, -3, 0, 231, -1, 0,
    231, 1, 0, 231, 2, 0, 232, 4, 0, 233, 6, 0, 234, 8, 0, 235, 10, 0, 237, 11, 0, 239, 12, 0, 240, 10, 0,
    243, 6, 0, 245, 4, 0, 246, 2, 0, 246, 1, 0, 245, 1, 0, 244, 0, 0, 243, 0, 0, 243,
  ],
  T = [
    0, 0, 0, 0, 0, 20, 0, 0, 41, 0, 0, 62, 0, 0, 80, 0, 0, 93, 0, 0, 101, 0, 0, 106, 0, 0, 110, 0, 0, 112, 0,
    0, 113, 1, 0, 116, 2, 0, 119, 7, 0, 125, 13, 0, 132, 12, 0, 140, 18, 0, 152, 22, 0, 160, 26, 0, 167, 28,
    0, 172, 28, 0, 176, 27, 0, 179, 26, 0, 181, 24, 0, 182, 22, 0, 183, 20, 0, 184, 18, 0, 183, 15, 0, 181,
    13, 0, 180, 10, 0, 179, 8, 0, 178, 6, 0, 179, 4, 0, 182, 2, 0, 191, 1, 0, 207, 1, 0, 221, 0, 0, 220, 0, 0,
    225, 0, 0, 230, 0, 0, 230, 0, 0, 223, 0, 0, 217, 0, 0, 219, 0, 0, 223, 0, 0, 226, 0, 0, 227, 0, 0, 228,
    -1, 0, 228, -1, 0, 228, -1, 0, 228, -1, 0, 228, -1, 0, 227, -1, 0, 227, -1, 0, 226, -1, 0, 225, -1, 0,
    225, -1, 0, 225, -1, 0, 224, -1, 0, 224, -1, 0, 224, -1, 0, 224, -1, 0, 224, -1, 0, 225, -1, 0, 225, -1,
    0, 224, -1, 0, 224, 0, 0, 223, 0, 0, 223, 0, 0, 224, 0, 0, 228, 1, 0, 234, 1, 0, 240, 2, 0, 245, 2, 0,
    248, 2, 0, 249, 2, 0, 250, 2, 0, 249, 2, 0, 248, 2, 0, 247, 3, 0, 247, 3, 0, 246, 3, 0, 246,
  ],
  U = [
    0, 0, 0, 0, 0, 22, -1, 0, 45, -1, 0, 67, -2, 0, 86, -1, 0, 100, -1, 0, 107, 0, 0, 108, 1, 0, 107, 2, 0,
    105, 3, 0, 107, 3, 0, 113, 3, 0, 129, 1, 0, 152, 0, 0, 178, -1, 0, 200, -2, 0, 215, -3, 0, 226, -3, 0,
    239, -2, 0, 251, -1, 0, 260, -1, 0, 265, 0, 0, 269, 0, 0, 272, 0, 0, 276, -1, 0, 280, -2, 0, 283, -3, 0,
    287, -4, 0, 290, -6, 0, 294, -7, 0, 299, -8, 0, 304, -10, 0, 311, -11, 0, 319, -12, 0, 331, -12, 0, 345,
    -14, 0, 363, -17, 0, 402, -11, 0, 423, -5, 0, 435, -3, 0, 443, -2, 0, 450, -2, 0, 454, -2, 0, 458, -4, 0,
    458, -6, 0, 456, -9, 0, 454, -13, 0, 457, -16, 0, 460, -17, 0, 461, -17, 0, 462, -17, 0, 463, -17, 0, 463,
    -16, 0, 462, -16, 0, 462, -16, 0, 462, -17, 0, 464, -18, 0, 467, -20, 0, 471, -22, 0, 476, -21, 0, 482,
    -18, 0, 489, -14, 0, 498, -9, 0, 506, -3, 0, 515, 1, 0, 523, 5, 0, 528, 6, 0, 531, 5, 0, 530, 4, 0, 528,
    3, 0, 530, 2, 0, 536, 1, 0, 543, -1, 0, 552, -2, 0, 560, -2, 0, 565, -2, 0, 568, -2, 0, 569, -1, 0, 570,
    -1, 0, 570, 0, 0, 571, 0, 0, 571,
  ]
var v = {
    id: 'kick',
    max: 4.5,
    clip: 'hammer_attack_kick',
    travel: O,
    wind: 0.7,
    strikes: [
      {
        at: 0.3,
        x: 0.12,
        z: 1.5,
        radius: 2.08,
        power: 24,
      },
    ],
  },
  r0 = {
    id: 'rising',
    min: 3.2,
    max: 7.9,
    clip: 'hammer_skill_b',
    travel: Q,
    wind: 0.8,
    strikes: [
      {
        at: 0.54,
        x: -0.46,
        z: 2,
        radius: 2.62,
        power: 35,
      },
    ],
  },
  t0 = {
    id: 'breaker',
    min: 4,
    max: 10.5,
    clip: 'hammer_attack_7combos_1_to_2',
    travel: T,
    wind: 0.88,
    strikes: [
      {
        at: 0.5,
        x: -0.42,
        z: 1.91,
        radius: 2.54,
        power: 23,
      },
      {
        at: 1.3,
        x: -0.16,
        z: 3.33,
        radius: 2.96,
        power: 37,
        pivot: 0.63,
      },
    ],
  },
  n0 = {
    id: 'charge',
    min: 8.6,
    max: 14,
    clip: 'hammer_skill_i',
    travel: U,
    wind: 0.97,
    strikes: [
      {
        at: 16 / 30,
        x: -0.1,
        z: 2.05,
        radius: 2.85,
        power: 26,
      },
      {
        at: 1.25,
        x: -0.12,
        z: 2.39,
        radius: 2.87,
        power: 40,
        pivot: 0.56,
      },
    ],
  },
  a0 = {
    id: 'backstep',
    max: 4.5,
    clip: 'hammer_attack_3combo_backstep_all',
    travel: travel3,
    strikes: [
      {
        at: 1.16,
        x: 0.35,
        z: 2.72,
        radius: 2.35,
        power: 20,
      },
      {
        at: 1.89,
        x: -0.25,
        z: 1.45,
        radius: 2.15,
        power: 16,
      },
      {
        at: 2.535,
        x: -0.32,
        z: 2.8,
        radius: 2.6,
        power: 20,
      },
      {
        at: 3.57,
        x: -0.2,
        z: 3.08,
        radius: 2.95,
        power: 32,
      },
    ],
  },
  o0 = {
    id: 'rush',
    min: 4.8,
    max: 8.1,
    clip: 'hammer_run_attack_a',
    travel: travel4,
    wind: 0.92,
    strikes: [
      {
        at: 0.35,
        x: 0.1,
        z: 2.45,
        radius: 2.8,
        power: 36,
      },
    ],
  },
  V = {
    id: 'spin',
    max: 6.6,
    clip: 'hammer_skill_j_end_attack_all',
    travel: hammerTravel,
    wind: 1,
    strikes: [
      {
        at: 0.71,
        x: 0,
        z: 0,
        radius: 3.32,
        power: 21,
      },
      {
        at: 1.61,
        x: 0,
        z: 0,
        radius: 3.32,
        power: 21,
      },
      {
        at: 2.334,
        x: 0.56,
        z: 2.4,
        radius: 2.72,
        power: 32,
      },
    ],
  },
  e0 = {
    id: 'pursuit',
    min: 8.5,
    max: 12.5,
    nightmare: !0,
    clip: 'hammer_skill_l',
    travel: travel2,
    strikes: [
      {
        at: 1.1,
        x: -0.81,
        z: 3.55,
        radius: 2.7,
        power: 28,
      },
      {
        at: 2.614,
        x: -0.73,
        z: 3.54,
        radius: 2.9,
        power: 35,
      },
    ],
  },
  /** @type {WardenPattern[]} */ wardenPatterns = [v, r0, t0, n0, a0, o0, V, e0],
  wardenPatternsWithoutSpin = wardenPatterns.filter((wardenPattern) => wardenPattern !== V),
  wardenAttacks = wardenPatterns.map(I),
  y0 = wardenAttacks.map(({ clip }) => clip)
export {
  createWardenAttack,
  travelFitsArena,
  sampleWardenTravel,
  hammerTravel,
  wardenPatterns,
  wardenPatternsWithoutSpin,
  wardenAttacks,
}
