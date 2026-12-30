// 技能编排。Ut 生成命中和接触时序，Us 叠加按击编排，tt 配对主色、强调色和节拍。
import { Mr, Gs, kr, Va } from './effects.js'
import { f as vector33, d as k, c as T, e as M } from '../../effects/brush-strokes.js'
import { easeOutCubic } from '../../animation/idle.ts'

/** @import * as Wm from './contracts.ts' */
/** @type {(kit: Wm.Kit, motions: readonly Wm.SourceMotion[]) => Wm.Motion[]} */
function Ut(t, o) {
  return o.map((s, index) => {
    let n = /** @type {Wm.Kit & Wm.Palette & {cuts:readonly string[]}} */ ({
        ...t,
        offhand: s.offhand,
        tint: s.tint ?? t.tint,
        accent: s.accent ?? t.accent,
      }),
      { style, hits, charge } = /** @type {Wm.SourceMotion & {style:string}} */ (s),
      /** @type {(track: Wm.Track, index: number) => 1 | -1} */
      handAt = (_, g) => (Mr(n, _.sample(hits[g] - 0.047), _.sample(hits[g] + 0.047), g) ? -1 : 1),
      i = n.fists
        ? {
            handAt,
          }
        : void 0
    if (s.draw)
      return Object.freeze({
        tint: n.tint,
        accent: n.accent,
        .../** @type {Wm.SourceMotion & {draw:Wm.Motion["draw"]}} */ (s),
        ...i,
        order: index,
      })
    if (s.strikes && s.strikes.length !== hits.length) throw new Error('Incomplete strikes for ' + s.clip)
    let d = hits.map((hit, index2) => {
        if (!((!n.source && !s.shots?.includes(index2)) || style === 'rally' || style === 'ward'))
          return index2 === hits.length - 1 ? style : index2 % 2 && hits[index2 + 1] - hit >= 0.27 ? 'flare' : 'barrage'
      }),
      contacts = s.contacts ?? hits.map((hit, index2) => hit + (Gs[/** @type {keyof typeof Gs} */ (d[index2])] ?? 0)),
      beats = hits.map(
        (hit, index2) =>
          d[index2] ?? (index2 === hits.length - 1 || style === 'ward' || style === 'rally' ? style : n.cuts[index2 % n.cuts.length]),
      ),
      u = beats.map((beat, index2) => d[index2] ?? s.strikes?.[index2] ?? beat),
      /** @type {Wm.AimedMotion} */
      m = {
        ...s,
        order: index,
        ranged: !!n.source,
        contacts,
        ...i,
        beats,
        view: void 0,
        tint: n.tint,
        accent: n.accent,
        chargeAt: s.chargeAt ?? (s.shots?.length && charge ? 'shield' : 'tip'),
        impactPoint(_, g) {
          let b = _.sample(hits[g])
          if (d[g]) {
            let w = n.source === 'throw' && _.sample(hits[g] - 0.045)
            return kr(b, w, n.source ?? 'offhand', g, m)
          }
          return style === 'ward' || style === 'rally'
            ? b.root
            : (n.fists || n.dual || n.shielded) && handAt(_, g) < 0
              ? b.shield
              : b.tip
        },
        draw(_, g = 1) {
          m.cast?.(_, g, m)
          for (let index2 = 0; index2 < hits.length; index2++) Va(_, n, m, index2, g, d[index2], u[index2])
        },
        drawShot(_, g) {
          Va(_, n, m, g, 1, d[g], u[g])
        },
      }
    return Object.freeze(m)
  })
}
/** @type {(colors: [Wm.RGB, Wm.RGB], signature: Wm.DrawSlash, ...beats: Wm.DrawSlash[]) => Wm.Slashes} */
function tt([tint, accent], signature, ...beats) {
  return {
    tint,
    accent,
    signature,
    beats,
  }
}
/** @type {(kit: Wm.Kit, motions: readonly Wm.SourceMotion[]) => Wm.Motion[]} */
function Us(t, o) {
  return Ut(
    t,
    o.map(({ effect, ...e }) => {
      if (e.draw) return e
      if (
        effect?.beats.length !== e.hits.length ||
        typeof effect.signature != 'function' ||
        effect.beats.some((beat) => typeof beat != 'function')
      )
        throw new Error('Missing choreography for ' + e.clip)
      let { tint, accent, beats, signature } = effect,
        l = e.hits.map((hit, index) => Math.min(0.51, 0.84 * (hit - (e.hits[index - 1] ?? 0))))
      return {
        finisher: !1,
        strikes: beats.map((beat, index) =>
          index === beats.length - 1 && ['lance', 'ward', 'rally'].includes(/** @type {string} */ (e.style)) ? /** @type {string} */ (e.style) : 'contact',
        ),
        ...e,
        tint,
        accent,
        impact(i, point, frame, age, u, f) {
          let { forward } = frame,
            side = i.v().crossVectors(vector33, forward),
            progress = (u + 1) / beats.length,
            b = f * (0.85 + 0.15 * progress),
            power = (0.58 + 0.42 * progress) * (i.reduced ? 0.36 : 1),
            y = u === beats.length - 1,
            hit = e.hits[u],
            /** @type {Wm.Socket} */
            hand =
              (t.dual || t.shielded) && point.distanceToSquared(frame.shield) < point.distanceToSquared(frame.tip)
                ? 'shield'
                : 'tip',
            swing = i
              .v()
              .subVectors(i.point(hit + 0.042, hand), i.point(hit - 0.042, hand))
              .normalize()
          swing.lengthSq() || swing.copy(forward)
          let windup = k(age, -l[u], 0),
            charge = windup * k(age, 0.062, -0.055),
            /** @type {Wm.Slash} */
            j = {
              fx: i,
              point,
              frame,
              forward,
              side,
              tint,
              accent,
              age,
              size: b,
              power,
              swing,
              hand,
              windup,
              charge,
              last: y,
              progress,
              index: u,
              time: hit,
            }
          ;(beats[u](j), signature(j))
        },
      }
    }),
  )
}
/** @template T @param {((contact:T)=>void)[]} t @returns {(contact:T)=>void} */
function at(...t) {
  return (o) => {
    for (let s of t) s(o)
  }
}
/** @template {{age:number}} T @param {number} t @param {(contact:T)=>void} o @returns {(contact:T)=>void} */
function kt(t, o) {
  return (s) =>
    o({
      ...s,
      age: s.age - t,
    })
}
/** @type {(contact: Wm.Slash, angle: number) => Wm.Vector} */
function Jt({ fx: t, side }, angle) {
  return t.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(vector33, Math.sin(angle))
}
/** @type {(contact: Pick<Wm.Brush,'fx'|'power'> & Partial<Wm.Palette>, opacity: number, segments: number, sample: Wm.Ribbon, tint?: Wm.RGB, accent?: Wm.RGB | null) => void} */
function bt(t, o, s, e, tint = /** @type {Wm.RGB} */ (t.tint), accent = t.accent) {
  let { fx: c, power } = t
  if (o * power < 0.002) return
  let l = c.v(),
    i = c.v(),
    d = c.v(),
    p = c.v()
  for (let index = 0; index <= s; index++) {
    let u = index / s,
      sine = Math.sin(Math.PI * u)
    ;(e(i, l, u, sine),
      index &&
        (c.veil.quad(d, l, i, p, tint, o * power, T.silk, (index - 1) / s, u),
        accent && c.line(p, i, 0.013 * sine, accent, o * power * sine * 1.7)),
      d.copy(l),
      p.copy(i))
  }
}
/** @type {(angle: number, radius: number, distance: number, bend?: number, duration?: number) => Wm.DrawSlash} */
function Vt(t, o, s, e = 0.58, n = 0.57) {
  return (r) => {
    let { fx: c, age, point, forward, size } = r,
      progress = (age + 0.032) / n,
      h = M(progress, 0, 0.13, 0.32, 1)
    if (!h) return
    let u = Jt(r, t),
      f = Jt(r, t + Math.PI / 2),
      m = s * (0.65 * progress + 0.35 * easeOutCubic(progress)),
      _ = o * size * (0.24 + 0.76 * easeOutCubic(progress * 1.55)),
      g = c.offset(point, forward, m * size)
    bt(r, h * 0.85, 44, (b, w, y, V) => {
      let angle = (y - 0.5) * 2.85,
        L = _ * (1 - Math.cos(angle))
      ;(b
        .copy(g)
        .addScaledVector(u, _ * Math.sin(angle))
        .addScaledVector(forward, -0.63 * L)
        .addScaledVector(f, L * e),
        w
          .copy(b)
          .addScaledVector(forward, -0.22 * _ * V)
          .addScaledVector(f, 0.17 * e * _ * V))
    })
  }
}
/** @type {(contact: Wm.Slash, point: Wm.Vector, radius: number, angle: number, sweep: number, lift: number, width: number, opacity: number, tint?: Wm.RGB) => void} */
function ue(t, o, s, e, n, r, c, a, tint = t.tint) {
  let { side, forward } = t
  bt(
    t,
    a,
    42,
    (p, h, u, f) => {
      let angle = e + u * n,
        cosine = Math.cos(angle),
        sine = Math.sin(angle),
        b = s * (0.67 + 0.33 * u)
      ;(p
        .copy(o)
        .addScaledVector(side, b * cosine)
        .addScaledVector(forward, b * sine)
        .addScaledVector(vector33, r * u),
        h
          .copy(p)
          .addScaledVector(side, -0.32 * c * cosine * f)
          .addScaledVector(forward, -0.32 * c * sine * f)
          .addScaledVector(vector33, -c * f))
    },
    tint,
  )
}
/** @type {(angle: number, radius: number, lift?: number) => Wm.DrawSlash} */
function ao(t, o, s = 0) {
  return (e) => {
    let { fx: n, age, size, point } = e,
      l = M(age, -0.046, 0.044, 0.17, 0.68)
    if (!l) return
    let fraction = easeOutCubic((age + 0.046) / 0.64),
      d = n.offset(point, vector33, s * fraction * 0.47 * size),
      p = fraction * (n.reduced ? 0.7 : 3.2)
    ue(e, d, o * size * (0.27 + 0.73 * fraction), t + p, 5.38, s * size * fraction, 0.33 * size, l * 0.71)
  }
}
/** @type {(radius: number, height: number, turn?: number) => Wm.DrawSlash} */
function bs(t, o, s = 1) {
  return (e) => {
    let { fx: n, age, size, tint, accent } = e,
      i = M(age, -0.5, -0.17, -0.054, 0.15)
    if (!i) return
    let d = k(age, -0.49, 0.08),
      p = n.v().lerpVectors(n.current.root, n.current.tip, d),
      h = t * size * (1 - 0.85 * d),
      u = s * (n.reduced ? 0.52 : 1.3 + d * 4)
    for (let index = 0; index < 2; index++)
      ue(e, p, h, u + Math.PI * index, s * 4.93, o * (1 - d), h * 0.19, 0.55 * i, index ? tint : accent)
  }
}

export { bt, Jt, ue, tt, Vt, at, ao, kt, Us, Ut, bs }
