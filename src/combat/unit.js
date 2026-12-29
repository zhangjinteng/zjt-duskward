import { reduceMobilityCooldown } from './mobility.ts'
var PI = 3.141592653589793,
  TAU = 6.283185307179586,
  HALF_PI = 1.5707963267948966,
  an = 6123233995736766e-32,
  cn = 0.7853981633974483,
  N = 0.39269908169872414,
  S = 0.41421356237309503,
  R = 0.198912367379658,
  un = 0.6931471805599453,
  K = 0.6931471803691238,
  Q = 19082149292705877e-26,
  pn = 1.4142135623730951,
  dn = 0.7071067811865476,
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
function evaluatePolynomial(e, n) {
  let t = 0
  for (let o of e) t = (t + o) * n
  return t
}
var A = (e) => e + e * evaluatePolynomial(sinCoefficients, e * e),
  C = (e) => 1 + evaluatePolynomial(cosCoefficients, e * e),
  wn = (e) => e + e * evaluatePolynomial(atanCoefficients, e * e)
function V(e, n) {
  let t = Math.round(e / HALF_PI),
    o = e - t * HALF_PI - t * an,
    r = (t + n) & 3
  return r === 0 ? A(o) : r === 1 ? C(o) : r === 2 ? -A(o) : -C(o)
}
function Y(e) {
  let n = 0,
    t = e
  return (
    t > S && ((n = cn), (t = (t - 1) / (t + 1))),
    t > R ? ((n += N), (t = (t - S) / (1 + t * S))) : t < -R && ((n -= N), (t = (t + S) / (1 - t * S))),
    n + wn(t)
  )
}
var sinAngle = (e) => V(e, 0),
  cosAngle = (e) => V(e, 1)
function atan2Angle(e, n) {
  let t = Math.abs(n),
    o = Math.abs(e)
  if (t === 0 && o === 0) return 0
  let r = t >= o ? Y(o / t) : HALF_PI - Y(t / o),
    s = n < 0 ? PI - r : r
  return e < 0 ? -s : s
}
var asinAngle = (e) => atan2Angle(e, Math.sqrt((1 - e) * (1 + e))),
  acosAngle = (e) => atan2Angle(Math.sqrt((1 - e) * (1 + e)), e)
function vn(e, n) {
  let t = e
  for (let o = n; o > 0; o--) t *= 2
  for (let o = n; o < 0; o++) t *= 0.5
  return t
}
function expScalar(e) {
  if (e !== e) return e
  if (e > 710) return 1 / 0
  if (e < -746) return 0
  let n = Math.round(e / un),
    t = e - n * K - n * Q
  return vn(1 + t + t * evaluatePolynomial(expCoefficients, t), n)
}
function Mn(e) {
  if (!(e > 0)) return e === 0 ? -1 / 0 : NaN
  if (e === 1 / 0) return e
  let n = e,
    t = 0
  for (; n >= pn;) ((n *= 0.5), t++)
  for (; n < dn;) ((n *= 2), t--)
  let o = (n - 1) / (n + 1)
  return t * K + (t * Q + 2 * (o + o * evaluatePolynomial(logCoefficients, o * o)))
}
function G(e, n) {
  let t = 1,
    o = e
  for (let r = n; r > 0; r = Math.floor(r / 2)) (r % 2 && (t *= o), (o *= o))
  return t
}
function powScalar(e, n) {
  return n === Math.round(n) && Math.abs(n) <= 1024
    ? n < 0
      ? 1 / G(e, -n)
      : G(e, n)
    : e === 0
      ? n > 0
        ? 0
        : 1 / 0
      : expScalar(n * Mn(e))
}
var square = (e) => e * e,
  clamp = (e, n = 0, t = 1) => Math.min(t, Math.max(n, e)),
  lerp = (e, n, t) => e + (n - e) * t,
  lengthXZ = (e, n) => Math.sqrt(e * e + n * n)
