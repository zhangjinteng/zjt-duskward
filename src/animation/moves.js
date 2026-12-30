// 八方向移动曲线按前、左前、左、左后、后、右后、右、右前排列。增删采样时保持各武器的方向下标一致。
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as THREE from 'three' */
/** @import * as LibraryTypes from './library.ts' */
/** @import * as ContractsTypes from '../skills/weapon-motions/contracts.ts' */
/** @import * as MotionTypes from './motions.ts' */
/** @import * as Sk from '../skills/combat.ts' */
import { mapClips } from './clips.js'
import { createWeaponTrail } from '../effects/weapon-trails.js'
import { N as L } from '../skills/techniques.js'
import { a as D, b as U, d as b } from '../skills/hammer.js'
import { d as G } from '../effects/hammer.js'
import { c as q } from '../effects/skills.js'
import { J as H, M as _ } from '../effects/brush-strokes.js'
import { Ic as Vector3, Qc as Matrix4, dd as O, fd as BufferGeometry } from '../vendor/three-webgl.js'
import { clamp } from './idle.ts'
var ct = ['fwd', 'fl', 'l', 'bl', 'bwd', 'br', 'r', 'fr'],
  k = (/** @type {number} */ t, /** @type {number} */ r) => [t, r - t],
  /** @type {Record<string,MotionTypes.Profile>} */ V = {
    'sword-shield': {
      walk: [1.3667, 1.68, [0.237, 0.237, 0.237, 0.239, 0.239, 0.239, 0.237, 0.237]],
      jog: [0.8333, 4.04, [0.381, 0.381, 0.381, 0.238, 0.238, 0.233, 0.381, 0.381]],
      lateral: [0.8333, 3.85, [0.204, 0.205]],
      sprint: [0.5, 7.16, 0.337],
    },
    bow: {
      walk: [1.0667, 1.75, [0.258, 0.258, 0.262, 0.225, 0.226, 0.225, 0.251, 0.258]],
      jog: [0.6833, 4.45, [0.925, 0.925, 0.919, 0.56, 0.56, 0.56, 0.903, 0.925]],
      backStrafe: [0.6833, 4.1, [0.567, 0.553]],
      sprint: [0.4833, 7.69, 0.191],
    },
    'dual-swords': {
      walk: [1.0667, 1.75, [0.254, 0.254, 0.263, 0.229, 0.229, 0.227, 0.257, 0.254]],
      jog: [0.6833, 4.45, [0.917, 0.917, 0.922, 0.556, 0.556, 0.556, 0.922, 0.917]],
      backStrafe: [0.6833, 4.1, [0.554, 0.562]],
      sprint: [0.4833, 7.69, 0.189],
    },
    fists: {
      walk: [
        1.0833,
        [1.77, 1.68, 1.78, 1.78, 1.77, 1.78, 1.73, 1.68],
        [0.261, 0.261, 0.261, 0.224, 0.224, 0.224, 0.26, 0.261],
      ],
      jog: [
        0.6833,
        [4.62, 4.26, 4.79, 4.82, 4.82, 4.82, 4.79, 4.26],
        [0.18, 0.179, 0.179, 0.791, 0.791, 0.791, 0.179, 0.174],
      ],
      backStrafe: [0.6833, [5.17, 4.64], [0.788, 0.796]],
      sprint: [0.4833, 8.54, 0.183],
    },
    scythe: {
      walk: [1.05, 1.78, [0.019, 0.019, 0.96, 0.915, 0.915, 0.915, 0.966, 0.019]],
      jog: [0.6833, 4.45, [0.926, 0.925, 0.919, 0.56, 0.56, 0.56, 0.903, 0.925]],
      backStrafe: [0.6833, 4.45, [0.566, 0.558]],
      sprint: [0.4833, 7.69, 0.179],
    },
    staff: {
      walk: [
        1.0667,
        [1.77, 1.77, 1.76, 1.75, 1.75, 1.75, 1.81, 1.77],
        [0.254, 0.254, 0.263, 0.228, 0.228, 0.228, 0.257, 0.254],
      ],
      jog: [
        0.6833,
        [4.46, 4.27, 4.47, 4.27, 4.46, 4.27, 4.47, 4.27],
        [0.917, 0.917, 0.922, 0.556, 0.556, 0.556, 0.922, 0.917],
      ],
      backStrafe: [0.6833, 4.47, [0.554, 0.562]],
      sprint: [0.4833, 8.09, 0.189],
    },
    greatsword: {
      walk: [
        1.0833,
        [1.77, 1.85, 1.77, 1.92, 1.73, 1.92, 1.83, 1.85],
        [0.264, 0.265, 0.257, 0.217, 0.221, 0.218, 0.265, 0.265],
      ],
      jog: [
        0.6833,
        [4.5, 4.31, 4.51, 4.31, 4.5, 4.31, 4.51, 4.31],
        [0.917, 0.92, 0.923, 0.56, 0.56, 0.56, 0.923, 0.921],
      ],
      backStrafe: [0.6833, 4.51, [0.56, 0.56]],
      sprint: [0.4833, 8.16, 0.191],
    },
    spear: {
      walk: [
        1.0667,
        [1.75, 1.75, 1.75, 1.74, 1.74, 1.74, 1.75, 1.75],
        [0.258, 0.258, 0.262, 0.225, 0.226, 0.225, 0.251, 0.258],
      ],
      jog: [0.6833, 4.45, [0.925, 0.925, 0.919, 0.56, 0.56, 0.56, 0.903, 0.925]],
      backStrafe: [0.6833, 4.45, [0.567, 0.553]],
      sprint: [0.4833, 7.69, 0.191],
    },
    hammer: {
      shift: {
        jog: k(2.12, 2.52),
        strafe: k(1.28, 1.85),
        lateral: k(2.52, 1.85),
        sprint: k(2.52, 4.67),
      },
      walk: [
        [1.0333, 1.0333, 1.0333, 0.9667, 0.9667, 0.9667, 1.0333, 1.0333],
        [2.14, 2.14, 1.28, 2.12, 2.12, 2.12, 1.28, 2.14],
        [0.805, 0.805, 0.781, 0.763, 0.764, 0.763, 0.687, 0.805],
      ],
      jog: [
        0.9667,
        [2.52, 2.52, 2.52, 2.38, 2.52, 2.38, 2.52, 2.52],
        [0.958, 0.958, 0.954, 0.772, 0.56, 0.769, 0.953, 0.957],
      ],
      lateral: [0.9667, 1.85, [0.757, 0.828]],
      sprint: [0.6333, 4.67, 0.705],
    },
  },
  N = (/** @type {MotionTypes.Direction} */ t, /** @type {number} */ r) => (Array.isArray(t) ? t[r] : t)
