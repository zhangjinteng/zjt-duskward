/** @import * as Wm from "./weapon-motions/contracts.ts" */
// 从格挡时间或接触记录生成动作标记。裁剪片段时需同步换算冲击与停顿的时间位置。
import { Q as P, d as g, e as T } from '../effects/brush-strokes.js'
/** @param {Wm.GuardSkill} t */
function w(t) {
  return t?.blockTimes ?? (t?.style === 'ward' ? (t.contacts ?? t.hits) : null)
}
/** @param {Wm.GuardSkill} t */
function L(t, { trim = 0, contact = 0, reduced = !1 } = {}) {
  let o = w(t),
    i =
      t && !reduced && (o || (t.details?.range !== 0 && t.style !== 'rally'))
        ? (t.markers ?? o ?? t.impactTimes ?? t.contacts ?? t.hits)
        : [],
    /** @type {{at: number, start:number, hold:number}[]} */
    p = [],
    s = /** @type {number} */ (i.find((f) => f >= trim)),
    a = 0,
    u = 0
  for (let index = 0; index < i.length; index++) {
    let h = i[index]
    if (h < trim) continue
    let l = index === i.length - 1,
      hold = t.hitStops?.[index] ?? (o?.includes(h) ? 0.064 : l ? 0.046 : 0.022),
      b = h + 0.016
    if (b < contact) {
      if (a + hold > s - trim - 0.008) continue
      a += hold
    }
    ;(p.push({
      at: b,
      start: b + u,
      hold,
    }),
      (u += hold))
  }
  /** @param {number} f */
  function d(f) {
    let h = f - a
    for (let l of p) {
      if (f <= l.at) break
      h += l.hold
    }
    return h
  }
  /** @param {number} f */
  function _(f) {
    let h = f + a,
      l = h
    for (let m of p) {
      if (h <= m.start) break
      if (h <= m.start + m.hold) return m.at
      l -= m.hold
    }
    return l
  }
  return {
    presentation: d,
    source: _,
  }
}
var y = 0.1,
  v = 0.056,
  j = {
    left: 'sword_coolswordv2_hit_big_l',
    right: 'sword_coolswordv2_hit_big_r',
    high: 'sword_shield_handsomeswordshield_hit_front_large',
    low: 'sword_handsomeswordv2_1h_big_hit_front',
    lift: 'fists_hit_air_3',
    block: 'sword_shield_coolswordshield_block_hit_big',
    air: 'nodachi_hit_combat_air_large_to_air',
    combo: 'fists_grz_damage_rapid_combo_all',
  }
/**
 * @template {Wm.ReactionClip} T
 * @param {{load(clip:string): T | Promise<T>}} t
 * @returns {Promise<Record<keyof Wm.ReactionClips, T>>}
 */
