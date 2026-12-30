// 镜面、招式记录、碎片碰撞和空中牵引。
/** @import * as LoadoutTypes from '../../core/loadout.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
import { fighterDriver } from '../../combat/damage.js'
import { d as ip, e as rp } from '../../animation/moves.js'
import { d as Ft } from '../../animation/locomotion.js'
import { M as Ca } from '../../effects/brush-strokes.js'
import {
  turnTowards,
  clampToRing,
  setAnimationClip,
  a as PI,
  b as TAU,
  sinAngle,
  cosAngle,
  ha as resolveIncomingHit,
  square,
  clamp,
  lerp,
  lengthXZ,
  smoothStep01,
  easeOutCubic,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'

/** @returns {import('./crossing.ts').TravelClips} */
function resolveTraversalClips(/** @type {LoadoutTypes.Weapon} */ t) {
  let weapon = /** @type {DuelTypes.TravelWeapon | undefined} */ (Ft.weapons.get(t))
  if (!weapon) throw new RangeError('Unknown traversal weapon ' + t)
  let { stock, moves, motion, traversal = {} } = weapon,
    { clip, hold } = motion.fall,
    landing = ip(t).landing,
    dash = traversal.dash ?? moves.get('dash')?.data?.clip ?? stock.dodge,
    counter = traversal.counter ?? moves.get('counter')?.data?.clip ?? stock.attack
  return {
    jump: clip,
    hold,
    launch: traversal.launch ?? clip,
    dive: traversal.dive ?? clip,
    plunge: traversal.plunge ?? clip,
    land: traversal.land ?? (landing ? Ca(landing) : weapon.idle),
    landTime: traversal.land ? (traversal.landTime ?? 0) : rp(t),
    dash,
    airDash: traversal.airDash ?? dash,
    roll: traversal.roll ?? moves.get('roll')?.data?.clip ?? stock.dodge,
    guard: traversal.guard ?? moves.get('guard')?.data?.clip ?? stock.guard,
    counter,
    airCounter: traversal.airCounter ?? counter,
    airAttack: traversal.airAttack ?? stock.attack,
    airLeadIn: traversal.airLeadIn ?? 0,
  }
}
var Ye = 8,
  to2 = 12.45,
  kl = Array.from(
    {
      length: Ye,
    },
    (t, e) => {
      let angle = ((e + 0.5) * TAU) / Ye
      return {
        x: 14.1 * sinAngle(angle),
        z: 14.1 * cosAngle(angle),
        yaw: angle + PI,
      }
    },
  ),
  mirrorPaneCenter = (/** @type {number} */ t) => kl[t],
  Pp = /** @returns {DuelTypes.Pane[]} */ () =>
    kl.map(() => ({
      move: null,
      broken: !1,
      age: 0,
    })),
  tx = (/** @type {Partial<DuelTypes.Skill>} */ t) => !!(t.air ?? t.aerial ?? t.airborne)