/** @returns {MotionTypes.Strides} */ function Y(/** @type {string} */ t, /** @type {(src:string)=>string} */ r) {
  let { walk, jog, lateral, backStrafe, sprint } = V[t],
    i = t.replace('-', '_') + '_stride_',
    c = /** @returns {Sk.Cycle} */ (/** @type {string} */ m, /** @type {MotionTypes.Speeds} */ [f, p, u], /** @type {number} */ h) => [r(i + m), N(f, h), N(p, h), u[h]],
    l = (/** @type {string} */ m, /** @type {MotionTypes.Speeds} */ f) => Object.fromEntries(ct.map((p, index) => [p, c(m + '_' + p, f, index)])),
    d = (/** @type {string} */ m, /** @type {MotionTypes.Speeds|undefined} */ f) => (f ? ['l', 'r'].map((p, index) => c('jog_' + m + '_' + p, f, index)) : [])
  return {
    walk: l('walk', walk),
    jog: l('jog', jog),
    lateral: backStrafe ? d('back', backStrafe) : d('wide', lateral),
    sprint: [r(i + 'sprint'), ...sprint],
  }
}
function J(/** @type {string} */ t) {
  let { walk, jog, lateral, sprint } = Y(t, (o) => o)
  return [...Object.values(walk), ...Object.values(jog), ...lateral, sprint].map(([o]) => o)
}
function K(/** @type {string} */ t, /** @type {string} */ idle, /** @type {string[]} */ upper) {
  let { shift, backStrafe } = V[t]
  return L({
    ...Y(t, _),
    idle,
    upper,
    freeSprint: !0,
    shift: shift ?? {
      jog: [1.78, 2.67],
      strafe: [1.78, 2.67],
      lateral: backStrafe ? [3.14, 1.21] : [3.1, 1.15],
      lateralYaw: backStrafe ? [Math.PI / 2, Math.PI / 16] : null,
      sprint: [4.45, 3.24],
    },
  })
}
var landing = 'jump_combat_end_0',
  jumpToRun = 'jump_combat_to_run_f_0',
  guard = 'block_end',
  roll = 'roll_combat_to_run_f_0',
  dash = 'dodge_combat_to_run_f_0',
  j = {
    landing,
    jumpToRun,
    guard,
    roll,
    dash,
  },
  dt = {
    nodachi: {
      landing,
      jumpToRun,
    },
    'gun-sword': {
      landing,
      jumpToRun,
    },
    gunner: {
      landing: 'jump_end',
      shotLeft: 'atk_handshoot_l_end',
      shotRight: 'atk_handshoot_r_end',
    },
    'sword-shield': {
      landing: 'jump_end',
      guard: 'guard_end',
    },
    bow: j,
    'dual-swords': {
      landing,
      jumpToRun: 'jump_combat_to_run',
      guard,
      roll: 'roll_to_run_combat_f_0',
    },
    fists: {
      landing: 'jump_0_end',
      guard,
      roll: 'roll_to_run_f',
    },
    scythe: j,
    staff: {
      ...j,
      landing: 'jump_combat_stop_0',
    },
    greatsword: {
      landing,
      guard,
      dash,
    },
    spear: j,
    hammer: {
      landing: 'grz_jump_end',
      guard: 'grz_guard_end',
    },
  },
  /** @type {Record<string,number[]>} */ pt = {
    nodachi: [0.2, 0.175],
    'gun-sword': [0.2, 0.175],
    gunner: [0.525],
    'sword-shield': [0.29],
    bow: [0.2, 0.175],
    'dual-swords': [0.15, 0.2],
    fists: [0.14],
    scythe: [0.2, 0.175],
    staff: [0.165, 0.2],
    greatsword: [0.15],
    spear: [0.2, 0.175],
    hammer: [0.22],
  },
  /** @type {Record<string,([string,number]|null)[]>} */ mt = {
    'sword-shield': [
      ['atk_3combo_b_1', 0.51],
      ['atk_3combo_b_2', 0.515],
    ],
    bow: [
      ['combo_attack_01_01', 0.91],
      ['combo_attack_01_02', 0.953],
      ['combo_attack_01_03', 1.007],
    ],
    'dual-swords': [null],
    fists: [['coolhandtohand_combod01', 0.45], null],
    scythe: [null],
    staff: [
      ['combo_attack_01_01', 0.5],
      ['combo_attack_01_02', 0.565],
      ['combo_attack_01_03', 0.43],
    ],
    greatsword: [
      ['combo_attack_03_01', 0.66],
      ['combo_attack_03_02', 0.665],
      ['combo_attack_03_03', 0.54],
      null,
    ],
    spear: [null, null, null],
    hammer: [null, null],
  }
