// 注册可用职业后再启用动作来源。武器切换会影响步态、技能效果和预览片段。
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as Solo from './solo-contracts.ts' */
/** @import * as App from '../../types/index.ts' */
/** @import * as Runtime from '../combat/runtime.ts' */
/** @import * as IdleTypes from '../animation/idle.ts' */
/** @import * as ContractsTypes from '../skills/weapon-motions/contracts.ts' */
import { a as qe, b as X } from '../combat/combos.js'
import { f as be, g as xe, h as Me } from '../animation/moves.js'
import { clipOverrides, setClipSource } from '../animation/clips.js'
import '../effects/weapon-trails.js'
import { b as ve, c as j, d as A } from '../animation/locomotion.js'
import { a as V } from '../skills/projectiles.js'
import { L as ye } from '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import { validateMove } from '../combat/actions.ts'
import { a as N, b as Q, c as ke } from '../skills/hammer.js'
import '../effects/hammer.js'
import { a as _e, c as Se } from '../effects/skills.js'
import { A as we, Y, m as E } from '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import '../vendor/three-webgl.js'
import {
  moveWithinArena,
  turnTowards,
  aimPoint,
  setAnimationClip,
  advanceLoopingClip,
  a as PI,
  aa as landedStrike,
  square,
  clamp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  easeOutCubic,
  hasMovement,
  directionYaw,
  equippedWeapon,
  distanceXZ,
  yawTo,
} from '../combat/unit.js'
import { a as airUltimateClip } from '../config/clip-names.js'
import { skillLabel } from '../skills/labels.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import { k as parry, weaponRegistry, weaponLook } from '../config/rules.js'
import '../core/exports.ts'
var /** @type {Record<Solo.Evade, Pick<App.BookSkill,'name'|'role'|'description'>>} */ De = {
    dash: {
      name: '冲刺',
      role: '移动',
      description: 'Rush toward the target or steer out of danger.',
    },
    roll: {
      name: 'Roll',
      role: 'Defense',
      description: '翻滚穿过来袭攻击，用方向键控制翻滚方向，松开则向后翻滚。',
    },
  },
  /** @type {Partial<Record<App.Weapon, Partial<Record<Solo.Evade, Solo.DashStyle>>>>} */ Ie = {
    nodachi: {
      dash: {
        description: 'Rush in and strike, or steer out of danger.',
      },
    },
    gunner: {
      dash: {
        role: '流影滑步',
        description: 'Slide out of danger or close the gap for full shot damage.',
      },
      roll: {
        role: '越袭',
        description:
          'Roll through an incoming hit. Use Twin Pulse during the roll to fire a quick double shot.',
      },
    },
  },
  Be = Object.freeze({
    easy: 0.45,
    hard: 0.36,
  })
/**
 * @param {Solo.Mobility} e
 * @param {App.Weapon} [a]
 */