function _a(/** @type {DuelTypes.Pattern} */ t, /** @type {DuelTypes.Skill | null} */ e, weapon = e?.weapon) {
  return t.id === e?.id && t.weapon === weapon && t.air === tx(/** @type {DuelTypes.Skill} */ (e))
}
function Un(/** @type {DuelTypes.Pane[]} */ t, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {(pane:DuelTypes.Pane,index:number)=>boolean|null} */ a) {
  let yaw = yawTo(origin, target),
    r = -1,
    o = -2
  for (let index = 0; index < t.length; index++) {
    if (t[index].broken || !a(t[index], index)) continue
    let c = cosAngle(yawTo(origin, kl[index]) - yaw)
    c > o && ((r = index), (o = c))
  }
  return r
}
function Ml(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Recording|DuelTypes.UltimateRecording} */ move, /** @type {IdleTypes.PlanarPoint} */ n, /** @type {IdleTypes.PlanarPoint} */ a) {
  if (t.spar) {
    move.pane = -1
    return
  }
  let pane = t.panes.findIndex((pane2) => pane2.move && _a(pane2.move, move)),
    o = t.targetPhase === 2 && t.stage !== 'record'
  ;(pane < 0 &&
    !o &&
    ((pane = Un(t.panes, n, a, (s) => !s.move)),
    t.reserveUltimate &&
      t.targetPhase < 2 &&
      move.id !== 'ult' &&
      !di(t) &&
      !t.panes.some((pane2, /** @type {number} */ index) => index !== pane && !pane2.move && !pane2.broken) &&
      (pane = -1)),
    (move.pane = pane),
    !(pane < 0 || t.panes[pane].broken || o) && ((t.panes[pane].move = /** @type {DuelTypes.Recording} */ (move)), (t.panes[pane].age = 0)))
}
function vt(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Pattern | null | undefined} */ e) {
  if (e?.id === 'ult') return !1
  if (!e?.frames) return !0
  let pane = t.panes[/** @type {number} */ (e.pane)]
  return !!pane?.move && !pane.broken
}
function di(/** @type {DuelTypes.Mind} */ t) {
  let e
  for (let { move, broken } of t.panes) !broken && move?.id === 'ult' && (!e || move.serial > e.serial) && (e = move)
  return e
}
function ho(/** @type {DuelTypes.Mind['arena']} */ t, /** @type {string} */ abortReason) {
  let decoy = t?.decoy
  !decoy ||
    decoy.aborted ||
    ((decoy.aborted = !0), (decoy.abortReason = abortReason), (decoy.stage = 'abort'), (decoy.tell = 'fracture'), (decoy.abortTicks = 10))
}
function pi(/** @type {DuelTypes.Mind} */ t, /** @type {number} */ lostPane) {
  let pane = t.panes[lostPane]
  if (!pane || pane.broken) return -1
  ;((pane.broken = !0),
    t.broken++,
    t.chain?.pane === lostPane && (t.chain = null),
    t.routePane === lostPane && (t.routePane = -1))
  let a = t.combo?.active
  return (
    a &&
      ((a.lostPane = lostPane),
      a.plannedPane === lostPane && (a.plannedPane = -1),
      (a.entryPane === lostPane || a.exitPane === lostPane) && (a.entryPane = a.exitPane = -1)),
    t.arena?.decoy?.pane === lostPane && ho(t.arena, 'lostPane'),
    t.adapt?.active?.pane === lostPane && (t.adapt.active.lostPane = !0),
    lostPane
  )
}
/** @returns {DuelTypes.MirrorSite} */
function Cs(/** @type {IdleTypes.PlanarPoint} */ target, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {number} */ pane) {
  let yaw = yawTo(origin, target),
    i = sinAngle(yaw),
    r = cosAngle(yaw),
    /** @type {IdleTypes.PlanarPoint & {pane:number;yaw?:number}} */ unit = {
      pane,
      x: target.x + 4.2 * i + 2.55 * r,
      z: target.z + 4.2 * r - 2.55 * i,
    }
  return (clampToRing(unit, 13.6), (unit.yaw = yawTo(unit, origin)), /** @type {DuelTypes.MirrorSite} */ (unit))
}
function Tp(/** @type {DuelTypes.Mind} */ t) {
  for (let index = 0; index < Ye; index++) {
    let n = (t.nextPane + index) % Ye,
      pane = t.panes[n]
    if (pane.move && !pane.broken && pane.move.id !== 'ult') return n
  }
  return -1
}
var outerRadius = 12.06,
  width = 0.66,
  bl = 0.3
