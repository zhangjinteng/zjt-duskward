// 按角色的动作阶段、位移和武器选择姿态，受控、滞空与连携状态会改变行走动作的选择。
/** @import * as CombatTypes from '../skills/combat.ts' */
/** @import * as MotionTypes from './motions.ts' */
import {
  A as _,
  B as tt,
  C as rt,
  D as ot,
  E as S,
  F as at,
  H as et,
  I as nt,
  J as it,
  K as ct,
  L as st,
  M as lt,
  Q as mt,
  T as pt,
  W as dt,
  b as i,
  d as h,
  f as B,
  g as E,
  h as J,
  i as T,
  k as U,
  l as q,
  m as D,
  n as H,
  o as P,
  q as R,
  r as K,
  s as N,
  t as idle2,
  u as hurt,
  w as V,
  x as X,
  y as Y,
  z as $,
} from '../skills/techniques.js'
import { pairedCombos } from '../config/paired-combos.js'
import { a as ut, b as _t, c as ft, d as gt, o as c } from '../combat/moves.js'
import { validateMove } from '../combat/actions.ts'
import { d as z, m as F, n as O } from '../skills/attack-preview.js'
import {
  turnTowards,
  acquireTarget,
  aimPoint,
  setAnimationClip,
  advanceLoopingClip,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../combat/unit.js'
import {
  lastLight,
  undertow,
  n as skills,
  fusionFinisher,
  weaponRegistry,
} from '../config/rules.js'
var ht = ['f_0', 'l_90', 'b_180', 'r_90'],
  wt = (/** @type {string} */ t, /** @type {number} */ r) =>
    Array.from(
      {
        length: r,
      },
      (o, a) => t + '_0' + (a + 1),
    ),
  fall = {
    clip: i('jump_combat_loop_0'),
  },
  air = [
    'double_jump_combat_0',
    ...wt('combo_attack_air', 4),
    ...wt('combo_attack_air_shoot', 4),
    'attack_air_to_floor_03_start',
    'attack_air_to_floor_03_loop',
    'attack_air_to_floor_03_end',
    'attack_up_floor_to_air_02',
    ...ht.map((t) => 'dodge_combat_' + t),
    ...ht.map((t) => 'roll_combat_' + t),
    'hit_combat_f',
    'hit_combat_death',
    'combo_attack_01_01',
    'combo_attack_01_02',
    'combo_attack_02_02',
    'combo_attack_04_04',
    'parry_counter_attack_l',
    'parry_counter_attack_r',
  ].map(i)
var gait = mt({
  clip: i,
  idle: 'idle_combat',
  walk: {
    seconds: 1.05,
    plants: [0.019, 0.019, 0.96, 0.915, 0.915, 0.915, 0.966, 0.019],
    names: {
      f_r_45: 'r_45',
    },
  },
  run: {
    seconds: 41 / 60,
    plants: [0.926, 0.925, 0.919, 0.56, 0.56, 0.56, 0.903, 0.925],
  },
  sprint: {
    seconds: 29 / 60,
    plant: 0.179,
  },
})
function Gt(/** @type {CombatTypes.Attack & Partial<CombatTypes.Cut>} */ t, /** @type {number} */ r, /** @type {number} */ o) {
  if (t.id === 'arc' && (t.phase === 'cut' || t.phase === 'shot') && !t.pending && t.fired && o > 0.96)
    return 'arc'
  if (t.id === 'sky' && !t.follow && r - t.start > 0.24) return 'sky'
}
var tactics = Object.freeze({
  opens: !0,
  holds: 5.4,
  recoil: T,
  dashAfter: 0.35,
  crosses: 'arc',
  follow: Gt,
})
var m = /** @type {Record<string,import("../../types/index.ts").Skill>} */ (Object.fromEntries(skills.map((skill) => [skill.id, skill]))),
  Lt = ['attack', 'arc', 'sky']
/** @template {CombatTypes.Attack} T */ function C(/** @type {MotionTypes.Cast<T>} */ t, r = !1) {
  return (/** @type {CombatTypes.Battle} */ o, /** @type {CombatTypes.Fighter} */ a, /** @type {T} */ e, /** @type {number} */ n, /** @type {CombatTypes.PlanarPoint} */ l) => {
    ;(turnTowards(a, aimPoint(o, a), n * 26), (a.stride = null))
    let s = a.clock - e.start
    ;(!r && e.y && ((e.lift ??= Math.max(0, e.y - a.y)), (a.y += e.lift * (1 - smoothStep01(s / 0.24)))),
      t(o, a, e, s, n, l))
  }
}
/** @template {CombatTypes.Attack} T @param {MotionTypes.Opens<T>} [t] */ function It(t) {
  return (/** @type {CombatTypes.Battle} */ r, /** @type {CombatTypes.Fighter} */ o, /** @type {T} */ a, /** @type {string} */ e, /** @type {string} */ n, /** @type {number} */ l) =>
    n === o.weapon || !a.connected || l >= a.length ? 1 : e === 'ult' || t?.(a, e, l) ? z(a) : 1
}
/** @template {CombatTypes.Attack} T @param {MotionTypes.Play<T>} move */ function p({ start, cast, aloft, opens, combo = !1, ...n }) {
  return validateMove({
    ...n,
    begin(/** @type {CombatTypes.Battle} */ l, /** @type {CombatTypes.Fighter} */ origin, /** @type {import("../combat/runtime.ts").Trigger} */ I) {
      let action = {
        id: n.id,
        start: origin.clock,
        count: I.count,
        y: origin.y,
        dir: yawTo(origin, aimPoint(l, origin)),
        last: 0,
        next: 0,
      }
      ;((origin.action = action), (origin.stride = null), combo || (origin.combo = 0), start(l, origin, /** @type {T} */ (action), I))
    },
    step: C(cast, aloft),
    link: It(opens),
  })
}
/** @template {CombatTypes.Charging} T */ function St(/** @type {{id:string;limit:number}} */ t, /** @type {MotionTypes.Cast<T>} */ cast, /** @type {MotionTypes.Timing<T>} */ timing) {
  return p({
    ...t,
    timing,
    start(a, e, n) {
      ;((n.hold = e.queue?.hold ?? {
        key: null,
        releasedAt: 0,
      }),
        (n.length = t.limit + 2))
    },
    cast,
  })
}
var Ct = (/** @type {{id:string}} */ t, /** @type {Parameters<typeof $>[0] & Parameters<typeof S>[0]} */ r) =>
    p({
      ...t,
      start: (/** @type {CombatTypes.Battle} */ o, /** @type {CombatTypes.Fighter} */ a, /** @type {CombatTypes.Attack} */ e, /** @type {{input:CombatTypes.PlanarPoint}} */ { input }) => $(r, o, a, e, input),
      cast: (/** @type {CombatTypes.Battle} */ o, /** @type {CombatTypes.Fighter} */ a, /** @type {CombatTypes.Attack} */ e, /** @type {number} */ n) => S(r, o, a, e, n),
    }),
  jt = p({
    ...m.attack,
    combo: !0,
    start: B,
    cast: E,
    land: J,
  }),
  Mt = p({
    ...m.arc,
    start: H,
    cast: P,
    opens: (/** @type {CombatTypes.Cut} */ t, /** @type {string} */ r) => Lt.includes(r) && !t.pending && t.fired,
    again(/** @type {CombatTypes.Battle} */ t, /** @type {CombatTypes.Fighter} */ r, /** @type {CombatTypes.PlanarPoint} */ o) {
      return (D(t, r, o), !0)
    },
    timing(/** @type {CombatTypes.Cut} */ t, /** @type {number} */ r) {
      let progress = q(t, r)
      return progress
        ? {
            progress,
            stage: t.phase === 'shot' ? 'III' : 'II',
          }
        : null
    },
  }),
  zt = p({
    ...m.sky,
    aloft: !0,
    start(/** @type {CombatTypes.Battle} */ t, /** @type {CombatTypes.Fighter} */ fighter, /** @type {CombatTypes.Attack} */ o, /** @type {{cross:boolean}} */ { cross }) {
      ;((fighter.air = 0), (fighter.airJump = null), cross && (fighter.immune = fighter.clock), et(t, fighter, o, cross))
    },
    cast: ct,
    opens: (/** @type {CombatTypes.Attack} */ t, /** @type {string} */ r, /** @type {number} */ o) => r === 'arc' && !t.follow && o >= 0.32 && o <= 0.82,
    again(/** @type {CombatTypes.Battle} */ t, /** @type {CombatTypes.Fighter} */ r) {
      return (it(/** @type {CombatTypes.Fighter & {action:CombatTypes.Attack}} */ (r)), !0)
    },
    timing(/** @type {CombatTypes.Attack} */ t, /** @type {number} */ r) {
      let progress = nt(t, r)
      return progress
        ? {
            progress,
            stage: 'II',
          }
        : null
    },
  }),
  Ft = p({
    ...m.guard,
    start: Y,
    cast(/** @type {CombatTypes.Battle} */ t, /** @type {CombatTypes.Fighter} */ r, /** @type {CombatTypes.Attack} */ o, /** @type {number} */ a, /** @type {number} */ e, /** @type {CombatTypes.PlanarPoint} */ n) {
      ;((o.retreat = U(t, r, n)), ot(t, r, o, a))
    },
  }),
  Ot = validateMove({
    id: 'counter',
    reaction: !0,
    begin: (/** @type {CombatTypes.Battle} */ t, /** @type {CombatTypes.Fighter} */ r, /** @type {{perfect:boolean}} */ { perfect }) => tt(t, r, perfect),
    step: C((/** @type {CombatTypes.Battle} */ t, /** @type {CombatTypes.Fighter} */ r, /** @type {CombatTypes.Attack} */ o, /** @type {number} */ a) => S(_.roll, t, r, o, a)),
    land: at,
    link: It(),
  }),
  Zt = validateMove({
    id: 'hurt',
    reaction: !0,
    step: C(rt),
  }),
  moves = [
    jt,
    Mt,
    zt,
    Ft,
    Ct(m.dash, _.dash),
    Ct(m.roll, _.roll),
    validateMove(m.ult),
    St(lastLight, K, O(lastLight, R)),
    St(undertow, N, (/** @type {CombatTypes.Attack} */ t, /** @type {number} */ r) => {
      if (!F(t)) return null
      let o = r - t.start
      return {
        progress: o / undertow.limit,
        stage: String(1 + Math.floor(o / undertow.rotation)),
      }
    }),
    Ot,
    Zt,
  ],
  { id: Et, name } = /** @type {{id:"gun-sword";name:string}} */ (weaponRegistry.get('gun-sword')),
  /** @type {import('../../types/index.ts').WeaponPlan} */
  Wt = st({
    id: Et,
    name,
    starter: !0,
    moves,
    buffered: !1,
    afterImages: !1,
    idle: idle2,
    hit: hurt,
    tactics,
    traversal: {
      launch: i('attack_up_floor_to_air_02'),
      plunge: i('attack_air_to_floor_03_loop'),
      land: i('attack_air_to_floor_03_end'),
      landTime: 0.2,
      dash: _.dash.clips[0],
      counter: i('parry_counter_attack_l'),
      airAttack: i('combo_attack_air_02'),
    },
    stock: {
      run: i('run_combat_loop_f_0'),
      guard: i('walk_block_loop_f_0'),
      dodge: i('roll_combat_f_0'),
      attack: i('combo_attack_01_01'),
    },
    death: i('hit_combat_death'),
    flight: {
      boost: 2.14,
      ceiling: 4.25,
      duration: 0.93,
      burst: 0.3,
      travel: 5.05,
    },
    motion: {
      gait,
      fall,
      air,
    },
    ultimate: h,
    demo: {
      gap: 2.55,
      combo: {
        gap: 8.5,
        cues: [
          [
            0.25,
            'undertow',
            'gun-sword',
            {
              hold: 0.65,
            },
          ],
          [1.93, 'arc'],
          [2.21, 'arc'],
          [
            2.53,
            'arc',
            'gun-sword',
            {
              retreat: !0,
            },
          ],
          [3.44, 'sky'],
          [4.09, 'ult'],
        ],
      },
      previews: {
        dash: {
          gap: 8.5,
        },
        arc: {
          gap: 5.5,
          cues: [
            [0, 'arc'],
            [0.26, 'arc'],
            [0.58, 'arc'],
          ],
        },
        sky: {
          gap: 5.5,
          cues: [
            [0, 'sky'],
            [0.32, 'sky'],
          ],
        },
        lastLight: {
          gap: 5.5,
          cues: [
            [
              0,
              'lastLight',
              'gun-sword',
              {
                hold: 0.84,
              },
            ],
          ],
        },
        undertow: {
          gap: 8.5,
          cues: [
            [
              0,
              'undertow',
              'gun-sword',
              {
                hold: 1.08,
              },
            ],
          ],
        },
      },
    },
    roam: (/** @type {CombatTypes.Battle} */ t, r, /** @type {number} */ o, a, e) => {
      ;(turnTowards(r, aimPoint(t, r), o * 26), V(t, r, a, o, e))
    },
    airPose: X,
    victory: (actor, /** @type {number} */ time) => setAnimationClip(actor, idle2, time, !0),
  })
var Tt = 4,
  Ut = 0.32,
  qt = 1.9,
  Dt = {
    create: () => ({
      sparring: !1,
      near: !1,
      rage: !1,
    }),
    cancel(/** @type {CombatTypes.Battle} */ battle, /** @type {MotionTypes.Sparring} */ enemy) {
      ;(enemy.cast && battle.emit('cancel', enemy, enemy.x, 0, enemy.z), (enemy.mind.near = !1))
    },
    step(/** @type {CombatTypes.Battle} */ battle, /** @type {MotionTypes.Sparring} */ unit, /** @type {number} */ delta) {
      let target = acquireTarget(battle, unit)
      if (!target) return advanceLoopingClip(unit, c.idle, delta)
      let { mind } = unit,
        n = !!unit.cast
      if (
        (n ? gt(battle, unit, delta) : ((unit.yaw = yawTo(unit, target)), advanceLoopingClip(unit, c.idle, delta)),
        !mind.sparring || unit.stun > 0 || distanceXZ(target, unit) > Tt)
      ) {
        mind.near = !1
        return
      }
      ;(n && !unit.cast && (unit.wake = unit.clock + qt),
        mind.near || (unit.wake = unit.clock + Ut),
        (mind.near = !0),
        !unit.cast &&
          unit.clock >= unit.wake &&
          ft(battle, unit, 'swing', {
            prey: target,
          }))
    },
  }
var At = ut({
  id: 'sparring-warden',
  name: c.name,
  idle: c.idle,
  delay: c.delay,
  brains: {
    default: Dt,
  },
  moves: [c.moves.get('swing')],
  stunned: c.stunned,
  caught: c.caught,
  rest: c.rest,
})
var d = lt(/** @type {import("../../types/index.ts").WeaponPlan[]} */ ([pt, dt, Wt]), {
  ultimate: h,
  duos: pairedCombos,
  marks: {
    max: fusionFinisher.maxMarks,
    duration: fusionFinisher.markDuration,
  },
  flight: {
    boost: 2.42,
    ceiling: 4.45,
    duration: 0.94,
    burst: 0.32,
    travel: 5.45,
    bend: 1.75,
  },
})
/** @param {import('../../types/index.ts').WeaponPlan} t */
function zr(t) {
  if (d.weapons.has(t.id)) throw new Error('Weapon already registered: ' + t.id)
  ;(d.weapons.set(t.id, t), d.motions.set(t.id, t.motion))
}
/**
 * @param {import('../../types/index.ts').Weapon} t
 * @returns {import('../../types/index.ts').MovementSet | null}
 */
var Fr = (t) => d.motions.get(t) ?? null
/** @type {import('../../types/index.ts').CombatRegistry} */
var Or = Object.freeze({
  weapons: d.weapons,
  pairing: /** @type {NonNullable<typeof d.pairing>} */ (d.pairing),
  bosses: _t([c, At]),
})
export { Wt as a, zr as b, Fr as c, Or as d }
