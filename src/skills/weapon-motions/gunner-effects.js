// 枪手特效。使用左右枪口与逐发时刻驱动弹道、落点和连续射击演出。
import { dt, D, ct, Tt, Qt, O, St, Ot, Xt, $t } from './projectile.js'
import {
  f as vector33,
  d as k,
  a as vt,
  g as vector322,
  h as I,
  e as M,
  R as pa,
  c as T,
} from '../../effects/brush-strokes.js'
import { easeOutCubic, q as TAU, clamp as clampRef, createActor, setClip } from '../../animation/idle.ts'
import { Ic as Vector3 } from '../../vendor/three-webgl.js'
import { x as ia } from '../attack-preview.js'
import { vn, ja } from './gunfire.js'
import { Ut } from './choreography.js'
import { gt, Ro } from './bow.js'

/** @import * as Wm from './contracts.ts' */
var set4 = new Set([
  'gun_skill_b_all',
  'gun_skill_e_ex_all',
  'gun_skill_j_uppercut_a',
  'gun_skill_k_uppercut_b',
])
/** @param {Wm.Flight} t @param {Wm.Trail} o */
function t2(t, o) {
  let { fx: s, skill, index, flight, age } = t,
    a = age + flight - /** @type {number} */ (o.delay)
  if (a <= 0 || a >= flight + (o.linger ?? 0.2)) return
  let l = s.at(skill.hits[index] + /** @type {number} */ (o.delay)),
    i = (o.origin ?? t.origin) === t.frame.shield,
    origin = i ? l.shield : l.tip,
    direction = i ? l.normal : s.v().subVectors(l.tip, l.base).normalize()
  dt(
    {
      ...t,
      direction,
    },
    {
      ...o,
      origin,
    },
  )
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Frame} s @param {number} e @param {number} n @param {number} r @param {Wm.AimedMotion} c @param {typeof s2} a @param {typeof e2} l */
function o2(t, o, s, e, n, r, c, a, l) {
  let { hits, contacts, clip, accent } = c,
    u = n === hits.length - 1,
    hit = hits[n]
  if (t.t < hit || e > 0.32) return
  if (u && clip === 'gun_atk_4comboshoot_b_all' && t.t >= contacts[n] + 0.063) {
    let S = D(t, s.forward, 0)
    for (let index = 1; index <= 2; index++) {
      let Z = t.t - (contacts[n] + index * 0.063)
      if (Z < 0) break
      let Q = t.offset(o, S, index === 1 ? -0.21 : 0.21).addScaledVector(s.forward, 0.64 * index)
      l(t, Q, s.tip, Z, 0.82, accent, index * 73)
    }
    return
  }
  let m = clip === 'gun_atk_2combo_all',
    _ = u && clip === 'gun_skill_a_spinner_all',
    g = m ? 0.055 : _ ? 0.026 : clip === 'gun_atk_8combo_all' ? 0.024 : 0,
    /** @type {Wm.Socket} */ b = m ? /** @type {readonly Wm.Socket[]} */ (c.targetAnchors)[n] : n % 2 ? 'tip' : 'shield'
  if (!g) {
    if (!u || !set4.has(clip)) return
    if ((a(t, s, b, t.t - hit, r * 0.87, accent), clip === 'gun_skill_b_all' && t.t >= contacts[n] + 0.089)) {
      let S = t.v().subVectors(o, s.root).setY(0).normalize(),
        L = t.offset(o, t.v().crossVectors(S, vector33), 1.07)
      l(t, L, s[b], t.t - (contacts[n] + 0.089), r * 0.76, accent, 31)
    }
    return
  }
  if (t.t < hit + g || e > g + 0.19) return
  let w = t.at(hit + g)
  a(t, w, b, t.t - (hit + g), r * 0.81, accent)
  let y = t.t - (contacts[n] + g)
  if (y < 0) return
  if (!_) {
    l(t, o, w[b], y, r * 0.78, accent, n * 53 + 31)
    return
  }
  let V = D(t, t.v().subVectors(o, s.tip).normalize(), 0)
  for (let index2 = -1; index2 <= 1; index2++) {
    let L = t.offset(o, V, index2 * 0.89).addScaledVector(vector33, -0.48)
    l(t, L, w[b], y, r * 0.62, accent, 17 + 13 * index2)
  }
}
var J1 = 'gun_skill_c_d_merge',
  c1 = 'gun_skill_d_airspinatk_all',
  /** @type {Wm.RGB} */
  hc = [1, 0.93, 0.78],
  /** @type {Wm.RGB} */
  n2 = [1, 0.41, 0.067]
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {Wm.Socket} s @param {number} e @param {number} n @param {Wm.RGB} r */
function s2(t, o, s, e, n, r) {
  if (e < 0 || e > 0.087) return
  let c = k(e, 0.087, 0.012),
    a = o[s],
    l = s === 'tip' ? t.v().subVectors(o.tip, o.base).normalize() : o.normal,
    i = t.offset(a, l, (0.33 + c * 0.22) * n)
  ;(t.light.line(a, i, 0.11 * n, r, c * 0.91, vt.shaft, 0, 1),
    t.light.flare(a, 0.19 * n, 0.13 * n, hc, c, vt.star),
    t.illuminate(a, r, 0.82 * n * c))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {Wm.RGB} r @param {number} c */
function e2(t, o, s, e, n, r, c) {
  if (e < 0 || e > 0.19) return
  let a = o.y < 0.15,
    l = a ? vector33 : t.v().subVectors(o, s).normalize(),
    i = t
      .v()
      .crossVectors(l, Math.abs(l.y) > 0.97 ? vector322 : vector33)
      .normalize(),
    d = t.v().crossVectors(i, l),
    fraction = easeOutCubic(e / 0.21),
    h = k(e, 0.19, 0.014),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = n > 1 ? 13 : 7
  for (let index = 0; index < _; index++) {
    let angle = c + (index * TAU) / _,
      y = n * (0.35 + I(c + index) * 0.64)
    ;(m
      .copy(l)
      .multiplyScalar(0.19 + I(c + index + 17) * 1.44)
      .addScaledVector(i, Math.sin(angle))
      .addScaledVector(d, Math.cos(angle))
      .normalize(),
      u.copy(o).addScaledVector(m, y * fraction * fraction),
      f.copy(o).addScaledVector(m, y * (0.47 + 0.56 * fraction)),
      t.light.line(u, f, (0.018 + 0.032 * h) * n, index % 3 ? r : n2, h * 1.38, vt.shaft, 0, 1))
  }
  let g = t.floor(o)
  ;(t.light.disc(g, n * (0.52 + 0.48 * fraction), r, h * (a ? 0.88 : 0.26), vt.flare),
    a && t.wave(g, e, 1.47 * n, 0.19, hc, 0.67))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.Palette} options */
function bh(t, o, s, { tint, accent }) {
  let r = t.v(),
    c = t.v()
  for (let index = 0; index < 12; index++) {
    let l = s - 0.02 * (index % 3)
    if (l < 0 || l > 0.7) continue
    let i = index % 2,
      d = i ? tint : accent,
      p = D(t, vector33, (index * TAU) / 12 + 0.22),
      h = t.v().crossVectors(vector33, p)
    c.copy(o).addScaledVector(p, i ? 1.79 : 1.38)
    let u = l - 0.157,
      f = k(l, 0.7, 0.31),
      /** @type {Wm.Curve} */
      m = (_, g) => {
        let b = u - Math.min(0.196, l) * (1 - g)
        if (b < 0) {
          let w = 1 + b / 0.157
          _.lerpVectors(o, c, w).addScaledVector(vector33, 1.86 * w * (1 - w))
        } else {
          let w = b / 0.54
          _.copy(c)
            .addScaledVector(p, 1.32 * w)
            .addScaledVector(h, (i ? 1 : -1) * w * w)
            .addScaledVector(vector33, (i ? 7.1 : 4.2) * w - 4.5 * w * w)
        }
      }
    ;(m(r, 1),
      ct(t, d, f * 1.42, i ? 0.14 : 0.09, m, 13),
      t.glint(r, 0.19, hc, f),
      t.wave(c, u, 0.51, 0.31, d),
      t.burst(c, u, d, 9, 3.9, {
        axis: vector33,
        gravity: 9,
        life: 0.51,
        seed: index * 59,
      }))
  }
  ;(t.burst(o, s, tint, 94, 9.42, {
    lift: 1.24,
    gravity: 8,
    life: 0.76,
  }),
    t.wave(o, s, 2.69, 0.62, accent),
    t.mist(o, s * 1.51, 1.81, tint, 12))
}
/** @param {Wm.Track} t @param {Wm.AimedMotion} o */
function wh(t, o) {
  let s = Tt({
      beats: [0, 1, 2, 3, 4, 5],
      lift: 0.32,
      push: 1.14,
    })(t, o),
    [e, n] = o.contacts,
    r = /** @type {number} */ (o.contacts.at(-1))
  return /** @type {ReturnType<Wm.Spawn>} */ (c, a) => {
    s(c, a)
    let actor = c.actors[1]
    !actor || a || (c.clock < r && (actor.y = 0.54 * M(c.clock, e, n, r - 0.47, r)), (actor.opacity *= 1.18))
  }
}
/** @param {Wm.AimedMotion} options @returns {Wm.HitResponse} */
function vh({ clip, contacts, rounds }) {
  let e = clip === 'gun_atk_8combo_all' ? 0.024 : clip === 'gun_atk_2combo_all' ? 0.055 : 0,
    n = clip === 'gun_atk_4comboshoot_b_all'
  return (actor, c, a, l, i, d, p) => {
    let h = l === contacts.length - 1,
      kind = rounds?.[l].kind,
      f = kind === 'drop' || (h && (n || clip === c1 || clip === J1)),
      m = rounds ? rounds[l].hand === 'shield' : Math.abs(p) > 0.58 ? p < 0 : l % 2 === 0
    f
      ? (c.clip = a.low)
      : (clip === J1 && !l) || (h && actor.clip !== 'gun_hit')
        ? (c.clip = a.high)
        : actor.clip === 'gun_hit' && clip !== c1
          ? (c.clip = a.low)
          : (c.clip = m ? a.left : a.right)
    let _ = h || c.clip === a.low ? 0.096 : rounds ? 0.085 : 0.078,
      g = k(i, 0, _)
    ;(g >= 1 && (c.from = null),
      (c.weight = d * g * k(i, 0.57, 0.24)),
      (c.clip === a.left || c.clip === a.right) &&
        ((c.airClip = a.high), (c.airborne = rounds ? 0.81 : clip === c1 || clip === J1 ? 0.8 : 0.58)),
      c.clip === a.low && ((c.airClip = a.high), (c.airborne = kind === 'drop' ? 0.69 : f ? 0.47 : 0.43)))
    let b = e ? M(i - e, 0, 0.042, 0.053, 0.136) : 0,
      w = M(i, 0, e ? 0.029 : 0.05, 0.06, 0.19) - 1.31 * b,
      y = n && h ? M(i - 0.063, 0, 0.035, 0.04, 0.11) - M(i - 0.126, 0, 0.04, 0.054, 0.17) : 0
    ;((actor.displayYaw = actor.yaw + d * ((m ? -0.155 : 0.155) * w + 0.29 * y)), (actor.flash *= 0.44))
  }
}
/** @param {Wm.GunMotion} t */
function r2(t) {
  if (t?.weapon !== 'gunner' || !t.projectile || t.hitResponse) return t
  t = vn(t)
  let { hits, contacts, clip, tint, accent, rounds } = t
  rounds &&
    (t = {
      ...t,
      ...ja(/** @type {Wm.GunMotion & {rounds:Wm.Round[]}} */ (t)),
    })
  let a = clip === J1 || clip === c1,
    /** @type {readonly Wm.Socket[]} */ targetAnchors2 = t.targetAnchors ?? hits.map((hit, index) => (index % 2 ? 'shield' : 'tip')),
    i = /** @type {number} */ (contacts.at(-1))
  /** @param {number} h */
  function d(h) {
    let u = 0,
      turn = 0
    for (let index = 0; index < hits.length; index++) {
      let b = targetAnchors2[index] === 'shield' ? -1 : 1,
        w = rounds && rounds[index].barrel == null ? 0 : M(h - hits[index], 0, 0.017, 0.026, 0.096),
        y = M(h - contacts[index], 0, 0.014, 0.024, 0.14)
      ;((turn += b * (0.005 * w + 0.002 * y)), (u += 0.004 * w + 0.006 * y))
    }
    let m = M(h - i, 0, 0.016, 0.037, 0.26) * (a ? 1 : t.charge || rounds ? 0.73 : 0.36),
      _ = a ? M(h - i, -0.38, -0.085, -0.026, 0.068) : 0
    return {
      turn,
      pitch: 0.021 * m - u,
      zoom: 1 + 0.038 * m - 0.041 * _ - u,
    }
  }
  let [p] = Ut(
    {
      source: 'caster',
    },
    [
      {
        ...t,
        draw: void 0,
        targetAnchors: targetAnchors2,
        lens: d,
        followupTrace: t2,
        keepTargets: !0,
        bareTargets: !0,
        hitResponse: vh(t),
        pauses: clip === c1 ? hits.slice(1).map((h) => h - 0.004) : t.pauses,
        spawnTargets: clip === J1 ? wh : t.spawnTargets,
        cast(h, u, f) {
          if (clip !== c1 || h.t < i) return t.cast(h, u, f)
          h.reduced || bh(h, h.floor(h.target ?? /** @type {Wm.GunMotion} */ (f).aim(h.v(), hits.length - 1), 0.043), h.t - i, f)
        },
        impact(h, u, f, m, _, g, b) {
          if (h.reduced) return
          !a && !rounds && t.impact(h, u, f, m, _, g, b)
          let w = h.t - hits[_],
            y = targetAnchors2[_],
            round = rounds?.[_],
            S = round ? round.weight : g * (a ? 1.37 : 1)
          ;((!round || round.barrel != null) && s2(h, f, y, w, S, y === 'shield' ? accent : n2),
            e2(h, u, f[y], m, S, round?.hand === 'shield' ? accent : tint, _ * 53),
            !rounds && !a && o2(h, u, f, m, _, g, b, s2, e2))
        },
      },
    ],
  )
  return {
    ...p,
    order: t.order,
  }
}
/** @type {(motion: Wm.Motion) => Wm.AimedMotion & {heights: number[]; overhead: boolean}} */
function c2(t) {
  let o = /** @type {Wm.GunMotion} */ (r2(/** @type {Wm.GunMotion} */ (t))),
    heights = o.contacts.map((contact, index) => o.aim(new Vector3(), index).y)
  return Object.freeze({
    ...o,
    heights,
    createCombatLayer: Mh,
    overhead: o.clip === 'gun_skill_d_airspinatk_all',
  })
}
var /** @type {[keyof Wm.Frame, string][]} */ yh = [
  ['base', 'rightHand'],
  ['tip', 'rightTip'],
  ['shield', 'leftTip'],
]
/** @param {Wm.Fx} t */
function Mh(t) {
  let o = pa(t.group, yh, 64),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    /** @type {(Wm.Vector & {confirmed?:boolean})[]} */
    n = [],
    /** @type {import("../../../types/index.ts").TrailActor["previewClip"]} */
    r,
    /** @type {number | undefined} */
    c,
    /** @type {number} */
    a,
    /** @type {number} */
    l,
    /** @type {boolean} */
    i
  /** @param {Wm.Vector} u @param {import("three").Quaternion} f */
  function d(u, f) {
    return vector32.copy(u).sub(t.group.position).applyQuaternion(f)
  }
  function p() {
    ;((r = null), o.reset(), t.clear())
  }
  /** @type {Wm.Layer["draw"]} */
  function h(u, f, m, _ = [], g = 0, b) {
    let w = u.previewClip?.effect ? u.previewClip : null
    if (w) {
      let Q = u.motionState?.start
      if (w !== r || c !== Q || i || u.time < a) {
        ;(p(), (r = w), (c = Q), (i = !1), (l = -1))
        for (let j of n) j.confirmed = !1
      }
      a = u.time
    } else ((i = !0), (a += g))
    // 活跃缓存仅由有 effect 的射击动作建立。尾迹帧重用同一个已绑定的轨迹。
    let { skill, track } = /** @type {{skill: Wm.AimedMotion & {heights:number[], drawShot(fx:Wm.Fx,index:number):void},track:Wm.Track}} */ (/** @type {NonNullable<typeof r>} */ (r).effect),
      { hits, contacts, heights } = skill
    if (w) for (; l + 1 < hits.length && hits[l + 1] <= a;) l++
    ;(o.record(w ? u : null, track, a, b), u.aimPoint && vector3.copy(u.aimPoint))
    for (let position of /** @type {readonly (import("../../../types/index.ts").TrailContact & {index:number,damage:number})[]} */ (_)) {
      if (position.actor !== u || position.technique !== skill.clip || !(position.damage > 0) || contacts[position.index] == null) continue
      let j = (n[position.index] ??= new Vector3())
      ;(j.set(position.x, position.y, position.z),
        (j.confirmed = !0),
        (l = Math.max(l, position.index)),
        (a = Math.max(a, contacts[position.index])),
        (/** @type {{track:Wm.Track|null}} */ (t).track = null))
    }
    if (i && (l < 0 || a > contacts[l] + 0.7)) return (p(), !1)
    if (t.begin(f, o, a, m, 1, !1)) {
      let Q = contacts.length - 1,
        j = n[Q]
      ;((t.target = d(j?.confirmed ? j : vector3, b)),
        j?.confirmed && (t.target.y = 0),
        skill.charge && w && ia(t, /** @type {Wm.AimedMotion & {charge:number}} */ (skill), 1, 0),
        ((w && a < contacts[Q]) || j?.confirmed) && skill.cast?.(t, 1, skill))
      for (let index = 0; index < contacts.length && !(i && index > l); index++) {
        if (a < hits[index] - 0.18 || a > contacts[index] + 0.86) continue
        let A = n[index]
        if (A?.confirmed) ((t.target = d(A, b)), (t.target.y = heights[index] < 0.15 ? 0 : A.y - heights[index]))
        else {
          if (a >= contacts[index]) continue
          t.target = d(vector3, b)
        }
        skill.drawShot(t, index)
      }
      t.end(i ? k(a, contacts[l] + 0.7, contacts[l] + 0.46) : 1)
    }
    return !!w
  }
  return {
    draw: h,
    clear: p,
    dispose: p,
    get active() {
      return !!r
    },
  }
}
/** @param {Wm.Flight} t @param {Wm.Trail} o */
function uc(t, o) {
  ;(t.skill.followupTrace ?? dt)(t, o)
}
var a2 = Qt(
    [
      [-1.28, 1, 0.77],
      [1.71, 1.16, 1.46],
      [-1.57, 0.81, 2.67],
      [1.58, 0.77, 3.97],
      [-0.72, 1.23, 5.38],
    ],
    (t) => {
      let o = t.index % 2 ? -1 : 1
      dt(t, {
        arc: 0.32,
        bend: o * (t.last ? 0.89 : 0.58),
        width: 0.083,
        linger: 0.227,
      })
      let { fx: s, point, frame, age, tint, accent } = t,
        l = s.offset(frame.root, vector33, 0.81),
        i = s.offset(s.current.root, vector33, 0.72),
        d = D(s, frame.forward, 0, o * 1.5),
        p = M(age, -0.12, -0.014, 0.12, 0.32)
      if ((O(s, l, i, d, 0.136, tint, p), !!t.last))
        for (let index = -1; index <= 1; index++) {
          let u = s.offset(point, t.side, index * 0.89).addScaledVector(vector33, -0.48)
          uc(t, {
            origin: frame.shield,
            end: u,
            bend: index * 0.39,
            width: 0.057,
            delay: 0.026,
            tint: accent,
          })
        }
    },
  ),
  i2 = {
    view: {
      turn: -1.42,
      pitch: 0.19,
      distance: 1.52,
      lead: 1.72,
    },
    ...Qt([[0.34, 1.17, 2.43]], (t) => {
      let { frame, fx: s, flight, age, tint, accent, point, scale } = t,
        i = M(age, -flight, -0.08, 0.043, 0.34),
        d = s.v().lerpVectors(frame.tip, frame.shield, 0.5),
        p = s.v().lerpVectors(d, point, k(age, -flight, 0))
      for (let u of [-1, 1]) {
        let origin = u < 0 ? frame.tip : frame.shield
        dt(t, {
          origin,
          arc: u * 0.54,
          bend: u * 0.49,
          width: 0.134,
          linger: 0.34,
        })
        let m = s.offset(p, t.side, u * 0.48 * scale * i)
        gt(s, m, p, 0.157 * scale, 4, age * 11, tint, accent, i)
      }
      let h = M(age, -0.02, 0.052, 0.116, 0.49)
      for (let index = 0; index < 5; index++) {
        let f = D(s, t.axis, (index * TAU) / 5 + age * 2),
          m = s.offset(point, f, 1.04 * easeOutCubic(age / 0.38))
        O(s, p, m, s.v().crossVectors(f, t.axis).multiplyScalar(0.42), 0.137, tint, h)
      }
    }),
    spawnTargets: Tt(
      {
        beats: [0],
        lift: 0.41,
        push: 1.32,
      },
      {
        beats: [0],
        lift: 0.21,
        push: 0.87,
        offset: 1.07,
        delay: 0.089,
      },
    ),
  },
  l2 = {
    view: {
      turn: -2.06,
      pitch: 0.085,
      distance: 1.33,
      lead: 0.62,
      center: {
        x: 0.14,
        y: 2.08,
        z: 1,
      },
    },
    ...Qt([[0.31, 1.58, 1.64]], (t) => {
      dt(t, {
        arc: -0.52,
        bend: 0.26,
        width: 0.132,
      })
      let { fx: o, point, age, tint } = t,
        r = o.offset(point, vector33, 1.21 * easeOutCubic(age / 0.28))
      for (let index = -1; index <= 1; index++) {
        let a = o.offset(o.floor(point), t.side, index * 0.43)
        O(
          o,
          a,
          r,
          o.offset(t.axis, t.side, index * 0.23).multiplyScalar(0.52),
          0.112,
          tint,
          M(age, -0.063, 0.056, 0.114, 0.58),
        )
      }
    }),
    reaction: {
      lift: 1.29,
      push: 0.67,
    },
  },
  d2 = {
    view: {
      turn: -1.88,
      pitch: 0.13,
      distance: 1.65,
      lead: 1.82,
    },
    ...Qt(
      [
        [-0.15, 1.12, 2.34],
        [0.11, 1.15, 2.37],
        [0.03, 1.37, 2.42],
        [0.08, 1.15, 2.53],
      ],
      (t) => {
        let { last, index, frame, fx: n, point, age, axis, tint, accent } = t,
          d = last ? 4 : 1
        for (let index2 = 0; index2 < d; index2++)
          dt(t, {
            origin: last && index2 % 2 ? frame.tip : t.origin,
            phase: (index + index2) * 1.57,
            twist: 0.42,
            radius: last ? 0.4 : 0.18,
            width: last ? 0.101 : 0.073,
            tint: index2 === 1 ? accent : tint,
          })
        if (!last) return
        let p = n.offset(point, axis, 1.62 * easeOutCubic(age / 0.22))
        gt(n, point, p, 0.19, 5, age * 18, tint, accent, M(age, 0, 0.04, 0.09, 0.37))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.29,
      push: 1.37,
    }),
  },
  p2 = Qt(
    [
      [-0.52, 0.94, 2.34],
      [0.31, 1.21, 2.81],
    ],
    (t) => {
      for (let o of [-1, 1])
        dt(t, {
          radius: 0.4,
          twist: t.last ? -1.35 : 0.79,
          phase: o * 1.57,
          width: 0.088,
          linger: 0.31,
          tint: o > 0 ? t.tint : t.accent,
        })
    },
  ),
  h2 = {
    view: {
      turn: -1.54,
      pitch: 0.21,
      distance: 1.61,
      lead: 1.28,
    },
    ...Qt(
      [
        [-0.91, 0.67, 1.93],
        [0.91, 0.61, 2.11],
        [-0.77, 1.28, 2.14],
        [0.83, 1.36, 2.24],
        [0, 1.12, 2.35],
        [0, 0.59, 2.37],
      ],
      (t) => {
        let { fx: o, last, age, index, point, tint } = t
        dt(t, {
          arc: last ? 1.37 : 0.38,
          bend: index % 2 ? -0.18 : 0.18,
          width: last ? 0.169 : 0.067,
        })
        let a = M(age, -0.13, -0.024, 0.061, 0.31),
          l = 0.15 + (last ? 0.54 : 0.24) * easeOutCubic(age / 0.27)
        ;(o.light.flare(point, l, l, tint, a * 1.23), o.mist(o.floor(point), age * 1.41, last ? 1.47 : 0.74, tint, 9))
      },
    ),
    spawnTargets: Tt(
      {
        beats: [0, 2],
        lift: 0.18,
        push: 0.37,
      },
      {
        beats: [1, 3],
        lift: 0.25,
        push: 0.46,
      },
      {
        beats: [4, 5],
        lift: 0.58,
        push: 1.04,
      },
    ),
  },
  u2 = Qt(
    [
      [-1.72, 1.07, -0.54],
      [-0.35, 1.32, 1.81],
      [1.53, 1.18, 0.64],
      [1.14, 1.41, -1.37],
      [-0.31, 1.17, -1.94],
    ],
    (t) => {
      if (
        (dt(t, {
          bend: 0.87,
          width: 0.099,
        }),
        !t.last)
      )
        return
      let { fx: o, point, skill, tint, age } = t,
        c = o.target && /** @type {Wm.GunMotion} */ (skill).aim(o.v(), skill.hits.length - 1),
        a = point
      for (let index = 0; index < skill.hits.length; index++) {
        let i = /** @type {Wm.GunMotion} */ (skill).aim(o.v(), index)
        c && i.sub(c).add(point)
        let d = o.v().lerpVectors(a, i, 0.5).setY(0).setLength(0.57),
          p = age - index * 0.034,
          h = o.v().lerpVectors(a, i, k(p, -0.05, 0.047))
        ;(O(o, a, h, d, 0.087, tint, M(p, -0.048, 0.039, 0.074, 0.36)),
          o.burst(i, p - 0.047, tint, 14, 4.12, {
            life: 0.35,
            seed: index * 58,
          }),
          (a = i))
      }
    },
  ),
  /** @type {Wm.Firing & {view: Wm.Camera; focus(time: number): Wm.Focus}} */
  f2 = {
    view: {
      turn: -1.89,
      pitch: 0.12,
      distance: 1.61,
      lead: 0.95,
    },
    focus(t) {
      let o = k(t, 0.29, 0.87)
      return {
        distance: 2.49 - 0.98 * o,
        lead: 0.95,
        center: {
          x: 0.16,
          y: 1.15,
          z: 0.27 + 3.26 * o,
        },
      }
    },
    ...Qt(
      [
        [-0.29, 0.41, -3.27],
        [0.61, 1.21, 3.72],
      ],
      (t) => {
        let { last, fx: s, frame, age, tint, accent } = t
        if (
          (dt(t, {
            width: last ? 0.112 : 0.148,
            arc: last ? 0 : -0.27,
            linger: 0.29,
          }),
          !!last)
        )
          for (let a of [-1, 1]) {
            let l = D(s, frame.forward, 0, a),
              i = s.offset(s.at(0.29).root, l, 0.27).addScaledVector(vector33, 0.36),
              d = s.offset(t.point, l, 0.13)
            ;(O(s, i, d, l, 0.104, tint, M(age, -0.113, -0.016, 0.034, 0.33)),
              St(s, d, frame.forward, 0.72, 0.041, accent, M(age, -0.07, 0.01, 0.052, 0.27)))
          }
      },
    ),
    reaction: {
      lift: 0.33,
      push: 1.28,
    },
  },
  m2 = {
    view: {
      turn: -2.04,
      pitch: 0.13,
      distance: 1.47,
      lead: 1.14,
    },
    ...Qt(
      [
        [0.33, 1.42, 1.64],
        [0.34, 2.06, 1.83],
      ],
      (t) => {
        ;(dt(t, {
          bend: t.last ? 0.23 : -0.26,
          arc: -0.39,
          width: 0.091,
        }),
          t.last &&
            dt(t, {
              origin: t.frame.tip,
              radius: 0.41,
              twist: 0.5,
              width: 0.061,
              tint: t.accent,
            }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1],
      lift: 0.67,
      push: 0.93,
    }),
  },
  _2 = Qt([[0.03, 1.24, 1.63]], (t) => {
    for (let index = 0; index < 3; index++)
      dt(t, {
        origin: index === 1 ? t.frame.shield : t.frame.tip,
        arc: -0.79,
        bend: 0.41 * (index - 1),
        width: 0.106,
      })
    t.fx.mist(t.fx.floor(t.point), t.age * 1.37, 1.06, t.tint, 11)
  }),
  g2 = {
    view: {
      turn: -2.49,
      pitch: 0.22,
      distance: 1.59,
      lead: 1.05,
    },
    ...Qt(
      [
        [-1.38, 1.41, 1.73],
        [-0.53, 0.88, 2.08],
        [0.53, 1.43, 2.19],
        [1.36, 1.05, 2.07],
      ],
      (t) => {
        let o = t.index % 2 ? 1 : -1
        ;(dt(t, {
          arc: 0.76,
          bend: o * 0.68,
          width: 0.092,
        }),
          dt(t, {
            origin: o < 0 ? t.frame.shield : t.frame.tip,
            arc: 0.11,
            bend: -o * 0.69,
            width: 0.059,
            tint: t.accent,
            delay: 0.038,
          }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.41,
      push: 0.93,
    }),
  }
/** @param {Wm.Flight} t @param {number} o @param {number} s @param {number} e */
function b2(t, o, s, e) {
  let { point, fx: r, frame, age, tint, accent, flight } = t,
    p = r.offset(point, vector33, 3.27),
    flight2 = flight * 0.43
  dt(
    {
      ...t,
      age: age + flight - flight2,
      flight: flight2,
    },
    {
      end: p,
      arc: 0.71,
      width: 0.074,
    },
  )
  for (let index = 0; index < o; index++) {
    let f = index % 2 ? -1 : index === 0 ? 0 : 1,
      m = r.offset(point, D(r, frame.forward, 0), f * s).addScaledVector(frame.forward, e * index),
      _ = r.v().lerpVectors(p, m, 0.64).addScaledVector(vector33, 2.32),
      g = age - 0.063 * index,
      b = M(g, -0.25, -0.067, 0.071, 0.39),
      w = r.v().lerpVectors(_, m, k(g, flight2 - flight, 0))
    ;(r.light.line(_, w, 0.105, tint, b),
      r.light.line(_, w, 0.023, accent, b * 1.37),
      r.glint(w, 0.31, accent, b),
      r.wave(r.floor(m), g, 0.97, 0.44, tint),
      r.burst(m, g, tint, 25, 4.16, {
        lift: 0.8,
        life: 0.47,
        seed: 35 * index,
      }))
  }
}
var w2 = Qt(
    [
      [-0.85, 1.44, 1.61],
      [0.98, 0.83, 1.82],
      [0.54, 1.22, 2.27],
      [0.18, 0.065, 2.18],
    ],
    (t) => {
      t.last
        ? b2(t, 3, 0.92, 0)
        : dt(t, {
            arc: 0.92,
            bend: t.index * 0.37 - 0.33,
            width: 0.082,
          })
    },
  ),
  v2 = {
    view: {
      turn: -2.14,
      pitch: 0.12,
      distance: 1.53,
      lead: 1.17,
    },
    ...Qt(
      [
        [-0.14, 1.28, 2.08],
        [0.12, 1.06, 2.19],
      ],
      (t) => {
        let o = t.last ? 1 : -1
        ;(dt(t, {
          arc: 0.29 * o,
          bend: 0.21 * o,
          width: 0.112,
        }),
          uc(t, {
            arc: -0.19 * o,
            width: 0.063,
            tint: t.accent,
            delay: 0.055,
          }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1],
      lift: 0.12,
      push: 0.58,
    }),
  },
  y2 = {
    view: {
      turn: -1.95,
      pitch: 0.17,
      distance: 1.64,
      lead: 1.08,
    },
    ...Qt(
      [
        [-0.26, 1.21, 2.59],
        [0.08, 1.13, 2.71],
        [0.27, 1.32, 2.64],
        [0.08, 1.16, 2.78],
      ],
      (t) => {
        let { fx: o, index, skill, age, tint, last } = t
        dt(t, {
          arc: last ? 0.92 : 0.24,
          width: last ? 0.144 : 0.068,
          bend: (index - 1) * 0.34,
        })
        let a = /** @type {number} */ (skill.contacts.at(-1))
        for (let index2 = 0; index2 < 3; index2++) {
          if (!last && index !== index2) continue
          let i = D(o, t.axis, (TAU * index2) / 3 + 0.68),
            origin = o.offset(o.target ? t.point : /** @type {Wm.GunMotion} */ (skill).aim(o.v(), index2), i, 0.72),
            p = o.t - a,
            h = last ? M(p, -0.43, -0.17, -0.03, 0.17) : M(age, 0, 0.06, 0.12, 0.47)
          ;(St(o, origin, i, 0.34, 0.071, tint, h),
            last &&
              dt(t, {
                origin,
                arc: 0.13,
                width: 0.074,
                tint: t.accent,
              }))
        }
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.37,
      push: 0.83,
    }),
  },
  M2 = {
    view: {
      turn: -1.95,
      pitch: 0.17,
      distance: 1.55,
      lead: 0.98,
    },
    ...Qt(
      [
        [0.32, 1.25, 2.06],
        [0.27, 1.21, 2.11],
        [0.22, 1.25, 2.16],
        [0.18, 1.22, 2.21],
      ],
      (t) => {
        if (
          (dt(t, {
            phase: t.index * 1.57,
            twist: 0.29,
            radius: 0.52 - t.index * 0.11,
            width: 0.09,
          }),
          !t.last)
        )
          return
        let { fx: o, point, side, vertical, age, accent } = t
        for (let a of [side, vertical]) {
          let l = 0.88 * easeOutCubic(age / 0.24),
            i = o.offset(point, a, -l),
            d = o.offset(point, a, l)
          o.light.line(i, d, 0.067, accent, M(age, 0, 0.039, 0.072, 0.29))
        }
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.16,
      push: 0.49,
    }),
  },
  k2 = Qt(
    [
      [-0.16, 0.86, 1.64],
      [0.06, 1.42, 1.89],
      [0.14, 0.06, 1.68],
    ],
    (t) => {
      t.last
        ? b2(t, 3, 0.21, 0.64)
        : dt(t, {
            radius: 0.39,
            twist: 0.62,
            arc: 0.61,
            width: 0.134,
          })
    },
  ),
  V2 = {
    view: {
      turn: -2.32,
      pitch: 0.19,
      distance: 1.8,
      lead: 1.3,
      center: {
        x: 0,
        y: 1.13,
        z: 1.3,
      },
    },
    ...Qt(
      [
        [-0.6, 1.3, 2.02],
        [-0.32, 0.91, 2.22],
        [-0.08, 1.25, 2.56],
        [0.16, 1.39, 2.72],
        [0.23, 1.18, 2.87],
        [0.24, 1.24, 2.96],
      ],
      (t) => {
        let { index, last, frame, tint, accent } = t,
          c = index % 2 ? 1 : -1
        ;(dt(t, {
          bend: 0.68 * c,
          width: 0.068 + 0.011 * index,
          arc: 0.38,
        }),
          uc(t, {
            origin: c < 0 ? frame.shield : frame.tip,
            bend: -0.52 * c,
            width: 0.078,
            arc: 0.2,
            delay: 0.024,
            tint: accent,
          }),
          last &&
            dt(t, {
              twist: 0.71,
              radius: 0.31,
              width: 0.153,
              linger: 0.37,
              tint,
            }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3, 4, 5],
      lift: 0.36,
      push: 0.92,
    }),
  }

// ── 枪手收尾特效与枪剑共用的落点演出。
var /** @type {Wm.RGB} */ fc = [0.035, 0.24, 1],
  /** @type {Wm.RGB} */
  Wn = [0.041, 0.87, 1],
  /** @type {Wm.RGB} */
  is = [0.71, 0.98, 1],
  /** @type {Wm.RGB} */
  X1 = [0.61, 0.058, 1],
  /** @type {Wm.RGB} */
  _c = [1, 0.52, 0.11]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {number} n @param {boolean} r */
function mc(t, o, s, e, n, r) {
  let c = k(s, e - 0.255, e),
    a = k(s, 0, 0.21),
    l = k(s, e * 0.39, e - 0.245)
  if (r) {
    let f = n % 6,
      m = s * 3.49 + f * 0.54 + (n >= 6 ? Math.PI : 0),
      _ = t.offset(o, D(t, vector33, m), (1.69 - f * 0.121) * a * (1 - c))
    return ((_.y += 0.17 + (4.72 - f * 0.51 - 1.07 * l) * (1 - c)), _)
  }
  let i = ((n + 0.5) * TAU) / 12 + s * 0.76 + l * 0.54,
    d = (1.14 + l * 0.91) * a * (1 - c),
    p = D(t, vector33, i),
    h = t.offset(o, p, d),
    u = 2.92 + l * 0.37
  return ((h.y += u * (1 - c) + 0.17), h)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {Wm.RGB} r @param {number} c @param {number} a */
function S2(t, o, s, e, n, r, c, a) {
  let l = M(e, -n, -0.53 * n, 0.025, 0.24)
  if (!l) return
  let i = clampRef(1 + e / n),
    d = clampRef(1 + (e - 0.183) / n)
  if (d === i) return t.glint(s, 0.23 * c, r, l * 1.24)
  let p = t.v().subVectors(s, o).cross(vector33).setLength(a)
  p.y = Math.abs(a) * 0.46
  /** @type {(position: Wm.Vector, progress: number) => Wm.Vector} */
  let h = (m, _) => m.lerpVectors(o, s, _).addScaledVector(p, 4 * _ * (1 - _))
  ct(t, r, l, 0.089 * c, (m, _) => h(m, d + _ * (i - d)))
  let u = h(t.v(), d),
    f = t.v()
  for (let index = 1; index <= 17; index++) {
    let _ = index / 17
    h(f, d + _ * (i - d))
    let g = Math.sin(Math.PI * (_ - 0.029)) * l
    ;(t.line(u, f, 0.053 * c, r, g * 0.83), t.line(u, f, 0.012 * c, is, g * 1.87), u.copy(f))
  }
  t.glint(f, 0.23 * c, r, l * 1.24)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function Vh(t, o, s, e) {
  let n = e % 2,
    r = s - 0.02 * (e % 3),
    c = M(r, 0, 0.057, 0.32, 0.73)
  if (!c) return
  let a = D(t, vector33, (e * TAU) / 12 + 0.22),
    l = t.v().crossVectors(vector33, a),
    i = n ? X1 : _c,
    d = n ? 1.79 : 1.38,
    p = n ? 0.47 : -0.38,
    h = t.offset(o, a, d).addScaledVector(l, p),
    u = r - 0.157,
    /** @type {(position: Wm.Vector, progress: number) => Wm.Vector} */
    f = (y, V) => {
      if (V <= 0) {
        let S = 1 + V / 0.157
        ;(y.lerpVectors(o, h, S).addScaledVector(l, -0.91 * p * S * (1 - S)), (y.y += 1.86 * S * (1 - S)))
      } else {
        let S = V / 0.391
        ;(y
          .copy(h)
          .addScaledVector(a, (0.86 + n * 0.31) * S)
          .addScaledVector(l, p * (3.4 * S * S - S)),
          (y.y += (n ? 2.92 : 1.25) * S * (1.74 - 0.74 * S)))
      }
      return y
    },
    m = Math.min(0.391, u),
    _ = Math.max(-0.157, u - 0.236),
    g = f(t.v(), m),
    b = f(t.v(), Math.max(_, m - 0.058))
  ;(ct(t, i, c, n ? 0.169 : 0.108, (y, V) => f(y, _ + V * (m - _)), 34),
    ct(t, is, c * 1.34, 0.028, (y, V) => f(y, _ + V * (m - _)), 34),
    gt(t, b, g, 0.084, 5, s * 5 + e, i, is, c),
    t.glint(g, n ? 0.26 : 0.16, is, c))
  let w = M(u, -0.029, 0, 0.026, 0.21)
  ;(t.glint(h, 0.41, i, w),
    t.wave(h, u, 0.49, 0.31, i, 0.89),
    t.burst(h, u, i, 9, 3.9, {
      axis: vector33,
      spread: 0.84,
      gravity: 9,
      life: 0.51,
      seed: e * 59,
    }))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function Sh(t, o, s) {
  if (!(s >= 0.79)) {
    for (let index = 0; index < 12; index++) Vh(t, o, s, index)
    ;(t.burst(o, s, X1, 118, 9.42, {
      lift: 1.24,
      gravity: 8,
      life: 0.76,
    }),
      t.wave(o, s, 2.69, 0.62, _c),
      t.mist(o, s * 1.51, 1.81, X1, 14))
  }
}
/** @type {Wm.Spawn} */
function Lh(t, o) {
  let s = /** @type {number} */ (o.contacts.at(-1)),
    position = o.impactPoint(t, o.contacts.length - 1),
    actor = createActor(113, 'hero', position.x, 0, Math.PI)
  return (r, c) => {
    let clock = r.clock,
      l = o.contacts.findLastIndex((f) => f <= clock),
      i = clock - (o.contacts[l] ?? 0),
      d = l < 0 ? 0 : M(i, 0, 0.027, 0.048, 0.17),
      p = clock - s,
      h = c ? 0.3 : 1,
      progress = clampRef(p / 0.42)
    ;((actor.x = position.x + h * d * (l % 2 ? 0.066 : -0.066)),
      (actor.y = h * (0.52 * M(clock, 0.21, 0.71, s - 0.4, s) + 1.77 * progress * (1 - progress))),
      (actor.z = position.z + h * (0.72 * easeOutCubic(progress) + 0.13 * d)),
      (actor.flash = d * 0.34),
      (actor.opacity = 0.28 * M(clock, 0, 0.19, s + 0.38, r.clip.seconds)),
      l < 0 ? setClip(actor, 'idle_combat', clock, !0) : setClip(actor, 'hit_combat_f', i + 0.04),
      (r.actors[1] = actor))
  }
}
/** @type {(alternate: boolean) => Wm.Firing & {cast: Wm.Cast; view: Wm.Camera; spawnTargets?: Wm.Spawn}} */
function L2(t) {
  let o = t ? [1.73, 1.39, 1.08, 0.68, 0.47, 0.07] : [1.23, 1.67, 1.49, 1.57, 1.32, 0.04]
  return {
    view: {
      turn: t ? -2.57 : -2.08,
      pitch: t ? 0.28 : 0.13,
      distance: t ? 1.25 : 1.19,
      lead: t ? 0.46 : 0.97,
    },
    spawnTargets: t ? void 0 : Lh,
    aim(s, e) {
      return s.set(t ? 0.46 : 0.88, o[e], t ? 0.93 : 2)
    },
    tint: t ? X1 : fc,
    accent: t ? _c : Wn,
    cast(s, e, n) {
      if (s.reduced) return
      let r = s.floor(Ro(s, n, 'caster'), 0.043),
        c = /** @type {number} */ (n.contacts.at(-1)),
        a = s.t - c,
        l = k(s.t, 0, 0.23),
        i = k(a, -0.255, 0),
        d = l * k(a, 0.56, 0.051),
        p = s.t * 0.76,
        { tint, accent } = n
      if (t)
        for (let index = 0; index < 2; index++) {
          let w = index * Math.PI + s.t * 3.49,
            y = (2.12 - 1.83 * i) * l
          ;(s.arc(r, vector33, y, w, 2.74, 0.044, tint, d * (1 - i)),
            s.arc(r, vector33, y * 0.89, w + 0.6, 2.23, 0.019, accent, d * (1 - i)))
        }
      else s.light.disc(r, 2.41 * l, tint, d * 0.81, vt.seal, -p)
      if (i < 1) {
        let b = d * (1 - i),
          w
        for (let index2 = 0; index2 <= 12; index2++) {
          let V = mc(s, r, s.t, c, index2, t)
          if ((w && (!t || index2 % 6) && s.line(w, V, 0.014, accent, b * 0.81), (w = V), index2 === 12)) continue
          let S = s.v().subVectors(V, r).normalize(),
            L = M(s.t - n.hits[index2 % 6], -0.14, -0.021, 0.049, 0.17),
            Z = s.offset(V, S, -0.39 - L * 0.21)
          ;(gt(s, s.offset(V, S, 0.18), Z, 0.121, 4, p + index2, tint, accent, b * (0.79 + L)),
            s.glint(Z, 0.14 + L * 0.33, is, b * (0.66 + L)),
            s.arc(V, S, 0.21 + L * 0.15, index2 + p * 4, 4.32, 0.015, accent, b, 16))
        }
        for (let index3 = 0; index3 < 48; index3++) {
          let V = (index3 * 0.618 + s.t * (1.12 + 0.38 * Math.sin(index3 * 2.44))) % 1,
            S = (1.53 + 0.49 * Math.cos(index3 * 2.4)) * (1 - i),
            L = s.offset(r, D(s, vector33, (index3 * TAU) / 48 + p), S)
          ;((L.y += 0.14 + (1 - V) * 2.52),
            s.light.line(
              L,
              s.offset(L, vector33, 0.31 + 0.19 * Math.cos(index3)),
              0.021,
              index3 % 3 ? accent : is,
              b * Math.sin(Math.PI * V),
            ))
        }
      }
      if (a < 0) return
      if (t) return Sh(s, r, a)
      let f = k(a, 0.38, 0.021),
        m = s.offset(r, vector33, 5.32)
      s.light.line(r, m, 0.61, tint, f * 0.94, vt.shaft, 0, 1)
      let _ = M(a, 0, 0.107, 0.24, 0.69),
        fraction = easeOutCubic(a / 0.55)
      if (_)
        for (let index4 = 0; index4 < 12; index4++) {
          let w = mc(s, r, c - 0.255, c, index4, !1),
            axis = s.v().subVectors(w, r).setY(0).normalize(),
            V = s.v().crossVectors(vector33, axis),
            S = s.offset(r, axis, 0.39 + fraction * 1.81),
            L = s.offset(S, axis, -0.26).addScaledVector(vector33, 0.12),
            Z = s.offset(S, axis, 0.46 * fraction).addScaledVector(vector33, (0.21 + 0.96 * (index4 % 2)) * _)
          gt(s, L, Z, 0.14 * _, 5, a * 8, index4 % 2 ? fc : X1, Wn, _)
          let Q = 0.46 * (1 - fraction)
          ct(s, index4 % 2 ? Wn : fc, _ * 0.93, 0.123, (P, A) => {
            let F = 4 * (1 - A) * A
            P.lerpVectors(r, Z, A)
              .addScaledVector(vector33, Q * F)
              .addScaledVector(V, F * 0.29)
          })
          let j = s
            .offset(r, axis, 0.39 + 2.27 * easeOutCubic(0.13 / 0.55))
            .addScaledVector(vector33, 0.21 + 0.96 * (index4 % 2))
          s.burst(j, a - 0.13, index4 % 2 ? Wn : is, 8, 3.49, {
            axis,
            lift: 0.87,
            spread: 0.55,
            seed: index4 * 57,
            life: 0.51,
          })
        }
      ;(s.light.line(r, m, 0.19, is, f * 1.62),
        s.light.flare(r, 2.86, 0.106, accent, f * 1.51),
        s.wave(r, a, 3.34, 0.57, accent, 1.18),
        s.wave(r, a - 0.109, 2.47, 0.52, tint),
        s.burst(r, a, accent, 179, 10.77, {
          lift: 0.85,
          gravity: 6.4,
          life: 0.76,
        }))
      for (let b = 0; b < 24; b++) {
        let w = D(s, vector33, (b * TAU) / 24),
          y = (2.12 + 0.72 * Math.cos(b * 2.38)) * easeOutCubic(a / 0.58),
          V = s.offset(r, w, y)
        V.y += y * (0.26 + 0.23 * Math.cos(b * 2.06))
        let S = s.v().lerpVectors(r, V, 0.52 + a * 0.44)
        ;(s.light.line(S, V, 0.036, b % 2 ? accent : is, d * 1.6), s.glint(V, 0.13, accent, d))
      }
    },
    projectile(s, e, n, r, c, a, l) {
      let { hits, contacts, accent, tint } = l,
        hit = hits[c],
        f = contacts[c] - hit,
        m = c === hits.length - 1,
        /** @type {Wm.Socket} */ _ = c % 2 ? 'shield' : 'tip',
        g = n[_],
        b = M(r + f, -0.13, -0.014, 0.012, 0.13)
      if (
        (s.glint(r < -f ? s.current[_] : g, 0.32 * a, accent, b * (s.reduced ? 0.48 : 1)),
        s.flash(e, r, a * (m ? 1.57 : 0.88), is),
        s.burst(e, r, tint, 36, 5.92 * a, {
          lift: 0.42,
          life: 0.5,
          seed: c * 19,
        }),
        s.reduced)
      ) {
        s.light.line(g, e, 0.045, tint, M(r, -f, 0, 0.04, 0.19))
        return
      }
      S2(s, g, e, r, f, accent, a, c % 2 ? -0.52 : 0.52)
      let w = s.floor(Ro(s, l, 'caster'), 0.043)
      for (let index = 0; index < 2; index++) {
        let V = mc(s, w, hit, /** @type {number} */ (contacts.at(-1)), c + index * 6, t),
          S = m ? 0 : (index + 1) * Math.min(0.075, (hits[c + 1] - contacts[c]) * 0.31)
        S2(s, V, e, r - S, f, index ? tint : accent, 0.81 * a, index ? 0.66 : -0.66)
      }
    },
  }
}
var z2 = L2(!1),
  Z2 = L2(!0)
/** @type {Wm.RGB} */
var gc = [1, 0.52, 0.13]
/** @type {(impact: Wm.Impact, side: number) => void} */
function En(t, o) {
  let { fx: s, frame, skill, index, origin, size, tint } = t,
    i = s.t - skill.hits[index],
    d = M(i, 0, 0.03, 0.17, 0.49)
  if (!d) return
  let p = o < 0 ? frame.normal : s.v().subVectors(frame.tip, frame.base).normalize(),
    h = D(s, p, 0.24, o),
    u = s.offset(origin, p, -0.17),
    f = s.offset(u, h, 1.71 * i).addScaledVector(p, -0.94 * i)
  f.y += 1.75 * i - 6.2 * i * i
  let m = D(s, h, i * 23)
  ;(St(s, f, m, 0.126, 0.027, gc, d * 1.52), s.light.flare(f, 0.087, 0.087, gc, d * 0.24))
  let _ = s.offset(origin, p, i * 0.43).addScaledVector(vector33, i * 0.73)
  s.veil.flare(_, 0.13 + i * 0.31, 0.12 + i * 0.49, tint, d * 0.41, T.mist, index)
  let g = k(i, 0.14, 0.02) * d
  if (g)
    for (let b of [-1, 1]) {
      let w = s.offset(origin, h, b * 0.38 * size).addScaledVector(p, 0.19 * size)
      s.light.line(origin, w, 0.074 * size, gc, g * 1.21)
    }
}
/** @type {(impact: Wm.Impact, count: number, radius: number, angle: number, axis?: Wm.Vector) => void} */
function Wt(t, o, s, e, axis = t.axis) {
  let { fx: r, point, size, age, tint, accent } = t,
    p = M(age, -0.14, -0.029, 0.061, 0.39)
  if (!p) return
  let h = k(age, -0.15, 0),
    u = s * size * (1.03 - 0.69 * h + 0.98 * easeOutCubic(age / 0.43))
  for (let index = 0; index < o; index++) {
    let m = (index * TAU) / o + e,
      _ = D(r, axis, m),
      g = r.offset(point, _, u),
      b = r.offset(point, _, u * 0.68)
    ;(r.arc(point, axis, u, m, (TAU / o) * 0.69, 0.018 * size, tint, p * 1.3, 17),
      r.light.line(b, g, 0.026 * size, accent, p * 1.84),
      St(r, g, _, 0.163 * size, 0.025 * size, accent, p))
  }
}
/** @type {(impact: Wm.Impact, count: number, push: number, radius: number, angle: number) => void} */
function zo(t, o, s, e, n) {
  let { fx: r, point, axis, bloom, fade, size, tint, accent } = t
  if (!fade) return
  let u = r.offset(point, axis, s * bloom * size)
  for (let index = 0; index < o; index++) {
    let m = D(r, axis, n + (TAU * index) / o, e * size),
      _ = r.offset(point, m, bloom * 0.76).addScaledVector(axis, -0.39 * size),
      g = r.offset(u, m, 0.26)
    ;(r.light.line(_, g, 0.058 * size, tint, fade * 0.93),
      r.light.line(_, g, 0.011 * size, accent, fade * 2.45),
      r.glint(g, 0.119 * size, accent, fade))
  }
}
/** @type {(impact: Wm.Impact, lift: number, width: number) => void} */
function Ze(t, o, s) {
  let { fx: e, point, size, age, bloom, fade, tint, accent } = t
  if (!fade) return
  let p = e.floor(point),
    h = e.offset(point, vector33, o * size * bloom)
  for (let index = 0; index < 4; index++) {
    let f = D(e, vector33, (TAU * index) / 4 + age * 1.34),
      m = e.offset(h, f, 0.27 * size)
    O(e, p, m, f.multiplyScalar(s * size), 0.112 * size, index === 1 ? accent : tint, fade)
  }
  e.burst(point, age, accent, 20, o * 3.2, {
    axis: vector33,
    spread: 0.59,
    life: 0.54,
    gravity: 3.8,
  })
}
var /** @type {Wm.RGB} */ zh = [1, 0.099, 0.035],
  /** @type {Wm.RGB} */
  Qe = [1, 0.63, 0.082],
  /** @type {Wm.RGB} */
  Q2 = [1, 0.28, 0.074],
  /** @type {Wm.RGB} */
  q2 = [1, 0.067, 0.28],
  /** @type {Wm.RGB} */
  Kn = [1, 0.86, 0.59],
  /** @type {Wm.RGB} */
  Yn = [0.22, 0.89, 1]
/** @param {Wm.RGB} t @param {Wm.RGB} o @param {(hit: Wm.Impact) => void} s @param {Wm.Cast} [e] */
function Et(t, o, s, e) {
  return Ot(
    t,
    o,
    (n) => {
      ;(En(n, n.index % 2 ? -1 : 1), s(n))
    },
    e,
    !0,
  )
}
/** @param {Wm.Impact} t @param {number} o @param {number} s */
function a1(t, o, s) {
  let { fx: e, point, size, age, bloom, tint, accent, fade } = t
  if (fade)
    for (let index = 0; index < s; index++) {
      let h = D(e, vector33, (index * TAU) / s + 0.3),
        u = e.offset(point, h, o * size * bloom),
        f = e.offset(point, h, o * 0.4 * size * bloom)
      ;((u.y += 0.34 * Math.sin(index * 2.71) * bloom),
        e.light.line(f, u, 0.093 * size, tint, fade * 0.93),
        St(e, u, h, 0.42 * size, 0.043, accent, fade),
        e.glint(u, 0.17 * size, accent, fade * k(age, 0.48, 0.073)))
    }
}
/** @param {Wm.Impact} t @param {number} o @param {number} s */
function j2(t, o, s) {
  let { fx: e, frame, age, index, size, fade, tint, accent } = t,
    p = e.offset(frame.root, vector33, s),
    h = (index * TAU) / 5 + age * 4.7,
    u = e.offset(vector33, frame.forward, 0.32).normalize()
  ;(e.arc(p, u, o, h, 2.27, 0.034 * size, tint, fade * 1.48, 28),
    e.arc(p, u, o * 0.91, h + 0.78, 1.08, 0.018 * size, accent, fade, 19))
}
var P2 = Et(zh, Qe, (t) => {
    ;(j2(t, 0.78 + t.index * 0.135, 0.76), t.last ? a1(t, 1.24, 8) : zo(t, 2, 0.8, 0.26, t.index * 1.14))
  }),
  T2 = Et(
    [1, 0.056, 0.038],
    Kn,
    (t) => {
      ;(Wt(t, 6, 0.76, 2 * t.age),
        a1(t, 1.28, 12),
        t.fx.wave(t.fx.floor(t.point), t.age - 0.126, 2.21 * t.size, 0.64, t.accent),
        t.fx.mist(t.point, t.age * 1.36, 1.11 * t.size, t.tint, 8))
    },
    (t, o, s) => {
      let { shield, tip } = t.current,
        r = M(t.t, 0.19, 1.15, /** @type {number} */ (s.charge), s.hits[0]),
        c = t.v().lerpVectors(tip, shield, 0.5)
      for (let a of [-1, 1]) {
        let l = t.v(0, a * 0.46 * o, 0.29 * o)
        O(t, shield, tip, l, 0.116, s.tint, r)
      }
      t.glint(c, 0.21 + 0.31 * o, Qe, r)
    },
  ),
  I2 = Et(Q2, Yn, (t) => {
    if (!t.index) return Ze(t, 1.26, 0.33)
    if (!t.last) return zo(t, 2, 0.64, 0.19, t.index * 1.61)
    ;(Wt(t, 3, 1.11, t.age * 2, vector33), Xt(t, 6, 1.37, -0.11, 0.33, 0.77, vector33))
  }),
  C2 = Et([1, 0.16, 0.37], Qe, (t) => {
    Ze(t, 1.13, 0.52)
    let o = t.fx.offset(t.frame.root, vector33, 0.09 + 0.99 * t.bloom)
    t.fx.arc(o, vector33, 0.79 * t.bloom, t.age * 6, 4.76, 0.033, t.accent, t.fade)
  }),
  A2 = Et([0.94, 0.037, 0.142], [0.98, 0.36, 0.12], (t) => {
    j2(t, 0.94 + 0.24 * t.bloom, 0.91 - 0.13 * t.index)
    let point = t.fx.floor(t.point)
    ;(t.fx.light.line(t.point, point, 0.041, t.accent, t.fade),
      t.last &&
        Wt(
          {
            ...t,
            point,
          },
          6,
          1.35,
          -0.75,
          vector33,
        ))
  }),
  R2 = Et(
    [0.085, 0.46, 1],
    [1, 0.61, 0.19],
    (t) => {
      ;(Wt(t, 3 + t.index, 0.67, t.index * 0.72),
        t.last &&
          (zo(t, 5, 1.71, 0.31, t.age * 5),
          $t(t.fx, t.point, t.axis, t.bloom * 0.43, 1.31, 0.87, t.age * 3, 0.083, t.tint, t.fade)))
    },
    (t, o, s) => {
      let e = M(t.t, 0.11, 1.33, /** @type {number} */ (s.charge), s.hits[0])
      for (let n of [t.current.tip, t.current.shield]) {
        let r = t.offset(n, t.current.forward, 0.51)
        for (let index = 0; index < 3; index++) {
          let a = D(t, t.current.forward, t.t * 3 + (index * TAU) / 3, 0.32 - 0.19 * o),
            l = t.offset(r, a, 1)
          ;(t.light.line(n, l, 0.039, s.accent, e), St(t, l, t.current.forward, 0.21, 0.044, s.tint, e))
        }
      }
    },
  ),
  F2 = Et(q2, Yn, (t) => {
    let { fx: o, point, axis, age, bloom, last, tint, accent, fade } = t,
      d = last ? -1 : 1
    ;($t(o, point, axis, 0.63 * bloom, 0.46, 1.42 * d, age * 7 * d, 0.09, tint, fade),
      last && $t(o, point, axis, 0.51 * bloom, -0.46, -1.42, age * 7, 0.068, accent, fade))
  }),
  D2 = Et([1, 0.171, 0.018], Kn, (t) => {
    let { fx: o, point, last, index, age, tint, bloom } = t
    if ((a1(t, 0.89 + index * 0.092, index + 4), last))
      for (let index2 = 0; index2 < 4; index2++) {
        let i = o.offset(point, D(o, vector33, (index2 * TAU) / 4), 0.92 * bloom)
        o.flash(i, age - 0.106 - index2 * 0.033, 0.52, tint)
      }
  }),
  H2 = Et([1, 0.29, 0.034], [0.99, 0.8, 0.24], (t) => {
    let { fx: o, frame, index, age, bloom, fade, tint, last } = t,
      point = o.floor(frame.root, 0.063),
      d = (index * TAU) / 5
    ;(o.arc(point, vector33, 1.53 * bloom, d, TAU / 5, 0.033, tint, fade),
      last
        ? Xt(
            {
              ...t,
              point,
            },
            10,
            1.88,
            0.33,
            0.14,
            age,
            vector33,
          )
        : Wt(t, 3, 0.51, d))
  }),
  B2 = Et([0.038, 0.56, 0.93], Qe, (t) => {
    if (t.last) return zo(t, 4, 1.64, 0.46, 0.71)
    let { fx: o, frame, age, fade, tint } = t,
      c = o.offset(frame.root, frame.forward, -1.41).addScaledVector(vector33, 0.34),
      a = o.offset(o.current.root, vector33, 0.92)
    for (let l of [-1, 1]) {
      let i = D(o, frame.forward, 0, l * (0.61 + age))
      O(o, c, a, i, 0.12, tint, fade)
    }
  }),
  G2 = Et([1, 0.32, 0.109], [1, 0.81, 0.34], (t) => {
    if (!t.last) return Ze(t, 1.42, 0.23)
    ;(zo(t, 3, 0.87, 0.36, 0.45), Wt(t, 4, 0.58, 0.78))
  }),
  U2 = Et([0.97, 0.056, 0.125], Qe, (t) => {
    ;(Ze(t, 1.66, 0.64), a1(t, 0.97, 7))
    let { fx: o, point, age, bloom, fade } = t
    $t(o, o.floor(point), vector33, 0.71 * bloom, 1.9 * bloom, 1.27, age * 3, 0.11, t.tint, fade)
  }),
  O2 = Et([0.91, 0.062, 0.36], [0.58, 0.88, 1], (t) => {
    let { fx: o, point, origin, age, index, tint, last } = t,
      l = D(o, t.axis, (index * TAU) / 4, 0.49)
    ;(O(o, origin, point, l, 0.083, tint, M(age, -0.042, 0.018, 0.07, 0.27)), Wt(t, last ? 5 : 2, 0.67, index * 0.77 + age * 4))
  }),
  W2 = Et([1, 0.23, 0.046], Yn, (t) => {
    let { fx: o, point, age, last, tint, index } = t
    if (!last) return Wt(t, index + 2, 0.66, index)
    let a = D(o, t.axis, 0)
    for (let index2 = 0; index2 < 3; index2++) {
      let i = o.offset(point, a, [0, -0.87, 0.87][index2]),
        d = age - index2 * 0.063,
        p = o.offset(i, vector33, 1.51 * easeOutCubic(d / 0.49)),
        h = M(d, 0, 0.04, 0.079, 0.45)
      ;(o.light.line(i, p, 0.18, tint, h),
        $t(o, i, vector33, 0.36, 1.43 * easeOutCubic(d / 0.42), 0.78, d * 5, 0.086, Yn, h))
    }
  }),
  E2 = Et(Q2, Kn, (t) => {
    ;(zo(t, 2, t.last ? 1.27 : 0.89, 0.34, t.last ? -0.56 : 0.56), t.last && Wt(t, 2, 0.68, -0.56))
  }),
  Y2 = Et(
    [0.99, 0.12, 0.094],
    [1, 0.81, 0.106],
    (t) => {
      if (t.last) return (a1(t, 1.37, 9), Xt(t, 3, 1.34, 0.18, -0.35, t.age * 4))
      Wt(t, 3, 0.44, (t.index * TAU) / 9)
    },
    (t, o, s) => {
      let e = t.t - /** @type {number} */ (s.hits.at(-1)),
        n = M(e, -0.74, -0.12, -0.028, 0.08),
        r = 0.46 - 0.34 * k(e, -0.71, 0)
      for (let index = 0; index < 3; index++) {
        let a = D(t, t.current.normal, (index * TAU) / 3 + 3 * e)
        St(t, t.offset(t.current.shield, a, r), a, 0.19, 0.053, s.accent, n)
      }
    },
  ),
  K2 = Et(q2, Kn, (t) => {
    let o = (t.index * TAU) / 8
    ;(Wt(t, 4, 0.72 - t.index * 0.044, o), t.last && Xt(t, 4, 1.14, -0.28, 0.34, o))
  }),
  J2 = Et([0.74, 0.065, 0.047], Qe, (t) => {
    if (!t.last) return a1(t, 1.11, 5 + t.index)
    let { fx: o, point, age, frame, tint, fade, bloom } = t
    for (let l of [-1, 1]) {
      let i = o.offset(point, D(o, frame.forward, 0), l * 0.41),
        d = o.offset(i, frame.forward, 1.49 * bloom)
      ;(o.light.line(i, d, 0.13, tint, fade), o.wave(d, age - 0.13, 0.91, 0.44, Qe))
    }
  }),
  X2 = Et([1, 0.094, 0.026], [0.95, 0.76, 0.32], (t) => {
    if ((Wt(t, t.index + 2, 0.57 + 0.043 * t.index, t.age * 2 + t.index * 0.83), t.last)) {
      zo(t, 6, 2.04, 0.51, 0.42)
      let { fx: o, point, axis, age, bloom, fade, accent } = t
      for (let index = 1; index <= 3; index++) {
        let i = o.offset(point, axis, index * 0.53 * bloom)
        o.arc(i, axis, (0.59 - index * 0.107) * bloom, age * 5, 5.94, 0.021, accent, fade)
      }
    }
  })

export {
  P2,
  a2,
  T2,
  i2,
  I2,
  z2,
  C2,
  l2,
  A2,
  Z2,
  R2,
  d2,
  F2,
  p2,
  D2,
  h2,
  H2,
  u2,
  B2,
  f2,
  G2,
  m2,
  U2,
  _2,
  O2,
  g2,
  W2,
  w2,
  E2,
  v2,
  Y2,
  y2,
  K2,
  M2,
  J2,
  k2,
  X2,
  V2,
  c2,
  En,
  zo,
  Wt,
  Ze,
}
