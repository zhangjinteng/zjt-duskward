import { threatInfo, hammerMotion } from '../combat/hazards.js'
import { a as jt } from '../rendering/visibility.js'
import { a as nt, b as Ct } from '../shaders/forge-glsl.js'
import { a as et, b as It, c as lt, g as Q, h as H, i as I, j as A } from '../effects/particles.js'
import { a as L, s as Ot, z as Bt } from '../effects/brush-strokes.js'
import {
  Be as ct,
  Hc as Z,
  Ic as R,
  Ie as Pt,
  _d as it,
  dd as st,
  hd as Vt,
  j as _t,
  nc as Ft,
  nd as at,
} from '../vendor/three-webgl.js'
import { canStagger } from '../combat/unit.js'
import { isPrimaryEcho, clamp, yawTowards, smoothStep } from './idle.js'
import { fetchAsset, unpackAsset } from '../core/assets.ts'
var W = {
  clip: 'hammer_ue5_hammerfall',
  asset: '/app/motions/hammer-unreal/ors-hammerfall.pack',
  duration: 3.3,
}
function Rt(t, n) {
  let e = new Float32Array(n),
    r = Math.round(W.duration * 60)
  if (e.length !== (r + 1) * t.stride) throw new Error('Invalid Ors Hammerfall take')
  t.clips[W.clip] = {
    frames: r,
    seconds: W.duration,
    samples: e,
    offset: 0,
  }
}
var E = (t, n, e, r, s, l) => ({
    id: t,
    name: n,
    group: 'Attacks',
    duration: e,
    move: r,
    gap: s,
    ...l,
  }),
  we = [
    E('eruption-long', 'Eruption \xB7 Long', 3.5, 'eruption', 10, {
      z: -3.1,
    }),
    E('eruption-short', 'Eruption \xB7 Short', 3.5, 'eruption', 6, {
      z: -1.1,
    }),
    E('eruption-bait', 'Eruption \xB7 Baited', 4.8, 'eruption', 2, {
      escape: !0,
    }),
    E('plunge', '锤落', 2.8, 'plunge', 8, {
      z: -3,
    }),
    E('plunge-unreal', 'Hammerfall \xB7 Unreal', W.duration, 'plunge', 8, {
      z: -3,
      take: W.clip,
    }),
    E('plunge-fissure', 'Hammerfall \xB7 Fissure', 3.4, 'plunge', 8, {
      z: -3,
      phase: 2,
    }),
    E('plunge-cross', 'Hammerfall \xB7 Cross', 3.8, 'plunge', 8, {
      z: -3,
      tier: 'nightmare',
    }),
    E('sweep', 'Sweep \xB7 Planted', 3.2, 'sweep', 2),
    E('sweep-advance', 'Sweep \xB7 Advancing', 3.2, 'sweep', 4.2, {
      z: -1.1,
    }),
    E('kick', threatInfo.strike.labels.kick, 2.6, 'kick', 2.5),
    E('rising', threatInfo.strike.labels.rising, 3.4, 'rising', 5.5, {
      z: -2,
    }),
    E('breaker', threatInfo.strike.labels.breaker, 4.3, 'breaker', 7, {
      z: -3,
    }),
    E('charge', threatInfo.strike.labels.charge, 4.3, 'charge', 9.6, {
      z: -4.2,
    }),
    E('backstep', threatInfo.strike.labels.backstep, 6.4, 'backstep', 3.5, {
      z: -2.1,
      phase: 2,
    }),
    E('rush', threatInfo.strike.labels.rush, 2.7, 'rush', 7.8, {
      z: -3,
    }),
    E('spin', threatInfo.strike.labels.spin, 5.5, 'spin', 6, {
      z: -2.8,
      phase: 3,
    }),
    E('whirlwind', threatInfo.strike.labels.whirlwind, 7.8, 'whirlwind', 9, {
      z: -5,
      tier: 'nightmare',
      phase: 2,
    }),
    E('pursuit', threatInfo.strike.labels.pursuit, 5.2, 'pursuit', 10.5, {
      z: -4.2,
      tier: 'nightmare',
      phase: 3,
    }),
    E('counter', '反击', 3.2, 'counter', 2.2),
    E('crossing', 'Fissure \xB7 Double', 4, 'crossing', 4),
    E('crossing-triple', 'Fissure \xB7 Triple', 4, 'crossing', 4, {
      phase: 3,
    }),
    E('wave', '冲击波', 4, 'wave', 5, {
      phase: 2,
    }),
    E('wave-double', 'Double Shockwave', 4.6, 'wave', 5, {
      phase: 3,
    }),
    E('caldera', '火山口', 3.8, 'caldera', 10, {
      z: -4,
      phase: 2,
    }),
    E('refuge', threatInfo.nova.labels.refuge, 5.4, 'refuge', 9, {
      z: -4,
      tier: 'nightmare',
      phase: 2,
    }),
    E('backdraft', '逆火', 5.2, 'caldera', 7, {
      z: -4,
      phase: 3,
    }),
    {
      id: 'idle',
      name: 'Idle',
      group: '移动',
      duration: 2,
    },
    {
      id: 'jog',
      name: 'Jog',
      group: '移动',
      duration: 3,
      gap: 10,
      z: -4,
    },
    {
      id: 'turn-left',
      name: 'Turn Left',
      group: '移动',
      duration: 2,
      turn: 1,
    },
    {
      id: 'turn-right',
      name: 'Turn Right',
      group: '移动',
      duration: 2,
      turn: -1,
    },
    {
      id: 'hurt',
      name: 'Hurt',
      group: 'Reactions',
      duration: 1.8,
    },
    {
      id: 'stagger',
      name: '踉跄',
      group: 'Reactions',
      duration: 2.6,
    },
    {
      id: 'stagger-air',
      name: 'Midair Stagger',
      group: 'Reactions',
      duration: 3.4,
      move: 'eruption',
      gap: 10,
      z: -2,
    },
    {
      id: 'death',
      name: 'Death',
      group: 'Reactions',
      duration: 3.2,
    },
    {
      id: 'hurt-left',
      name: 'Hurt \xB7 Left',
      group: 'Reactions',
      duration: 1.6,
    },
    {
      id: 'hurt-right',
      name: 'Hurt \xB7 Right',
      group: 'Reactions',
      duration: 1.6,
    },
  ],
  ve = we.filter((t) => !t.take),
  ut = ve.map((t) => ({
    ...t,
    base: t,
    id: t.id + '-unreal',
    take: t.move === 'plunge' ? W.clip : 'hammer_ue5_' + t.id.replaceAll('-', '_'),
    trim: t.id === 'plunge-cross' ? 5 : 0,
    duration: t.id === 'plunge' ? W.duration : t.duration,
  })),
  Et = '/app/motions/hammer-unreal/ors-moves.pack',
  xe = ut.filter((t) => t.take !== W.clip)
