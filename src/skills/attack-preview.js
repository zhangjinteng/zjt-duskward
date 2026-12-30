/** @import * as Sk from "./combat.ts" */
/** @import * as Wm from "./weapon-motions/contracts.ts" */
// 按动作时间依次检查命中点和后续衔接窗口。命中状态还会影响后续追击与动作推进。
import { d as E, f as vector3, h as q } from '../effects/brush-strokes.js'
import {
  moveWithinArena,
  currentTarget,
  aimPoint,
  setAnimationClip,
  addPoiseDamage,
  Y as finisherPayload,
  a as PI,
  b as TAU,
  sinAngle,
  cosAngle,
  atan2Angle,
  clamp,
  lerp,
  smoothStep01,
  easeOutCubic,
  distanceXZ,
  yawTo,
} from '../combat/unit.js'
import { q as TAURef } from '../animation/idle.ts'
import { chargeRating } from '../config/rules.js'
var Mt = /** @param {string} t */ (t) => 'review_' + t,
  set = new Set([
    'attack',
    'arc',
    'sky',
    'ult',
    'tempest',
    'starfall',
    'drawcut',
    'sweep',
    'lastLight',
    'undertow',
  ]),
  /** @type {(action: {count?: number}) => number} */
  $ = (t) => Math.min(6, (t.count ?? 1) + 1)
/** @param {Sk.Attack} t @param {number | undefined} o @param {string} n @param {number} r */
function kt(t, o, n, r) {
  if (!set.has(n) || (t.id === 'attack' && n === 'attack')) return 1
  if (t.dive != null) return t.connected && r < t.length ? $(t) : 1
  if (o == null || r < o || r >= t.length || (t.id === 'sky' && r > 0.91)) return 1
  let s = t.next < t.hits?.length || (t.pulse != null && t.pulse !== 3)
  return t.id === 'attack' && s ? 1 : $(t)
}
/** @param {Sk.Fighter} t @param {Sk.Attack} o @param {string} n @param {number} r */
function vt(t, o, n, r) {
  return r >= o.length || n === 'guard' || n === 'roll' || n === 'dash'
    ? 1
    : n === 'jump'
      ? r >= o.length - 0.06 && t.y < 0.06
        ? 1
        : 0
      : o.connected
        ? null
        : r >= o.length - 0.06
          ? 1
          : 0
}
/** @param {Sk.Fighter} fighter @param {Sk.Window} o */
function qt(fighter, o) {
  let action = fighter.action
  if (action?.id !== o.id || o.opens == null) return !1
  let r = fighter.clock - action.start
  return (r >= o.opens - 1e-8 && r <= o.closes + 1e-8 && (action.follow = !0), !0)
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} position */
function Ct(battle, position) {
  battle.emit('swing', position, position.x, position.y + 1, position.z)
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} position @param {Sk.Attack} n */
function At(battle, position, n) {
  ;((n.count = Math.min(6, n.count + 1)),
    battle.emit('link', position, position.x, position.y + 1, position.z, {
      count: n.count,
      skill: n.id,
    }))
}
/** @param {Sk.Battle} t @param {Sk.Fighter} origin @param {string} n @param {number} r @param {boolean} cross */
function Tt(t, origin, n, r, cross) {
  return (
    (origin.stride = null),
    (origin.air = 0),
    (origin.airJump = null),
    (origin.combo = 0),
    (origin.action = {
      id: n,
      count: r,
      cross,
      airborne: origin.y > 0.45,
      start: origin.clock,
      dir: yawTo(origin, aimPoint(t, origin)),
      y: origin.y,
      last: 0,
      next: 0,
    }),
    origin.action
  )
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} origin @param {Sk.Attack} n @param {number} r */
function It(battle, origin, n, r) {
  let target = aimPoint(battle, origin),
    e = Math.max(0, distanceXZ(origin, target) - 1.5)
  ;((n.dir = yawTo(origin, target)), moveWithinArena(battle, origin, n.dir, Math.min(e, (r - n.last) * n.reach)), (n.last = r))
}
var /** @type {(window: Sk.Window) => (action: Sk.Attack, time: number) => { progress: number, stage: string } | null} */ St = (t) => (o, n) => {
    let r = n - o.start
    return o.follow || r < t.opens || r > t.closes
      ? null
      : {
          progress: (t.closes - r) / (t.closes - t.opens),
          stage: 'II',
        }
  },
  lt = /** @param {Sk.Attack | Sk.HammerAction} t */ (t) => t.release == null && t.hold?.releasedAt == null,
  /** @type {(charge: Sk.Charge, rate?: (elapsed: number) => string) => (action: Sk.Attack | Sk.HammerAction, time: number) => {progress: number, stage: string} | null} */
  jt =
    (t, o = (/** @type {number} */ n) => chargeRating(n, t)) =>
    (n, r) => {
      if (!lt(n)) return null
      let s = r - n.start
      return {
        progress: s / t.limit,
        stage: o(s),
      }
    }
