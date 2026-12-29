import { d as E, f as Z, h as q } from '../effects/brush-strokes.js'
import {
  moveWithinArena,
  currentTarget,
  aimPoint,
  setAnimationClip,
  addPoiseDamage,
  Y as D,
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
import { q as TAURef } from '../animation/idle.js'
import { chargeRating } from '../config/rules.js'
var Mt = (t) => 'review_' + t,
  et = new Set([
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
  $ = (t) => Math.min(6, (t.count ?? 1) + 1)
function kt(t, o, n, r) {
  if (!et.has(n) || (t.id === 'attack' && n === 'attack')) return 1
  if (t.dive != null) return t.connected && r < t.length ? $(t) : 1
  if (o == null || r < o || r >= t.length || (t.id === 'sky' && r > 0.91)) return 1
  let s = t.next < t.hits?.length || (t.pulse != null && t.pulse !== 3)
  return t.id === 'attack' && s ? 1 : $(t)
}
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
function qt(t, o) {
  let n = t.action
  if (n?.id !== o.id || o.opens == null) return !1
  let r = t.clock - n.start
  return (r >= o.opens - 1e-8 && r <= o.closes + 1e-8 && (n.follow = !0), !0)
}
function Ct(t, o) {
  t.emit('swing', o, o.x, o.y + 1, o.z)
}
function At(t, o, n) {
  ;((n.count = Math.min(6, n.count + 1)),
    t.emit('link', o, o.x, o.y + 1, o.z, {
      count: n.count,
      skill: n.id,
    }))
}
function Tt(t, o, n, r, s) {
  return (
    (o.stride = null),
    (o.air = 0),
    (o.airJump = null),
    (o.combo = 0),
    (o.action = {
      id: n,
      count: r,
      cross: s,
      airborne: o.y > 0.45,
      start: o.clock,
      dir: yawTo(o, aimPoint(t, o)),
      y: o.y,
      last: 0,
      next: 0,
    }),
    o.action
  )
}
function It(t, o, n, r) {
  let s = aimPoint(t, o),
    e = Math.max(0, distanceXZ(o, s) - 1.5)
  ;((n.dir = yawTo(o, s)), moveWithinArena(t, o, n.dir, Math.min(e, (r - n.last) * n.reach)), (n.last = r))
}
var St = (t) => (o, n) => {
    let r = n - o.start
    return o.follow || r < t.opens || r > t.closes
      ? null
      : {
          progress: (t.closes - r) / (t.closes - t.opens),
          stage: 'II',
        }
  },
  lt = (t) => t.release == null && t.hold?.releasedAt == null,
  jt =
    (t, o = (n) => chargeRating(n, t)) =>
    (n, r) => {
      if (!lt(n)) return null
      let s = r - n.start
      return {
        progress: s / t.limit,
        stage: o(s),
      }
    }
function Lt(t, o, n) {
  ;((o.hold = t.queue?.hold ?? {
    key: null,
    releasedAt: 0,
  }),
    (o.length = n.limit + 0.7))
}
function Bt(t, o, n, r, s) {
  let e = Math.min(n.hold.releasedAt ?? s.limit, s.limit)
  return r + 1e-8 < Math.max(e, 0.14)
    ? !1
    : ((n.release = r),
      (n.grade = chargeRating(e, s)),
      (n.power = clamp(e / s.perfectStart)),
      (n.impact = r),
      (n.length = r + 0.68),
      (n.dir = yawTo(o, aimPoint(t, o))),
      !0)
}
function Dt(t, o, n) {
  let r = currentTarget(t, o)
  r && n.connected && n.grade === '完美' && addPoiseDamage(t, r, 0.18, 0.87)
}
function F(t, o = t.weapon) {
  return {
    x: t.x,
    y: 0,
    z: t.z,
    yaw: t.yaw,
    weapon: o,
    secondary: o === t.weapon ? t.secondary : t.weapon,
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
function g(t, o, n) {
  let r = t.rules.ring
  if (r === null) return o
  let s = r - n,
    e = Math.sqrt(o.x * o.x + o.z * o.z)
  return (e > s && ((o.x *= s / e), (o.z *= s / e)), o)
}
function Gt(t) {
  return [
    [0, t.id],
    [(t.opens + t.closes) / 2, t.id],
  ]
}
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
  Ft = b.map((t, o) => 'combo_attack_01_0' + (o + 1)),
  tt = b.map((t, o) => 'combo_attack_air_0' + (o + 1))
var y = 3.3,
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
  at = nt.map((t, o) => L.filter((n) => n.owner === o))
function J(t, o, n, r, s) {
  ;((t.x = o.x + r * cosAngle(n)), (t.z = o.z + r * sinAngle(n)), (t.y = s), (t.yaw = yawTo(t, o)))
}
function it(t, o, n, r, s) {
  let e = at[r].findLast((T) => s >= T.t - 0.13),
    c = ot * easeOutCubic((s - 0.15) / 0.165)
  if ((J(t, o, n, y, c), !e)) {
    setAnimationClip(t, 'jump_combat_loop_0', s - 0.15, !0)
    return
  }
  let l = s - e.t,
    u = Math.min(0.061, e.t - 0.315, C - e.t),
    a = smoothStep01((l + u) / (u * 2)),
    i = e.reverse ? 1 - a : a,
    p = 4 * a * (1 - a),
    d = n + ut
  ;((t.x = o.x + y * lerp(cosAngle(n), cosAngle(d), i) + 0.26 * p * cosAngle((n + d) * 0.5)),
    (t.z = o.z + y * lerp(sinAngle(n), sinAngle(d), i) + 0.26 * p * sinAngle((n + d) * 0.5)),
    (t.y = c - 0.55 * p),
    (t.yaw = yawTo(t, o)),
    setAnimationClip(t, e.clip, e.at + l),
    (t.trail = 1),
    (t.dashing = Math.abs(l) < u))
}
function pt(t, { center: o, angle: n, from: r }, s) {
  for (let [e, c] of t.entries()) {
    let l = n + nt[e]
    if (
      ((c.dashing = !1),
      (c.trail = 0),
      (c.opacity = e ? smoothStep01((s - A) / 0.064) * (1 - smoothStep01((s - _) / 0.12)) : 1),
      s < 0.15)
    ) {
      let u = easeOutCubic((s - A) / (0.15 - A))
      ;(J(c, o, l, y, 0),
        (c.x = lerp(r.x, c.x, u)),
        (c.z = lerp(r.z, c.z, u)),
        (c.y = r.y * (1 - u)),
        setAnimationClip(c, 'combo_attack_01_01', 0.39 + s),
        (c.trail = 1),
        (c.dashing = !0))
    } else if (s < C) it(c, o, l, e, s)
    else {
      let u = easeOutCubic((s - C) / (w - C)),
        a = clamp((s - w) / (_ - w))
      ;(J(c, o, l, lerp(y, 1.94, u) - 0.38 * a, ot * (1 + u) - 4.2 * a * a),
        s < 1.531
          ? setAnimationClip(c, 'attack_air_to_floor_02_start', (s - C) * 1.7)
          : s < 1.802
            ? setAnimationClip(c, 'attack_air_to_floor_02_loop', s - 1.531)
            : setAnimationClip(c, 'attack_air_to_floor_02_end', s - 1.802),
        (c.trail = s >= w && s < _ ? 1 : 0))
    }
  }
}
function dt(t, o, n) {
  return {
    center: g(
      t,
      {
        x: n.x,
        z: n.z,
      },
      3.35,
    ),
    angle: atan2Angle(o.z - n.z, o.x - n.x),
    from: {
      x: o.x,
      z: o.z,
      y: o.y,
    },
    startBoss: {
      x: n.x,
      z: n.z,
    },
    t: 0,
    cuts: 0,
    echoes: [F(o), F(o)],
  }
}
function ft(t, o, n, r, s) {
  let e = n.t,
    c = (n.t += r),
    { center: l, angle: u, startBoss: a } = n
  if (
    (e < A &&
      c >= A &&
      t.emit('split', o, l.x, 0, l.z, {
        angle: u,
        radius: y,
      }),
    c < _)
  ) {
    let i = smoothStep01(c / 0.29)
    t.restrain(s, {
      x: lerp(a.x, l.x, i),
      z: lerp(a.z, l.z, i),
      time: c,
      reel: 0.37,
      lead: 0.04,
      cycle: 0.27,
    })
  }
  for (pt([o, ...n.echoes], n, c); n.cuts < L.length && L[n.cuts].t <= c;) {
    let i = L[n.cuts++],
      p = D(t, o, s, n, 9, !1, n.cuts - 1)
    t.emit('cut', o, s.x, 1.54, s.z, {
      ...p,
      echo: i.owner,
    })
  }
  if ((e < w && c >= w && t.emit('dive', o, l.x, 0, l.z), e < _ && c >= _)) {
    let i = D(t, o, s, n, 136, !0, n.cuts)
    t.emit('finish', o, l.x, 0, l.z, i)
  }
  return c >= _ + 0.12
}
var Rt = Object.freeze({
  begin: dt,
  advance: ft,
})
var ht = [1, 0.61, 0.15],
  xt = [0.47, 0.88, 1]
function Yt(t, o, n, r) {
  let s = o.charge,
    e = E(t.t, 0, s),
    c = e * E(t.t, s + 0.38, s) * (0.31 + 0.69 * n)
  if (!c) return
  let { tip: l, shield: u, root: a } = t.current,
    i = o.chargeAt === 'shield' ? u : l,
    p = o.tint ?? xt,
    d = o.accent ?? ht,
    T = r + t.t,
    st = 0.14 + 0.44 * n + 0.033 * Math.sin(T * 9),
    rt = t.floor(a)
  if (
    (t.glint(i, st, d, c * 0.91),
    t.illuminate(i, p, 1.52 * c),
    t.arc(rt, Z, 0.94, -0.4, TAURef * n, 0.018, d, c * 2.5),
    !t.reduced)
  )
    for (let h = 0; h < 64; h++) {
      let z = (T * 1.49 + q(43 * h)) % 1,
        O = q(h + 200) * TAURef + z * 2.63,
        B = q(h + 300) * 2 - 1,
        U = Math.sqrt(1 - B * B),
        H = t.v(Math.cos(O) * U, B, Math.sin(O) * U),
        K = t.offset(i, H, (1 - z * z) * (1.39 - 0.32 * e)),
        ct = t.offset(K, H, 0.02 + 0.17 * z * z)
      t.light.line(K, ct, 0.012 + 0.011 * q(h + 517), h % 3 ? p : d, c * Math.sin(z * Math.PI) * 2.6)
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
