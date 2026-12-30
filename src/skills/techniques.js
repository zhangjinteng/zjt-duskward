/** @import * as Sk from "./combat.ts" */
// 根据动作阶段检查起跳、滞空、俯冲和落地条件，衔接窗口与角色朝向共同决定下一步动作。
import { validateMove, indexMoves, advanceCues } from '../combat/actions.ts'
import {
  a as Pn,
  b as V,
  c as et,
  d as st,
  e as Rt,
  f as ht,
  g as Ut,
  h as Q,
  i as yt,
  j as xt,
  k as At,
  l as Zt,
  n as Kt,
  o as Jt,
  p as Nt,
  q as Xt,
  r as Vt,
  s as tn,
  t as nn,
  u as on,
  w as $n,
} from './attack-preview.js'
import {
  $ as resolveBolt,
  moveWithinArena,
  turnTowards,
  separateFromSolids,
  currentTarget,
  aimPoint,
  setAnimationClip,
  advanceLoopingClip,
  R as hitMultiplier,
  applyHitstop,
  applyRecoil,
  addPoiseDamage,
  Y as finisherPayload,
  a as PI,
  aa as landedStrike,
  b as TAU,
  ba as resolveStrike,
  sinAngle,
  cosAngle,
  atan2Angle,
  expScalar,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  easeOutCubic,
  hasMovement,
  directionYaw,
  emitAfterimage,
  distanceXZ,
  yawTo,
  relativeHeight,
} from '../combat/unit.js'
import {
  tempest,
  drawcut,
  sweep,
  starfall,
  h as B,
  lastLight,
  undertow,
  nodachiSkills,
  gunnerSkills,
  weaponRegistry,
} from '../config/rules.js'
var /** @type {(keyof Sk.WeaponDefinition)[]} */ Ho = [
    'id',
    'name',
    'moves',
    'idle',
    'hit',
    'death',
    'stock',
    'flight',
    'ultimate',
    'roam',
    'victory',
    'airPose',
    'demo',
    'motion',
  ],
  Io = ['attack', 'guard', 'dash', 'roll', 'ult'],
  Do = ['hurt', 'counter'],
  Fo = 'ult',
  Qo = ['run', 'guard', 'dodge', 'attack'],
  Ro = Object.freeze({
    opens: !1,
    holds: 0,
    recoil: 0,
    dashAfter: null,
    crosses: null,
    punish: null,
    follow: null,
  })
/** @param {Sk.Weapon} o @param {Sk.WeaponDefinition['moves'][number]} n */
function Uo(o, n) {
  if (n.id !== Fo) {
    if (!n.step) throw new TypeError(`Weapon ${o} has no step for ${n.id}`)
    if (!n.begin && n.id !== 'hurt') throw new TypeError(`Weapon ${o} cannot begin ${n.id}`)
  }
}
/** @template {Sk.WeaponDefinition} T @param {T} o */
function sn(o) {
  for (let c of Ho) if (o[c] == null) throw new TypeError(`Weapon ${o.id ?? '?'} is missing ${c}`)
  let moves = indexMoves('Weapon ' + o.id, o.moves)
  for (let c of Io) if (!moves.has(c)) throw new TypeError(`Weapon ${o.id} is missing the ${c} skill`)
  for (let c of Do)
    if (!moves.get(c)?.reaction) throw new TypeError(`Weapon ${o.id} is missing its ${c} reaction`)
  for (let c of moves.values()) Uo(o.id, c)
  if (!o.demo.combo?.cues?.length) throw new TypeError(`Weapon ${o.id} is missing its combo demo`)
  let { gait = null, fall, air, squaresUp = !1 } = o.motion
  if (!fall?.clip || !air?.length) throw new TypeError(`Weapon ${o.id} is missing its fall pose or air clips`)
  let motion = Object.freeze({
    gait,
    fall,
    air: new Set([fall.clip, ...air]),
    squaresUp,
  })
  for (let c of Qo) if (!o.stock[c]) throw new TypeError(`Weapon ${o.id} is missing its stock ${c} clip`)
  return Object.freeze({
    ranged: !1,
    buffered: !0,
    afterImages: !0,
    starter: !1,
    ...o,
    tactics: Object.freeze({
      ...Ro,
      ...o.tactics,
    }),
    moves,
    skills: /** @type {readonly (T['moves'][number] & import('../../types/index.ts').BookSkill)[]} */ (Object.freeze(o.moves.filter((move) => !move.reaction))),
    motion,
  })
}
/**
 * @template {Sk.CompiledWeapon} T
 * @param {readonly T[]} o
 * @param {import('../../types/index.ts').CombatRegistry['pairing'] | null} [pairing]
 */
function ia(o, pairing = null) {
  /** @type {Map<Sk.Weapon, T>} */
  let map = new Map()
  for (let a of o) {
    if (map.has(a.id)) throw new RangeError('Weapon defined twice: ' + a.id)
    map.set(a.id, a)
  }
  for (let a of Object.keys(pairing?.duos ?? {}))
    for (let r of a.split('+')) if (!/** @type {ReadonlyMap<string,T>} */ (map).has(r)) throw new RangeError(`Duo ${a} names an unknown weapon`)
  let set = new Set(o.flatMap((a) => [...a.motion.air])),
    map2 = new Map(
      o.map(({ id: a, motion }) => [
        a,
        Object.freeze({
          ...motion,
          air: set,
        }),
      ]),
    )
  return Object.freeze({
    weapons: map,
    pairing,
    motions: map2,
  })
}
var Zo = ['fwd', 'fl', 'l', 'bl', 'bwd', 'br', 'r', 'fr'],
  angle = Math.PI / 4,
  Yn = 2,
  Ko = 6,
  Bn = 3,
  Jo = 5,
  xn = 0.05
/** @param {Sk.GaitSetup} options */
function an({
  idle,
  upper = [],
  walk,
  jog,
  lateral = [],
  retreat = [],
  sprint,
  shift,
  freeSprint = !1,
}) {
  let /** @type {Sk.Track[]} */ tracks = [],
    /** @type {(cycle: Sk.Cycle) => number} */
    p = ([clip, seconds, y, plant]) =>
      tracks.push({
        clip,
        seconds,
        span: seconds * y,
        plant,
      }) - 1,
    /** @type {(cycles: Sk.Cycles) => number[]} */
    f = (k) =>
      Zo.map((m) => {
        if (!k[m]) throw new Error('Gait is missing the ' + m + ' cycle')
        return p(k[m])
      }),
    u = /** @type {Sk.Gait} */ ({
      idle,
      upper: new Set(upper),
      walk: f(walk),
      jog: f(jog),
      lateral: lateral.map(p),
      retreat: retreat.map(p),
      sprint: p(sprint),
      shift,
      freeSprint,
      tracks,
    })
  return ((u.clips = [idle, ...new Set(tracks.map((track) => track.clip))]), (u.ground = new Set(u.clips)), Object.freeze(u))
}
/** @param {Sk.Gait} gait */
function No(gait) {
  return {
    gait,
    phase: 0,
    weight: 0,
    yaw: 0,
    idle: gait.idle,
    full: !1,
    tracks: gait.tracks.map((track) => ({
      ...track,
      weight: 0,
      time: 0,
    })),
    targets: new Float32Array(gait.tracks.length),
  }
}
/** @type {(speed: number, range: readonly number[]) => number} */
var Ct = (o, [n, t]) => smoothStep01((o - n) / t)
/** @param {Sk.Gait} o @param {Float32Array} n @param {number} t @param {number} e @param {number} s @param {boolean} a @param {number} r */
function Hn(o, n, t, e, s, a, r) {
  let c = t === Yn || t === Ko,
    { shift } = o,
    i = t === 0 && a ? Ct(s, shift.sprint) : 0,
    p = Ct(s, c ? shift.strafe : shift.jog),
    f = c ? r : 0,
    u = o.retreat.length && (t === Bn || t === Jo) ? Ct(s, /** @type {readonly number[]} */ (shift.retreat)) : 0
  ;((n[o.walk[t]] += e * (1 - p)),
    (n[o.jog[t]] += e * p * (1 - i - f - u)),
    i && (n[o.sprint] += e * i),
    f && (n[o.lateral[t === Yn ? 0 : 1]] += e * p * f),
    u && (n[o.retreat[t === Bn ? 0 : 1]] += e * p * u))
}
/** @param {Sk.Walking} o @param {Sk.Gait | null | undefined} n @returns {n is Sk.Gait} */
function Xo(o, n) {
  return !n || o.y > 0.001 || o.strideOrigin?.planted
    ? !1
    : !!o.stride || n.ground.has(o.clip) || n.upper.has(o.clip)
}
/** @param {Sk.Walking} o @param {Sk.FootState} n @param {Pick<Sk.Motion, "air" | "fall">} motion @param {number} s */
function Vo(o, n, { fall, air }, s) {
  if (air.has(o.clip)) return null
  let a = (n.legs ??= {
      full: !1,
      weight: 1,
      tracks: [
        {
          clip: null,
          time: 0,
          weight: 1,
        },
      ],
    }),
    [r] = a.tracks
  return (
    o.footwork !== a || r.clip !== fall.clip
      ? ((r.clip = fall.clip), (r.time = fall.hold ?? 0))
      : fall.hold == null && (r.time += s),
    a
  )
}
/** @param {Sk.Walking} actor @param {Sk.FootState} n @param {import("../../types/index.ts").MovementSet | null} t @param {Sk.PlanarPoint & {yaw:number}} e @param {number} s @param {{aim?: number | null, sprint?: boolean, held?: boolean}} [options] */
function te(actor, n, t, e, s, { aim = null, sprint = !1, held = !1 } = {}) {
  if (((n.stepped = !1), t && !held && actor.y > xn)) return ((actor.footwork = Vo(actor, n, /** @type {NonNullable<typeof t>} */ (t), s)), !1)
  let gait = /** @type {Sk.Gait | null | undefined} */ (t?.gait)
  if (held || !Xo(actor, gait)) return ((actor.footwork = null), !1)
  n.footwork?.gait !== gait && (n.footwork = No(gait))
  let footwork = /** @type {ReturnType<typeof No>} */ (n.footwork),
    p = gait.upper.has(actor.clip)
  if (actor.footwork !== footwork) {
    ;((footwork.phase = 0), (footwork.weight = 0), (footwork.yaw = actor.displayYaw ?? e.yaw))
    for (let track of footwork.tracks) track.weight = 0
  }
  ;((actor.footwork = footwork), (footwork.full = !p))
  let f = shortestAngleDelta(footwork.yaw, p && aim != null ? aim : actor.yaw),
    u = s * (p ? 15 : 8.4),
    fraction = clamp(f, -u, u)
  ;((footwork.yaw += fraction), (actor.displayYaw = footwork.yaw))
  let position = actor.strideOrigin ?? e,
    y = actor.x - position.x,
    b = actor.z - position.z,
    M = Math.min(7.2, lengthXZ(y, b) / s),
    fraction2 = clamp((Math.abs(fraction) / s - 0.32) * 0.34, 0, 1.55),
    D = M < 0.08 && fraction2 > 0,
    P = D ? fraction2 : M,
    to2 = D ? 0.48 * smoothStep01(fraction2 / 0.76) : smoothStep01(M / 1.33)
  if (
    ((footwork.weight = lerp(footwork.weight, to2, 1 - expScalar(-s * (to2 > footwork.weight ? 39 : 21)))),
    to2 === 0 && footwork.weight < 0.002 && (footwork.weight = 0),
    P < 0.08)
  )
    return !0
  let vt = D ? Math.sign(fraction) * 2 : shortestAngleDelta(footwork.yaw, atan2Angle(y, b)) / angle,
    Gt = Math.floor(vt),
    gt = vt - Gt,
    $t = (Gt + 8) % 8,
    wn = ($t + 1) % 8,
    Lt = sinAngle((1 - gt) * angle),
    Yt = sinAngle(gt * angle),
    { targets } = footwork
  targets.fill(0)
  let An = (sprint || gait.freeSprint) && !p,
    { shift } = gait,
    Ht = gait.lateral.length ? Ct(P, /** @type {readonly number[]} */ (shift.lateral)) : 0
  ;(Ht && shift.lateralYaw && (Ht *= Ct(Math.abs(vt) * angle, shift.lateralYaw)),
    Hn(gait, targets, $t, Lt / (Lt + Yt), P, An, Ht),
    Hn(gait, targets, wn, Yt / (Lt + Yt), P, An, Ht))
  let hn = 0,
    On = 0,
    fraction3 = 1 - expScalar(-s * 40)
  for (let index = 0; index < footwork.tracks.length; index++) {
    let track2 = footwork.tracks[index]
    ;((track2.weight = lerp(track2.weight, targets[index], fraction3)),
      track2.weight < 5e-4 && (track2.weight = 0),
      (hn += track2.weight),
      (On += track2.weight * track2.span))
  }
  let phase = footwork.phase,
    Bo = ((P * hn) / Math.max(0.01, On)) * ((Lt + Yt) / sinAngle(angle))
  footwork.phase += s * clamp(Bo, 0.87, 2.65)
  for (let track3 of footwork.tracks) track3.weight && ((track3.weight /= hn), (track3.time = ((footwork.phase + track3.plant) % 1) * track3.seconds))
  return (
    (n.stepped =
      !D &&
      !actor.dashing &&
      footwork.weight > 0.45 &&
      Math.floor((phase + 0.095) * 2) !== Math.floor((footwork.phase + 0.095) * 2)),
    !0
  )
}
/** @type {typeof te} */
function _a(o, n, t, e, s, a) {
  let r = te(o, n, t, e, s, a)
  return (r || (o.displayYaw = void 0), r)
}
/** @param {number} o @param {Sk.WalkPlan} options */
function ne(o, { seconds, distanceMm }) {
  let e = 0,
    s = distanceMm.length - 1
  for (; s - e > 1;) {
    let r = (s + e) >> 1
    distanceMm[r] <= o ? (e = r) : (s = r)
  }
  let a = (o - distanceMm[e]) / (distanceMm[s] - distanceMm[e])
  return (seconds * (e + a)) / (distanceMm.length - 1)
}
/** @param {Partial<Sk.Pivot>} position @param {Sk.PivotPlan | undefined} n @param {Sk.Walking} position2 @param {Sk.WalkClock | undefined} e */
function oe(position, n, position2, e) {
  let cast = /** @type {Sk.PivotCast | null | undefined} */ (e?.cast)
  if (!n || cast?.key !== n.move || position2.clip !== n.clip) return null
  ;((position.entry = cast.index === 0), (position.recovery = cast.index === cast.sweeps), (position.time = position2.time))
  let fraction = clamp(1 - (cast.follow - /** @type {Sk.WalkClock} */ (e).clock) / n.seconds),
    r = fraction > 0.5,
    position3 = position.recovery || (!position.entry && r) ? cast.to : cast.from,
    l = position3.x - position2.x,
    i = position3.z - position2.z,
    p = cosAngle(/** @type {number} */ (position2.displayYaw)),
    f = sinAngle(/** @type {number} */ (position2.displayYaw))
  if (((position.x = p * l - f * i), (position.z = f * l + p * i), position.recovery)) return position
  if (position.entry) {
    let D = cast.to.x - cast.from.x,
      P = cast.to.z - cast.from.z
    return ((position.reach = f * D + p * P), (position.endX = position.x + p * D - f * P), (position.endZ = position.z + position.reach), position)
  }
  position.yaw = cast.yaw + (r ? cast.turn : 0) - /** @type {number} */ (position2.displayYaw)
  let distance = lengthXZ(cast.stride, cast.turn * 0.6),
    k = Math.sqrt(clamp(distance / n.maxStride)) * smoothStep01(distance / 0.45),
    m = n.support * (1.7 - 0.7 * k),
    y = Math.min(fraction, 1 - fraction) * n.seconds,
    fraction2 = clamp((y - m) / (n.seconds - 2 * m)),
    M = 4 * fraction2 * (1 - fraction2)
  ;((position.plant = 1 - smoothStep01(fraction2 / 0.28)), (position.orbit = 1 - M * k))
  let C = y / m
  return (
    (position.load = r ? n.compression * k * smoothStep01(C / 0.55) * smoothStep01((1 - C) / 0.45) : 0),
    (position2.y = n.height * k * M),
    (position.tuck = n.tuck * k * M * M),
    position
  )
}
/** @param {Sk.WalkPlan | null | undefined} o */
function fa(o) {
  if (!o) return null
  let n = /** @type {number} */ (o.distanceMm.at(-1)),
    t = {
      clip: o.left,
      weight: 1,
      time: 0,
    },
    footwork = {
      idle: o.idle,
      full: !0,
      weight: 0,
      tracks: [t],
    },
    s = {},
    /** @type {number} */
    a,
    /** @type {number} */
    r,
    /** @type {number} */
    displayYaw,
    /** @type {number} */
    l,
    /** @type {boolean} */
    i
  return /** @param {Sk.Walking} actor @param {number | null} [f] @param {Sk.WalkClock} [u] */ (actor, f, u) => {
    ;(f == null && ((a = actor.x), (r = actor.z), (displayYaw = actor.yaw), (i = !1), (footwork.weight = 0), (f = 0)),
      actor.clip === o.clip
        ? (i || (l = o.start * n),
          (l = (l + 1e3 * lengthXZ(actor.x - a, actor.z - r)) % n),
          (actor.time = ne(l, o)),
          (i = !0))
        : (i = !1),
      (a = actor.x),
      (r = actor.z),
      (actor.footwork = null))
    let k = actor.clip === o.idle,
      m = shortestAngleDelta(displayYaw, actor.yaw),
      y = (k ? 5.4 : 14) * f,
      fraction = clamp(m, -y, y)
    if (((displayYaw += fraction), (actor.displayYaw = displayYaw), (actor.pivotStep = oe(s, o.pivot, actor, u)), !k)) {
      footwork.weight = 0
      return
    }
    if (
      (footwork.weight === 0 && Math.abs(m) > 0.18 && ((t.clip = m > 0 ? o.left : o.right), (t.time = 0)),
      footwork.weight || Math.abs(m) > 0.18)
    ) {
      t.time = Math.min(o.turnSeconds, t.time + f)
      let fraction2 = smoothStep01((Math.abs(m) - 0.02) / 0.94)
      ;((footwork.weight = Math.max(fraction2, footwork.weight - f * 2)), footwork.weight && (actor.footwork = footwork))
    }
  }
}
var ee = 'gun_atk_jumpshot_a_all',
  airAttack = et(ee),
  zn = 'gun_aerial_barrage',
  bn = 0.172,
  In = 0.222,
  se = 0.296,
  ae = 0.39,
  re = 0.11
