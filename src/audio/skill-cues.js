import { b as ct } from './sample-bank.js'
import { keyName } from '../input/keyboard.js'
import { nextFrame } from '../core/next-frame.ts'
import { a as tt, b as et, c as nt } from '../skills/hammer.js'
import { b as ot, c as rt } from '../effects/skills.js'
import { B as Y, J as Z, y as U, z as X } from '../skills/weapon-motions.js'
import { a as J, b as K } from '../skills/attack-preview.js'
import { c as it, e as at } from './mixer.js'
import { a as G, b as L } from '../config/clip-names.js'
import { isHero, isPrimaryEcho, clamp, q as TAU } from '../animation/idle.js'
function O(t, e, a, i = !1) {
  return {
    at: t,
    name: 'cues/ember-trinity/' + e + '.mp3',
    level: a,
    impact: i,
    recorded: !0,
    rate: 1,
    offset: 0,
  }
}
var W = {
  cues: [
    O(0.008, 'mirror', 0.569282),
    O(0.298, 'flurry-1', 0.596917),
    O(0.568, 'flurry-2', 0.436162),
    O(0.838, 'flurry-3', 0.507134),
    O(1.108, 'flurry-4', 0.565932),
    O(1.282, 'converge', 0.52413),
    O(1.87, 'sunfall', 0.899512, !0),
    O(2.026, 'cinders', 0.248232),
  ],
}
var lt = {
    nodachi: ot,
    'gun-sword': Z,
  },
  yt = new Set(['charge', 'split', 'cut', 'dive', 'finish']),
  vt = new Set(['hit', 'heavy', 'bolt']),
  st = new Set(['swing', 'arc', 'sky'])