/** @returns {DuelTypes.Lane} */
function Ap(/** @type {number} */ pane) {
  let { x: endX, z: endZ } = mirrorPaneCenter(pane)
  return {
    pane,
    x: endX,
    z: endZ,
    endX,
    endZ,
    yaw: 0,
    width,
  }
}
function zl(/** @type {DuelTypes.Mind} */ t, /** @type {IdleTypes.PlanarPoint} */ position, n = -1, a = -1) {
  let i = (/** @type {number} */ c) => c !== n && c !== a && !t.panes[c].broken,
    r,
    o,
    s = 0.42
  for (let index = 0; index < Ye; index++) {
    let l = (index + (t.tactics?.exchange ?? 0)) % Ye
    if (!i(l)) continue
    let position2 = mirrorPaneCenter(l),
      f = position2.x - position.x,
      d = position2.z - position.z
    for (let index2 = 3; index2 <= 4; index2++) {
      let h = (l + index2) % Ye
      if (!i(h)) continue
      let position3 = mirrorPaneCenter(h),
        v = position3.x - position.x,
        x = position3.z - position.z,
        g = Math.abs(f * x - d * v) / (lengthXZ(f, d) * lengthXZ(v, x))
      g <= s + 1e-9 || ((r = l), (o = h), (s = g))
    }
  }
  return r === void 0 ? [] : Sl([Ap(r), Ap(/** @type {number} */ (o))], position)
}
function Sl(/** @type {DuelTypes.Lane[]} */ t, /** @type {IdleTypes.PlanarPoint} */ target) {
  let n = Math.max(0, square(outerRadius) - square(target.x) - square(target.z))
  for (let origin of t) {
    let i = target.x - origin.x,
      r = target.z - origin.z,
      distance = lengthXZ(i, r),
      s = i / distance,
      c = r / distance,
      l = s * target.x + c * target.z,
      u = Math.sqrt(l * l + n) - l
    ;((origin.endX = target.x + s * u), (origin.endZ = target.z + c * u), (origin.yaw = yawTo(origin, target)))
  }
  return t
}
function _s(/** @type {DuelTypes.Lane} */ position, /** @type {IdleTypes.PlanarPoint} */ position2) {
  let n = position.endX - position.x,
    a = position.endZ - position.z,
    i = position2.x - position.x,
    r = position2.z - position.z,
    o = i * n + r * a,
    s = n * n + a * a
  return s > 0 && o >= -1e-9 && o <= s + 1e-9 && square(i * a - r * n) <= square(position.width) * s + 1e-9
}
var Cp = Array.from(
  {
    length: 32,
  },
  (t, e) => ({
    x: sinAngle((e * TAU) / 32),
    z: cosAngle((e * TAU) / 32),
  }),
)
function _p(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ n, /** @type {IdleTypes.PlanarPoint} */ position3, /** @type {number} */ i, /** @type {number} */ r) {
  let o = position.x - position3.x,
    s = position.z - position3.z,
    c = position2.x,
    l = position2.z
  if (square(o + c * n) + square(s + l * n) < square(i + r)) return !1
  let fraction = clamp(-(o * c + s * l), 0, n)
  return square(o + fraction * c) + square(s + fraction * l) + 1e-9 >= Math.min(o * o + s * s, square(i))
}
function pr(/** @type {RuntimeTypes.Heading & {radius?:number}} */ position, /** @type {RuntimeTypes.Heading & {radius?:number,present?:boolean}} */ e, /** @type {DuelTypes.Lane[]} */ n, /** @type {(IdleTypes.PlanarPoint & {radius:number})[]} */ a = [], i = 2.8) {
  let r = (position.radius ?? 0.635) + (e.radius ?? 0.635),
    position2 = {
      x: 0,
      z: 0,
    }
  for (let index = 0; index <= 4; index++) {
    let c = (i * index) / 4
    for (let index2 = 0; index2 < (index ? Cp.length : 1); index2++) {
      let position3 = Cp[index2]
      if (
        ((position2.x = position.x + position3.x * c),
        (position2.z = position.z + position3.z * c),
        !(square(position2.x) + square(position2.z) > square(outerRadius - bl)) &&
          !(e.present !== !1 && !_p(position, position3, c, e, r, 0)) &&
          !a.some((f) => !_p(position, position3, c, f, f.radius, bl)) &&
          !n.some((position4) => {
            let d = position4.endX - position4.x,
              p = position4.endZ - position4.z,
              h = (position2.x - position4.x) * p - (position2.z - position4.z) * d,
              m = (position.x - position4.x) * p - (position.z - position4.z) * d,
              distance = lengthXZ(d, p)
            return Math.abs(h) < (position4.width + bl) * distance || (h * m < 0 && Math.abs(m) > position4.width * distance)
          }))
      )
        return position2
    }
  }
  return null
}
var launch = 32,
  draw = 51,
  lock = 111,
  strike = 165,
  burnAt = 183,
  target2 = {
    x: 0,
    z: 0,
  },
  mo = 4.85,
  nx = 4.45
