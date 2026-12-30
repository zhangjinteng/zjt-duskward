// 演示按指定片段和目标点驱动角色姿态。切换技能时同步清理闪光、拖尾和冲刺状态。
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
import '../combat/actions.ts'
import '../config/evasion.ts'
import '../skills/get-skills.js'
import '../input/keyboard.js'
import { c as ut } from '../skills/hammer.js'
import '../effects/hammer.js'
import { l as lt, n as Z, o as at } from '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import { O as mt, P as nt } from '../effects/brush-strokes.js'
import { Ic as Vector3 } from '../vendor/three-webgl.js'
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
import { isEcho, createActor, setClip } from '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
function h(clip, o, trim, contact, i, c) {
  return {
    clip,
    length: o,
    trim,
    contact,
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
function It(t, o, n, reduced = !1) {
  let { start, trim, length, contact, audition, clip } = t[o],
    { source, presentation } = wt(n, {
      trim,
      contact: audition ? 0 : contact,
      reduced,
    })
  return {
    start: source(trim),
    end: source(trim + length),
    source,
    presentation,
    lift:
      clip === 'nodachi_ultimate_attack_all'
        ? (r) => 1.12 * V((r - 1.12) / 0.35) * (1 - V((r - 1.61) / 0.34))
        : void 0,
    at: (r) => it(t, start + Math.max(0, Math.min(presentation(r) - trim, length - 1e-6))),
  }
}
function it(t, o) {
  let n = t.findLastIndex((u) => u.start <= o),
    { start, end, trim, from, to: p, accent } = t[n],
    m = Tt((o - start) / (end - start)),
    _ = 0.54 * m + 0.46 * V(m),
    [yaw, pitch, d] = from.map((u, index2) => u + (p[index2] - u) * _),
    l = o - accent,
    k = 0.08 * (V((l + 0.28) / 0.27) - V(l / 0.56)),
    g = 0.055 * (V((l + 0.01) / 0.086) - V((l - 0.076) / 0.32))
  return {
    index: n,
    clock: trim + o - start,
    yaw,
    pitch,
    zoom: d + k - g,
  }
}
var Wt = Math.tan(Math.PI / 10),
  map = new Map(J.map((t) => [t.clip, t])),
  Ct = It(
    J,
    J.findIndex((t) => t.clip === 'nodachi_ultimate_attack_all'),
    Z,
  )
function jt(camera, o, n, a, i, angle, angle2, p, to, m) {
  let { aspect } = camera,
    s = nt(n, i, angle, angle2, 1 / 0),
    from = mt(o, aspect, n, a, i, angle, angle2, p, !0, 0.78, s),
    d = to > from ? lerp(from, to, Math.exp(-m * 7)) : from,
    l = nt(n, i, angle, angle2, d / Wt),
    k = l * Math.cos(angle2)
  return (
    (camera.fov = (360 / Math.PI) * Math.atan(d / l)),
    (camera.near = Math.max(0.15, Math.min(1, l * 0.09))),
    (camera.far = 80),
    camera.position.set(n + k * Math.sin(angle), a + l * Math.sin(angle2), i + k * Math.cos(angle)),
    camera.lookAt(n, a, i),
    camera.setViewOffset(aspect, 1, 0, 0.056, aspect, 1),
    camera.updateMatrixWorld(),
    d
  )
}
function St() {
  let t, o, n, a, from, c, e, p, f, m
  function _() {
    ;((e = f = c = m = null), (a = -1.12), (from = 0.23))
  }
  function s(r, d, l, k, g, u, b, M) {
    let position = d[0],
      aspect = r.aspect
    if ((f !== l && ((f = l), (p = k), (e = null)), M?.skill)) {
      let time = M.time,
        D = Ct.at(time),
        G = M.skill.focus(time),
        A = u ? 0 : Ct.lift(time),
        S = Math.max(1, 1.03 / aspect),
        $ = u ? -1.15 : D.yaw,
        Ft = u ? 0.28 : D.pitch,
        Rt = u ? 5.3 : G.distance * 1.975 * D.zoom
      m = jt(r, d, 0, u ? 2.3 : G.center.y + A, u ? 0 : G.center.z, $ + b, Ft, Rt * S, m, g)
      return
    }
    let skill = position.previewClip?.effect?.skill
    e ??= map.get(skill?.clip)
    let T = k - p,
      x = e && it(J, Math.min(e.end - 0.001, e.start + T)),
      I = u ? 0 : Math.sin(k * 0.94),
      magnitude = Math.hypot(position.x, position.z),
      fraction = smoothStep01((magnitude - 3.8) / 3),
      from2 = u ? -1.12 : (x?.yaw ?? -1.23 + 0.31 * I),
      v = lerp(from2, (aspect < 1.25 ? -0.48 : -1.94) + 0.095 * I, fraction),
      to = u ? 0.23 : (x?.pitch ?? 0.21 + 0.085 * Math.sin(k * 1.37)),
      fraction2 = clamp(x?.zoom ?? 1, 0.9, 1.13),
      paired = M?.paired,
      W = paired ? 4.35 : l === 'ult' || l === 'other_ult' ? 2.48 : 2.07,
      q =
        skill?.clip === 'bow_ultimate_attack_air_all'
          ? smoothStep01(position.time / 0.26) * smoothStep01((skill.contacts.at(-1) - position.time) / 0.52)
          : 0,
      to2 = (paired ? W : W * (u ? 1 : fraction2) + position.y * 0.37) * Math.max(1, 0.9 / aspect) + q * 2.71,
      fraction3 = c == null ? 1 : 1 - Math.exp(-g * 9),
      X = paired ? 0 : lerp(0.58, aspect < 1.25 ? 0.73 : 0.63, fraction)
    ;((t = lerp(t ?? 0, position.x * X, fraction3)),
      (o = lerp(o ?? 0, paired ? 2.35 : 0.92 + position.y * 0.54 + q * 1.46, fraction3)),
      (n = lerp(n ?? 0, position.z * X, fraction3)),
      (a += shortestAngleDelta(a, v) * fraction3),
      (from = lerp(from, to, fraction3)),
      (c = lerp(c ?? 0, to2, fraction3)),
      (m = jt(r, d, t, o, n, a + b, from, c, m, g)))
  }
  return (
    _(),
    {
      frame: s,
      reset: _,
    }
  )
}
function Yt(clip, o) {
  let { skill, track } = clip.effect,
    i = skill.spawnTargets(track, skill, o),
    c = vt(skill, track, o, clip, i),
    e = {
      clip,
      actors: [],
      hero: null,
      clock: 0,
    },
    map2 = new Map(),
    position = skill.impactPoint?.(track, skill.hits.length - 1)
  return function (_, clock, r, position2) {
    let hero = _[0]
    ;((e.hero = hero), (e.actors.length = 1), (e.actors[0] = hero), (e.clock = clock), i(e, r))
    for (let index2 = 1; index2 < e.actors.length; index2++) e.actors[index2].previewTarget ??= !0
    c(e, r)
    let angle = hero.displayYaw ?? hero.yaw,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      b = position2 && position ? position2.x - position.x * cosine - position.z * sine : hero.x,
      M = position2 && position ? position2.z - position.z * cosine + position.x * sine : hero.z,
      w
    for (let index3 = 1; index3 < e.actors.length; index3++) {
      let actor = e.actors[index3]
      if (actor.opacity <= 0.001) continue
      let T = map2.get(actor)
      ;(T || map2.set(actor, (T = {})),
        Object.assign(T, actor),
        (T.motionPreview = !0),
        (T.weapon = 'nodachi'),
        (T.x = (actor.anchorToCaster ? hero.x : b) + actor.x * cosine + actor.z * sine),
        (T.z = (actor.anchorToCaster ? hero.z : M) + actor.z * cosine - actor.x * sine),
        (T.yaw = actor.yaw + angle),
        _.push(T),
        T.previewTarget && (w ??= T))
    }
    return w
  }
}
function Ot() {
  let weakMap = new WeakMap(),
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
      ;(weakMap.has(i) || weakMap.set(i, Yt(i, c)), (o = weakMap.get(i)), (n = p - e.time), (a = e.aimPoint))
    },
    draw(i, c, e) {
      return o(i, c - n, e, a)
    },
  }
}
var Lt = 0.394,
  Bt = 0.19,
  weakMap2 = new WeakMap()