function shortestAngleDelta(e, n) {
  let t = n - e,
    o = t - TAU * Math.round(t / TAU)
  return o === -PI && t > 0 ? PI : o
}
function smoothStep01(e) {
  let n = clamp(e)
  return n * n * (3 - 2 * n)
}
function easeOutCubic(e) {
  let n = 1 - clamp(e)
  return 1 - n * n * n
}
var distanceXZ = (e, n) => lengthXZ(e.x - n.x, e.z - n.z),
  yawTo = (e, n) => atan2Angle(n.x - e.x, n.z - e.z),
  relativeHeight = (e, n) => n.ground + n.y - e.ground
function translateAlongYaw(e, n, t) {
  ;((e.x += sinAngle(n) * t), (e.z += cosAngle(n) * t))
}
function moveWithinRadius(e, n, t, o) {
  ;(translateAlongYaw(e, n, t), clampToRing(e, o))
}
function moveWithinArena(e, n, t, o) {
  ;(translateAlongYaw(n, t, o), e.arena?.(e, n))
}
function turnTowards(e, n, t = 1) {
  e.yaw += shortestAngleDelta(e.yaw, yawTo(e, n)) * clamp(t)
}
function clampToRing(e, n, t = 0) {
  let o = lengthXZ(e.x, e.z)
  if (o === 0) {
    t && (e.z = t)
    return
  }
  if (o <= n && o >= t) return
  let r = clamp(o, t, n) / o
  ;((e.x *= r), (e.z *= r))
}
function createRingConstraint({ fighter: e, solid: n = e, inner: t = 0 }) {
  return (o, r) => clampToRing(r, r.solid ? n : e, t)
}
var Z = 0.6
function separateFromSolids(e, n) {
  if (!(n.solid || !n.alive || !n.present || n.staged || n.dashing || n.y >= Z))
    for (let t of e.state.units) {
      if (!t.solid || !t.present || t.y >= Z || n.team === t.team || !e.sees(n, t)) continue
      let o = n.radius + t.radius,
        r = distanceXZ(n, t)
      if (r >= o) continue
      let s = yawTo(t, n)
      ;(translateAlongYaw(n, s, o - r), e.arena?.(e, n))
      let l = o - distanceXZ(n, t)
      l <= 0.01 || (translateAlongYaw(t, s, -l), e.arena?.(e, t))
    }
}
function resolveSolidContacts(e) {
  if (!e.result) for (let n of e.state.units) separateFromSolids(e, n)
}
var PARTY_TEAM = 'party'
function createUnit(e, n = {}) {
  let {
    team: t = PARTY_TEAM,
    kind: o = 'fighter',
    driver: r = null,
    seat: s = null,
    zone: l = null,
    pool: a = null,
    solid: c = !1,
    vital: i = !0,
    x: m = 0,
    z: k = 0,
    yaw: p = 0,
    radius: y = 0.635,
    reach: x = 0,
    health: M = 100,
    capacity: w = M,
    poiseLimit: W = 0,
    glare: sn = 1,
    endless: ln = !1,
  } = n
  if (M > w) throw new RangeError('Health above capacity: ' + e)
  return {
    id: e,
    team: t,
    kind: o,
    driver: r,
    seat: s,
    zone: l,
    pool: a,
    solid: c,
    vital: i,
    x: m,
    y: 0,
    z: k,
    yaw: p,
    ground: 0,
    radius: y,
    reach: x,
    health: M,
    maxHealth: w,
    floor: 0,
    endless: ln,
    alive: !0,
    present: !0,
    poise: 0,
    poiseLimit: W,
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
    glare: sn,
    trail: 0,
    dashing: !1,
    staged: !1,
    opacity: 1,
    recoil: null,
  }
}
var isImmune = (e) => e.clock < e.immune
function setStun(e, n) {
  e.stun = e.stunLength = n
}
function setAnimationClip(e, n, t, o = !1, r = 0) {
  ;((e.shown = null), (e.clip = n), (e.time = Math.max(0, t)), (e.loop = o), (e.pitch = r))
}
function advanceLoopingClip(e, n, t, o = 1) {
  setAnimationClip(e, n, e.clip === n ? e.time + t * o : 0, !0)
}
var zeroDirection = Object.freeze({
    x: 0,
    z: 0,
  }),
  hasMovement = (e) => e.x * e.x + e.z * e.z > 0.001,
  directionYaw = (e) => atan2Angle(e.x, e.z),
  equippedWeapon = (e, n) => e.content.weapons.get(n.weapon)