/** @param {Sk.Fighter} t @param {Partial<Pick<Sk.Attack,"hold"|"length">>} o @param {{limit: number}} n */
function Lt(t, o, n) {
  ;((o.hold = t.queue?.hold ?? {
    key: null,
    releasedAt: 0,
  }),
    (o.length = n.limit + 0.7))
}
/** @param {Sk.Battle} t @param {Sk.Fighter} origin @param {Sk.Charging} n @param {number} r @param {Sk.Charge} s */
function Bt(t, origin, n, r, s) {
  let e = Math.min(n.hold.releasedAt ?? s.limit, s.limit)
  return r + 1e-8 < Math.max(e, 0.14)
    ? !1
    : ((n.release = r),
      (n.grade = chargeRating(e, s)),
      (n.power = clamp(e / s.perfectStart)),
      (n.impact = r),
      (n.length = r + 0.68),
      (n.dir = yawTo(origin, aimPoint(t, origin))),
      !0)
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} unit @param {Sk.Attack} n */
function Dt(battle, unit, n) {
  let target = currentTarget(battle, unit)
  target && n.connected && n.grade === '完美' && addPoiseDamage(battle, target, 0.18, 0.87)
}
/** @param {Sk.Fighter} position @param {Sk.Weapon} [weapon] @returns {Sk.Echo} */
function F(position, weapon = position.weapon) {
  return {
    x: position.x,
    y: 0,
    z: position.z,
    yaw: position.yaw,
    weapon,
    secondary: weapon === position.weapon ? position.secondary : position.weapon,
    clip: null,
    time: 0,
    loop: !1,
    pitch: 0,
    shown: null,
    trail: 0,
    dashing: !1,
    opacity: 1,
  }
}
/** @param {Sk.Battle} battle @param {Sk.PlanarPoint} position @param {number} n */
function g(battle, position, n) {
  let ring = battle.rules.ring
  if (ring === null) return position
  let s = ring - n,
    root = Math.sqrt(position.x * position.x + position.z * position.z)
  return (root > s && ((position.x *= s / root), (position.z *= s / root)), position)
}
/** @param {Sk.Window} t */
function Gt(t) {
  return [
    [0, t.id],
    [(t.opens + t.closes) / 2, t.id],
  ]
}
/** @param {Sk.Charge} t */
function Pt(t) {
  return [
    [
      0,
      t.id,
      t.weapon,
      {
        hold: (t.perfectStart + t.perfectEnd) / 2,
      },
    ],
  ]
}
var b = [0.417, 0.233, 0.233, 0.25],
  Ft = b.map((t, index) => 'combo_attack_01_0' + (index + 1)),
  tt = b.map((t, index) => 'combo_attack_air_0' + (index + 1))
var radius = 3.3,
  A = 0.04,
  _ = 1.87,
  ot = 2.1,
  C = 1.395,
  w = 1.64,
  ut = PI - 0.3,
  nt = [0, 1, -1].map((t) => (TAU * t) / 3),
  L = Array.from(
    {
      length: 12,
    },
    (t, o) => ({
      owner: o % 3,
      t: 0.36 + 0.09 * o,
      reverse: Math.floor(o / 3) % 2 === 1,
      clip: ['dash_air_attack', ...tt.slice(1)][o % 4],
      at: [0.417, 0.25, 0.317, 0.25][o % 4],
    }),
  ),
  at = nt.map((t, index) => L.filter((n) => n.owner === index))