function G(e, a) {
  let s = e.id === 'roll'
  return validateMove({
    ...e,
    ...De[e.id],
    ...Ie[/** @type {App.Weapon} */ (a)]?.[e.id],
    protection: s ? Be : void 0,
    begin(/** @type {Runtime.Battle} */ r, /** @type {Runtime.Fighter} */ fighter, /** @type {Runtime.Trigger} */ o) {
      ;(s || (fighter.immune = fighter.clock), e.begin(r, fighter, o), s && (/** @type {Runtime.Action} */ (fighter.action).length = 0.46))
    },
  })
}
/** @param {Solo.Locomotion} a */
function Ce(/** @type {BoundariesTypes.WeaponBlueprint} */ e, a) {
  return ( /** @type {Runtime.Battle} */ battle, /** @type {import('../skills/combat.ts').Fighter} */ unit, /** @type {number} */ delta, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ n) => {
    if ((turnTowards(unit, aimPoint(battle, unit), delta * 26), (unit.stride = null), hasMovement(position))) {
      let yaw = directionYaw(position),
        l = Math.abs(shortestAngleDelta(unit.yaw, yaw)) < PI / 3 ? e.speed : e.speed * 0.82
      moveWithinArena(battle, unit, yaw, l * delta * clamp(lengthXZ(position.x, position.z)))
    }
    n ? setAnimationClip(unit, a.jump, (1 - n) * 0.86, !0) : advanceLoopingClip(unit, a.idle, delta)
  }
}
function Z(/** @type {Runtime.Battle} */ battle, /** @type {Runtime.Fighter} */ fighter, /** @type {string} */ s, /** @type {number} */ r) {
  return (
    (fighter.stride = null),
    (fighter.combo = 0),
    (fighter.action = {
      id: s,
      length: r,
      start: fighter.clock,
      last: 0,
      next: 0,
    }),
    battle.emit(s, fighter, fighter.x, fighter.y + 0.05, fighter.z),
    fighter.action
  )
}
/** @param {Solo.Locomotion} e */
function $(e, /** @type {Solo.Evade} */ a) {
  let s = a === 'roll',
    r = s ? 0.43 : 0.29
  return G({
    id: a,
    cooldown: s ? 1.05 : 0.74,
    shared: !0,
    begin(battle, unit, { input, air }) {
      let action = unit.action
      action && /** @type {Solo.Entry} */ (/** @type {App.WeaponPlan} */ (equippedWeapon(battle, unit)).moves.get(action.id)).onEvade?.(battle, unit, action)
      let target = aimPoint(battle, unit),
        yaw = yawTo(unit, target),
        p = /** @type {Solo.Dodge} */ (Z(battle, unit, a, r + 0.1)),
        d = hasMovement(input)
      ;((p.dir = d ? directionYaw(input) : yaw + (s ? PI : 0)),
        (p.reach = s ? 4.2 : d ? 5.8 : clamp(distanceXZ(unit, target) - 1.85, 0, 6.7)))
      let y = (4 + Math.round((shortestAngleDelta(yaw, p.dir) * 2) / PI)) % 4
      p.clip = (air && e.evade ? e.evade : e[a])[y]
    },
    step(battle, unit, n, i) {
      let time = unit.clock - n.start,
        fraction = smoothStep01(time / r)
      ;(moveWithinArena(battle, unit, n.dir, n.reach * (fraction - n.last)),
        (n.last = fraction),
        (unit.dashing = time < r),
        turnTowards(unit, aimPoint(battle, unit), i * 25),
        setAnimationClip(unit, n.clip, time))
    },
  })
}
/** @param {Solo.Locomotion} e */
function Oe(e) {
  return validateMove({
    id: 'guard',
    name: '反击',
    role: '格挡反击',
    description: 'Parry an incoming strike and counterattack.',
    parry,
    perfect: 0.12,
    cooldown: 2.4,
    reserve: !0,
    shared: !0,
    begin(/** @type {Runtime.Battle} */ a, /** @type {Runtime.Fighter} */ s, /** @type {Runtime.Trigger} */ { air }) {
      let t = /** @type {Solo.Guard} */ (Z(a, s, 'guard', 0.56))
      t.clip = air && e.airGuard ? e.airGuard : e.guard
    },
    step(/** @type {Runtime.Battle} */ a, /** @type {Runtime.Fighter} */ actor, /** @type {Solo.Guard} */ r, /** @type {number} */ t) {
      ;(turnTowards(actor, aimPoint(a, actor), t * 29), setAnimationClip(actor, r.clip, actor.clock - r.start))
    },
  })
}
/** @param {Solo.Locomotion} a */
function je(/** @type {BoundariesTypes.WeaponBlueprint} */ e, a) {
  return validateMove({
    id: 'counter',
    reaction: !0,
    begin(/** @type {Runtime.Battle} */ s, /** @type {Runtime.Fighter} */ origin, /** @type {{perfect:boolean}} */ { perfect }) {
      let target = aimPoint(s, origin),
        n = /** @type {Solo.Counter} */ (Z(s, origin, 'counter', 0.79))
      ;((n.dir = yawTo(origin, target)),
        (n.reach = e.ranged ? -2.4 : clamp(distanceXZ(origin, target) - 1.65, 0, 4.1)),
        (n.power = perfect ? 96 : 62))
    },
    step(/** @type {Runtime.Battle} */ battle, /** @type {Runtime.Fighter} */ unit, /** @type {Solo.Counter} */ t, /** @type {number} */ o) {
      let time = unit.clock - t.start,
        fraction = easeOutCubic(time / 0.34)
      ;(moveWithinArena(battle, unit, t.dir, t.reach * (fraction - t.last)),
        (t.last = fraction),
        turnTowards(unit, aimPoint(battle, unit), o * 25),
        setAnimationClip(unit, a.counter, time),
        !t.next &&
          time >= 0.35 &&
          (t.next++,
          landedStrike(battle, unit, t.power, e.range, 'heavy', 1.46, {
            weapon: e.id,
          })))
    },
  })
}
var Ue = 28,
  We = (/** @type {string} */ e) => e + '_big'