function emitAfterimage(e, n) {
  equippedWeapon(e, n).afterImages &&
    e.emit('afterimage', n, n.x, n.y, n.z, {
      clip: n.clip,
      time: n.time,
      yaw: n.yaw,
      weapon: n.weapon,
      secondary: n.secondary,
    })
}
var h = 2
function In(e, n, t) {
  return !!t && t.alive && t.present && e.hostile(n, t) && e.sees(n, t)
}
function currentTarget(e, n) {
  if (n.target === null) return null
  let t = e.unit(n.target)
  return In(e, n, t) ? t : null
}
function acquireTarget(e, n) {
  let t = currentTarget(e, n)
  if (t && n.locked) return t
  n.locked = !1
  let o = e.nearest(n)
  return ((n.target = o?.id ?? null), o)
}
function aimPoint(e, n) {
  return (
    currentTarget(e, n) ?? {
      x: n.x + sinAngle(n.yaw) * h,
      y: n.y,
      z: n.z + cosAngle(n.yaw) * h,
      ground: n.ground,
      reach: 0,
    }
  )
}
function Ln(e, n) {
  return atan2Angle(n.x - e.x, n.z - e.z)
}
function Tn(e, n) {
  return e
    .foes(n)
    .map((t) => ({
      other: t,
      angle: Ln(n, t),
    }))
    .sort((t, o) => o.angle - t.angle || (t.other.id < o.other.id ? -1 : 1))
    .map((t) => t.other)
}
function lockTarget(e, n) {
  return ((e.target = n?.id ?? null), (e.locked = !!n), n ?? null)
}
function Hn(e, n) {
  return lockTarget(n, currentTarget(e, n) ?? e.nearest(n))
}
function g(e) {
  e.locked = !1
}
function b(e, n, t) {
  let o = Tn(e, n)
  if (!o.length) return lockTarget(n, null)
  let r = o.indexOf(currentTarget(e, n))
  return r < 0 ? lockTarget(n, e.nearest(n, o)) : lockTarget(n, o[(r + t + o.length) % o.length])
}
var On = {
  lock: (e, n) => (n.locked ? g(n) : Hn(e, n)),
  next: (e, n) => b(e, n, 1),
  previous: (e, n) => b(e, n, -1),
  clear: (e, n) => g(n),
}
function applyTargetCommand(e, n, t) {
  On[t]?.(e, n)
}
function we(e, n, t) {
  let o = (t.count ?? 1) - 1
  return !e.rules.solo || !n.secondary || o < 2 ? 1 + 0.12 * o : 1.12 + 0.03 * (o - 1)
}
function nn(e, n) {
  let t = e.action
  if (!t?.hits || t.hits.length < 2 || (t.id !== 'arc' && t.id !== 'sky')) return n
  let o = t.heldEnergy ?? 0
  if (t.next + 1 === t.hits.length) return ((t.heldEnergy = 0), n + o)
  let r = n * 0.4
  return ((t.heldEnergy = o + r), n - r)
}
function applyHitstop(e, n, t, o = currentTarget(e, n)) {
  ;((n.hitstop = t), o && e.rules.victimHitstop && (o.hitstop = t))
}
var canStagger = (e, n) => !e.result && n.stun <= 0 && n.armor >= 1
function applyRecoil(e, n, t, o) {
  canStagger(e, n) &&
    (n.recoil = {
      age: 0,
      duration: t,
      strength: o,
    })
}
function addPoiseDamage(e, n, t, o) {
  canStagger(e, n) && ((n.poise += t), !(n.poise < 1) && ((n.poise = 0), e.interrupt(n, o)))
}
function damageAndFlash(e, n, t, o = !1) {
  let r = e.harm(n, t, o ? 0.001 * e.capacity(n) : 0)
  return (e.flashes.set(n, n.glare), r)
}
function Wn(e, n, t, o, r) {
  return ((t.finishing = r), damageAndFlash(e, n, o, !r))
}
function P(e, n, t, o, r = 0, s) {
  return !s?.weapon && !equippedWeapon(e, n)?.impact
    ? s
    : {
        weapon: n.shown ?? n.weapon,
        index: r,
        ...s,
        damage: t,
        armor: o,
      }
}
function He(e, n, t, o, r, s, l) {
  let { armor: a } = t,
    c = Wn(e, t, o, r, s),
    i = P(e, n, c, a, l)
  return s
    ? {
        ...i,
        impactPower: c,
      }
    : i
}
function Dn(e, n, t) {
  let o = n.action,
    r = e.content.pairing?.marks
  !r ||
    !o?.cross ||
    o.marked ||
    ((o.marked = !0),
    (n.marks = Math.min(r.max, n.marks + 1)),
    (n.markUntil = n.clock + r.duration),
    e.emit('mark', n, t.x, relativeHeight(n, t) + 1.55, t.z, {
      marks: n.marks,
      airborne: o.airborne,
    }))
}
var INTERCEPTED = Symbol('intercepted')
function Oe(e, n, t, o = currentTarget(e, n), r = n) {
  return B(e, n, t, o, r) ?? 0
}
function B(e, n, t, o, r) {
  if (!o) return 0
  let s = e.absorb(o, r, t)
  if (s === INTERCEPTED) return null
  if (s === null) return 0
  let l = s * o.armor
  ;((n.struck = o.id), n.strikes++, r === n && Dn(e, n, o))
  let a = r !== n && n.ultimate?.target === o.id,
    c = damageAndFlash(e, o, l, a),
    i = e.rules.solo,
    m = i && r === n && n.ranged && n.action?.id === 'attack',
    k = m ? l * i.rangedBasicEnergy : l,
    p = r === n && i && n.secondary ? nn(n, k) : k
  if (((n.energy = clamp(n.energy + p / e.rules.energyPerFill)), o.poiseLimit <= 0 || a)) return c
  if (e.rules.strainWhileStunned || o.stun <= 0) {
    let y = m ? l * i.rangedBasicPoise : l
    o.poise += y / o.poiseLimit
  }
  return (o.poise < 1 || e.result || (e.stagger(o), (o.poise = 0)), c)
}
function Pe(e, n, t, o = null) {
  e.attackMarker(n, o, 'bolt')
  let r = currentTarget(e, n),
    s = r?.armor ?? 1,
    l = B(e, n, t, r, n)
  return l === null
    ? {
        ...P(e, n, 0, s),
        intercepted: !0,
      }
    : P(e, n, l, s)
}
function landedStrike(e, n, t, o, r, s, l, a) {
  return resolveStrike(e, n, t, o, r, s, l, a) === !0
}
function resolveStrike(e, n, t, o, r = 'hit', s = 1.46, l, a = n) {
  e.attackMarker(n, o, r, a)
  let c = currentTarget(e, a)
  if (e.result || !c) return !1
  let i = relativeHeight(a, c) - a.y
  if (distanceXZ(a, c) > e.reach(c, a, o)) return !1
  let m = a.airJump || (l?.antiAir && i > 0) || (l?.aerialShot && i < 0)
  if (Math.abs(i) > (m ? 4.65 : 2.65)) return !1
  let k = c.armor,
    p = B(e, n, t, c, a)
  if (p === null) return INTERCEPTED
  let y = yawTo(c, a),
    x = r === 'heavy',
    M = n.action?.beat ?? n.action?.next,
    w = P(e, n, p, k, M, l),
    W =
      x && w?.technique && p > 0
        ? {
            ...w,
            impactPower: p,
          }
        : w
  return (
    e.emit(r, n, c.x + 0.36 * sinAngle(y), relativeHeight(n, c) + s, c.z + 0.36 * cosAngle(y), W),
    e.flashes.set(c, x ? 0.54 : 0.32),
    applyRecoil(e, c, x ? 0.31 : 0.18, x ? 0.8 : 0.32),
    a === n && (p > 0 || !l?.hitStop) && applyHitstop(e, n, l?.hitStop ?? (x ? 0.046 : 0.022), c),
    !0
  )
}
function executeParry(e, n, t = null, o = !1) {
  let r = equippedWeapon(e, n),
    s = n.clock - n.action.start,
    l = e.rules.perfectWindows?.[n.weapon] ?? r.moves.get('guard').perfect,
    a = o || (!!l && s <= l)
  ;(t && e.interrupt(t, a ? 1.65 : 1.23),
    (n.immune = n.clock + 0.73),
    r.moves.get('counter').begin(e, n, {
      perfect: a,
    }),
    e.emit('parry', n, n.x, 1.23, n.z, {
      perfect: a,
      weapon: n.weapon,
    }),
    (n.energy = clamp(n.energy + (a ? 0.28 : 0.17))),
    applyHitstop(e, n, 0.064, t))
}
var Bn = 0.36
function Fn(e, n, t, o) {
  let r = t ?? currentTarget(e, n)
  ;(r && (n.yaw = yawTo(n, r)),
    (n.action = {
      id: 'hurt',
      start: n.clock,
      length: Bn,
      y: n.y,
      knockback: o,
    }),
    (n.combo = 0),
    (n.air = 0),
    (n.airJump = null))
}
function hurtFighter(e, n, t, o = null, r = 5.1, s = 0) {
  ;(e.flashes.set(n, 1),
    (n.immune = n.clock + e.rules.hurtImmunity),
    e.rules.stagger && Fn(e, n, o, r),
    e.emit('hurt', n, n.x, 1, n.z),
    e.harm(n, t),
    !(e.result || !n.alive) &&
      (s && (n.air = n.clock + s),
      e.rules.stagger &&
        equippedWeapon(e, n).moves.get('hurt').begin?.(e, n, {
          power: t,
        })))
}
function Nn(e, n, t) {
  let o = e.rules.evade,
    r = n.action
  if (!o || !r || r.evaded || t < o.power) return !1
  let s = n.clock - r.start
  return o.moves.includes(r.id) && s < o.within - 1e-9
}
function rewardEvade(e, n) {
  let { heal: t, refund: o, energy: r } = e.rules.evade,
    { id: s } = n.action
  if (((n.action.evaded = !0), r && (n.energy = clamp(n.energy + r)), t && e.heal(n, t), n.mobility))
    return reduceMobilityCooldown(n, o)
  for (let { cooldown: l } of Object.values(n.decks)) l[s] > n.clock && (l[s] = Math.max(n.clock, l[s] - o))
}
var inParryWindow = (e, n) =>
  n.alive && n.action?.id === 'guard' && n.clock - n.action.start <= e.rules.parryWindow
