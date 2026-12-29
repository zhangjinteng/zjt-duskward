import { pairedDemo } from '../skills/paired-demo.js'
import { WardenBattle, createWardenSimulation } from '../bosses/warden-simulation.js'
import '../bosses/warden-patterns.js'
import '../combat/hazards.js'
import { a as wt, c as yt, d as xt, e as Mt, f as vt } from '../skills/guard.js'
import '../skills/fusion.js'
import { tagTrinityEvents, findWeaponSkill } from '../combat/damage.js'
import { a as gt } from '../effects/beam.js'
import { k as kt } from '../effects/particles.js'
import '../skills/target.js'
import '../animation/locomotion.js'
import { a as pt } from '../skills/projectiles.js'
import '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import '../combat/actions.js'
import '../config/evasion.js'
import '../skills/get-skills.js'
import '../input/keyboard.js'
import { c as ut } from '../skills/hammer.js'
import '../effects/hammer.js'
import { l as lt, n as Z, o as at } from '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import { O as mt, P as nt } from '../effects/brush-strokes.js'
import { Ic as ot } from '../vendor/three-webgl.js'
import {
  clamp,
  lerp,
  shortestAngleDelta,
  smoothStep01,
  zeroDirection,
  distanceXZ,
  yawTo,
} from '../combat/unit.js'
import '../config/clip-names.js'
import '../skills/labels.js'
import { isEcho, createActor, setClip } from '../animation/idle.js'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.js'
function h(t, o, n, a, i, c) {
  return {
    clip: t,
    length: o,
    trim: n,
    contact: a,
    from: i,
    to: c,
  }
}
var zt = [
  h('sword_shield_skill_g_all', 3, 0.147, 1.647, [-0.58, 0.09, 0.55], [-1.9, 0.52, 1]),
  h('sword_shield_skill_i_all', 2, 0.31, 1.81, [-1.75, 0.33, 1.05], [-1.12, 0.15, 0.96]),
  h('sword_shield_guard_all', 2, 0.04, 1.54, [-1.52, 0.22, 0.98], [-0.93, 0.32, 0.84]),
  h('dual_swords_combo_attack_air_all', 2, 0.01, 1.775, [-1.48, 0.06, 0.68], [-0.54, 0.23, 0.78]),
  h('fists_air_combo', 2.5, 0.01, 1.867, [-1.13, 0.08, 0.84], [-1.21, 0.28, 0.92]),
  h('gun_skill_g_rapid_explosion_all', 1.75, 1.276, 2.526, [-0.48, 0.41, 0.8], [-1.03, 0.09, 0.78]),
  h('hammer_grz_skill_i', 1.5, 0.219, 1.219, [-0.77, 0.36, 0.69], [-1.9, 0.13, 0.71]),
  h('sword_coolswordv2_comboa', 1.5, 0.317, 1.317, [-1.16, 0.47, 0.82], [-0.81, 0.19, 0.87]),
  h('spear_skill_02', 2, 0.117, 1.617, [-2.06, 0.18, 0.82], [-2.75, 0.11, 0.8]),
  h('bow_skill_03', 1.75, 0.212, 1.212, [-2.76, 0.206, 0.95], [-1.96, 0.08, 0.91]),
  h('dual_axes_dynamictwinaxe_combod', 1.5, 0.117, 0.901, [-1.6, 0.28, 0.66], [-0.53, 0.66, 0.82]),
  h('gun_sword_skill_04', 1.5, 0.56, 1.56, [-1.28, 0.2, 1.02], [-0.31, 0.49, 0.93]),
  h('nodachi_combo_attack_05_all', 2.25, 0.883, 2.433, [-0.62, 0.32, 0.79], [-1.63, 0.09, 0.95]),
  h('dual_swords_attack_speed_all', 1.25, 0.018, 0.768, [-1.65, 0.27, 1.03], [-0.83, 0.1, 1.05]),
  h('bow_ultimate_attack_all', 2, 0.012, 1.512, [-1.23, 0.19, 0.97], [-0.46, 0.215, 1]),
  h('hammer_grz_skill_a_longrange', 1.75, 0.356, 1.106, [-1.74, 0.1, 0.79], [-0.85, 0.46, 0.98]),
  h('gun_skill_d_airspinatk_all', 1.75, 0.006, 1.006, [-1.74, 0.24, 0.96], [-0.61, 0.64, 0.76]),
  h('dual_axes_dynamictwinaxe_comboc', 1.75, 0.117, 1.117, [-0.56, 0.12, 0.69], [-1.58, 0.31, 0.73]),
  h('bow_ultimate_attack_air_all', 2, 0.125, 1.375, [-1.26, 0.13, 1.05], [0.042, 0.17, 1.15]),
  h('scythe_combo_attack_air_all', 2, 0.733, 1.983, [-3.7, 0.34, 0.68], [-3.35, 0.17, 0.81]),
  h('fists_grz_attack_rapid_combo_all', 4, 0.967, 4.017, [-1.13, 0.085, 0.91], [-1.78, 0.23, 0.97]),
  h('spear_ultimate_attack_air_all', 1.75, 0.177, 1.177, [-0.22, 0.06, 0.75], [-1.21, 0.48, 0.86]),
  h('nodachi_combo_attack_air_wave_all', 2, 0, 1.267, [-1.44, 0.14, 0.83], [-2.35, 0.3, 1.03]),
  h('staff_ultimate_attack_air_all', 2, 0.117, 1.867, [-3.08, 0.085, 0.69], [-2.22, 0.355, 0.845]),
  h('greatsword_tornado_attack_air_sequence', 1.5, 0.05, 1.1, [-1.21, 0.12, 0.58], [-0.54, 0.68, 0.71]),
  h('gun_sword_combo_attack_air_all', 2.75, 0.1, 2.384, [-1.25, 0.16, 0.81], [-2.07, 0.45, 0.76]),
  h('dual_swords_combo_attack_05_all', 3.25, 0.117, 2.367, [-1.48, 0.33, 0.83], [-0.52, 0.23, 0.95]),
  h('hammer_grz_skill_j_end_attack_all', 3, 0.46, 2.46, [-0.57, 0.34, 0.79], [-1.3, 0.47, 0.96]),
  h('gun_skill_c_d_merge', 2.5, 0.04, 1.967, [-1.68, 0.23, 1.11], [-0.82, 0.42, 1.03]),
  h('scythe_skill_03', 3, 0.47, 1.97, [-0.51, 0.17, 0.61], [-1.32, 0.54, 0.93]),
  h(
    'throwing_coolthrowingv2_comboa_doubleknife',
    2.5,
    1.843,
    3.343,
    [-1.28, 0.15, 0.78],
    [-0.55, 0.62, 0.98],
  ),
  h('greatsword_dynamicgreatsword_skill_f', 2.5, 0.193, 1.693, [-0.84, 0.57, 0.78], [-1.67, 0.53, 1.05]),
  h('sword_coolswordv2_comboc', 2, 3.317, 4.817, [-0.74, 0.37, 0.71], [-1.47, 0.14, 0.87]),
  h('gun_sword_combo_attack_03_all', 2.25, 1.929, 3.679, [-1.64, 0.11, 0.69], [-0.68, 0.31, 0.73]),
  h('spear_ultimate_attack_all', 2, 0.177, 1.177, [-1.65, 0.55, 0.81], [-0.64, 0.16, 1.07]),
  h('dual_axes_dynamictwinaxe_combob', 2.25, 0.683, 2.183, [-0.9, 0.87, 0.82], [-2.05, 0.2, 0.64]),
  h('greatsword_dynamicgreatsword_skill_d', 2.25, 0.47, 2.22, [-1.91, 0.06, 0.72], [-1.16, 0.28, 0.82]),
  h('staff_ultimate_attack_all', 2.5, 0.02, 1.89, [-1.72, 0.15, 0.66], [-0.72, 0.39, 0.91]),
  h('nodachi_ultimate_attack_all', 3.5, 0.016, 1.87, [-1.4, 0.2, 0.96], [-0.36, 0.48, 0.95]),
]
function Pt(t) {
  let o = 0
  return t.map((n) => {
    let a = o + n.length,
      i = {
        ...n,
        start: o,
        end: a,
        accent: o + n.contact - n.trim,
      }
    return ((o = a), i)
  })
}
var At = [
    'sword_shield_skill_g_all',
    'sword_shield_skill_i_all',
    'sword_shield_guard_all',
    'dual_swords_combo_attack_air_all',
    'fists_air_combo',
    'bow_ultimate_attack_air_all',
    'gun_skill_c_d_merge',
    'greatsword_dynamicgreatsword_skill_f',
    'spear_ultimate_attack_all',
    'scythe_skill_03',
    'staff_ultimate_attack_all',
    'nodachi_ultimate_attack_all',
  ],
  J = Pt(zt),
  $t = Pt(At.map((t) => zt.find((o) => o.clip === t)))