function W(/** @type {string} */ t, /** @type {Record<string,string>} */ r) {
  let n = t === 'gunner' ? 'gun' : t.replace('-', '_'),
    a = (/** @type {string} */ i) => n + '_' + i,
    s = Object.fromEntries(Object.entries(r).map(([i, c]) => [i, a(c)])),
    o = mt[t] ?? [],
    e = o.map((i) => i && a(i[0]))
  return {
    moves: Object.freeze(s),
    attacks: Object.freeze(e),
    times: Object.freeze(o.map((i) => i && i[1])),
    clips: Object.freeze([...Object.values(s), ...e.filter(Boolean)]),
  }
}
var map = new Map(Object.entries(dt).map(([t, r]) => [t, W(t, r)])),
  v = W('', {}),
  X = (/** @type {string} */ t) => (map.get(t) ?? v).clips,
  vt = (/** @type {string} */ t) => (map.get(t) ?? v).attacks,
  At = (/** @type {string} */ t) => (map.get(t) ?? v).times,
  St = (/** @type {string} */ t) => (map.get(t) ?? v).moves
function zt(/** @type {string} */ t, r = !1) {
  let [n = 0, a = n] = pt[t] ?? []
  return r ? a : n
}
var $ = ['f_0', 'l_90', 'b_180', 'r_90'],
  I = (/** @type {string} */ t) => $.map((r) => t + '_combat_' + r),
  A = {
    idle: 'idle_combat',
    jump: 'jump_combat_loop_0',
    double: 'double_jump_combat_0',
    hit: 'hit_combat_f',
    airHit: 'hit_combat_air_f',
    death: 'hit_combat_death',
    guard: 'block_start',
    counter: 'parry_counter_attack_l',
    dash: I('dodge'),
    roll: I('roll'),
    evade: I('dodge_air'),
  },
  ut = {
    idle: 'idle_a',
    jump: 'jump_loop',
    double: 'jump_start',
    hit: 'dmg_a',
    airHit: 'dmg_down_f_fall_loop',
    death: 'dmg_die',
    guard: 'guard_start',
    airGuard: 'jump_guard',
    counter: 'guard_parrying',
    dash: ['dodge_front', 'dodge_left', 'dodge_back', 'dodge_right'],
    roll: ['dodge_front', 'dodge_left', 'dodge_back_rolling', 'dodge_right'],
  },
  fists = {
    idle: 'idle_combat',
    jump: 'jump_0_loop',
    double: 'double_jump_0',
    hit: 'hit_f',
    airHit: 'hit_air_1',
    death: 'hit_death',
    guard: 'block_start',
    counter: 'parry_counter',
    dash: ['dodge_front', 'dodge_l', 'dodge_back', 'dodge_r'],
    roll: $.map((t) => 'roll_' + t),
    evade: ['dodge_air_front', 'dodge_air_l', 'dodge_air_back', 'dodge_air_r'],
  },
  Z = ['grz_dodge_f', 'grz_dodge_l', 'grz_dodge_b', 'grz_dodge_r'],
  hammer = {
    idle: 'grz_idle',
    jump: 'grz_jump_loop',
    double: 'grz_double_jump_start',
    hit: 'grz_dmg_f',
    airHit: 'grz_dmg_f_big',
    death: 'grz_die',
    guard: 'grz_guard_start',
    counter: 'grz_attack_basic_a',
    dash: Z,
    roll: Z,
  },
  gt = {
    'sword-shield': ut,
    fists,
    hammer,
    staff: {
      ...A,
      evade: ['dodge_combat_air_f_0', ...A.evade.slice(1)],
    },
    greatsword: {
      ...A,
      idle: 'dynamicgreatsword_idle',
      double: 'jump_combat_start_0',
      counter: 'parry_counter_attack',
    },
  },
  set = new Set(['sword-shield', 'bow', 'dual-swords'])