function Dt(t, n) {
  let e = new Float32Array(n),
    r = 0
  for (let { take: l, duration: a } of xe) {
    let o = Math.round(a * 60)
    ;((t.clips[l] = {
      frames: o,
      seconds: a,
      samples: e,
      offset: r,
    }),
      (r += (o + 1) * t.stride))
  }
  if (r !== e.length) throw new Error('Invalid Ors move library')
  let s = t.clips[W.clip]
  if (s) {
    let l = Math.max(
        ...ut.filter((i) => i.move === 'plunge').map((i) => Math.round(i.duration * 60) + i.trim),
      ),
      o = t.clips.hammer_ue5_idle.offset + (s.frames + 1 - 189) * t.stride,
      c = new Float32Array((l + 1) * t.stride)
    ;(c.set(s.samples),
      c.set(e.subarray(o, o + (l - s.frames) * t.stride), s.samples.length),
      (t.clips[W.clip] = {
        ...s,
        frames: l,
        seconds: l / 60,
        samples: c,
      }))
  }
}
async function xt(t) {
  let n = await fetchAsset(t)
  if (!n.ok) throw new Error('Asset unavailable: ' + t)
  return unpackAsset(n, !0)
}
function Ht({ bind: t, centers: n }, e) {
  function r(h) {
    let [z, V, k, P] = t[h + '_' + e],
      _ = new R(V, k, P).sub(new R().fromArray(n, z * 3)),
      j = [z * 8]
    for (let O of ['_twist_01_', '_twist_02_']) {
      let C = t[h + O + e]
      C && j.push(C[0] * 8)
    }
    return {
      offset: z * 8,
      local: _,
      bones: j,
    }
  }
  let s = r('upperarm'),
    l = r('lowerarm'),
    a = r('hand'),
    o = new R(),
    c = new R(),
    i = new R(),
    p = new R(),
    u = new R(),
    g = new R(),
    m = new R(),
    f = new R(),
    w = new R(),
    v = new Z(),
    d = new Z(),
    x,
    y
  function b(h, { offset: z, local: V }, k) {
    k.copy(V)
      .applyQuaternion(v.fromArray(h, z))
      .multiplyScalar(h[z + 7])
      .add(f.fromArray(h, z + 4))
  }
  function S(h, z, V, k, P, _, j) {
    d.setFromUnitVectors(f.subVectors(P, k).normalize(), w.subVectors(j, _).normalize())
    for (let O of V)
      (v.fromArray(h, O).premultiply(d).toArray(z, O),
        f
          .fromArray(h, O + 4)
          .sub(k)
          .applyQuaternion(d)
          .add(_)
          .toArray(z, O + 4))
  }
  function F(h) {
    ;(b(h, s, o), b(h, l, c), b(h, a, i), (x = i.distanceTo(c)), (y = o.distanceTo(c)))
  }
  function T(h, z) {
    g.copy(o).sub(h).applyQuaternion(z).add(h)
    let V = g.distanceTo(i)
    return V <= x + y && V >= Math.abs(x - y)
  }
  function M(h, z, V, k) {
    ;(g.copy(o).sub(V).applyQuaternion(k).add(V),
      p.subVectors(o, i).normalize(),
      u.subVectors(c, i).projectOnPlane(p),
      p.subVectors(g, i))
    let P = p.length()
    if (P < 1e-6) return
    ;(p.normalize(), u.projectOnPlane(p).normalize())
    let _ = (x * x - y * y + P * P) / (2 * P),
      j = Math.sqrt(Math.max(0, x * x - _ * _))
    ;(m.copy(i).addScaledVector(p, _).addScaledVector(u, j),
      S(h, z, l.bones, i, c, i, m),
      S(h, z, s.bones, c, o, m, g))
  }
  return {
    read: F,
    reaches: T,
    apply: M,
  }
}
function bt(t, n = !1) {
  let { count: e, stride: r, centers: s, keys: l, bind: a } = t,
    o = new Float32Array(r),
    c = new R(),
    i = new R(),
    p = new R(),
    u = new Z(),
    g = new Z(),
    m = (h) => e * 8 + l.indexOf(h) * 3,
    f = m('hips'),
    w = m('neck'),
    v = m('head'),
    d = ['chest', 'neck', 'head', 'leftShoulder', 'rightShoulder'].map(m),
    x = [],
    y = [],
    b = [],
    S = []
  if (n && a) {
    for (let [h, , z] of Object.values(a)) S[h] = z
    a.hand_l && a.hand_r && b.push(Ht(t, 'l'), Ht(t, 'r'))
  }
  for (let h = 0; h < e; h++) {
    let z = s[h * 3 + 1] || S[h] || 0,
      V = smoothStep((z - 1.06) / 0.4)
    ;(V &&
      x.push({
        offset: h * 8,
        weight: V,
      }),
      n && z > 1.6 && y.push(h * 8))
  }
  function F(h) {
    i.fromArray(o, h).sub(c).applyQuaternion(u).add(c).toArray(o, h)
  }
  function T(h) {
    ;(g.fromArray(o, h).premultiply(u).toArray(o, h), F(h + 4))
  }
  function M(h, z) {
    u.setFromAxisAngle(h, z)
    for (let V of b) if (!V.reaches(c, u)) return !1
    return !0
  }
  return (h, z, V, k, P = 0) => {
    ;(o.set(h), c.fromArray(h, f), (c.z -= P), k && p.copy(k))
    for (let _ of b) _.read(h)
    if (b.length && !M(z, V)) {
      let _ = 0,
        j = V
      for (let O = 0; O < 12; O++) {
        let C = (_ + j) / 2
        M(z, C) ? (_ = C) : (j = C)
      }
      ;(p.addScaledVector(z, 0.8 * (V - _)).clampLength(0, 0.3), (V = _))
    }
    for (let { offset: _, weight: j } of x) (u.setFromAxisAngle(z, V * j), T(_))
    u.setFromAxisAngle(z, V)
    for (let _ of d) F(_)
    for (let _ of b) _.apply(h, o, c, u)
    if (k && p.lengthSq() > 1e-7) {
      c.fromArray(o, w)
      let _ = p.length()
      u.setFromAxisAngle(p.normalize(), _)
      for (let j of y) T(j)
      F(v)
    }
    return o
  }
}
function be(t) {
  let n = smoothStep(t / 0.19) * (1 - smoothStep((t - 0.21) / 0.46)),
    e = smoothStep((t - 0.54) / 0.18) * (1 - smoothStep((t - 0.72) / 0.28))
  return n - 0.14 * e
}
function ze(t, n, e) {
  let r = bt(t, !0),
    s = e?.pose(t, r) ?? r,
    l = new R(),
    a = new R(),
    o = Array.from(
      {
        length: 4,
      },
      () => ({
        force: new R(),
        age: 1 / 0,
        duration: 0,
        overhead: !1,
      }),
    ),
    c = 0,
    i = 0
  return (p, u, g, m, f) => {
    let { hero: w, foe: v, events: d } = p
    if (f <= 0 && i <= 0) return g
    i = Math.max(0, i - m)
    for (let F of o) F.age += m
    if (f > 0)
      for (let F of d) {
        let T = F.actor
        if (!T || (T !== w && !isPrimaryEcho(T))) continue
        let M = F.impact
        if (!M) continue
        let h = o[c]
        c = (c + 1) % o.length
        let { side: z, weight: V } = M
        if (
          ((h.age = Math.min(m, 1 / 60)), (h.duration = 0.15 + 0.24 * V), (i = Math.max(i, h.duration)), e)
        ) {
          e.direct(h, u, F, v)
          continue
        }
        let k = yawTowards(u, T) - (u.displayYaw ?? u.yaw),
          P = Math.sin(k),
          _ = Math.cos(k),
          j = M.armored ? 0.46 : v.cast || F.kind === 'cut' || F.kind === 'bolt' ? 0.72 : 1
        ;((h.overhead = M.overhead),
          M.overhead
            ? h.force.set(0.7, 0.08 * z, 0.04 * z)
            : h.force.set(-_ + 0.36 * z * P, 0.82 * z, P + 0.36 * z * _),
          h.force.multiplyScalar((0.054 + 0.22 * V) * j))
      }
    ;(l.setScalar(0), a.setScalar(0))
    let x = 0
    for (let { force: F, age: T, duration: M, overhead: h, recoil: z = be } of o) {
      if (T >= M) continue
      let V = T / M,
        k = z(V)
      ;(h && (x += Math.abs(k * F.x)),
        l.addScaledVector(F, k),
        a.addScaledVector(F, 0.47 * z((V - 0.065) / 0.935)))
    }
    let y = l.length(),
      b = Math.min(y, 0.37) * n
    if (b < 3e-4 && a.lengthSq() < 1e-7) return g
    a.clampLength(0, 0.18).multiplyScalar(n)
    let S = Math.min(1, x / Math.max(y, 0.001))
    return s(g, l.normalize(), b, a, S, v)
  }
}
function Wt(t, n = !1, e) {
  let r = new R(),
    s = new R(),
    l = new R(),
    a = n ? 0.32 : 1,
    o = t.foe,
    c = o.health,
    i = t.visualTime,
    p = 1 / 0,
    u = 0,
    g,
    m,
    f
  function w(x) {
    return x.impact !== void 0
  }
  function v(x, y) {
    let b = yawTowards(x, y) - x.yaw
    return r.set(-Math.cos(b), 0, Math.sin(b))
  }
  function d(x, y, b) {
    let { foe: S, hero: F, visualTime: T } = t,
      M = T - i,
      h = c - S.health,
      z = o !== S || M < 0
    ;((o = S), (i = T), (c = S.health))
    let V = e && t.result === '胜利'
    if (
      (z || (t.result && !V) || (h > 0 && !t.events.some(w))
        ? ((m = null), (f = null))
        : h > 0 && ((f = x.recoil), (m ??= ze(b, a, e)), (p = 1 / 0), s.setScalar(0), l.setScalar(0)),
      m)
    )
      return m(t, x, y, M, h)
    let k = t.charging || x.clip.startsWith('hammer_dmg_')
    if (z || !k || t.result) p = 1 / 0
    else {
      p += M
      let C = h > 0 && t.events.findLast((q) => q.actor === F && q.kind === 'finish' && q.impactPower > 0)
      C && (v(x, F), (p = Math.min(M, 1 / 60)), (u = (0.12 + 0.16 * smoothStep(C.impactPower / 150)) * a))
    }
    let P = x.clip === 'hammer_idle' && x.recoil
    if (z || k || !canStagger(t.combat, S) || P) {
      if ((s.setScalar(0), l.setScalar(0), p < 0.42)) {
        let C = smoothStep(p / 0.068) * (1 - smoothStep((p - 0.068) / 0.17)),
          q = smoothStep((p - 0.19) / 0.09) * (1 - smoothStep((p - 0.28) / 0.14))
        return ((g ??= bt(b)), g(y, r, u * (C - 0.16 * q)))
      }
      return y
    }
    if (h <= 0 && s.lengthSq() < 1e-7 && l.lengthSq() < 1e-7) return y
    h > 0 && s.addScaledVector(v(x, F), 0.125 + 0.155 * smoothStep(h / 85)).clampLength(0, 0.3)
    let _ = Math.exp(-14 * M),
      j = Math.exp(-64 * M)
    ;(l.multiplyScalar(j).addScaledVector(s, _ - j), s.multiplyScalar(_))
    let O = l.length() * a
    return O < 3e-4 ? y : ((g ??= bt(b)), g(y, r.copy(l).normalize(), O))
  }
  return ((d.handlesRecoil = (x) => x.recoil === f || (c > t.foe.health && t.events.some(w))), d)
}
var Yt = [
  'cuirass',
  'helmet',
  'shoulder_l',
  'elbow_l',
  'knee_l',
  'tasset_l',
  'shoulder_r',
  'elbow_r',
  'knee_r',
  'tasset_r',
  'chainFront',
  'chainBack',
  'hammer',
]
function Me({ count: t, keys: n, bind: e }) {
  let r = t - Yt.length,
    s = []
  for (let o = e.pelvis[0] + 1; o < Math.min(e.thigh_l[0], e.thigh_r[0]); o++) s.push(o * 8)
  Yt.forEach((o, c) => {
    ;/^(knee|tasset)_/.test(o) || s.push((r + c) * 8)
  })
  let l = (o) => t * 8 + n.indexOf(o) * 3,
    a = ['head', 'chest', 'neck', 'leftShoulder', 'rightShoulder', 'base', 'tip'].map(l)
  return {
    body: s,
    anchors: a,
    hips: l('hips'),
  }
}
function pt(t) {
  let { body: n, anchors: e, hips: r } = Me(t),
    s = new R(),
    l = new R(),
    a = new Z(),
    o = new Z()
  function c(i, p) {
    l.fromArray(i, p).sub(s).applyQuaternion(a).add(s).toArray(i, p)
  }
  return (i, p, u, g = 0) => {
    ;(s.fromArray(i, r), (s.z -= g), a.setFromAxisAngle(p, u))
    for (let m of n) (o.fromArray(i, m).premultiply(a).toArray(i, m), c(i, m + 4))
    for (let m of e) c(i, m)
  }
}
function Lt(t, n) {
  return Math.cos(n) * t.x + Math.sin(n) * t.z
}
function Qt(t, { actor: n, kind: e, impact: r }) {
  if (e === 'finish') return r.overhead ? 'stagger-air' : 'stagger'
  let { travel: s, side: l } = r
  if (!s) return e === 'bolt' ? 'hurt' : l > 0 ? 'hurt-left' : 'hurt-right'
  let a = (n.displayYaw ?? n.yaw) - (t.displayYaw ?? t.yaw),
    o = Lt(s, a)
  return Math.abs(o) < 0.45 || Math.abs(s.y) > 0.8 ? 'hurt' : o > 0 ? 'hurt-left' : 'hurt-right'
}
function ke(t) {
  let n = smoothStep(t / 0.15) * (1 - smoothStep((t - 0.29) / 0.46)),
    e = smoothStep((t - 0.64) / 0.15) * (1 - smoothStep((t - 0.79) / 0.21))
  return n - 0.1 * e
}
function Se(t, n, { actor: e, impact: r, kind: s, finisher: l, weapon: a }, o) {
  let { force: c } = t,
    { travel: i, weight: p, side: u, armored: g } = r
  if (((t.overhead = i ? i.y < -0.65 : r.overhead), i)) {
    let d = (e.displayYaw ?? e.yaw) - (n.displayYaw ?? n.yaw),
      x = Lt(i, d),
      y = Math.cos(d) * i.z - Math.sin(d) * i.x
    c.set(0.7 * y - i.y, 0.62 * x + 0.09 * u, -x)
  } else if (r.overhead) c.set(1, 0.08 * u, 0.04 * u)
  else {
    let d = yawTowards(n, e) - (n.displayYaw ?? n.yaw),
      x = Math.sin(d),
      y = Math.cos(d)
    c.set(-y + 0.36 * u * x, 0.82 * u, x + 0.36 * u * y)
  }
  let m = s === 'cut' || (s === 'bolt' && !l),
    f = !m && (s === 'heavy' || p >= 0.7)
  t.recoil = f ? ke : void 0
  let w = 0.047 + 0.285 * p ** 2 + (f ? 0.065 : 0),
    v = g ? 0.47 : o.cast ? 0.78 : 1
  a === 'gunner' && !f && p < 0.58
    ? ((t.duration = 0.107 + 0.074 * p), c.setLength((0.057 + 0.13 * p) * v))
    : c.setLength(w * v * (m ? 0.68 : 1))
}
function Ae(t, n) {
  let e = pt(t),
    r = -1 / 0
  return (s, l, a, o, c, i) => {
    i.cast && (r = i.clock)
    let p = i.cast
        ? smoothStep(((i.clock - i.cast.start) * 60) / 8)
        : 1 - smoothStep(((i.clock - r) * 60) / 8),
      u = a * 0.82 * (1 - p),
      g = 0.62 * c,
      m = n(s, l, a - u, o, g)
    return (u > 0 && e(m, l, u, g), m)
  }
}
var Ut = {
  direct: Se,
  pose: Ae,
}
function Gt({ key: t, type: n, strike: e = 0, swing: r }) {
  switch (t) {
    case 'plunge':
      return n === 'lane' ? 'fracture' : 'floor'
    case 'kick':
      return 'boot'
    case 'rising':
    case 'sweep':
    case 'counter':
    case 'rush':
      return 'body'
    case 'breaker':
    case 'charge':
      return e === 0 ? 'body' : 'floor'
    case 'spin':
      return e < 2 ? 'body' : 'floor'
    case 'backstep':
      return e < 3 ? 'body' : 'floor'
    case 'whirlwind':
      return r ? 'body' : 'floor'
    default:
      return 'floor'
  }
}
var dt = (t) => 37 + Math.round(60 * (t.clock - t.finishedAt)),
  Xt = 86,
  Zt = 150