/**
 * @param {{ hit: string; airHit?: string }} clips
 * @param {{landing?: number; turnToTarget?:boolean}} [options]
 */
function ee({ hit, airHit = hit }, { landing, turnToTarget = !1 } = {}) {
  let t = We(hit)
  return validateMove({
    id: 'hurt',
    reaction: !0,
    begin(/** @type {Runtime.Battle} */ o, /** @type {Solo.Knocked} */ actor, /** @type {{power:number}} */ { power }) {
      let action = actor.action
      if (!action.knockback) return
      let c = actor.air > actor.clock || action.y > 0.06
      ;((action.clip = c ? airHit : power >= Ue ? t : hit),
        (actor.stride = null),
        (actor.trail = 0),
        (actor.dashing = !1),
        setAnimationClip(actor, action.clip, 0))
    },
    step(/** @type {Runtime.Battle} */ battle, /** @type {Runtime.Fighter} */ unit, /** @type {Solo.Hurt} */ i, /** @type {number} */ l) {
      turnToTarget && turnTowards(unit, aimPoint(battle, unit), l * 26)
      let time = unit.clock - i.start,
        f = 1 - time / i.length,
        d = unit.air > unit.clock ? square(f) : 1 - smoothStep01(time / (landing ?? i.length))
      ;((unit.y += i.y * d),
        moveWithinArena(battle, unit, unit.yaw, -l * i.knockback * f),
        setAnimationClip(unit, i.clip ?? hit, time))
    },
  })
}
var oe = ['strike-1.mp3', 'strike-2.mp3', 'strike-3.mp3', 'strike-4.mp3'],
  re = 'aftershock.mp3',
  ct = [...oe, re],
  Le = [0.15, 0.17, 0.19, 0.39],
  Ae = 'armor_ring_2.mp3',
  te = ['block_1.mp3', 'block_2.mp3'],
  edge = {
    name: 'sk_trinity_cut_3.mp3',
    offset: 0.038,
    gate: 0.075,
    level: 0.16,
  },
  edge2 = {
    name: 'bk_slam_3.mp3',
    gate: 0.29,
    level: 0.25,
  },
  edge3 = {
    name: 'sk_trinity_split_1.mp3',
    gate: 0.14,
    level: 0.23,
  },
  edge4 = {
    name: 'hit_hero_3.mp3',
    offset: 0.14,
    gate: 0.105,
    level: 0.26,
  },
  /** @type {Partial<Record<App.Weapon, Solo.Reactions>>} */ Je = {
    hammer: {
      pitch: 0.78,
      edge: edge2,
      fracture: !0,
    },
    greatsword: {
      pitch: 0.84,
      edge,
      fracture: !0,
    },
    scythe: {
      pitch: 0.92,
      edge,
    },
    staff: {
      pitch: 0.88,
      edge: edge3,
      dive: !0,
    },
    nodachi: {
      pitch: 0.96,
      edge,
    },
    'sword-shield': {
      pitch: 1.02,
      edge,
    },
    'gun-sword': {
      pitch: 1.07,
      edge,
      shot: !0,
    },
    spear: {
      pitch: 1.14,
      edge,
    },
    'dual-swords': {
      pitch: 1.19,
      edge,
    },
    gunner: {
      pitch: 1.21,
      shot: !0,
    },
    bow: {
      pitch: 1.12,
      edge: edge4,
      dive: !0,
    },
  }