/** @param {boolean} o @param {boolean} n @param {number} t @param {number} e */
function ce(o, n, t, e) {
  if (e < t) return n ? (bn * e) / t : bn
  let s = e - t
  return o ? Math.min(ae, se + s) : In - (In - bn) * smoothStep01(s / re)
}
/** @param {Sk.Attack} o @param {number} n @param {number} t @param {number} e @returns {[string, number]} */
function Dn(o, n, t, e) {
  return t <= xn
    ? [o.clip, e]
    : o.pulse == null
      ? [o.id === 'arc' ? zn : o.clip, e]
      : [airAttack, ce(o.pulse % 2 === 1, !o.settled, n, e)]
}
var rt = 28 / 30,
  I = 24 / 30,
  gait2 = an({
    idle: 'gun_idle',
    upper: ['gun_fire_l', 'gun_fire_r', 'gun_barrage'],
    walk: {
      fwd: ['gun_walk_fwd', rt, 1.67, 0],
      fl: ['gun_walk_fl', rt, 1.67, 0],
      l: ['gun_walk_l', rt, 1.3, 0],
      bl: ['gun_walk_bl', rt, 1.87, 0.025],
      bwd: ['gun_walk_bwd', rt, 1.87, 0.025],
      br: ['gun_walk_br', rt, 1.87, 0.025],
      r: ['gun_walk_r', rt, 1.3, 0],
      fr: ['gun_walk_fr', rt, 1.67, 0],
    },
    jog: {
      fwd: ['gun_jog_fwd', I, 4.32, 0.955],
      fl: ['gun_jog_fl', I, 4.32, 0.955],
      l: ['gun_jog_l', I, 2.79, 0.92],
      bl: ['gun_jog_bl', I, 3.67, 0.01],
      bwd: ['gun_back', I, 3.67, 0.01],
      br: ['gun_jog_br', I, 3.67, 0.01],
      r: ['gun_jog_r', I, 2.79, 0.92],
      fr: ['gun_jog_fr', I, 4.32, 0.955],
    },
    lateral: [
      ['gun_left', I, 4.32, 0.955],
      ['gun_right', I, 4.32, 0.955],
    ],
    retreat: [
      ['gun_jog_btl', I, 3.35, 0.974],
      ['gun_jog_btr', I, 3.35, 0.974],
    ],
    sprint: ['gun_run', 12 / 30, 6.32, 0.953],
    shift: {
      jog: [1.6, 1.85],
      strafe: [1.6, 1.05],
      sprint: [4.42, 1.53],
      lateral: [3.2, 1.03],
      retreat: [2.58, 0.96],
    },
  })
var radius = 4.4,
  cn = 0.1,
  bt = 1.5,
  Et = 1.72,
  le = 1.9
/** @param {Sk.Battle} o @param {Sk.Fighter} position @param {Sk.LiveUnit} position2 @param {number} e */
function ie(o, position, position2, e) {
  return (
    (position.stride = null),
    {
      center: tn(
        o,
        {
          x: position2.x,
          z: position2.z,
        },
        radius,
      ),
      count: e,
      angle: atan2Angle(position.z - position2.z, position.x - position2.x),
      from: {
        x: position.x,
        y: position.y,
        z: position.z,
      },
      startBoss: {
        x: position2.x,
        z: position2.z,
      },
      t: 0,
      shots: 0,
    }
  )
}
/** @param {ReturnType<typeof ie>} state @param {Sk.Fighter} origin */
function pe({ center, angle: angle2, from, t: time }, origin) {
  let fraction = easeOutCubic(time / 0.19),
    fraction2 = smoothStep01((time - cn) / (bt - cn)),
    fraction3 = smoothStep01((time - bt) / (Et - bt)),
    angle3 = angle2 - sinAngle(fraction2 * PI) * 0.44
  ;((origin.x = lerp(from.x, center.x + cosAngle(angle3) * radius, fraction)), (origin.z = lerp(from.z, center.z + sinAngle(angle3) * radius, fraction)))
  let i = 1.9 + 1.45 * sinAngle(PI * clamp(time / 1.22))
  ;((origin.y = lerp(from.y, i * (1 - fraction3), fraction)),
    (origin.yaw = yawTo(origin, center)),
    (origin.dashing = time < 0.18 || (time > bt && time < Et)),
    (origin.trail = 0),
    setAnimationClip(origin, 'gun_storm', time))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} n @param {ReturnType<typeof ie>} t @param {number} e @param {Sk.LiveUnit} position */
function de(battle, n, t, e, position) {
  let a = t.t,
    time = (t.t += e),
    { center, angle: angle2, startBoss, count } = t
  if (time < Et) {
    let fraction = smoothStep01(time / 0.28)
    battle.restrain(position, {
      x: lerp(startBoss.x, center.x, fraction),
      z: lerp(startBoss.z, center.z, fraction),
      time,
      reel: 0.34,
      lead: 0,
      cycle: 0.28,
    })
  }
  for (
    pe(t, n),
      a < cn &&
        time >= cn &&
        battle.emit('split', n, center.x, 0, center.z, {
          angle: angle2,
          radius,
        });
    t.shots < 18 && time >= 0.21 + t.shots * 0.075;
  ) {
    let f = t.shots++,
      u = Math.floor(f / 3),
      k = f % 3,
      m = finisherPayload(battle, n, position, t, 7, !1, f)
    battle.emit('bolt', n, position.x, 1.55, position.z, {
      ...m,
      skill: 'ult',
      count,
      hand: k ? null : u % 2 ? 'left' : 'right',
      crown: k ? u + (k === 2 ? 6 : 0) : null,
      index: f,
      finisher: f >= 15,
    })
  }
  if ((a < bt && time >= bt && battle.emit('dive', n, center.x, 0, center.z), a < Et && time >= Et)) {
    let f = finisherPayload(battle, n, position, t, 114 + 20 * (count - 1), !0, t.shots)
    battle.emit('finish', n, center.x, 0, center.z, {
      count,
      ...f,
    })
  }
  return time >= le
}
var ultimate = Object.freeze({
  begin: ie,
  advance: de,
})
var ln = [7, 8, 8, 14],
  Rn = [0.24, 0.296, 0.35, 0.404, 0.458, 0.525],
  _e = Object.freeze([
    'gun_skill_b_start',
    'gun_skill_b_loop',
    'gun_skill_b_fire',
    'gun_skill_b_end',
    'gun_skill_c_upperatk',
    'gun_skill_d_airspinatk_all',
  ]),
  [clip2, clip3, clip4, me, Zn, Kn] = _e.map(et),
  ft = Object.fromEntries(gunnerSkills.map((gunnerSkill) => [gunnerSkill.id, gunnerSkill])),
  qt = /** @param {number[]} o @param {number} n */ (o, n, t = n) =>
    o.map((e, index) => ({
      at: e,
      power: index + 1 === o.length ? t : n,
    })),
  Jn = /** @param {Sk.PlanarPoint} origin @param {Sk.PlanarPoint} target */ (origin, target) => 1 - 0.66 * smoothStep01((distanceXZ(origin, target) - 9.8) / 9)
/** @param {Sk.FirePlan & {links?:import("../../types/index.ts").ChainWindow}} plan @param {Sk.Attack} n @param {string} t @param {number} e */
function we({ links }, n, t, e) {
  return !links ||
    !links.into.includes(t) ||
    e < links.at ||
    e >= n.length ||
    (links.volley && (n.next < n.hits.length || (n.pulse != null && n.pulse !== 3))) ||
    e > /** @type {number} */ (links.until)
    ? 1
    : n.count + 1
}
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {string} t @param {Sk.Movement} e */
function Nn(o, origin, t, e, s = 1) {
  return {
    ...e,
    hits: (e.hits ?? []).map((a) => ({
      ...a,
    })),
    id: t,
    count: s,
    start: origin.clock,
    y: origin.y,
    dir: yawTo(origin, aimPoint(o, origin)),
    reach: 0,
    last: 0,
    echo: 0,
    next: 0,
  }
}
/** @param {Sk.PlanarPoint} position @param {number} angle2 */
function Xn(position, angle2) {
  let t = position.x * cosAngle(angle2) - position.z * sinAngle(angle2)
  return angle2 + (t > 0 ? -1 : 1) * PI * 0.5
}
/** @param {Sk.Fire} o @param {Sk.Battle} battle @param {Sk.Fighter} attacker @param {Sk.Attack} e @param {Sk.Hit} s @param {number} a */
function ke(o, battle, attacker, e, s, a) {
  let position = aimPoint(battle, attacker),
    decoy = !!e.decoy && a === 0,
    l = e.pulse ?? a,
    finisher = e.pulse == null ? a + 1 === e.hits.length : l === ln.length - 1,
    p = s.power * Jn(decoy ? /** @type {Sk.Echo} */ (e.decoy) : attacker, position) * hitMultiplier(battle, attacker, e),
    bolt = resolveBolt(battle, attacker, p)
  ;(battle.emit('bolt', attacker, position.x, relativeHeight(attacker, position) + 1.53, position.z, {
    ...bolt,
    skill: e.id,
    count: e.count,
    hand: l % 2 ? 'left' : 'right',
    index: l,
    finisher,
    decoy,
  }),
    finisher && !bolt?.intercepted && applyHitstop(battle, attacker, o.hitstop ?? 0.034))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.PlanarPoint} position @param {number} delta @param {number | null} s @param {number} a */