var Tt = (t) => Math.min(1, Math.max(0, t)),
  V = (t) => {
    let o = Tt(t)
    return o * o * (3 - 2 * o)
  }
function It(t, o, n, a = !1) {
  let { start: i, trim: c, length: e, contact: p, audition: f, clip: m } = t[o],
    { source: _, presentation: s } = wt(n, {
      trim: c,
      contact: f ? 0 : p,
      reduced: a,
    })
  return {
    start: _(c),
    end: _(c + e),
    source: _,
    presentation: s,
    lift:
      m === 'nodachi_ultimate_attack_all'
        ? (r) => 1.12 * V((r - 1.12) / 0.35) * (1 - V((r - 1.61) / 0.34))
        : void 0,
    at: (r) => it(t, i + Math.max(0, Math.min(s(r) - c, e - 1e-6))),
  }
}
function it(t, o) {
  let n = t.findLastIndex((u) => u.start <= o),
    { start: a, end: i, trim: c, from: e, to: p, accent: f } = t[n],
    m = Tt((o - a) / (i - a)),
    _ = 0.54 * m + 0.46 * V(m),
    [s, r, d] = e.map((u, b) => u + (p[b] - u) * _),
    l = o - f,
    k = 0.08 * (V((l + 0.28) / 0.27) - V(l / 0.56)),
    g = 0.055 * (V((l + 0.01) / 0.086) - V((l - 0.076) / 0.32))
  return {
    index: n,
    clock: c + o - a,
    yaw: s,
    pitch: r,
    zoom: d + k - g,
  }
}
var Wt = Math.tan(Math.PI / 10),
  Ht = new Map(J.map((t) => [t.clip, t])),
  Ct = It(
    J,
    J.findIndex((t) => t.clip === 'nodachi_ultimate_attack_all'),
    Z,
  )