var $t = {
  plunge: [88],
  eruption: [124],
  sweep: [69, 107],
  crossing: [84, 164],
  counter: [98],
  wave: [89, 169],
  caldera: [146, 241],
  refuge: [142],
  kick: [66],
  rising: [72],
  breaker: [77, 125],
  charge: [83, 126],
  backstep: [94, 138, 177, 239],
  rush: [80],
  spin: [84, 139, 182],
  whirlwind: [92, 137, 182, 227, 272, 322],
  pursuit: [86, 177],
}
function _e(t, n) {
  let { cast: e, mind: r } = t
  switch (e.key) {
    case 'plunge':
      return r.nightmare ? 'plunge-cross' : r.phase > 1 ? 'plunge-fissure' : 'plunge'
    case 'sweep':
      return e.scale ? 'sweep-advance' : 'sweep'
    case 'crossing':
      return r.nightmare || r.phase === 3 ? 'crossing-triple' : 'crossing'
    case 'wave':
      return e.second ? 'wave-double' : 'wave'
    case 'caldera':
      return r.phase === 3 ? 'backdraft' : 'caldera'
    case 'eruption': {
      if (e.long) return 'eruption-long'
      let s = n.find((l) => l.id === e.mark && l.owner === t.id)
      return s && t.clock >= e.lock && Math.hypot(s.x - e.from.x, s.z - e.from.z) < s.radius
        ? 'eruption-bait'
        : 'eruption-short'
    }
    default:
      return e.key
  }
}
function mt(t, n) {
  let e = (n - t) * 60
  if (Math.abs(e - Math.round(e)) > 1e-7) return Math.ceil(e)
  let r = 0
  for (let s = t; s < n; s += 1 / 60) r++
  return r
}
function Fe(t, n, e, r) {
  let s = t.key === 'refuge',
    l = Math.min(t.impact - t.start - 0.746, s ? 1.6 : 1 / 0),
    a = mt(t.start, t.start + l * 0.65),
    o = s ? 71 : 74
  if (n < a) return 24 + Math.round(((o - 24) * n) / a)
  let c = s ? 100 : 86,
    i = e - (r - c)
  return n < i ? o + Math.round(((c - o) * (n - a)) / (i - a)) : r + n - e
}
function Ve(t, n, e) {
  let r = mt(t.start, t.impact),
    s = e[0]
  if (n < r)
    return t.key === 'caldera' || t.key === 'refuge' ? Fe(t, n, r, s) : 24 + Math.round(((s - 24) * n) / r)
  if (!t.follow || e.length === 1) return s + n - r
  let l = mt(t.start, t.follow)
  if (t.key === 'whirlwind') {
    if (t.index === t.sweeps && n >= l) return e.at(-1) + n - l
    let i = s + n - r
    return t.sweeps === 3 && i >= 160 ? i + 90 : i
  }
  let a = t.index ?? 1
  if (n >= l) return e[a] + n - l
  let o = t.last ? mt(t.start, t.last) : r,
    c = e[a - 1]
  return c + Math.round(((e[a] - c) * (n - o)) / (l - o))
}
function Kt(t, n = []) {
  let { cast: e } = t
  if (!e || !$t[e.key]) return null
  let r = Math.round((t.clock - e.start) * 60)
  return {
    id: _e(t, n),
    frame: Ve(e, r, $t[e.key]),
  }
}
async function Bn() {
  let [t, n] = await Promise.all([xt(W.asset), xt(Et)])
  return (e, r) => {
    let s = Wt(e, r, Ut),
      l
    function a(o, c, i) {
      if (!l) {
        let p = {
          ...i,
          clips: {},
        }
        ;(Rt(p, t), Dt(p, n), (l = Ie(e, p, s)))
      }
      return s(o, l(o), i)
    }
    return ((a.handlesRecoil = () => !0), a)
  }
}
var zt = (t) => Math.round(t * 60),
  Jt = (t, n, e) => t.offset + Math.min(t.frames, Math.max(0, n)) * e,
  Pe = new R(1, 0, 0)
