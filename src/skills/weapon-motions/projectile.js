// 弹道几何与光效。Ot 处理落点，Qt 处理发射到接触之间的飞行，dt 绘制拖尾。
import { g as vector322, f as vector33, c as T, a as vt, e as M, d as k } from '../../effects/brush-strokes.js'
import { q as TAU, easeOutCubic, clamp as clampRef, createActor, setClip } from '../../animation/idle.ts'

/** @import * as Wm from './contracts.ts' */
/** @type {(fx: Wm.Fx, axis: Wm.Vector, angle: number, length?: number) => Wm.Vector} */
function D(t, o, angle, e = 1) {
  let n = t
      .v()
      .crossVectors(o, Math.abs(o.y) > 0.98 ? vector322 : vector33)
      .normalize(),
    r = t.v().crossVectors(o, n)
  return n.multiplyScalar(e * Math.cos(angle)).addScaledVector(r, e * Math.sin(angle))
}
/** @type {(fx: Wm.Fx, tint: Wm.RGB, power: number, width: number, curve: Wm.Curve, segments?: number) => void} */
function ct(t, o, s, e, n, r = 22) {
  if (s < 0.002 || t.reduced) return
  let c = t.v(),
    a = t.v(),
    l = t.v(),
    i = t.v(),
    d = t.v(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = t.v()
  ;(n(a, 0), c.copy(a))
  for (let index = 0; index <= r; index++) {
    let g = index / r
    index < r && n(l, (index + 1) / r)
    let b = Math.sin(Math.PI * g) ** 0.76
    ;(d
      .subVectors(l, c)
      .cross(i.subVectors(t.light.eye, a))
      .setLength(e * b),
      d.dot(p) < 0 && d.negate(),
      p.copy(d),
      f.subVectors(a, d),
      m.addVectors(a, d),
      index && t.veil.quad(h, f, m, u, o, s, T.silk, (index - 1) / r, g),
      c.copy(a),
      a.copy(l))
    let w = h,
      y = u
    ;((h = f), (u = m), (f = w), (m = y))
  }
}
/** @type {(fx: Wm.Fx, start: Wm.Vector, end: Wm.Vector, offset: Wm.Vector, width: number, tint: Wm.RGB, power: number) => void} */
function O(t, o, s, e, n, r, c) {
  ct(t, r, c, n, (a, l) => a.lerpVectors(o, s, l).addScaledVector(e, 4 * l * (1 - l)))
}
/** @type {(fx: Wm.Fx, origin: Wm.Vector, axis: Wm.Vector, length: number, width: number, tint: Wm.RGB, power: number) => void} */
function St(t, o, s, e, n, r, c) {
  let a = t.offset(o, s, -e * 0.5),
    l = t.offset(o, s, e * 0.5),
    i = t.v().subVectors(t.light.eye, o).cross(s).setLength(n),
    d = t.offset(o, s, -0.13 * e),
    p = t.offset(d, i, -1),
    h = t.offset(d, i, 1)
  ;(t.light.quad(a, p, l, h, r, c * 1.12, vt.flare),
    t.line(p, l, n * 0.22, r, c),
    t.line(a, h, n * 0.11, r, c * 0.7))
}
/** @type {(hit: Wm.Impact, count: number, scale: number, bend: number, push: number, angle?: number, axis?: Wm.Vector) => void} */
function Xt(t, o, s, e, n, r = 0, axis = t.axis) {
  let { fx: a, point, tint, accent, bloom, fade, size } = t
  if (!fade) return
  let f = bloom * s * size
  for (let index = 0; index < o; index++) {
    let _ = (index * TAU) / o + r,
      g = D(a, axis, _),
      b = a.offset(point, g, f).addScaledVector(axis, size * n * bloom),
      w = a.offset(point, g, 0.14 * f),
      y = a
        .v()
        .crossVectors(g, axis)
        .multiplyScalar(e * f)
    ;(O(a, w, b, y, 0.095 * size, index % 3 ? tint : accent, 0.93 * fade), St(a, b, g, 0.18 * size, 0.025 * size, accent, 0.92 * fade))
  }
}
/** @type {(fx: Wm.Fx, start: Wm.Vector, axis: Wm.Vector, radius: number, length: number, turns: number, angle: number, width: number, tint: Wm.RGB, opacity: number) => void} */
function $t(t, o, s, e, n, r, c, a, l, i) {
  let d = D(t, s, c, e),
    p = t.v().crossVectors(s, d)
  ct(
    t,
    l,
    i,
    a,
    (h, u) => {
      let angle = r * TAU * u,
        m = 0.55 + 0.52 * Math.sin(Math.PI * u)
      h.copy(o)
        .addScaledVector(s, n * u)
        .addScaledVector(d, m * Math.cos(angle))
        .addScaledVector(p, m * Math.sin(angle))
    },
    Math.ceil(24 + 32 * Math.abs(r)),
  )
}
/** @type {(tint: Wm.RGB, accent: Wm.RGB, impact: (hit: Wm.Impact) => void, cast?: Wm.Cast, alternating?: boolean) => Wm.Explosion} */
function Ot(tint, accent, s, e, n = !1) {
  return {
    tint,
    accent,
    cast(r, c, a) {
      r.reduced || e?.(r, c, a)
    },
    impact(r, point, frame, age, i, d, skill) {
      if (r.reduced || age > 0.97) return
      let h = i === skill.hits.length - 1,
        origin = skill.shots?.includes(i) || (n && i % 2 === 1) ? frame.shield : frame.tip,
        axis = r.v().subVectors(point, origin)
      axis.lengthSq() < 0.01 ? axis.copy(frame.forward) : axis.normalize()
      let _ = d * (h ? 1 : 0.84 + (0.19 * i) / skill.hits.length),
        fade = M(age, 0, 0.046, 0.105, h ? 0.66 : 0.42),
        fraction = easeOutCubic(age / (h ? 0.54 : 0.4))
      s({
        fx: r,
        point,
        frame,
        age,
        index: i,
        size: _,
        last: h,
        axis,
        origin,
        fade,
        bloom: fraction,
        tint: skill.tint,
        accent: skill.accent,
        skill,
      })
    },
  }
}
/** @type {(points: readonly Wm.Point[] | Readonly<Record<number, Wm.Point>>, draw: (flight: Wm.Flight) => void) => Wm.Firing} */
function Qt(t, o) {
  return {
    aim(s, e) {
      return s.set(...t[e])
    },
    projectile(s, point, frame, age, c, scale, skill) {
      let flight = skill.contacts[c] - skill.hits[c],
        d = c === skill.hits.length - 1,
        p = skill.shots || c % 2,
        /** @type {Wm.Socket} */
        h = p ? 'shield' : 'tip',
        origin = frame[h],
        axis = s.v().subVectors(point, origin).normalize(),
        direction = p ? frame.normal : s.v().subVectors(frame.tip, frame.base).normalize(),
        { tint, accent } = skill,
        b = age + flight,
        w = age < -flight ? s.current[h] : origin,
        y = M(b, -0.18, -0.015, 0.02, 0.108)
      if ((s.glint(w, 0.24 * scale, accent, y), s.flash(point, age, scale * (d ? 0.91 : 0.69), accent), s.reduced)) {
        s.line(origin, point, 0.036, tint, M(age, -flight, -0.023, 0.017, 0.157))
        return
      }
      let side = D(s, axis, 0),
        vertical = s.v().crossVectors(side, axis).normalize()
      ;(o({
        fx: s,
        point,
        frame,
        age,
        index: c,
        last: d,
        scale,
        skill,
        tint,
        accent,
        origin,
        axis,
        side,
        vertical,
        direction,
        flight,
      }),
        !(age < 0 || age > 0.81) &&
          (s.burst(point, age, tint, d ? 56 : 24, 6.8 * scale, {
            axis,
            spread: 0.85,
            lift: 0.43,
            life: 0.65,
            seed: c * 257,
            size: 1.24 * scale,
          }),
          s.burst(point, age, accent, d ? 27 : 14, 4.7 * scale, {
            axis: s.v().copy(axis).negate(),
            spread: 1.17,
            life: 0.44,
            seed: 56 + c * 121,
          })))
    },
  }
}
/** @type {(flight: Wm.Flight, options?: Wm.Trail) => void} */
function dt(
  t,
  {
    arc = 0,
    bend = 0,
    twist = 0,
    phase = 0,
    width = 0.068,
    radius = 0,
    delay = 0,
    linger = 0.2,
    origin = t.origin,
    end = t.point,
    tint = t.tint,
    accent = t.accent,
  } = {},
) {
  let { fx: u, flight, scale, side, vertical, direction } = t,
    w = t.age + flight - delay
  if (w <= 0 || w >= flight + linger) return
  let y = M(w, 0, Math.min(0.035, flight * 0.5), flight, flight + linger),
    V = clampRef(w / flight),
    S = clampRef((w - linger) / flight),
    L = Math.min(0.53, origin.distanceTo(end) * 0.28),
    /** @type {Wm.Curve} */
    Z = (F, H) => {
      let G = S + (V - S) * H,
        J = 4 * G * (1 - G),
        angle = phase + G * TAU * twist
      ;(F.lerpVectors(origin, end, G)
        .addScaledVector(direction, L * (1 - G) ** 3 * J)
        .addScaledVector(side, J * (bend + radius * Math.cos(angle)))
        .addScaledVector(vertical, J * radius * Math.sin(angle)),
        (F.y += J * arc))
    },
    Q = scale * width,
    j = 18 + Math.ceil(32 * Math.abs(twist))
  ct(u, tint, y, Q * 1.55, Z, j)
  let P = u.v(),
    A = u.v()
  Z(P, 0)
  for (let index = 1; index <= j; index++) {
    Z(A, index / j)
    let H = y * Math.sin((Math.PI * (index - 0.5)) / j)
    ;(u.line(P, A, Q * 1.24, tint, H * 0.57), u.line(P, A, Q * 0.237, accent, H * 1.76), P.copy(A))
  }
  u.glint(P, Q * 2.12, accent, y * 0.81)
}
/** @type {(...targets: Wm.Target[]) => (track:Wm.Track,motion:Pick<Wm.AimedMotion,"hits"|"contacts"|"impactPoint"|"hitResponse">)=>ReturnType<Wm.Spawn>} */
function Tt(...t) {
  return (o, s) => {
    let e = t.map(({ beats, lift, push, offset = 0, delay = 0 }, index) => {
      let d = beats.map((beat) => s.contacts[beat] + delay),
        p = d[0],
        h = /** @type {number} */ (d.at(-1)),
        u = o.sample(s.hits[/** @type {number} */ (beats.at(-1))]),
        f = beats.map((beat) => s.impactPoint(o, beat)),
        position = /** @type {Wm.Vector} */ (f.at(-1)).clone().sub(u.root).setY(0).normalize(),
        position2 = position.clone().cross(vector33)
      for (let b of f) b.addScaledVector(position2, offset).setY(Math.max(0, b.y - 1.55))
      /** @type {Wm.Actor} */
      let actor = createActor(114 + index, 'hero', 0, 0, Math.atan2(-position.x, -position.z))
      return /** @type {ReturnType<Wm.Spawn>} */ (b, w) => {
        let clock = b.clock,
          V = clock - h,
          S = Math.min(b.clip.seconds, h + 0.92)
        if (
          ((actor.opacity = 0.31 * M(clock, Math.max(p - 0.63, 0), p - 0.04, Math.max(h, S - 0.27), S)),
          actor.opacity <= 0.001)
        )
          return
        let L = d.findLastIndex((rt) => rt <= clock),
          Z = L < 0 ? 0 : clock - d[L],
          position3 = f[Math.max(0, L)],
          position4 = f[L + 1] ?? position3,
          P = L < 0 || L === d.length - 1 ? 0 : k(clock, d[L], d[L + 1]),
          A = L < 0 ? 0 : M(Z, 0, 0.057, 0.093, 0.25),
          F = w ? 0.24 : 0.54 + 0.46 * (b.charge ?? 1),
          progress = clampRef(V / (0.19 + Math.sqrt(lift * 0.17))),
          G = F * (push * easeOutCubic(progress) + 0.09 * A),
          J = 0.093 * A * F * (L % 2 ? 1 : -1)
        ;((actor.x = position3.x + (position4.x - position3.x) * P + position.x * G + position2.x * J),
          (actor.z = position3.z + (position4.z - position3.z) * P + position.z * G + position2.z * J),
          (actor.y = (position3.y + (position4.y - position3.y) * P) * (1 - progress) + F * 4 * lift * progress * (1 - progress)),
          (actor.flash = 0.48 * A),
          delay && s.hitResponse && (actor.impactTime = d[L]),
          L === -1 ? setClip(actor, 'idle_combat', clock, !0) : setClip(actor, 'hit_combat_f', Z + 0.034),
          b.actors.push(actor))
      }
    })
    return (n, r) => {
      n.actors.length = 1
      for (let c of e) c(n, r)
    }
  }
}

export { ct, Tt, D, O, St, dt, Qt, Ot, Xt, $t }