function jt(t, o, n, a, i, c, e, p, f, m) {
  let { aspect: _ } = t,
    s = nt(n, i, c, e, 1 / 0),
    r = mt(o, _, n, a, i, c, e, p, !0, 0.78, s),
    d = f > r ? lerp(r, f, Math.exp(-m * 7)) : r,
    l = nt(n, i, c, e, d / Wt),
    k = l * Math.cos(e)
  return (
    (t.fov = (360 / Math.PI) * Math.atan(d / l)),
    (t.near = Math.max(0.15, Math.min(1, l * 0.09))),
    (t.far = 80),
    t.position.set(n + k * Math.sin(c), a + l * Math.sin(e), i + k * Math.cos(c)),
    t.lookAt(n, a, i),
    t.setViewOffset(_, 1, 0, 0.056, _, 1),
    t.updateMatrixWorld(),
    d
  )
}
function St() {
  let t, o, n, a, i, c, e, p, f, m
  function _() {
    ;((e = f = c = m = null), (a = -1.12), (i = 0.23))
  }
  function s(r, d, l, k, g, u, b, M) {
    let w = d[0],
      z = r.aspect
    if ((f !== l && ((f = l), (p = k), (e = null)), M?.skill)) {
      let E = M.time,
        D = Ct.at(E),
        G = M.skill.focus(E),
        A = u ? 0 : Ct.lift(E),
        S = Math.max(1, 1.03 / z),
        $ = u ? -1.15 : D.yaw,
        Ft = u ? 0.28 : D.pitch,
        Rt = u ? 5.3 : G.distance * 1.975 * D.zoom
      m = jt(r, d, 0, u ? 2.3 : G.center.y + A, u ? 0 : G.center.z, $ + b, Ft, Rt * S, m, g)
      return
    }
    let y = w.previewClip?.effect?.skill
    e ??= Ht.get(y?.clip)
    let T = k - p,
      x = e && it(J, Math.min(e.end - 0.001, e.start + T)),
      I = u ? 0 : Math.sin(k * 0.94),
      O = Math.hypot(w.x, w.z),
      C = smoothStep01((O - 3.8) / 3),
      P = u ? -1.12 : (x?.yaw ?? -1.23 + 0.31 * I),
      v = lerp(P, (z < 1.25 ? -0.48 : -1.94) + 0.095 * I, C),
      F = u ? 0.23 : (x?.pitch ?? 0.21 + 0.085 * Math.sin(k * 1.37)),
      Y = clamp(x?.zoom ?? 1, 0.9, 1.13),
      j = M?.paired,
      W = j ? 4.35 : l === 'ult' || l === 'other_ult' ? 2.48 : 2.07,
      q =
        y?.clip === 'bow_ultimate_attack_air_all'
          ? smoothStep01(w.time / 0.26) * smoothStep01((y.contacts.at(-1) - w.time) / 0.52)
          : 0,
      B = (j ? W : W * (u ? 1 : Y) + w.y * 0.37) * Math.max(1, 0.9 / z) + q * 2.71,
      R = c == null ? 1 : 1 - Math.exp(-g * 9),
      X = j ? 0 : lerp(0.58, z < 1.25 ? 0.73 : 0.63, C)
    ;((t = lerp(t ?? 0, w.x * X, R)),
      (o = lerp(o ?? 0, j ? 2.35 : 0.92 + w.y * 0.54 + q * 1.46, R)),
      (n = lerp(n ?? 0, w.z * X, R)),
      (a += shortestAngleDelta(a, v) * R),
      (i = lerp(i, F, R)),
      (c = lerp(c ?? 0, B, R)),
      (m = jt(r, d, t, o, n, a + b, i, c, m, g)))
  }
  return (
    _(),
    {
      frame: s,
      reset: _,
    }
  )
}
function Yt(t, o) {
  let { skill: n, track: a } = t.effect,
    i = n.spawnTargets(a, n, o),
    c = vt(n, a, o, t, i),
    e = {
      clip: t,
      actors: [],
      hero: null,
      clock: 0,
    },
    p = new Map(),
    f = n.impactPoint?.(a, n.hits.length - 1)
  return function (_, s, r, d) {
    let l = _[0]
    ;((e.hero = l), (e.actors.length = 1), (e.actors[0] = l), (e.clock = s), i(e, r))
    for (let z = 1; z < e.actors.length; z++) e.actors[z].previewTarget ??= !0
    c(e, r)
    let k = l.displayYaw ?? l.yaw,
      g = Math.sin(k),
      u = Math.cos(k),
      b = d && f ? d.x - f.x * u - f.z * g : l.x,
      M = d && f ? d.z - f.z * u + f.x * g : l.z,
      w
    for (let z = 1; z < e.actors.length; z++) {
      let y = e.actors[z]
      if (y.opacity <= 0.001) continue
      let T = p.get(y)
      ;(T || p.set(y, (T = {})),
        Object.assign(T, y),
        (T.motionPreview = !0),
        (T.weapon = 'nodachi'),
        (T.x = (y.anchorToCaster ? l.x : b) + y.x * u + y.z * g),
        (T.z = (y.anchorToCaster ? l.z : M) + y.z * u - y.x * g),
        (T.yaw = y.yaw + k),
        _.push(T),
        T.previewTarget && (w ??= T))
    }
    return w
  }
}
function Ot() {
  let t = new WeakMap(),
    o,
    n,
    a
  return {
    reset() {
      o = a = null
    },
    get active() {
      return !!o
    },
    begin(i, c, e, p) {
      ;(t.has(i) || t.set(i, Yt(i, c)), (o = t.get(i)), (n = p - e.time), (a = e.aimPoint))
    },
    draw(i, c, e) {
      return o(i, c - n, e, a)
    },
  }
}
var Lt = 0.394,
  Bt = 0.19,
  st = new WeakMap()