function _t(t, e, a) {
  let i = t.skills.find((c) => c.clip === e),
    f = [],
    r = X(
      {
        ...i,
        voice: t.voice,
      },
      (c, n, l, u) => {
        let m = i.hits[c],
          k = n.filter((s) => s.at < m).sort((s, y) => s.at - y.at),
          o = n.filter((s) => s.at >= m),
          d = o.filter((s) => s.at < l)
        f.push({
          release: m,
          lead: k,
          impact: o,
          at: l,
          shot: d,
          accents: u,
        })
      },
    )
  return (
    a && e === G && (r.cues = f.flatMap((c) => c.lead)),
    {
      score: r,
      beats: f,
    }
  )
}
function wt(t) {
  return (e, a) => {
    let i = e.hits?.length ?? 0
    if (!(i < 2 || e.aerial)) return t[Math.round((a * (t.length - 1)) / (i - 1))]
  }
}
function kt(t, e) {
  if (t === 'arc') {
    let r = e('gun_sword_combo_attack_shoot_all').beats[1],
      c = e('gun_sword_dodge_shoot_b').beats[0]
    return {
      beat: ({ phase: n }) => (n === 'shot' ? r : n === 'retreat' ? c : null),
    }
  }
  if (t === 'sky') {
    let r = e('gun_sword_combo_attack_air_shoot_all').beats[1]
    return {
      beat: (c) => (!c.retreat && c.shotStart != null ? r : null),
    }
  }
  let a = L['gun-sword'][t]
  if (!a) return
  let { score: i, beats: f } = e(a)
  if (t === 'attack') {
    let r = e('gun_sword_combo_attack_shoot_all').beats[0],
      c = [f[0], f[2], r, f[3]]
    return {
      beat: (n) => c[n.beat],
    }
  }
  return t === 'undertow'
    ? {
        score: i,
        beat: (r) => f[r.phase === 'finish' ? 1 : 0],
      }
    : {
        score: i,
        beat: () => f[0],
      }
}
function bt(t, e, a) {
  if (!lt[t]) return
  if (t === 'gun-sword') return kt(e, a)
  if (e === 'drawcut') {
    let c = a('nodachi_combo_attack_03_all').beats[0],
      n = a('nodachi_combo_attack_02_all').beats[5]
    return {
      beat: (l) => (l.second == null ? c : n),
    }
  }
  let i = L[t]?.[keyName(e)]
  if (!i) return
  let { score: f, beats: r } = a(i)
  if (e === 'attack') {
    let c = a('nodachi_combo_attack_air_all').beats
    return {
      beat: (n) => r[J.indexOf(n.clip)] ?? c[K.indexOf(n.clip)],
    }
  }
  return f.charge
    ? {
        score: f,
        beat: () => r.at(-1),
      }
    : {
        beat: wt(r),
      }
}
function St(t, e, a) {
  let i = new Map(),
    f = [],
    r = new Map()
  function c(l) {
    if (!r.has(l)) {
      let u = _t(lt[t], l, a)
      ;(r.set(l, u), f.push(u.score))
    }
    return r.get(l)
  }
  let n
  for (let l of e.skills) {
    let { id: u } = l
    if (l.labClip || l.classic) continue
    if (u === 'ult') {
      if (t === 'nodachi') {
        f.push(W)
        let { cues: k } = W,
          o = a ? k.findIndex((d) => d.impact) : k.length
        n = {
          ground: k.slice(0, o),
          air: c(G).score.cues,
          landing: k.slice(o).map((d) => ({
            ...d,
            level: d.level * 0.74,
          })),
        }
      }
      continue
    }
    let m = bt(t, u, c)
    m && (m.score?.charge && (m.fullCharge = l.perfectStart ?? m.score.charge), i.set(u, m))
  }
  return {
    scores: f,
    tracks: i,
    trinity: n,
  }
}
function ft(t, e, a = !1) {
  if (t === 'gunner') return Y(e, a)
  let { scores: i, tracks: f, trinity: r } = St(t, e, a),
    c = new Set(),
    n = [],
    l,
    u,
    m,
    k,
    o
  function d(g, w) {
    if (g)
      for (let M of g.lead)
        n.push({
          cue: M,
          due: w + M.at - g.release,
        })
  }
  function s(g, w) {
    let M = 0
    for (let h of n) h.due <= g ? w.play(h.cue) : (n[M++] = h)
    n.length = M
  }
  function y(g, w, M, h) {
    if ((g && g !== m && ((m = g), (o = 0)), !m)) return
    g && (k = w - g.t)
    let I = g?.t ?? w - k,
      S = m.aerial ? r.air : r.ground
    for (; o < S.length && S[o].at <= I;) h.play(S[o++])
    if (!m.aerial && r.landing.length && M.some((q) => q.weapon === t && q.kind === 'finish' && q.impact))
      for (let q of r.landing) h.play(q, q.at - r.landing[0].at)
    !g && o === S.length && (m = null)
  }
  function T(g, w) {
    c.clear()
    let { clock: M, attack: h, events: I } = g,
      S = g.weapon === t,
      q = r && S && !g.trinity?.paired ? g.trinity : null
    y(q, M, I, w)
    let p = h ?? (g.result === '胜利' ? l : null),
      v = S && p && f.get(p.id),
      _ = v?.score
    if (
      h !== l &&
      ((l = h),
      (n.length = 0),
      v && h?.hits && h.hits.forEach(({ at: b }, V) => d(v.beat(h, V), h.start + b)),
      h && _?.charge)
    ) {
      let b = _.cues[0]
      n.push({
        cue: b,
        due: h.start + b.at,
      })
    }
    let x = h && _?.charge && h.release == null
    ;(x ? w.charge(_.pitch, Math.min(1, (M - h.start) / v.fullCharge)) : u && w.charge(null, null),
      (u = x),
      s(M, w))
    for (let b of I) {
      let { actor: V, kind: D, index: gt = 0 } = b
      if (b.technique || b.fusion || !V) continue
      if (q && yt.has(D) && (isHero(V) || isPrimaryEcho(V))) {
        c.add(b)
        continue
      }
      if (!v || !isHero(V) || (b.skill && b.skill !== p.id) || (!st.has(D) && !vt.has(D))) continue
      let R = v.beat(p, gt)
      if (R) {
        if ((c.add(b), st.has(D))) {
          p.hits || (d(R, p.start + (p.impact ?? 0)), s(M, w))
          continue
        }
        if (D === 'bolt' && !p.hits) for (let z of R.lead) w.play(z)
        if (a) {
          for (let z of R.shot) (D !== 'bolt' || z.name !== 'pulse') && w.play(z)
          if (b.impact)
            for (let z of R.accents)
              (D === 'bolt' && z.name === 'pulse' && z.at === R.at) || w.play(z, z.at - R.at)
        } else for (let z of R.impact) w.play(z, Math.max(0, z.at - R.at))
      }
    }
  }
  return {
    scores: i,
    update: T,
    covers: (g) => c.has(g),
  }
}
var Tt = new Map(
  [...nt.flatMap((t) => Object.values(t.moves)), ...Object.values(rt).flat(), tt, et].map((t) => [
    t.skill.clip,
    t,
  ]),
)
function ut(t, e, a, i) {
  if (!a) return $(t, e, i)
  let f = e?.map((n) => n.replace(/^other_/, '')),
    r = $(t, f, i, !0),
    c = $(a, f, i, !0)
  return {
    scores: [...r.scores, ...c.scores],
    update(n, l) {
      let u = n.weapon === t.id
      ;((u ? c : r).update(n, l), (u ? r : c).update(n, l))
    },
    covers: (n) => r.covers(n) || c.covers(n),
  }
}
function $(t, e, a, i = !1) {
  let f = t.id,
    r = t.skills.filter((s) => !(i && s.id === 'ult') && (!e || e.includes(s.inputSlot ?? keyName(s.id)))),
    c = a && t.impactAudio?.(a),
    n = ft(
      f,
      {
        skills: r,
        paired: i,
      },
      !!c,
    ),
    l = new Map(),
    u = new Map(),
    m = [...n.scores]
  c && m.push(c.score)
  let k
  function o(s) {
    if (!s || l.has(s.skill.clip)) return
    let { audio: y } = s,
      T = c && !s.support ? y.swings(c, s.impactAudio?.(a)) : y
    ;(l.set(y.clip, T), m.push(T.score), y.score.charge && u.set(s.clip, y.score), o(s.air))
  }
  for (let s of r) {
    if (!s.technique) continue
    let y = t.techniques?.find((T) => T.skill.clip === s.technique)
    o(y ?? Tt.get(s.technique))
  }
  function d(s, y) {
    let { hero: T, events: g } = s,
      w = s.weapon === f && u.get(T.clip),
      M = w && (w.drone ? T.time <= w.charge : T.time < w.charge)
    ;(k && !M && y.charge(null, null),
      n.update(s, y),
      M && y.charge(w.pitch, T.time / w.charge, w.drone),
      (k = M))
    for (let h of g)
      if (!(!h.actor || !(isHero(h.actor) || isPrimaryEcho(h.actor)))) {
        if (h.kind === 'skillAudio') l.get(h.technique)?.play(y, h)
        else if (h.weapon === f) {
          let I = h.impact && l.get(h.technique)?.contact
          I ? I(y, h, s.clock) : c?.play(y, h, s.clock)
        }
      }
  }
  return {
    scores: m,
    update: d,
    covers: (s) => !!(s.technique || n.covers(s) || (c && s.weapon === f && s.impact !== void 0)),
  }
}
var { exp: A, sin: C, tanh: Mt } = Math,
  pt = {
    depth: 0.56,
    shear: 0.145,
    stone: 0.64,
    wind: 0.26,
    pull: 0.51,
    surge: 0.52,
    string: 0.29,
    spark: 0.39,
    chain: 0.48,
    hum: 1,
  }