function Vn(battle, actor, position, delta, s, a) {
  let r = Math.min(1, lengthXZ(position.x, position.z))
  if (r < 0.03) {
    ;((actor.stride = null), s || advanceLoopingClip(actor, 'gun_idle', delta))
    return
  }
  let yaw = directionYaw(position),
    l = shortestAngleDelta(actor.yaw, yaw),
    i = Math.abs(l) < 0.9,
    clip = i ? 'gun_run' : Math.abs(l) > 2.28 ? 'gun_back' : l > 0 ? 'gun_left' : 'gun_right',
    f = r * (s || (i ? 6.12 : 4.86))
  if ((moveWithinArena(battle, actor, yaw, delta * f), a)) {
    actor.stride = null
    return
  }
  let u = (actor.stride ??= {
    clip,
    time: 0,
  })
  ;(u.clip !== clip && ((u.clip = clip), (u.time = 0)),
    (u.time += (delta * f) / (i ? 5.68 : 3.95)),
    s || setAnimationClip(actor, clip, u.time, !0))
}
/** @param {Sk.Fire} o @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.Attack} e @param {number} time */
function he(o, battle, unit, e, time) {
  let travel = e.travel,
    r = o.snap ? easeOutCubic(time / travel) : smoothStep01(time / travel)
  if ((moveWithinArena(battle, unit, e.dir, e.reach * (r - e.last)), (e.last = r), o.leap)) {
    let { rise, land, peak, snap } = o.leap,
      f = lerp(e.y, peak, snap ? easeOutCubic(time / rise) : smoothStep01(time / rise))
    ;((unit.y = f * (1 - smoothStep01(1 + (time - land) / 0.34))),
      time >= land && !e.landed && ((e.landed = !0), battle.emit('land', unit, unit.x, 0, unit.z)))
    return
  }
  ;((unit.dashing = !!o.dashing && time < travel),
    o.hop && (unit.y += o.hop * sinAngle(PI * r)),
    e.decoy &&
      ((e.decoy.opacity = 0.82 * (1 - smoothStep01((time - 0.32) / 0.23))),
      setAnimationClip(e.decoy, e.clip, time)),
    time >= e.echo && time < travel - 0.055 && (emitAfterimage(battle, unit), (e.echo += o.echoes ?? 0.065)))
}
/** @param {Sk.Fighter} o @param {Sk.Attack} n @param {number} t */
function to(o, n, t, e = 0.24) {
  n.y && ((n.lift ??= Math.max(0, n.y - o.y)), (o.y += n.lift * (1 - smoothStep01(t / e))))
}
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {number} t @param {Sk.Attack | null} [e] */
function no(o, origin, t, e = null, s = 0) {
  let a = e?.facing != null && s < e.travel * 0.62,
    r = a ? /** @type {Sk.Attack & {facing:number}} */ (e).facing : yawTo(origin, aimPoint(o, origin))
  origin.yaw += shortestAngleDelta(origin.yaw, r) * clamp(t * (a ? 44 : 32))
}
/** @param {Sk.Fire} o @param {Sk.Battle} n @param {Sk.Fighter} actor @param {Sk.Attack} e @param {number} s @param {Sk.PlanarPoint} a @param {number} r */
function ye(o, n, actor, e, s, a, r) {
  let c = actor.clock - e.start
  ;(to(actor, e, c, (e.cross && o.crossDescent) || void 0),
    !e.reach && o.strafe ? Vn(n, actor, a, s, o.strafe, r) : (actor.stride = null),
    setAnimationClip(actor, ...Dn(e, e.hits[0]?.at, actor.y, c)),
    e.reach && he(o, n, actor, e, c),
    no(n, actor, s, e, c),
    advanceCues(n, actor, e, e.hits, c, o.land))
}
/** @param {Sk.FirePlan} options */
function ut({ setup, quiet = !1, ...t }) {
  let e = validateMove({
    ...t,
    hits: t.data.hits ?? [],
    land: /** @param {Sk.Battle} s @param {Sk.Fighter} a @param {Sk.Attack} r @param {Sk.Hit} c @param {number} l @returns {void} */ (s, a, r, c, l) => ke(e, s, a, r, c, l),
    /** @param {Sk.Battle} battle @param {Sk.Fighter} fighter @param {import("../combat/runtime.ts").Trigger} details */
    begin(battle, fighter, { input, count, cross }) {
      let target = aimPoint(battle, fighter),
        action = fighter.action,
        action2 = Nn(battle, fighter, t.id, count > 1 && t.linked ? t.linked : t.data, count),
        steering = hasMovement(input),
        dir = action2.dir,
        direction = steering ? directionYaw(input) : Xn(fighter, dir),
        distance = distanceXZ(fighter, target)
      ;(setup?.(action2, {
        fighter,
        target,
        previous: action,
        count,
        cross,
        steering,
        toward: dir,
        direction,
        gap: distance,
      }),
        (fighter.action = action2),
        quiet || battle.emit(t.id, fighter, fighter.x, fighter.y + 0.05, fighter.z))
    },
    step: /** @param {Sk.Battle} s @param {Sk.Fighter} a @param {Sk.Attack} r @param {number} c @param {Sk.PlanarPoint} l @param {number} i @returns {void} */ (s, a, r, c, l, i) => ye(e, s, a, r, c, l, i),
    link: /** @param {Sk.Battle} s @param {Sk.Fighter} a @param {Sk.Attack} r @param {string} c @param {Sk.Weapon} l @param {number} i */ (s, a, r, c, l, i) => (l !== a.weapon ? Rt(r, t.switchAt, c, i) : we(/** @type {Sk.FirePlan & {links?:import("../../types/index.ts").ChainWindow}} */ (t), r, c, i)),
  })
  return e
}
var xe = ut({
    ...ft.attack,
    data: {
      length: 0.27,
      hits: qt([0.075], ln[0]),
    },
    linked: {
      length: 0.35,
      clip: 'gun_cross',
      travel: 0.29,
      hits: qt([0.07, 0.16], 12),
    },
    links: {
      at: 0.1,
      into: ['sky', 'arc', 'tempest', 'starfall'],
      volley: !0,
    },
    switchAt: 0.12,
    strafe: 3.48,
    crossDescent: 0.32,
    hitstop: 0.012,
    quiet: !0,
    setup(o, { fighter, previous, count, cross, direction }) {
      if (count > 1) {
        ;((o.dir = cross ? direction : /** @type {Sk.Attack} */ (previous).dir), (o.reach = 1.65), (fighter.combo = 2), (fighter.comboEnds = fighter.clock + 0.6))
        return
      }
      ;(fighter.clock > fighter.comboEnds && (fighter.combo = 0),
        (o.pulse = fighter.combo),
        (o.hits[0].power = ln[o.pulse]),
        (o.clip = o.pulse % 2 ? 'gun_fire_l' : 'gun_fire_r'),
        (o.settled = fighter.clip === airAttack),
        (fighter.combo = (o.pulse + 1) % ln.length),
        (fighter.comboEnds = fighter.clock + 0.6))
    },
  }),
  be = ut({
    ...ft.arc,
    data: {
      length: 0.9,
      clip: 'gun_barrage',
      travel: 0.78,
      hits: qt([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.735], 9, 22),
    },
    links: {
      at: 0.51,
      into: ['starfall', 'ult'],
    },
    switchAt: 0.4,
    strafe: 1.8,
    leap: {
      rise: 0.25,
      land: 0.8,
      peak: 3.95,
    },
    setup(o, { fighter, previous, count, cross, steering, direction }) {
      count < 2 ||
        !(/** @type {Sk.Attack} */ (previous).id === 'sky' || (cross && fighter.y > 0.45)) ||
        ((o.clip = 'gun_aerial_barrage'), (o.aerial = !0), (o.reach = 3.9), (o.dir = steering || cross ? direction : /** @type {Sk.Attack} */ (previous).dir))
    },
  }),
  ze = ut({
    ...ft.sky,
    data: {
      length: 1.09,
      clip: 'gun_rain',
      travel: 0.86,
      hits: qt([0.22, 0.34, 0.46, 0.58, 0.7, 0.82], 14, 32),
    },
    links: {
      at: 0.59,
      into: ['arc', 'ult'],
      until: 0.91,
    },
    switchAt: 0.46,
    leap: {
      rise: 0.48,
      land: 1.02,
      peak: 3.35,
      snap: !0,
    },
    setup(o, { fighter, direction }) {
      ;((o.dir = direction), (o.reach = 3.4), (fighter.air = 0))
    },
  }),
  ve = ut({
    ...ft.guard,
    data: {
      length: 0.6,
      clip: 'gun_decoy',
    },
  }),
  ge = ut({
    ...ft.dash,
    data: {
      length: 0.4,
      clip: 'gun_dash',
      travel: 0.29,
    },
    links: {
      at: 0.16,
      into: ['sky', 'arc', 'tempest'],
    },
    switchAt: 0.16,
    snap: !0,
    dashing: !0,
    echoes: 0.041,
    setup(o, { target, steering, toward, direction, gap }) {
      let r = !steering && (gap > 8 || !!target.shelter)
      ;((o.dir = r ? toward : direction),
        (o.facing = o.dir),
        (o.reach = Math.abs(shortestAngleDelta(toward, o.dir)) < 0.4 && gap > 3.4 ? Math.min(7.6, gap - 1.7) : 7))
    },
  }),
  Me = ut({
    ...ft.roll,
    data: {
      length: 0.55,
      travel: 0.44,
    },
    links: {
      at: 0.24,
      into: ['attack', 'sky', 'arc', 'tempest', 'starfall'],
    },
    switchAt: 0.24,
    dashing: !0,
    hop: 0.42,
    setup(o, { toward, direction }) {
      ;((o.dir = direction), (o.reach = 4.3))
      let e = shortestAngleDelta(toward, direction) > 0
      ;((o.clip = e ? 'gun_roll_l' : 'gun_roll_r'), (o.facing = direction + (e ? -1 : 1) * PI * 0.5))
    },
  }),
  oo = validateMove({
    ...ut({
      id: 'counter',
      data: {
        length: 0.56,
        clip: 'gun_burst',
        travel: 0.22,
        hits: qt([0.12, 0.26], 32),
      },
      links: {
        at: 0.27,
        into: ['sky', 'arc', 'tempest', 'starfall', 'ult'],
      },
      switchAt: 0.27,
      snap: !0,
      dashing: !0,
    }),
    reaction: /** @type {boolean} */ (!0),
    /** @param {Sk.Battle} o @param {Sk.Fighter} fighter @param {{perfect:boolean}} details */
    begin(o, fighter, { perfect }) {
      let action = /** @type {ReturnType<typeof Nn> & {clip:string,decoy:Sk.Echo}} */ (Nn(o, fighter, 'counter', oo.data))
      if (perfect) for (let hit of action.hits) hit.power = 56
      ;((action.dir = Xn(fighter, action.dir)),
        (action.reach = 3.45),
        (action.decoy = Vt(fighter)),
        (action.decoy.y = fighter.y),
        (action.decoy.opacity = 0.82),
        setAnimationClip(action.decoy, action.clip, 0),
        (fighter.action = action))
    },
  }),
  je = validateMove({
    id: 'hurt',
    reaction: /** @type {boolean} */ (!0),
    /** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Attack} t @param {number} e @returns {void} */
    step(battle, actor, t, e) {
      let time = actor.clock - t.start
      ;(to(actor, t, time),
        (actor.stride = null),
        setAnimationClip(actor, 'gun_hit', time),
        moveWithinArena(battle, actor, actor.yaw, -e * t.knockback * (1 - time / t.length)))
    },
  })
/** @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {number} t @param {boolean} e */
function Se(battle, origin, t, e) {
  let s = xt(battle, origin, tempest.id, t, e)
  ;((s.length = 1.19),
    (s.follow = !1),
    (s.reach = clamp(distanceXZ(origin, aimPoint(battle, origin)) - 2.5, 0, 5.4)),
    battle.emit('sky', origin, origin.x, origin.y + 0.08, origin.z))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} attacker @param {Sk.Attack} t @param {number} e @param {boolean} finisher */
function gn(battle, attacker, t, e, finisher) {
  let position = aimPoint(battle, attacker),
    r = t.next++,
    bolt = resolveBolt(battle, attacker, e * Jn(attacker, position))
  if (
    (bolt?.intercepted || (t.connected = !0),
    battle.emit('bolt', attacker, position.x, relativeHeight(attacker, position) + 1.57, position.z, {
      ...bolt,
      skill: t.id,
      hand: r % 2 ? 'left' : 'right',
      index: r,
      finisher,
      count: t.count,
    }),
    bolt?.intercepted || !finisher || battle.result)
  )
    return
  let l = t.grade === '完美'
  ;(applyRecoil(battle, position, l ? 0.38 : 0.21, l ? 0.94 : 0.45), applyHitstop(battle, attacker, l ? 0.058 : 0.026))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Attack} t @param {number} spin */
function Ae(battle, actor, t, spin) {
  if (
    (At(battle, actor, t, smoothStep01(spin / 0.53)),
    !t.next && spin >= 0.145 && gn(battle, actor, t, 32, !1),
    t.follow && spin >= tempest.apex && t.spin == null && ((t.spin = spin), (t.length = spin + 1.04), yt(battle, actor, t)),
    t.spin != null)
  ) {
    let s = spin - t.spin
    for (
      setAnimationClip(actor, Kn, s <= 0.62 ? s * 1.25 : 0.775 + (s - 0.62) * 2.6),
        actor.y = (3.24 + 0.96 * smoothStep01(s / 0.27)) * (1 - smoothStep01((s - 0.37) / 0.27));
      !battle.result && s >= Rn[t.next - 1];
    ) {
      let a = t.next === Rn.length
      gn(battle, actor, t, a ? 23 : 9, a)
    }
  } else {
    let fraction = smoothStep01((spin - 0.13) / (tempest.apex - 0.13))
    ;((actor.y = (t.y + (3.24 - t.y) * fraction) * (1 - smoothStep01((spin - tempest.closes) / 0.33))),
      spin <= tempest.closes
        ? setAnimationClip(actor, Zn, Math.min(0.866, spin * 1.59))
        : setAnimationClip(actor, 'gun_jump', 0.38 + (spin - tempest.closes) * 0.88))
  }
  !t.landed && spin > tempest.closes && actor.y < 0.02 && ((t.landed = !0), battle.emit('land', actor, actor.x, 0, actor.z))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Charging} t @param {number} e */