/** @returns {MotionTypes.Movement} */ function tt(/** @type {Pick<BoundariesTypes.WeaponBlueprint,'id'>} */ t, /** @type {(src:string)=>string} */ r) {
  let n = /** @type {Partial<Record<BoundariesTypes.WeaponBlueprint["id"], MotionTypes.Movement>>} */ (gt)[t.id] ?? A,
    a = t.id.replaceAll('-', '_') + '_',
    s = (/** @type {string} */ o) => r(a + o)
  return /** @type {MotionTypes.Movement} */ (Object.fromEntries(Object.entries(n).map(([o, e]) => [o, Array.isArray(e) ? e.map(s) : s(e)])))
}
var Tt = (/** @type {MotionTypes.Weapon} */ t) => tt(t, _)
function rt(/** @type {MotionTypes.Weapon} */ t) {
  let r = tt(t, (s) => s),
    n = Object.values(r).flat(),
    a = b(t).map((s) => s.sourceClip ?? s.skill.clip)
  return {
    file: 'solo-' + t.id,
    clips: [...new Set([...n, ...a, ...J(t.id), ...X(t.id)])],
    idle: _(r.idle),
    requiresGrips: set.has(t.id),
  }
}
function Et(/** @type {MotionTypes.Weapon} */ t, /** @type {{idle:string,jump:string,double:string,airHit:string,death:string,evade?:string[],airGuard?:string}} */ r) {
  let n = b(t)
      .filter((o) => o.strafe || o.sidestep)
      .map((o) => o.clip),
    a = Object.values(t.moves)
      .filter((o) => o.air)
      .map((o) => /** @type {MotionTypes.Strike} */ (o.air).clip),
    s = Object.values(t.moves)
      .filter((o) => o.lift || o.flight)
      .map((o) => o.clip)
  return {
    gait: K(t.id, r.idle, n),
    fall: {
      clip: r.jump,
    },
    air: [r.double, r.airHit, r.death, ...a, ...s, ...(r.evade ?? []), ...(r.airGuard ? [r.airGuard] : [])],
    squaresUp: !0,
  }
}
var ot = ['root', 'chest', 'base', 'tip', 'shield'],
  T = [...ot, 'normal', 'up', 'forward'],
  g = T.length * 3