/** @param {ContractsTypes.Timing} e */
function Ee(e) {
  return e.combat
    ? {
        ...e,
        ...e.combat,
      }
    : e.name.startsWith('dash_')
      ? {
          ...e,
          level: e.level * 0.58,
          gate: 0.18,
        }
      : e
}
function ne(/** @type {string} */ e, /** @type {App.Weapon} */ a, windup = Ee) {
  let r = e === 'plate',
    t = Je[a] ?? {
      pitch: 1,
    },
    o = [...oe, 'depth']
  ;(t.edge && o.push(t.edge.name),
    t.dive && o.push(edge2.name),
    (t.dive || t.fracture) && o.push(re),
    t.shot && o.push('pulse'),
    r && o.push(Ae, ...te))
  let score = {
      cues: o.map((p) => ({
        name: p,
      })),
    },
    i = 0,
    l = -1 / 0,
    c = -1 / 0
  /**
   * @param {ContractsTypes.CueSink} p
   * @param {ContractsTypes.WeaponEvent} d
   */
  function f(p, d, /** @type {number} */ y) {
    if (d.kind === 'parry' && d.perfect) {
      p.play({
        name: 'depth',
        rate: 1.17,
        level: 0.25,
        gate: 0.16,
        impact: !0,
      })
      return
    }
    if (t.shot && d.kind === 'bolt' && !d.technique) {
      let pan = d.hand === 'left' ? -0.13 : 0.13
      ;(p.play({
        name: 'pulse',
        pan,
        level: y - c < 0.125 ? 0.14 : 0.27,
        rate: t.pitch,
        gate: 0.15,
      }),
        (c = y))
    }
    let impact = d.impact
    if (!impact) return
    let { side, weight, armored, overhead } = impact,
      T = d.kind === 'finish',
      P = !T && (d.kind === 'cut' || y - l < 0.32) && weight < 0.71,
      M = P && y - l < 0.125
    l = y
    let R = T ? 3 : i % 3
    i++
    let pan2 = side * 0.1,
      rate = (1.23 - 0.34 * weight + (R - 1) * 0.035) * t.pitch,
      level = (0.37 + 0.26 * weight) * (M ? 0.53 : P ? 0.76 : 1) * (armored ? 0.78 : 1)
    if (
      (p.play({
        name: oe[R],
        gate: M ? 0.095 : Le[R],
        rate,
        level,
        pan: pan2,
        contact: !0,
        impact: !0,
      }),
      r && (!M || a === 'fists'))
    ) {
      let w = armored ? te[i % te.length] : Ae
      p.play(
        {
          name: w,
          offset: armored ? 0 : 0.01,
          gate: armored ? 0.075 : 0.055 + 0.022 * weight,
          level: level * (armored ? 0.49 : 0.33),
          rate: rate * 1.08,
          pan: pan2,
          impact: !0,
        },
        0.009,
      )
    }
    if (overhead && t.dive)
      p.play(
        {
          ...edge2,
          level: 0.39,
          rate: 0.94,
          gate: 0.41,
          impact: !0,
        },
        0.006,
      )
    else if (t.edge && !M && d.kind !== 'bolt') {
      let w = t.edge
      p.play(
        {
          ...w,
          rate,
          pan: pan2,
          level: w.level * level * 1.6,
          impact: !0,
        },
        0.004,
      )
    }
    ;(!P &&
      weight >= 0.42 &&
      p.play(
        {
          name: 'depth',
          rate: 1.15 - 0.34 * weight,
          gate: 0.12 + 0.13 * weight,
          level: weight * (r ? 0.31 : 0.38),
          impact: !0,
        },
        0.012,
      ),
      T &&
        (overhead || t.fracture) &&
        p.play(
          {
            name: re,
            rate: overhead ? 0.96 : 0.84,
            level: 0.33,
            gate: 0.83,
          },
          0.086,
        ))
  }
  return {
    score,
    play: f,
    windup,
  }
}
var Ge = {
    attack: '普通攻击',
    arc: 'Burst',
    sky: 'Aerial skill',
    lastLight: '连招',
    undertow: 'Heavy attack',
    ult: '终结技',
  },
  Ve = {
    sweep:
      'Tap for a short sweep or hold to extend your reach. Release in the gold window to break more stance. Dash or roll to cancel.',
    starfall:
      'Tap for a quick shot or hold to build power. Release in the gold window to break more stance. Dash or roll to cancel.',
  }