function Oe(battle, actor, t, e) {
  if (t.release == null && !Nt(battle, actor, t, e, starfall)) {
    t.hold.releasedAt != null
      ? setAnimationClip(actor, clip2, 0.67 + e * 2)
      : e < 0.47
        ? setAnimationClip(actor, clip2, e * 2.3)
        : setAnimationClip(actor, clip3, e - 0.47, !0)
    return
  }
  t.next || (gn(battle, actor, t, 34 + 48 * t.power + (t.grade === '完美' ? 28 : 0), !0), Xt(battle, actor, t))
  let s = e - /** @type {number} */ (t.release),
    fraction = smoothStep01(s / 0.18)
  ;(moveWithinArena(battle, actor, t.dir, -(fraction - t.last) * (0.1 + 0.3 * t.power)),
    (t.last = fraction),
    s < 0.46
      ? setAnimationClip(actor, clip4, Math.max(0, s - 0.042) * 2.05)
      : setAnimationClip(actor, me, (s - 0.46) * 3.15))
}
var eo = validateMove({
    ...tempest,
    dives: {
      nodachi: 'sky',
    },
    begin: /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {import("../combat/runtime.ts").Trigger} details */ (o, n, { count, cross }) => Se(o, n, count, cross),
    /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Attack} t @param {number} e @returns {void} */
    step(o, n, t, e) {
      ;(turnTowards(n, aimPoint(o, n), e * 30), Ae(o, n, t, n.clock - t.start))
    },
    /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Attack} t @param {string} e @param {Sk.Weapon} s @param {number} a */
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null
        ? r
        : eo.dives[/** @type {keyof typeof eo.dives} */ (s)] === e && a >= 0.33 && n.y > 0.5
          ? st(t)
          : (t.spin == null ? a < 0.42 || t.follow : a < t.spin + 0.53)
            ? 0
            : st(t)
    },
    again: /** @param {Sk.Battle} o @param {Sk.Fighter} n */ (o, n) => Ut(n, tempest),
    timing: Zt(tempest),
  }),
  Ce = validateMove({
    ...starfall,
    begin: /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {import("../combat/runtime.ts").Trigger} details */ (o, n, { count, cross }) => Jt(n, xt(o, n, starfall.id, count, cross), starfall),
    /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Charging} t @param {number} e @returns {void} */
    step(o, n, t, e) {
      let s = n.clock - t.start
      ;(turnTowards(n, aimPoint(o, n), e * 30), (n.y = t.y * (1 - smoothStep01(s / 0.24))), Oe(o, n, t, s))
    },
    /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Attack} t @param {string} e @param {Sk.Weapon} s @param {number} a */
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null ? r : t.release == null || a < t.impact + 0.13 ? 0 : st(t)
    },
    timing: Kt(starfall),
  })
/** @param {Sk.Battle} o @param {Sk.Fighter} actor @param {number} t @param {Sk.PlanarPoint} e @param {number} s */
function Te(o, actor, t, e, s) {
  ;(Vn(o, actor, e, t, null, s), s && setAnimationClip(actor, 'gun_jump', 0.75 * (1 - s)), no(o, actor, t))
}
/** @param {Sk.Fighter} actor @param {{paired:boolean, left:boolean}} n @param {number} time */
function Ee(actor, n, time) {
  n.paired
    ? setAnimationClip(actor, 'gun_aerial_barrage', time)
    : time < 0.47
      ? setAnimationClip(actor, n.left ? 'gun_roll_l' : 'gun_roll_r', time)
      : setAnimationClip(actor, 'gun_jump', time)
}
var { id: qe, name, ranged } = /** @type {{id:"gunner", name:string, ranged:boolean}} */ (weaponRegistry.get('gunner')),
  fall2 = {
    clip: 'gun_jump',
    hold: 0.38,
  },
  Ia = sn({
    id: qe,
    name,
    starter: !0,
    moves: [xe, be, ze, ve, ge, Me, validateMove(ft.ult), eo, Ce, oo, je],
    ranged,
    idle: 'gun_idle',
    hit: 'gun_hit',
    traversal: {
      land: fall2.clip,
      landTime: fall2.hold,
      airAttack,
    },
    stock: {
      run: 'gun_run',
      guard: 'gun_cross',
      dodge: 'gun_roll_r',
      attack: 'gun_fire_r',
    },
    death: 'gun_die',
    flight: {
      boost: 1.64,
      ceiling: 3.85,
      duration: 0.75,
      burst: 0.36,
      travel: 3.65,
      lateral: !0,
    },
    motion: {
      gait: gait2,
      fall: fall2,
      air: [
        'gun_roll_l',
        'gun_roll_r',
        'gun_rain',
        'gun_storm',
        'gun_dash',
        'gun_decoy',
        'gun_hit',
        'gun_die',
        airAttack,
        zn,
        Zn,
        Kn,
      ],
    },
    ultimate,
    demo: {
      gap: 6,
      combo: {
        gap: 8.5,
        cues: [
          [0.25, 'roll'],
          [0.56, 'attack'],
          [0.81, 'sky'],
          [1.55, 'arc'],
          [2.25, 'ult'],
        ],
      },
      previews: {
        dash: {
          gap: 8.5,
        },
        ult: {
          gap: 4.4,
        },
        tempest: {
          cues: nn(tempest),
        },
        starfall: {
          cues: on(starfall),
        },
      },
    },
    roam: Te,
    airPose: Ee,
    victory: /** @param {Sk.Fighter} actor @param {number} time */ (actor, time) => setAnimationClip(actor, 'gun_idle', time, !0),
  })
/** @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {Sk.Attack} t @param {number} e @param {boolean} finisher */
function R(battle, origin, t, e, finisher, a = 14) {
  let target = aimPoint(battle, origin)
  if (distanceXZ(origin, target) > a) return !1
  let bolt = resolveBolt(battle, origin, e, a)
  if (
    (battle.emit('bolt', origin, target.x, relativeHeight(origin, target) + 1.55, target.z, {
      ...bolt,
      skill: t.id,
      hand: 'left',
      index: t.next,
      finisher,
      count: t.count,
    }),
    bolt?.intercepted)
  )
    return !1
  let l = t.grade === '完美' || !!t.perfect
  return (
    applyRecoil(battle, target, finisher ? 0.28 : 0.15, l ? 0.93 : finisher ? 0.64 : 0.29),
    applyHitstop(battle, origin, l ? 0.054 : finisher ? 0.034 : 0.014),
    !0
  )
}
var G = /** @param {string} o */ (o) => 'gun_sword_' + o,
  O = /** @param {string} o */ (o) => et(G(o))
var /** @type {"nodachi"} */ lt = 'nodachi',
  /** @type {"gunner"} */ Pt = 'gunner',
  /** @type {Sk.Weapon} */ pn = 'gun-sword',
  radius2 = 3.9,
  Z = 1.54,
  K = 1.8,
  Ge = 1.94,
  ct = 1.2,
  ro = 2.5,
  $e = [0, TAU / 3, -TAU / 3],
  Mn = {
    [lt]: [0.28, 0.52, 0.76, 1, 1.24],
    [Pt]: [0.21, 0.435, 0.66, 0.885, 1.11, 1.335],
  },
  so = [0.35, 0.25, 0.317, 0.25],
  co = [
    'attack_up_floor_to_air_02',
    'combo_attack_air_shoot_01',
    'combo_attack_air_02',
    'combo_attack_air_shoot_03',
    'combo_attack_air_shoot_04',
    'attack_air_to_floor_03_loop',
    'attack_air_to_floor_03_end',
  ],
  or = Object.freeze(co.map(G)),
  [Le, Ye, Be, He, Ie, De, Fe] = co.map(O),
  Qe = [
    {
      at: 0.21,
      cut: !0,
    },
    {
      at: 0.435,
      cut: !1,
    },
    {
      at: 0.66,
      cut: !0,
    },
    {
      at: 0.885,
      cut: !0,
    },
    {
      at: 1.11,
      cut: !1,
    },
    {
      at: 1.335,
      cut: !1,
    },
  ]
