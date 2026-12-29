import { validateMove, indexMoves, advanceCues } from '../combat/actions.js'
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
  $ as St,
  moveWithinArena,
  turnTowards,
  separateFromSolids,
  currentTarget,
  aimPoint,
  setAnimationClip,
  advanceLoopingClip,
  R as Ft,
  applyHitstop,
  applyRecoil,
  addPoiseDamage,
  Y as kt,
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
var Ho = [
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
function Uo(o, n) {
  if (n.id !== Fo) {
    if (!n.step) throw new TypeError(`Weapon ${o} has no step for ${n.id}`)
    if (!n.begin && n.id !== 'hurt') throw new TypeError(`Weapon ${o} cannot begin ${n.id}`)
  }
}
function sn(o) {
  for (let c of Ho) if (o[c] == null) throw new TypeError(`Weapon ${o.id ?? '?'} is missing ${c}`)
  let n = indexMoves('Weapon ' + o.id, o.moves)
  for (let c of Io) if (!n.has(c)) throw new TypeError(`Weapon ${o.id} is missing the ${c} skill`)
  for (let c of Do)
    if (!n.get(c)?.reaction) throw new TypeError(`Weapon ${o.id} is missing its ${c} reaction`)
  for (let c of n.values()) Uo(o.id, c)
  if (!o.demo.combo?.cues?.length) throw new TypeError(`Weapon ${o.id} is missing its combo demo`)
  let { gait: t = null, fall: e, air: s, squaresUp: a = !1 } = o.motion
  if (!e?.clip || !s?.length) throw new TypeError(`Weapon ${o.id} is missing its fall pose or air clips`)
  let r = Object.freeze({
    gait: t,
    fall: e,
    air: new Set([e.clip, ...s]),
    squaresUp: a,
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
    moves: n,
    skills: Object.freeze(o.moves.filter((c) => !c.reaction)),
    motion: r,
  })
}
function ia(o, n = null) {
  let t = new Map()
  for (let a of o) {
    if (t.has(a.id)) throw new RangeError('Weapon defined twice: ' + a.id)
    t.set(a.id, a)
  }
  for (let a of Object.keys(n?.duos ?? {}))
    for (let r of a.split('+')) if (!t.has(r)) throw new RangeError(`Duo ${a} names an unknown weapon`)
  let e = new Set(o.flatMap((a) => [...a.motion.air])),
    s = new Map(
      o.map(({ id: a, motion: r }) => [
        a,
        Object.freeze({
          ...r,
          air: e,
        }),
      ]),
    )
  return Object.freeze({
    weapons: t,
    pairing: n,
    motions: s,
  })
}
var Zo = ['fwd', 'fl', 'l', 'bl', 'bwd', 'br', 'r', 'fr'],
  Ot = Math.PI / 4,
  Yn = 2,
  Ko = 6,
  Bn = 3,
  Jo = 5,
  xn = 0.05
function an({
  idle: o,
  upper: n = [],
  walk: t,
  jog: e,
  lateral: s = [],
  retreat: a = [],
  sprint: r,
  shift: c,
  freeSprint: l = !1,
}) {
  let i = [],
    p = ([k, m, y, b]) =>
      i.push({
        clip: k,
        seconds: m,
        span: m * y,
        plant: b,
      }) - 1,
    f = (k) =>
      Zo.map((m) => {
        if (!k[m]) throw new Error('Gait is missing the ' + m + ' cycle')
        return p(k[m])
      }),
    u = {
      idle: o,
      upper: new Set(n),
      walk: f(t),
      jog: f(e),
      lateral: s.map(p),
      retreat: a.map(p),
      sprint: p(r),
      shift: c,
      freeSprint: l,
      tracks: i,
    }
  return ((u.clips = [o, ...new Set(i.map((k) => k.clip))]), (u.ground = new Set(u.clips)), Object.freeze(u))
}
function No(o) {
  return {
    gait: o,
    phase: 0,
    weight: 0,
    yaw: 0,
    idle: o.idle,
    full: !1,
    tracks: o.tracks.map((n) => ({
      ...n,
      weight: 0,
      time: 0,
    })),
    targets: new Float32Array(o.tracks.length),
  }
}
var Ct = (o, [n, t]) => smoothStep01((o - n) / t)
function Hn(o, n, t, e, s, a, r) {
  let c = t === Yn || t === Ko,
    { shift: l } = o,
    i = t === 0 && a ? Ct(s, l.sprint) : 0,
    p = Ct(s, c ? l.strafe : l.jog),
    f = c ? r : 0,
    u = o.retreat.length && (t === Bn || t === Jo) ? Ct(s, l.retreat) : 0
  ;((n[o.walk[t]] += e * (1 - p)),
    (n[o.jog[t]] += e * p * (1 - i - f - u)),
    i && (n[o.sprint] += e * i),
    f && (n[o.lateral[t === Yn ? 0 : 1]] += e * p * f),
    u && (n[o.retreat[t === Bn ? 0 : 1]] += e * p * u))
}
function Xo(o, n) {
  return !n || o.y > 0.001 || o.strideOrigin?.planted
    ? !1
    : !!o.stride || n.ground.has(o.clip) || n.upper.has(o.clip)
}
function Vo(o, n, { fall: t, air: e }, s) {
  if (e.has(o.clip)) return null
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
    o.footwork !== a || r.clip !== t.clip
      ? ((r.clip = t.clip), (r.time = t.hold ?? 0))
      : t.hold == null && (r.time += s),
    a
  )
}
function te(o, n, t, e, s, { aim: a = null, sprint: r = !1, held: c = !1 } = {}) {
  if (((n.stepped = !1), t && !c && o.y > xn)) return ((o.footwork = Vo(o, n, t, s)), !1)
  let l = t?.gait
  if (c || !Xo(o, l)) return ((o.footwork = null), !1)
  n.footwork?.gait !== l && (n.footwork = No(l))
  let i = n.footwork,
    p = l.upper.has(o.clip)
  if (o.footwork !== i) {
    ;((i.phase = 0), (i.weight = 0), (i.yaw = o.displayYaw ?? e.yaw))
    for (let $ of i.tracks) $.weight = 0
  }
  ;((o.footwork = i), (i.full = !p))
  let f = shortestAngleDelta(i.yaw, p && a != null ? a : o.yaw),
    u = s * (p ? 15 : 8.4),
    k = clamp(f, -u, u)
  ;((i.yaw += k), (o.displayYaw = i.yaw))
  let m = o.strideOrigin ?? e,
    y = o.x - m.x,
    b = o.z - m.z,
    M = Math.min(7.2, lengthXZ(y, b) / s),
    C = clamp((Math.abs(k) / s - 0.32) * 0.34, 0, 1.55),
    D = M < 0.08 && C > 0,
    P = D ? C : M,
    zt = D ? 0.48 * smoothStep01(C / 0.76) : smoothStep01(M / 1.33)
  if (
    ((i.weight = lerp(i.weight, zt, 1 - expScalar(-s * (zt > i.weight ? 39 : 21)))),
    zt === 0 && i.weight < 0.002 && (i.weight = 0),
    P < 0.08)
  )
    return !0
  let vt = D ? Math.sign(k) * 2 : shortestAngleDelta(i.yaw, atan2Angle(y, b)) / Ot,
    Gt = Math.floor(vt),
    gt = vt - Gt,
    $t = (Gt + 8) % 8,
    wn = ($t + 1) % 8,
    Lt = sinAngle((1 - gt) * Ot),
    Yt = sinAngle(gt * Ot),
    { targets: Bt } = i
  Bt.fill(0)
  let An = (r || l.freeSprint) && !p,
    { shift: kn } = l,
    Ht = l.lateral.length ? Ct(P, kn.lateral) : 0
  ;(Ht && kn.lateralYaw && (Ht *= Ct(Math.abs(vt) * Ot, kn.lateralYaw)),
    Hn(l, Bt, $t, Lt / (Lt + Yt), P, An, Ht),
    Hn(l, Bt, wn, Yt / (Lt + Yt), P, An, Ht))
  let hn = 0,
    On = 0,
    Lo = 1 - expScalar(-s * 40)
  for (let $ = 0; $ < i.tracks.length; $++) {
    let pt = i.tracks[$]
    ;((pt.weight = lerp(pt.weight, Bt[$], Lo)),
      pt.weight < 5e-4 && (pt.weight = 0),
      (hn += pt.weight),
      (On += pt.weight * pt.span))
  }
  let Yo = i.phase,
    Bo = ((P * hn) / Math.max(0.01, On)) * ((Lt + Yt) / sinAngle(Ot))
  i.phase += s * clamp(Bo, 0.87, 2.65)
  for (let $ of i.tracks) $.weight && (($.weight /= hn), ($.time = ((i.phase + $.plant) % 1) * $.seconds))
  return (
    (n.stepped =
      !D &&
      !o.dashing &&
      i.weight > 0.45 &&
      Math.floor((Yo + 0.095) * 2) !== Math.floor((i.phase + 0.095) * 2)),
    !0
  )
}
function _a(o, n, t, e, s, a) {
  let r = te(o, n, t, e, s, a)
  return (r || (o.displayYaw = void 0), r)
}
function ne(o, { seconds: n, distanceMm: t }) {
  let e = 0,
    s = t.length - 1
  for (; s - e > 1;) {
    let r = (s + e) >> 1
    t[r] <= o ? (e = r) : (s = r)
  }
  let a = (o - t[e]) / (t[s] - t[e])
  return (n * (e + a)) / (t.length - 1)
}
function oe(o, n, t, e) {
  let s = e?.cast
  if (!n || s?.key !== n.move || t.clip !== n.clip) return null
  ;((o.entry = s.index === 0), (o.recovery = s.index === s.sweeps), (o.time = t.time))
  let a = clamp(1 - (s.follow - e.clock) / n.seconds),
    r = a > 0.5,
    c = o.recovery || (!o.entry && r) ? s.to : s.from,
    l = c.x - t.x,
    i = c.z - t.z,
    p = cosAngle(t.displayYaw),
    f = sinAngle(t.displayYaw)
  if (((o.x = p * l - f * i), (o.z = f * l + p * i), o.recovery)) return o
  if (o.entry) {
    let D = s.to.x - s.from.x,
      P = s.to.z - s.from.z
    return ((o.reach = f * D + p * P), (o.endX = o.x + p * D - f * P), (o.endZ = o.z + o.reach), o)
  }
  o.yaw = s.yaw + (r ? s.turn : 0) - t.displayYaw
  let u = lengthXZ(s.stride, s.turn * 0.6),
    k = Math.sqrt(clamp(u / n.maxStride)) * smoothStep01(u / 0.45),
    m = n.support * (1.7 - 0.7 * k),
    y = Math.min(a, 1 - a) * n.seconds,
    b = clamp((y - m) / (n.seconds - 2 * m)),
    M = 4 * b * (1 - b)
  ;((o.plant = 1 - smoothStep01(b / 0.28)), (o.orbit = 1 - M * k))
  let C = y / m
  return (
    (o.load = r ? n.compression * k * smoothStep01(C / 0.55) * smoothStep01((1 - C) / 0.45) : 0),
    (t.y = n.height * k * M),
    (o.tuck = n.tuck * k * M * M),
    o
  )
}
function fa(o) {
  if (!o) return null
  let n = o.distanceMm.at(-1),
    t = {
      clip: o.left,
      weight: 1,
      time: 0,
    },
    e = {
      idle: o.idle,
      full: !0,
      weight: 0,
      tracks: [t],
    },
    s = {},
    a,
    r,
    c,
    l,
    i
  return (p, f, u) => {
    ;(f == null && ((a = p.x), (r = p.z), (c = p.yaw), (i = !1), (e.weight = 0), (f = 0)),
      p.clip === o.clip
        ? (i || (l = o.start * n),
          (l = (l + 1e3 * lengthXZ(p.x - a, p.z - r)) % n),
          (p.time = ne(l, o)),
          (i = !0))
        : (i = !1),
      (a = p.x),
      (r = p.z),
      (p.footwork = null))
    let k = p.clip === o.idle,
      m = shortestAngleDelta(c, p.yaw),
      y = (k ? 5.4 : 14) * f,
      b = clamp(m, -y, y)
    if (((c += b), (p.displayYaw = c), (p.pivotStep = oe(s, o.pivot, p, u)), !k)) {
      e.weight = 0
      return
    }
    if (
      (e.weight === 0 && Math.abs(m) > 0.18 && ((t.clip = m > 0 ? o.left : o.right), (t.time = 0)),
      e.weight || Math.abs(m) > 0.18)
    ) {
      t.time = Math.min(o.turnSeconds, t.time + f)
      let M = smoothStep01((Math.abs(m) - 0.02) / 0.94)
      ;((e.weight = Math.max(M, e.weight - f * 2)), e.weight && (p.footwork = e))
    }
  }
}
var ee = 'gun_atk_jumpshot_a_all',
  Tt = et(ee),
  zn = 'gun_aerial_barrage',
  bn = 0.172,
  In = 0.222,
  se = 0.296,
  ae = 0.39,
  re = 0.11