function x(/** @type {BoundariesTypes.WeaponBlueprint} */ e, /** @type {Solo.Slot} */ a) {
  let { name, description, cooldown = 0, protection } = e.moves[a],
    n = {
      id: a,
      name,
      description,
      cooldown,
      protection,
      role: a === 'attack' ? Ge.attack : (e.moves[a].role ?? Ge[a]),
      airSkill: skillLabel(e.moves[a].air),
      technique: e.moves[a].skill.clip,
      weapon: e.id,
      icon: 'solo/' + e.id + '-' + a,
      reserve: !0,
      shared: a === 'ult',
      ...e.moves[a].controls,
    }
  return a === 'ult' ? validateMove(n) : qe(e, n)
}
/**
 * @param {import('../../types/index.ts').WeaponBlueprint} e
 * @returns {App.WeaponPlan}
 */
function playable(e) {
  let { id: a, name, ranged = !1 } = e,
    t = /** @type {Solo.Locomotion} */ (be(e)),
    motion = xe(e, t),
    gap = ranged ? 8.5 : 2.8
  // The registrar validates the move table and exposes only non-reaction entries as skills.
  return /** @type {App.WeaponPlan} */ (ye({
    id: a,
    name,
    ranged,
    impact: e.impact ?? Y,
    impactAudio: e.impactAudio ?? ((/** @type {App.SoundSurface} */ i) => ne(i, a)),
    moves: [
      x(e, 'attack'),
      x(e, 'arc'),
      x(e, 'sky'),
      Oe(t),
      $(t, 'dash'),
      $(t, 'roll'),
      x(e, 'ult'),
      x(e, 'lastLight'),
      x(e, 'undertow'),
      je(e, t),
      ee(t),
    ],
    idle: t.idle,
    hit: t.hit,
    death: t.death,
    traversal: {
      launch: t.double,
      roll: t.roll[0],
      airDash: t.evade?.[0],
      counter: t.counter,
      airCounter: t.airGuard,
      airAttack: e.moves.attack.air?.clip,
      airLeadIn: Math.max(0, (e.moves.attack.air?.hits[0]?.at ?? 0) - 0.24),
    },
    stock: {
      run: motion.gait.tracks[motion.gait.sprint].clip,
      guard: t.guard,
      dodge: t.dash[0],
      attack: e.moves.attack.clip,
    },
    afterImages: !1,
    flight: {
      boost: 2.12,
      ceiling: 4.2,
      duration: 0.9,
      burst: 0.28,
      travel: 4.9,
      lateral: ranged,
    },
    motion,
    roam: Ce(e, t),
    airPose: (actor, l, /** @type {number} */ time) => setAnimationClip(actor, t.double, time),
    victory: (actor, /** @type {number} */ time) => setAnimationClip(actor, t.idle, time, !0),
    ultimate: X(e.moves.ult, ranged),
    frameUltimate: e.frameUltimate,
    demo: {
      gap,
      combo: {
        gap,
        cues: [
          [0.25, 'attack'],
          [1.1, 'arc'],
          [2.95, 'sky'],
          [4.8, 'ult'],
        ],
      },
      previews: {
        dash: {
          gap: 8.5,
        },
      },
    },
  }))
}
function Ke(/** @type {BoundariesTypes.WeaponBlueprint} */ e) {
  let a = playable(e),
    { id: link, name, skills, ranged } = a,
    n = link === 'sword-shield',
    i = Me(e),
    look = Object.freeze({
      ...weaponLook('gun-sword'),
      shield: n,
      bladeShine: n || link === 'greatsword',
      gripBlend: !i.requiresGrips && link !== 'fists',
      poseGrip: !i.requiresGrips,
      offhand: i.requiresGrips,
      handGrips: !0,
      cold: ranged,
      warm: n,
    })
  ;(weaponRegistry.set(
    link,
    Object.freeze({
      id: link,
      name,
      skills,
      ranged,
      look,
      link,
      partner: 'nodachi',
      theme: null,
      deferred: !0,
      sheet: /** @type {NonNullable<ReturnType<typeof weaponRegistry.get>>} */ (weaponRegistry.get('nodachi')).sheet,
      lobby: null,
      secondJump: ranged ? 'Jump again to evade sideways.' : 'Jump again to vault toward the target.',
      effects: V,
    }),
  ),
    clipOverrides.set(link, /** @type {App.ClipOverride} */ (i)),
    ve(a))
}
function Ne() {
  let weapon = /** @type {Solo.Nodachi} */ (A.weapons.get('nodachi')),
    /** @type {Solo.TrinityAction} */ a = {
      begin(r, t, o) {
        let n = weapon.ultimate.begin(r, t, o)
        return (t.y > 0.15 && ((n.aerial = !0), (n.technique = airUltimateClip), (n.from.y -= E(0))), n)
      },
      advance(r, t, o, n, i) {
        let l = weapon.ultimate.advance(r, t, o, n, i)
        if (o.aerial) {
          let c = E(o.t)
          t.y += c
          for (let echoe of o.echoes) echoe.y += c
        }
        return l
      },
    },
    airSkill = {
      name: 'Air Trinity',
      labClip: airUltimateClip,
      description: _e[/** @type {keyof typeof _e} */ (airUltimateClip)].description,
    }
  Pe(weapon, a, {
    airSkill,
  })
}
/**
 * @param {App.WeaponPlan} e
 * @param {Solo.UpdatedFinisher} ultimate
 * @param {Solo.FinisherText} s
 */