/** @param {Sk.Weapon | null} o */
function Re(o) {
  let [n, t] = o === lt ? [30, 36] : [24, 18],
    e = Qe.filter(({ at: s }) => !o || s < ct).map(({ at: s, cut }, index) => ({
      at: s,
      cut,
      index,
      member: 0,
      hand: 'left',
      power: cut ? n : t,
    }))
  return (
    o === Pt &&
      Mn[Pt].forEach((s, index) => {
        let r = ct + s / ro
        e.push({
          at: r,
          cut: !1,
          index,
          member: 0,
          hand: index % 2 ? 'left' : 'right',
          power: 9,
        })
      }),
    e
  )
}
/** @param {{weapon: Sk.Weapon}[]} o */
function Ue(o) {
  return o
    .flatMap(({ weapon }, index) => {
      let cut = weapon === lt
      return Mn[/** @type {keyof typeof Mn} */ (weapon)].map((s, index2) => ({
        at: s + (index ? 0 : 0.105),
        cut,
        index: index2,
        member: index,
        hand: index2 % 2 ? 'left' : 'right',
        power: cut ? 10.8 : 9,
      }))
    })
    .sort((n, t) => n.at - t.at)
}
/** @param {Sk.Fighter} o @param {Sk.Weapon} n */
function ao(o, n) {
  let t = Vt(o, n)
  return ((t.opacity = 0), t)
}
/** @param {Sk.Battle} o @param {Sk.Fighter} position @param {Sk.LiveUnit} position2 @param {number} e @param {number} marks */
function Ze(o, position, position2, e, marks) {
  let hybrid = position.weapon === pn || position.secondary === pn,
    partner = hybrid ? ((position.weapon === pn ? position.secondary : position.weapon) ?? null) : null,
    fusion = !hybrid || !!partner,
    echoes = hybrid ? [] : [ao(position, lt), ao(position, Pt)],
    info = fusion
      ? {
          count: e,
          marks,
          fusion,
        }
      : {
          count: e,
        }
  return (
    hybrid &&
      Object.assign(info, {
        hybrid,
        partner,
      }),
    (position.stride = null),
    {
      center: tn(
        o,
        {
          x: position2.x,
          z: position2.z,
        },
        radius2,
      ),
      echoes,
      sequence: hybrid ? Re(partner) : Ue([position, ...echoes]),
      count: e,
      marks,
      fusion,
      hybrid,
      partner,
      t: 0,
      next: 0,
      info,
      from: {
        x: position.x,
        y: position.y,
        z: position.z,
      },
      startBoss: {
        x: position2.x,
        z: position2.z,
      },
      angle: atan2Angle(position.z - position2.z, position.x - position2.x),
    }
  )
}
/** @param {ReturnType<typeof Ze>} state @param {Sk.Echo | Sk.Fighter} origin */
function Ke({ center, from, angle: angle2, t: e, partner }, origin) {
  let fraction = smoothStep01(e / 0.21),
    c = smoothStep01((e - 0.24) / 0.2) - smoothStep01((e - 0.47) / 0.19),
    fraction2 = smoothStep01((e - 0.91) / 0.26),
    fraction3 = clamp((e - Z) / (K - Z)),
    p = partner === Pt && e >= ct,
    f = 1.12 * smoothStep01((e - 0.22) / 0.36) - 2.4 * smoothStep01((e - 0.55) / 0.46),
    angle3 = angle2 + f + 1.28 * smoothStep01((e - 0.98) / 0.7) + (p ? 0.95 * smoothStep01((e - ct) / 0.6) : 0),
    to2 = p ? 3.4 : 1.42,
    m = lerp(lerp(1.42, radius2, c + fraction2), to2, smoothStep01(fraction3)),
    y = p ? 0.42 : partner === lt ? 2.1 : 1.44,
    b = 1.02 * smoothStep01((e - 0.15) / 0.21) + 1.18 * c + 1.54 * fraction2 + y * smoothStep01((e - 1.26) / 0.28)
  ;((origin.x = lerp(from.x, center.x + cosAngle(angle3) * m, fraction)),
    (origin.z = lerp(from.z, center.z + sinAngle(angle3) * m, fraction)),
    (origin.y = lerp(from.y, b * (1 - fraction3 * fraction3), fraction)),
    (origin.yaw = yawTo(origin, center)),
    (origin.opacity = 1),
    (origin.dashing = e < 0.21 || (e > 0.47 && e < 0.66) || (e >= Z && e < K)))
  let M = !p && e >= 1.41 && e < K
  origin.trail = (e > 0.1 && e < 0.31) || (e >= 0.57 && e < 0.96) || M ? 1 : 0
  let pitch = atan2Angle(origin.y, m)
  e < 0.31
    ? setAnimationClip(origin, Le, e * 1.29)
    : e < 0.53
      ? setAnimationClip(origin, Ye, (e - 0.31) * 1.2, !1, pitch)
      : e < 0.96
        ? setAnimationClip(origin, Be, e < 0.66 ? (e - 0.53) * 2.2 : 0.286 + (e - 0.66) * 0.8)
        : e < ct
          ? setAnimationClip(origin, He, 0.35 + (e - 1.11) * 1.6, !1, pitch)
          : p
            ? setAnimationClip(origin, 'gun_storm', (e - ct) * ro, !1, pitch)
            : partner === lt
              ? e < 1.4
                ? setAnimationClip(origin, 'attack_air_to_floor_02_start', (e - ct) * 1.33)
                : e < 1.725
                  ? setAnimationClip(origin, 'attack_air_to_floor_02_loop', e - 1.4)
                  : setAnimationClip(origin, 'attack_air_to_floor_02_end', e - 1.725)
              : e < 1.41
                ? setAnimationClip(origin, Ie, 0.4 + (e - 1.335) * 1.8, !1, pitch)
                : e < 1.63
                  ? setAnimationClip(origin, De, (e - 1.41) * 1.21)
                  : setAnimationClip(origin, Fe, (e - 1.63) * 1.85)
}
/** @param {ReturnType<typeof Ze> & Pick<import("../combat/runtime.ts").Ultimate, "staging">} o @param {Sk.Echo | Sk.Fighter} actor @param {number} t */
function Je(o, actor, t) {
  let { center, from, t: a } = o
  if (o.hybrid) {
    ;(Ke(o, actor), (actor.shown = a < ct || !o.partner ? pn : o.partner))
    return
  }
  let time = a - (t ? 0 : 0.105),
    c = actor.weapon === lt,
    fraction = smoothStep01((a - (t ? 0.06 : 0)) / 0.16),
    fraction2 = smoothStep01((a - 1.39) / (Z - 1.39)),
    fraction3 = clamp((a - Z) / (K - Z)),
    angle2 = o.angle + $e[t],
    from2 = radius2,
    k
  if (c) {
    let fraction4 = clamp(Math.round((time - 0.28) / 0.24), 0, 4),
      y = time - Mn[lt][fraction4],
      b = smoothStep01((y + 0.078) / 0.156),
      M = sinAngle(PI * b)
    ;((angle2 += (fraction4 + b) * TAU * 0.4),
      (from2 -= 3.25 * M),
      (k = 2.35 - 0.86 * M + 1.55 * fraction2),
      (actor.dashing = Math.abs(y) < 0.078 || (a >= Z && a < K)),
      (actor.trail = a < K ? 1 : 0),
      a < 1.44
        ? setAnimationClip(actor, V[fraction4 % V.length], so[fraction4 % so.length] + y)
        : a < 1.74
          ? setAnimationClip(actor, 'attack_air_to_floor_02_loop', a - 1.44)
          : setAnimationClip(actor, 'attack_air_to_floor_02_end', a - 1.74))
  } else {
    let m = smoothStep01((a - 0.12) / 1.44)
    ;((angle2 -= t ? (o.staging?.echoSweep ?? 1.88) * m : 1.25 * sinAngle(PI * m)),
      (k = 2.3 + 1.22 * sinAngle(PI * clamp(time / 1.42)) + 0.8 * fraction2),
      (actor.dashing = a < 0.18),
      (actor.trail = 0),
      setAnimationClip(actor, 'gun_storm', time))
  }
  if (
    ((from2 = lerp(from2, c ? 1.54 : 3.4, smoothStep01(fraction3))),
    (actor.x = lerp(from.x, center.x + cosAngle(angle2) * from2, fraction)),
    (actor.z = lerp(from.z, center.z + sinAngle(angle2) * from2, fraction)),
    (actor.y = lerp(from.y, k * (1 - fraction3 * fraction3), fraction)),
    (actor.yaw = yawTo(actor, center)),
    c && o.staging)
  ) {
    let m = smoothStep01((a - 1.24) / 0.19) * (1 - smoothStep01((a - Z) / 0.24))
    actor.yaw += /** @type {{bladeWindup:number}} */ (o.staging).bladeWindup * m
  }
  actor.opacity = t ? smoothStep01((a - 0.06) / 0.07) * (1 - smoothStep01((a - K) / 0.13)) : 1
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} n @param {ReturnType<typeof Ze>} t @param {number} e @param {Sk.LiveUnit} position */
function Ne(battle, n, t, e, position) {
  let a = t.t,
    time = (t.t += e),
    { center, angle: angle2, startBoss, sequence, count, marks, info } = t,
    m = [n, ...t.echoes]
  if (time < K) {
    let fraction = easeOutCubic(time / 0.27)
    battle.restrain(position, {
      x: lerp(startBoss.x, center.x, fraction),
      z: lerp(startBoss.z, center.z, fraction),
      time,
      reel: 0.35,
      lead: 0,
      cycle: 0.25,
    })
  }
  for (
    m.forEach((y, index) => Je(t, y, index)),
      !t.hybrid &&
        a < 0.06 &&
        time >= 0.06 &&
        battle.emit('split', n, center.x, 0, center.z, {
          ...info,
          angle: angle2,
          radius: radius2,
        });
    t.next < sequence.length && time >= sequence[t.next].at;
  ) {
    let { member, index, hand, cut, power } = sequence[t.next++],
      P = finisherPayload(battle, m[member], position, t, power, !1, index)
    cut
      ? battle.emit('cut', n, position.x, 1.54, position.z, {
          ...info,
          ...P,
          echo: member,
        })
      : battle.emit('bolt', n, position.x, 1.55, position.z, {
          ...info,
          ...P,
          echo: member,
          skill: 'ult',
          hand,
          index,
          finisher: index === 5,
        })
  }
  if ((a < Z && time >= Z && battle.emit('dive', n, center.x, 0, center.z, info), a < K && time >= K)) {
    let y = (t.fusion ? 104 + 18 * marks : 118) + 8 * (count - 1),
      b = finisherPayload(battle, n, position, t, y, !0, t.next)
    battle.emit('finish', n, center.x, 0, center.z, {
      ...info,
      ...b,
    })
  }
  return time >= Ge
}
var er = Object.freeze({
  begin: Ze,
  advance: Ne,
})
var lo = ['combo_attack_01_01', 'combo_attack_01_02', 'combo_attack_shoot_02', 'combo_attack_05_02'],
  fr = Object.freeze(lo.map(G)),
  [Xe, Ve, ts, ns] = lo.map(O),
  _n = [
    {
      clip: Xe,
      hit: {
        at: 0.21,
        key: 0.26,
        power: 14,
        range: 2.55,
        kind: 'hit',
        height: 1.27,
      },
      length: 0.49,
      recovery: 1,
      stride: 1.32,
      gap: 1.62,
      windup: 0.03,
    },
    {
      clip: Ve,
      hit: {
        at: 0.16,
        key: 0.173,
        power: 15,
        range: 2.55,
        kind: 'hit',
        height: 1.36,
      },
      length: 0.38,
      recovery: 0.56,
      stride: 1.26,
      gap: 1.48,
      windup: 0,
    },
    {
      clip: ts,
      hit: {
        at: 0.18,
        key: 0.246,
        power: 10,
        range: 8,
      },
      length: 0.45,
      recovery: 1.1,
      recoil: 0.94,
    },
    {
      clip: ns,
      hit: {
        at: 0.29,
        key: 0.348,
        power: 25,
        range: 2.72,
        kind: 'heavy',
        height: 0.85,
      },
      length: 0.72,
      recovery: 1.14,
      stride: 2.72,
      gap: 1.54,
      windup: 0.07,
    },
  ]
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {Sk.Attack} action */
function ur(o, origin, action) {
  action.beat = origin.clock <= origin.comboEnds ? origin.combo : 0
  let e = _n[action.beat]
  if (
    ((action.clip = e.clip),
    (action.hits = [
      {
        ...e.hit,
      },
    ]),
    (action.length = e.length),
    (origin.combo = (action.beat + 1) % _n.length),
    (origin.comboEnds = origin.clock + action.length + 0.42),
    e.recoil)
  ) {
    action.reach = -e.recoil
    return
  }
  ;((action.reach = clamp(distanceXZ(origin, aimPoint(o, origin)) - /** @type {number} */ (e.gap), 0, e.stride)), Q(o, origin))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {Sk.Attack} action @param {number} e */
function mr(battle, origin, action, e) {
  let s = _n[action.beat],
    [a] = /** @type {(Sk.Hit & {key:number})[]} */ (action.hits),
    r = a.kind === 'heavy',
    c = e - a.at,
    l = s.recoil ? smoothStep01(c / 0.16) : smoothStep01((e - /** @type {number} */ (s.windup)) / (a.at - /** @type {number} */ (s.windup))),
    i = action.reach * (l - action.last),
    p = Math.max(0, distanceXZ(origin, aimPoint(battle, origin)) - /** @type {number} */ (s.gap))
  ;(moveWithinArena(battle, origin, action.dir, i > 0 ? Math.min(i, p) : i),
    (action.last = l),
    (origin.dashing = r && action.reach > 0.6 && l > 0 && l < 1),
    (origin.trail = !s.recoil && c >= (r ? -0.18 : -0.11) && c < 0.12 ? 1 : 0))
  let f = action.next ? c * s.recovery : 0
  ;(setAnimationClip(origin, action.clip, c < 0 ? (a.key * e) / a.at : a.key + f), advanceCues(battle, origin, action, action.hits, e, os))
}
/** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Attack} action @param {Sk.Hit} e */
function os(o, n, action, e) {
  action.connected = _n[action.beat].recoil
    ? R(o, n, action, e.power, !1, e.range)
    : landedStrike(o, n, e.power, /** @type {number} */ (e.range), e.kind, e.height)
}
var /** @type {Record<Sk.Cut["phase"],Sk.Branch>} */ Wt = {
    cut: {
      clip: 'combo_attack_04_04',
      hit: 0.25,
      rate: 1.2,
      travel: 0.28,
      open: 0.1,
      link: 0.38,
      close: 0.64,
      end: 0.72,
    },
    shot: {
      clip: 'combo_attack_shoot_03',
      hit: 0.23,
      rate: 1.42,
      travel: 0.25,
      open: 0.08,
      link: 0.34,
      close: 0.59,
      end: 0.69,
    },
    slide: {
      clip: 'run_attack_02',
      hit: 0.2,
      rate: 1.42,
      travel: 0.28,
      end: 0.78,
    },
    retreat: {
      clip: 'dodge_shoot_b',
      hit: 0.27,
      rate: 1.3,
      travel: 0.31,
      end: 0.8,
    },
  },
  es = 4.3,
  gr = Object.freeze(Object.values(Wt).map(({ clip }) => G(clip)))
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {Sk.PlanarPoint} position */
function ss(o, origin, position) {
  let yaw = yawTo(origin, aimPoint(o, origin))
  return position.x * sinAngle(yaw) + position.z * cosAngle(yaw) < -0.25
}
/** @param {Sk.Cut} o @param {number} n */
function as(o, n) {
  let t = Wt[o.phase]
  if (!t?.close || o.pending) return 0
  let e = n - o.phaseStart
  return e < t.open || e > t.close ? 0 : (t.close - e) / (t.close - t.open)
}
/** @param {Sk.Battle} o @param {Sk.Fighter} fighter @param {Sk.PlanarPoint} t */
function Mr(o, fighter, t) {
  let action = /** @type {Sk.Cut} */ (fighter.action)
  as(action, fighter.clock) &&
    (action.phase === 'cut' ? (action.pending = 'shot') : (action.pending = ss(o, fighter, t) ? 'retreat' : 'slide'))
}
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {Sk.Cut} t @param {Sk.Cut["phase"]} phase */
function io(o, origin, t, phase) {
  let s = Wt[phase],
    target = aimPoint(o, origin),
    distance = distanceXZ(origin, target)
  if (
    ((t.dir = yawTo(origin, target)),
    (t.phase = phase),
    (t.phaseStart = origin.clock),
    (t.pending = null),
    (t.length = origin.clock - t.start + s.end),
    (t.last = 0),
    (t.fired = !1),
    (t.clip = O(s.clip)),
    phase === 'cut')
  ) {
    ;((t.reach = clamp(distance - 1.62, 0, 4.5)), Q(o, origin))
    return
  }
  ;((t.reach = phase === 'retreat' ? -es : phase === 'shot' ? -0.8 : clamp(distance - 1.32, 0, 4)), yt(o, origin, t))
}
var jr = /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Cut} t */ (o, n, t) => io(o, n, t, 'cut')
/** @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.Cut} t */
function Sr(battle, unit, t) {
  t.pending && unit.clock - t.phaseStart >= /** @type {number} */ (Wt[t.phase].link) && io(battle, unit, t, t.pending)
  let phase = t.phase,
    s = Wt[phase],
    a = unit.clock - t.phaseStart,
    fraction = smoothStep01(a / s.travel)
  ;(moveWithinArena(battle, unit, t.dir, (fraction - t.last) * t.reach),
    (t.last = fraction),
    (unit.trail = phase === 'cut' && a >= 0.11 && a < 0.36 ? 1 : 0),
    setAnimationClip(unit, t.clip, a * s.rate),
    !(t.fired || a < s.hit) &&
      ((t.fired = !0),
      phase === 'cut'
        ? (t.connected = landedStrike(battle, unit, 26, 2.62, 'hit', 1.18))
        : phase === 'slide'
          ? (t.connected = R(battle, unit, t, 62, !0, 3.2))
          : (t.connected = R(battle, unit, t, phase === 'shot' ? 19 : 34, phase === 'retreat')),
      t.next++))
}
var mo = [
    'aim_the_target_start',
    'aim_the_target_shoot',
    'aim_the_target_end',
    'skill_01_start',
    'skill_01_loop',
    'skill_01_shoot',
    'skill_05_start',
    'skill_05_loop',
    'combo_attack_02_02',
    'parry_counter_attack_r',
    'parry_counter_attack_l',
  ],
  $r = Object.freeze(mo.map(G)),
  [rs, cs, ls, is, ps, ds, _s, fs, us, ms, ws] = mo.map(O),
  J = 1e-8