function classifyIncomingHit(e, n, t) {
  let { power: o = 0, parry: r = !1, unavoidable: s = !1, clearance: l = null } = t
  if (!n.alive) return 'down'
  let a = r && inParryWindow(e, n)
  if (s) {
    if (n.action?.id === 'hurt') return 'immune'
  } else if (!a && isImmune(n)) return Nn(e, n, o) ? 'evaded' : 'immune'
  return l !== null && n.y >= l ? 'cleared' : a ? 'parried' : 'hurt'
}
function resolveIncomingHit(e, n, t) {
  let { power: o, source: r = null, perfect: s = !1 } = t,
    l = classifyIncomingHit(e, n, t)
  return (
    l === 'evaded'
      ? rewardEvade(e, n)
      : l === 'parried'
        ? executeParry(e, n, r, s)
        : l === 'hurt' && hurtFighter(e, n, o, r, t.knockback, t.launch),
    l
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
  we as R,
  applyHitstop,
  canStagger,
  applyRecoil,
  addPoiseDamage,
  damageAndFlash,
  Wn as X,
  He as Y,
  INTERCEPTED,
  Oe as _,
  Pe as $,
  landedStrike as aa,
  resolveStrike as ba,
  executeParry as ca,
  hurtFighter as da,
  rewardEvade as ea,
  inParryWindow as fa,
  classifyIncomingHit as ga,
  resolveIncomingHit as ha,
}
