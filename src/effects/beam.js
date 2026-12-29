import { a as K, b as z, c as q, d as k, e as C, f as P, g as E, h as T, i as g } from './particles.js'
import { I as U, l as N, q as R } from '../skills/techniques.js'
import { a as d } from './brush-strokes.js'
import {
  tempest,
  drawcut,
  sweep,
  starfall,
  chargeRating,
  crossfire,
  h as J,
  lastLight,
  undertow,
  k as j,
} from '../config/rules.js'
var nt = [0.28, 0.12, 0.98],
  Q = [0.28, 0.95, 1],
  st = new Set(['hit', 'heavy', 'cut', 'bolt', 'finish']),
  it = new Set(['attack', 'arc', 'sky']),
  et = {
    height: 0.93,
    reach: 1.74,
    span: -1.58,
    lift: 0.24,
  },
  ot = {
    height: 1.26,
    reach: 1.43,
    span: -0.55,
    lift: 1.18,
  },
  rt = [
    {
      height: 1.26,
      reach: 1.77,
      span: -1.6,
      lift: 0.08,
    },
    {
      height: 1.36,
      reach: 1.73,
      span: 1.53,
      lift: 0.68,
    },
    null,
    {
      height: 0.78,
      reach: 1.87,
      span: -1.72,
      lift: -0.49,
    },
  ],
  X = [
    {
      height: 0.96,
      reach: 1.35,
      span: -0.54,
      lift: 0.94,
    },
    null,
    {
      height: 1.7,
      reach: 1.68,
      span: -1.58,
      lift: 0.47,
    },
    {
      height: 1.66,
      reach: 1.77,
      span: 1.53,
      lift: -0.93,
    },
  ]