/** @param {Sk.Position & {yaw: number}} origin @param {Sk.PlanarPoint} target @param {number} angle @param {number} r @param {number} s */
function J(origin, target, angle, r, s) {
  ;((origin.x = target.x + r * cosAngle(angle)), (origin.z = target.z + r * sinAngle(angle)), (origin.y = s), (origin.yaw = yawTo(origin, target)))
}
/** @param {Sk.AnimatedEcho} actor @param {Sk.PlanarPoint} target @param {number} angle @param {number} r @param {number} s */
function it(actor, target, angle, r, s) {
  let e = at[r].findLast((T) => s >= T.t - 0.13),
    c = ot * easeOutCubic((s - 0.15) / 0.165)
  if ((J(actor, target, angle, radius, c), !e)) {
    setAnimationClip(actor, 'jump_combat_loop_0', s - 0.15, !0)
    return
  }
  let l = s - e.t,
    u = Math.min(0.061, e.t - 0.315, C - e.t),
    fraction = smoothStep01((l + u) / (u * 2)),
    fraction2 = e.reverse ? 1 - fraction : fraction,
    p = 4 * fraction * (1 - fraction),
    angle2 = angle + ut
  ;((actor.x = target.x + radius * lerp(cosAngle(angle), cosAngle(angle2), fraction2) + 0.26 * p * cosAngle((angle + angle2) * 0.5)),
    (actor.z = target.z + radius * lerp(sinAngle(angle), sinAngle(angle2), fraction2) + 0.26 * p * sinAngle((angle + angle2) * 0.5)),
    (actor.y = c - 0.55 * p),
    (actor.yaw = yawTo(actor, target)),
    setAnimationClip(actor, e.clip, e.at + l),
    (actor.trail = 1),
    (actor.dashing = Math.abs(l) < u))
}
/** @param {Sk.AnimatedEcho[]} t @param {Pick<ReturnType<typeof dt>,"center"|"angle"|"from">} state @param {number} s */
function pt(t, { center, angle, from }, s) {
  for (let [e, actor] of t.entries()) {
    let l = angle + nt[e]
    if (
      ((actor.dashing = !1),
      (actor.trail = 0),
      (actor.opacity = e ? smoothStep01((s - A) / 0.064) * (1 - smoothStep01((s - _) / 0.12)) : 1),
      s < 0.15)
    ) {
      let fraction = easeOutCubic((s - A) / (0.15 - A))
      ;(J(actor, center, l, radius, 0),
        (actor.x = lerp(from.x, actor.x, fraction)),
        (actor.z = lerp(from.z, actor.z, fraction)),
        (actor.y = from.y * (1 - fraction)),
        setAnimationClip(actor, 'combo_attack_01_01', 0.39 + s),
        (actor.trail = 1),
        (actor.dashing = !0))
    } else if (s < C) it(actor, center, l, e, s)
    else {
      let fraction2 = easeOutCubic((s - C) / (w - C)),
        fraction3 = clamp((s - w) / (_ - w))
      ;(J(actor, center, l, lerp(radius, 1.94, fraction2) - 0.38 * fraction3, ot * (1 + fraction2) - 4.2 * fraction3 * fraction3),
        s < 1.531
          ? setAnimationClip(actor, 'attack_air_to_floor_02_start', (s - C) * 1.7)
          : s < 1.802
            ? setAnimationClip(actor, 'attack_air_to_floor_02_loop', s - 1.531)
            : setAnimationClip(actor, 'attack_air_to_floor_02_end', s - 1.802),
        (actor.trail = s >= w && s < _ ? 1 : 0))
    }
  }
}
/** @param {Sk.Battle} t @param {Sk.Fighter} position @param {Sk.LiveUnit} position2 */
function dt(t, position, position2) {
  return {
    center: g(
      t,
      {
        x: position2.x,
        z: position2.z,
      },
      3.35,
    ),
    angle: atan2Angle(position.z - position2.z, position.x - position2.x),
    from: {
      x: position.x,
      z: position.z,
      y: position.y,
    },
    startBoss: {
      x: position2.x,
      z: position2.z,
    },
    t: 0,
    cuts: 0,
    echoes: [F(position), F(position)],
  }
}
/** @param {Sk.Battle} battle @param {Sk.Fighter} o @param {ReturnType<typeof dt>} n @param {number} r @param {Sk.LiveUnit} position */
function ft(battle, o, n, r, position) {
  let e = n.t,
    time = (n.t += r),
    { center, angle, startBoss } = n
  if (
    (e < A &&
      time >= A &&
      battle.emit('split', o, center.x, 0, center.z, {
        angle,
        radius,
      }),
    time < _)
  ) {
    let fraction = smoothStep01(time / 0.29)
    battle.restrain(position, {
      x: lerp(startBoss.x, center.x, fraction),
      z: lerp(startBoss.z, center.z, fraction),
      time,
      reel: 0.37,
      lead: 0.04,
      cycle: 0.27,
    })
  }
  for (pt([o, ...n.echoes], n, time); n.cuts < L.length && L[n.cuts].t <= time;) {
    let i = L[n.cuts++],
      p = finisherPayload(battle, o, position, n, 9, !1, n.cuts - 1)
    battle.emit('cut', o, position.x, 1.54, position.z, {
      ...p,
      echo: i.owner,
    })
  }
  if ((e < w && time >= w && battle.emit('dive', o, center.x, 0, center.z), e < _ && time >= _)) {
    let i = finisherPayload(battle, o, position, n, 136, !0, n.cuts)
    battle.emit('finish', o, center.x, 0, center.z, i)
  }
  return time >= _ + 0.12
}
var Rt = Object.freeze({
  begin: dt,
  advance: ft,
})
var /** @type {Wm.RGB} */ ht = [1, 0.61, 0.15],
  /** @type {Wm.RGB} */
  xt = [0.47, 0.88, 1]