/** @param {number} o */
function ks(o) {
  return o <= lastLight.tap + J
    ? '迅捷'
    : o < lastLight.perfectStart - J || o > lastLight.perfectEnd + J
      ? '蓄力'
      : '完美'
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.Charging} t @param {number} release @param {number} s */
function hs(battle, unit, t, release, s) {
  t.grade = ks(s)
  let a = t.grade === '迅捷',
    r = t.grade === '完美'
  ;((t.power = clamp((s - lastLight.tap) / (lastLight.perfectStart - lastLight.tap))),
    (t.release = release),
    (t.length = release + (a ? 0.52 : 0.75)),
    (t.connected = R(battle, unit, t, 36 + 40 * t.power + (r ? 12 : 0), !a)),
    t.next++)
  let target = currentTarget(battle, unit)
  target && t.connected && !a && addPoiseDamage(battle, target, 0.1 * t.power + (r ? 0.18 : 0), 0.87)
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Charging} t @param {number} e */
function Lr(battle, actor, t, e) {
  if (t.release == null) {
    let c = Math.min(t.hold.releasedAt ?? lastLight.limit, lastLight.limit),
      l = c <= lastLight.tap + J ? 0.15 : 0.46
    if (e + J < Math.max(c, l)) {
      e <= lastLight.tap + J
        ? setAnimationClip(actor, rs, Math.min(e, 0.15) * 1.77)
        : e < 0.52
          ? setAnimationClip(actor, is, 0.1 + (e - lastLight.tap) * 1.82)
          : setAnimationClip(actor, ps, (e - 0.52) % (41 / 60))
      return
    }
    hs(battle, actor, t, e, c)
  }
  let s = e - /** @type {number} */ (t.release),
    a = t.grade === '迅捷',
    fraction = smoothStep01(s / (a ? 0.13 : 0.24))
  ;(moveWithinArena(battle, actor, t.dir, -(fraction - t.last) * (a ? 0.1 : 0.35 + 0.65 * t.power)),
    (t.last = fraction),
    a
      ? s < 0.36
        ? setAnimationClip(actor, cs, s * 1.85)
        : setAnimationClip(actor, ls, (s - 0.36) * 2.1)
      : setAnimationClip(actor, ds, s * 2))
}
/** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Spinning} t @param {string | number} phase */
function po(o, n, t, phase) {
  t.phase !== phase && ((t.phase = phase), Q(o, n))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {Sk.Spinning} t @param {number} moveTime */
function _o(battle, origin, t, moveTime) {
  let target = aimPoint(battle, origin),
    a = moveTime - (t.moveTime ?? 0)
  t.moveTime = moveTime
  let r = t.release == null ? undertow.speed : undertow.speed * (1 - smoothStep01((moveTime - /** @type {number} */ (t.release)) / 0.24)),
    c = distanceXZ(origin, target) - 1.74
  ;((t.dir = yawTo(origin, target)),
    c > 0 && moveWithinArena(battle, origin, t.dir, Math.min(c, r * a)),
    c <= undertow.speed * 0.13 && (t.planted = !0))
}
var fo = [
  {
    clip: us,
    start: 0.173,
    contact: 0.287,
    end: 0.445,
  },
  {
    clip: ms,
    start: 0,
    contact: 0.157,
    end: 0.35,
  },
]
/** @param {Sk.Fighter} actor @param {Sk.Spinning} n @param {number} t @param {number} e @param {number} s */
function ys(actor, n, t, e, s) {
  if (!n.planted) return setAnimationClip(actor, t ? fs : _s, e * 1.2)
  let { clip, start, contact, end } = fo[t % fo.length],
    time = e < s ? start + ((contact - start) * e) / s : contact + ((end - contact) * (e - s)) / (undertow.rotation - s)
  setAnimationClip(actor, clip, time)
}
/** @param {Sk.Fighter} position @param {Sk.Spinning} n @param {number} t */
function xs(position, n, t) {
  ;((n.slash = {
    start: t,
    x: position.x,
    y: position.y + 0.88,
    z: position.z,
    dx: sinAngle(n.dir),
    dz: cosAngle(n.dir),
    travel: 0,
    tilt: n.next % 2 ? -0.4 : 0.32,
    hit: null,
  }),
    (n.connected = !1),
    n.next++)
}
/** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Spinning} t @param {number} hit */
function uo(o, n, t, hit) {
  let slash = t.slash
  if (!slash) return
  let position = aimPoint(o, n),
    travel = slash.travel
  if (((slash.travel = Math.min(undertow.range, 1.2 + (hit - slash.start) * 23)), slash.hit == null)) {
    let c = position.x - slash.x,
      l = position.z - slash.z,
      i = c * slash.dx + l * slash.dz,
      p = c * slash.dz - l * slash.dx,
      f = Math.max(0, travel - 0.34),
      u = Math.min(undertow.range, slash.travel + 0.34)
    if (Math.abs(p) < 1.42 && i >= f && i <= u) {
      let strike = resolveStrike(o, n, 19, undertow.range, 'hit', 0.88)
      ;((t.connected = strike === !0), strike !== !1 && (slash.hit = hit))
    }
  }
  ;(slash.travel >= undertow.range || (slash.hit != null && hit - slash.hit >= 0.12)) && (t.slash = null)
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Spinning} t @param {number} release */
function Yr(battle, actor, t, release) {
  if (t.release == null) {
    let c = Math.min(t.hold.releasedAt ?? undertow.limit, undertow.limit),
      l = Math.max(1, Math.ceil((c - J) / undertow.rotation))
    if (release + J < l * undertow.rotation) {
      let i = Math.max(0, Math.floor((release - J) / undertow.rotation))
      ;(po(battle, actor, t, i), _o(battle, actor, t, release))
      let p = release - i * undertow.rotation
      actor.trail = 1
      let f = i ? 0.1 : 0.12
      ;(ys(actor, t, i, p, f), t.next === i && p + J >= f && xs(actor, t, release), uo(battle, actor, t, release))
      return
    }
    ;((t.release = release), (t.length = release + 0.9))
  }
  let s = release - /** @type {number} */ (t.release)
  if (
    ((actor.trail = s >= 0.28 && s < 0.62 ? 1 : 0),
    setAnimationClip(actor, ws, s < 0.47 ? s * 0.8 : 0.376 + (s - 0.47) * 1.8),
    s < 0.3)
  ) {
    ;(_o(battle, actor, t, release), uo(battle, actor, t, release))
    return
  }
  if (t.phase !== 'finish') {
    let target = aimPoint(battle, actor)
    ;((t.dir = yawTo(actor, target)), (t.reach = clamp(distanceXZ(actor, target) - 1.48, 0, 1.1)))
  }
  po(battle, actor, t, 'finish')
  let a = s - 0.3,
    fraction = smoothStep01(a / 0.17)
  ;(moveWithinArena(battle, actor, t.dir, (fraction - t.last) * t.reach),
    (t.last = fraction),
    a >= 0.17 &&
      !t.finished &&
      ((t.connected = landedStrike(battle, actor, 48, 2.8, 'heavy', 0.93)), (t.finished = !0), t.next++))
}
var bs = ['f_0', 'l_90', 'b_180', 'r_90'],
  ko = {
    idle: 'idle_combat',
    jump: 'jump_combat_loop_0',
    double: 'double_jump_combat_0',
    hurt: 'hit_combat_f',
    guard: 'walk_block_loop_f_0',
    advance: 'parry_counter_attack_l',
    retreat: 'parry_counter_attack_r',
  },
  fn = /** @param {string} o */ (o) => bs.map((n) => o + '_combat_' + n),
  it = Object.fromEntries(Object.entries(ko).map(([o, n]) => [o, O(n)])),
  clips = fn('dodge').map(O),
  clips2 = fn('roll').map(O),
  idle2 = it.idle,
  hurt = it.hurt,
  ho = /** @param {number} o @param {number} n */ (o, n) => (4 + Math.round((shortestAngleDelta(o, n) * 2) / PI)) % 4,
  gs = ['f_0', 'f_l_45', 'f_l_90', 'b_l_45', 'b_180', 'b_r_45', 'f_r_90', 'f_r_45'],
  un = /** @param {string} o */ (o) => gs.map((n) => o + '_combat_loop_' + (o === 'walk' && n === 'f_r_45' ? 'r_45' : n)),
  yo = un('walk').map(O),
  xo = un('run').map(O),
  Jr = Object.freeze(
    [
      ...Object.values(ko),
      ...fn('dodge'),
      ...fn('roll'),
      ...un('walk'),
      ...un('run'),
      'run_combat_fast_loop',
    ].map(G),
  ),
  set2 = new Set([...yo, ...xo]),
  js = PI / 4
/** @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.PlanarPoint} position @param {number} delta @param {number} s */
function Nr(battle, unit, position, delta, s) {
  unit.stride = null
  let fraction = clamp(lengthXZ(position.x, position.z)),
    { x: r, z: c } = unit
  if (fraction >= 0.03) {
    let yaw = directionYaw(position)
    moveWithinArena(battle, unit, yaw, delta * fraction * (ho(unit.yaw, yaw) ? 4.38 : 5.78))
  }
  if (s) return setAnimationClip(unit, it.jump, (1 - s) * 0.86, !0)
  if (fraction < 0.03) return advanceLoopingClip(unit, idle2, delta)
  separateFromSolids(battle, unit)
  let distance = lengthXZ(unit.x - r, unit.z - c)
  if (distance <= delta * 0.09) return advanceLoopingClip(unit, idle2, delta)
  let i = shortestAngleDelta(unit.yaw, atan2Angle(unit.x - r, unit.z - c)),
    clip = (distance < delta * 2.45 ? yo : xo)[(8 + Math.round(i / js)) % 8]
  setAnimationClip(unit, clip, set2.has(/** @type {string} */ (unit.clip)) ? unit.time + delta : 0, !0)
}
var Xr = /** @param {Sk.Fighter} actor @param {import('../combat/runtime.ts').AirJump} n @param {number} time */ (actor, n, time) => setAnimationClip(actor, it.double, time)
/** @param {Sk.Battle} battle @param {Sk.Fighter} position @param {Sk.Attack} t */
function Vr(battle, position, t) {
  ;((t.clip = it.guard), (t.length = 0.58), battle.emit(t.id, position, position.x, position.y + 0.05, position.z))
}
/** @param {{clips:readonly string[], length:number, backstep?:boolean, reach?:number}} o @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {Sk.Attack} e @param {Sk.PlanarPoint} position */
function tc(o, battle, origin, e, position) {
  let dir = lengthXZ(position.x, position.z) > 0.03 ? directionYaw(position) : e.dir + (o.backstep ? PI : 0),
    r = ho(e.dir, dir)
  ;((e.clip = o.clips[r]),
    (e.length = o.length),
    (e.reach = o.reach ?? (r === 0 ? clamp(distanceXZ(origin, aimPoint(battle, origin)) - 1.5, 0, 6.5) : 5.4)),
    (e.dir = dir),
    battle.emit(e.id, origin, origin.x, origin.y + 0.05, origin.z))
}
var nc = Object.freeze({
    dash: Object.freeze({
      clips,
      length: 0.4,
      carry: 0.28,
      rate: 2.35,
      dashing: !0,
    }),
    roll: Object.freeze({
      clips: clips2,
      length: 0.52,
      carry: 0.45,
      rate: 1.98,
      reach: 3.76,
      backstep: !0,
    }),
  }),
  Ss = /** @param {boolean} o @param {boolean} n */ (o, n) =>
    o
      ? {
          at: 0.32,
          power: n ? 69 : 44,
        }
      : {
          at: 0.26,
          power: n ? 94 : 62,
          range: 3.5,
          kind: 'heavy',
        }
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {boolean} perfect */
function oc(o, origin, perfect) {
  let target = aimPoint(o, origin),
    retreat = !!/** @type {Sk.Attack} */ (origin.action).retreat
  origin.action = {
    id: 'counter',
    count: 1,
    start: origin.clock,
    y: origin.y,
    dir: yawTo(origin, target),
    last: 0,
    next: 0,
    clip: retreat ? it.retreat : it.advance,
    retreat,
    perfect,
    reach: retreat ? -3.65 : clamp(distanceXZ(origin, target) - 1.42, 0, 3.2),
    hits: [Ss(retreat, perfect)],
    length: 0.82,
  }
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Attack} t @param {number} time @param {number} s */
function ec(battle, actor, t, time, s) {
  ;(setAnimationClip(actor, it.hurt, time), moveWithinArena(battle, actor, actor.yaw, -s * t.knockback * (1 - time / t.length)))
}
var sc = /** @param {Sk.Battle} o @param {Sk.Fighter} actor @param {Sk.Attack} t @param {number} time */ (o, actor, t, time) => setAnimationClip(actor, t.clip, time, !0)
/** @param {{carry:number, dashing?:boolean, rate:number}} o @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.Attack} e @param {number} s */
function ac(o, battle, unit, e, s) {
  let hit = e.hits?.[0],
    fraction = smoothStep01(s / (hit?.at ?? o.carry))
  ;(moveWithinArena(battle, unit, e.dir, e.reach * (fraction - e.last)),
    (e.last = fraction),
    (unit.dashing = !!o.dashing && s < 0.28),
    setAnimationClip(unit, e.clip, s * (hit ? 1 : o.rate)),
    hit && ((unit.trail = !e.retreat && Math.abs(s - hit.at) < 0.14 ? 1 : 0), advanceCues(battle, unit, e, e.hits, s, As)))
}
/** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Attack} t @param {Sk.Hit} e */
function As(o, n, t, e) {
  t.connected = t.retreat ? R(o, n, t, e.power, !0) : landedStrike(o, n, e.power, /** @type {number} */ (e.range), e.kind)
}
var bo = [
    'attack_up_floor_to_air_02',
    'combo_attack_air_shoot_03',
    'dodge_air_shoot_b',
    'attack_air_to_floor_03_end',
  ],
  uc = Object.freeze(bo.map(G)),
  [Os, Cs, Ts, Es] = bo.map(O),
  jn = 0.36,
  zo = 0.4,
  vo = 0.21,
  go = 0.25
/** @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {Sk.Attack} t @param {boolean} e */
function mc(battle, origin, t, e) {
  ;((t.retreat = !!e && t.y > 0.45),
    (t.reach = t.retreat ? -4.4 : clamp(distanceXZ(origin, aimPoint(battle, origin)) - 1.42, 0, 4.4)),
    (t.landAt = (t.retreat ? go : B.closes) + jn),
    (t.length = t.landAt + zo),
    t.retreat ? (t.shotStart = 0) : battle.emit('sky', origin, origin.x, 0.08, origin.z))
}
/** @param {Sk.Attack} o @param {number} n */
function qs(o, n) {
  if (o?.id !== B.id || o.retreat !== !1 || o.follow) return 0
  let t = o.start + B.closes
  return n < o.start + B.opens || n >= t ? 0 : clamp((t - n) / (B.closes - B.opens))
}
/** @param {Sk.Fighter & {action:Sk.Attack}} fighter */
function wc(fighter) {
  qs(fighter.action, fighter.clock) && (fighter.action.follow = !0)
}
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {Sk.Attack} t @param {number} e */
function Ps(o, origin, t, e) {
  let target = aimPoint(o, origin),
    a = t.retreat ? go : vo,
    r = smoothStep01(e / a) * (1 - smoothStep01((e - a) / 0.22)),
    fraction = clamp(atan2Angle(origin.y - relativeHeight(origin, target), distanceXZ(origin, target)), 0, 0.72)
  ;(setAnimationClip(origin, t.retreat ? Ts : Cs, e * 1.6, !1, r * fraction),
    !(e < a || t.next !== (t.retreat ? 0 : 1)) &&
      ((t.connected = R(o, origin, t, t.retreat ? 48 : 44, !0)), t.next++))
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.Attack} t @param {number} shotStart */
function kc(battle, unit, t, shotStart) {
  let fraction = smoothStep01(shotStart / (t.retreat ? 0.4 : 0.285))
  ;(moveWithinArena(battle, unit, t.dir, (fraction - t.last) * t.reach), (t.last = fraction))
  let a = t.retreat ? t.y : lerp(t.y, 2.68, smoothStep01((shotStart - 0.14) / (B.apex - 0.14)))
  t.follow &&
    t.shotStart == null &&
    shotStart >= B.apex &&
    ((t.shotStart = shotStart),
    (t.landAt = shotStart + vo + jn),
    (t.length = t.landAt + zo),
    (t.count = Math.min(6, t.count + 1)),
    battle.emit('link', unit, unit.x, a + 1, unit.z, {
      count: t.count,
      skill: t.id,
    }))
  let r = /** @type {number} */ (t.landAt) - shotStart,
    fraction2 = clamp(1 - r / jn)
  ;((unit.y = a * (1 - fraction2 * fraction2)),
    (unit.trail = !t.retreat && shotStart >= 0.14 && shotStart < 0.4 ? 1 : 0),
    r <= 0.085
      ? (setAnimationClip(unit, Es, 0.2 - r * (r > 0 ? 1.5 : 2.9)),
        !t.landed && r <= 0 && ((t.landed = !0), battle.emit('land', unit, unit.x, 0, unit.z)))
      : t.shotStart != null
        ? Ps(battle, unit, t, shotStart - t.shotStart)
        : (setAnimationClip(unit, Os, shotStart <= B.apex ? shotStart * 1.1 : B.apex * 1.1 + (shotStart - B.apex) * 0.8),
          !t.next && shotStart >= 0.25 && ((t.connected = landedStrike(battle, unit, 34, 2.65, 'hit', 1.64)), t.next++)))
}
var Mo = ['f_0', 'f_l_45', 'f_l_90', 'b_l_45', 'b_180', 'b_r_45', 'f_r_90', 'f_r_45'],
  Ws = ['fwd', 'fl', 'l', 'bl', 'bwd', 'br', 'r', 'fr'],
  jo = {
    walk: 1.864,
    run: 3.04,
    sprint: 3.716,
  }
/** @param {Sk.WalkOptions} options */
function So({ clip, idle, walk, run, sprint }) {
  /** @type {(gait: 'walk' | 'run', data: Sk.Plants) => Sk.Cycles} */
  let a = (r, { seconds, plants, names = {} }) =>
    Object.fromEntries(
      Ws.map((p, index) => [p, [clip(r + '_combat_loop_' + (names[Mo[index]] ?? Mo[index])), seconds, jo[r] / seconds, plants[index]]]),
    )
  return an({
    idle: clip(idle),
    walk: a('walk', walk),
    jog: a('run', run),
    sprint: [clip('run_combat_fast_loop'), sprint.seconds, jo.sprint / sprint.seconds, sprint.plant],
    freeSprint: !0,
    shift: {
      jog: [1.78, 2.67],
      strafe: [1.78, 2.67],
      sprint: [4.45, 3.24],
    },
  })
}
var gait3 = So({
  clip: /** @param {string} o */ (o) => o,
  idle: 'idle_combat',
  walk: {
    seconds: 64 / 60,
    plants: [0.258, 0.258, 0.262, 0.225, 0.226, 0.225, 0.251, 0.258],
  },
  run: {
    seconds: 41 / 60,
    plants: [0.925, 0.925, 0.919, 0.56, 0.56, 0.56, 0.904, 0.925],
  },
  sprint: {
    seconds: 29 / 60,
    plant: 0.191,
  },
})
var To = [
    {
      at: 0.214,
      length: 0.428,
      damage: 13,
      ground: 0.384,
      air: 0.31,
      height: 1.48,
      airHeight: 1.24,
    },
    {
      at: 0.159,
      length: 0.373,
      damage: 14,
      ground: 0.274,
      air: 0.243,
      height: 1.17,
      airHeight: 2.13,
    },
    {
      at: 0.162,
      length: 0.39,
      damage: 19,
      ground: 0.19,
      air: 0.306,
      height: 0.79,
      airHeight: 1.74,
    },
    {
      at: 0.192,
      length: 0.56,
      damage: 28,
      ground: 0.268,
      air: 0.651,
      height: 1.42,
      airHeight: 1.86,
    },
  ],
  Sn = 0.09,
  Oo = 1 / 60,
  mt = Object.fromEntries(nodachiSkills.map((nodachiSkill) => [nodachiSkill.id, nodachiSkill])),
  /** @type {Set<string>} */ set3 = new Set([drawcut.id, sweep.id]),
  $s = Object.freeze([
    'nodachi_combo_attack_03_01',
    'nodachi_combo_attack_02_04',
    'nodachi_skill_06_start',
    'nodachi_skill_06_loop',
    'nodachi_skill_06_stop',
  ]),
  [Eo, qo, Ls, Ys, Bs] = $s.map(et)
/** @param {number} o @param {number} n @param {boolean} t @param {boolean | undefined} e */
function mn(o, n, t, e) {
  if (t) return Math.min(o, n)
  if (!e) return o
  let s = Math.max(0, o - n - Oo)
  return n + s + Oo * smoothStep01(s / 0.15)
}
/** @param {number} o @param {number} n */
function Hs(o, n) {
  let { at: t, length, damage, ground, air, height } = To[o],
    l = n > t + Sn,
    i = l ? air : ground,
    p = Math.max(0, i - 0.29)
  return {
    length,
    clip: (l ? V : Pn)[o],
    offset: p,
    rate: (i - p) / t,
    hits: [
      {
        at: t,
        power: damage,
        range: 2.61,
        kind: o === 3 ? 'heavy' : 'hit',
        height: l ? 2.03 : height,
      },
    ],
  }
}
/** @param {Sk.Fighter} actor @param {Sk.Attack} n @param {number} t @param {number} e @param {number} s */
function Co(actor, n, t, e, s) {
  let { at: a, height } = n.hits[0],
    c = mn(t, a, !n.next, n.connected && n.hits[0].kind !== 'heavy'),
    l = V.indexOf(n.clip)
  if (l < 0) setAnimationClip(actor, n.clip, n.offset + c * n.rate)
  else if (!n.cross && n.next && e <= Sn) setAnimationClip(actor, 'attack_air_to_floor_02_end', Sn - e)
  else {
    let i = actor.y + To[l].airHeight - (s + /** @type {number} */ (height)),
      p = smoothStep01(c / a) * (1 - smoothStep01((c - a) / (n.length - a)))
    setAnimationClip(actor, n.clip, n.offset + c * n.rate, !1, p * clamp(i * 0.46, 0, 0.94))
  }
}
/** @param {Sk.Fighter} actor @param {Sk.Attack} n @param {number} t */
function Is(actor, n, t) {
  let [{ at: e }, { at: s }] = n.hits,
    fraction = smoothStep01((t - 0.12) / 0.57),
    fraction2 = clamp((t - 0.69) / (s - 0.69))
  if (n.dive != null) {
    let fraction3 = clamp((t - n.dive) / (s - n.dive))
    actor.y = n.y * (1 - fraction3 * fraction3)
  } else actor.y = lerp(n.y, 0, smoothStep01(t / 0.25)) + 3.48 * fraction * (1 - fraction2 * fraction2)
  if (t >= s - 0.071) {
    let c = n.next === 2 ? t : Math.min(t, s)
    setAnimationClip(actor, 'attack_air_to_floor_02_end', c - s + 0.071)
  } else if (t > 0.76) setAnimationClip(actor, 'attack_air_to_floor_02_loop', t - 0.76)
  else if (t > 0.53) setAnimationClip(actor, 'attack_air_to_floor_02_start', t - 0.53)
  else {
    let c = mn(t, e, !n.next, n.connected && n.hits[0].kind !== 'heavy')
    setAnimationClip(actor, n.clip, c * (0.366 / e))
  }
  actor.trail = t > 0.14 && t < 1.18 ? 1 : 0
}
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {number} t @param {boolean} e */
function Ds(o, origin, t, e) {
  let s = xt(o, origin, drawcut.id, t, e)
  ;((s.length = 0.72),
    (s.impact = 0.24),
    (s.follow = !1),
    (s.reach = clamp(distanceXZ(origin, aimPoint(o, origin)) - 1.68, 0, 6.4)),
    Q(o, origin))
}
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {Sk.Attack} t @param {number} second */
function Fs(o, origin, t, second) {
  let target = aimPoint(o, origin)
  t.follow &&
    t.second == null &&
    second >= 0.34 &&
    ((t.second = second),
    (t.impact = second + 0.21),
    (t.length = second + 0.56),
    (t.last = 0),
    (t.reach = clamp(distanceXZ(origin, target) - 1.55, 0, 1.45)),
    (t.connected = !1),
    yt(o, origin, t),
    Q(o, origin))
  let a = t.second != null,
    r = second - (t.second ?? 0),
    c = t.impact - (t.second ?? 0)
  At(o, origin, t, smoothStep01(r / c))
  let l = t.next === (a ? 1 : 0),
    i = mn(r, c, l, !a && t.connected),
    p = a ? 0.487 : 0.41,
    f = a ? 0.22 : 0,
    time = i < c ? f + (p - f) * (i / c) : p + (i - c) * 0.9
  ;(setAnimationClip(origin, a ? qo : Eo, time),
    (origin.trail = Math.abs(second - t.impact) <= 0.115 ? 1 : 0),
    !(second < t.impact || !l) &&
      ((t.connected = a
        ? landedStrike(o, origin, 62, 3.14, 'heavy', 0.98)
        : landedStrike(o, origin, 37, 2.84, 'hit', 1.12)),
      t.next++))
}
/** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {Sk.Charging} t @param {number} e */
function Qs(o, origin, t, e) {
  if (t.release == null)
    if (Nt(o, origin, t, e, sweep))
      ((t.impact += 0.13),
        (t.length = e + 0.51),
        (t.reach = clamp(distanceXZ(origin, aimPoint(o, origin)) - 1.7, 0, 0.65 + 1.25 * t.power)),
        Q(o, origin))
    else {
      let r = t.hold.releasedAt == null ? 0.36 : 0.14
      e < r ? setAnimationClip(origin, Ls, (e * 0.4833) / r) : setAnimationClip(origin, Ys, e - r, !0)
      return
    }
  let s = e - /** @type {number} */ (t.release)
  if (
    (At(o, origin, t, smoothStep01(s / 0.13)),
    setAnimationClip(origin, Bs, mn(s, t.impact - /** @type {number} */ (t.release), !t.next, !1) * 0.93),
    (origin.trail = s < 0.3 ? 1 : 0),
    t.next || e < t.impact)
  )
    return
  let a = 36 + 54 * t.power + (t.grade === '完美' ? 28 : 0)
  ;((t.connected = landedStrike(o, origin, a, 2.9 + 1.45 * t.power, t.power > 0.55 ? 'heavy' : 'hit', 1)),
    t.next++,
    Xt(o, origin, t))
}
/** @param {Sk.Fighter} o @param {Sk.Attack} n @param {number} t */
function Po(o, n, t) {
  !(o.secondary || o.airSpent) ||
    !n.y ||
    ((n.lift ??= Math.max(0, n.y - o.y)), (o.y += n.lift * (1 - smoothStep01(t / 0.24))))
}
var Wo = /** @param {Sk.Attack} o @param {number} n */ (o, n) => (o.hits.some(({ at: t }) => Math.abs(n - t) < 0.165) ? 1 : 0)
/** @param {Sk.Fighter} actor @param {Sk.Attack} n @param {number} t */
function Rs(actor, n, t) {
  ;(setAnimationClip(actor, n.clip, n.offset + t * n.rate), (actor.trail = Wo(n, t)))
}
/** @param {Sk.Sword} o @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Attack} e @param {number} s @param {Sk.Position & {ground:number}} a */
function Us(o, battle, actor, e, s, a) {
  let lands = /** @type {NonNullable<Sk.Sword["plunge"]>} */ (o.plunge).lands,
    c = lerp(e.y, 2.15, smoothStep01(s / 0.16))
  ;((actor.y = c * (1 - smoothStep01(1 + (s - lands) / 0.26))),
    (actor.trail = s < lands ? 1 : 0),
    s > lands - 0.14
      ? setAnimationClip(actor, 'attack_air_to_floor_02_end', s - lands + 0.14)
      : /** @type {NonNullable<Sk.Sword["plunge"]>} */ (o.plunge).pose(actor, e, s, lands, a),
    s >= lands && !e.landed && ((e.landed = !0), battle.emit('land', actor, actor.x, 0, actor.z)))
}
/** @param {Sk.Sword} o @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.Attack} e @param {number} s */
function Zs(o, battle, unit, e, s) {
  let a = aimPoint(battle, unit),
    r = unit.clock - e.start
  o.aloft || Po(unit, e, r)
  let c =
    e.dive != null
      ? smoothStep01((r - e.dive) / (e.hits[1].at - e.dive))
      : o.eased
        ? smoothStep01(r / o.carry)
        : easeOutCubic(r / o.carry)
  ;(moveWithinArena(battle, unit, e.dir, e.reach * (c - e.last)),
    (e.last = c),
    o.faceAfter != null && r > o.faceAfter && turnTowards(unit, a, s * 26),
    o.plunge && e.cross && e.airborne ? Us(o, battle, unit, e, r, a) : o.show(battle, unit, e, r, a),
    advanceCues(battle, unit, e, e.hits, r, o.land))
}
/** @param {Sk.SwordPlan} options */
function wt({ data = {}, shape, quiet = !1, ...e }) {
  let s = validateMove({
    carry: 0.21,
    faceAfter: -1,
    show: /** @param {Sk.Battle} a @param {Sk.Fighter} r @param {Sk.Attack} c @param {number} l */ (a, r, c, l) => Rs(r, c, l),
    ...e,
    data,
    hits: data.hits ?? [],
    /** @param {Sk.Battle} battle @param {Sk.Fighter} position @param {Sk.Attack} c @param {Sk.Hit} l @param {number} i @returns {void} */
    land(battle, position, c, l, i) {
      let p = l.power * hitMultiplier(battle, position, c)
      ;((c.connected = landedStrike(battle, position, p, /** @type {number} */ (l.range), l.kind, l.height)),
        s.landsOn === i + 1 && battle.emit('land', position, position.x, 0, position.z))
    },
    /** @param {Sk.Battle} combat @param {Sk.Fighter} fighter @param {import("../combat/runtime.ts").Trigger} details */
    begin(combat, fighter, { input, count, cross, air }) {
      let target = aimPoint(combat, fighter),
        clock = fighter.clock,
        action = fighter.action,
        airborne = fighter.y > 0.45,
        yaw = yawTo(fighter, target),
        b = hasMovement(input),
        facing = (b ? directionYaw(input) : yaw) + (s.backstep && !b ? PI : 0),
        C = {
          ...data,
          ...shape?.({
            combat,
            fighter,
            t: clock,
            cross,
            air,
            airborne,
          }),
        },
        { length, clip, rate = 1, offset = 0, hits = [] } = /** @type {Sk.Movement & {clip:string}} */ (C)
      quiet || combat.emit(e.id, fighter, fighter.x, fighter.y + 0.05, fighter.z)
      let distance = distanceXZ(fighter, target)
      fighter.yaw = s.steered ? facing : yaw
      let reach =
        typeof s.reach == 'function'
          ? s.reach({
              yaw,
              facing,
              gap: distance,
            })
          : (s.reach ?? clamp(distance - 1.62, 0, cross ? 9 : s.closes))
      ;((fighter.action = {
        id: e.id,
        count,
        cross,
        airborne,
        start: clock,
        length,
        clip,
        rate,
        offset,
        hits: hits.map((hit) => ({
          ...hit,
        })),
        next: 0,
        dir: fighter.yaw,
        reach,
        last: 0,
        echo: 0,
        y: fighter.y,
      }),
        s.entered?.(/** @type {Sk.Attack} */ (fighter.action), {
          previous: action,
          cross,
          airborne,
        }))
    },
    step: /** @param {Sk.Battle} a @param {Sk.Fighter} r @param {Sk.Attack} c @param {number} l @returns {void} */ (a, r, c, l) => Zs(s, a, r, c, l),
    /** @param {Sk.Battle} battle @param {Sk.Fighter} r @param {Sk.Attack} c @param {string} l @param {Sk.Weapon} i @param {number} p */
    link(battle, r, c, l, i, p) {
      return i !== r.weapon
        ? battle.rules.solo && c.hits.length && c.id !== 'dash' && !c.connected
          ? 1
          : Rt(c, s.switchAt, l, p)
        : set3.has(l) && c.connected && p < c.length && /** @type {((action:Sk.Attack)=>boolean)|undefined} */ (s.opens)?.(c)
          ? st(c)
          : 1
    },
  })
  return s
}
var Ks = wt({
    ...mt.attack,
    switchAt: 0.22,
    closes: 1.19,
    quiet: !0,
    opens: () => !0,
    plunge: {
      lands: 0.48,
      pose: (o, n, t, e, s) => Co(o, n, t, e - t, relativeHeight(o, s)),
    },
    shape({ combat, fighter, t, cross, airborne }) {
      t > fighter.comboEnds && (fighter.combo = 0)
      let a = cross ? 3 : fighter.combo
      fighter.combo = (a + 1) % 4
      let r = Hs(a, cross && airborne ? 0.48 : fighter.air - t)
      return ((fighter.comboEnds = t + r.length + 0.39), Q(combat, fighter), r)
    },
    show(o, n, t, e, s) {
      ;(Co(n, t, e, n.air - n.clock, relativeHeight(n, s)), (n.trail = Wo(t, e)))
    },
  }),
  Js = wt({
    ...mt.arc,
    data: {
      length: 0.87,
      clip: 'skill_04',
      hits: [
        {
          at: 0.217,
          power: 34,
          range: 3.54,
          kind: 'heavy',
        },
        {
          at: 0.467,
          power: 42,
          range: 3.64,
          kind: 'heavy',
        },
      ],
    },
    switchAt: 0.29,
    closes: 2.3,
    opens: (o) => o.next === 2,
    plunge: {
      lands: 0.73,
      pose(actor, n, t) {
        t < 0.32 ? setAnimationClip(actor, 'dash_air_attack', t + 0.2) : setAnimationClip(actor, V[3], t - 0.217)
      },
    },
  }),
  Ns = wt({
    ...mt.sky,
    data: {
      length: 1.42,
      clip: 'attack_up_floor_to_air_02',
      hits: [
        {
          at: 0.31,
          power: 24,
          range: 3.06,
          kind: 'hit',
          height: 1.88,
        },
        {
          at: 1.055,
          power: 79,
          range: 4.45,
          kind: 'heavy',
        },
      ],
    },
    switchAt: 0.38,
    closes: 7.6,
    carry: 0.85,
    aloft: !0,
    landsOn: 2,
    shape({ fighter }) {
      fighter.air = 0
    },
    entered(o, { previous, cross, airborne }) {
      previous?.id !== 'tempest' || !cross || !airborne || ((o.dive = 0.68), (o.start -= o.dive), (o.next = 1))
    },
    show: (o, n, t, e) => Is(n, t, e),
  }),
  Xs = wt({
    ...mt.guard,
    data: {
      length: 0.58,
      clip: 'parry_l',
    },
    reach: 0,
  }),
  Vs = wt({
    ...mt.roll,
    data: {
      length: 0.52,
      clip: 'roll_combat_f_0',
      rate: 1.98,
    },
    switchAt: 0.27,
    carry: 0.45,
    faceAfter: null,
    steered: !0,
    backstep: !0,
    reach: 3.76,
  }),
  ta = wt({
    ...mt.dash,
    data: {
      length: 0.36,
      hits: [
        {
          at: 0.25,
          power: 18,
          range: 2.68,
          kind: 'hit',
        },
      ],
    },
    switchAt: 0.22,
    carry: 0.26,
    eased: !0,
    faceAfter: 0.18,
    steered: !0,
    reach: ({ yaw, facing, gap }) =>
      Math.abs(shortestAngleDelta(yaw, facing)) < 0.5 && gap > 3 ? Math.min(8.3, gap - 1.48) : 7.2,
    shape: ({ air }) => ({
      clip: air ? 'dash_air_attack' : 'run_attack_01',
      rate: air ? 1.54 : 1.03,
    }),
    show(o, actor, t, e) {
      ;(setAnimationClip(actor, t.clip, t.offset + e * t.rate),
        (actor.dashing = e < 0.28),
        (actor.trail = 1),
        e >= t.echo && e < 0.24 && (emitAfterimage(o, actor), (t.echo += 0.048)))
    },
  }),
  Go = validateMove({
    ...wt({
      id: 'counter',
      switchAt: 0.23,
      data: {
        hits: [
          {
            at: 0.2,
            power: 62,
            range: 4.3,
            kind: 'heavy',
          },
        ],
      },
    }),
    reaction: /** @type {boolean} */ (!0),
    /** @param {Sk.Battle} o @param {Sk.Fighter} origin @param {{perfect:boolean}} details */
    begin(o, origin, { perfect }) {
      let target = aimPoint(o, origin)
      origin.action = {
        id: 'counter',
        start: origin.clock,
        y: origin.y,
        length: 0.63,
        clip: 'parry_counter_r',
        rate: 1,
        offset: 0,
        hits: Go.hits.map((hit) => ({
          ...hit,
          power: perfect ? 116 : hit.power,
        })),
        next: 0,
        dir: yawTo(origin, target),
        reach: Math.max(0, distanceXZ(origin, target) - 1.62),
        last: 0,
      }
    },
  }),
  na = validateMove({
    id: 'hurt',
    reaction: /** @type {boolean} */ (!0),
    /** @param {Sk.Battle} battle @param {Sk.Fighter} actor @param {Sk.Attack} t @param {number} e @returns {void} */
    step(battle, actor, t, e) {
      let time = actor.clock - t.start
      ;(Po(actor, t, time),
        setAnimationClip(actor, 'hit_combat_f', time),
        moveWithinArena(battle, actor, actor.yaw, -e * t.knockback * (1 - time / t.length)))
    },
  })
/** @template {Sk.Attack} T @param {Sk.Step<T>} o @returns {Sk.Step<T>} */
function $o(o) {
  return (n, t, e, s) => {
    let a = t.clock - e.start
    ;(turnTowards(t, aimPoint(n, t), s * 30), (t.y = e.y * (1 - smoothStep01(a / 0.24))), o(n, t, e, a))
  }
}
var oa = validateMove({
    ...drawcut,
    begin: /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {import("../combat/runtime.ts").Trigger} details */ (o, n, { count, cross }) => Ds(o, n, count, cross),
    step: $o(Fs),
    /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Attack} t @param {string} e @param {Sk.Weapon} s @param {number} a */
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null ? r : (t.follow && t.second == null) || a < t.impact + 0.07 ? 0 : st(t)
    },
    again: /** @param {Sk.Battle} o @param {Sk.Fighter} n */ (o, n) => Ut(n, drawcut),
    timing: Zt(drawcut),
  }),
  ea = validateMove({
    ...sweep,
    begin: /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {import("../combat/runtime.ts").Trigger} details */ (o, n, { count, cross }) => Jt(n, xt(o, n, sweep.id, count, cross), sweep),
    step: $o(Qs),
    /** @param {Sk.Battle} o @param {Sk.Fighter} n @param {Sk.Attack} t @param {string} e @param {Sk.Weapon} s @param {number} a */
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null ? r : t.release == null || a < t.impact + 0.13 ? 0 : st(t)
    },
    timing: Kt(sweep),
  })
