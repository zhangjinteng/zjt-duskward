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
  t as v,
  u as Q,
  w as V,
  x as X,
  y as Y,
  z as $,
} from '../skills/techniques.js'
import { pairedCombos } from '../config/paired-combos.js'
import { a as ut, b as _t, c as ft, d as gt, o as c } from '../combat/moves.js'
import { validateMove } from '../combat/actions.js'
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
  n as M,
  fusionFinisher,
  weaponRegistry,
} from '../config/rules.js'
var ht = ['f_0', 'l_90', 'b_180', 'r_90'],
  wt = (t, r) =>
    Array.from(
      {
        length: r,
      },
      (o, a) => t + '_0' + (a + 1),
    ),
  yt = {
    clip: i('jump_combat_loop_0'),
  },
  bt = [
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
var xt = mt({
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
function Gt(t, r, o) {
  if (t.id === 'arc' && (t.phase === 'cut' || t.phase === 'shot') && !t.pending && t.fired && o > 0.96)
    return 'arc'
  if (t.id === 'sky' && !t.follow && r - t.start > 0.24) return 'sky'
}
var vt = Object.freeze({
  opens: !0,
  holds: 5.4,
  recoil: T,
  dashAfter: 0.35,
  crosses: 'arc',
  follow: Gt,
})
var m = Object.fromEntries(M.map((t) => [t.id, t])),
  Lt = ['attack', 'arc', 'sky']
function C(t, r = !1) {
  return (o, a, e, n, l) => {
    ;(turnTowards(a, aimPoint(o, a), n * 26), (a.stride = null))
    let s = a.clock - e.start
    ;(!r && e.y && ((e.lift ??= Math.max(0, e.y - a.y)), (a.y += e.lift * (1 - smoothStep01(s / 0.24)))),
      t(o, a, e, s, n, l))
  }
}
function It(t) {
  return (r, o, a, e, n, l) =>
    n === o.weapon || !a.connected || l >= a.length ? 1 : e === 'ult' || t?.(a, e, l) ? z(a) : 1
}
function p({ start: t, cast: r, aloft: o, opens: a, combo: e = !1, ...n }) {
  return validateMove({
    ...n,
    begin(l, s, I) {
      let W = {
        id: n.id,
        start: s.clock,
        count: I.count,
        y: s.y,
        dir: yawTo(s, aimPoint(l, s)),
        last: 0,
        next: 0,
      }
      ;((s.action = W), (s.stride = null), e || (s.combo = 0), t(l, s, W, I))
    },
    step: C(r, o),
    link: It(a),
  })
}
function St(t, r, o) {
  return p({
    ...t,
    timing: o,
    start(a, e, n) {
      ;((n.hold = e.queue?.hold ?? {
        key: null,
        releasedAt: 0,
      }),
        (n.length = t.limit + 2))
    },
    cast: r,
  })
}
var Ct = (t, r) =>
    p({
      ...t,
      start: (o, a, e, { input: n }) => $(r, o, a, e, n),
      cast: (o, a, e, n) => S(r, o, a, e, n),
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
    opens: (t, r) => Lt.includes(r) && !t.pending && t.fired,
    again(t, r, o) {
      return (D(t, r, o), !0)
    },
    timing(t, r) {
      let o = q(t, r)
      return o
        ? {
            progress: o,
            stage: t.phase === 'shot' ? 'III' : 'II',
          }
        : null
    },
  }),
  zt = p({
    ...m.sky,
    aloft: !0,
    start(t, r, o, { cross: a }) {
      ;((r.air = 0), (r.airJump = null), a && (r.immune = r.clock), et(t, r, o, a))
    },
    cast: ct,
    opens: (t, r, o) => r === 'arc' && !t.follow && o >= 0.32 && o <= 0.82,
    again(t, r) {
      return (it(r), !0)
    },
    timing(t, r) {
      let o = nt(t, r)
      return o
        ? {
            progress: o,
            stage: 'II',
          }
        : null
    },
  }),
  Ft = p({
    ...m.guard,
    start: Y,
    cast(t, r, o, a, e, n) {
      ;((o.retreat = U(t, r, n)), ot(t, r, o, a))
    },
  }),
  Ot = validateMove({
    id: 'counter',
    reaction: !0,
    begin: (t, r, { perfect: o }) => tt(t, r, o),
    step: C((t, r, o, a) => S(_.roll, t, r, o, a)),
    land: at,
    link: It(),
  }),
  Zt = validateMove({
    id: 'hurt',
    reaction: !0,
    step: C(rt),
  }),
  Bt = [
    jt,
    Mt,
    zt,
    Ft,
    Ct(m.dash, _.dash),
    Ct(m.roll, _.roll),
    validateMove(m.ult),
    St(lastLight, K, O(lastLight, R)),
    St(undertow, N, (t, r) => {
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
  { id: Et, name: Jt } = weaponRegistry.get('gun-sword'),
  Wt = st({
    id: Et,
    name: Jt,
    starter: !0,
    moves: Bt,
    buffered: !1,
    afterImages: !1,
    idle: v,
    hit: Q,
    tactics: vt,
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
      gait: xt,
      fall: yt,
      air: bt,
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
    roam: (t, r, o, a, e) => {
      ;(turnTowards(r, aimPoint(t, r), o * 26), V(t, r, a, o, e))
    },
    airPose: X,
    victory: (t, r) => setAnimationClip(t, v, r, !0),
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
    cancel(t, r) {
      ;(r.cast && t.emit('cancel', r, r.x, 0, r.z), (r.mind.near = !1))
    },
    step(t, r, o) {
      let a = acquireTarget(t, r)
      if (!a) return advanceLoopingClip(r, c.idle, o)
      let { mind: e } = r,
        n = !!r.cast
      if (
        (n ? gt(t, r, o) : ((r.yaw = yawTo(r, a)), advanceLoopingClip(r, c.idle, o)),
        !e.sparring || r.stun > 0 || distanceXZ(a, r) > Tt)
      ) {
        e.near = !1
        return
      }
      ;(n && !r.cast && (r.wake = r.clock + qt),
        e.near || (r.wake = r.clock + Ut),
        (e.near = !0),
        !r.cast &&
          r.clock >= r.wake &&
          ft(t, r, 'swing', {
            prey: a,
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
var d = lt([pt, dt, Wt], {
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
function zr(t) {
  if (d.weapons.has(t.id)) throw new Error('Weapon already registered: ' + t.id)
  ;(d.weapons.set(t.id, t), d.motions.set(t.id, t.motion))
}
var Fr = (t) => d.motions.get(t) ?? null
var Or = Object.freeze({
  weapons: d.weapons,
  pairing: d.pairing,
  bosses: _t([c, At]),
})
export { Wt as a, zr as b, Fr as c, Or as d }