function Dt(t, o, n) {
  if (!t) return
  weakMap2.has(t) || weakMap2.set(t, yt(t.skill, t.track))
  let a = weakMap2.get(t),
    i = a.findLast((p) => p.time <= o.time + 0.016)
  if (!i) return
  let angle = n - o.yaw,
    e = i.path.x * Math.cos(angle) - i.path.z * Math.sin(angle)
  return i.low ? 'low' : Math.abs(e) < 0.58 || i === a.at(-1) ? 'high' : e > 0 ? 'right' : 'left'
}
function qt() {
  let actor = createActor(112, 'hero', 0, 0, 0)
  ;((actor.weapon = 'nodachi'), (actor.previewTarget = actor.motionPreview = !0))
  let o = {},
    n,
    yaw,
    i,
    c,
    e,
    p,
    f,
    m,
    _,
    s
  function r() {
    ;((yaw = n = void 0),
      (i = c = -1 / 0),
      (m = 'high'),
      (e = p = _ = actor.flash = actor.opacity = 0),
      (f = 1),
      (s = actor.impactPose = null))
  }
  function d(k, g, u, b) {
    let { foe, hero, attack, clock } = k,
      T = k.trinity?.echoes?.length,
      yaw2 = yawTo(foe, hero)
    yaw == null ? (yaw = yaw2) : T || (yaw += shortestAngleDelta(yaw, yaw2) * (1 - Math.exp(-16 * g)))
    let I = (n ?? foe.maxHealth) - foe.health
    n = foe.health
    let O = !1,
      C = !1
    for (let event of k.events)
      (event.kind === 'parry' && (O = !0), (event.kind === 'heavy' || event.kind === 'finish' || event.finisher) && (C = !0))
    if (I > 0 || O) {
      ;(O && (c = clock),
        (s =
          actor.impactPose?.weight && !u
            ? Object.assign(o, actor.impactPose, {
                base: actor.clip,
                from: null,
              })
            : null),
        (i = clock),
        (m = Dt(b, hero, yaw) ?? (C || O ? 'high' : m === 'left' ? 'right' : 'left')))
      let B = C && !O ? b?.skill.reaction : null
      ;((e = C ? (B?.lift ?? 0.36) : 0),
        (p = C ? (B?.push ?? 0.79) : 0),
        (f = 0.17 + Math.sqrt(e * 0.18)),
        (_ = C ? 0 : O ? 0.32 : 0.16))
    }
    let time = clock - i,
      v = u ? 0.32 : 1,
      fraction = clamp(time / f),
      Y = 1 - smoothStep01((time - f) / 0.28),
      j = _ * smoothStep01(time / 0.069) * (1 - smoothStep01((time - 0.094) / 0.216)),
      W = v * (j + p * fraction * (1.36 - 0.36 * fraction) * Y)
    return (
      (actor.yaw = yaw),
      (actor.x = foe.x - Math.sin(yaw) * W),
      (actor.z = foe.z - Math.cos(yaw) * W),
      (actor.y = foe.y + v * e * 4 * fraction * (1 - fraction)),
      (actor.flash = v * 0.52 * (1 - smoothStep01(time / 0.15))),
      (actor.opacity = (T ? 0.27 : 0.38) * smoothStep01(k.visualTime / 0.1)),
      attack?.id === 'guard'
        ? setClip(actor, 'combo_attack_01_01', Lt - Bt + clock - attack.start)
        : time < 0.64
          ? setClip(actor, m === 'low' ? 'gun_hit' : 'hit_combat_f', time)
          : setClip(actor, 'idle_combat', clock, !0),
      actor
    )
  }
  function l(k, g, u, b, M) {
    let w = M ? 0.4 : 1,
      z = b - i
    ;(Mt(k, u, b - c, w),
      z < 0.64 && (g.clip === 'hit_combat_f' || g.clip === 'gun_hit')
        ? (actor.impactPose = xt(g, u, u[m], w, s, z))
        : (g.impactPose = actor.impactPose = null))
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
  let wardenBattle = new WardenBattle('easy', t, n?.id ?? null, createWardenSimulation),
    { combat, foe } = wardenBattle,
    weapons = new Map(combat.content.weapons).set(t, o)
  return (
    n && weapons.set(n.id, n),
    (combat.content = {
      ...combat.content,
      weapons,
    }),
    (foe.health = foe.maxHealth = 1e5),
    (foe.poiseLimit = 0),
    (foe.anchored = !0),
    (wardenBattle.nextBoss = 1 / 0),
    (wardenBattle.unit.energy = 1),
    wardenBattle
  )
}
function Vt(t, binding2, aerial) {
  let { combat, weapon, kit } = t,
    e = findWeaponSkill(combat, weapon, binding2) ?? kit.moves.get(binding2)
  if (!e || e.reaction) throw new RangeError('Unknown preview binding ' + binding2)
  let { id: p } = e,
    preview = kit.demo.previews[p],
    m = Math.min(preview?.gap ?? kit.demo.gap, e.range ?? 1 / 0),
    reach = p === 'ult' ? 1 / 0 : kit.ranged ? 12 : m,
    hold = e.perfectStart == null ? 0 : (e.perfectStart + e.perfectEnd) / 2,
    presses = preview?.cues ? 1 : (e.taps ?? 1)
  return {
    binding: binding2,
    id: p,
    gap: m,
    reach,
    aerial,
    presses,
    cues: preview?.cues ?? [
      [
        0,
        p,
        weapon,
        {
          hold,
        },
      ],
    ],
  }
}
function* Xt(t, o) {
  let { unit, foe } = t
  for (;;) {
    let distance = distanceXZ(unit, foe)
    if (distance <= o) return
    yield {
      x: (foe.x - unit.x) / distance,
      z: (foe.z - unit.z) / distance,
    }
  }
}
function Gt(t, o, n, a) {
  return !a || a.aerial || n < o.length - 0.22 || (o.hits && o.next < o.hits.length)
    ? !1
    : distanceXZ(t.unit, t.foe) <= a.reach && t.linkFor(a.id) > 1
}
function Jt(t, o) {
  let attack = ut.find((a) => a.id === t)?.moves.attack
  return attack ? ((o && attack.air ? attack.air : attack).steps?.length ?? 1) : 1 / 0
}
function* Kt(t, { id: o, reach, cues, aerial, presses }, e) {
  if ((yield* Xt(t, reach), o === 'ult' && (t.unit.energy = 1), aerial)) {
    t.press('jump')
    let clock = t.clock
    for (; t.clock - clock < 0.18;) yield zeroDirection
  }
  for (; !t.linkFor(o);) yield zeroDirection
  let p = o === 'attack' ? Jt(t.weapon, aerial) : 0,
    clock2 = t.clock,
    m = 0,
    _ = 1,
    s
  do {
    let r = t.clock - clock2
    if (m < cues.length && r >= cues[m][0]) {
      let [, l, k, g] = cues[m++],
        release = t.press(l, k)
      release &&
        (s = {
          release,
          duration: g?.hold ?? 0,
        })
    }
    let attack = t.attack
    if (attack?.id === o && !t.queue) {
      let l = t.clock - attack.start
      ;(s && l >= s.duration && (s.release(), (s = null)), o === 'guard' && l >= 0.19 && t.parry(!0))
      let k = (t.combo > 0 && _ < p) || (attack.taps && _ < presses)
      if ((k && l >= attack.length - 0.05 && (t.press(o), _++), !k && !s && m === cues.length && Gt(t, attack, l, e)))
        return
    }
    yield zeroDirection
  } while (t.queue || t.attack || t.charging || t.unit.air > t.clock)
}
function* Nt(t, { weapon, id: n, hold }) {
  let i = t.press(n, weapon)
  if (!i) return
  let c = t.clock + (hold ?? 0)
  for (; t.clock < c;) yield zeroDirection
  i()
}
function Et(t, o, n, { aerial = !1, partner, idleTime = 0 } = {}) {
  let battle = Ut(t, o, partner),
    p = partner && n.length > 1 ? pairedDemo(o, partner) : null
  if (p && (n.length !== p.steps.length || p.steps.some((step, index2) => step.binding !== n[index2])))
    throw new RangeError('Paired bindings must follow the equipped demo')
  let f = p?.steps ?? n.map((g) => Vt(battle, g, Array.isArray(aerial) ? aerial.includes(g) : aerial)),
    { tick } = battle.combat,
    _ = (p?.gap ?? f[0]?.gap ?? o.demo.gap) / 2
  if (((battle.unit.time = idleTime), battle.stand(_, -_), battle.plant(battle.hero, !1), partner && !p && f[0]?.id === 'ult')) {
    let { marks } = battle.combat.content.pairing
    ;((battle.unit.marks = marks.max), (battle.unit.markUntil = battle.clock + marks.duration))
  }
  let s = 0,
    r = !f.length,
    d = 0
  function* l() {
    for (let [M, w] of f.entries()) {
      if (p) for (; battle.clock < w.at;) yield zeroDirection
      ;((s = M), p ? yield* Nt(battle, w) : yield* Kt(battle, w, f[s + 1]))
    }
    let g = f.at(-1),
      u = !partner && t === 'nodachi' && g.id === 'ult' ? 1.38 : 0.52,
      b = p ? g.at + 2.95 : battle.clock + u
    for (; battle.clock < b || battle.queue || battle.charging || battle.attack;) yield zeroDirection
  }
  let k = l()
  return {
    battle,
    get binding() {
      return f[s]?.binding
    },
    get index() {
      return s
    },
    get done() {
      return r
    },
    step(delta) {
      for (d += delta; !r && d + 1e-9 >= tick;) {
        d -= tick
        let u = k.next()
        if (((r = u.done), r)) break
        ;((battle.nextBoss = 1 / 0), battle.step(tick, u.value))
      }
    },
  }
}
function Qt() {
  let map2 = new Map(),
    slash = {},
    n = {},
    position,
    i,
    c,
    angle,
    p,
    f
  function m(position2, position3) {
    let d = (position2.x - position.x) * c,
      l = (position2.z - position.z) * c
    ;((position3.x = i + d * f + l * p), (position3.y = position2.y), (position3.z = l * f - d * p))
  }
  function _(s, r = map2.get(s.id)) {
    return (
      r || map2.set(s.id, (r = {})),
      Object.assign(r, s),
      m(s, r),
      (r.yaw = s.yaw + angle),
      (r.displayYaw = (s.displayYaw ?? s.yaw) + angle),
      r
    )
  }
  return {
    reset() {
      position = null
    },
    set(s, r, d, l) {
      ;((position = s), (i = r), (c = d), (angle = l), (p = Math.sin(angle)), (f = Math.cos(angle)))
    },
    position: m,
    project: _,
    attack(s) {
      let slash2 = s?.slash
      return slash2
        ? (Object.assign(slash, slash2),
          m(slash2, slash),
          (slash.dx = slash2.dx * f + slash2.dz * p),
          (slash.dz = slash2.dz * f - slash2.dx * p),
          (slash.travel *= c),
          Object.assign(n, s),
          (n.slash = slash),
          n)
        : s
    },
    event(s, r, actor) {
      ;(s.actor === r
        ? (s.actor = actor)
        : s.actor && isEcho(s.actor) && (s.actor = map2.get(s.actor.id) ?? s.actor),
        s.angle != null && (s.angle -= angle),
        m(s, s))
    },
  }
}
function stagePreview(t, o, n, a) {
  let vector3 = new Vector3(),
    c = {
      attack: null,
      boss: {
        chest: new Vector3(),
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
    let idleTime = o.actor.clip === I.idle ? o.actor.time : 0
    ;((l = Et(x, I, O, {
      ...Y,
      idleTime,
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
  function y(x, I, O, C = 0, motionPreview = !1) {
    if (u === null && I >= l.battle.combat.tick) {
      let { footwork, motionState } = l.battle.hero
      ;(Object.assign(o.actor, {
        footwork,
        motionState,
      }),
        o.perform([o.actor], 0))
    }
    l.step(I)
    let { battle, binding: binding2, index: index2 } = l
    index2 !== u && ((u = index2), r.reset(), k(binding2, index2))
    let { hero, foe, events, visualTime } = battle,
      R = tagTrinityEvents(battle)
    ;((e.paired = !!battle.trinity?.paired),
      R
        ? ((e.skill = R.aerial ? at : Z), (e.time = R.t), (w = R.angle + Math.PI / 2))
        : e.skill && (e.time += I))
    let X = M || !!e.skill
    if (X) _.set(foe, 0, 1, w)
    else {
      let magnitude = Math.hypot(hero.x - foe.x, hero.z - foe.z)
      _.set(hero, O, Math.min(1, 1.72 / Math.max(0.01, magnitude)), x - Math.PI)
    }
    let E = _.project(hero, o.actor)
    ;((m.length = 0), m.push(E))
    for (let actor of battle.actors) isEcho(actor) && actor.opacity > 0.001 && m.push(_.project(actor))
    ;(_.position(foe, vector3), (E.aimPoint = hero.aimPoint ? vector3 : null))
    let D = o.motion(E.clip),
      G = s.update(battle, I, motionPreview, D?.effect),
      A = _.project(G)
    if (e.skill) {
      ;(lt(A, e.time, motionPreview, e.skill === at), (A.yaw = Math.PI), (A.pitch = 0))
      for (let S of m) ((S.motionPreview = motionPreview), motionPreview && S !== E && (S.opacity *= 0.26))
    }
    if (
      (M && D?.effect?.skill.spawnTargets
        ? r.begin(D, o.responses, E, battle.clock)
        : E.clip !== battle.kit.idle && r.reset(),
      r.active
        ? (A = r.draw(m, battle.clock, motionPreview))
        : (s.react(E, A, o.responses, battle.clock, motionPreview), A.opacity > 0.001 && m.push(A)),
      (c.attack = _.attack(battle.attack)),
      (c.boss.chest.copy(vector3).y += 1.35),
      o.perform(m, I),
      X && d.frame(n, m, binding2, visualTime, I, motionPreview, C, e),
      g.update(battle),
      events.length)
    )
      for (let event of events) _.event(event, hero, E)
    ;(b?.update(visualTime, E, A?.opacity > 0.001 ? A : null, events),
      f.update(m, events, I, n, battle.clock),
      p?.update(E, f.light, b, motionPreview),
      (events.length = 0))
  }
  function T() {
    if (l) {
      let actor = o.actor,
        { primary, combat } = l.battle,
        idle = combat.content.weapons.get(primary).idle
      Object.assign(actor, {
        weapon: primary,
        secondary: null,
        clip: idle,
        loop: !0,
        time: actor.clip === idle ? actor.time : 0,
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
      let motionPose = o.actor?.motionPose
      return l?.done && (!motionPose || (!motionPose.recovering && motionPose.fade === 1))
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