/** @param {number} [pan] */
function $n(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ e, /** @type {string} */ cue, /** @type {IdleTypes.PlanarPoint & {y?:number}} */ position, pan) {
  battle2.emit('morrow', e, position.x, position.y ?? 0, position.z, {
    cue,
    pan,
  })
}
function Pl(/** @type {RuntimeTypes.Fighter} */ actor) {
  ;((actor.air = actor.combo = actor.trail = 0),
    (actor.dashing = actor.airSpent = !1),
    (actor.queue = actor.airJump = actor.action = actor.projectile = null))
}
function Rp(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin) {
  let origin2 = {
    x: origin.x,
    z: origin.z,
  }
  clampToRing(origin2, outerRadius - 4.6)
  let yaw = distanceXZ(origin2, target2) > 0.5 ? yawTo(origin2, target2) : yawTo(origin, target),
    right = {
      x: -cosAngle(yaw),
      z: sinAngle(yaw),
    },
    nightmare = battle2.rules.tier === 'nightmare',
    gravity = battle2.rules.tier === 'easy',
    land = gravity ? 191 : nightmare ? 318 : 258,
    pads = [-1, 1].map((u) => ({
      x: origin2.x + right.x * u * 2.63,
      z: origin2.z + right.z * u * 2.63,
      radius: 1.66,
    }))
  ;(Pl(origin),
    (origin.locked = !1),
    (origin.target = null),
    (target.mind.aerial = {
      frame: 0,
      launch,
      draw,
      lock,
      strike,
      burnAt,
      land,
      nightmare,
      gravity,
      escapedAt: 0,
      end: gravity ? Math.round(4.7 / battle2.tick) : land + 126,
      from: {
        x: origin.x,
        y: origin.y,
        z: origin.z,
      },
      knight: {
        x: target.x,
        z: target.z,
      },
      origin: origin2,
      yaw,
      right,
      pads,
      burned: -1,
      landed: -1,
      missed: !1,
      mark: {
        x: origin.x,
        z: origin.z,
        radius: 1.42,
      },
      vx: 0,
      vz: 0,
      contact: 0,
      reversed: !1,
      hit: !1,
      dive: gravity ? land : land + 19,
      surface: land + (gravity ? 23 : 46),
      weapon: origin.weapon,
      traversal: resolveTraversalClips(origin.weapon),
    }))
}
function Fp(/** @type {DuelTypes.AerialAttack} */ t, /** @type {string} */ e) {
  return t.frame >= t.land + 23
    ? !0
    : t.gravity
      ? e === 'jump' && Rs(t)
      : t.frame < t.launch || t.frame >= t.land
        ? !1
        : e === 'attack'
          ? t.frame >= t.draw && t.frame < t.strike && !t.contact
          : e === 'dash' || e === 'roll'
}
function Dp(/** @type {DuelTypes.AerialAttack} */ t, /** @type {DuelTypes.Challenger} */ origin, /** @type {RuntimeTypes.Fighter | RuntimeTypes.Projectile | null} */ n) {
  let contact = t.frame + 1
  t.gravity ||
    n !== origin ||
    origin.action?.id !== 'attack' ||
    t.contact ||
    contact < t.lock ||
    contact > t.strike ||
    distanceXZ(origin, t.mark) > t.mark.radius ||
    (t.contact = contact)
}
function Tl(/** @type {number} */ t) {
  return smoothStep01((t - burnAt - 10) / 27) * (1 - smoothStep01((t - burnAt - 37) / 76))
}
function Ip(/** @type {number} */ t, /** @type {number} */ e) {
  let fraction = easeOutCubic((t - launch) / 67),
    fraction2 = clamp((t - 120) / (e - 120))
  return mo * fraction * (1 - fraction2 * fraction2)
}
function Bp(/** @type {DuelTypes.Challenger} */ actor, /** @type {CrossingTypes.TravelClips} */ e, /** @type {number} */ n) {
  setAnimationClip(actor, e.jump, Math.min(n, e.hold ?? 1 / 0), e.hold == null)
}
function Rs(/** @type {CrossingTypes.AerialWindow | null} */ t) {
  return !!t?.gravity && !t.escapedAt && t.frame >= t.lock && t.frame < t.strike
}
function ix(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Challenger} */ actor, /** @type {DuelTypes.Input} */ n, /** @type {DuelTypes.Morrow} */ a, /** @type {DuelTypes.AerialAttack} */ i, /** @type {number} */ escapedAt) {
  Rs(i) &&
    (n?.skills ? n.skills.some((skill) => skill.action === 'jump' && !skill.up) : n?.jump) &&
    ((i.escapedAt = escapedAt), $n(t, a, 'airReverse', actor))
  let fraction = smoothStep01((escapedAt - launch) / 60),
    s = i.escapedAt ? smoothStep01((escapedAt - i.escapedAt) / 21) : 0,
    fraction2 = clamp((escapedAt - i.strike) / (i.land - i.strike))
  ;((actor.x = lerp(i.from.x, i.origin.x, fraction) - i.right.x * 3.12 * s),
    (actor.z = lerp(i.from.z, i.origin.z, fraction) - i.right.z * 3.12 * s),
    (actor.y = mo * easeOutCubic((escapedAt - launch) / 61) * (1 - fraction2 ** 3) + 3.6 * s * (1 - s)),
    turnTowards(actor, a, 0.19),
    Bp(actor, i.traversal, (escapedAt - (i.escapedAt || launch)) * t.tick),
    escapedAt === i.land && (Pl(actor), setAnimationClip(actor, i.traversal.land, i.traversal.landTime)))
}
function Ep(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Challenger} */ actor, /** @type {DuelTypes.Input} */ position, /** @type {DuelTypes.Morrow} */ enemy) {
  let aerial = /** @type {DuelTypes.AerialAttack} */ (enemy.mind.aerial),
    r = aerial.frame + 1,
    o = actor.x,
    s = actor.z
  r >= launch && r < aerial.land && (actor.air = actor.clock + 0.65)
  let c = t.events.length,
    l = r <= launch || (r > aerial.land && r <= aerial.land + 23 && !aerial.missed)
  if ((fighterDriver.step(t, actor, l || (aerial.gravity && r <= aerial.land) ? null : position), r > aerial.land + 23)) return
  actor.weapon !== aerial.weapon && ((aerial.weapon = actor.weapon), (aerial.traversal = resolveTraversalClips(actor.weapon)))
  let traversal = aerial.traversal
  if (r <= launch) {
    ;((actor.x = aerial.from.x),
      (actor.z = aerial.from.z),
      (actor.y = aerial.from.y * (1 - smoothStep01(r / launch))),
      turnTowards(actor, enemy, 0.18),
      r > launch - 15 && traversal.launch !== traversal.jump && setAnimationClip(actor, traversal.launch, (r - launch + 15) * t.tick))
    return
  }
  if (r > aerial.land) {
    aerial.missed || setAnimationClip(actor, traversal.land, traversal.landTime + (r - aerial.land) * t.tick)
    return
  }
  if (aerial.gravity) return ix(t, actor, position, enemy, aerial, r)
  let f = position?.x || 0,
    d = position?.z || 0,
    p = nx / Math.max(1, lengthXZ(f, d)),
    action = actor.action,
    m = action?.id === 'dash' || action?.id === 'roll',
    v = smoothStep01((r - launch) / 60) - smoothStep01((r - launch - 1) / 60)
  ;((aerial.vx = lerp(aerial.vx, f * p, 0.24)),
    (aerial.vz = lerp(aerial.vz, d * p, 0.24)),
    m || ((actor.x = o + aerial.vx * t.tick), (actor.z = s + aerial.vz * t.tick)),
    (actor.x += (aerial.origin.x - aerial.from.x) * v),
    (actor.z += (aerial.origin.z - aerial.from.z) * v))
  let unit = {
    x: actor.x - aerial.origin.x,
    z: actor.z - aerial.origin.z,
  }
  ;(clampToRing(unit, 4.35 + distanceXZ(aerial.from, aerial.origin) * (1 - smoothStep01((r - launch) / 60))),
    (actor.x = aerial.origin.x + unit.x),
    (actor.z = aerial.origin.z + unit.z),
    clampToRing(actor, outerRadius))
  let g = Ip(r, aerial.land) + (aerial.nightmare ? 2.85 * Tl(r) : 0)
  for (let index = c; index < t.events.length; index++) {
    let event = t.events[index]
    event.unit === actor.id && (event.y += g - actor.y)
  }
  ;((actor.y = g),
    !m && action?.id !== 'hurt' && turnTowards(actor, enemy, 0.24),
    action
      ? action.id === 'attack' &&
        actor.clip === /** @type {RuntimeTypes.EquippedWeapon & {stock:{attack:string}}} */ (t.content.weapons.get(actor.weapon)).stock.attack &&
        setAnimationClip(actor, traversal.airAttack, actor.clock - action.start)
      : Bp(actor, traversal, (r - launch) * t.tick),
    r === aerial.land && (Pl(actor), setAnimationClip(actor, traversal.land, traversal.landTime)))
}
function rx(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ source, /** @type {DuelTypes.Challenger} */ origin, /** @type {DuelTypes.AerialAttack} */ a) {
  let i = distanceXZ(origin, a.mark) <= a.mark.radius
  if (((a.impactY = origin.y + 1), (a.reversed = !!a.contact && i), a.reversed)) {
    if (((a.dive = a.land - 43), !a.nightmare)) for (let pad of a.pads) pad.radius = 2.1
    ;(t.flashes.set(source, 0.65), $n(t, source, 'airReverse', origin))
    return
  }
  if (($n(t, source, 'airCut', source), !i)) return
  let incomingHit = resolveIncomingHit(t, origin, {
    power: a.nightmare ? 114 : 86,
    source,
  })
  ;((a.hit = incomingHit === 'hurt'), incomingHit === 'evaded' && $n(t, source, 'evade', origin))
}
function ox(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ source, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.AerialAttack} */ a) {
  ;((a.landed = a.pads.findIndex((pad, /** @type {number} */ index) => index !== a.burned && distanceXZ(pad, target) <= pad.radius)),
    (a.missed = a.landed < 0),
    $n(battle2, source, a.missed ? 'airCrash' : 'airLand', target),
    a.missed
      ? resolveIncomingHit(battle2, target, {
          power: a.nightmare ? 134 : 75,
          unavoidable: !0,
          source,
        })
      : battle2.emit('land', target, target.x, 0, target.z))
}
function sx(/** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.AerialAttack} */ e, /** @type {number} */ n) {
  let { frame: frame2, mark, origin, right, yaw, dive, surface } = e,
    fraction = smoothStep01((frame2 - 24) / 75),
    fraction2 = smoothStep01((frame2 - lock - 17) / (strike - lock - 17)),
    fraction3 = smoothStep01((frame2 - strike) / (dive - strike)),
    p = e.reversed ? 1 : -1,
    h = sinAngle(yaw),
    m = cosAngle(yaw),
    v = (/** @type {'x'|'z'} */ w, /** @type {number} */ M) => {
      let to3 = origin[w] + M * 3.24 + right[w] * 2.55,
        to4 = mark[w] + M * 0.62 + right[w] * 0.76,
        P = e.gravity
          ? origin[w] + M * 0.84
          : origin[w] + M * (e.reversed ? 3.86 : 2.1) + p * right[w] * (e.reversed ? 0.38 : 3.25)
      return lerp(lerp(lerp(e.knight[w], to3, fraction), to4, fraction2), P, fraction3)
    }
  ;((actor.x = v('x', h)), (actor.z = v('z', m)))
  let fraction4 = easeOutCubic((frame2 - launch - 10) / 56),
    g = clamp((frame2 - strike) / (dive - strike)),
    to3 = (e.gravity ? mo : Ip(strike, e.land)) + 0.12
  if (
    ((actor.y = lerp((mo + 0.75) * fraction4, to3, fraction2) * (1 - (e.gravity ? g ** 3 : g * g))),
    e.nightmare && !e.reversed && frame2 > burnAt && frame2 < surface - 5)
  ) {
    let w = smoothStep01((frame2 - burnAt) / 52),
      pad = e.pads[e.burned],
      k = 2.4 * sinAngle(Math.PI * w)
    ;((actor.x = lerp(actor.x, pad.x, w) + h * k), (actor.z = lerp(actor.z, pad.z, w) + m * k), (actor.y += 3.9 * Tl(frame2)))
  }
  ;(frame2 > dive && (actor.y = -2.42 * smoothStep01((frame2 - dive) / 14)),
    frame2 >= surface - 5 &&
      ((actor.x = origin.x + h * 4.38), (actor.z = origin.z + m * 4.38), (actor.y = -2.42 * (1 - smoothStep01((frame2 - surface) / 56)))),
    frame2 < launch + 17
      ? setAnimationClip(actor, 'attack_up_floor_to_air_02', frame2 * n)
      : frame2 < draw + 18
        ? setAnimationClip(actor, 'jump_combat_loop_0', (frame2 - launch - 17) * n, !0)
        : frame2 < lock
          ? setAnimationClip(actor, 'attack_air_to_floor_02_start', (frame2 - draw - 18) * n)
          : frame2 < strike - 20
            ? setAnimationClip(actor, 'attack_air_to_floor_02_loop', (frame2 - lock) * n, !0)
            : frame2 <= strike + 4 || (!e.reversed && frame2 < strike + 21)
              ? (setAnimationClip(actor, 'dash_air_attack', 0.36 + (frame2 - strike) * n),
                (actor.trail = frame2 >= strike - 7 && frame2 <= strike + 10 ? 1 : 0))
              : e.reversed && frame2 < strike + 25
                ? setAnimationClip(actor, 'hit_combat_f', (frame2 - strike - 4) * n)
                : frame2 < dive
                  ? setAnimationClip(actor, 'attack_air_to_floor_02_loop', (frame2 - strike) * n, !0)
                  : frame2 < surface
                    ? setAnimationClip(actor, 'attack_air_to_floor_02_end', (frame2 - dive) * n)
                    : setAnimationClip(actor, 'parry_l', Math.min(0.34, (frame2 - surface) * n)))
}
function Wp(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ source, /** @type {DuelTypes.Challenger} */ origin) {
  let mind = source.mind,
    aerial = /** @type {DuelTypes.AerialAttack} */ (mind.aerial),
    r = ++aerial.frame
  if (
    ((mind.phase = 1 + r / aerial.end),
    r <= aerial.lock &&
      Object.assign(aerial.mark, {
        x: origin.x,
        z: origin.z,
      }),
    r === draw && $n(battle2, source, 'airDraw', source),
    r === lock && $n(battle2, source, 'airLock', origin),
    sx(source, aerial, battle2.tick),
    aerial.gravity && r === aerial.surface - 5 && (mind.moved = !0),
    turnTowards(source, r >= lock && r <= strike ? aerial.mark : origin, 0.24),
    r === strike && (aerial.gravity ? ((aerial.impactY = mo + 1), $n(battle2, source, 'airCut', source)) : rx(battle2, source, origin, aerial)),
    r === burnAt &&
      aerial.nightmare &&
      ((aerial.burned = distanceXZ(origin, aerial.pads[0]) <= distanceXZ(origin, aerial.pads[1]) ? 0 : 1),
      $n(battle2, source, 'airRuin', aerial.pads[aerial.burned], aerial.burned ? 0.8 : -0.8)),
    aerial.burned >= 0 && r <= aerial.land)
  ) {
    let pad = aerial.pads[1 - aerial.burned],
      pad2 = aerial.pads[aerial.burned],
      c = 2.25 * Tl(r)
    ;((pad.x = 2 * aerial.origin.x - pad2.x + sinAngle(aerial.yaw) * c), (pad.z = 2 * aerial.origin.z - pad2.z + cosAngle(aerial.yaw) * c))
  }
  if (r === aerial.dive) {
    let kick = aerial.gravity ? (aerial.escapedAt ? 0.28 : 0.5) : aerial.reversed ? 0.46 : aerial.nightmare ? 0.56 : 0.38
    battle2.emit('morrow', source, source.x, 0, source.z, {
      cue: 'slam',
      inversion: battle2.rules.tier,
      impact: {
        kick,
      },
    })
  }
  return (
    r === aerial.land &&
      (aerial.gravity
        ? aerial.escapedAt
          ? battle2.emit('land', origin, origin.x, 0, origin.z)
          : ((aerial.hit = aerial.missed = !0),
            resolveIncomingHit(battle2, origin, {
              power: 82,
              unavoidable: !0,
              source,
              knockback: 0,
            }))
        : ox(battle2, source, origin, aerial)),
    battle2.result || r < aerial.end ? !1 : ((mind.aerial = null), !0)
  )
}

export {
  resolveTraversalClips,
  Ye,
  to2,
  mirrorPaneCenter,
  Pp,
  _a,
  Un,
  Ml,
  vt,
  di,
  ho,
  pi,
  Cs,
  Tp,
  outerRadius,
  zl,
  Sl,
  _s,
  pr,
  Rp,
  Fp,
  Dp,
  Rs,
  Ep,
  Wp,
}