function ce(o, n, t, e) {
  if (e < t) return n ? (bn * e) / t : bn
  let s = e - t
  return o ? Math.min(ae, se + s) : In - (In - bn) * smoothStep01(s / re)
}
function Dn(o, n, t, e) {
  return t <= xn
    ? [o.clip, e]
    : o.pulse == null
      ? [o.id === 'arc' ? zn : o.clip, e]
      : [Tt, ce(o.pulse % 2 === 1, !o.settled, n, e)]
}
var rt = 28 / 30,
  I = 24 / 30,
  Fn = an({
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
var rn = 4.4,
  cn = 0.1,
  bt = 1.5,
  Et = 1.72,
  le = 1.9
function ie(o, n, t, e) {
  return (
    (n.stride = null),
    {
      center: tn(
        o,
        {
          x: t.x,
          z: t.z,
        },
        rn,
      ),
      count: e,
      angle: atan2Angle(n.z - t.z, n.x - t.x),
      from: {
        x: n.x,
        y: n.y,
        z: n.z,
      },
      startBoss: {
        x: t.x,
        z: t.z,
      },
      t: 0,
      shots: 0,
    }
  )
}
function pe({ center: o, angle: n, from: t, t: e }, s) {
  let a = easeOutCubic(e / 0.19),
    r = smoothStep01((e - cn) / (bt - cn)),
    c = smoothStep01((e - bt) / (Et - bt)),
    l = n - sinAngle(r * PI) * 0.44
  ;((s.x = lerp(t.x, o.x + cosAngle(l) * rn, a)), (s.z = lerp(t.z, o.z + sinAngle(l) * rn, a)))
  let i = 1.9 + 1.45 * sinAngle(PI * clamp(e / 1.22))
  ;((s.y = lerp(t.y, i * (1 - c), a)),
    (s.yaw = yawTo(s, o)),
    (s.dashing = e < 0.18 || (e > bt && e < Et)),
    (s.trail = 0),
    setAnimationClip(s, 'gun_storm', e))
}
function de(o, n, t, e, s) {
  let a = t.t,
    r = (t.t += e),
    { center: c, angle: l, startBoss: i, count: p } = t
  if (r < Et) {
    let f = smoothStep01(r / 0.28)
    o.restrain(s, {
      x: lerp(i.x, c.x, f),
      z: lerp(i.z, c.z, f),
      time: r,
      reel: 0.34,
      lead: 0,
      cycle: 0.28,
    })
  }
  for (
    pe(t, n),
      a < cn &&
        r >= cn &&
        o.emit('split', n, c.x, 0, c.z, {
          angle: l,
          radius: rn,
        });
    t.shots < 18 && r >= 0.21 + t.shots * 0.075;
  ) {
    let f = t.shots++,
      u = Math.floor(f / 3),
      k = f % 3,
      m = kt(o, n, s, t, 7, !1, f)
    o.emit('bolt', n, s.x, 1.55, s.z, {
      ...m,
      skill: 'ult',
      count: p,
      hand: k ? null : u % 2 ? 'left' : 'right',
      crown: k ? u + (k === 2 ? 6 : 0) : null,
      index: f,
      finisher: f >= 15,
    })
  }
  if ((a < bt && r >= bt && o.emit('dive', n, c.x, 0, c.z), a < Et && r >= Et)) {
    let f = kt(o, n, s, t, 114 + 20 * (p - 1), !0, t.shots)
    o.emit('finish', n, c.x, 0, c.z, {
      count: p,
      ...f,
    })
  }
  return r >= le
}
var Qn = Object.freeze({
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
  [Un, fe, ue, me, Zn, Kn] = _e.map(et),
  ft = Object.fromEntries(gunnerSkills.map((o) => [o.id, o])),
  qt = (o, n, t = n) =>
    o.map((e, s) => ({
      at: e,
      power: s + 1 === o.length ? t : n,
    })),
  Jn = (o, n) => 1 - 0.66 * smoothStep01((distanceXZ(o, n) - 9.8) / 9)
function we({ links: o }, n, t, e) {
  return !o ||
    !o.into.includes(t) ||
    e < o.at ||
    e >= n.length ||
    (o.volley && (n.next < n.hits.length || (n.pulse != null && n.pulse !== 3))) ||
    e > o.until
    ? 1
    : n.count + 1
}
function Nn(o, n, t, e, s = 1) {
  return {
    ...e,
    hits: (e.hits ?? []).map((a) => ({
      ...a,
    })),
    id: t,
    count: s,
    start: n.clock,
    y: n.y,
    dir: yawTo(n, aimPoint(o, n)),
    reach: 0,
    last: 0,
    echo: 0,
    next: 0,
  }
}
function Xn(o, n) {
  let t = o.x * cosAngle(n) - o.z * sinAngle(n)
  return n + (t > 0 ? -1 : 1) * PI * 0.5
}
function ke(o, n, t, e, s, a) {
  let r = aimPoint(n, t),
    c = !!e.decoy && a === 0,
    l = e.pulse ?? a,
    i = e.pulse == null ? a + 1 === e.hits.length : l === ln.length - 1,
    p = s.power * Jn(c ? e.decoy : t, r) * Ft(n, t, e),
    f = St(n, t, p)
  ;(n.emit('bolt', t, r.x, relativeHeight(t, r) + 1.53, r.z, {
    ...f,
    skill: e.id,
    count: e.count,
    hand: l % 2 ? 'left' : 'right',
    index: l,
    finisher: i,
    decoy: c,
  }),
    i && !f?.intercepted && applyHitstop(n, t, o.hitstop ?? 0.034))
}
function Vn(o, n, t, e, s, a) {
  let r = Math.min(1, lengthXZ(t.x, t.z))
  if (r < 0.03) {
    ;((n.stride = null), s || advanceLoopingClip(n, 'gun_idle', e))
    return
  }
  let c = directionYaw(t),
    l = shortestAngleDelta(n.yaw, c),
    i = Math.abs(l) < 0.9,
    p = i ? 'gun_run' : Math.abs(l) > 2.28 ? 'gun_back' : l > 0 ? 'gun_left' : 'gun_right',
    f = r * (s || (i ? 6.12 : 4.86))
  if ((moveWithinArena(o, n, c, e * f), a)) {
    n.stride = null
    return
  }
  let u = (n.stride ??= {
    clip: p,
    time: 0,
  })
  ;(u.clip !== p && ((u.clip = p), (u.time = 0)),
    (u.time += (e * f) / (i ? 5.68 : 3.95)),
    s || setAnimationClip(n, p, u.time, !0))
}
function he(o, n, t, e, s) {
  let a = e.travel,
    r = o.snap ? easeOutCubic(s / a) : smoothStep01(s / a)
  if ((moveWithinArena(n, t, e.dir, e.reach * (r - e.last)), (e.last = r), o.leap)) {
    let { rise: c, land: l, peak: i, snap: p } = o.leap,
      f = lerp(e.y, i, p ? easeOutCubic(s / c) : smoothStep01(s / c))
    ;((t.y = f * (1 - smoothStep01(1 + (s - l) / 0.34))),
      s >= l && !e.landed && ((e.landed = !0), n.emit('land', t, t.x, 0, t.z)))
    return
  }
  ;((t.dashing = !!o.dashing && s < a),
    o.hop && (t.y += o.hop * sinAngle(PI * r)),
    e.decoy &&
      ((e.decoy.opacity = 0.82 * (1 - smoothStep01((s - 0.32) / 0.23))),
      setAnimationClip(e.decoy, e.clip, s)),
    s >= e.echo && s < a - 0.055 && (emitAfterimage(n, t), (e.echo += o.echoes ?? 0.065)))
}
function to(o, n, t, e = 0.24) {
  n.y && ((n.lift ??= Math.max(0, n.y - o.y)), (o.y += n.lift * (1 - smoothStep01(t / e))))
}
function no(o, n, t, e = null, s = 0) {
  let a = e?.facing != null && s < e.travel * 0.62,
    r = a ? e.facing : yawTo(n, aimPoint(o, n))
  n.yaw += shortestAngleDelta(n.yaw, r) * clamp(t * (a ? 44 : 32))
}
function ye(o, n, t, e, s, a, r) {
  let c = t.clock - e.start
  ;(to(t, e, c, (e.cross && o.crossDescent) || void 0),
    !e.reach && o.strafe ? Vn(n, t, a, s, o.strafe, r) : (t.stride = null),
    setAnimationClip(t, ...Dn(e, e.hits[0]?.at, t.y, c)),
    e.reach && he(o, n, t, e, c),
    no(n, t, s, e, c),
    advanceCues(n, t, e, e.hits, c, o.land))
}
function ut({ setup: o, quiet: n = !1, ...t }) {
  let e = validateMove({
    ...t,
    hits: t.data.hits ?? [],
    land: (s, a, r, c, l) => ke(e, s, a, r, c, l),
    begin(s, a, { input: r, count: c, cross: l }) {
      let i = aimPoint(s, a),
        p = a.action,
        f = Nn(s, a, t.id, c > 1 && t.linked ? t.linked : t.data, c),
        u = hasMovement(r),
        k = f.dir,
        m = u ? directionYaw(r) : Xn(a, k),
        y = distanceXZ(a, i)
      ;(o?.(f, {
        fighter: a,
        target: i,
        previous: p,
        count: c,
        cross: l,
        steering: u,
        toward: k,
        direction: m,
        gap: y,
      }),
        (a.action = f),
        n || s.emit(t.id, a, a.x, a.y + 0.05, a.z))
    },
    step: (s, a, r, c, l, i) => ye(e, s, a, r, c, l, i),
    link: (s, a, r, c, l, i) => (l !== a.weapon ? Rt(r, t.switchAt, c, i) : we(t, r, c, i)),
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
    setup(o, { fighter: n, previous: t, count: e, cross: s, direction: a }) {
      if (e > 1) {
        ;((o.dir = s ? a : t.dir), (o.reach = 1.65), (n.combo = 2), (n.comboEnds = n.clock + 0.6))
        return
      }
      ;(n.clock > n.comboEnds && (n.combo = 0),
        (o.pulse = n.combo),
        (o.hits[0].power = ln[o.pulse]),
        (o.clip = o.pulse % 2 ? 'gun_fire_l' : 'gun_fire_r'),
        (o.settled = n.clip === Tt),
        (n.combo = (o.pulse + 1) % ln.length),
        (n.comboEnds = n.clock + 0.6))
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
    setup(o, { fighter: n, previous: t, count: e, cross: s, steering: a, direction: r }) {
      e < 2 ||
        !(t.id === 'sky' || (s && n.y > 0.45)) ||
        ((o.clip = 'gun_aerial_barrage'), (o.aerial = !0), (o.reach = 3.9), (o.dir = a || s ? r : t.dir))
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
    setup(o, { fighter: n, direction: t }) {
      ;((o.dir = t), (o.reach = 3.4), (n.air = 0))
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
    setup(o, { target: n, steering: t, toward: e, direction: s, gap: a }) {
      let r = !t && (a > 8 || !!n.shelter)
      ;((o.dir = r ? e : s),
        (o.facing = o.dir),
        (o.reach = Math.abs(shortestAngleDelta(e, o.dir)) < 0.4 && a > 3.4 ? Math.min(7.6, a - 1.7) : 7))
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
    setup(o, { toward: n, direction: t }) {
      ;((o.dir = t), (o.reach = 4.3))
      let e = shortestAngleDelta(n, t) > 0
      ;((o.clip = e ? 'gun_roll_l' : 'gun_roll_r'), (o.facing = t + (e ? -1 : 1) * PI * 0.5))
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
    reaction: !0,
    begin(o, n, { perfect: t }) {
      let e = Nn(o, n, 'counter', oo.data)
      if (t) for (let s of e.hits) s.power = 56
      ;((e.dir = Xn(n, e.dir)),
        (e.reach = 3.45),
        (e.decoy = Vt(n)),
        (e.decoy.y = n.y),
        (e.decoy.opacity = 0.82),
        setAnimationClip(e.decoy, e.clip, 0),
        (n.action = e))
    },
  }),
  je = validateMove({
    id: 'hurt',
    reaction: !0,
    step(o, n, t, e) {
      let s = n.clock - t.start
      ;(to(n, t, s),
        (n.stride = null),
        setAnimationClip(n, 'gun_hit', s),
        moveWithinArena(o, n, n.yaw, -e * t.knockback * (1 - s / t.length)))
    },
  })
function Se(o, n, t, e) {
  let s = xt(o, n, tempest.id, t, e)
  ;((s.length = 1.19),
    (s.follow = !1),
    (s.reach = clamp(distanceXZ(n, aimPoint(o, n)) - 2.5, 0, 5.4)),
    o.emit('sky', n, n.x, n.y + 0.08, n.z))
}
function gn(o, n, t, e, s) {
  let a = aimPoint(o, n),
    r = t.next++,
    c = St(o, n, e * Jn(n, a))
  if (
    (c?.intercepted || (t.connected = !0),
    o.emit('bolt', n, a.x, relativeHeight(n, a) + 1.57, a.z, {
      ...c,
      skill: t.id,
      hand: r % 2 ? 'left' : 'right',
      index: r,
      finisher: s,
      count: t.count,
    }),
    c?.intercepted || !s || o.result)
  )
    return
  let l = t.grade === '完美'
  ;(applyRecoil(o, a, l ? 0.38 : 0.21, l ? 0.94 : 0.45), applyHitstop(o, n, l ? 0.058 : 0.026))
}
function Ae(o, n, t, e) {
  if (
    (At(o, n, t, smoothStep01(e / 0.53)),
    !t.next && e >= 0.145 && gn(o, n, t, 32, !1),
    t.follow && e >= tempest.apex && t.spin == null && ((t.spin = e), (t.length = e + 1.04), yt(o, n, t)),
    t.spin != null)
  ) {
    let s = e - t.spin
    for (
      setAnimationClip(n, Kn, s <= 0.62 ? s * 1.25 : 0.775 + (s - 0.62) * 2.6),
        n.y = (3.24 + 0.96 * smoothStep01(s / 0.27)) * (1 - smoothStep01((s - 0.37) / 0.27));
      !o.result && s >= Rn[t.next - 1];
    ) {
      let a = t.next === Rn.length
      gn(o, n, t, a ? 23 : 9, a)
    }
  } else {
    let s = smoothStep01((e - 0.13) / (tempest.apex - 0.13))
    ;((n.y = (t.y + (3.24 - t.y) * s) * (1 - smoothStep01((e - tempest.closes) / 0.33))),
      e <= tempest.closes
        ? setAnimationClip(n, Zn, Math.min(0.866, e * 1.59))
        : setAnimationClip(n, 'gun_jump', 0.38 + (e - tempest.closes) * 0.88))
  }
  !t.landed && e > tempest.closes && n.y < 0.02 && ((t.landed = !0), o.emit('land', n, n.x, 0, n.z))
}
function Oe(o, n, t, e) {
  if (t.release == null && !Nt(o, n, t, e, starfall)) {
    t.hold.releasedAt != null
      ? setAnimationClip(n, Un, 0.67 + e * 2)
      : e < 0.47
        ? setAnimationClip(n, Un, e * 2.3)
        : setAnimationClip(n, fe, e - 0.47, !0)
    return
  }
  t.next || (gn(o, n, t, 34 + 48 * t.power + (t.grade === '完美' ? 28 : 0), !0), Xt(o, n, t))
  let s = e - t.release,
    a = smoothStep01(s / 0.18)
  ;(moveWithinArena(o, n, t.dir, -(a - t.last) * (0.1 + 0.3 * t.power)),
    (t.last = a),
    s < 0.46
      ? setAnimationClip(n, ue, Math.max(0, s - 0.042) * 2.05)
      : setAnimationClip(n, me, (s - 0.46) * 3.15))
}
var eo = validateMove({
    ...tempest,
    dives: {
      nodachi: 'sky',
    },
    begin: (o, n, { count: t, cross: e }) => Se(o, n, t, e),
    step(o, n, t, e) {
      ;(turnTowards(n, aimPoint(o, n), e * 30), Ae(o, n, t, n.clock - t.start))
    },
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null
        ? r
        : eo.dives[s] === e && a >= 0.33 && n.y > 0.5
          ? st(t)
          : (t.spin == null ? a < 0.42 || t.follow : a < t.spin + 0.53)
            ? 0
            : st(t)
    },
    again: (o, n) => Ut(n, tempest),
    timing: Zt(tempest),
  }),
  Ce = validateMove({
    ...starfall,
    begin: (o, n, { count: t, cross: e }) => Jt(n, xt(o, n, starfall.id, t, e), starfall),
    step(o, n, t, e) {
      let s = n.clock - t.start
      ;(turnTowards(n, aimPoint(o, n), e * 30), (n.y = t.y * (1 - smoothStep01(s / 0.24))), Oe(o, n, t, s))
    },
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null ? r : t.release == null || a < t.impact + 0.13 ? 0 : st(t)
    },
    timing: Kt(starfall),
  })
function Te(o, n, t, e, s) {
  ;(Vn(o, n, e, t, null, s), s && setAnimationClip(n, 'gun_jump', 0.75 * (1 - s)), no(o, n, t))
}
function Ee(o, n, t) {
  n.paired
    ? setAnimationClip(o, 'gun_aerial_barrage', t)
    : t < 0.47
      ? setAnimationClip(o, n.left ? 'gun_roll_l' : 'gun_roll_r', t)
      : setAnimationClip(o, 'gun_jump', t)
}
var { id: qe, name: Pe, ranged: We } = weaponRegistry.get('gunner'),
  vn = {
    clip: 'gun_jump',
    hold: 0.38,
  },
  Ia = sn({
    id: qe,
    name: Pe,
    starter: !0,
    moves: [xe, be, ze, ve, ge, Me, validateMove(ft.ult), eo, Ce, oo, je],
    ranged: We,
    idle: 'gun_idle',
    hit: 'gun_hit',
    traversal: {
      land: vn.clip,
      landTime: vn.hold,
      airAttack: Tt,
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
      gait: Fn,
      fall: vn,
      air: [
        'gun_roll_l',
        'gun_roll_r',
        'gun_rain',
        'gun_storm',
        'gun_dash',
        'gun_decoy',
        'gun_hit',
        'gun_die',
        Tt,
        zn,
        Zn,
        Kn,
      ],
    },
    ultimate: Qn,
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
    victory: (o, n) => setAnimationClip(o, 'gun_idle', n, !0),
  })
function R(o, n, t, e, s, a = 14) {
  let r = aimPoint(o, n)
  if (distanceXZ(n, r) > a) return !1
  let c = St(o, n, e, a)
  if (
    (o.emit('bolt', n, r.x, relativeHeight(n, r) + 1.55, r.z, {
      ...c,
      skill: t.id,
      hand: 'left',
      index: t.next,
      finisher: s,
      count: t.count,
    }),
    c?.intercepted)
  )
    return !1
  let l = t.grade === '完美' || !!t.perfect
  return (
    applyRecoil(o, r, s ? 0.28 : 0.15, l ? 0.93 : s ? 0.64 : 0.29),
    applyHitstop(o, n, l ? 0.054 : s ? 0.034 : 0.014),
    !0
  )
}
var G = (o) => 'gun_sword_' + o,
  O = (o) => et(G(o))
var lt = 'nodachi',
  Pt = 'gunner',
  pn = 'gun-sword',
  dn = 3.9,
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
function Re(o) {
  let [n, t] = o === lt ? [30, 36] : [24, 18],
    e = Qe.filter(({ at: s }) => !o || s < ct).map(({ at: s, cut: a }, r) => ({
      at: s,
      cut: a,
      index: r,
      member: 0,
      hand: 'left',
      power: a ? n : t,
    }))
  return (
    o === Pt &&
      Mn[Pt].forEach((s, a) => {
        let r = ct + s / ro
        e.push({
          at: r,
          cut: !1,
          index: a,
          member: 0,
          hand: a % 2 ? 'left' : 'right',
          power: 9,
        })
      }),
    e
  )
}
function Ue(o) {
  return o
    .flatMap(({ weapon: n }, t) => {
      let e = n === lt
      return Mn[n].map((s, a) => ({
        at: s + (t ? 0 : 0.105),
        cut: e,
        index: a,
        member: t,
        hand: a % 2 ? 'left' : 'right',
        power: e ? 10.8 : 9,
      }))
    })
    .sort((n, t) => n.at - t.at)
}
function ao(o, n) {
  let t = Vt(o, n)
  return ((t.opacity = 0), t)
}
function Ze(o, n, t, e, s) {
  let a = n.weapon === pn || n.secondary === pn,
    r = a ? ((n.weapon === pn ? n.secondary : n.weapon) ?? null) : null,
    c = !a || !!r,
    l = a ? [] : [ao(n, lt), ao(n, Pt)],
    i = c
      ? {
          count: e,
          marks: s,
          fusion: c,
        }
      : {
          count: e,
        }
  return (
    a &&
      Object.assign(i, {
        hybrid: a,
        partner: r,
      }),
    (n.stride = null),
    {
      center: tn(
        o,
        {
          x: t.x,
          z: t.z,
        },
        dn,
      ),
      echoes: l,
      sequence: a ? Re(r) : Ue([n, ...l]),
      count: e,
      marks: s,
      fusion: c,
      hybrid: a,
      partner: r,
      t: 0,
      next: 0,
      info: i,
      from: {
        x: n.x,
        y: n.y,
        z: n.z,
      },
      startBoss: {
        x: t.x,
        z: t.z,
      },
      angle: atan2Angle(n.z - t.z, n.x - t.x),
    }
  )
}
function Ke({ center: o, from: n, angle: t, t: e, partner: s }, a) {
  let r = smoothStep01(e / 0.21),
    c = smoothStep01((e - 0.24) / 0.2) - smoothStep01((e - 0.47) / 0.19),
    l = smoothStep01((e - 0.91) / 0.26),
    i = clamp((e - Z) / (K - Z)),
    p = s === Pt && e >= ct,
    f = 1.12 * smoothStep01((e - 0.22) / 0.36) - 2.4 * smoothStep01((e - 0.55) / 0.46),
    u = t + f + 1.28 * smoothStep01((e - 0.98) / 0.7) + (p ? 0.95 * smoothStep01((e - ct) / 0.6) : 0),
    k = p ? 3.4 : 1.42,
    m = lerp(lerp(1.42, dn, c + l), k, smoothStep01(i)),
    y = p ? 0.42 : s === lt ? 2.1 : 1.44,
    b = 1.02 * smoothStep01((e - 0.15) / 0.21) + 1.18 * c + 1.54 * l + y * smoothStep01((e - 1.26) / 0.28)
  ;((a.x = lerp(n.x, o.x + cosAngle(u) * m, r)),
    (a.z = lerp(n.z, o.z + sinAngle(u) * m, r)),
    (a.y = lerp(n.y, b * (1 - i * i), r)),
    (a.yaw = yawTo(a, o)),
    (a.opacity = 1),
    (a.dashing = e < 0.21 || (e > 0.47 && e < 0.66) || (e >= Z && e < K)))
  let M = !p && e >= 1.41 && e < K
  a.trail = (e > 0.1 && e < 0.31) || (e >= 0.57 && e < 0.96) || M ? 1 : 0
  let C = atan2Angle(a.y, m)
  e < 0.31
    ? setAnimationClip(a, Le, e * 1.29)
    : e < 0.53
      ? setAnimationClip(a, Ye, (e - 0.31) * 1.2, !1, C)
      : e < 0.96
        ? setAnimationClip(a, Be, e < 0.66 ? (e - 0.53) * 2.2 : 0.286 + (e - 0.66) * 0.8)
        : e < ct
          ? setAnimationClip(a, He, 0.35 + (e - 1.11) * 1.6, !1, C)
          : p
            ? setAnimationClip(a, 'gun_storm', (e - ct) * ro, !1, C)
            : s === lt
              ? e < 1.4
                ? setAnimationClip(a, 'attack_air_to_floor_02_start', (e - ct) * 1.33)
                : e < 1.725
                  ? setAnimationClip(a, 'attack_air_to_floor_02_loop', e - 1.4)
                  : setAnimationClip(a, 'attack_air_to_floor_02_end', e - 1.725)
              : e < 1.41
                ? setAnimationClip(a, Ie, 0.4 + (e - 1.335) * 1.8, !1, C)
                : e < 1.63
                  ? setAnimationClip(a, De, (e - 1.41) * 1.21)
                  : setAnimationClip(a, Fe, (e - 1.63) * 1.85)
}
function Je(o, n, t) {
  let { center: e, from: s, t: a } = o
  if (o.hybrid) {
    ;(Ke(o, n), (n.shown = a < ct || !o.partner ? pn : o.partner))
    return
  }
  let r = a - (t ? 0 : 0.105),
    c = n.weapon === lt,
    l = smoothStep01((a - (t ? 0.06 : 0)) / 0.16),
    i = smoothStep01((a - 1.39) / (Z - 1.39)),
    p = clamp((a - Z) / (K - Z)),
    f = o.angle + $e[t],
    u = dn,
    k
  if (c) {
    let m = clamp(Math.round((r - 0.28) / 0.24), 0, 4),
      y = r - Mn[lt][m],
      b = smoothStep01((y + 0.078) / 0.156),
      M = sinAngle(PI * b)
    ;((f += (m + b) * TAU * 0.4),
      (u -= 3.25 * M),
      (k = 2.35 - 0.86 * M + 1.55 * i),
      (n.dashing = Math.abs(y) < 0.078 || (a >= Z && a < K)),
      (n.trail = a < K ? 1 : 0),
      a < 1.44
        ? setAnimationClip(n, V[m % V.length], so[m % so.length] + y)
        : a < 1.74
          ? setAnimationClip(n, 'attack_air_to_floor_02_loop', a - 1.44)
          : setAnimationClip(n, 'attack_air_to_floor_02_end', a - 1.74))
  } else {
    let m = smoothStep01((a - 0.12) / 1.44)
    ;((f -= t ? (o.staging?.echoSweep ?? 1.88) * m : 1.25 * sinAngle(PI * m)),
      (k = 2.3 + 1.22 * sinAngle(PI * clamp(r / 1.42)) + 0.8 * i),
      (n.dashing = a < 0.18),
      (n.trail = 0),
      setAnimationClip(n, 'gun_storm', r))
  }
  if (
    ((u = lerp(u, c ? 1.54 : 3.4, smoothStep01(p))),
    (n.x = lerp(s.x, e.x + cosAngle(f) * u, l)),
    (n.z = lerp(s.z, e.z + sinAngle(f) * u, l)),
    (n.y = lerp(s.y, k * (1 - p * p), l)),
    (n.yaw = yawTo(n, e)),
    c && o.staging)
  ) {
    let m = smoothStep01((a - 1.24) / 0.19) * (1 - smoothStep01((a - Z) / 0.24))
    n.yaw += o.staging.bladeWindup * m
  }
  n.opacity = t ? smoothStep01((a - 0.06) / 0.07) * (1 - smoothStep01((a - K) / 0.13)) : 1
}
function Ne(o, n, t, e, s) {
  let a = t.t,
    r = (t.t += e),
    { center: c, angle: l, startBoss: i, sequence: p, count: f, marks: u, info: k } = t,
    m = [n, ...t.echoes]
  if (r < K) {
    let y = easeOutCubic(r / 0.27)
    o.restrain(s, {
      x: lerp(i.x, c.x, y),
      z: lerp(i.z, c.z, y),
      time: r,
      reel: 0.35,
      lead: 0,
      cycle: 0.25,
    })
  }
  for (
    m.forEach((y, b) => Je(t, y, b)),
      !t.hybrid &&
        a < 0.06 &&
        r >= 0.06 &&
        o.emit('split', n, c.x, 0, c.z, {
          ...k,
          angle: l,
          radius: dn,
        });
    t.next < p.length && r >= p[t.next].at;
  ) {
    let { member: y, index: b, hand: M, cut: C, power: D } = p[t.next++],
      P = kt(o, m[y], s, t, D, !1, b)
    C
      ? o.emit('cut', n, s.x, 1.54, s.z, {
          ...k,
          ...P,
          echo: y,
        })
      : o.emit('bolt', n, s.x, 1.55, s.z, {
          ...k,
          ...P,
          echo: y,
          skill: 'ult',
          hand: M,
          index: b,
          finisher: b === 5,
        })
  }
  if ((a < Z && r >= Z && o.emit('dive', n, c.x, 0, c.z, k), a < K && r >= K)) {
    let y = (t.fusion ? 104 + 18 * u : 118) + 8 * (f - 1),
      b = kt(o, n, s, t, y, !0, t.next)
    o.emit('finish', n, c.x, 0, c.z, {
      ...k,
      ...b,
    })
  }
  return r >= Ge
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
function ur(o, n, t) {
  t.beat = n.clock <= n.comboEnds ? n.combo : 0
  let e = _n[t.beat]
  if (
    ((t.clip = e.clip),
    (t.hits = [
      {
        ...e.hit,
      },
    ]),
    (t.length = e.length),
    (n.combo = (t.beat + 1) % _n.length),
    (n.comboEnds = n.clock + t.length + 0.42),
    e.recoil)
  ) {
    t.reach = -e.recoil
    return
  }
  ;((t.reach = clamp(distanceXZ(n, aimPoint(o, n)) - e.gap, 0, e.stride)), Q(o, n))
}
function mr(o, n, t, e) {
  let s = _n[t.beat],
    [a] = t.hits,
    r = a.kind === 'heavy',
    c = e - a.at,
    l = s.recoil ? smoothStep01(c / 0.16) : smoothStep01((e - s.windup) / (a.at - s.windup)),
    i = t.reach * (l - t.last),
    p = Math.max(0, distanceXZ(n, aimPoint(o, n)) - s.gap)
  ;(moveWithinArena(o, n, t.dir, i > 0 ? Math.min(i, p) : i),
    (t.last = l),
    (n.dashing = r && t.reach > 0.6 && l > 0 && l < 1),
    (n.trail = !s.recoil && c >= (r ? -0.18 : -0.11) && c < 0.12 ? 1 : 0))
  let f = t.next ? c * s.recovery : 0
  ;(setAnimationClip(n, t.clip, c < 0 ? (a.key * e) / a.at : a.key + f), advanceCues(o, n, t, t.hits, e, os))
}
function os(o, n, t, e) {
  t.connected = _n[t.beat].recoil
    ? R(o, n, t, e.power, !1, e.range)
    : landedStrike(o, n, e.power, e.range, e.kind, e.height)
}
var Wt = {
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
  gr = Object.freeze(Object.values(Wt).map(({ clip: o }) => G(o)))
function ss(o, n, t) {
  let e = yawTo(n, aimPoint(o, n))
  return t.x * sinAngle(e) + t.z * cosAngle(e) < -0.25
}
function as(o, n) {
  let t = Wt[o.phase]
  if (!t?.close || o.pending) return 0
  let e = n - o.phaseStart
  return e < t.open || e > t.close ? 0 : (t.close - e) / (t.close - t.open)
}
function Mr(o, n, t) {
  let e = n.action
  as(e, n.clock) &&
    (e.phase === 'cut' ? (e.pending = 'shot') : (e.pending = ss(o, n, t) ? 'retreat' : 'slide'))
}
function io(o, n, t, e) {
  let s = Wt[e],
    a = aimPoint(o, n),
    r = distanceXZ(n, a)
  if (
    ((t.dir = yawTo(n, a)),
    (t.phase = e),
    (t.phaseStart = n.clock),
    (t.pending = null),
    (t.length = n.clock - t.start + s.end),
    (t.last = 0),
    (t.fired = !1),
    (t.clip = O(s.clip)),
    e === 'cut')
  ) {
    ;((t.reach = clamp(r - 1.62, 0, 4.5)), Q(o, n))
    return
  }
  ;((t.reach = e === 'retreat' ? -es : e === 'shot' ? -0.8 : clamp(r - 1.32, 0, 4)), yt(o, n, t))
}
var jr = (o, n, t) => io(o, n, t, 'cut')
function Sr(o, n, t) {
  t.pending && n.clock - t.phaseStart >= Wt[t.phase].link && io(o, n, t, t.pending)
  let e = t.phase,
    s = Wt[e],
    a = n.clock - t.phaseStart,
    r = smoothStep01(a / s.travel)
  ;(moveWithinArena(o, n, t.dir, (r - t.last) * t.reach),
    (t.last = r),
    (n.trail = e === 'cut' && a >= 0.11 && a < 0.36 ? 1 : 0),
    setAnimationClip(n, t.clip, a * s.rate),
    !(t.fired || a < s.hit) &&
      ((t.fired = !0),
      e === 'cut'
        ? (t.connected = landedStrike(o, n, 26, 2.62, 'hit', 1.18))
        : e === 'slide'
          ? (t.connected = R(o, n, t, 62, !0, 3.2))
          : (t.connected = R(o, n, t, e === 'shot' ? 19 : 34, e === 'retreat')),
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
function ks(o) {
  return o <= lastLight.tap + J
    ? '迅捷'
    : o < lastLight.perfectStart - J || o > lastLight.perfectEnd + J
      ? '蓄力'
      : '完美'
}
function hs(o, n, t, e, s) {
  t.grade = ks(s)
  let a = t.grade === '迅捷',
    r = t.grade === '完美'
  ;((t.power = clamp((s - lastLight.tap) / (lastLight.perfectStart - lastLight.tap))),
    (t.release = e),
    (t.length = e + (a ? 0.52 : 0.75)),
    (t.connected = R(o, n, t, 36 + 40 * t.power + (r ? 12 : 0), !a)),
    t.next++)
  let c = currentTarget(o, n)
  c && t.connected && !a && addPoiseDamage(o, c, 0.1 * t.power + (r ? 0.18 : 0), 0.87)
}
function Lr(o, n, t, e) {
  if (t.release == null) {
    let c = Math.min(t.hold.releasedAt ?? lastLight.limit, lastLight.limit),
      l = c <= lastLight.tap + J ? 0.15 : 0.46
    if (e + J < Math.max(c, l)) {
      e <= lastLight.tap + J
        ? setAnimationClip(n, rs, Math.min(e, 0.15) * 1.77)
        : e < 0.52
          ? setAnimationClip(n, is, 0.1 + (e - lastLight.tap) * 1.82)
          : setAnimationClip(n, ps, (e - 0.52) % (41 / 60))
      return
    }
    hs(o, n, t, e, c)
  }
  let s = e - t.release,
    a = t.grade === '迅捷',
    r = smoothStep01(s / (a ? 0.13 : 0.24))
  ;(moveWithinArena(o, n, t.dir, -(r - t.last) * (a ? 0.1 : 0.35 + 0.65 * t.power)),
    (t.last = r),
    a
      ? s < 0.36
        ? setAnimationClip(n, cs, s * 1.85)
        : setAnimationClip(n, ls, (s - 0.36) * 2.1)
      : setAnimationClip(n, ds, s * 2))
}
function po(o, n, t, e) {
  t.phase !== e && ((t.phase = e), Q(o, n))
}
function _o(o, n, t, e) {
  let s = aimPoint(o, n),
    a = e - (t.moveTime ?? 0)
  t.moveTime = e
  let r = t.release == null ? undertow.speed : undertow.speed * (1 - smoothStep01((e - t.release) / 0.24)),
    c = distanceXZ(n, s) - 1.74
  ;((t.dir = yawTo(n, s)),
    c > 0 && moveWithinArena(o, n, t.dir, Math.min(c, r * a)),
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
function ys(o, n, t, e, s) {
  if (!n.planted) return setAnimationClip(o, t ? fs : _s, e * 1.2)
  let { clip: a, start: r, contact: c, end: l } = fo[t % fo.length],
    i = e < s ? r + ((c - r) * e) / s : c + ((l - c) * (e - s)) / (undertow.rotation - s)
  setAnimationClip(o, a, i)
}
function xs(o, n, t) {
  ;((n.slash = {
    start: t,
    x: o.x,
    y: o.y + 0.88,
    z: o.z,
    dx: sinAngle(n.dir),
    dz: cosAngle(n.dir),
    travel: 0,
    tilt: n.next % 2 ? -0.4 : 0.32,
    hit: null,
  }),
    (n.connected = !1),
    n.next++)
}
function uo(o, n, t, e) {
  let s = t.slash
  if (!s) return
  let a = aimPoint(o, n),
    r = s.travel
  if (((s.travel = Math.min(undertow.range, 1.2 + (e - s.start) * 23)), s.hit == null)) {
    let c = a.x - s.x,
      l = a.z - s.z,
      i = c * s.dx + l * s.dz,
      p = c * s.dz - l * s.dx,
      f = Math.max(0, r - 0.34),
      u = Math.min(undertow.range, s.travel + 0.34)
    if (Math.abs(p) < 1.42 && i >= f && i <= u) {
      let k = resolveStrike(o, n, 19, undertow.range, 'hit', 0.88)
      ;((t.connected = k === !0), k !== !1 && (s.hit = e))
    }
  }
  ;(s.travel >= undertow.range || (s.hit != null && e - s.hit >= 0.12)) && (t.slash = null)
}
function Yr(o, n, t, e) {
  if (t.release == null) {
    let c = Math.min(t.hold.releasedAt ?? undertow.limit, undertow.limit),
      l = Math.max(1, Math.ceil((c - J) / undertow.rotation))
    if (e + J < l * undertow.rotation) {
      let i = Math.max(0, Math.floor((e - J) / undertow.rotation))
      ;(po(o, n, t, i), _o(o, n, t, e))
      let p = e - i * undertow.rotation
      n.trail = 1
      let f = i ? 0.1 : 0.12
      ;(ys(n, t, i, p, f), t.next === i && p + J >= f && xs(n, t, e), uo(o, n, t, e))
      return
    }
    ;((t.release = e), (t.length = e + 0.9))
  }
  let s = e - t.release
  if (
    ((n.trail = s >= 0.28 && s < 0.62 ? 1 : 0),
    setAnimationClip(n, ws, s < 0.47 ? s * 0.8 : 0.376 + (s - 0.47) * 1.8),
    s < 0.3)
  ) {
    ;(_o(o, n, t, e), uo(o, n, t, e))
    return
  }
  if (t.phase !== 'finish') {
    let c = aimPoint(o, n)
    ;((t.dir = yawTo(n, c)), (t.reach = clamp(distanceXZ(n, c) - 1.48, 0, 1.1)))
  }
  po(o, n, t, 'finish')
  let a = s - 0.3,
    r = smoothStep01(a / 0.17)
  ;(moveWithinArena(o, n, t.dir, (r - t.last) * t.reach),
    (t.last = r),
    a >= 0.17 &&
      !t.finished &&
      ((t.connected = landedStrike(o, n, 48, 2.8, 'heavy', 0.93)), (t.finished = !0), t.next++))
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
  fn = (o) => bs.map((n) => o + '_combat_' + n),
  it = Object.fromEntries(Object.entries(ko).map(([o, n]) => [o, O(n)])),
  zs = fn('dodge').map(O),
  vs = fn('roll').map(O),
  wo = it.idle,
  Kr = it.hurt,
  ho = (o, n) => (4 + Math.round((shortestAngleDelta(o, n) * 2) / PI)) % 4,
  gs = ['f_0', 'f_l_45', 'f_l_90', 'b_l_45', 'b_180', 'b_r_45', 'f_r_90', 'f_r_45'],
  un = (o) => gs.map((n) => o + '_combat_loop_' + (o === 'walk' && n === 'f_r_45' ? 'r_45' : n)),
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
  Ms = new Set([...yo, ...xo]),
  js = PI / 4
function Nr(o, n, t, e, s) {
  n.stride = null
  let a = clamp(lengthXZ(t.x, t.z)),
    { x: r, z: c } = n
  if (a >= 0.03) {
    let f = directionYaw(t)
    moveWithinArena(o, n, f, e * a * (ho(n.yaw, f) ? 4.38 : 5.78))
  }
  if (s) return setAnimationClip(n, it.jump, (1 - s) * 0.86, !0)
  if (a < 0.03) return advanceLoopingClip(n, wo, e)
  separateFromSolids(o, n)
  let l = lengthXZ(n.x - r, n.z - c)
  if (l <= e * 0.09) return advanceLoopingClip(n, wo, e)
  let i = shortestAngleDelta(n.yaw, atan2Angle(n.x - r, n.z - c)),
    p = (l < e * 2.45 ? yo : xo)[(8 + Math.round(i / js)) % 8]
  setAnimationClip(n, p, Ms.has(n.clip) ? n.time + e : 0, !0)
}
var Xr = (o, n, t) => setAnimationClip(o, it.double, t)
function Vr(o, n, t) {
  ;((t.clip = it.guard), (t.length = 0.58), o.emit(t.id, n, n.x, n.y + 0.05, n.z))
}
function tc(o, n, t, e, s) {
  let a = lengthXZ(s.x, s.z) > 0.03 ? directionYaw(s) : e.dir + (o.backstep ? PI : 0),
    r = ho(e.dir, a)
  ;((e.clip = o.clips[r]),
    (e.length = o.length),
    (e.reach = o.reach ?? (r === 0 ? clamp(distanceXZ(t, aimPoint(n, t)) - 1.5, 0, 6.5) : 5.4)),
    (e.dir = a),
    n.emit(e.id, t, t.x, t.y + 0.05, t.z))
}
var nc = Object.freeze({
    dash: Object.freeze({
      clips: zs,
      length: 0.4,
      carry: 0.28,
      rate: 2.35,
      dashing: !0,
    }),
    roll: Object.freeze({
      clips: vs,
      length: 0.52,
      carry: 0.45,
      rate: 1.98,
      reach: 3.76,
      backstep: !0,
    }),
  }),
  Ss = (o, n) =>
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
function oc(o, n, t) {
  let e = aimPoint(o, n),
    s = !!n.action.retreat
  n.action = {
    id: 'counter',
    count: 1,
    start: n.clock,
    y: n.y,
    dir: yawTo(n, e),
    last: 0,
    next: 0,
    clip: s ? it.retreat : it.advance,
    retreat: s,
    perfect: t,
    reach: s ? -3.65 : clamp(distanceXZ(n, e) - 1.42, 0, 3.2),
    hits: [Ss(s, t)],
    length: 0.82,
  }
}
function ec(o, n, t, e, s) {
  ;(setAnimationClip(n, it.hurt, e), moveWithinArena(o, n, n.yaw, -s * t.knockback * (1 - e / t.length)))
}
var sc = (o, n, t, e) => setAnimationClip(n, t.clip, e, !0)
function ac(o, n, t, e, s) {
  let a = e.hits?.[0],
    r = smoothStep01(s / (a?.at ?? o.carry))
  ;(moveWithinArena(n, t, e.dir, e.reach * (r - e.last)),
    (e.last = r),
    (t.dashing = !!o.dashing && s < 0.28),
    setAnimationClip(t, e.clip, s * (a ? 1 : o.rate)),
    a && ((t.trail = !e.retreat && Math.abs(s - a.at) < 0.14 ? 1 : 0), advanceCues(n, t, e, e.hits, s, As)))
}
function As(o, n, t, e) {
  t.connected = t.retreat ? R(o, n, t, e.power, !0) : landedStrike(o, n, e.power, e.range, e.kind)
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
function mc(o, n, t, e) {
  ;((t.retreat = !!e && t.y > 0.45),
    (t.reach = t.retreat ? -4.4 : clamp(distanceXZ(n, aimPoint(o, n)) - 1.42, 0, 4.4)),
    (t.landAt = (t.retreat ? go : B.closes) + jn),
    (t.length = t.landAt + zo),
    t.retreat ? (t.shotStart = 0) : o.emit('sky', n, n.x, 0.08, n.z))
}
function qs(o, n) {
  if (o?.id !== B.id || o.retreat !== !1 || o.follow) return 0
  let t = o.start + B.closes
  return n < o.start + B.opens || n >= t ? 0 : clamp((t - n) / (B.closes - B.opens))
}
function wc(o) {
  qs(o.action, o.clock) && (o.action.follow = !0)
}
function Ps(o, n, t, e) {
  let s = aimPoint(o, n),
    a = t.retreat ? go : vo,
    r = smoothStep01(e / a) * (1 - smoothStep01((e - a) / 0.22)),
    c = clamp(atan2Angle(n.y - relativeHeight(n, s), distanceXZ(n, s)), 0, 0.72)
  ;(setAnimationClip(n, t.retreat ? Ts : Cs, e * 1.6, !1, r * c),
    !(e < a || t.next !== (t.retreat ? 0 : 1)) &&
      ((t.connected = R(o, n, t, t.retreat ? 48 : 44, !0)), t.next++))
}
function kc(o, n, t, e) {
  let s = smoothStep01(e / (t.retreat ? 0.4 : 0.285))
  ;(moveWithinArena(o, n, t.dir, (s - t.last) * t.reach), (t.last = s))
  let a = t.retreat ? t.y : lerp(t.y, 2.68, smoothStep01((e - 0.14) / (B.apex - 0.14)))
  t.follow &&
    t.shotStart == null &&
    e >= B.apex &&
    ((t.shotStart = e),
    (t.landAt = e + vo + jn),
    (t.length = t.landAt + zo),
    (t.count = Math.min(6, t.count + 1)),
    o.emit('link', n, n.x, a + 1, n.z, {
      count: t.count,
      skill: t.id,
    }))
  let r = t.landAt - e,
    c = clamp(1 - r / jn)
  ;((n.y = a * (1 - c * c)),
    (n.trail = !t.retreat && e >= 0.14 && e < 0.4 ? 1 : 0),
    r <= 0.085
      ? (setAnimationClip(n, Es, 0.2 - r * (r > 0 ? 1.5 : 2.9)),
        !t.landed && r <= 0 && ((t.landed = !0), o.emit('land', n, n.x, 0, n.z)))
      : t.shotStart != null
        ? Ps(o, n, t, e - t.shotStart)
        : (setAnimationClip(n, Os, e <= B.apex ? e * 1.1 : B.apex * 1.1 + (e - B.apex) * 0.8),
          !t.next && e >= 0.25 && ((t.connected = landedStrike(o, n, 34, 2.65, 'hit', 1.64)), t.next++)))
}
var Mo = ['f_0', 'f_l_45', 'f_l_90', 'b_l_45', 'b_180', 'b_r_45', 'f_r_90', 'f_r_45'],
  Ws = ['fwd', 'fl', 'l', 'bl', 'bwd', 'br', 'r', 'fr'],
  jo = {
    walk: 1.864,
    run: 3.04,
    sprint: 3.716,
  }
function So({ clip: o, idle: n, walk: t, run: e, sprint: s }) {
  let a = (r, { seconds: c, plants: l, names: i = {} }) =>
    Object.fromEntries(
      Ws.map((p, f) => [p, [o(r + '_combat_loop_' + (i[Mo[f]] ?? Mo[f])), c, jo[r] / c, l[f]]]),
    )
  return an({
    idle: o(n),
    walk: a('walk', t),
    jog: a('run', e),
    sprint: [o('run_combat_fast_loop'), s.seconds, jo.sprint / s.seconds, s.plant],
    freeSprint: !0,
    shift: {
      jog: [1.78, 2.67],
      strafe: [1.78, 2.67],
      sprint: [4.45, 3.24],
    },
  })
}
var Ao = So({
  clip: (o) => o,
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
  mt = Object.fromEntries(nodachiSkills.map((o) => [o.id, o])),
  Gs = new Set([drawcut.id, sweep.id]),
  $s = Object.freeze([
    'nodachi_combo_attack_03_01',
    'nodachi_combo_attack_02_04',
    'nodachi_skill_06_start',
    'nodachi_skill_06_loop',
    'nodachi_skill_06_stop',
  ]),
  [Eo, qo, Ls, Ys, Bs] = $s.map(et)
function mn(o, n, t, e) {
  if (t) return Math.min(o, n)
  if (!e) return o
  let s = Math.max(0, o - n - Oo)
  return n + s + Oo * smoothStep01(s / 0.15)
}
function Hs(o, n) {
  let { at: t, length: e, damage: s, ground: a, air: r, height: c } = To[o],
    l = n > t + Sn,
    i = l ? r : a,
    p = Math.max(0, i - 0.29)
  return {
    length: e,
    clip: (l ? V : Pn)[o],
    offset: p,
    rate: (i - p) / t,
    hits: [
      {
        at: t,
        power: s,
        range: 2.61,
        kind: o === 3 ? 'heavy' : 'hit',
        height: l ? 2.03 : c,
      },
    ],
  }
}
function Co(o, n, t, e, s) {
  let { at: a, height: r } = n.hits[0],
    c = mn(t, a, !n.next, n.connected && n.hits[0].kind !== 'heavy'),
    l = V.indexOf(n.clip)
  if (l < 0) setAnimationClip(o, n.clip, n.offset + c * n.rate)
  else if (!n.cross && n.next && e <= Sn) setAnimationClip(o, 'attack_air_to_floor_02_end', Sn - e)
  else {
    let i = o.y + To[l].airHeight - (s + r),
      p = smoothStep01(c / a) * (1 - smoothStep01((c - a) / (n.length - a)))
    setAnimationClip(o, n.clip, n.offset + c * n.rate, !1, p * clamp(i * 0.46, 0, 0.94))
  }
}
function Is(o, n, t) {
  let [{ at: e }, { at: s }] = n.hits,
    a = smoothStep01((t - 0.12) / 0.57),
    r = clamp((t - 0.69) / (s - 0.69))
  if (n.dive != null) {
    let c = clamp((t - n.dive) / (s - n.dive))
    o.y = n.y * (1 - c * c)
  } else o.y = lerp(n.y, 0, smoothStep01(t / 0.25)) + 3.48 * a * (1 - r * r)
  if (t >= s - 0.071) {
    let c = n.next === 2 ? t : Math.min(t, s)
    setAnimationClip(o, 'attack_air_to_floor_02_end', c - s + 0.071)
  } else if (t > 0.76) setAnimationClip(o, 'attack_air_to_floor_02_loop', t - 0.76)
  else if (t > 0.53) setAnimationClip(o, 'attack_air_to_floor_02_start', t - 0.53)
  else {
    let c = mn(t, e, !n.next, n.connected && n.hits[0].kind !== 'heavy')
    setAnimationClip(o, n.clip, c * (0.366 / e))
  }
  o.trail = t > 0.14 && t < 1.18 ? 1 : 0
}
function Ds(o, n, t, e) {
  let s = xt(o, n, drawcut.id, t, e)
  ;((s.length = 0.72),
    (s.impact = 0.24),
    (s.follow = !1),
    (s.reach = clamp(distanceXZ(n, aimPoint(o, n)) - 1.68, 0, 6.4)),
    Q(o, n))
}
function Fs(o, n, t, e) {
  let s = aimPoint(o, n)
  t.follow &&
    t.second == null &&
    e >= 0.34 &&
    ((t.second = e),
    (t.impact = e + 0.21),
    (t.length = e + 0.56),
    (t.last = 0),
    (t.reach = clamp(distanceXZ(n, s) - 1.55, 0, 1.45)),
    (t.connected = !1),
    yt(o, n, t),
    Q(o, n))
  let a = t.second != null,
    r = e - (t.second ?? 0),
    c = t.impact - (t.second ?? 0)
  At(o, n, t, smoothStep01(r / c))
  let l = t.next === (a ? 1 : 0),
    i = mn(r, c, l, !a && t.connected),
    p = a ? 0.487 : 0.41,
    f = a ? 0.22 : 0,
    u = i < c ? f + (p - f) * (i / c) : p + (i - c) * 0.9
  ;(setAnimationClip(n, a ? qo : Eo, u),
    (n.trail = Math.abs(e - t.impact) <= 0.115 ? 1 : 0),
    !(e < t.impact || !l) &&
      ((t.connected = a
        ? landedStrike(o, n, 62, 3.14, 'heavy', 0.98)
        : landedStrike(o, n, 37, 2.84, 'hit', 1.12)),
      t.next++))
}
function Qs(o, n, t, e) {
  if (t.release == null)
    if (Nt(o, n, t, e, sweep))
      ((t.impact += 0.13),
        (t.length = e + 0.51),
        (t.reach = clamp(distanceXZ(n, aimPoint(o, n)) - 1.7, 0, 0.65 + 1.25 * t.power)),
        Q(o, n))
    else {
      let r = t.hold.releasedAt == null ? 0.36 : 0.14
      e < r ? setAnimationClip(n, Ls, (e * 0.4833) / r) : setAnimationClip(n, Ys, e - r, !0)
      return
    }
  let s = e - t.release
  if (
    (At(o, n, t, smoothStep01(s / 0.13)),
    setAnimationClip(n, Bs, mn(s, t.impact - t.release, !t.next, !1) * 0.93),
    (n.trail = s < 0.3 ? 1 : 0),
    t.next || e < t.impact)
  )
    return
  let a = 36 + 54 * t.power + (t.grade === '完美' ? 28 : 0)
  ;((t.connected = landedStrike(o, n, a, 2.9 + 1.45 * t.power, t.power > 0.55 ? 'heavy' : 'hit', 1)),
    t.next++,
    Xt(o, n, t))
}
function Po(o, n, t) {
  !(o.secondary || o.airSpent) ||
    !n.y ||
    ((n.lift ??= Math.max(0, n.y - o.y)), (o.y += n.lift * (1 - smoothStep01(t / 0.24))))
}
var Wo = (o, n) => (o.hits.some(({ at: t }) => Math.abs(n - t) < 0.165) ? 1 : 0)
function Rs(o, n, t) {
  ;(setAnimationClip(o, n.clip, n.offset + t * n.rate), (o.trail = Wo(n, t)))
}
function Us(o, n, t, e, s, a) {
  let r = o.plunge.lands,
    c = lerp(e.y, 2.15, smoothStep01(s / 0.16))
  ;((t.y = c * (1 - smoothStep01(1 + (s - r) / 0.26))),
    (t.trail = s < r ? 1 : 0),
    s > r - 0.14
      ? setAnimationClip(t, 'attack_air_to_floor_02_end', s - r + 0.14)
      : o.plunge.pose(t, e, s, r, a),
    s >= r && !e.landed && ((e.landed = !0), n.emit('land', t, t.x, 0, t.z)))
}
function Zs(o, n, t, e, s) {
  let a = aimPoint(n, t),
    r = t.clock - e.start
  o.aloft || Po(t, e, r)
  let c =
    e.dive != null
      ? smoothStep01((r - e.dive) / (e.hits[1].at - e.dive))
      : o.eased
        ? smoothStep01(r / o.carry)
        : easeOutCubic(r / o.carry)
  ;(moveWithinArena(n, t, e.dir, e.reach * (c - e.last)),
    (e.last = c),
    o.faceAfter != null && r > o.faceAfter && turnTowards(t, a, s * 26),
    o.plunge && e.cross && e.airborne ? Us(o, n, t, e, r, a) : o.show(n, t, e, r, a),
    advanceCues(n, t, e, e.hits, r, o.land))
}
function wt({ data: o = {}, shape: n, quiet: t = !1, ...e }) {
  let s = validateMove({
    carry: 0.21,
    faceAfter: -1,
    show: (a, r, c, l) => Rs(r, c, l),
    ...e,
    data: o,
    hits: o.hits ?? [],
    land(a, r, c, l, i) {
      let p = l.power * Ft(a, r, c)
      ;((c.connected = landedStrike(a, r, p, l.range, l.kind, l.height)),
        s.landsOn === i + 1 && a.emit('land', r, r.x, 0, r.z))
    },
    begin(a, r, { input: c, count: l, cross: i, air: p }) {
      let f = aimPoint(a, r),
        u = r.clock,
        k = r.action,
        m = r.y > 0.45,
        y = yawTo(r, f),
        b = hasMovement(c),
        M = (b ? directionYaw(c) : y) + (s.backstep && !b ? PI : 0),
        C = {
          ...o,
          ...n?.({
            combat: a,
            fighter: r,
            t: u,
            cross: i,
            air: p,
            airborne: m,
          }),
        },
        { length: D, clip: P, rate: zt = 1, offset: vt = 0, hits: Gt = [] } = C
      t || a.emit(e.id, r, r.x, r.y + 0.05, r.z)
      let gt = distanceXZ(r, f)
      r.yaw = s.steered ? M : y
      let $t =
        typeof s.reach == 'function'
          ? s.reach({
              yaw: y,
              facing: M,
              gap: gt,
            })
          : (s.reach ?? clamp(gt - 1.62, 0, i ? 9 : s.closes))
      ;((r.action = {
        id: e.id,
        count: l,
        cross: i,
        airborne: m,
        start: u,
        length: D,
        clip: P,
        rate: zt,
        offset: vt,
        hits: Gt.map((wn) => ({
          ...wn,
        })),
        next: 0,
        dir: r.yaw,
        reach: $t,
        last: 0,
        echo: 0,
        y: r.y,
      }),
        s.entered?.(r.action, {
          previous: k,
          cross: i,
          airborne: m,
        }))
    },
    step: (a, r, c, l) => Zs(s, a, r, c, l),
    link(a, r, c, l, i, p) {
      return i !== r.weapon
        ? a.rules.solo && c.hits.length && c.id !== 'dash' && !c.connected
          ? 1
          : Rt(c, s.switchAt, l, p)
        : Gs.has(l) && c.connected && p < c.length && s.opens?.(c)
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
    shape({ combat: o, fighter: n, t, cross: e, airborne: s }) {
      t > n.comboEnds && (n.combo = 0)
      let a = e ? 3 : n.combo
      n.combo = (a + 1) % 4
      let r = Hs(a, e && s ? 0.48 : n.air - t)
      return ((n.comboEnds = t + r.length + 0.39), Q(o, n), r)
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
      pose(o, n, t) {
        t < 0.32 ? setAnimationClip(o, 'dash_air_attack', t + 0.2) : setAnimationClip(o, V[3], t - 0.217)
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
    shape({ fighter: o }) {
      o.air = 0
    },
    entered(o, { previous: n, cross: t, airborne: e }) {
      n?.id !== 'tempest' || !t || !e || ((o.dive = 0.68), (o.start -= o.dive), (o.next = 1))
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
    reach: ({ yaw: o, facing: n, gap: t }) =>
      Math.abs(shortestAngleDelta(o, n)) < 0.5 && t > 3 ? Math.min(8.3, t - 1.48) : 7.2,
    shape: ({ air: o }) => ({
      clip: o ? 'dash_air_attack' : 'run_attack_01',
      rate: o ? 1.54 : 1.03,
    }),
    show(o, n, t, e) {
      ;(setAnimationClip(n, t.clip, t.offset + e * t.rate),
        (n.dashing = e < 0.28),
        (n.trail = 1),
        e >= t.echo && e < 0.24 && (emitAfterimage(o, n), (t.echo += 0.048)))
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
    reaction: !0,
    begin(o, n, { perfect: t }) {
      let e = aimPoint(o, n)
      n.action = {
        id: 'counter',
        start: n.clock,
        y: n.y,
        length: 0.63,
        clip: 'parry_counter_r',
        rate: 1,
        offset: 0,
        hits: Go.hits.map((s) => ({
          ...s,
          power: t ? 116 : s.power,
        })),
        next: 0,
        dir: yawTo(n, e),
        reach: Math.max(0, distanceXZ(n, e) - 1.62),
        last: 0,
      }
    },
  }),
  na = validateMove({
    id: 'hurt',
    reaction: !0,
    step(o, n, t, e) {
      let s = n.clock - t.start
      ;(Po(n, t, s),
        setAnimationClip(n, 'hit_combat_f', s),
        moveWithinArena(o, n, n.yaw, -e * t.knockback * (1 - s / t.length)))
    },
  })
function $o(o) {
  return (n, t, e, s) => {
    let a = t.clock - e.start
    ;(turnTowards(t, aimPoint(n, t), s * 30), (t.y = e.y * (1 - smoothStep01(a / 0.24))), o(n, t, e, a))
  }
}
var oa = validateMove({
    ...drawcut,
    begin: (o, n, { count: t, cross: e }) => Ds(o, n, t, e),
    step: $o(Fs),
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null ? r : (t.follow && t.second == null) || a < t.impact + 0.07 ? 0 : st(t)
    },
    again: (o, n) => Ut(n, drawcut),
    timing: Zt(drawcut),
  }),
  ea = validateMove({
    ...sweep,
    begin: (o, n, { count: t, cross: e }) => Jt(n, xt(o, n, sweep.id, t, e), sweep),
    step: $o(Qs),
    link(o, n, t, e, s, a) {
      let r = ht(n, t, e, a)
      return r !== null ? r : t.release == null || a < t.impact + 0.13 ? 0 : st(t)
    },
    timing: Kt(sweep),
  })
function sa(o, n, t, e, s) {
  let a = aimPoint(o, n)
  if (hasMovement(e)) {
    let r = directionYaw(e),
      c = shortestAngleDelta(yawTo(n, a), r),
      l = Math.abs(c) < 0.92,
      i = l
        ? 'run_combat_fast_loop'
        : Math.abs(c) > 2.28
          ? 'walk_combat_loop_b_180'
          : c > 0
            ? 'walk_combat_loop_f_l_90'
            : 'walk_combat_loop_f_r_90'
    l ? (n.yaw += shortestAngleDelta(n.yaw, r) * Math.min(1, t * 20)) : turnTowards(n, a, t * 19)
    let p = clamp(lengthXZ(e.x, e.z))
    ;(moveWithinArena(o, n, r, t * p * (l ? 5.78 : 4.38)), advanceLoopingClip(n, i, t, p * (l ? 1.18 : 1.74)))
  } else (turnTowards(n, a, t * 15), advanceLoopingClip(n, 'idle_combat', t))
  s && setAnimationClip(n, 'jump_combat_loop_0', 0.86 * (1 - s), !0)
}
function aa(o, n, t) {
  ;((o.trail = t < 0.42 ? 1 : 0),
    t < 0.46
      ? setAnimationClip(o, n.paired ? 'combo_attack_air_03' : 'dash_air_attack', t + 0.08)
      : t < n.duration - 0.14
        ? setAnimationClip(o, 'attack_air_to_floor_02_loop', t - 0.46)
        : setAnimationClip(o, 'attack_air_to_floor_02_end', t - n.duration + 0.14))
}
var { id: ra, name: ca } = weaponRegistry.get('nodachi'),
  Lc = sn({
    id: ra,
    name: ca,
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
      gait: Ao,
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
    victory(o, n) {
      let t = n < 1.12
      setAnimationClip(o, t ? 'attack_air_to_floor_02_end' : 'idle_combat', t ? n + 0.067 : n - 1.12, !0)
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
  wo as t,
  Kr as u,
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
  Ao as R,
  $s as S,
  Lc as T,
  ee as U,
  _e as V,
  Ia as W,
}