function xt(t, e, a, i, f) {
  let r = TAU * (47 * e + 0.81 * (1 - A(-68 * e)))
  if (t === 'depth')
    return (
      (0.93 * C(r) + 0.33 * C(1.82 * r) * A(-27 * e) + 1.34 * a) * A(-13 * e) + (i * 2.3 + f) * A(-116 * e)
    )
  if (t === 'stone') {
    let n = (1 + C(148 * e + 0.7 * C(116 * e)) * C(91 * e)) ** 4
    return (
      (1.88 * i + 0.66 * f) * (A(-162 * e) + 0.14 * n * A(-11 * e)) +
      (1.83 * a + 0.25 * C(r * 1.31)) * A(-7 * e)
    )
  }
  if (t === 'shear') {
    let n = (1.95 * i + 0.78 * f) * A(-110 * e),
      l = (0.83 + 0.38 * C(251 * e + 1.5 * C(114 * e))) * i
    return n + (1.36 * a + 1.42 * l) * A(-32 * e)
  }
  if (t === 'chain') {
    let l = ((e * (12 + 19 * e)) % 1) / (12 + 38 * e),
      u = Math.min(1, l * 1600) * A(-116 * l)
    return ((1.4 * a + 2.2 * i + 1.52 * f) * u + 0.32 * i) * (0.59 + 0.41 * C(83 * e))
  }
  if (t === 'wind' || t === 'pull') {
    let n = e / pt[t],
      u = t === 'pull' ? 1 - n : n,
      m = C(Math.PI * n) ** 2 * (0.55 + (1 - u) ** 3 * 3)
    return (a * 1.48 + i * (1.56 - u) + 0.27 * f) * m
  }
  if (t === 'surge') {
    let n = (1 - A(-48 * e)) * A(-8.4 * e)
    return (2.18 * a + 1.56 * i * A(-7 * e)) * n + 0.39 * f * A(-31 * e)
  }
  if (t === 'string')
    return (
      (0.69 * C(TAU * (124 * e + 0.33 * (1 - A(-47 * e)))) + a) * A(-37 * e) +
      (1.95 * i + 1.43 * f) * A(-89 * e)
    )
  let c = (0.57 + 0.43 * C(92 * e + 2.61 * C(248 * e))) ** 4
  return (1.9 * i + 1.17 * f) * (c + 0.16) * A(-10 * e) + 1.49 * a * A(-29 * e)
}
function H(t, e) {
  if (e === 'pulse' || e === 'nova') return at(t, e)
  let a = 32e3,
    i = Math.ceil(pt[e] * a),
    f = t.createBuffer(2, i, a),
    r = f.getChannelData(0),
    c = f.getChannelData(1),
    n = 4919,
    l = 0,
    u = 0,
    m = 0,
    k = 0
  for (let o = 0; o < i; o++) {
    let d = o / a
    if (e === 'hum') {
      let g = TAU * d,
        w = 0.4 * C(61 * g + 0.7 * C(g)) + 0.21 * C(93 * g + 0.57 * C(2 * g))
      ;((r[o] = w * (0.81 + 0.19 * C(3 * g))), (c[o] = w * (0.81 + 0.19 * C(4 * g))))
      continue
    }
    ;((n = (Math.imul(n, 1664525) + 1013904223) >>> 0),
      (l += (n / 2147483648 - 1 - l) * 0.84),
      (u += (l - u) * 0.24),
      (m += (u - m) * 0.043),
      (k += (m - k) * 0.009))
    let s = xt(e, d, 3.84 * (m - k), u - m, l - u),
      y = Math.min(1, o / 21, (i - o - 1) / 720),
      T = Mt(s * 1.4) * 0.77
    ;((r[o] = y * (T + (o > 829 ? c[o - 829] * 0.17 : 0))),
      (c[o] = y * (T + (o > 1331 ? r[o - 1331] * 0.18 : 0))))
  }
  return f
}
function mt(t, e = t.destination) {
  let a = new Set(),
    i = t.createDynamicsCompressor()
  ;((i.threshold.value = -15),
    (i.knee.value = 12),
    (i.ratio.value = 5),
    (i.attack.value = 0.004),
    (i.release.value = 0.17))
  let f = t.createGain()
  ;((f.gain.value = 0.82), i.connect(f).connect(e))
  let r,
    c = !1
  function n(o) {
    let d = t.currentTime,
      { source: s, gain: y } = o
    ;(y.cancelScheduledValues(d),
      y.setTargetAtTime(0, d, 0.004),
      s.stop(d + 0.025),
      a.delete(o),
      o === r && (r = null))
  }
  function l(o) {
    for (let d of a) (!o || o(d)) && n(d)
  }
  function u(o, d, s = t.currentTime, y = 1, T = 1, g = 0) {
    if (c || !d) return
    o.offset == null &&
      (o = {
        ...o,
        offset: 0,
      })
    let { offset: w, rate: M = 1, loop: h = !1 } = o,
      I = g * M
    if (I >= Math.min(d.duration - w, o.gate ?? 1 / 0)) return
    if (a.size >= 36) {
      for (let b of a)
        if (!(b === r || b.impact)) {
          n(b)
          break
        }
      if (a.size >= 36) return
    }
    let S = t.createBufferSource()
    ;((S.buffer = d), (S.loop = h))
    let q = clamp(y ** (o.name === 'wind' ? 0.78 : 0.29), 0.52, 1.38)
    S.playbackRate.value = o.recorded ? y : M * (o.sync ? y : q)
    let p = t.createGain(),
      v = p.gain
    if (((v.value = 0), o.recorded)) v.value = o.level * T
    else if (!h) {
      let b = U(o, d.duration, S.playbackRate.value),
        V = b * 0.72 - g / y,
        D = V < 0 ? Math.exp(V / (b * 0.05)) : 1
      ;(v.setValueAtTime(0, s),
        v.linearRampToValueAtTime(o.level * T * D, s + 0.002),
        v.setTargetAtTime(0, s + Math.max(0.002, V), b * 0.05))
    }
    S.connect(p)
    let _ = o.pan && t.createStereoPanner?.()
    _
      ? ((_.pan.value = o.pan),
        o.name === 'wind' && _.pan.linearRampToValueAtTime(-o.pan, s + 0.18 / q),
        p.connect(_).connect(i))
      : p.connect(o.recorded ? e : i)
    let x = {
      source: S,
      gain: v,
      when: s,
      at: o.at,
      impact: o.impact,
      sync: o.sync,
    }
    return (
      a.add(x),
      (S.onended = () => {
        ;(a.delete(x), x === r && (r = null), S.disconnect(), p.disconnect(), _ && _.disconnect())
      }),
      S.start(s, w + I, o.gate == null ? void 0 : o.gate - I),
      !h && !o.recorded && !o.sync && !o.gate && d.duration > S.playbackRate.value * 1.29 && S.stop(s + 1.29),
      x
    )
  }
  function m(o, d, s) {
    if (s == null) {
      r && n(r)
      return
    }
    if (
      (r && r.source.buffer !== o && n(r),
      (r ??= u(
        {
          name: 'hum',
          rate: d * 0.71,
          offset: 0,
          loop: !0,
        },
        o,
      )),
      !r || (s === r.level && d === r.pitch))
    )
      return
    ;((r.level = s), (r.pitch = d))
    let y = t.currentTime
    ;(r.gain.setTargetAtTime(0.036 + 0.154 * s, y, 0.043),
      r.source.playbackRate.setTargetAtTime(d * (0.71 + 0.55 * s), y, 0.064))
  }
  function k() {
    c || ((c = !0), l(), i.disconnect(), f.disconnect())
  }
  return {
    play: u,
    charge: m,
    stop: l,
    dispose: k,
  }
}
var At = {
  wind: {
    gain: 0.42,
    overlap: 0.24,
  },
  dash: {
    gain: 0.59,
    overlap: 0.24,
    tail: 0.25,
  },
  hero_swing: {
    gain: 0.76,
    overlap: 0.23,
  },
  hero_swing_heavy: {
    gain: 0.66,
    overlap: 0.31,
    tail: 0.32,
  },
  sk_trinity_charge: {
    gain: 0.68,
    overlap: 0.4,
    tail: 0.42,
  },
  sk_trinity_split: {
    gain: 0.78,
    overlap: 0.31,
    tail: 0.39,
  },
  hit_hero: {
    gain: 0.91,
    tail: 0.26,
  },
  hit_boss_heavy: {
    gain: 0.92,
    tail: 0.36,
  },
  bk_slam: {
    gain: 0.75,
    overlap: 0.32,
    tail: 0.36,
  },
  shear: {
    gain: 0.78,
    overlap: 0.13,
  },
  stone: {
    gain: 0.73,
    overlap: 0.24,
  },
  spark: {
    gain: 0.7,
    overlap: 0.2,
  },
  surge: {
    gain: 0.72,
    overlap: 0.31,
  },
  chain: {
    gain: 0.84,
    overlap: 0.25,
  },
}
function ht(t, e) {
  let a = mt(t, e),
    i = new Map()
  function f(c, n, l) {
    if (!n) return
    let u = !c.impact && !c.recorded && !c.sync && At[c.name.replace(/_\d+\.mp3$/, '')]
    if (!u) return a.play(c, n, l)
    let m = u.gain
    if (u.overlap) {
      let o = i.get(u) ?? -1 / 0,
        d = Math.abs(l - o)
      ;(d < u.overlap && (m *= 0.35 + (0.65 * d) / u.overlap), l > o && i.set(u, l))
    }
    let k = a.play(c, n, l, 1, m)
    return (k && u.tail && !c.gate && it(k.source, k.gain, l, u.tail, c.offset), k)
  }
  function r() {
    ;(i.clear(), a.stop())
  }
  return {
    play: f,
    charge: a.charge,
    stop: r,
    dispose: a.dispose,
  }
}
var Ct = {
    play() {},
    charge() {},
  },
  dt = [0.3, 1.2],
  F = 'shear'