function Pe(e, ultimate, s) {
  let { id: r } = e,
    t = validateMove({
      .../** @type {Solo.Entry} */ (e.moves.get('ult')),
      ...s,
    }),
    moves = new Map(e.moves).set('ult', t)
  for (let i of ['dash', 'roll']) moves.set(i, G(/** @type {Solo.Mobility} */ (e.moves.get(i)), r))
  for (let [i, description] of Object.entries(Ve))
    moves.has(i) &&
      moves.set(
        i,
        validateMove({
          .../** @type {Solo.Entry} */ (moves.get(i)),
          description,
        }),
      )
  moves.set(
    'hurt',
    ee(e, {
      landing: 0.24,
      turnToTarget: r === 'gun-sword',
    }),
  )
  let skills = Object.freeze(e.skills.map((skill) => /** @type {App.BookSkill & Solo.Entry} */ (moves.get(skill.id))))
  ;(A.weapons.set(
    r,
    Object.freeze({
      ...e,
      moves,
      skills,
      ultimate,
      impact: Y,
      impactAudio: r === 'gunner' ? we : (/** @type {App.SoundSurface} */ i) => ne(i, r),
    }),
  ),
    weaponRegistry.set(
      r,
      Object.freeze({
        .../** @type {NonNullable<ReturnType<typeof weaponRegistry.get>>} */ (weaponRegistry.get(r)),
        skills,
        effects: V,
      }),
    ))
}
function ze(/** @type {App.Weapon} */ e, /** @type {ContractsTypes.Attack} */ a) {
  let weapon = /** @type {App.WeaponPlan} */ (A.weapons.get(e))
  weapon.ultimate.clip !== a.clip &&
    Pe(weapon, X(a, weapon.ranged, !0), {
      technique: a.skill.clip,
      description: a.description,
      airSkill: skillLabel(a.air),
    })
}
var Te = !1
function registerSoloClasses() {
  if (!Te) {
    ;(Ne(), ze('gunner', N), ze('gun-sword', Q))
    for (let e of /** @type {App.WeaponBlueprint[]} */ (ke)) weaponRegistry.has(e.id) || Ke(e)
    for (let [e, a] of Object.entries(Se)) {
      let { air, gait } = /** @type {App.MovementSet} */ (j(/** @type {App.Weapon} */ (e)))
      for (let t of a)
        (!t.fullBody && (t.strafe || t.sidestep) && gait.upper.add(t.clip),
          t.air && air.add(t.air.clip),
          (t.lift || t.poseHeight || t.fullBody) && air.add(t.clip))
    }
    ;(
      /** @type {App.MovementSet} */ (j('gunner')).air.add(/** @type {ContractsTypes.Attack} */ (N.air).clip),
      /** @type {App.MovementSet} */ (j('gun-sword')).air.add(/** @type {ContractsTypes.Attack} */ (Q.air).clip),
      (Te = !0)
    )
  }
}
/** @param {import('../../types/index.ts').Weapon | null} [e] */
function enableSoloClasses(e) {
  ;(registerSoloClasses(), setClipSource(e))
}
export { enableSoloClasses, playable, registerSoloClasses }