async function B(t) {
  let e = await Promise.all(Object.entries(j).map(async ([c, n]) => [c, await t.load(n)]))
  return Object.fromEntries(e)
}
/** @param {Wm.Actor} t @param {Wm.ReactionClip} clip @param {number} time @param {number} weight @returns {Wm.Reaction} */
function x(t, clip, time, weight) {
  let o = (t.impactPose ??= /** @type {Wm.Reaction} */ ({}))
  return ((o.clip = clip), (o.time = time), (o.weight = weight), o)
}
/** @param {Wm.GuardSkill} t @param {Wm.Track} e @returns {Wm.GuardBeat[]} */
function z(t, e) {
  return (t.targetTimes ?? t.contacts ?? t.hits).map((time, index) => {
    let r = t.targetTimes ? time : t.hits[index],
      i = e.sample(r),
      p = t.targetTimes ? t.targetPoint?.(e, index) : t.impactPoint?.(e, index),
      s = t.targetAnchors?.[index] ?? (p && p.distanceToSquared(i.shield) < 1e-4 ? 'shield' : 'tip'),
      a = time > r + 0.01 && p ? p.clone().sub(i[s]) : e.sample(r + 0.037)[s].sub(e.sample(r - 0.037)[s])
    return {
      time,
      path: a.normalize(),
      low: (p ?? i[s]).y < 0.86,
    }
  })
}
/** @param {Wm.Actor} t */
function M(t) {
  return t.clip === 'hit_combat_f' || t.clip === 'gun_hit'
}
/** @param {Wm.Actor} actor @param {number} e @param {number} c @param {Wm.GuardBeat[]} n @param {Wm.ReactionClips} o @param {Wm.HitResponse} [r] */
function R(actor, e, c, n, o, r) {
  let time = actor.time,
    p = actor.impactTime ?? e - time,
    s = n.length - 1
  for (; s > 0 && n[s].time > p + v;) s--
  let a = n[s],
    angle = actor.hitYaw ?? actor.yaw,
    d = a.path.x * Math.cos(angle) - a.path.z * Math.sin(angle),
    _ = Math.abs(d) > 0.58 && s !== n.length - 1,
    f = actor.clip === 'gun_hit' ? o.low : _ ? (d > 0 ? o.right : o.left) : o.high,
    h = e - (actor.impactTime ?? a.time),
    l = time < y + v ? a.previous?.get(actor) : null,
    m = S(actor, o, f, c, l, h)
  return (r?.(actor, m, o, s, h, c, d), m)
}
/** @param {Wm.Actor} t @param {Wm.ReactionClips} e @param {Wm.ReactionClip} c @param {number} n @param {Wm.Reaction | null | undefined} o @param {number} r */
function S(t, e, c, n, o, r) {
  let time = t.time
  ;(n !== 1 || r < 0 || r >= y) && (o = null)
  let p = o ? g(r, 0, y) : g(time, 0, 0.062),
    s = x(t, c, time, n * p * g(time, 0.64, 0.296))
  return (
    (s.airClip = t.tumbling ? e.lift : e.air),
    (s.airborne = g(t.y, 0.22, 0.74) * g(time, 0.51, 0.307)),
    (s.from = o),
    s
  )
}
/** @param {ConstructorParameters<typeof P>[0]} t @param {Wm.Perform} e @param {Wm.GuardBeat[]} c @param {Wm.ReactionClips} n @param {Wm.HitResponse} [o] */
function C(t, e, c, n, o) {
  let r = new P(t)
  for (let index = o ? 0 : 1; index < c.length; index++) {
    let p = c[index]
    if (!(!o && p.time - c[index - 1].time >= 0.64)) {
      ;(r.seek(p.time - 1e-5), (r.actors.length = 1), e(r, !1, !0))
      for (let index2 = 1; index2 < r.actors.length; index2++) {
        let actor = r.actors[index2]
        if (!actor.opacity) continue
        let u = M(actor) && actor.time < 0.64
        if (!u && !o) continue
        let d = u
          ? R(actor, r.clock, 1, c, n, o)
          : {
              time: actor.time,
              clip: n.high,
              weight: 0,
            }
        ;((p.previous ??= new WeakMap()),
          p.previous.set(actor, {
            ...d,
            base: actor.clip,
          }))
      }
    }
  }
}
/** @param {Wm.Actor} t @param {Wm.ReactionClips} e @param {number} c @param {number} n */
function I(t, e, c, n) {
  t.impactPose && (t.impactPose.weight = 0)
  let o = T(c, 0, 0.084, 0.157, 0.366)
  o && ((t.pitch = 0), (x(t, e.block, c, n * o * 0.79).planted = !0))
}
/** @param {Wm.GuardSkill} t @param {Wm.Track} e @param {Wm.ReactionClips} c @param {ConstructorParameters<typeof P>[0]} n @param {Wm.Perform} [o] */
function E(t, e, c, n, o) {
  let r = z(t, e),
    i = w(t)
  return (
    o && (r.length > 1 || t.hitResponse) && C(n, o, r, c, t.hitResponse),
    /** @param {Wm.Preview} p @param {boolean} s */
    (p, s) => {
      let { actors, hero, clock } = p,
        _ = s ? 0.4 : 1
      if ((hero.impactPose && (hero.impactPose.weight = 0), i)) {
        let f = i.findLast((h) => h <= clock)
        f !== void 0 && I(hero, c, clock - f, _)
      }
      for (let index = 1; index < actors.length; index++) {
        let actor = actors[index]
        actor.previewTarget &&
          (t.hitResponse && (actor.displayYaw = void 0),
          M(actor) && actor.time < 0.64 ? R(actor, clock, _, r, c, t.hitResponse) : (actor.impactPose = null))
      }
    }
  )
}
export { L as a, B as b, z as c, S as d, I as e, E as f }