var bt = Object.fromEntries(ot.map((t, index) => [t, index * 3]))
/** @returns {ContractsTypes.Frame & Record<string, THREE.Vector3>} */ function wt() {
  return /** @type {ContractsTypes.Frame & Record<string, THREE.Vector3>} */ (Object.fromEntries(T.map((t) => [t, new Vector3()])))
}
function et(/** @type {{times:Float32Array;data:Float32Array}} */ { times, data }) {
  if (times.length < 2 || data.length !== times.length * g) throw new Error('Invalid skill track')
  let vector3 = new Vector3()
  function a(/** @type {number} */ o) {
    let e = 0,
      i = times.length - 1
    for (; i - e > 1;) {
      let c = (e + i) >> 1
      o < times[c] ? (i = c) : (e = c)
    }
    return e
  }
  let s = (/** @type {number} */ o, /** @type {number} */ e) => clamp((o - times[e]) / (times[e + 1] - times[e]))
  return {
    point(/** @type {number} */ o, /** @type {string} */ e, /** @type {THREE.Vector3} */ i) {
      let c = bt[e]
      if (!Number.isInteger(c)) throw new Error('Unknown skill position ' + e)
      let l = a(o),
        d = l * g + c
      return i.fromArray(data, d).lerp(vector3.fromArray(data, d + g), s(o, l))
    },
    sample(/** @type {number} */ o, e = wt()) {
      let i = a(o),
        to = s(o, i),
        l = i * g
      for (let d of T) (e[d].fromArray(data, l).lerp(vector3.fromArray(data, l + g), to), (l += 3))
      return (
        e.forward.normalize(),
        e.normal.normalize(),
        e.up.addScaledVector(e.normal, -e.normal.dot(e.up)).normalize(),
        e
      )
    },
  }
}
/** @returns {NonNullable<import('../effects/rig.ts').PropClip['previewProp']>} */ function nt(/** @type {LibraryTypes.HammerMesh} */ { positions, normals, groups }) {
  let rotationY = new Matrix4().makeRotationY(-Math.PI / 2)
  function s(/** @type {import('../effects/rig.ts').Part} */ o) {
    let e = new O(positions, 3),
      i = new O(normals, 3)
    for (let [c, l] of Object.entries(groups)) {
      let bufferGeometry = new BufferGeometry()
      ;(bufferGeometry.setAttribute('position', e), bufferGeometry.setAttribute('normal', i), bufferGeometry.setIndex(l), o(/** @type {import('../effects/rig.ts').Tint} */ (c), bufferGeometry))
    }
  }
  return (
    (s.tip = [0, 0.86, 0]),
    {
      socket: rotationY,
      draw: s,
      handle: [-0.58, 0.405, !0],
    }
  )
}
function at(/** @type {LibraryTypes.HammerMesh} */ t) {
  return {
    ...nt(t),
    socket: H(),
    maxSupportTurn: Math.PI / 120,
  }
}
/** @param {string} [r] */ function st(/** @type {MotionTypes.Strike[]} */ t, r) {
  let map2 = new Map(t.map((a) => [a.sourceClip ?? a.skill.clip, a]))
  return (/** @type {LibraryTypes.Pack & {hammerModel?:LibraryTypes.HammerMesh}} */ a, /** @type {ArrayBuffer} */ s) => {
    let o = 0
    function e(/** @type {number} */ l) {
      let float32Array = new Float32Array(s, o, l)
      return ((o += float32Array.byteLength), float32Array)
    }
    let /** @type {Record<string,LibraryTypes.Decoded>} */ i = mapClips(a, e),
      previewProp = a.hammerModel && at(a.hammerModel)
    previewProp && (i[/** @type {string} */ (r)].previewProp = previewProp)
    for (let { id: l, anchors } of a.clips) {
      if (!anchors) continue
      let m = map2.get(l)
      if (!m) throw new Error('Unrecognized skill ' + l)
      let track = et({
          times: e(anchors),
          data: e(anchors * g),
        }),
        p = i[_(l)]
      m.clip !== _(l) && ((i[m.clip] = p), delete i[_(l)])
      let { skill } = /** @type {MotionTypes.Strike & {skill:LibraryTypes.Attachment['skill']}} */ (m)
      ;((p.effect = {
        track,
        skill,
      }),
        m.poseHeight && (p.poseHeight = m.poseHeight),
        skill.createCombatLayer && (p.effect.createCombatLayer = skill.createCombatLayer),
        previewProp &&
          ((p.previewProp = previewProp),
          (p.keepPrimaryGrip = !0),
          (p.effect.contactTravel = G(/** @type {import('../effects/contracts.ts').Hammer} */ (skill), track).map(({ axis: { x: h, y: z, z: it } }) =>
            Object.freeze({
              x: h,
              y: z,
              z: it,
            }),
          )),
          (p.effect.createCombatLayer = createWeaponTrail)),
        skill.handAt && (p.effect.hands = skill.hits.map((hit, /** @type {number} */ index) => /** @type {NonNullable<ContractsTypes.Motion['handAt']>} */ (skill.handAt)(track, index))),
        (p.releasesBlades = !!m.releasesBlades))
    }
    if (s.byteLength !== o) throw new Error('Unexpected solo motion data')
    return i
  }
}
function fr(/** @type {MotionTypes.Weapon} */ t) {
  let r = rt(t)
  return {
    ...r,
    standalone: !0,
    unpack: st(b(t), r.idle),
  }
}
function S(/** @type {string} */ t, /** @type {ContractsTypes.Attack} */ r) {
  let clip = r.skill.clip,
    requiresGrips =
      ['gunner', 'gun-sword', 'sword-shield', 'bow'].includes(t) &&
      !/^sword_shield_(dsas_|coolswordshield_|handsomeswordshield_)/.test(clip)
  return {
    pose: r.clip,
    file: 'solo-' + clip,
    clips: [clip],
    requiresGrips,
    duration: r.duration,
    unpack: st([r]),
  }
}
var kt = {
  gunner: D,
  'gun-sword': U,
}
/** @returns {Generator<LibraryTypes.Entry>} */
function* _r(/** @type {ReadonlyMap<string,LibraryTypes.Preview> | undefined} */ t, { paired = !1 } = {}) {
  for (let [n, a] of /** @type {[import("../core/loadout.ts").Weapon, ContractsTypes.Technique[]][]} */ (Object.entries(q))) {
    let s = t?.get(n),
      o = /** @type {Partial<Record<string,ContractsTypes.Attack & {air: ContractsTypes.Attack}>>} */ (kt)[n]
    !paired && o && (!t || s?.ultimate.clip === o.clip) && (yield [n, S(n, o)], yield [n, S(n, o.air)])
    for (let e of a)
      (t && !s?.skills.some((skill) => skill.labClip === e.skill.clip)) ||
        (yield [n, S(n, e)], e.air && (yield [n, S(n, e.air)]))
  }
}
export { at as a, vt as b, At as c, St as d, zt as e, Tt as f, Et as g, fr as h, _r as i }