/** @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {number} delta @param {Sk.PlanarPoint} position @param {number} s */
function sa(battle, origin, delta, position, s) {
  let target = aimPoint(battle, origin)
  if (hasMovement(position)) {
    let yaw = directionYaw(position),
      c = shortestAngleDelta(yawTo(origin, target), yaw),
      l = Math.abs(c) < 0.92,
      clip = l
        ? 'run_combat_fast_loop'
        : Math.abs(c) > 2.28
          ? 'walk_combat_loop_b_180'
          : c > 0
            ? 'walk_combat_loop_f_l_90'
            : 'walk_combat_loop_f_r_90'
    l ? (origin.yaw += shortestAngleDelta(origin.yaw, yaw) * Math.min(1, delta * 20)) : turnTowards(origin, target, delta * 19)
    let fraction = clamp(lengthXZ(position.x, position.z))
    ;(moveWithinArena(battle, origin, yaw, delta * fraction * (l ? 5.78 : 4.38)), advanceLoopingClip(origin, clip, delta, fraction * (l ? 1.18 : 1.74)))
  } else (turnTowards(origin, target, delta * 15), advanceLoopingClip(origin, 'idle_combat', delta))
  s && setAnimationClip(origin, 'jump_combat_loop_0', 0.86 * (1 - s), !0)
}
/** @param {Sk.Fighter} actor @param {import("../combat/runtime.ts").AirJump} n @param {number} t */
function aa(actor, n, t) {
  ;((actor.trail = t < 0.42 ? 1 : 0),
    t < 0.46
      ? setAnimationClip(actor, n.paired ? 'combo_attack_air_03' : 'dash_air_attack', t + 0.08)
      : t < n.duration - 0.14
        ? setAnimationClip(actor, 'attack_air_to_floor_02_loop', t - 0.46)
        : setAnimationClip(actor, 'attack_air_to_floor_02_end', t - n.duration + 0.14))
}
var { id: ra, name: name2 } = /** @type {{id:"nodachi", name:string}} */ (weaponRegistry.get('nodachi')),
  Lc = sn({
    id: ra,
    name: name2,
    starter: !0,
    moves: [Ks, Js, Ns, Xs, ta, Vs, validateMove(mt.ult), oa, ea, Go, na],
    idle: 'idle_combat',
    hit: 'hit_combat_f',
    traversal: {
      launch: 'attack_up_floor_to_air_02',
      dive: 'attack_air_to_floor_02_start',
      plunge: 'attack_air_to_floor_02_loop',
      land: 'attack_air_to_floor_02_end',
      dash: 'dash_air_attack',
      counter: 'parry_counter_r',
      airAttack: V[0],
    },
    stock: {
      run: 'run_combat_fast_loop',
      guard: 'parry_l',
      dodge: 'roll_combat_f_0',
      attack: 'combo_attack_01_01',
    },
    death: 'hit_combat_death',
    flight: {
      boost: 2.05,
      ceiling: 4.2,
      duration: 0.88,
      burst: 0.26,
      travel: 4.8,
    },
    tactics: {
      punish: 'arc',
    },
    motion: {
      gait: gait3,
      squaresUp: !0,
      fall: {
        clip: 'jump_combat_loop_0',
      },
      air: [
        ...V,
        'attack_air_to_floor_02_start',
        'attack_air_to_floor_02_loop',
        'attack_air_to_floor_02_end',
        'attack_up_floor_to_air_02',
        'dash_air_attack',
        'roll_combat_f_0',
        'hit_combat_f',
        'hit_combat_death',
        'combo_attack_01_01',
        'skill_04',
        Eo,
        qo,
      ],
    },
    ultimate: $n,
    demo: {
      gap: 2.55,
      combo: {
        gap: 8.5,
        cues: [
          [0.25, 'dash'],
          [0.61, 'attack'],
          [1.02, 'arc'],
          [1.86, 'sky'],
          [3.02, 'ult'],
        ],
      },
      previews: {
        dash: {
          gap: 8.5,
        },
        drawcut: {
          gap: 7.1,
          cues: nn(drawcut),
        },
        sweep: {
          gap: 4.5,
          cues: on(sweep),
        },
      },
    },
    roam: sa,
    airPose: aa,
    /** @param {Sk.Fighter} actor @param {number} n */
    victory(actor, n) {
      let t = n < 1.12
      setAnimationClip(actor, t ? 'attack_air_to_floor_02_end' : 'idle_combat', t ? n + 0.067 : n - 1.12, !0)
    },
  })
export {
  G as a,
  O as b,
  or as c,
  er as d,
  fr as e,
  ur as f,
  mr as g,
  os as h,
  es as i,
  gr as j,
  ss as k,
  as as l,
  Mr as m,
  jr as n,
  Sr as o,
  $r as p,
  ks as q,
  Lr as r,
  Yr as s,
  idle2 as t,
  hurt as u,
  Jr as v,
  Nr as w,
  Xr as x,
  Vr as y,
  tc as z,
  nc as A,
  oc as B,
  ec as C,
  sc as D,
  ac as E,
  As as F,
  uc as G,
  mc as H,
  qs as I,
  wc as J,
  kc as K,
  sn as L,
  ia as M,
  an as N,
  _a as O,
  fa as P,
  So as Q,
  gait3 as R,
  $s as S,
  Lc as T,
  ee as U,
  _e as V,
  Ia as W,
}