/** @param {Wm.Fx} t @param {Pick<Wm.SourceMotion,"chargeAt"|"tint"|"accent"> & {charge:number}} o @param {number} n @param {number} r */
function Yt(t, o, n, r) {
  let charge = o.charge,
    e = E(t.t, 0, charge),
    c = e * E(t.t, charge + 0.38, charge) * (0.31 + 0.69 * n)
  if (!c) return
  let { tip, shield, root } = t.current,
    i = o.chargeAt === 'shield' ? shield : tip,
    p = o.tint ?? xt,
    d = o.accent ?? ht,
    T = r + t.t,
    st = 0.14 + 0.44 * n + 0.033 * Math.sin(T * 9),
    rt = t.floor(root)
  if (
    (t.glint(i, st, d, c * 0.91),
    t.illuminate(i, p, 1.52 * c),
    t.arc(rt, vector3, 0.94, -0.4, TAURef * n, 0.018, d, c * 2.5),
    !t.reduced)
  )
    for (let index = 0; index < 64; index++) {
      let z = (T * 1.49 + q(43 * index)) % 1,
        angle = q(index + 200) * TAURef + z * 2.63,
        B = q(index + 300) * 2 - 1,
        root2 = Math.sqrt(1 - B * B),
        H = t.v(Math.cos(angle) * root2, B, Math.sin(angle) * root2),
        K = t.offset(i, H, (1 - z * z) * (1.39 - 0.32 * e)),
        ct = t.offset(K, H, 0.02 + 0.17 * z * z)
      t.light.line(K, ct, 0.012 + 0.011 * q(index + 517), index % 3 ? p : d, c * Math.sin(z * Math.PI) * 2.6)
    }
}
export {
  Ft as a,
  tt as b,
  Mt as c,
  $ as d,
  kt as e,
  vt as f,
  qt as g,
  Ct as h,
  At as i,
  Tt as j,
  It as k,
  St as l,
  lt as m,
  jt as n,
  Lt as o,
  Bt as p,
  Dt as q,
  F as r,
  g as s,
  Gt as t,
  Pt as u,
  pt as v,
  Rt as w,
  Yt as x,
}