function W(r, t, n, o, c, s) {
  if (!o || !(n > -0.1 && n < 0.18)) return
  let e = g(-0.1, 0.1, n),
    f = g(-0.02, 0.18, n),
    i = g(-0.1, -0.035, n) * g(0.18, 0.035, n),
    a = Math.sin(t.yaw),
    p = Math.cos(t.yaw),
    u = t.y + o.height,
    h = 14
  for (let m = 0; m <= h; m++) {
    let l = 2 * (f + ((e - f) * m) / h) - 1,
      w = l * o.span,
      y = o.reach * (1 - 0.72 * l * l),
      M = l * o.lift
    if ((s.set(t.x + a * y + p * w, u + M, t.z + p * y - a * w), m)) {
      let L = Math.sin((Math.PI * (m - 0.5)) / h)
      ;(r.line(c, s, 0.144 * L, nt, 0.78 * i * L, d.beam), r.line(c, s, 0.036 * L, Q, 1.76 * i * L, d.beam))
    }
    c.copy(s)
  }
}
function O(r, t, n, o, c) {
  if (!(n > 0 && n < 1)) return
  let s = g(0, 1, n),
    e = g(0.33, 1, n),
    f = g(0, 0.23, n) * g(1, 0.82, n)
  for (let i = 0; i <= 7; i++) {
    let a = e + ((s - e) * i) / 7
    ;(c.lerpVectors(t.tip, t.leftTip, a),
      (c.y += 1.75 * a * (1 - a)),
      i && r.line(o, c, 0.006 * i, a < 0.46 ? z : Q, 0.25 * f * i, d.beam),
      o.copy(c))
  }
  r.flare(c, 0.26, 0.16, Q, f, d.star)
}
function ct(r, t, n, o, c, s, e, f) {
  let i = t.kind === 'finish',
    a = t.kind === 'bolt',
    p = i || t.finisher || t.kind === 'heavy',
    u = g(p ? 0.19 : 0.12, 0, o),
    h = a ? Q : z
  if (!u) return
  if (s) {
    r.flare(n, 0.21, 0.12, h, 0.68 * u, d.star)
    return
  }
  let m = Math.cos(c),
    l = -Math.sin(c),
    w = (i ? 2.1 : p ? 1.1 : 0.65) * (1.15 - 0.45 * u)
  for (let y = 0; y < (p ? 2 : 1); y++) {
    let M = y ? w * 0.68 : w,
      v = ((y === 0 ? a : !a) ? -0.51 : 0.76) * M
    for (let S = -1; S <= 1; S += 2)
      (e.set(n.x + m * M * S, n.y + v * S, n.z + l * M * S),
        f.lerpVectors(n, e, 0.55),
        r.line(n, f, 0.032, y ? k : h, 2.25 * u, d.beam),
        r.line(f, e, 0.017, y ? k : h, 1.1 * u, d.beam))
  }
}
function at(r, t, n, o, c) {
  let { t: s, sequence: e, next: f } = n,
    i = e[f],
    a = e[f - 1]
  ;(i?.cut && W(r, t, s - i.at, X[i.index], o, c),
    a?.cut && (W(r, t, s - a.at, X[a.index], o, c), i && !i.cut && O(r, t, (s - a.at) / (i.at - a.at), o, c)))
}
function ft(r, t, n, o, c, s) {
  let e = o - n.start
  if (n.id === 'attack') n.beat === 2 ? O(r, t, e / n.hit, c, s) : W(r, t, e - n.hit, rt[n.beat], c, s)
  else if (n.id === 'arc') {
    let f = o - n.phaseStart
    ;(n.phase === 'cut' && W(r, t, f - 0.25, et, c, s),
      n.phase === 'shot' && n.next === 1 && O(r, t, f / 0.23, c, s))
  } else
    n.id === 'sky' &&
      !n.retreat &&
      (W(r, t, e - 0.25, ot, c, s), n.shotStart != null && O(r, t, (e - n.shotStart) / 0.21, c, s))
}
function Y(r) {
  let t = T(),
    n = T(),
    o = T(),
    c,
    s,
    e,
    f
  return (i, a, p, u) => {
    let h = r.trinity,
      m = h ?? r.attack
    ;(c !== m || p < e) && ((s = null), (c = m))
    let l = (a.visualWeapon ?? a.weapon) === 'gun-sword'
    if (h ? !h.hybrid : !l || !it.has(m?.id)) return
    !u && l && a.tip && a.leftTip && (h ? at(i, a, h, t, n) : ft(i, a, m, p, t, n))
    let w = r.events
    for (let y = (w?.length ?? 0) - 1; y >= 0; y--) {
      let M = w[y]
      if (M === s) break
      if (!(M.actor !== a || !st.has(M.kind) || (!l && M.kind !== 'finish'))) {
        ;((s = M), (e = p), (f = a.yaw), o.set(M.x, M.kind === 'finish' ? M.y + 1.3 : M.y, M.z))
        break
      }
    }
    s && ct(i, s, o, p - e, f, u, t, n)
  }
}
function lt(r, t, n, o, c, s) {
  if (o.release != null) {
    if (o.grade !== '完美' || !o.connected || !n) return
    let m = c - o.release,
      l = g(0.3, 0, m)
    if (!l) return
    if ((r.flare(n, s ? 0.48 : 1.12, 0.35, z, l * 2, d.star), !s)) {
      let w = 0.16 + m * 2.35
      r.flare(n, w, w, z, l, d.wave)
    }
    return
  }
  let e = o.hold?.releasedAt ?? c,
    f = R(e)
  if (f === '迅捷') return
  let i = g(lastLight.tap, lastLight.perfectStart, e),
    a = g(lastLight.tap, lastLight.tap + 0.09, c),
    p = f === '完美',
    u = p ? z : k
  if ((r.flare(t, p ? 0.5 : 0.24, 0.24, u, (0.6 + i) * a, d.star), s)) return
  let h = 0.45 - 0.24 * i
  r.flare(t, h, h, u, p ? 2 : 0.7 * a, d.seal, p ? 0 : c * 2.5)
}
function pt(r, t, n, o, c, s) {
  let e = n - t.start,
    f = g(undertow.range, undertow.range - 1.6, t.travel) * (t.hit == null ? 1 : g(0.12, 0, n - t.hit))
  if (f <= 0) return
  let i = 1.12 + 0.36 * g(0, 0.1, e),
    a = o ? 8 : 20
  for (let p = 0; p <= a; p++) {
    let u = (p * 2) / a - 1,
      h = t.travel - 0.86 * u * u,
      m = i * u
    if ((s.set(t.x + h * t.dx + m * t.dz, t.y + u * t.tilt, t.z + h * t.dz - m * t.dx), p)) {
      let l = 1 - (u - 1 / a) ** 2
      ;(o || r.line(c, s, 0.21 * l, C, f * l, d.beam),
        r.line(c, s, (o ? 0.05 : 0.09) * l, P, f * l * (o ? 1 : 2.3), d.beam),
        o || r.line(c, s, 0.026 * l, k, f * 2.1, d.beam))
    }
    ;(!o && p === a / 2 && r.flare(s, 0.25, 0.1, k, f, d.star), c.copy(s))
  }
}
function ht(r, t, n, o, c, s, e) {
  if ((n.slash && pt(r, n.slash, o, c, s, e), n.release != null)) {
    let u = o - n.release,
      h = g(0.24, 0.46, u) * g(0.58, 0.47, u)
    h && r.flare(t.tip, 0.36, 0.22, z, 1.6 * h, d.star)
    return
  }
  let f = (o % undertow.rotation) / undertow.rotation,
    i = Math.sin(f * Math.PI)
  if ((r.flare(t.tip, 0.2, 0.14, P, i, d.star), c)) return
  let a = Math.atan2(t.tip.x - t.x, t.tip.z - t.z),
    p = 1.22 + 0.38 * i
  for (let u = 0; u <= 12; u++) {
    let h = u / 12,
      m = a + (h - 0.5) * 2.4
    if ((e.set(t.x + p * Math.sin(m), t.y + 0.06, t.z + p * Math.cos(m)), u)) {
      let l = Math.sin((h - 0.041666666666666664) * Math.PI) * i
      r.line(s, e, 0.042 * l, P, 1.6 * l, d.beam)
    }
    s.copy(e)
  }
}
function Z(r, t, n, o) {
  if (!n || (r.flare(t.leftTip, 0.22, 0.22, P, 0.65 + n, d.star), o)) return
  let c = 0.09 + 0.17 * n
  r.flare(t.leftTip, c, c, P, 0.7, d.wave)
}
function ut(r, t, n, o) {
  let c = t.motionState?.parryWindow ?? j.easy
  if (o >= c || t.motionState?.locked) return
  let s = o <= j.hard ? z : k,
    e = g(c, Math.min(j.hard, c * 0.74), o)
  r.flare(n.retreat ? t.leftTip : t.tip, 0.18, 0.26, s, e, d.star)
}
function dt(r, t, n, o) {
  if (!(o < n.hit)) return
  let c = g(0, n.hit, o),
    s = n.perfect ? z : k
  r.flare(n.retreat ? t.leftTip : t.tip, 0.38, 0.25, s, c * 1.8, d.star)
}
function _(r) {
  let t = T(),
    n = T(),
    o = Y(r),
    c = {
      [lastLight.id]: (s, e, f, i, a, p) => lt(s, e.leftTip, r.boss?.chest, f, i, p),
      [undertow.id]: (s, e, f, i, a, p) => ht(s, e, f, i, p, t, n),
      [crossfire.id]: (s, e, f, i, a, p) => Z(s, e, N(f, a), p),
      [J.id]: (s, e, f, i, a, p) => Z(s, e, U(f, a), p),
      guard: ut,
      counter: dt,
    }
  return (s, e, f, i) => {
    let a = r.attack
    ;(a && e.leftTip && e.tip && c[a.id]?.(s, e, a, f - a.start, f, i), o(s, e, f, i))
  }
}
function mt(r, t, n, o, c, s, e, f, i) {
  let a = o.release != null,
    u = (o.grade ?? chargeRating(c)) === '完美' ? z : C
  if ((i.lerpVectors(t.rightTip, t.leftTip, 0.5), a)) {
    let l = 1 - g(0, 0.32, c - o.release)
    if (l <= 0) return
    i.copy(n)
    let w = (0.44 + o.power) * (s ? 0.55 : 1)
    ;(r.flare(i, w * 1.5, w, u, 3 * l, d.star), r.flare(i, w * 0.6, w * 1.28, z, l * 1.6))
    return
  }
  let h = g(0.06, 0.8, c),
    m = 0.11 + h * 0.25
  for (let l of [t.rightTip, t.leftTip])
    (r.flare(l, m * 1.4, m, u, 1.2 + h), r.flare(l, m, m, z, 1.9, d.star))
  if (!(s || c < 0.32))
    for (let l = 0; l < 16; l++) {
      let w = (l * 0.414 + c * 1.6) % 1,
        y = l * 2.4 + c * 2.9,
        M = (1 - w) * 0.63 + 0.08
      ;(e.copy(i).addScaledVector(r.right, Math.sin(y) * M),
        (e.y += Math.cos(y) * M),
        f.lerpVectors(e, i, 0.28),
        r.line(e, f, 0.023, u, Math.sin(w * Math.PI) * h * 2.5, d.beam))
    }
}
function gt(r, t, n, o, c, s, e) {
  let f = n.spin == null ? o : o - n.spin,
    i = g(0, 0.2, o) * (1 - g(0.43, 0.77, f))
  if (i === 0) return
  let a = c ? 1 : 2
  for (let p = 0; p < a; p++)
    for (let u = 0; u <= 22; u++) {
      let h = u / 22,
        m = p * Math.PI + h * E * 0.81 + o * 11,
        l = 0.45 + h * 0.7 + 0.09 * Math.sin(h * Math.PI)
      if ((e.set(t.x + l * Math.sin(m), t.y + 0.2 + 1.18 * h, t.z + l * Math.cos(m)), u)) {
        let w = i * Math.sin(h * Math.PI)
        r.line(s, e, 0.08 * h + 0.015, p ? k : P, 1.95 * w, d.beam)
      }
      s.copy(e)
    }
}
function $(r) {
  let t = T(),
    n = T(),
    o = T(),
    c = {
      [starfall.id]: (s, e, f, i, a) => mt(s, e, r.boss?.chest, f, i, a, t, n, o),
      [tempest.id]: (s, e, f, i, a) => gt(s, e, f, i, a, t, n),
    }
  return (s, e, f, i) => {
    let a = r.attack
    a && e.rightTip && e.leftTip && c[a.id]?.(s, e, a, f - a.start, i)
  }
}
function wt(r, t, n, o, c, s, e) {
  let f = g(-0.11, 0, o) * g(0.2, 0.02, o)
  if (!f || (r.flare(t.tip, 0.36, 0.3, z, f * 1.8, d.star), c)) return
  let i = n.second != null,
    a = t.yaw + (i ? -1 : 1) * 0.55,
    p = Math.sin(a),
    u = Math.cos(a)
  for (let h = 0; h <= 14; h++) {
    let m = h / 14,
      l = (m - 0.5) * 3.65,
      w = 1.94 - l * l * 0.19 + o * 1.6
    if ((e.set(t.x + w * p + l * u, t.y + 1.18 + l * (i ? -0.51 : 0.34), t.z + w * u - l * p), h)) {
      let y = Math.sin((m - 0.03571428571428571) * Math.PI) * f
      ;(r.line(s, e, 0.23 * y, i ? q : K, 1.5 * y, d.beam), r.line(s, e, 0.05 * y, z, 3.3 * y, d.beam))
    }
    s.copy(e)
  }
}
function yt(r, t, n, o, c, s, e) {
  let f = n.hold.releasedAt ?? o,
    i = n.release == null,
    a = n.power ?? g(0, sweep.perfectStart, f),
    p = i ? f >= sweep.perfectStart && f <= sweep.perfectEnd : n.grade === '完美',
    u = i ? g(0, 0.24, o) : g(0.34, 0, o - n.impact)
  if (!u) return
  let h = p ? z : q
  if ((r.flare(t.tip, 0.23 + 0.24 * a, 0.22, h, u * (p ? 3 : 1.4), d.star), c)) return
  let m = i ? 0 : g(-0.16, 0.21, o - n.impact),
    l = i ? 1.37 - 0.66 * a : 0.72 + (1.5 + a) * m,
    w = i ? 0.18 + 0.78 * a : 0.45 + a * 0.5,
    y = i ? 24 : 36
  for (let M = 0; M <= y; M++) {
    let L = M / y,
      v = t.yaw + (L - 0.5) * E * w + (i ? o * 4 : (m - 0.5) * 2.2),
      S = i ? 0.07 : 0.92 + l * 0.14 * Math.sin(v - t.yaw)
    if ((e.set(t.x + Math.sin(v) * l, t.y + S, t.z + Math.cos(v) * l), M)) {
      let G = Math.sin((L - 0.5 / y) * Math.PI) * u
      ;(i || r.line(s, e, 0.32 * G, q, G * 1.6, d.beam),
        r.line(s, e, (i ? 0.032 : 0.073) * G, h, G * (p ? 3 : 1.7), d.beam))
    }
    s.copy(e)
  }
}
function x(r) {
  let t = T(),
    n = T(),
    o = {
      [drawcut.id]: (c, s, e, f, i) => wt(c, s, e, f - e.impact, i, t, n),
      [sweep.id]: (c, s, e, f, i) => yt(c, s, e, f, i, t, n),
    }
  return (c, s, e, f) => {
    let i = r.attack
    i && s.tip && o[i.id]?.(c, s, i, e - i.start, f)
  }
}
var tt = {
  nodachi: x,
  gunner: $,
}
tt['gun-sword'] = _
function Ht(r) {
  let t = new Map(Object.entries(tt).map(([n, o]) => [n, o(r)]))
  return (n, o, c, s) => t.get(o.weapon)?.(n, o, c, s)
}
export { Ht as a }