function createCombatAudio(t, e, a) {
  let i = new Map(),
    f = new Map(),
    r = new Set(),
    c = new AbortController(),
    n,
    l,
    u,
    m,
    k,
    o
  async function d(p, v, _ = 0) {
    let x = await t.sampleFile(p, c.signal)
    n === v &&
      (x
        ? i.set(p, x)
        : _ < dt.length &&
          f.set(p, {
            at: t.ctx.currentTime + dt[_],
            attempt: _ + 1,
          }))
  }
  function s() {
    for (let [p, v] of f) t.ctx.currentTime < v.at || (f.delete(p), d(p, n, v.attempt))
  }
  async function y(p, v) {
    let _ = performance.now()
    for (let x of p) {
      if (performance.now() - _ > 1.5) {
        try {
          await nextFrame(v)
        } catch (b) {
          if (b === v.reason) return
          throw b
        }
        if (v.aborted) return
        _ = performance.now()
      }
      i.set(x, H(t.ctx, x))
    }
  }
  function T() {
    if (!t.enabled || !t.ctx || !n || !t.levels.effects || m) return m
    ;((l ??= ht(t.ctx, t.effects)), e && !i.has(F) && i.set(F, H(t.ctx, F)))
    let p = [],
      v = []
    for (let _ of r) i.has(_) || (_.endsWith('.mp3') ? p.push(d(_, n)) : v.push(_))
    return (v.length && ((o = new AbortController()), p.push(y(v, o.signal))), (m = Promise.all(p)), m)
  }
  function g(p, v, _) {
    ;(S(), (u = !!v), (n = ut(p, v, _, e)))
    for (let x of n.scores) {
      x.charge && r.add(x.drone ?? 'hum')
      for (let b of x.cues) r.add(b.name)
    }
    return (ct(t, r), T())
  }
  let w = {
    play(p, v = 0) {
      if (!t.levels.effects) return
      let _ = i.get(p.name),
        x = t.ctx.currentTime + v
      if (_) l.play(p, _, x)
      else if (p.contact && p.impact) {
        let { level: b, pan: V, rate: D = 1 } = p
        l.play(
          {
            name: F,
            level: b,
            pan: V,
            rate: D * 0.8,
            impact: !0,
          },
          i.get(F),
          x,
        )
      }
    },
    charge(p, v, _ = 'hum') {
      l?.charge(i.get(_), p, t.levels.effects ? v : null)
    },
  }
  function M(p, v, _) {
    return (u && !isHero(_.actor)) || a?.covers(_) || n.covers(_)
  }
  function h() {
    ;(k && l?.stop(), (k = !1))
  }
  function I(p) {
    n &&
      (t.audible && t.levels.effects ? (m || T(), f.size && s(), (k = !0)) : h(),
      a?.update(p),
      n.update(p, k ? w : Ct),
      p.events.length && t.update(p.events, M))
  }
  function S() {
    ;(o?.abort(), (o = null), h(), a?.reset(), f.clear(), r.clear(), (n = m = null))
  }
  function q() {
    ;(S(), c.abort(), l?.dispose(), i.clear())
  }
  return {
    prepare: g,
    warm: T,
    update: I,
    silence: h,
    stop: S,
    dispose: q,
  }
}
export { createCombatAudio }