function Dt(t, o, n) {
  if (!t) return
  st.has(t) || st.set(t, yt(t.skill, t.track))
  let a = st.get(t),
    i = a.findLast((p) => p.time <= o.time + 0.016)
  if (!i) return
  let c = n - o.yaw,
    e = i.path.x * Math.cos(c) - i.path.z * Math.sin(c)
  return i.low ? 'low' : Math.abs(e) < 0.58 || i === a.at(-1) ? 'high' : e > 0 ? 'right' : 'left'
}
function qt() {
  let t = createActor(112, 'hero', 0, 0, 0)
  ;((t.weapon = 'nodachi'), (t.previewTarget = t.motionPreview = !0))
  let o = {},
    n,
    a,
    i,
    c,
    e,
    p,
    f,
    m,
    _,
    s
  function r() {
    ;((a = n = void 0),
      (i = c = -1 / 0),
      (m = 'high'),
      (e = p = _ = t.flash = t.opacity = 0),
      (f = 1),
      (s = t.impactPose = null))
  }
  function d(k, g, u, b) {
    let { foe: M, hero: w, attack: z, clock: y } = k,
      T = k.trinity?.echoes?.length,
      x = yawTo(M, w)
    a == null ? (a = x) : T || (a += shortestAngleDelta(a, x) * (1 - Math.exp(-16 * g)))
    let I = (n ?? M.maxHealth) - M.health
    n = M.health
    let O = !1,
      C = !1
    for (let q of k.events)
      (q.kind === 'parry' && (O = !0), (q.kind === 'heavy' || q.kind === 'finish' || q.finisher) && (C = !0))
    if (I > 0 || O) {
      ;(O && (c = y),
        (s =
          t.impactPose?.weight && !u
            ? Object.assign(o, t.impactPose, {
                base: t.clip,
                from: null,
              })
            : null),
        (i = y),
        (m = Dt(b, w, a) ?? (C || O ? 'high' : m === 'left' ? 'right' : 'left')))
      let B = C && !O ? b?.skill.reaction : null
      ;((e = C ? (B?.lift ?? 0.36) : 0),
        (p = C ? (B?.push ?? 0.79) : 0),
        (f = 0.17 + Math.sqrt(e * 0.18)),
        (_ = C ? 0 : O ? 0.32 : 0.16))
    }
    let P = y - i,
      v = u ? 0.32 : 1,
      F = clamp(P / f),
      Y = 1 - smoothStep01((P - f) / 0.28),
      j = _ * smoothStep01(P / 0.069) * (1 - smoothStep01((P - 0.094) / 0.216)),
      W = v * (j + p * F * (1.36 - 0.36 * F) * Y)
    return (
      (t.yaw = a),
      (t.x = M.x - Math.sin(a) * W),
      (t.z = M.z - Math.cos(a) * W),
      (t.y = M.y + v * e * 4 * F * (1 - F)),
      (t.flash = v * 0.52 * (1 - smoothStep01(P / 0.15))),
      (t.opacity = (T ? 0.27 : 0.38) * smoothStep01(k.visualTime / 0.1)),
      z?.id === 'guard'
        ? setClip(t, 'combo_attack_01_01', Lt - Bt + y - z.start)
        : P < 0.64
          ? setClip(t, m === 'low' ? 'gun_hit' : 'hit_combat_f', P)
          : setClip(t, 'idle_combat', y, !0),
      t
    )
  }
  function l(k, g, u, b, M) {
    let w = M ? 0.4 : 1,
      z = b - i
    ;(Mt(k, u, b - c, w),
      z < 0.64 && (g.clip === 'hit_combat_f' || g.clip === 'gun_hit')
        ? (t.impactPose = xt(g, u, u[m], w, s, z))
        : (g.impactPose = t.impactPose = null))
  }
  return (
    r(),
    {
      update: d,
      react: l,
      reset: r,
    }
  )
}
function Ut(t, o, n) {
  let a = new WardenBattle('easy', t, n?.id ?? null, createWardenSimulation),
    { combat: i, foe: c } = a,
    e = new Map(i.content.weapons).set(t, o)
  return (
    n && e.set(n.id, n),
    (i.content = {
      ...i.content,
      weapons: e,
    }),
    (c.health = c.maxHealth = 1e5),
    (c.poiseLimit = 0),
    (c.anchored = !0),
    (a.nextBoss = 1 / 0),
    (a.unit.energy = 1),
    a
  )
}
function Vt(t, o, n) {
  let { combat: a, weapon: i, kit: c } = t,
    e = findWeaponSkill(a, i, o) ?? c.moves.get(o)
  if (!e || e.reaction) throw new RangeError('Unknown preview binding ' + o)
  let { id: p } = e,
    f = c.demo.previews[p],
    m = Math.min(f?.gap ?? c.demo.gap, e.range ?? 1 / 0),
    _ = p === 'ult' ? 1 / 0 : c.ranged ? 12 : m,
    s = e.perfectStart == null ? 0 : (e.perfectStart + e.perfectEnd) / 2,
    r = f?.cues ? 1 : (e.taps ?? 1)
  return {
    binding: o,
    id: p,
    gap: m,
    reach: _,
    aerial: n,
    presses: r,
    cues: f?.cues ?? [
      [
        0,
        p,
        i,
        {
          hold: s,
        },
      ],
    ],
  }
}
function* Xt(t, o) {
  let { unit: n, foe: a } = t
  for (;;) {
    let i = distanceXZ(n, a)
    if (i <= o) return
    yield {
      x: (a.x - n.x) / i,
      z: (a.z - n.z) / i,
    }
  }
}
function Gt(t, o, n, a) {
  return !a || a.aerial || n < o.length - 0.22 || (o.hits && o.next < o.hits.length)
    ? !1
    : distanceXZ(t.unit, t.foe) <= a.reach && t.linkFor(a.id) > 1
}
function Jt(t, o) {
  let n = ut.find((a) => a.id === t)?.moves.attack
  return n ? ((o && n.air ? n.air : n).steps?.length ?? 1) : 1 / 0
}
function* Kt(t, { id: o, reach: n, cues: a, aerial: i, presses: c }, e) {
  if ((yield* Xt(t, n), o === 'ult' && (t.unit.energy = 1), i)) {
    t.press('jump')
    let r = t.clock
    for (; t.clock - r < 0.18;) yield zeroDirection
  }
  for (; !t.linkFor(o);) yield zeroDirection
  let p = o === 'attack' ? Jt(t.weapon, i) : 0,
    f = t.clock,
    m = 0,
    _ = 1,
    s
  do {
    let r = t.clock - f
    if (m < a.length && r >= a[m][0]) {
      let [, l, k, g] = a[m++],
        u = t.press(l, k)
      u &&
        (s = {
          release: u,
          duration: g?.hold ?? 0,
        })
    }
    let d = t.attack
    if (d?.id === o && !t.queue) {
      let l = t.clock - d.start
      ;(s && l >= s.duration && (s.release(), (s = null)), o === 'guard' && l >= 0.19 && t.parry(!0))
      let k = (t.combo > 0 && _ < p) || (d.taps && _ < c)
      if ((k && l >= d.length - 0.05 && (t.press(o), _++), !k && !s && m === a.length && Gt(t, d, l, e)))
        return
    }
    yield zeroDirection
  } while (t.queue || t.attack || t.charging || t.unit.air > t.clock)
}
function* Nt(t, { weapon: o, id: n, hold: a }) {
  let i = t.press(n, o)
  if (!i) return
  let c = t.clock + (a ?? 0)
  for (; t.clock < c;) yield zeroDirection
  i()
}
function Et(t, o, n, { aerial: a = !1, partner: i, idleTime: c = 0 } = {}) {
  let e = Ut(t, o, i),
    p = i && n.length > 1 ? pairedDemo(o, i) : null
  if (p && (n.length !== p.steps.length || p.steps.some((g, u) => g.binding !== n[u])))
    throw new RangeError('Paired bindings must follow the equipped demo')
  let f = p?.steps ?? n.map((g) => Vt(e, g, Array.isArray(a) ? a.includes(g) : a)),
    { tick: m } = e.combat,
    _ = (p?.gap ?? f[0]?.gap ?? o.demo.gap) / 2
  if (((e.unit.time = c), e.stand(_, -_), e.plant(e.hero, !1), i && !p && f[0]?.id === 'ult')) {
    let { marks: g } = e.combat.content.pairing
    ;((e.unit.marks = g.max), (e.unit.markUntil = e.clock + g.duration))
  }
  let s = 0,
    r = !f.length,
    d = 0
  function* l() {
    for (let [M, w] of f.entries()) {
      if (p) for (; e.clock < w.at;) yield zeroDirection
      ;((s = M), p ? yield* Nt(e, w) : yield* Kt(e, w, f[s + 1]))
    }
    let g = f.at(-1),
      u = !i && t === 'nodachi' && g.id === 'ult' ? 1.38 : 0.52,
      b = p ? g.at + 2.95 : e.clock + u
    for (; e.clock < b || e.queue || e.charging || e.attack;) yield zeroDirection
  }
  let k = l()
  return {
    battle: e,
    get binding() {
      return f[s]?.binding
    },
    get index() {
      return s
    },
    get done() {
      return r
    },
    step(g) {
      for (d += g; !r && d + 1e-9 >= m;) {
        d -= m
        let u = k.next()
        if (((r = u.done), r)) break
        ;((e.nextBoss = 1 / 0), e.step(m, u.value))
      }
    },
  }
}
function Qt() {
  let t = new Map(),
    o = {},
    n = {},
    a,
    i,
    c,
    e,
    p,
    f
  function m(s, r) {
    let d = (s.x - a.x) * c,
      l = (s.z - a.z) * c
    ;((r.x = i + d * f + l * p), (r.y = s.y), (r.z = l * f - d * p))
  }
  function _(s, r = t.get(s.id)) {
    return (
      r || t.set(s.id, (r = {})),
      Object.assign(r, s),
      m(s, r),
      (r.yaw = s.yaw + e),
      (r.displayYaw = (s.displayYaw ?? s.yaw) + e),
      r
    )
  }
  return {
    reset() {
      a = null
    },
    set(s, r, d, l) {
      ;((a = s), (i = r), (c = d), (e = l), (p = Math.sin(e)), (f = Math.cos(e)))
    },
    position: m,
    project: _,
    attack(s) {
      let r = s?.slash
      return r
        ? (Object.assign(o, r),
          m(r, o),
          (o.dx = r.dx * f + r.dz * p),
          (o.dz = r.dz * f - r.dx * p),
          (o.travel *= c),
          Object.assign(n, s),
          (n.slash = o),
          n)
        : s
    },
    event(s, r, d) {
      ;(s.actor === r
        ? (s.actor = d)
        : s.actor && isEcho(s.actor) && (s.actor = t.get(s.actor.id) ?? s.actor),
        s.angle != null && (s.angle -= e),
        m(s, s))
    },
  }
}
function stagePreview(t, o, n, a) {
  let i = new ot(),
    c = {
      attack: null,
      boss: {
        chest: new ot(),
      },
    },
    e = {
      skill: null,
      time: 0,
      active: !0,
    },
    p = a?.stageEffects(t, n, a),
    f = kt(t, gt(c), {
      weaponFX: (x) => pt(x, !0, e, p?.fields),
      transparentStage: !0,
      impactScale: {
        heavy: 0.46,
        hit: 0.5,
        finish: 0.57,
        dash: 0.65,
      },
    }),
    m = [],
    _ = Qt(),
    s = qt(),
    r = Ot(),
    d = St(),
    l,
    k,
    g,
    u,
    b,
    M,
    w
  function z(x, I, O, C, P, v, F = !!v, Y) {
    l && T()
    let j = o.actor.clip === I.idle ? o.actor.time : 0
    ;((l = Et(x, I, O, {
      ...Y,
      idleTime: j,
    })),
      (g = C),
      (k = P),
      (u = null),
      (b = v),
      (M = F),
      (w = Math.PI),
      s.reset(),
      r.reset(),
      d.reset())
  }
  function y(x, I, O, C = 0, P = !1) {
    if (u === null && I >= l.battle.combat.tick) {
      let { footwork: S, motionState: $ } = l.battle.hero
      ;(Object.assign(o.actor, {
        footwork: S,
        motionState: $,
      }),
        o.perform([o.actor], 0))
    }
    l.step(I)
    let { battle: v, binding: F, index: Y } = l
    Y !== u && ((u = Y), r.reset(), k(F, Y))
    let { hero: j, foe: W, events: q, visualTime: B } = v,
      R = tagTrinityEvents(v)
    ;((e.paired = !!v.trinity?.paired),
      R
        ? ((e.skill = R.aerial ? at : Z), (e.time = R.t), (w = R.angle + Math.PI / 2))
        : e.skill && (e.time += I))
    let X = M || !!e.skill
    if (X) _.set(W, 0, 1, w)
    else {
      let S = Math.hypot(j.x - W.x, j.z - W.z)
      _.set(j, O, Math.min(1, 1.72 / Math.max(0.01, S)), x - Math.PI)
    }
    let E = _.project(j, o.actor)
    ;((m.length = 0), m.push(E))
    for (let S of v.actors) isEcho(S) && S.opacity > 0.001 && m.push(_.project(S))
    ;(_.position(W, i), (E.aimPoint = j.aimPoint ? i : null))
    let D = o.motion(E.clip),
      G = s.update(v, I, P, D?.effect),
      A = _.project(G)
    if (e.skill) {
      ;(lt(A, e.time, P, e.skill === at), (A.yaw = Math.PI), (A.pitch = 0))
      for (let S of m) ((S.motionPreview = P), P && S !== E && (S.opacity *= 0.26))
    }
    if (
      (M && D?.effect?.skill.spawnTargets
        ? r.begin(D, o.responses, E, v.clock)
        : E.clip !== v.kit.idle && r.reset(),
      r.active
        ? (A = r.draw(m, v.clock, P))
        : (s.react(E, A, o.responses, v.clock, P), A.opacity > 0.001 && m.push(A)),
      (c.attack = _.attack(v.attack)),
      (c.boss.chest.copy(i).y += 1.35),
      o.perform(m, I),
      X && d.frame(n, m, F, B, I, P, C, e),
      g.update(v),
      q.length)
    )
      for (let S of q) _.event(S, j, E)
    ;(b?.update(B, E, A?.opacity > 0.001 ? A : null, q),
      f.update(m, q, I, n, v.clock),
      p?.update(E, f.light, b, P),
      (q.length = 0))
  }
  function T() {
    if (l) {
      let x = o.actor,
        { primary: I, combat: O } = l.battle,
        C = O.content.weapons.get(I).idle
      Object.assign(x, {
        weapon: I,
        secondary: null,
        clip: C,
        loop: !0,
        time: x.clip === C ? x.time : 0,
        x: 0,
        y: 0,
        z: 0,
        opacity: 1,
        pitch: 0,
        displayYaw: null,
        footwork: null,
        stride: null,
        impactPose: null,
        motionPreview: !1,
        motionState: null,
        aimPoint: null,
        previewClip: null,
        visualWeapon: null,
        flash: 0,
        trail: 0,
        dashing: !1,
      })
    }
    ;((m.length = 0),
      (l = null),
      _.reset(),
      r.reset(),
      s.reset(),
      (e.skill = null),
      (e.paired = !1),
      (e.time = 0),
      (c.attack = null),
      (k = g = null),
      f.reset(),
      p?.reset(b),
      (b = null))
  }
  return {
    start: z,
    draw: y,
    stop: T,
    prepare(x) {
      return p ? p.prepare(o.actor.weapon, f, x) : x()
    },
    get height() {
      return l?.battle.hero.y ?? 0
    },
    get done() {
      let x = o.actor?.motionPose
      return l?.done && (!x || (!x.recovering && x.fade === 1))
    },
    get active() {
      return !!l
    },
    dispose() {
      ;(p?.dispose(), f.dispose())
    },
  }
}
export { stagePreview }
