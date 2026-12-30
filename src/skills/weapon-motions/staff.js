// 法杖投射物、轨迹、命中节拍和战斗装配。技能前缀为 staff_。
import { defineGetters } from '../../core/exports.ts'
import { createActor, clamp as clampRef, easeOutCubic, setClip, q as TAU } from '../../animation/idle.ts'
import { d as k, e as M, c as T, f as vector33 } from '../../effects/brush-strokes.js'
import { D, O, Ot, Xt, St, $t, ct } from './projectile.js'
import { gt, Ro } from './bow.js'
import { yt } from './shield.js'
import { Ut } from './choreography.js'
import { Ho, as } from './combo.js'

/** @import * as Wm from './contracts.ts' */
var Hc = {}
defineGetters(Hc, {
  details: () => n0,
  icons: () => r0,
  skills: () => A5,
  voice: () => I5,
})
/** @param {{lanes: readonly number[], x: number, z: number, spacing: number, lift: number, push: number, hang: number, drawIn?: number, drop?: boolean}} options */
function Rc({ lanes, x: o, z: s, spacing, lift, push, hang, drawIn = 0, drop = !1 }) {
  let i = lanes.length - 1
  /** @param {Wm.Vector} p @param {number} h */
  function d(p, h) {
    let lane = lanes[h],
      f = drop && h === i ? 0.041 : 1.18
    return p.set(o + lane * spacing, f, s - Math.abs(lane) * 0.32)
  }
  return {
    aim: d,
    /** @param {Wm.Track} p @param {Wm.AimedMotion} h */
    spawnTargets(p, h) {
      let contact = h.contacts[i],
        root = p.sample(h.hits[i]).root,
        m = [0, -1, 1].map((lane, index) => {
          let foot = d(root.clone(), lanes.indexOf(lane)),
            angle = Math.atan2(root.x - foot.x, root.z - foot.z),
            actor = createActor(114 + index, 'hero', foot.x, foot.z, angle),
            times = h.contacts.filter((contact2, index2) => index2 !== i && lane === lanes[index2])
          return {
            unit: actor,
            lane,
            foot,
            times,
          }
        })
      return /** @param {Wm.Preview} _ @param {boolean} g */ (_, g) => {
        let clock = _.clock,
          w = g ? 0.28 : 1,
          y = clock - contact,
          V = k(y, -0.57, -0.084) * k(y, 0.32, 0.021)
        for (let index = 0; index < m.length; index++) {
          let { lane, foot, unit, times } = m[index],
            P = y - 0.036 * Math.abs(lane),
            progress = clampRef(P / hang),
            F = easeOutCubic(progress) * push,
            time = P
          if (P < 0) {
            time = -1
            for (let time2 of times) clock >= time2 && (time = clock - time2)
          }
          ;((unit.x = foot.x + w * lane * (0.73 * F - drawIn * V)),
            (unit.y = w * (4 * progress * (1 - progress) * lift + V * drawIn * 0.69)),
            (unit.z = foot.z + w * (F + 0.14 * M(time, 0, 0.068, 0.088, 0.24))),
            (unit.opacity = 0.34 * M(clock, 0, 0.25, _.clip.seconds - 0.23, _.clip.seconds)),
            (unit.flash = 0.41 * M(time, -0.008, 0.016, 0.043, 0.169)),
            time < 0 ? setClip(unit, 'idle_combat', clock, !0) : setClip(unit, 'hit_combat_f', time),
            (_.actors[index + 1] = unit))
        }
      }
    },
  }
}
var /** @type {Wm.RGB} */ le = [0.4, 0.87, 1],
  /** @type {Wm.RGB} */
  S3 = [0.97, 0.81, 1],
  /** @type {Wm.RGB} */
  Fc = [1, 0.53, 0.12]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {Wm.RGB} r @param {number} c */