function Nt({ id: t, frame: n, breath: e = 0 }) {
  return t === 'stagger'
    ? (0.45 + 0.04 * e) * smoothStep((n - 54) / 18) * (1 - smoothStep((n - 76) / 21))
    : t === 'death'
      ? (0.21 * smoothStep((n - 79) / 11) - 0.09 * smoothStep((n - 90) / 9)) *
        (1 - smoothStep((n - 112) / 19))
      : 0
}
function Te(t, n, e, r, s, l) {
  if (
    !(t.trinity && t.trinity.target === t.foe.id) &&
    !(e?.caught && (t.foe.stun > 0 || n.clip === 'hammer_dmg_l_big'))
  )
    return
  let o = e?.caught ? r - e.start : 1 / 0
  if (s && s !== e?.contact && (o >= 10 || s.kind === 'finish' || !e?.contact)) {
    let c = Qt(n, s)
    return {
      id: c,
      frame: c === 'stagger-air' ? 129 : 38,
      caught: !0,
      contact: s,
    }
  }
  if (e?.caught && e.contact) {
    let c = e.frame + r - e.tick
    if (c < l[e.id].frames)
      return {
        id: e.id,
        frame: c,
        caught: !0,
        contact: e.contact,
      }
  }
  return {
    id: 'idle',
    frame: r % l.idle.frames,
    caught: !0,
  }
}
function Ie(t, n, e) {
  let { stride: r } = n,
    s = Object.fromEntries(ut.map(({ base: M, take: h }) => [M.id, n.clips[h]])),
    l = pt(n),
    { blend: a, step: o, adjustFoot: c } = Bt(n),
    i = new Float32Array(n.count * 4),
    p = new Float32Array(r),
    u = {
      samples: new Float32Array(r * 2),
      offset: 0,
      frames: 0,
    },
    g = {
      current: p,
      from: u.samples,
    },
    m = (M) => n.count * 8 + n.keys.indexOf(M) * 3 + 1,
    f = m('leftFoot'),
    w = m('rightFoot'),
    v,
    d,
    x,
    y,
    b,
    S
  function F(M, h, z, V, k) {
    let P = (_) => u.samples[_] * (1 - k) + z[V + _] * k - p[_]
    c(p, 0, M, P(h), P(h - 1), P(h + 1))
  }
  function T(M, h, z, V) {
    if (t.result === '胜利')
      return {
        id: 'death',
        frame: dt(h),
      }
    let k = Kt(h, t.dangers)
    if (k)
      return {
        ...k,
        cast: h.cast,
      }
    let P = Te(t, M, d, z, V, s)
    if (P) return P
    let _ = d ? z - d.start : 0
    if (h.stun > 0 || M.clip === 'hammer_dmg_l_big') {
      if (d?.id === 'eruption-bait' && d.frame >= 120)
        return {
          id: d.id,
          frame: Math.max(124, d.frame + z - d.tick),
        }
      if (M.y > 0 || d?.id === 'stagger-air')
        return M.y > 0
          ? ((S = null),
            {
              id: 'stagger-air',
              frame: Math.min(129, 108 + (d?.id === 'stagger-air' ? _ : 0)),
            })
          : ((S ??= z),
            {
              id: 'stagger-air',
              frame: 130 + z - S,
            })
      let O = d?.id === 'stagger' ? _ : 0,
        C = t.charging ? 0 : Math.max(0, 21 - zt(h.stun)),
        q = Math.min(38 + O, 76 + C)
      if (q !== 76)
        return {
          id: 'stagger',
          frame: q,
        }
      let D = 0.5 - 0.5 * Math.cos(((O - 38) * Math.PI) / 38)
      return {
        id: 'stagger',
        frame: q,
        breath: D * smoothStep((h.stun - 0.35) / 0.07),
      }
    }
    if (M.clip === 'hammer_dmg_f' || (M.clip === hammerMotion.idle && M.recoil && !e?.handlesRecoil(M)))
      return {
        id: 'hurt',
        frame: 38 + (d?.id === 'hurt' && d.recoil === M.recoil ? _ : 0),
        recoil: M.recoil,
      }
    if (M.clip === hammerMotion.clip) {
      let C = 25 + (d?.id === 'jog' ? _ : 0)
      return {
        id: 'jog',
        frame: C < 84 ? C : 42 + ((C - 84) % 42),
      }
    }
    let j = M.footwork?.tracks[0]
    return j
      ? {
          id: j.clip === hammerMotion.left ? 'turn-left' : 'turn-right',
          frame: 24 + zt(j.time),
        }
      : d && d.id !== 'idle' && d.id !== 'jog' && d.frame < s[d.id].frames
        ? {
            id: d.id,
            frame: d.frame + z - d.tick,
          }
        : {
            id: 'idle',
            frame: z % s.idle.frames,
          }
  }
  return (M) => {
    let { foe: h } = t,
      z = zt(h.clock)
    v !== h && ((v = h), (d = x = S = null))
    let V =
      t.charging &&
      t.events.findLast(
        (q) =>
          q.impact &&
          (q.damage ?? q.impactPower) > 0 &&
          (q.actor === t.hero || (q.actor && isPrimaryEcho(q.actor))),
      )
    if (d?.tick === z && (!V || d.contact === V)) return p
    let k = T(M, h, z, V),
      P = s[k.id],
      _ = Jt(P, k.frame, r),
      j =
        !d ||
        k.id !== d.id ||
        (k.cast && k.cast !== d.cast) ||
        k.contact !== d.contact ||
        (k.id === 'hurt' && k.recoil !== d.recoil)
    if (((k.start = j ? z : d.start), (k.tick = z), d && (j || (k.id === 'jog' && k.frame < d.frame)))) {
      let q = !j,
        D = d.id === 'jog' && j,
        U = d.id === 'idle' && (k.id === 'jog' || k.id.startsWith('turn-')),
        G = k.id === 'stagger' || k.id === 'stagger-air' || k.id === 'death'
      ;(x || D || G || k.caught || k.id === 'hurt' || Nt(d)
        ? (u.samples.set(p),
          (x = {
            clip: u,
            frame: 0,
          }))
        : (x = {
            clip: s[d.id],
            frame: d.frame - d.tick,
          }),
        D &&
          !G &&
          ((x.brake = !0),
          (g.x = d.x),
          (g.z = d.z),
          (g.yaw = d.yaw),
          (g.entry = Math.min(p[f], p[w]) > 0.21)),
        (y = z),
        k.caught
          ? (b = k.contact ? (k.id === 'stagger-air' ? 10 : 5) : 13)
          : G
            ? (b = 5)
            : U
              ? (b = 1)
              : q
                ? (b = 13)
                : D
                  ? (b = 15)
                  : (b = k.cast?.chain === 2 ? 20 : k.cast?.chain === 3 ? 14 : 7),
        i.fill(0))
    }
    let O = z - y + 1
    if (x && O < b) {
      let q = Jt(x.clip, x.frame + z, r),
        D = smoothStep(O / b)
      if (
        (a(p, 0, x.clip.samples, q, P.samples, _, D, i),
        k.caught &&
          (k.id === 'hurt-left' || k.id === 'hurt-right') &&
          (F(0, f, P.samples, _, D), F(1, w, P.samples, _, D)),
        x.brake)
      ) {
        g.fade = O / b
        for (let U = 0; U < r; U++) g.from[r + U] = P.samples[_ + U]
        o(g, M, r)
      }
    } else if (k.breath) ((x = null), a(p, 0, P.samples, _, P.samples, _ - 3 * r, k.breath))
    else {
      x = null
      for (let q = 0; q < r; q++) p[q] = P.samples[_ + q]
    }
    let C = Nt(k)
    return (
      C && l(p, Pe, C),
      k.id === 'jog' && ((k.x = M.x), (k.z = M.z), (k.yaw = M.displayYaw ?? M.yaw)),
      (d = k),
      p
    )
  }
}
function ht(t, n, e, r) {
  let { geometry: s } = n,
    l = 4 * r.length,
    a = new Pt(new Float32Array(e * l), l)
  a.setUsage(Ft)
  for (let [o, c] of r.entries()) s.setAttribute(c, new Vt(a, 4, o * 4))
  return (
    (s.instanceCount = 0),
    (n.frustumCulled = !1),
    (n.visible = !1),
    t.add(n),
    {
      mesh: n,
      begin() {
        s.instanceCount = 0
      },
      end() {
        ;((n.visible = s.instanceCount > 0),
          n.visible &&
            (a.clearUpdateRanges(), a.addUpdateRange(0, s.instanceCount * l), (a.needsUpdate = !0)))
      },
      dispose() {
        ;(n.removeFromParent(), n.material.dispose(), s.dispose())
      },
    }
  )
}
function ee(t, n, e, r, s, l, a) {
  let o = new ct()
  ;(o.setAttribute('position', new st([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)),
    o.setIndex([0, 1, 2, 0, 2, 3]))
  let c = new at(
    o,
    new it({
      uniforms: {
        uNoise: s,
      },
      vertexShader:
        `attribute vec4 origin, shape, state;
` + l,
      fragmentShader: Ct + a,
      transparent: !0,
      depthWrite: !1,
      side: _t,
      forceSinglePass: !0,
    }),
  )
  return (
    (c.name = 'Ors \u2022 ' + n),
    (c.renderOrder = r),
    {
      ...ht(t, c, e, ['origin', 'shape', 'state']),
      put(i, p, u, g, m, f, w, v, d, x, y, b) {
        if (o.instanceCount === e) return
        let S = o.instanceCount++
        ;(o.attributes.origin.setXYZW(S, i, p, u, g),
          o.attributes.shape.setXYZW(S, m, f, w, v),
          o.attributes.state.setXYZW(S, d, x, y, b))
      },
    }
  )
}
var je = `
  varying vec4 local, params;
  varying vec3 floorPoint;
  void main(){
    vec2 offset = position.xy * shape.xy;
    vec2 p = origin.xz + vec2(shape.w,-shape.z)*offset.x + shape.zw*offset.y;
    local = vec4(offset, shape.xy);
    params = state;
    floorPoint = vec3(p, origin.w);
    gl_Position = projectionMatrix * viewMatrix * vec4(p.x, .003, p.y, 1.);
  }
`,
  Ce = `
  varying vec4 local, params;
  varying vec3 floorPoint;

  vec2 splitStone(vec2 grid) {
    vec2 cell = floor(grid), uv = fract(grid);
    vec2 best = vec2(8.);
    for (int y = -1; y <= 1; ++y) {
      for (int x = -1; x <= 1; ++x) {
        vec2 o = vec2(float(x), float(y));
        vec3 h = fract((cell+o).xyx * vec3(.1031,.103,.0973));
        h += dot(h, h.yzx + 33.33);
        vec2 site = .09 + .82 * fract((h.xx + h.yz)*h.zy);
        vec2 to = o + site - uv;
        float d = dot(to,to);
        best = vec2(min(best.x,d),min(best.y,max(best.x,d)));
      }
    }
    return sqrt(best);
  }

  void main(){
    vec2 p = local.xy;
    float r = length(p);
    float age = params.y;
    float width = local.z;
    float power = params.z;
    float kind = params.x;
    float inside = params.w;
    float aa = max(.002, .53*max(length(dFdx(p)),length(dFdy(p))));
    float border = 1.-smoothstep(12.4,12.65,length(floorPoint.xy));
    float cover = 1.-smoothstep(.72,1.,r/width);
    if(kind == 1.) cover = (1.-smoothstep(.67,1.,abs(p.x)/width))*(1.-smoothstep(.94,1.,abs(p.y)/local.w));
    if(kind >= 2.) cover = smoothstep(inside-.028,inside+.085,r)*(1.-smoothstep(.95,1.,r/width));
    if(kind == 3.) cover = (1.-smoothstep(.42,1.95,abs(r-inside)))*step(r,inside+.04);
    if(border*cover < .001) discard;
    vec2 uv = floorPoint.xy + floorPoint.z * 69.;
    float chips = field(uv * 19.);
    float wear = cloud(uv * 3.2) - .5;
    float fleck = field(uv * 8.6);
    float core = 0.;
    float front = 0.;
    float strength = 1.;
    vec2 grid = p;
    if(kind == 0.) {
      float radial = r / width;
      float rim = radial + .23*wear;
      core = 1.-smoothstep(.03,.24,rim);
      strength = 1.-smoothstep(.12,.96,rim);
      front = 1.-smoothstep(.015,.16,abs(rim-(.12+age*3.8)));
      grid *= 2.5/(.72+r*.8);
    } else if(kind == 1.) {
      float seam = abs(p.x+.53*(field(vec2(p.y*2.,floorPoint.z*79.))-.5)+.31*wear);
      core = 1.-smoothstep(.02,.21,seam);
      strength = 1.-smoothstep(.12,width,seam);
      grid *= vec2(2.3,1.27);
    } else if(kind == 2.) {
      strength = .52+.44*field(uv*1.4);
      core = 1.-smoothstep(.02,.44,abs(r-inside-.26+.27*wear));
      front = 1.-smoothstep(.03,.95,abs(r-inside-25.*age+.51*wear));
    } else {
      strength = 1.-smoothstep(.04,1.83,abs(r-inside));
      front = strength;
    }
    vec2 cells = splitStone(grid + floorPoint.z*31. + vec2(.274*wear, .185*(fleck-.5)) + .045*(chips-.5));
    float edge = cells.y-cells.x;
    float aperture = (.008+.077*strength)*(.32+fleck+.74*wear);
    float aaEdge = min(.28,aa*1.6);
    float split = 1.-smoothstep(aperture-aaEdge,aperture+aaEdge,edge);
    float bevel = 1.-smoothstep(aperture,aperture+.09+aaEdge,edge);
    float cut = max(split, core*(.64+.36*fleck));
    float heat = power*(.19 + .81*strength + .53*front)*(.58+wear*1.18+.4*chips);
    float cooling = kind == 3. ? .32 : exp(-1.73*age);
    float fire = heat*cooling;
    vec3 rock = vec3(.008,.006,.009) + vec3(.068,.049,.053)*(.5+wear)*chips;
    rock += vec3(.12,.11,.105)*max(0.,bevel-split)*fleck;
    vec3 molten = vec3(1.65,.024,.002) + vec3(2.1,.42,.014)*smoothstep(.57,1.21,fire);
    vec3 color = mix(rock,vec3(.006,.002,.003),cut);
    color += fire * (molten*cut + vec3(.42,.042,.004)*(bevel+core+front*.7));
    float mask = max(cut, max(bevel*.74, strength*(.49+wear)+front*.46));
    float fade = 1.-smoothstep(1.,4.1,age);
    gl_FragColor = vec4(color, min(1.,mask)*cover*border*fade);
    ${nt}
  }
`
function ne(t, n) {
  return ee(t, 'Cooling fractures', 32, 16, n, je, Ce)
}
var Oe = `
  varying vec4 flow;
  varying vec4 params;
  void main(){
    float h = position.y*.5+.5;
    vec3 pos = origin.xyz + h * vec3(shape.z,shape.y,shape.w);
    vec4 v = viewMatrix * vec4(pos,1.);
    v.x += position.x * shape.x;
    flow = vec4(position.x,h,origin.w,smoothstep(1.2,4.7,-v.z));
    params = state;
    gl_Position = projectionMatrix * v;
  }
`,
  qe = `
  varying vec4 flow;
  varying vec4 params;
  void main(){
    float h = flow.y, t = params.y;
    vec2 wind = vec2(37., 93.) * flow.z;
    float fire = params.x;
    vec2 uv = flow.xy*vec2(3.15,4.23) + wind - vec2(.75, 2.3 + 7.6*fire)*t;
    float billow = cloud(uv) - .5;
    float bend = field(.71*uv + billow) - .5;
    float x = flow.x + (.47*bend + .83*billow)*(.47+h);
    float n = cloud(uv * vec2(3.81,2.1) + 1.7*billow + vec2(t, -t*3.));
    float detail = 1.37*billow+.98*(n-.5);
    float alpha;
    vec3 color;
    if(fire > .5){
      float tongue = 1.-abs(x)*1.37 - h*1.21 + detail*(.67+.74*h);
      tongue += .24*(field(uv*vec2(4.2,1.36)+bend)-.5);
      float flame = smoothstep(-.05,.58,tongue);
      float core = smoothstep(.16,.97,tongue + .23*n-.32*t);
      color = mix(vec3(.31,.012,.003),vec3(1.78,.112,.008),flame);
      color += vec3(3.15,1.17,.105)*core*core;
      alpha = smoothstep(-.18,.15,tongue)*(.57+.41*flame);
    } else {
      vec2 q = vec2(x,1.82*h-.78);
      float density = 1. - dot(q,q)*1.52 + detail*1.13;
      float light = clamp(.45+1.23*billow+.46*h,0.,1.);
      color = mix(vec3(.026,.019,.025),vec3(.19,.144,.122),light);
      color += vec3(1.62,.20,.018)*params.w*max(0.,1.-h*1.31)*(.51+.84*n);
      alpha = smoothstep(.04,.87,density)*.67;
    }
    alpha *= (1.-smoothstep(.7,1.,abs(flow.x))) * (1.-smoothstep(.74,1.,h));
    alpha *= smoothstep(0.,.112,h+.042*detail)*flow.w*params.z;
    gl_FragColor = vec4(color, min(.94,alpha));
    ${nt}
  }
`
function oe(t, n) {
  return ee(t, 'Flame and ash', 160, 18, n, Oe, qe)
}
var re = 320,
  Be = `
  attribute vec4 fragmentCenter, tumble;
  varying vec3 worldPoint, split;
  varying vec2 furnace;
  varying float visibility;

  mat2 turn(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, s, -s, c);
  }

  void main() {
    vec2 seed = tumble.xy;
    float age = tumble.z;
    vec3 chip = position;
    chip.y *= .56 + seed.x * .92;
    chip.z *= .54 + seed.y * .61;
    chip.x += chip.y * (seed.y - .5) * .54;
    split = vec3(position.xz, step(0., position.y));
    if (tumble.w < 0.) {
      chip = position * vec3(1., 1.99, 1.21);
      split = chip;
    }
    chip.xy *= turn(6.28 * seed.y + age * (3.7 + seed.x * 9.));
    chip.xz *= turn(6.28 * seed.x + age * (seed.y * 16. - 8.));
    worldPoint = fragmentCenter.xyz + chip * fragmentCenter.w;
    furnace = vec2(tumble.w, seed.x);
    vec4 view = viewMatrix * vec4(worldPoint, 1.);
    visibility = smoothstep(.9, 2.6, -view.z);
    gl_Position = projectionMatrix * view;
  }
`,
  Re = `
  varying vec3 worldPoint, split;
  varying vec2 furnace;
  varying float visibility;

  float crust(vec3 p) {
    p += .075 * sin(6.1 * p.yzx + sin(8. * p.zxy)) + .031 * sin(19. * p.zxy);
    vec3 q = abs(fract(p) - .5);
    float diagonal = dot(q, vec3(1.)) - .75;
    vec3 face = diagonal < 0. ? .5 - q : q;
    return min(abs(diagonal) * .57735, min(face.x, min(face.y, face.z)));
  }

  void main() {
    vec3 normal = normalize(cross(dFdx(worldPoint), dFdy(worldPoint)));
    ${Ot('visibility')}
    float light = max(0., dot(normal, vec3(-.41, .82, -.4)));
    float rim = 1. - max(0., dot(normal, normalize(cameraPosition - worldPoint)));
    float hot = abs(furnace.x);
    vec3 basalt = vec3(.012, .012, .019) + vec3(.109, .134, .19) * light;
    basalt *= .64 + .47 * furnace.y;
    basalt += vec3(.08, .096, .13) * rim * rim;
    basalt += vec3(.23, .038, .005) * hot * max(0., -normal.y);
    if (furnace.x < 0.) {
      vec3 p = split * 1.58 + furnace.y * 12.;
      float chips = crust(p * 3.08);
      float edge = crust(p + chips * .108);
      float lava = 1. - smoothstep(.004, .033 + .16 * chips, edge);
      float radiance = exp(-16. * edge);
      basalt *= .33 + 3.1 * chips;
      basalt += vec3(1.19, .035, .002) * hot * (radiance + .4 * rim * rim + .19 * exp(-50. * chips));
      basalt += vec3(3.1, .61, .035) * hot * hot * lava;
    } else {
      float grain = dot(split.xy, vec2(8., 13.)) + 48. * furnace.y;
      float vein = .79 + .081 * sin(grain) + .035 * sin(grain * 3.);
      float cut = 1. - smoothstep(.013, .145, abs(vein - split.z));
      float ember = cut * smoothstep(-.53, .65, cos(grain * .42));
      basalt += vec3(3.1, .33, .018) * hot * hot * ember;
    }
    gl_FragColor = vec4(basalt, 1.);
    ${nt}
  }
`
function Ee() {
  let t = new ct()
  t.setAttribute(
    'position',
    new st(
      [
        0.89, 0.16, 0.09, 0.12, 0.29, -0.72, -0.58, 0.37, -0.38, -0.89, 0.15, 0.26, 0.26, 0.39, 0.56, 0.66,
        -0.26, 0.19, 0.24, -0.33, -0.53, -0.54, -0.19, -0.48, -0.71, -0.28, 0.19, 0.14, -0.14, 0.64,
      ],
      3,
    ),
  )
  let n = [0, 1, 2, 0, 2, 4, 2, 3, 4, 5, 7, 6, 5, 9, 7, 7, 9, 8]
  for (let e = 0; e < 5; e++) {
    let r = (e + 1) % 5
    n.push(e, e + 5, r + 5, e, r + 5, r)
  }
  return (t.setIndex(n), t)
}
function se(t) {
  let n = Ee(),
    e = new at(
      n,
      new it({
        vertexShader: Be,
        fragmentShader: Re,
      }),
    )
  e.name = 'Ors \u2022 Basalt shards'
  let r = ht(t, e, re, ['fragmentCenter', 'tumble']),
    { fragmentCenter: s, tumble: l } = n.attributes
  return {
    ...r,
    shard(a, o, c, i, p, u, g, m = !1) {
      if (i <= 0 || u < 0 || n.instanceCount === re) return
      let f = n.instanceCount++
      ;(s.setXYZW(f, a, o, c, i), l.setXYZW(f, A(p), A(p + 163), u, m ? -g : g))
    },
  }
}
var ae = [1, 0.09, 0.004],
  De = [1, 0.36, 0.045]
function He(t, n, e, r, s, l, a, o, c) {
  let i = a * (2.5 + 2.8 * o)
  t.put(e, r + 0.34 * a, s, A(n), 1.54 * a, i * 1.19, 0.24, -0.13, 0, l, 0.72 * c, 0.38)
  for (let p = 0; p < 6; p++) {
    let u = n + 13 * p,
      g = (Q * (p + A(u))) / 6 + l * 1.67,
      m = Math.sin(g),
      f = Math.cos(g),
      w = a * (0.43 + A(u + 1) * 0.28),
      v = a * (0.32 + A(u + 2) * 0.58),
      d = i * (0.47 + 0.61 * A(u + 3))
    t.put(e + m * w, r - a * 0.44, s + f * w, A(u + 4), a * 0.83, d, f * v, -m * v, 1, l * 0.63, 0.92 * c, 0)
  }
}
function ie({ basalt: t, plumes: n, a: e, b: r }, s, l, a) {
  let { x: o, z: c, id: i, clock: p, start: u, impact: g, lock: m = u } = s,
    f = p - u,
    w = f / (g - u),
    v = i * 107 + 37,
    d = I(0, 0.18, f)
  if (!d) return
  let x = 0.43 + 5.1 * (1 - w * w),
    y = I(9.5, 5.9, Math.hypot(o - l.eye.x, c - l.eye.z)),
    b = y * I(3.7, 1.7, x),
    S = d * (a ? 0.46 : 0.61 + 0.24 * I(m - 0.18, m + 0.17, p)) * (1 - 0.21 * y - 0.26 * b),
    F = a ? 0.63 : (0.76 + w * 0.62) * (1 - 0.47 * y),
    T = I(g - 0.063, g, p)
  if ((t.shard(o, x, c, S * (1 - 0.34 * T), v, a ? 0 : f * 0.24, F, !0), !a)) {
    ;(He(n, v, o, x, c, f, S * (1 - 0.6 * T), w, 1 - 0.31 * y - 0.32 * b),
      e.set(o, x - 0.15 * S, c),
      l.flare(e, S * 1.68, S * 1.5, ae, (0.48 - 0.36 * y) * F))
    for (let M = 0; M < 33; M++) {
      let h = v + M * 41,
        z = (f * (1.38 + A(h)) + A(h + 1)) % 1,
        V = Q * A(h + 2) + z * 1.27,
        k = Math.sin(V),
        P = Math.cos(V),
        _ = S * (0.65 + (1.31 + A(h + 3)) * z * (1 - z) + T * 0.45),
        j = x + S * (z * (1.64 + 2.53 * w) - 0.47),
        O = I(0, 0.17, z) * I(1, 0.44, z)
      if ((e.set(o + k * _, j, c + P * _), M < 8)) {
        let C = S * (0.11 + 0.16 * A(h + 4)) * O
        t.shard(e.x, j, e.z, C, h, f, F)
      } else {
        let C = S * (0.09 + 0.38 * A(h + 4))
        ;(r.set(e.x + P * C * 0.39, j + C, e.z - k * C * 0.39),
          l.line(e, r, S * (0.009 + 0.019 * A(h + 5)), M % 3 ? ae : De, F * O * 4.3))
      }
    }
  }
}
var ce = [1, 0.086, 0.004],
  le = [1, 0.45, 0.066],
  ot = 13
function Mt(t, n, e, r, s, l, a, o, c, i, p) {
  let u = c / ot,
    g = a - u,
    m = g < 0 ? a * (c - ot * a) : Math.max(0, g * (0.31 * c - ot * g)),
    f = Math.min(a, u) + 0.46 * Math.max(0, Math.min(g, 0.31 * u)),
    w = o * f,
    v = i * I(0.91, 0.31, g)
  if (v <= 0) return
  let d = e + s * w,
    x = r + l * w
  if (d * d + x * x > 160) return
  let y = m + v * (0.59 - 0.85 * I(0.23, 0.93, g))
  t.shard(d, y, x, v, n, Math.min(a, u * 1.32), p * I(0.85, 0.04, a))
}
function rt(t, n, e, r, s, l, a, o, c, i, p, u, g) {
  let m = l + i * (u - ot * i)
  if (m < 0.01) return
  let f = g * I(0.72, 0.07, i)
  if (f < 0.02) return
  let w = (p * i) / (1 + i),
    v = 0.007 + A(r) * 0.027,
    d = 0.006 + A(r + 1) ** 2 * 0.016
  ;(n.set(s + o * w, m, a + c * w),
    e.set(n.x - o * p * v, m - (u - 2 * ot * i) * v, n.z - c * p * v),
    t.line(n, e, d, r % 3 ? le : ce, f * 4.7),
    d > 0.013 && t.flare(n, d * 3.6, d * 3.6, ce, f * 0.79))
}
function fe(t, n, e, r, s, l, a, o, c, i) {
  let p = 0.39 + 0.26 * A(n),
    u = a / p
  if (u < 0 || u >= 1) return
  let g = (0.1 + 0.9 * I(0, 0.27, u)) * I(1, 0.37, u),
    m = i * g
  t.put(e, 0.012, r, A(n + 3), o * (0.6 + 0.67 * u), c * g, s * m, l * m, 1, a, I(1, 0.48, u), 0)
}
function kt(t, n, e, r, s, l, a, o, c, i) {
  let p = a / (0.76 + 0.46 * A(n))
  if (p <= 0 || p >= 1) return
  let u = c * (1 - (1 - p) ** 3),
    g = o * (0.45 + 0.89 * p),
    m = o * (0.47 + 0.86 * p),
    f = I(0, 0.12, p) * I(1, 0.18, p)
  t.put(
    e + s * u,
    0.02 + 0.27 * p * p,
    r + l * u,
    A(n + 1),
    g,
    m,
    s * 0.25,
    l * 0.25,
    0,
    a,
    f,
    i * I(0.68, 0, p),
  )
}
function We(t, n) {
  let { field: e, age: r, seed: s, power: l, spin: a, point: o } = t
  if (a || e.type === 'wave' || o.y > 1.35) return
  let c = e.type === 'nova',
    i = e.type === 'lane',
    p = i ? 15 : c ? 44 : 13
  for (let u = 0; u < (i ? e.lanes.length : 1); u++) {
    let g = e.lanes[u]
    for (let m = 0; m < p; m++) {
      let f = 179 * e.id + u * 717 + m * 27,
        w = (m + A(f)) / p,
        v = m % 2 ? 1 : -1,
        d = i ? g.yaw : (w + s) * Q,
        x = Math.sin(d),
        y = Math.cos(d),
        b = c ? e.inner + A(f + 1) * 1.04 + 0.32 : 0.36 + 0.57 * A(f + 1),
        S = i ? g.x + g.length * w * x + v * y * 0.34 : (c ? t.x : o.x) + x * b,
        F = i ? g.z + g.length * w * y - v * x * 0.34 : (c ? t.z : o.z) + y * b
      if (S * S + F * F > 155) continue
      let T = r - A(f + 2) * 0.085
      if (T <= 0) continue
      let M = (0.12 + 0.24 * A(f + 3)) * Math.min(1.18, l),
        h = I(0, 0.11, T) * I(2.6, 0.62 + A(f + 4), T),
        z = M * (0.88 * h - 0.84 + 0.43 * I(0.34, 0.11, T) * h)
      n.shard(S, z, F, M, f, 0.06 * h, l * I(1.27, 0, T))
    }
  }
}
function Ye(t, n, e) {
  let { basalt: r, plumes: s, a: l, b: a } = n,
    { field: o, x: c, z: i, age: p, power: u, spin: g, point: m, seed: f } = t,
    { type: w, key: v, radius: d, yaw: x } = o,
    y = w === 'brand' || w === 'vent',
    b = g || v === 'sweep' || w === 'counter' || (v === 'backstep' && o.strike === 2),
    S =
      v === 'rush' || v === 'pursuit' || v === 'breaker' || v === 'charge' || v === 'rising' || v === 'kick',
    F = g ? 18 : y ? 44 : 28,
    T = d * (y ? 0.76 : 0.88),
    M = b || y ? c : m.x,
    h = b || y ? i : m.z,
    z = Math.atan2(m.x - c, m.z - i),
    V = w === 'brand'
  for (let k = 0; k < F; k++) {
    let P = o.id * 977 + k * 31,
      _ = (k + A(P)) / F,
      j = b ? z - Q * _ : S && k % 3 ? x + 3.1 * (_ - 0.5) : Q * (f + _),
      O = Math.sin(j),
      C = Math.cos(j),
      q = V && k % 4 === 0,
      D = p - (q ? 0 : b ? _ * 0.175 : A(P + 1) * 0.066)
    if (D < 0) continue
    let U = q ? 0.39 : b ? T * (0.82 + 0.21 * A(P + 2)) : y ? T * A(P + 2) : A(P + 2) * 0.43,
      G = M + U * O,
      K = h + U * C,
      J = b ? -C * 0.87 + 0.4 * O : O,
      N = b ? O * 0.87 + 0.4 * C : C,
      yt = (0.65 + A(P + 3) * 3.3) * (b ? 1.04 : u) + (q ? 3.4 : 0),
      wt = (2.6 + A(P + 4) * 5.38) * (y ? 1.26 : b ? 0.54 : u),
      ge = (0.048 + 0.181 * A(P + 5) ** 2) * (b ? 0.61 : u)
    if ((Mt(r, P, G, K, J, N, D, yt, wt, ge, y ? 1 : 0.78), k % 2 === 0)) {
      let vt = (b ? 1.25 : 0.55 + A(P + 7)) * u,
        ye = (y ? 1.48 + A(P + 6) * 2.32 : 0.62 + A(P + 6) * 1.2) * u
      fe(s, P, G, K, J, N, D, y ? 0.81 : 0.52, ye, vt)
    } else {
      let vt = b ? 0.57 : T * (0.73 + 0.31 * A(P + 8))
      kt(s, P, G, K, J, N, D, 0.81 + A(P + 9) * 0.76, vt, u)
    }
    D < 0.72 &&
      (rt(e, l, a, P, G, 0.08, K, J, N, D, 3 + yt * 1.8, wt * 1.17, u),
      rt(e, l, a, P + 8, G, 0.11, K, J, N, D, 6 + yt * 2.7, wt * 0.87, u))
  }
}
function ue(t, n, e, r, s, l, a, o, c, i) {
  if (c < 0 || s * s + l * l > 155) return
  let { basalt: p, plumes: u, a: g, b: m } = n,
    f = 0.43 + A(r + 3) * 1.45,
    w = 3.9 + A(r + 4) * 5.8
  ;(Mt(p, r, s, l, a, o, c, f, w, 0.059 + 0.184 * A(r + 5) ** 2, 1),
    fe(u, r, s, l, a, o, c, 0.71 + A(r + 6) * 0.53, i, 0.31 + A(r + 7) * 0.54),
    r % 2 && kt(u, r, s, l, a, o, c, 1.43, f * 0.65, 1.06),
    rt(e, g, m, r, s, 0.065, l, a, o, c, f * 2.4, w * 1.26, t.power),
    rt(e, g, m, r + 1, s, 0.071, l, -a, -o, c, f * 1.9, w * 0.94, t.power))
}
function Le(t, n, e) {
  for (let r of t.field.lanes) {
    let s = Math.sin(r.yaw),
      l = Math.cos(r.yaw),
      a = Math.ceil(r.length * 1.22),
      o = (t.x - r.x) * s + (t.z - r.z) * l,
      c = Math.round((r.yaw + t.field.id) * 851)
    for (let i = 0; i < a; i++) {
      let p = c + i * 41,
        u = (r.length * (i + 0.25 + 0.5 * A(p))) / a,
        g = 0.62 * (A(p + 1) - 0.5),
        m = r.x + u * s + g * l,
        f = r.z + u * l - g * s,
        w = t.age - Math.abs(u - o) * 0.01,
        v = i % 2 ? 1 : -1
      ue(t, n, e, p, m, f, l * v, -s * v, w, 1.15 + A(p + 2) * 2.68)
    }
  }
}
function Qe(t, n, e) {
  let { inner: r, radius: s, id: l } = t.field
  for (let a = 0; a < 86; a++) {
    let o = l * 977 + a * 41,
      c = a * 2.39996323,
      i = Math.sin(c),
      p = Math.cos(c),
      u = t.field.key === 'refuge' && a % 2 === 0,
      g = u ? s * Math.sqrt(A(o)) : r + 0.6 + (a % 2 ? 0.44 * A(o) : (s - r - 0.6) * A(o)),
      m = (u ? 0 : t.x) + g * i,
      f = (u ? 0 : t.z) + g * p
    if (u && Math.hypot(m - t.x, f - t.z) < r + 0.6) continue
    let w = t.age - 0.023 * (g - r) - A(o + 1) * 0.064
    ue(t, n, e, o, m, f, i, p, w, 2.35 + A(o + 2) * 3.88)
  }
}
function Ue(t, n, e) {
  let { basalt: r, plumes: s, a: l, b: a } = n,
    { front: o, field: c } = t,
    i = c.radius / c.duration,
    p = Math.max(0, o - i * 0.58) / c.radius,
    u = Math.min(1, o / c.radius),
    g = Math.ceil(u * u * 216)
  for (let m = Math.floor(p * p * 216); m < g; m++) {
    let f = c.id * 227 + m * 61,
      w = c.radius * Math.sqrt((m + 0.5) / 216),
      v = ((o - w) * c.duration) / c.radius
    if (v <= 0 || v > 0.58) continue
    let d = m * 2.39996323,
      x = Math.sin(d),
      y = Math.cos(d),
      b = t.x + x * w,
      S = t.z + y * w
    b * b + S * S > 156 ||
      (Mt(r, f, b, S, x, y, v, 0.91, 2.3 + A(f) * 1.55, 0.08 + 0.103 * A(f + 1), 0.4),
      m % 3 === 0 && kt(s, f, b, S, x, y, v * 1.97, 1.3, 0.65, 0.15),
      rt(e, l, a, f, b, 0.08, S, x, y, v, 4.2, 3.6 + A(f + 2) * 3.1, 0.88))
  }
}
function pe(t, n) {
  let e = se(t),
    r = oe(t, n),
    s = H(),
    l = H(),
    a = {
      basalt: e,
      plumes: r,
      a: s,
      b: l,
    }
  return {
    basalt: e,
    plumes: r,
    meshes: [e.mesh, r.mesh],
    begin() {
      ;(r.begin(), e.begin())
    },
    meteor(o, c, i) {
      ie(a, o, c, i)
    },
    swing(o, c) {
      let i = o.get(0)
      for (let p = 1; p < o.size; p++) {
        let u = o.get(p - 1),
          g = o.get(p),
          m = i.time - g.time
        if (m > 0.19) break
        let f = u.time - g.time
        if (f < 0.001) continue
        let w = u.tip.distanceTo(g.tip) / f,
          v = I(4, 17, w) * o.sweep * I(0.19, 0.015, m)
        if (v < 0.02) continue
        let d = Math.round(g.time * 1e3)
        ;(s.lerpVectors(g.base, g.tip, 0.94), l.subVectors(g.tip, u.tip).normalize())
        let x = 0.53 + 0.57 * A(d)
        r.put(s.x, s.y - 0.23 + m * 1.7, s.z, A(d + 1), 0.41, x, l.x * 0.43, l.z * 0.43, 1, m, 0.7 * v, 0)
        for (let y = 0; y < 3; y++) {
          let b = d + y * 137
          ;(s.lerpVectors(g.base, g.tip, 0.78 + 0.29 * A(b + 2)),
            (s.y += 0.47 * (A(b + 3) - 0.5) + m * (1.2 + A(b + 4))),
            l.lerpVectors(u.tip, g.tip, 1.3).sub(g.tip).clampLength(0, 0.18).add(s),
            c.line(s, l, 0.009 + 0.012 * A(b + 5), le, v * 4.8))
        }
      }
    },
    draw(o, c) {
      o.age < 2.71 && We(o, e)
      let { type: i } = o.field
      if (i === 'wave') return Ue(o, a, c)
      o.age > 1.89 || (i === 'lane' ? Le(o, a, c) : i === 'nova' ? Qe(o, a, c) : Ye(o, a, c))
    },
    end() {
      ;(r.end(), e.end())
    },
    dispose() {
      ;(r.dispose(), e.dispose())
    },
  }
}
var Ge = [1, 0.13, 0.009],
  Xe = [1, 0.42, 0.063],
  Ze = [1, 0.77, 0.42],
  $e = {
    plunge: 1.17,
    eruption: 1.36,
    counter: 1,
    rush: 1,
    crossing: 1.07,
    caldera: 1.25,
    refuge: 1.25,
    kick: 0.57,
    rising: 0.91,
  },
  Ke = 4.1
function Je({ key: t, strike: n, type: e, swing: r }) {
  return t === 'whirlwind'
    ? r
      ? 0.55
      : 1.24
    : t === 'sweep'
      ? n
        ? 1
        : 0.79
      : t === 'spin'
        ? n < 2
          ? 0.55
          : 1.24
        : t === 'backstep'
          ? n === 3
            ? 1.12
            : 0.63
          : t === 'pursuit'
            ? n
              ? 1.23
              : 0.89
            : t === 'breaker' || t === 'charge'
              ? n
                ? 1.26
                : 0.76
              : e === 'wave'
                ? 1.09
                : ($e[t] ?? 0.84)
}
function Ne(t, n) {
  let { x: e, z: r, field: s, age: l, power: a, seed: o, spin: c } = n,
    { radius: i, inner: p, type: u, lanes: g, yaw: m } = s
  if (u === 'lane')
    for (let f of g) {
      let w = Math.sin(f.yaw),
        v = Math.cos(f.yaw),
        d = f.length * 0.5
      t.put(f.x + d * w, 0, f.z + d * v, o, i, d, w, v, 1, l, a, 0)
    }
  else if (u === 'wave')
    !n.cancelled &&
      n.front > 0 &&
      n.front <= i + 1.95 &&
      t.put(e, 0, r, o, n.front, n.front, 0, 1, 3, l, a, n.front)
  else if (u === 'nova' || c) {
    let f = s.key === 'refuge' ? i + Math.hypot(e, r) : i
    t.put(e, 0, r, o, f, f, 0, 1, 2, l, a, c ? i * 0.72 : p)
  } else t.put(e, 0, r, o, i, i, Math.sin(m), Math.cos(m), 0, l, a, 0)
  if (n.ground) {
    let { point: f } = n,
      w = 1.46 * a
    t.put(f.x, 0, f.z, o, w, w, 0, 1, 0, l, a, 0)
  }
}
function tn(t, n, e) {
  let { field: r } = t,
    s = r.radius / r.duration
  for (let a of n)
    if (a.volcanic && a.id === r.id) {
      ;((t.front = s * (a.clock - a.impact)), (t.lastWave = e))
      return
    }
  let l = e - t.lastWave
  ;(t.front + s * (l + 1 / 60) < r.radius && (t.cancelled = !0), (t.front += s * l), (t.lastWave = e))
}
function de(
  t,
  n = {
    value: null,
  },
  e,
  r,
) {
  let s = ne(t, n),
    l = pe(t, n),
    a = Array.from(
      {
        length: 12,
      },
      () => ({
        point: H(),
        field: null,
      }),
    ),
    o = 0
  function c(f, w, v, d) {
    let { x, z: y, cinder: b, actor: S } = f
    if (!b) return !1
    let F = a[o]
    o = (o + 1) % a.length
    let T = Je(b) * (d ? 0.48 : 1),
      M = b.swing || (b.key === 'spin' && b.strike < 2),
      h = b.key === 'plunge' && b.type === 'lane',
      z = F.point.set(x, 0.12, y),
      V = b.key === 'kick' ? S?.leftFoot : S?.tip
    ;(!h && V && z.copy(V), !M && z.y <= 1.35 && (z.y = 0.12))
    let k = !h && !M && b.type !== 'nova' && z.y < 1.24 && Math.hypot(z.x - x, z.z - y) > 0.8
    return (
      Object.assign(F, {
        x,
        z: y,
        field: b,
        spin: M,
        ground: k,
        power: T,
        seed: A(107 * b.id + 37),
        start: w,
        front: 0,
        lastWave: w,
        cancelled: !1,
      }),
      v.position.copy(z),
      (v.position.y = Math.max(0.89, z.y)),
      v.color.setRGB(1, 0.16, 0.019),
      (v.intensity = Math.min(57, T * T * 36)),
      !0
    )
  }
  function i(f, w, v, d, x) {
    ;(s.begin(), l.begin())
    for (let y of v)
      y.volcanic &&
        y.type === 'brand' &&
        !y.fired &&
        y.clock >= y.start &&
        y.clock < y.impact &&
        l.meteor(y, f, d)
    ;(!d && x?.sweep > 0.02 && l.swing(x, f), e && (e.w = 0))
    for (let y of a) {
      if (!y.field) continue
      let { field: b, point: S, power: F } = y
      if (((y.age = w - y.start), y.age >= Ke)) {
        y.field = null
        continue
      }
      let T = b.type === 'wave'
      if ((T && tn(y, v, w), e && !d && !y.cancelled)) {
        let M = T ? y.front : y.age * 23,
          h = F * I(32, 1, M) * (T ? 0.61 : 0.87)
        h > e.w && e.set(y.x, y.z, M, h)
      }
      if ((Ne(s, y), !d && !y.cancelled && l.draw(y, f), y.age < 0.32)) {
        let M = F * Math.exp(-y.age * 17)
        ;(f.flare(S, 1.83, 0.84, Ge, M * 1.46),
          f.flare(S, 0.73, 0.56, Xe, M * 3.6),
          f.flare(S, 1.4, 1.4, Ze, M * 1.3, L.star))
      }
    }
    ;(r?.(f, w, d, x, l), s.end(), l.end())
  }
  function p() {
    for (let f of a) f.field = null
    ;((o = 0), e && (e.w = 0), s.begin(), s.end(), l.begin(), l.end())
  }
  function u(f) {
    return f.volcanic && f.fired && f.type !== 'wave'
  }
  function g() {
    ;(s.dispose(), l.dispose())
  }
  function m(f) {
    jt([s.mesh, ...l.meshes], f)
  }
  return {
    trigger: c,
    draw: i,
    clear: p,
    replaces: u,
    dispose: g,
    prepare: m,
    trailBrush: L.molten,
  }
}
var en = ['leftShoulder', 'rightShoulder', 'head'],
  nn = [1, 0.88, 0.74]
function on(t, n, { actor: e, impact: r, kind: s, y: l }) {
  let { point: a, normal: o, axis: c, across: i } = t,
    { hips: p, chest: u } = n,
    g = e.displayYaw ?? e.yaw,
    m = Math.sin(g),
    f = Math.cos(g),
    { travel: w, overhead: v, side: d } = r,
    x = w ? w.y < -0.65 : v,
    y = e.tip,
    b = s !== 'bolt' && y && u.distanceToSquared(y) < 1.8,
    S = b ? 0.5 * (y.y + l) : l,
    F = u.distanceTo(p),
    T = clamp(0.7 + (0.3 * (S - p.y)) / Math.max(0.2, F) + (x ? 0.25 : 0), 0.6, 1)
  ;(a.lerpVectors(p, u, T),
    o.set(e.x - a.x, 0, e.z - a.z),
    o.lengthSq() < 0.01 && o.set(-m, 0, -f),
    o.normalize(),
    x && o.setY(0.45).normalize(),
    b && a.addScaledVector(c.subVectors(y, a).projectOnPlane(o), 0.1))
  let M = F * (0.41 + 0.26 * T),
    h
  for (let z of en) {
    let V = n[z]
    if (!V) continue
    c.subVectors(V, a)
    let k = c.dot(o),
      P = (0.53 * F) ** 2 - (c.lengthSq() - k * k)
    if (P <= 0) continue
    let _ = k + Math.sqrt(P)
    _ > M && ((M = _), (h = V))
  }
  ;(a.addScaledVector(o, M + 0.025),
    h && o.lerp(i.subVectors(a, h).normalize(), 0.65).normalize(),
    w && (c.set(f * w.x + m * w.z, w.y, f * w.z - m * w.x), c.addScaledVector(o, -c.dot(o))),
    (!w || c.lengthSq() < 0.01) && (c.set(o.z * d, x ? -1 : 0.25, -o.x * d), c.addScaledVector(o, -c.dot(o))),
    c.normalize(),
    i.crossVectors(o, c))
}
function me(t) {
  let n = Array.from(
      {
        length: 8,
      },
      () => ({
        point: H(),
        normal: H(),
        axis: H(),
        across: H(),
        start: -1 / 0,
      }),
    ),
    e = H(),
    r = H(),
    s = H(),
    l = 0
  function a(i, p, u, g) {
    let { actor: m, impact: f } = i
    if (!f || !((i.damage ?? i.impactPower) > 0) || !m || (m !== t.hero && !isPrimaryEcho(m))) return !1
    let { boss: w } = t
    if (!w?.chest || !w.hips) return !1
    let v = n[l++ % n.length]
    ;(on(v, w, i), (v.start = p), (v.seed = l * 137), (v.weight = f.weight), (v.authored = !!f.travel))
    let d = 2 + 10 * v.weight ** 2
    return (
      !g &&
        !v.authored &&
        d > u.intensity &&
        (u.position.copy(v.point).addScaledVector(v.normal, 0.24),
        u.color.setRGB(1, 0.44, 0.12),
        (u.intensity = d)),
      v.point
    )
  }
  function o(i, p, u) {
    for (let g of n) {
      let m = p - g.start
      if (m < 0 || m >= 0.4) continue
      let { axis: f, across: w, normal: v, point: d, weight: x, authored: y } = g
      if (!y && m < 0.104) {
        let M = 0.13 + x * 0.26,
          h = I(0.104, 0, m) * (u ? 0.44 : 1.2 + x)
        i.flare(d, M, M, It, h, u ? L.flare : L.star)
      }
      if (u) continue
      let b = Math.round((7 + x * 17) * (y ? 0.5 : 1)),
        S = m + 0.012,
        F = 1 + 6 * S,
        T = S / F
      for (let M = 0; M < b; M++) {
        let h = g.seed + M * 5,
          z = m / (0.15 + 0.25 * A(h))
        if (z >= 1) continue
        let V = M % 3 === 0,
          k = (8 + x * 9) * (0.72 + 0.7 * A(h + 1)) * (V ? 1.37 : 1),
          P = M % 4 ? 1 : -0.56
        if (
          (s
            .copy(f)
            .multiplyScalar(P)
            .addScaledVector(w, 1.7 * (A(h + 2) - 0.5))
            .addScaledVector(v, 0.36 + A(h + 3))
            .setLength(k),
          e.copy(d).addScaledVector(s, T),
          (e.y -= 7 * S * S),
          e.y < 0.03)
        )
          continue
        let _ = Math.min(S, 0.019 + 0.027 * A(h + 4))
        ;(r.copy(e).addScaledVector(s, -_ / (F * F)), (r.y += 14 * S * _))
        let j = (2.1 + x) * (1 - z) ** 2,
          O = (0.013 + 0.009 * x) * (V ? 1.32 : 1),
          C = z < 0.36 ? nn : z < 0.63 ? et : lt
        ;(i.line(e, r, O, C, j, L.beam), V && i.flare(e, O * 1.6, O * 1.6, C, j))
      }
    }
  }
  function c() {
    l = 0
    for (let i of n) i.start = -1 / 0
  }
  return {
    trigger: a,
    draw: o,
    clear: c,
  }
}
var gt = 7,
  X = 7
function rn(t, n, e, r, s, l) {
  let { paths: a } = t
  for (let o = 0; o < gt; o++) {
    let c = l + o * 71,
      i = r + (Q * (o + 0.52 * A(c))) / gt,
      p = Math.sin(i),
      u = Math.cos(i),
      g = s * (0.69 + 0.4 * A(c + 1))
    for (let m = 0; m <= X; m++) {
      let f = m / X,
        w = g * (0.095 + 0.905 * f),
        v = (0.5 - A(c + 2 + m)) * Math.min(0.42, 0.38 * w)
      a[o * (X + 1) + m].set(n + p * w + u * v, 0.025, e + u * w - p * v)
    }
  }
}
function sn(t, n, e, { basalt: r }, s) {
  let l = n * 6.5,
    a = I(0.64, 0.09, n)
  for (let o = 0; o < gt; o++) {
    let c = o * (X + 1)
    for (let w = 0; a && w < X; w++) {
      let v = l * X - w
      if (v <= 0) break
      let d = t.paths[c + w],
        x = t.paths[c + w + 1]
      if (x.x * x.x + x.z * x.z > 158) break
      let y = 0.046 * (1 - w / X)
      ;(s.lerpVectors(d, x, Math.min(v, 1)), e.line(d, s, y, v < 1.6 ? et : lt, a * 2.2, L.beam))
    }
    let i = t.seed + 23 * o,
      p = 3 + (i % 4),
      u = n - p / (6.5 * X)
    if (u <= 0) continue
    let g = t.paths[c + p]
    if (g.x * g.x + g.z * g.z > 154) continue
    let m = 0.13 + 0.16 * A(i),
      f = I(0, 0.065, u) * I(1.32, 0.36, u)
    f && r.shard(g.x, m * (f - 0.83), g.z, m, i, 0.066 * f, 0.87 * a)
  }
}
function he() {
  let t = () =>
      Array.from(
        {
          length: gt * (X + 1),
        },
        H,
      ),
    n = Array.from(
      {
        length: 4,
      },
      () => ({
        start: -1 / 0,
        paths: t(),
      }),
    ),
    e = Array.from(
      {
        length: 40,
      },
      () => ({
        start: -1 / 0,
      }),
    ),
    r = H(),
    s = 0,
    l = 0,
    a = 0,
    o = -1 / 0
  function c(f, w, v) {
    let d = n[s++ % n.length]
    ;((d.seed = w.id * 413), (d.start = v), rn(d, f.x, f.z, w.yaw, Math.min(4.2, w.radius * 1.19), d.seed))
  }
  function i(f, w, v, d, x, y) {
    let b = e[l++ % e.length]
    ;((b.x = f), (b.z = w), (b.dx = v), (b.dz = d), (b.start = y), (b.size = x), (b.seed = A(l * 73)))
  }
  function p(f, w, v) {
    if (!f || f.sweep < 0.06 || f.size < 2) return
    let d = f.get(0)
    for (let x = 1; x < f.size; x++) {
      let y = f.get(x - 1),
        b = f.get(x),
        S = d.time - b.time,
        F = y.time - b.time
      if (S > 0.085) break
      if (F < 0.001) continue
      let T = y.tip.x - b.tip.x,
        M = y.tip.z - b.tip.z,
        h = Math.hypot(T, M),
        z = h / Math.max(F, 1 / 60)
      if (z > 85 || z < 4) continue
      let V = f.sweep * I(4, 16, z),
        k = V * I(0.085, 0, S)
      v.line(y.tip, b.tip, 0.044, et, k * 2, L.beam)
      let P = I(2.15, 0.37, y.tip.y)
      if (S <= 0.04 && P * V > 0.07 && y.time - o > 0.022) {
        let _ = (0.54 + 0.84 * V) / h
        ;(i(y.tip.x, y.tip.z, T * _, M * _, 0.46 + 0.87 * V * P, w), (o = y.time))
      }
    }
  }
  function u(f, w, v) {
    if (f)
      for (let d = 0; d < 7; d++) {
        let x = (Q * d) / 7
        i(f.x, f.z, Math.sin(x) * w, Math.cos(x) * w, w, v)
      }
  }
  function g(f, w, v, d, x) {
    for (let S of n) {
      let F = v - S.start
      F >= 0 && F < 1.48 && sn(S, F, w, x, r)
    }
    let { boss: y, foe: b } = f
    if (f.result === '胜利') {
      let S = dt(b)
      ;(S >= Xt && a === 0 && (u(y.rightKnee, 0.69, v), (a = 1)),
        S >= Zt && a === 1 && (u(y.leftKnee, 0.56, v), u(y.chest, 1.21, v), (a = 2)))
    } else p(d, v, w)
    for (let S of e) {
      let F = v - S.start
      if (F < 0 || F >= 0.74) continue
      let T = F / (0.43 + 0.31 * S.seed)
      if (T >= 1) continue
      let M = 1 - (1 - T) ** 3,
        h = S.x + S.dx * M,
        z = S.z + S.dz * M
      if (h * h + z * z > 157) continue
      let V = I(0, 0.095, T) * I(1, 0.19, T)
      x.plumes.put(
        h,
        0.014,
        z,
        S.seed,
        S.size * (0.31 + T),
        S.size * (0.32 + 0.69 * T),
        S.dx * 0.32,
        S.dz * 0.32,
        0,
        F,
        V * 0.78,
        0.15 * (1 - T),
      )
    }
  }
  function m() {
    ;((s = l = a = 0), (o = -1 / 0))
    for (let f of n) f.start = -1 / 0
    for (let f of e) f.start = -1 / 0
  }
  return {
    slam: c,
    draw: g,
    clear: m,
  }
}
function bo(t, n, e, r) {
  let s = me(t),
    l = he(),
    a = de(n, e, r, (i, p, u, g, m) => {
      ;(s.draw(i, p, u), u || l.draw(t, i, p, g, m))
    })
  function o(i, p, u, g) {
    let m = i.cinder
    if (!m) return !1
    let f = Gt(m)
    if (f === 'body' || f === 'boot') return !0
    if (m.type === 'strike') {
      if (t.events.some((v) => v.actor === t.hero && v.kind === 'parry')) return !0
      let w = i.actor?.tip
      ;(w &&
        w.y < 1.35 &&
        w.x ** 2 + w.z ** 2 < 160 &&
        (i = {
          ...i,
          x: w.x,
          z: w.z,
        }),
        g || l.slam(i, m, p))
    }
    return a.trigger(i, p, u, g)
  }
  function c() {
    ;(l.clear(), s.clear(), a.clear())
  }
  return {
    ...a,
    contact: s.trigger,
    trigger: o,
    clear: c,
  }
}
export { de as a, Gt as b, dt as c, Xt as d, Zt as e, Bn as f, bo as g }
