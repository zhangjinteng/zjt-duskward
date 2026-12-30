// 按技能阶段和蓄力程度生成光束、闪光与端点。跟随武器的效果要使用同帧挂点位置。
/** @import * as THREE from 'three' */
/** @import * as Sk from '../skills/combat.ts' */
/** @typedef {InstanceType<typeof import("./brush-strokes.js").b>} Brush */
/** @typedef {BoundariesTypes.TrailContact & {finisher?:boolean}} BeamEvent */
/** @typedef {BoundariesTypes.BeamActor & {tip:THREE.Vector3Like}} Single */
/** @typedef {Single & {leftTip:THREE.Vector3Like; motionState?:{locked?:boolean;parryWindow?:number}}} Dual */
/** @typedef {BoundariesTypes.BeamActor & {leftTip:THREE.Vector3Like;rightTip:THREE.Vector3Like}} Paired */
/** @typedef {Sk.Cut & Sk.Charging & {hit:number;slash?:Sk.Slash|null}} Swing */
/** @typedef {{hybrid?:boolean; t:number; sequence:{index:number;at:number;cut?:boolean}[]; next:number}} Trinity */
/** @typedef {(brush:Brush, actor:BoundariesTypes.BeamActor, time:number, reduced?:boolean)=>void} BeamDraw */
/** @template T @typedef {(brush:Brush, actor:T, attack:Swing, time:number, reduced?:boolean)=>void} BeamSkill */
/** @typedef {(brush:Brush, actor:Dual, attack:Swing, time:number, clock:number, reduced?:boolean)=>void} SwordSkill */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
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
  k as parry,
} from '../config/rules.js'
var /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ nt = [0.28, 0.12, 0.98],
  /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ Q = [0.28, 0.95, 1],
  set = new Set(['hit', 'heavy', 'cut', 'bolt', 'finish']),
  set2 = new Set(['attack', 'arc', 'sky']),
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
function W(/** @type {Brush} */ r, /** @type {BoundariesTypes.BeamActor} */ position, /** @type {number} */ n, /** @type {typeof et|null} */ o, /** @type {THREE.Vector3} */ c, /** @type {THREE.Vector3} */ s) {
  if (!o || !(n > -0.1 && n < 0.18)) return
  let e = g(-0.1, 0.1, n),
    f = g(-0.02, 0.18, n),
    i = g(-0.1, -0.035, n) * g(0.18, 0.035, n),
    sine = Math.sin(position.yaw),
    cosine = Math.cos(position.yaw),
    u = position.y + o.height,
    h = 14
  for (let index = 0; index <= h; index++) {
    let l = 2 * (f + ((e - f) * index) / h) - 1,
      w = l * o.span,
      y = o.reach * (1 - 0.72 * l * l),
      M = l * o.lift
    if ((s.set(position.x + sine * y + cosine * w, u + M, position.z + cosine * y - sine * w), index)) {
      let sine2 = Math.sin((Math.PI * (index - 0.5)) / h)
      ;(r.line(c, s, 0.144 * sine2, nt, 0.78 * i * sine2, d.beam), r.line(c, s, 0.036 * sine2, Q, 1.76 * i * sine2, d.beam))
    }
    c.copy(s)
  }
}
function O(/** @type {Brush} */ r, /** @type {Dual} */ t, /** @type {number} */ n, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ c) {
  if (!(n > 0 && n < 1)) return
  let s = g(0, 1, n),
    e = g(0.33, 1, n),
    f = g(0, 0.23, n) * g(1, 0.82, n)
  for (let index = 0; index <= 7; index++) {
    let a = e + ((s - e) * index) / 7
    ;(c.lerpVectors(t.tip, t.leftTip, a),
      (c.y += 1.75 * a * (1 - a)),
      index && r.line(o, c, 0.006 * index, a < 0.46 ? z : Q, 0.25 * f * index, d.beam),
      o.copy(c))
  }
  r.flare(c, 0.26, 0.16, Q, f, d.star)
}
function ct(/** @type {Brush} */ r, /** @type {BeamEvent} */ t, /** @type {THREE.Vector3} */ position, /** @type {number} */ o, /** @type {number} */ angle, /** @type {boolean|undefined} */ s, /** @type {THREE.Vector3} */ e, /** @type {THREE.Vector3} */ f) {
  let i = t.kind === 'finish',
    a = t.kind === 'bolt',
    p = i || t.finisher || t.kind === 'heavy',
    u = g(p ? 0.19 : 0.12, 0, o),
    h = a ? Q : z
  if (!u) return
  if (s) {
    r.flare(position, 0.21, 0.12, h, 0.68 * u, d.star)
    return
  }
  let cosine = Math.cos(angle),
    l = -Math.sin(angle),
    w = (i ? 2.1 : p ? 1.1 : 0.65) * (1.15 - 0.45 * u)
  for (let index = 0; index < (p ? 2 : 1); index++) {
    let M = index ? w * 0.68 : w,
      v = ((index === 0 ? a : !a) ? -0.51 : 0.76) * M
    for (let S = -1; S <= 1; S += 2)
      (e.set(position.x + cosine * M * S, position.y + v * S, position.z + l * M * S),
        f.lerpVectors(position, e, 0.55),
        r.line(position, f, 0.032, index ? k : h, 2.25 * u, d.beam),
        r.line(f, e, 0.017, index ? k : h, 1.1 * u, d.beam))
  }
}
function at(/** @type {Brush} */ r, /** @type {Dual} */ t, /** @type {Trinity} */ n, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ c) {
  let { t: s, sequence, next } = n,
    i = sequence[next],
    a = sequence[next - 1]
  ;(i?.cut && W(r, t, s - i.at, X[i.index], o, c),
    a?.cut && (W(r, t, s - a.at, X[a.index], o, c), i && !i.cut && O(r, t, (s - a.at) / (i.at - a.at), o, c)))
}
function ft(/** @type {Brush} */ r, /** @type {Dual} */ t, /** @type {Swing} */ action, /** @type {number} */ o, /** @type {THREE.Vector3} */ c, /** @type {THREE.Vector3} */ s) {
  let e = o - action.start
  if (action.id === 'attack') action.beat === 2 ? O(r, t, e / action.hit, c, s) : W(r, t, e - action.hit, rt[action.beat], c, s)
  else if (action.id === 'arc') {
    let f = o - action.phaseStart
    ;(action.phase === 'cut' && W(r, t, f - 0.25, et, c, s),
      action.phase === 'shot' && action.next === 1 && O(r, t, f / 0.23, c, s))
  } else
    action.id === 'sky' &&
      !action.retreat &&
      (W(r, t, e - 0.25, ot, c, s), action.shotStart != null && O(r, t, (e - action.shotStart) / 0.21, c, s))
}
/** @returns {BeamDraw} */
function Y(/** @type {BoundariesTypes.BeamScene} */ r) {
  let t = T(),
    n = T(),
    o = T(),
    /** @type {BoundariesTypes.BeamScene["attack"] | BoundariesTypes.BeamScene["trinity"]} */ c,
    /** @type {BeamEvent|null|undefined} */ s,
    /** @type {number} */ /** @type {number} */ e,
    /** @type {number} */ /** @type {number} */ f
  return (i, a, /** @type {number} */ p, u) => {
    let trinity = r.trinity,
      m = trinity ?? r.attack
    ;(c !== m || p < e) && ((s = null), (c = m))
    let l = (a.visualWeapon ?? a.weapon) === 'gun-sword'
    if (trinity ? !trinity.hybrid : !l || !set2.has(/** @type {string} */ (/** @type {BoundariesTypes.BeamScene["attack"]} */ (m)?.id))) return
    !u && l && a.tip && a.leftTip && (trinity ? at(i, /** @type {Dual} */ (a), /** @type {Trinity} */ (trinity), t, n) : ft(i, /** @type {Dual} */ (a), /** @type {Swing} */ (m), p, t, n))
    let events = r.events
    for (let index = (events?.length ?? 0) - 1; index >= 0; index--) {
      let event = /** @type {readonly BeamEvent[]} */ (events)[index]
      if (event === s) break
      if (!(event.actor !== a || !set.has(event.kind) || (!l && event.kind !== 'finish'))) {
        ;((s = event), (e = p), (f = a.yaw), o.set(event.x, event.kind === 'finish' ? event.y + 1.3 : event.y, event.z))
        break
      }
    }
    s && ct(i, s, o, p - e, f, u, t, n)
  }
}
function lt(/** @type {Brush} */ r, /** @type {THREE.Vector3Like} */ t, /** @type {THREE.Vector3Like|undefined} */ n, /** @type {Swing} */ o, /** @type {number} */ c, /** @type {boolean|undefined} */ s) {
  if (o.release != null) {
    if (o.grade !== '完美' || !o.connected || !n) return
    let m = c - /** @type {number} */ (o.release),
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
function pt(/** @type {Brush} */ r, /** @type {Sk.Slash} */ position, /** @type {number} */ n, /** @type {boolean|undefined} */ o, /** @type {THREE.Vector3} */ c, /** @type {THREE.Vector3} */ s) {
  let e = n - position.start,
    f = g(undertow.range, undertow.range - 1.6, position.travel) * (position.hit == null ? 1 : g(0.12, 0, n - position.hit))
  if (f <= 0) return
  let i = 1.12 + 0.36 * g(0, 0.1, e),
    a = o ? 8 : 20
  for (let index = 0; index <= a; index++) {
    let u = (index * 2) / a - 1,
      h = position.travel - 0.86 * u * u,
      m = i * u
    if ((s.set(position.x + h * position.dx + m * position.dz, position.y + u * position.tilt, position.z + h * position.dz - m * position.dx), index)) {
      let l = 1 - (u - 1 / a) ** 2
      ;(o || r.line(c, s, 0.21 * l, C, f * l, d.beam),
        r.line(c, s, (o ? 0.05 : 0.09) * l, P, f * l * (o ? 1 : 2.3), d.beam),
        o || r.line(c, s, 0.026 * l, k, f * 2.1, d.beam))
    }
    ;(!o && index === a / 2 && r.flare(s, 0.25, 0.1, k, f, d.star), c.copy(s))
  }
}
function ht(/** @type {Brush} */ r, /** @type {Dual} */ position, /** @type {Swing} */ n, /** @type {number} */ o, /** @type {boolean|undefined} */ c, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e) {
  if ((n.slash && pt(r, n.slash, o, c, s, e), n.release != null)) {
    let u = o - n.release,
      h = g(0.24, 0.46, u) * g(0.58, 0.47, u)
    h && r.flare(position.tip, 0.36, 0.22, z, 1.6 * h, d.star)
    return
  }
  let f = (o % undertow.rotation) / undertow.rotation,
    sine = Math.sin(f * Math.PI)
  if ((r.flare(position.tip, 0.2, 0.14, P, sine, d.star), c)) return
  let angle = Math.atan2(position.tip.x - position.x, position.tip.z - position.z),
    p = 1.22 + 0.38 * sine
  for (let index = 0; index <= 12; index++) {
    let h = index / 12,
      angle2 = angle + (h - 0.5) * 2.4
    if ((e.set(position.x + p * Math.sin(angle2), position.y + 0.06, position.z + p * Math.cos(angle2)), index)) {
      let l = Math.sin((h - 0.041666666666666664) * Math.PI) * sine
      r.line(s, e, 0.042 * l, P, 1.6 * l, d.beam)
    }
    s.copy(e)
  }
}
function Z(/** @type {Brush} */ r, /** @type {Dual} */ t, /** @type {number} */ n, /** @type {boolean|undefined} */ o) {
  if (!n || (r.flare(t.leftTip, 0.22, 0.22, P, 0.65 + n, d.star), o)) return
  let c = 0.09 + 0.17 * n
  r.flare(t.leftTip, c, c, P, 0.7, d.wave)
}
function ut(/** @type {Brush} */ r, /** @type {Dual} */ t, /** @type {Swing} */ n, /** @type {number} */ o) {
  let c = t.motionState?.parryWindow ?? parry.easy
  if (o >= c || t.motionState?.locked) return
  let s = o <= parry.hard ? z : k,
    e = g(c, Math.min(parry.hard, c * 0.74), o)
  r.flare(n.retreat ? t.leftTip : t.tip, 0.18, 0.26, s, e, d.star)
}
function dt(/** @type {Brush} */ r, /** @type {Dual} */ t, /** @type {Swing} */ n, /** @type {number} */ o) {
  if (!(o < n.hit)) return
  let c = g(0, n.hit, o),
    s = n.perfect ? z : k
  r.flare(n.retreat ? t.leftTip : t.tip, 0.38, 0.25, s, c * 1.8, d.star)
}
/** @returns {BeamDraw} */
function _(/** @type {BoundariesTypes.BeamScene} */ r) {
  let t = T(),
    n = T(),
    o = Y(r),
    /** @type {Record<string, SwordSkill>} */ c = {
      [lastLight.id]: (s, e, f, /** @type {number} */ i, a, p) => lt(s, e.leftTip, r.boss?.chest, f, i, p),
      [undertow.id]: (s, e, f, /** @type {number} */ i, a, p) => ht(s, e, f, i, p, t, n),
      [crossfire.id]: (s, e, f, i, a, p) => Z(s, e, N(f, a), p),
      [J.id]: (s, e, f, i, a, p) => Z(s, e, U(f, a), p),
      guard: ut,
      counter: dt,
    }
  return (s, e, /** @type {number} */ f, i) => {
    let attack = r.attack
    ;(attack && e.leftTip && e.tip && c[attack.id]?.(s, /** @type {Dual} */ (e), /** @type {Swing} */ (attack), f - attack.start, f, i), o(s, e, f, i))
  }
}
function mt(/** @type {Brush} */ r, /** @type {Paired} */ t, /** @type {THREE.Vector3Like|undefined} */ n, /** @type {Swing} */ o, /** @type {number} */ c, /** @type {boolean|undefined} */ s, /** @type {THREE.Vector3} */ e, /** @type {THREE.Vector3} */ f, /** @type {THREE.Vector3} */ i) {
  let a = o.release != null,
    u = (o.grade ?? chargeRating(c)) === '完美' ? z : C
  if ((i.lerpVectors(t.rightTip, t.leftTip, 0.5), a)) {
    let l = 1 - g(0, 0.32, c - /** @type {number} */ (o.release))
    if (l <= 0) return
    i.copy(/** @type {THREE.Vector3Like} */ (n))
    let w = (0.44 + o.power) * (s ? 0.55 : 1)
    ;(r.flare(i, w * 1.5, w, u, 3 * l, d.star), r.flare(i, w * 0.6, w * 1.28, z, l * 1.6))
    return
  }
  let h = g(0.06, 0.8, c),
    m = 0.11 + h * 0.25
  for (let l of [t.rightTip, t.leftTip])
    (r.flare(l, m * 1.4, m, u, 1.2 + h), r.flare(l, m, m, z, 1.9, d.star))
  if (!(s || c < 0.32))
    for (let index = 0; index < 16; index++) {
      let w = (index * 0.414 + c * 1.6) % 1,
        angle = index * 2.4 + c * 2.9,
        M = (1 - w) * 0.63 + 0.08
      ;(e.copy(i).addScaledVector(r.right, Math.sin(angle) * M),
        (e.y += Math.cos(angle) * M),
        f.lerpVectors(e, i, 0.28),
        r.line(e, f, 0.023, u, Math.sin(w * Math.PI) * h * 2.5, d.beam))
    }
}
function gt(/** @type {Brush} */ r, /** @type {BoundariesTypes.Position} */ position, /** @type {Swing} */ n, /** @type {number} */ o, /** @type {boolean|undefined} */ c, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e) {
  let f = n.spin == null ? o : o - n.spin,
    i = g(0, 0.2, o) * (1 - g(0.43, 0.77, f))
  if (i === 0) return
  let a = c ? 1 : 2
  for (let index = 0; index < a; index++)
    for (let index2 = 0; index2 <= 22; index2++) {
      let h = index2 / 22,
        angle = index * Math.PI + h * E * 0.81 + o * 11,
        l = 0.45 + h * 0.7 + 0.09 * Math.sin(h * Math.PI)
      if ((e.set(position.x + l * Math.sin(angle), position.y + 0.2 + 1.18 * h, position.z + l * Math.cos(angle)), index2)) {
        let w = i * Math.sin(h * Math.PI)
        r.line(s, e, 0.08 * h + 0.015, index ? k : P, 1.95 * w, d.beam)
      }
      s.copy(e)
    }
}
/** @returns {BeamDraw} */
function $(/** @type {BoundariesTypes.BeamScene} */ r) {
  let t = T(),
    n = T(),
    o = T(),
    /** @type {Record<string, BeamSkill<Paired>>} */ c = {
      [starfall.id]: (s, e, f, /** @type {number} */ i, /** @type {boolean|undefined} */ a) => mt(s, e, r.boss?.chest, f, i, a, t, n, o),
      [tempest.id]: (s, /** @type {BoundariesTypes.Position} */ e, f, /** @type {number} */ i, a) => gt(s, e, f, i, a, t, n),
    }
  return (s, e, /** @type {number} */ f, /** @type {boolean|undefined} */ i) => {
    let attack = r.attack
    attack && e.rightTip && e.leftTip && c[attack.id]?.(s, /** @type {Paired} */ (e), /** @type {Swing} */ (attack), f - attack.start, i)
  }
}
function wt(/** @type {Brush} */ r, /** @type {Single} */ position, /** @type {Swing} */ n, /** @type {number} */ o, /** @type {boolean|undefined} */ c, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e) {
  let f = g(-0.11, 0, o) * g(0.2, 0.02, o)
  if (!f || (r.flare(position.tip, 0.36, 0.3, z, f * 1.8, d.star), c)) return
  let i = n.second != null,
    angle = position.yaw + (i ? -1 : 1) * 0.55,
    sine = Math.sin(angle),
    cosine = Math.cos(angle)
  for (let index = 0; index <= 14; index++) {
    let m = index / 14,
      l = (m - 0.5) * 3.65,
      w = 1.94 - l * l * 0.19 + o * 1.6
    if ((e.set(position.x + w * sine + l * cosine, position.y + 1.18 + l * (i ? -0.51 : 0.34), position.z + w * cosine - l * sine), index)) {
      let y = Math.sin((m - 0.03571428571428571) * Math.PI) * f
      ;(r.line(s, e, 0.23 * y, i ? q : K, 1.5 * y, d.beam), r.line(s, e, 0.05 * y, z, 3.3 * y, d.beam))
    }
    s.copy(e)
  }
}
function yt(/** @type {Brush} */ r, /** @type {Single} */ position, /** @type {Swing} */ n, /** @type {number} */ o, /** @type {boolean|undefined} */ c, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e) {
  let f = n.hold.releasedAt ?? o,
    i = n.release == null,
    a = n.power ?? g(0, sweep.perfectStart, f),
    p = i ? f >= sweep.perfectStart && f <= sweep.perfectEnd : n.grade === '完美',
    u = i ? g(0, 0.24, o) : g(0.34, 0, o - n.impact)
  if (!u) return
  let h = p ? z : q
  if ((r.flare(position.tip, 0.23 + 0.24 * a, 0.22, h, u * (p ? 3 : 1.4), d.star), c)) return
  let m = i ? 0 : g(-0.16, 0.21, o - n.impact),
    l = i ? 1.37 - 0.66 * a : 0.72 + (1.5 + a) * m,
    w = i ? 0.18 + 0.78 * a : 0.45 + a * 0.5,
    y = i ? 24 : 36
  for (let index = 0; index <= y; index++) {
    let L = index / y,
      angle = position.yaw + (L - 0.5) * E * w + (i ? o * 4 : (m - 0.5) * 2.2),
      S = i ? 0.07 : 0.92 + l * 0.14 * Math.sin(angle - position.yaw)
    if ((e.set(position.x + Math.sin(angle) * l, position.y + S, position.z + Math.cos(angle) * l), index)) {
      let G = Math.sin((L - 0.5 / y) * Math.PI) * u
      ;(i || r.line(s, e, 0.32 * G, q, G * 1.6, d.beam),
        r.line(s, e, (i ? 0.032 : 0.073) * G, h, G * (p ? 3 : 1.7), d.beam))
    }
    s.copy(e)
  }
}
/** @returns {BeamDraw} */
function x(/** @type {BoundariesTypes.BeamScene} */ r) {
  let t = T(),
    n = T(),
    /** @type {Record<string, BeamSkill<Single>>} */ o = {
      [drawcut.id]: (c, s, e, /** @type {number} */ f, i) => wt(c, s, e, f - e.impact, i, t, n),
      [sweep.id]: (c, s, e, /** @type {number} */ f, i) => yt(c, s, e, f, i, t, n),
    }
  return (c, s, /** @type {number} */ e, f) => {
    let attack = r.attack
    attack && s.tip && o[attack.id]?.(c, /** @type {Single} */ (s), /** @type {Swing} */ (attack), e - attack.start, f)
  }
}
var /** @type {Record<string, (scene: BoundariesTypes.BeamScene) => BeamDraw>} */ tt = {
  nodachi: x,
  gunner: $,
}
tt['gun-sword'] = _
/**
 * @param {import('../../types/index.ts').BeamScene} r
 * @returns {(brush: InstanceType<typeof import("./brush-strokes.js").b>, actor: import('../../types/index.ts').BeamActor, time: number, reduced?: boolean) => void}
 */
function Ht(r) {
  let map = new Map(Object.entries(tt).map(([n, o]) => [n, o(r)]))
  return (n, o, c, s) => map.get(o.weapon)?.(n, o, c, s)
}
export { Ht as a }