function y1(t, o, s, e, n, r, c) {
  if (!c) return
  let a = D(t, s, n)
  t.veil.plane(o, a, t.v().crossVectors(s, a), e, e, r, c, T.seal, 0)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r @param {Wm.RGB} c @param {number} a */
function de(t, o, s, e, n, r, c, a) {
  if (a)
    for (let index = 0; index < r; index++) {
      let i = n + (index * TAU) / r,
        d = t.offset(o, D(t, s, i), e),
        p = Math.min(1.58, 4.7 / r)
      ;(t.arc(o, s, e, i - p, p, 0.023, c, a, 21), t.glint(d, e * 0.15, c, a))
    }
}
var ir = 5.14
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {number} r */
function so(t, o, s, e, n, r, c = 1) {
  if (!e) return
  let a = t.v().subVectors(o, s).normalize(),
    root = Math.sqrt(c),
    i = o
  for (let index = 1; index <= 17; index++) {
    let p = index / 17,
      h = root * Math.sin(Math.PI * p) * (0.11 + 0.105 * Math.sin(index * 2.45 + r)),
      u = t
        .v()
        .lerpVectors(o, s, p)
        .addScaledVector(D(t, a, r + index * 2.22), h)
    if ((t.line(i, u, 0.016 * c, le, e * 1.65), t.line(i, u, 0.083 * c, n, e * 0.46), index === 5 || index === 10)) {
      let f = t.offset(u, D(t, a, index + r), 0.51 * root).addScaledVector(a, -0.28 * root)
      O(t, u, f, t.v(0, -0.12, 0.09), 0.04 * root, le, e)
    }
    i = u
  }
}
var L3 = Ot(
    [0.18, 0.24, 1],
    le,
    (t) => {
      let { fx: o, point, age, size, tint } = t,
        c = o.offset(point, vector33, 2.72)
      y1(o, c, vector33, size * 1.2, age * 2, le, M(age, -0.27, -0.09, 0.05, 0.49) * 0.59)
      for (let index = 0; index < 3; index++) {
        let l = o.offset(c, D(o, vector33, (index * TAU) / 3), size * 0.82)
        so(o, l, point, M(age, -0.041 + index * 0.058, index * 0.058, 0.042 + index * 0.058, 0.26 + index * 0.058), tint, index)
      }
      Xt(t, 8, 1.42, 0.17, 0.16, 0, vector33)
    },
    (t, o, s) => {
      let e = M(t.t, 0.22, 1.23, /** @type {number} */ (s.charge), s.hits[0]),
        { tip, root } = t.current,
        c = t.offset(root, vector33, 2.65)
      ;(de(t, c, vector33, 0.34 + 0.48 * o, 3 * t.t, 3, le, e), so(t, c, tip, e * 0.58, s.tint, t.t * 6))
    },
  ),
  z3 = Ot(
    [0.42, 0.037, 1],
    [1, 0.34, 0.68],
    (t) => {
      let { fx: o, point, age, size, axis, accent, tint, bloom } = t,
        i = M(age, -0.26, -0.085, 0.06, 0.63),
        d = (0.17 + 0.53 * k(age, 0, -0.24) + 1.09 * bloom) * size
      ;(de(o, point, axis, d, -age * 5, 5, accent, i),
        de(o, point, vector33, d * 0.78, age * 7, 3, tint, i),
        Xt(t, 6, 1.37, -0.4, 0.4, 3 * age))
    },
    (t, o, s) => {
      let e = M(t.t, 0.13, 1.65, /** @type {number} */ (s.charge), s.hits[0]),
        n = D(t, vector33, 2 * t.t)
      ;(de(t, t.current.tip, n, 0.24 + o * 0.44, t.t * 4, 4, s.accent, e),
        y1(t, t.floor(t.current.root), vector33, 1.24, t.t, s.tint, e * 0.77))
    },
  ),
  Z3 = Ot([0.055, 0.65, 0.95], [0.92, 1, 0.46], (t) => {
    let { fx: o, point, axis, age, bloom, fade, accent } = t,
      l = D(o, axis, -0.55)
    for (let index = -2; index <= 2; index++) {
      let d = o.offset(point, l, index * (0.34 + 0.13 * bloom)),
        p = D(o, axis, -0.55 + index * 0.53 + age * 2)
      ;(St(o, d, p, bloom * 0.78, 0.074, accent, fade), o.glint(d, 0.15, accent, fade))
    }
  }),
  Q3 = Ot([0.035, 0.46, 1], [0.66, 0.99, 1], (t) => {
    if (!t.last) return Xt(t, 4, 0.83, 0, -0.26, 0.78)
    let { fx: o, axis, point, age, fade, bloom, tint, accent } = t,
      i = o.offset(point, axis, 1.57 * bloom)
    for (let index = 0; index < 3; index++) {
      let p = o.offset(point, axis, (index - 1) * 0.69 * bloom)
      y1(o, p, axis, (0.77 - index * 0.18) * bloom, (index - 1) * age * 3, tint, fade * 0.89)
    }
    o.light.line(point, i, 0.055, accent, fade * 1.3)
  }),
  q3 = Ot([0.84, 0.056, 0.45], [1, 0.62, 0.32], (t) => {
    let { fx: o, point, axis, age, last, size, bloom, tint, fade } = t
    ;($t(o, point, axis, bloom * size * 0.71, -0.63 * size, last ? 1.7 : -0.88, age * 8, 0.121, tint, fade),
      last && Xt(t, 3, 1.24, 0.54, 0.12, -age * 4))
  }),
  j3 = Ot([0.38, 0.025, 1], Fc, (t) => {
    let { fx: o, point, age, index, last, tint, accent, fade, bloom, axis } = t
    if (!last) return de(o, point, axis, 0.58 * bloom, -age * 5 + index, index + 2, tint, fade)
    let p = 0.22 + 1.16 * bloom
    for (let index2 = 0; index2 < 3; index2++) {
      let u = o.offset(vector33, D(o, vector33, (index2 * TAU) / 3), 1.28).normalize()
      de(o, point, u, p, age * 4, 3, index2 ? tint : accent, fade)
    }
    ;(y1(o, o.floor(point), vector33, p * 1.47, -0.68 * age, accent, fade * 0.71), Xt(t, 9, 1.67, 0.31, 0.46, 1.34 * age))
  }),
  P3 = Ot([0.155, 0.32, 1], S3, (t) => {
    let { fx: o, point, tint, frame, last, index, age, fade, bloom } = t,
      d = o.offset(frame.root, vector33, 2.45),
      p = D(o, vector33, index * 2.09, 0.91)
    if ((so(o, d.add(p), point, M(age, -0.051, 0.012, 0.065, 0.29), tint, index), last)) {
      for (let index2 = 0; index2 < 5; index2++) {
        let u = o.offset(point, D(o, vector33, (index2 * TAU) / 5), 1.46 * bloom)
        so(o, point, u.addScaledVector(vector33, 0.28 * fade), fade * 0.71, tint, index2)
      }
      y1(o, o.floor(point), vector33, bloom * 2, age * 0.87, le, fade * 0.71)
    }
  }),
  T3 = Ot([0.94, 0.24, 0.049], [1, 0.79, 0.29], (t) => {
    let { fx: o, point, age, tint, accent } = t,
      c = M(age, -0.19, 0.053, 0.28, 0.92),
      tip = o.current.tip,
      l = M(age, -0.34, -0.08, 0.02, 0.44)
    for (let index = 0; index < 5; index++) {
      let d = D(o, vector33, (index * TAU) / 5 + age * 3),
        p = o.offset(tip, d, 0.42 * l).addScaledVector(vector33, index % 2 ? 0.16 : 0.49)
      ;(O(o, tip, p, d.multiplyScalar(0.23), 0.103, accent, l), St(o, p, vector33, 0.29 * l, 0.067, tint, l))
    }
    for (let index2 = 0; index2 < 6; index2++) {
      let d = (index2 * TAU) / 6 + age,
        p = D(o, vector33, d),
        fraction = easeOutCubic((age + 0.16) / 1.14),
        u = o.offset(point, p, 1.19 * (1 - k(age, 0.32, 0.87)))
      u.y += (index2 % 2 ? 0.47 : -0.16) + 1.23 * fraction
      let f = o.floor(u)
      y1(o, u, p, 0.41, -age, index2 % 2 ? tint : accent, c)
      let m = o.offset(u, vector33, 0.45),
        _ = o.v().crossVectors(vector33, p),
        g = 0.43 * c,
        b = o.offset(point, vector33, 1.81)
      for (let w of [-1, 1]) {
        let y = o.offset(u, _, w * g)
        ;(o.line(f, y, 0.016, accent, c), o.line(y, m, 0.021, tint, c))
      }
      ;(O(o, m, b, o.offset(o.v(0, 0.67, 0), _, 0.46), 0.073, accent, c),
        gt(o, o.offset(m, vector33, -0.16), o.offset(m, vector33, 0.28), 0.092 * c, 4, d * 3, tint, accent, c),
        o.glint(m, 0.16, accent, c))
    }
  }),
  I3 = Ot([0.23, 0.62, 1], S3, (t) => {
    let { fx: o, frame, age, accent, tint } = t,
      c = M(age, -0.18, 0.018, 0.22, 0.82),
      a = o.offset(o.current.root, vector33, 1.39)
    for (let l of [-1, 1]) {
      let i = D(o, frame.forward, 0, l),
        d = M(age, -0.33, -0.05, 0.061, 0.52),
        p = o.offset(o.current.root, i, 0.15),
        h = o.offset(a, i, 0.86)
      ;(O(o, p, h, o.offset(o.v(), i, 0.54), 0.14, tint, d), so(o, h, o.current.tip, d * 0.39, tint, l * age * 7))
      for (let index = 0; index < 6; index++) {
        let f = k(age, -0.19, 0.24),
          angle = (index - 2.5) * 0.51,
          _ = o
            .offset(a, i, (0.41 + 1.14 * f) * Math.cos(angle))
            .addScaledVector(vector33, 1.18 * Math.sin(angle))
            .addScaledVector(frame.forward, -0.38),
          g = o.v().subVectors(_, a).normalize(),
          b = o.offset(_, g, -0.41 * c),
          w = o.offset(_, g, (0.17 + 0.24 * Math.cos(angle)) * c)
        gt(o, b, w, 0.157 * c, 4, angle + age * l * 3.5, tint, accent, c)
        let y = M(age - index * 0.032, 0.095, 0.23, 0.28, 0.59),
          V = o.v().lerpVectors(w, o.current.tip, k(age - index * 0.032, 0.07, 0.49))
        ;(O(o, b, V, o.offset(o.v(), vector33, 0.46 - index * 0.091), 0.103, accent, y), o.glint(V, 0.19, tint, y))
      }
    }
  }),
  C3 = Ot([0.91, 0.095, 0.35], Fc, (t) => {
    let { fx: o, point, age, frame, index, size, bloom, accent, fade } = t,
      d = o.floor(point),
      p = o.offset(d, frame.forward, size * bloom),
      h = o.offset(point, vector33, size * 0.52)
    ;(O(o, d, h, D(o, vector33, age + index * 1.57, size * 0.44), 0.15, accent, fade), t.last && o.wave(p, age - 0.08, 1.36, 0.51, accent))
  }),
  A3 = Ot([0.76, 0.073, 0.93], [0.52, 0.9, 1], (t) => {
    let { fx: o, point, axis, index, fade, bloom, age, tint } = t
    if ((de(o, point, axis, 0.81 * bloom, age * 8, 2 + index, tint, fade), t.last))
      for (let index2 = 0; index2 < 4; index2++) {
        let d = o.offset(point, D(o, axis, (index2 * TAU) / 4 + 0.61), bloom * 0.76)
        o.flash(d, age - 0.13 - index2 * 0.032, 0.37, le)
      }
  }),
  R3 = Ot([0.075, 0.74, 0.55], [0.64, 0.98, 0.28], (t) => {
    let { fx: o, point, axis, index, fade, bloom, age, tint, last } = t,
      d = D(o, axis, (index * TAU) / 6)
    ;($t(o, point, d, 0.38 * bloom, 0.84 * bloom, 1.1, age * 6, 0.076, tint, fade),
      last && $t(o, point, d, 0.57 * bloom, -1.2 * bloom, -1.6, -age * 6, 0.101, t.accent, fade))
  }),
  F3 = Ot([1, 0.125, 0.035], Fc, (t) => {
    let { fx: o, point, index, last, size, age, fade, tint, accent } = t,
      d = o.offset(point, D(o, vector33, index * 1.7), 1.16 * size * easeOutCubic(age / 0.56))
    ;(O(o, point, d, o.v(0, 0.28, 0), 0.13, tint, fade),
      last
        ? (Xt(t, 7, 1.58, 0.12, 0.64, 0.51, vector33), o.mist(point, age * 1.25, 1.43, tint, 9))
        : St(o, point, vector33, size * 0.82, 0.17, accent, fade))
  }),
  D3 = Ot([0.17, 0.15, 0.95], le, (t) => {
    let { fx: o, point, axis, origin, age, last, index, tint } = t,
      i = M(age, -0.033, 0.013, 0.058, 0.31)
    if ((so(o, origin, point, i * 0.84, tint, index), last)) {
      let d = o.offset(point, axis, 1.47)
      for (let p of [-1, 1]) {
        let h = o.offset(d, D(o, axis, 0.48), 0.44 * p)
        so(o, point, h, i, tint, p)
      }
    }
  }),
  H3 = Ot([0.052, 0.57, 0.81], [1, 0.55, 0.88], (t) => {
    let { fx: o, point, frame, size, last, index, age, bloom, fade, tint } = t,
      p = o.floor(point),
      h = D(o, vector33, index * 2.4)
    ;(O(o, point, p, h.multiplyScalar(0.42 * size), 0.12, tint, fade),
      de(o, p, vector33, size * bloom, -age * 3, 2 + index, t.accent, fade),
      last && Xt(t, 5, 1.18, -0.35, 0.29, 0, frame.forward))
  })
var /** @type {Wm.RGB} */ B3 = [0.95, 0.51, 0.083],
  /** @type {Wm.RGB} */
  Ts = [0.47, 0.98, 1],
  /** @type {Wm.RGB} */
  G3 = [0.29, 0.039, 0.71]
/** @type {(draw: (bolt: Wm.StaffBolt) => void, targets?: readonly Wm.Point[]) => Pick<Wm.SourceMotion, "aim" | "projectile">} */
function jo(t, o) {
  return {
    aim: o && ((s, e) => s.fromArray(o[e])),
    projectile(s, point, frame, age, c, a, skill) {
      let { tint, accent, hits, contacts } = skill,
        flight = contacts[c] - hits[c],
        time = age + flight,
        m = c === hits.length - 1,
        wind = M(time, -0.39, -0.07, -0.008, 0.091),
        hand = time < 0 ? s.current.tip : frame.tip,
        axis = s.v().subVectors(point, frame.tip).normalize(),
        power = M(age, -flight, -0.42 * flight, 0.052, 0.29),
        after = M(age, 0, 0.057, 0.137, m ? 0.73 : 0.37)
      if ((s.flash(point, age, a * (m ? 1.09 : 0.84), accent), s.glint(hand, a * 0.29, tint, wind), s.reduced)) {
        s.light.line(frame.tip, point, 0.055 * a, tint, power * 0.61)
        return
      }
      ;(s.burst(point, age, tint, m ? 42 : 17, 5.83 * a, {
        size: a,
        life: 0.67,
        seed: 35 * c,
      }),
        t({
          fx: s,
          point,
          frame,
          age,
          index: c,
          size: a,
          skill,
          wind,
          axis,
          hand,
          time,
          flight,
          power,
          after,
          last: m,
          tint,
          accent,
        }))
    },
  }
}
/** @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {Wm.RGB} r @param {Wm.StaffBolt} t */
function hs(t, o, s, e, n, r, c = 0, a = 0, l = 0) {
  let { fx: i, age, flight, size } = t,
    u = age - l,
    f = M(u, -flight, -0.66 * flight, 0.032, 0.25),
    m = clampRef(1 + u / flight),
    _ = clampRef(1 + (u - 0.19) / flight),
    g = i.v().subVectors(s, o).normalize().cross(e),
    /** @type {(position: Wm.Vector, progress: number) => Wm.Vector} */
    b = (y, V) => {
      let sine = Math.sin(Math.PI * V),
        angle = c + a * TAU * V
      return y
        .lerpVectors(o, s, V)
        .addScaledVector(e, sine * Math.cos(angle))
        .addScaledVector(g, sine * Math.sin(angle))
    },
    w = b(i.v(), m)
  return (
    f &&
      (_ < m && ct(i, r, f, n * size, (y, V) => b(y, _ + V * (m - _)), a ? 54 : 26),
      i.glint(w, n * size * 1.84, r, f)),
    w
  )
}
var U3 = jo((t) => {
    let { fx: o, point, hand, age, wind, tint, accent, time } = t,
      i = o.offset(point, vector33, 2.92),
      d = M(time, -0.48, -0.04, 0.11, 0.38)
    so(o, hand, i, 0.49 * d, tint, time * 6)
    for (let p of [-1, 1]) {
      let h = o.offset(i, o.v(p, 0.17, -0.12), 0.84)
      O(o, hand, h, o.v(p * 0.46, 0.22, -0.11), 0.084, accent, wind * 0.53)
      let u = o.offset(point, o.v(p, 0, -0.26), 0.89),
        f = age - (p === 1 ? 0.059 : 0.109)
      ;(so(o, h, u, M(f, -0.023, 0.017, 0.051, 0.19), tint, p),
        o.wave(u, f, 0.97, 0.31, accent, 0.84),
        o.burst(u, f, accent, 27, 4.3, {
          axis: vector33,
          spread: 0.81,
          life: 0.4,
        }))
    }
  }),
  O3 = jo(
    (t) => {
      let {
          fx: o,
          hand,
          point,
          axis,
          wind,
          power,
          time,
          size,
          after,
          tint,
          accent,
        } = t,
        h = hs(t, hand, point, o.v(0, 0.47, 0), 0.33, tint),
        u = (0.17 + 0.25 * wind + 0.19 * power) * size,
        f = Math.max(wind, power)
      o.light.flare(h, u, u, tint, f * 0.81)
      for (let index = 0; index < 8; index++) {
        let _ = (index * TAU) / 8 + 4 * time,
          g = D(o, axis, _),
          b = o.offset(h, g, u * (1.1 + 0.43 * after)),
          w = o.v().crossVectors(g, axis),
          y = o.offset(b, w, u * 0.53),
          V = o.offset(b, w, -u * 0.39)
        gt(o, V, y, u * 0.2, 4, _, tint, accent, f)
        let S = o.offset(point, g, after * size)
        St(o, S, w, 0.29, 0.047, accent, after)
      }
    },
    [[-0.75, 1.15, 2.55]],
  ),
  W3 = jo(
    (t) => {
      let { fx: o, hand, wind, point, frame, axis, tint, accent, age } = t
      for (let index = -2; index <= 2; index++) {
        let p = Math.abs(index),
          h = o.offset(hand, o.v(0.185, 0, 0), index * wind).addScaledVector(vector33, wind * (0.41 - p * 0.123)),
          u = o.offset(point, o.v(0.61, -0.19 * Math.sign(index), -0.087 * Math.sign(index)), index),
          f = hs(t, h, u, o.v(0.12 * index, 0.69 - p * 0.1, -0.21), 0.086, tint, 0, 0, p * 0.032),
          m = age - p * 0.032,
          axis2 = o.v().subVectors(u, frame.tip).normalize(),
          g = o.offset(f, axis2, -0.42)
        gt(o, g, f, 0.089, 5, m * 7, tint, accent, M(m, -0.37, -0.114, 0.012, 0.133))
        let b = M(m, 0, 0.04, 0.11, 0.46),
          w = o.floor(u)
        ;(O(o, u, w, o.offset(o.v(), axis, 0.21), 0.097, Ts, b),
          o.burst(u, m, Ts, 16, 5, {
            axis: axis2,
            gravity: 3.3,
            life: 0.46,
            seed: index * 17,
          }))
      }
    },
    [[0.03, 1.35, 2.61]],
  ),
  E3 = jo(
    (t) => {
      let {
          fx: o,
          point,
          hand,
          age,
          time,
          axis,
          last,
          power,
          wind,
          tint,
          accent,
        } = t,
        h = hs(t, hand, point, o.v(0, last ? 0 : 0.46, 0), 0.127, tint)
      for (let f of [-1, 1]) {
        let m = o.offset(hand, vector33, f * 0.15),
          _ = o.offset(hand, axis, 0.79),
          g = o.offset(_, vector33, f * 0.43 * (1 - wind))
        o.light.line(m, g, 0.057, accent, wind)
      }
      if (!last) {
        gt(o, o.offset(h, vector33, -0.44), o.offset(h, vector33, 0.44), 0.28, 6, time * 4, tint, Ts, M(time, -0.32, 0, 0.32, 0.91))
        return
      }
      let u = o.offset(h, axis, 1.73 * easeOutCubic(age / 0.26))
      for (let index = -1; index <= 1; index++) {
        let m = o.offset(u, o.v(0.24, 0.12, 0), index * easeOutCubic(age / 0.2))
        o.light.line(hand, m, index ? 0.036 : 0.132, index ? accent : tint, power * 1.16)
      }
    },
    [
      [0.17, 1.33, 2.21],
      [0.17, 1.29, 2.58],
    ],
  ),
  Y3 = jo(
    (t) => {
      let { fx: o, point, hand, time, wind, axis, last, size, tint, accent } = t
      for (let index = 0; index < (last ? 4 : 2); index++) {
        let h = D(o, axis, (index * TAU) / (last ? 4 : 2) + time * 3),
          u = o.offset(hand, h, 0.59 * wind),
          f = index % 2 ? tint : accent
        ;(O(o, u, hand, o.v().crossVectors(axis, h).multiplyScalar(0.34), 0.098, f, wind),
          hs(t, hand, point, h.multiplyScalar(0.47 * size), 0.123, f, 0, last ? 1.08 : -0.35))
      }
    },
    [
      [-0.38, 1.16, 2.52],
      [0.24, 1.33, 2.56],
    ],
  ),
  K3 = {
    ...jo((t) => {
      let { hand, point, axis, last, time, wind, fx: a, index, tint, accent } = t
      for (let index2 = 0; index2 < (last ? 5 : 2); index2++) {
        let h = (index2 * TAU) / (last ? 5 : 2) + index,
          u = D(a, axis, h, last ? 0.57 : 0.32),
          f = a.offset(hand, u, wind),
          m = hs(t, f, point, u, 0.121, index2 ? tint : accent, 0, 0.39),
          _ = a.offset(m, axis, -0.42)
        gt(a, _, m, 0.094, 4, h, G3, accent, M(time, -0.29, -0.048, 0.09, 0.27))
      }
    }),
    ...Rc({
      x: 0.21,
      z: 2.47,
      lanes: [0, -1, 1, 0],
      spacing: 1.24,
      lift: 0.41,
      push: 0.61,
      hang: 0.43,
      drawIn: 0.49,
    }),
  },
  J3 = {
    ...jo((t) => {
      let { fx: o, hand, point, time, age, wind, index, last, tint, accent } = t,
        p = o.offset(point, vector33, last ? ir : 1.15)
      ;(so(o, hand, p, M(time, -0.052, 0.041, 0.118, 0.24), tint, time * 2.8),
        last || so(o, p, point, M(age, -0.046, 0.016, 0.058, 0.23), tint, index))
      let h = o.offset(hand, D(o, vector33, index), wind * 0.81)
      O(o, h, hand, o.v(0, 0.36, 0), 0.088, accent, wind)
    }),
    ...Rc({
      x: 0.24,
      z: 2.1,
      lanes: [1, 0, -1, 0],
      spacing: 1.12,
      lift: 0.21,
      push: 0.25,
      hang: 0.213,
      drop: !0,
    }),
  },
  X3 = jo(
    (t) => {
      let {
          fx: o,
          hand,
          point,
          wind,
          frame,
          index,
          tint,
          accent,
          age,
          after,
          last,
        } = t,
        h = index % 2 ? -1 : 1
      for (let index2 = 0; index2 < 3; index2++) {
        let f = o.offset(hand, vector33, (index2 - 1) * 0.22 * wind),
          m = o.offset(f, frame.forward, -0.64 * wind)
        O(o, m, f, o.v(0.29 * h, 0.04, 0), 0.111, tint, wind)
        let _ = o.offset(point, vector33, (index2 - 1) * 0.17)
        hs(t, f, _, o.v(h * (0.43 - index2 * 0.09), index2 * 0.21, 0), 0.1, index2 ? tint : accent)
        let g = o.floor(_, 0.051).addScaledVector(frame.forward, index2 * 0.41 * easeOutCubic(age / 0.49)),
          b = o.offset(g, vector33, (0.48 + index2 * 0.33) * after)
        O(o, g, b, o.v(0.23 * h, 0.05, 0), last ? 0.193 : 0.104, tint, after)
      }
    },
    [
      [-0.55, 0.91, 0.21],
      [0.29, 1.36, 0.51],
      [0.18, 0.98, 1.42],
      [0.43, 1.16, 2.31],
    ],
  ),
  $3 = jo(
    (t) => {
      let { fx: o, hand, point, wind, time, index, tint, accent, last, age } = t,
        p = (index * TAU) / 3,
        h = D(o, vector33, p, 0.74),
        u = o.offset(hand, h, wind).addScaledVector(vector33, 0.29 * wind),
        f = hs(t, u, point, h, 0.22, tint),
        m = M(time, -0.36, -0.04, 0.089, 0.346),
        _ = last ? 0.41 : 0.21
      o.light.flare(f, _, _, accent, m)
      for (let index2 = 0; index2 < index + 2; index2++) {
        let b = o.offset(f, D(o, vector33, p + (index2 * TAU) / (index + 2) + time * 7), _)
        gt(o, o.offset(b, vector33, -0.15), o.offset(b, vector33, 0.15), 0.068, 4, p, G3, Ts, m)
      }
      if (last)
        for (let index3 = 0; index3 < 2; index3++) {
          let b = Ro(o, t.skill, 'staff', index3),
            w = o.v(index3 ? 0.51 : -0.51, 0.74, 0)
          O(o, b, point, w, 0.174, tint, M(age, -0.21, 0, 0.12, 0.48))
        }
    },
    [
      [-0.73, 1.46, 1.99],
      [0.87, 0.83, 2.27],
      [0.08, 1.24, 3.08],
    ],
  ),
  N3 = jo(
    (t) => {
      let { fx: o, time, index, point, hand, tint, accent, last, axis, wind } = t,
        p = (index * TAU) / 6
      for (let index2 = 0; index2 <= (last ? 5 : 1); index2++) {
        let u = D(o, axis, p + (index2 * TAU) / (last ? 6 : 2)),
          f = o.offset(hand, u, wind * 0.62),
          m = hs(t, f, point, u, 0.091, index2 % 2 ? accent : tint, 0, 0.68),
          _ = o.v().crossVectors(axis, u)
        St(o, f, _, 0.34, 0.071, accent, wind)
        let g = M(time, -0.071, 0.024, 0.106, 0.219)
        O(o, f, m, _.multiplyScalar(0.58), 0.086, tint, g * 0.78)
      }
    },
    [
      [0, 1.15, 0.12],
      [0.03, 1.22, 1.43],
      [-0.24, 1.43, 4.12],
      [0.26, 1.21, 2.41],
      [-0.27, 0.99, 0.66],
      [0.14, 1.22, 0.62],
    ],
  ),
  x3 = jo(
    (t) => {
      let { fx: o, point, index, last, wind, hand, tint, age, flight, time } = t
      for (let index2 = 0; index2 < (last ? 3 : 1); index2++) {
        let h = [0, 1, -1][index2],
          u = o.offset(point, o.v(1, 0, 0), h * 0.94),
          f = o.offset(u, vector33, 3.25).addScaledVector(D(o, vector33, index * 1.64 + index2), 1.06),
          m = age - index2 * 0.064,
          _ = k(m, -flight, 0),
          g = o.v().lerpVectors(f, u, _),
          b = M(m, -0.31, -0.126, 0.053, 0.261),
          w = 0.18 * (last && !index2 ? 1.57 : 1)
        ;(O(o, hand, f, o.v(h * 0.36, 0.44, 0), 0.075, B3, wind * 0.71),
          o.light.line(f, g, w, tint, b * 0.88),
          gt(o, o.offset(g, vector33, -w), o.offset(g, vector33, w), w, 6, time * 4, tint, B3, b),
          index2 && o.wave(u, m, 1.08, 0.52, tint),
          o.mist(u, m * 2.1, 0.84, tint, 5))
      }
    },
    [
      [-0.47, 0.08, 0.81],
      [0.63, 0.08, 1.34],
      [-0.25, 0.08, 2.51],
      [0.58, 0.039, 3.71],
    ],
  ),
  t0 = jo(
    (t) => {
      let { fx: o, index, point, axis, hand, tint, wind, last, age, power } = t,
        p = o.v().lerpVectors(hand, point, 0.58),
        h = D(o, axis, (index * TAU) / 5 + wind, 0.64),
        u = o.offset(p, h, 1 - k(age, -0.09, 0.06))
      if (
        (so(o, hand, u, wind * 0.59, tint, index),
        so(o, u, point, power * 0.78, tint, index + 4),
        index === 3 && hs(t, hand, point, h, 0.097, Ts, 0, 1.26),
        last)
      ) {
        let f = o.offset(point, axis, 1.84 * easeOutCubic(age / 0.32))
        ;(o.light.line(hand, f, 0.093, Ts, power),
          o.burst(f, age, Ts, 32, 5, {
            axis,
            spread: 0.62,
            life: 0.51,
          }))
      }
    },
    [
      [0.28, 1.04, 1.04],
      [0.52, 1.37, 1.32],
      [-0.61, 1.37, 1.74],
      [0.74, 1.21, 2.58],
      [0.31, 1.09, 3.42],
    ],
  ),
  o0 = jo(
    (t) => {
      let { fx: o, frame, point, hand, last, tint, wind, age, index } = t
      for (let index2 = -2; index2 <= 2; index2++) {
        let p = D(o, frame.forward, index2 * 0.31 + index * 0.74),
          h = o.offset(hand, p, wind * 0.51)
        if ((gt(o, hand, h, 0.083, 4, age, tint, Ts, wind), !last && index2)) continue
        let u = o.offset(point, o.v(0.54, -0.13 * Math.sign(index2), 0), index2)
        hs(t, h, u, o.v(index2 * 0.17, 0.61, 0.31), 0.135, tint)
        let f = o.floor(u),
          m = M(age, 0, 0.083, 0.14, 0.44),
          _ = o.v().lerpVectors(u, f, k(age, 0, 0.13))
        gt(o, u, _, 0.11, 5, index2, tint, Ts, m)
      }
    },
    [
      [0.42, 1.02, 1.12],
      [-0.41, 1.18, 1.82],
      [0.26, 1.01, 2.95],
      [0.28, 0.81, 3.42],
      [-0.14, 1.07, 3.93],
    ],
  )
var /** @type {Wm.RGB} */ He = [0.25, 0.043, 0.88],
  /** @type {Wm.RGB} */
  M1 = [0.97, 0.053, 0.55],
  /** @type {Wm.RGB} */
  us = [1, 0.66, 0.18],
  /** @type {Wm.RGB} */
  fs = [0.51, 0.92, 1],
  /** @type {Wm.RGB} */
  Be = [0.085, 0.29, 1]
/** @param {Wm.Fx} t @param {Wm.AimedMotion} o @param {Wm.Vector} s */
function q5(t, o, s) {
  for (let index = 0; index < o.contacts.length - 1; index++) {
    let n = t.t - o.contacts[index],
      r = M(n, 0, 0.068, 0.27, 0.49)
    if (!r) continue
    let c = Ro(t, o, 'staff', index),
      a = D(t, vector33, (index * TAU) / 3, 1.14).addScaledVector(vector33, 0.91),
      /** @type {(position: Wm.Vector, progress: number) => Wm.Vector} */
      l = (p, h) => p.lerpVectors(c, s, h).addScaledVector(a, 4 * h * (1 - h)),
      i = k(n, 0, 0.37),
      d = k(n, 0.21, 0.49)
    ;(ct(t, index % 2 ? M1 : us, r, 0.095, (p, h) => l(p, d + h * (i - d)), 34),
      t.glint(l(t.v(), i), 0.27, us, r))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function j5(t, o, s, e) {
  let n = k(s, -1.42, -0.29),
    r = k(s, -0.25, -0.008),
    c = (0.47 + 0.61 * n) * (1 - 0.89 * r),
    a = t.t * 1.93 + 1.51 * n + 0.69 * r
  for (let index = 0; index < 3; index++) {
    let i = t.offset(vector33, D(t, vector33, (index * TAU) / 3 + 0.24 * t.t), 1.34).normalize(),
      d = c * (0.84 + 0.21 * index),
      p = D(t, i, a),
      h = t.v().crossVectors(i, p)
    t.veil.plane(o, p, h, d, d, index ? He : us, e * 0.46, T.seal, index * t.t)
    for (let index2 = 0; index2 < 4; index2++) {
      let f = a + (index2 * TAU) / 4,
        m = D(t, i, f),
        _ = t.offset(o, m, d * 0.8),
        g = t.offset(o, m, d * 1.25)
      ;(gt(t, _, g, d * 0.089, 4, f, index === 1 ? M1 : He, us, e),
        t.arc(o, i, d, f, 1.41, 0.015, index ? M1 : us, e, 21),
        t.glint(g, 0.131, us, e))
    }
  }
  ;(t.light.flare(o, c * 0.77, c * 0.77, He, 0.84 * e),
    t.glint(o, 0.33 + 0.23 * r, us, e),
    t.illuminate(o, He, e * 1.51))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function P5(t, o, s) {
  let e = M(s, 0, 0.034, 0.21, 0.69)
  if (!e) return
  let fraction = easeOutCubic(s / 0.62)
  for (let index = 0; index < 24; index++) {
    let a = (index + 0.5) / 12 - 1,
      l = D(t, vector33, index * 2.4, Math.sqrt(1 - a * a)).addScaledVector(vector33, a),
      i = fraction * (1.88 + 0.53 * Math.sin(index * 3.14 + 0.48)),
      d = t.offset(o, l, i * (0.58 + 0.28 * fraction)),
      p = t.offset(o, l, i * 1.12)
    ;(gt(t, d, p, 0.067, 4, s * 5 + index, index % 3 ? He : M1, us, e),
      t.light.line(o, d, 0.041, M1, e * 0.64),
      index % 4 === 0 && t.glint(p, 0.18, us, e))
  }
  let r = t.floor(o)
  ;(t.burst(o, s, us, 102, 8.53, {
    gravity: 3.3,
    life: 0.72,
  }),
    t.wave(r, s, 3.14, 0.65, M1),
    t.mist(r, s * 1.62, 1.97, He, 14))
}

// ── 法杖射击配置与技能索引。
var s0 = {
  /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
  cast(t, o, s) {
    if (t.reduced) return
    let e = /** @type {number} */ (s.contacts.at(-1)),
      n = t.t - e,
      r = Ro(t, s, 'staff')
    r.y += 0.76 * k(n, 0, -0.54)
    let c = M(n, -1.81, -1.34, -0.071, 0.083)
    ;(c && (q5(t, s, r), j5(t, r, n, c)), P5(t, r, n))
  },
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function Dc(t, o, s, e, n, r) {
  if (e <= 0 || e >= 1) return
  let c = n * Math.sin(Math.PI * e)
  t.glint(t.v().lerpVectors(o, s, e), r, fs, c)
}
/** @param {Wm.Fx} t @param {Wm.AimedMotion} o @param {number} s */
function T5(t, o, s) {
  let e = t.t - s,
    n = M(e, -1.47, -1.21, -0.05, 0.26)
  if (!n) return
  let r = t.current,
    from = t.offset(r.chest, vector33, 0.115).addScaledVector(r.forward, -0.125),
    a = t.offset(r.root, vector33, 1.45).addScaledVector(r.forward, -0.26)
  a.lerp(from, 1 - k(t.t, 0.25, 0.81))
  let l = k(e, -1.41, -0.18),
    i = k(e, -0.09, 0.24)
  for (let d of [-1, 1]) {
    let p = t.t - (d > 0 ? 0.027 : 0),
      h = k(p, 0.096, 0.429),
      u = k(p, 0.216, 0.638),
      f = 4 * u * (1 - u),
      m = D(t, r.forward, 0, d),
      _ = t.offset(a, m, 0.57 * h).addScaledVector(vector33, (0.21 + 0.63 * l) * h + 0.16 * f),
      g = t
        .offset(_, m, (0.51 + 0.49 * l) * u)
        .addScaledVector(vector33, (0.64 - i) * u - 0.18 * f)
        .addScaledVector(r.forward, -0.28 * f)
    ;(gt(t, from, _, 0.083 * h, 5, e, Be, fs, n * h),
      gt(t, _, g, 0.116 * u, 5, -e, Be, fs, n * u),
      Dc(t, from, _, k(p, 0.13, 0.381), n, 0.144),
      Dc(t, _, g, k(p, 0.321, 0.651), n, 0.167))
    for (let index = 0; index < 8; index++) {
      let w = index / 7,
        y = k(p + 0.235 * w, 0.509, 0.821)
      if (!y) continue
      let V = 4 * y * (1 - y),
        S = t.v().lerpVectors(g, _, w),
        L = t.offset(S, m, (0.91 - 0.41 * w) * (1 - i) * y)
      L.addScaledVector(vector33, (0.71 - 1.89 * w - i * 0.86) * y - 0.25 * V).addScaledVector(
        r.forward,
        (-0.47 + 0.61 * w) * y - 0.22 * V,
      )
      let Z = n * y
      if ((gt(t, S, L, (0.119 - 0.041 * w) * y, 4, w + e, index % 2 ? He : Be, fs, Z), index % 2 === 0)) {
        let Q = k(y, 0.36, 1)
        ;(O(t, from, L, t.v(0, 0.44 * y, 0.12 * y), 0.082, fs, Z * 0.54 * Q), Dc(t, S, L, Q, Z * 0.83, 0.114))
      }
    }
    so(t, g, r.tip, 0.57 * n * k(p, 0.42, 0.692), o.tint, d * t.t * 5)
  }
}
var e0 = {
  overhead: !0,
  /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
  cast(t, o, s) {
    if (t.reduced) return
    let e = /** @type {number} */ (s.contacts.at(-1)),
      n = t.t - e
    T5(t, s, /** @type {number} */ (s.hits.at(-1)))
    let r = M(n, -0.76, -0.4, 0.076, 0.31)
    if (!r) return
    let c = Ro(t, s, 'staff'),
      a = t.offset(c, vector33, ir),
      l = 1.53 * (1 - 0.44 * k(n, -0.22, 0.051))
    t.veil.disc(a, l, Be, r, T.seal, n * 1.81)
    let i = M(n, -0.055, 0, 0.055, 0.24)
    if (i) {
      let d = t.v().subVectors(t.current.root, c).setY(0).normalize(),
        p = t.offset(c, vector33, 1.84).addScaledVector(d, 0.69)
      ;(so(t, a, p, i * 1.91, Be, 0.37 + n * 4.6, 3.65),
        t.glint(a, 0.53, fs, i),
        t.glint(p, 1.16, fs, i * 1.27),
        t.light.flare(p, 1.46, 1.46, Be, i * 0.86),
        t.illuminate(p, fs, i * 5.3))
    }
    for (let index = 0; index < 4; index++) {
      let p = (index * TAU) / 4 + 0.36,
        h = t.offset(a, D(t, vector33, p + 0.31), l * 0.88),
        u = t.offset(c, D(t, vector33, p), 1.89 * easeOutCubic((n + 0.028) / 0.24)),
        f = M(n - 0.025 * (index % 2), -0.101, -0.012, 0.078, 0.27)
      ;(so(t, h, u, f * 1.03, Be, index + 0.17, 1.53), t.glint(u, 0.35, fs, f))
    }
    t.burst(c, n, fs, 130, 9.32, {
      axis: vector33,
      spread: 1.3,
      life: 0.46,
    })
  },
}
var n0 = {
  staff_skill_01_01_sequence: {
    role: 'Charged area attack',
    cooldown: 6.2,
    range: 12,
    description: 'Hold to gather lightning. Release over a crowded path to strike three nearby spots.',
  },
  staff_skill_02_01_sequence: {
    role: '蓄力爆发',
    cooldown: 6.8,
    range: 11,
    description: 'Build a large orb and release it toward a slow target. It explodes on impact.',
  },
  staff_skill_03: {
    role: 'Spread cast',
    cooldown: 2.8,
    range: 8,
    description: 'Send five bolts in a fan to catch a group before it reaches you.',
  },
  staff_skill_04: {
    role: 'Piercing cast',
    cooldown: 4.2,
    range: 14,
    description: 'Follow an opening burst with a beam that cuts through enemies lined up behind the target.',
  },
  staff_skill_05: {
    role: 'Quick combo',
    cooldown: 3.4,
    range: 10,
    description: 'Open with a burst of magic and follow with a spiral when the target stops dodging.',
  },
  staff_ultimate_attack_all: {
    role: '终结技',
    cooldown: 0,
    range: 13,
    description:
      'Interrupt a cast with three spells. Each feeds a rotating sphere that shatters around the group on the fourth cast.',
  },
  staff_ultimate_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 13,
    description:
      'Unfold wings through three casts. The fourth brings lightning down in a wide circle to cover your landing.',
  },
  staff_buff: {
    role: 'Spell boost',
    cooldown: 12,
    range: 0,
    description: 'Gather power for your next spells before committing to a long cast.',
  },
  staff_buff_air: {
    role: 'Aerial boost',
    cooldown: 12,
    range: 0,
    description: 'Strengthen your spells while airborne so you can start casting as soon as you land.',
  },
  staff_combo_attack_01_all: {
    role: 'Advancing burst',
    cooldown: 4.1,
    range: 10,
    description: 'Step forward through four bursts to keep a retreating enemy within reach.',
  },
  staff_combo_attack_02_all: {
    role: 'Orb combo',
    cooldown: 4.8,
    range: 10,
    description: 'Launch a tight series of orbs. Let the last one burst as enemies converge on your target.',
  },
  staff_combo_attack_03_all: {
    role: 'Sustained casting',
    cooldown: 6,
    range: 12,
    description: 'Send six waves of magic from shifting angles to pressure one enemy through a long opening.',
  },
  staff_combo_attack_04_all: {
    role: 'Bombardment',
    cooldown: 7.2,
    range: 14,
    description: 'Space out four casts and finish with falling strikes to cover the ground ahead.',
  },
  staff_combo_attack_05_all: {
    role: 'Piercing combo',
    cooldown: 5.8,
    range: 13,
    description: 'Advance behind three bursts, then follow with a spiral and a beam through the back row.',
  },
  staff_combo_attack_air_all: {
    role: 'Aerial volley',
    cooldown: 5.2,
    range: 11,
    description: 'Close from above with five casts and spread the last bolts over a group.',
  },
}
/** @type {Wm.IconTable} */
var r0 = {
  staff_skill_01_01_sequence: [
    'frost',
    ['cloud', 137, 73, 0.94],
    yt(
      'light',
      'M62 64 4 175 39 164 6 238 72 136 44 143ZM184 54 233 141 219 141 246 217 183 122 199 125Z',
      'M55 92 20 163 34 157ZM195 79 209 131 222 134Z',
    ),
    ['bolt', 177, 152, 0.53, 12],
    ['staff', 89, 169, 0.82, -16],
    ['bolt', 121, 141, 0.77, 6],
    ['star', 75, 120, 0.44],
  ],
  staff_skill_02_01_sequence: [
    'plum',
    ['halo', 139, 103, 0.76, 35],
    ['palm', 96, 188, 0.77, 60],
    yt(
      'gold',
      'M21 142Q0 58 112 8L62 43 86 55Q48 62 21 142ZM149 232Q220 205 232 103L249 130 237 192 221 182Z',
      'M24 113Q26 67 70 40L42 73ZM189 209 222 156 218 175Z',
    ),
    ['planet', 141, 93, 0.71],
    ['star', 108, 65, 0.56],
  ],
  staff_skill_03: [
    'tide',
    ['rush', 105, 120, 1, -69],
    yt(
      'silver',
      'M112 200 59 59 110 107ZM164 188 160 85 228 33Z',
      'M68 73 96 107 109 173ZM173 85 219 46 172 123Z',
    ),
    ['comet', 57, 110, 0.58, 112],
    ['comet', 190, 132, 0.61, 183],
    ['comet', 136, 108, 0.86, 150],
  ],
  staff_skill_04: [
    'sky',
    ['rush', 120, 151, 1.24, -23],
    ['bolt', 164, 116, 0.77, 41],
    yt(
      'gold',
      'M98 161 254 18 143 149 231 97 183 151 245 144 114 187Z',
      'M115 155 223 55 145 146ZM141 165 205 122 163 159Z',
    ),
    ['staff', 89, 159, 0.76, 52],
    ['star', 133, 129, 0.59],
  ],
  staff_skill_05: [
    'rose',
    ['swirl', 124, 131, 1.08, 26],
    ['staff', 117, 131, 0.85, 32],
    yt(
      'gold',
      'M13 163C65 284 235 231 220 84 289 178 148 280 124 241L119 255Q28 245 13 163Z',
      'M31 203Q107 271 194 204 115 289 31 203Z',
    ),
    ['ring', 124, 156, 0.77, -19],
    ['star', 145, 75, 0.41],
  ],
  staff_ultimate_attack_all: [
    'dusk',
    ['eclipse', 128, 128, 1.08],
    ['halo', 128, 128, 0.95, 31],
    ['planet', 128, 128, 0.84],
    ['ring', 126, 128, 0.87, 61],
    yt(
      'gold',
      'M101 57 128 9 154 57 128 91ZM26 138 60 162 47 209 6 178ZM190 154 231 134 251 177 210 210Z',
      'M128 19V73L110 52ZM29 146 40 192 15 177ZM230 145 211 193 198 157Z',
    ),
    ['star', 93, 82, 0.42],
  ],
  staff_ultimate_attack_air_all: [
    'frost',
    ['wing', 128, 137, 0.99],
    yt(
      'silver',
      'M4 35Q82 79 98 123L69 111 80 157 27 116 64 125ZM252 35Q178 70 161 124L195 112 177 157 233 116 192 125Z',
      'M20 53 73 107 51 98ZM234 54 208 97 186 104Z',
    ),
    ['bolt', 71, 149, 0.49, 37],
    ['bolt', 182, 149, 0.49, -37, -1],
    ['bolt', 130, 125, 0.86, -21],
    ['ground', 127, 224, 0.71],
  ],
  staff_buff: [
    'sun',
    ['halo', 128, 116, 0.89, 12],
    ['flame', 129, 129, 1.02],
    ['staff', 128, 133, 0.84],
    yt(
      'gold',
      'M34 142 90 177 112 142 132 182 170 150 178 185 223 127 195 215Q126 241 56 210Z',
      'M46 158 85 180 104 204 62 194ZM154 213 205 164 186 201Z',
    ),
    ['star', 128, 85, 0.44],
  ],
  staff_buff_air: [
    'tide',
    ['wing', 127, 144, 1.01, 4],
    ['plume', 124, 137, 0.88, 8],
    yt(
      'silver',
      'M13 156 76 181 106 233 31 197 56 197ZM242 156 179 181 149 233 224 197 199 197Z',
      'M24 164 73 188 83 202ZM230 164 183 188 172 202Z',
    ),
    ['crystal', 124, 103, 0.61, -8],
    ['star', 113, 56, 0.47],
  ],
  staff_combo_attack_01_all: [
    'blood',
    ['rush', 114, 132, 1.11, -16],
    ['impact', 196, 74, 0.52],
    yt(
      'gold',
      'M6 247Q146 203 237 71L174 188 147 188 105 232 108 214ZM36 110Q91 47 155 44L119 63Z',
      'M81 221 184 155 152 184Z',
    ),
    ['staff', 77, 141, 0.92, 23],
    ['comet', 151, 95, 0.7, -149],
  ],
  staff_combo_attack_02_all: [
    'plum',
    ['eclipse', 131, 129, 0.93],
    yt(
      'light',
      'M42 114Q50 189 122 216L49 190 49 172 23 164ZM131 46 76 72 157 62 126 86ZM207 67Q237 156 149 206L225 169 213 149 246 122Z',
      'M48 157 85 198 55 181ZM219 112 199 163 220 142Z',
    ),
    ['planet', 68, 87, 0.43, 13],
    ['planet', 187, 72, 0.46, 61],
    ['planet', 128, 160, 0.76],
    ['star', 108, 137, 0.41],
  ],
  staff_combo_attack_03_all: [
    'jade',
    ['swirl', 128, 128, 1.04, 52],
    ['crystal', 110, 125, 0.85, 21],
    ['ring', 127, 129, 0.89, 42],
    yt(
      'gold',
      'M11 45C42 197 253 231 239 122L251 158Q255 227 91 206L58 170 59 194Z',
      'M44 129 78 165 98 191ZM130 204 213 198 182 208Z',
    ),
    ['ring', 104, 151, 0.72, -28],
    ['star', 141, 53, 0.42],
  ],
  staff_combo_attack_04_all: [
    'ember',
    ['flame', 129, 91, 1.02, 41],
    yt(
      'light',
      'M3 79 76 99 99 166 32 162 38 135ZM164 39 226 66 189 104 235 129 167 119 188 78Z',
      'M12 98 53 120 83 145ZM185 57 215 68 198 76Z',
    ),
    ['comet', 55, 60, 0.46, 12],
    ['comet', 116, 121, 0.97, 8],
    ['comet', 213, 155, 0.49, 7],
    ['ground', 92, 222, 0.81],
  ],
  staff_combo_attack_05_all: [
    'dusk',
    ['palm', 68, 172, 0.71, 40],
    ['bolt', 148, 105, 0.87, 24],
    ['bolt', 173, 132, 0.69, 37],
    yt(
      'gold',
      'M49 193 108 206 57 218 76 239 9 197ZM246 132 220 210 171 218 138 248 156 194Z',
      'M36 197 80 208 58 213ZM227 163 211 201 165 204Z',
    ),
    ['star', 100, 145, 0.53],
  ],
  staff_combo_attack_air_all: [
    'sky',
    ['plume', 102, 98, 0.83, -51],
    ['hero', 110, 102, 0.68, 32],
    ['staff', 167, 130, 0.77, 157],
    yt(
      'light',
      'M31 115 87 152 57 156 132 220 40 181ZM187 18 161 116 178 85 191 117 235 32Z',
      'M44 145 77 179 54 171ZM194 33 182 69 190 88Z',
    ),
    ['ring', 128, 177, 0.84, 16],
    ['star', 181, 175, 0.49],
  ],
}
var I5 = {
    pitch: 0.84,
    edge: 'surge',
    hit: 'sk_trinity_split',
    swing: 'sk_trinity_charge',
    shot: 'spark',
  },
  /** @type {Wm.Camera & Wm.Kit & Wm.Palette} */
C5 = {
    tint: [0.48, 0.067, 1],
    accent: [0.98, 0.39, 0.99],
    source: 'staff',
    turn: -1.71,
    pitch: 0.15,
    distance: 1.34,
    lead: 0.52,
  },
  /** @type {Wm.Motion[]} */
  A5 = Ut(C5, [
    {
      ...L3,
      ...U3,
      clip: 'staff_skill_01_01_sequence',
      label: 'Gathering storm',
      style: 'storm',
      hits: [1.965],
      charge: 1.656,
    },
    {
      ...z3,
      ...O3,
      clip: 'staff_skill_02_01_sequence',
      label: 'Charged orb',
      reaction: {
        lift: 0.33,
        push: 0.72,
      },
      style: 'nova',
      hits: [2.266],
      charge: 2.075,
    },
    {
      ...Z3,
      ...W3,
      clip: 'staff_skill_03',
      label: 'Magic bolts',
      style: 'volley',
      hits: [0.453],
    },
    {
      ...Q3,
      ...E3,
      clip: 'staff_skill_04',
      label: 'Piercing beam',
      style: 'lance',
      hits: [0.55, 1.49],
    },
    {
      ...q3,
      ...Y3,
      clip: 'staff_skill_05',
      label: 'Spiral cast',
      style: 'flare',
      hits: [0.389, 1.36],
    },
    {
      ...j3,
      ...K3,
      ...s0,
      view: {
        turn: -1.8,
        pitch: 0.23,
        distance: 1.67,
        lead: 1.59,
        center: {
          x: 0.35,
          y: 1.37,
          z: 1.59,
        },
      },
      clip: 'staff_ultimate_attack_all',
      label: 'Orb collapse',
      style: 'nova',
      hits: [0.42, 0.769, 1.136, 1.57],
    },
    {
      ...P3,
      ...J3,
      ...e0,
      view: {
        turn: -1.86,
        pitch: 0.19,
        distance: 1.72,
        lead: 0.86,
        center: {
          x: 0,
          y: 1.77,
          z: 0.86,
        },
      },
      clip: 'staff_ultimate_attack_air_all',
      label: 'Lightning wings',
      style: 'storm',
      hits: [0.42, 0.769, 1.136, 1.57],
    },
    {
      ...T3,
      view: {
        turn: -0.64,
        pitch: 0.12,
        distance: 1.36,
        lead: 0,
        center: {
          x: 0,
          y: 1.68,
          z: 0,
        },
      },
      clip: 'staff_buff',
      label: 'Power boost',
      style: 'rally',
      hits: [0.35],
    },
    {
      ...I3,
      view: {
        turn: -0.95,
        pitch: 0.071,
        distance: 1.39,
        lead: 0,
      },
      clip: 'staff_buff_air',
      label: 'Air boost',
      style: 'rally',
      hits: [0.35],
    },
    {
      ...C3,
      ...X3,
      clip: 'staff_combo_attack_01_all',
      label: 'Burst chain',
      style: 'barrage',
      hits: [0.167, 0.533, 1.2, 1.7],
    },
    {
      ...A3,
      ...$3,
      clip: 'staff_combo_attack_02_all',
      label: 'Orb flurry',
      style: 'nova',
      hits: [0.7, 1.2, 1.617],
    },
    {
      ...R3,
      ...N3,
      clip: 'staff_combo_attack_03_all',
      label: 'Spiral chain',
      style: 'flare',
      hits: [0.25, 0.6, 1.35, 2.367, 3.067, 3.417],
    },
    {
      ...F3,
      ...x3,
      clip: 'staff_combo_attack_04_all',
      label: 'Meteor volley',
      style: 'storm',
      hits: [0.883, 1.267, 2.167, 3.35],
    },
    {
      ...D3,
      ...t0,
      clip: 'staff_combo_attack_05_all',
      label: 'Arc barrage',
      style: 'lance',
      hits: [0.5, 0.833, 1.317, 2.517, 2.95],
    },
    {
      ...H3,
      ...o0,
      clip: 'staff_combo_attack_air_all',
      label: 'Air cast',
      style: 'volley',
      hits: [0.55, 0.867, 1.267, 1.667, 2.167],
    },
  ])

// ── 法杖战斗装配与各招的威力。
var Po = Ho(Hc, 'staff_')
/** @param {string} t @param {number} o @param {string} t @param {number} o @param {Wm.Tuning} [s] */
function c0(t, o, s) {
  let e = Po(t, [o], {
    ...s,
    strafe: 1.6,
    redraw: 0.6,
  })
  return {
    ...e,
    strafeUntil: e.skill.charge,
  }
}
var Tv = {
    id: 'staff',
    name: '法杖',
    speed: 5.8,
    range: 23,
    ranged: !0,
    moves: {
      attack: Po('combo_attack_01_all', [24, 25, 27, 40], {
        description: 'Fire four bursts while moving to keep the target in reach.',
        cooldown: 0,
        strafe: 3.2,
        steps: [0, 0.44, 0.96, 1.46],
        air: Po('combo_attack_air_all', [24, 25, 26, 27, 43], {
          strafe: 3,
          steps: [0, 0.83, 1.58, 2.08],
          description: 'Fire five bursts from the air and spread the last bolts in a fan.',
        }),
      }),
      arc: Po('skill_03', [75], {
        strafe: 2.9,
        description: 'Fire five bolts in a fan while moving. They land as one hit.',
      }),
      sky: Po('skill_05', [49, 71], {
        retreat: 2.2,
      }),
      lastLight: Po('skill_04', [42, 95], {
        strain: 0.15,
        description: 'Follow an opening burst with a concentrated beam.',
      }),
      undertow: c0('skill_01_01_sequence', 186, {
        strain: 0.25,
        role: 'Charged attack',
        description: 'Move while gathering lightning, then strike the target in one burst.',
      }),
      ult: Po('ultimate_attack_all', [39, 42, 44, 140], {
        description: 'Feed three spells into a rotating sphere. The fourth cast shatters it over the target.',
        air: Po('ultimate_attack_air_all', [41, 43, 45, 141]),
      }),
    },
  },
  Iv = [
    c0('skill_02_01_sequence', 203, {
      strain: 0.28,
    }),
    Po('combo_attack_02_all', [44, 48, 79], {
      strafe: 2.3,
      description: 'Move while firing three orbs. The last bursts on impact.',
    }),
    Po('combo_attack_03_all', [31, 33, 35, 35, 39, 69], {
      strafe: 3.2,
    }),
    Po('combo_attack_04_all', [48, 49, 54, 112], {
      strain: 0.22,
    }),
    Po('combo_attack_05_all', [34, 35, 35, 42, 82], {
      strafe: 1.6,
      description: 'Move through three bursts, then follow with a spiral and a beam.',
    }),
    as(Po),
  ]

export { Tv, Iv, r0 }
