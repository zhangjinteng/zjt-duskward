/** @import { LionContext, LionBattle, LionAttack, LionUnit, LionSetup, HuntSetup, HuntAttack, LionContent, LionEncounter, LionPlan, Hunting, LionPlayer, LionBoss, Brace, Reaction, Recovery, Impact, Route } from '../../combat/lion.ts' */
/** @import { Fighter, Heading, Ultimate, CombatEvent } from '../../combat/runtime.ts' */
/** @import { LiveUnit, Position, PlanarPoint, PoseActor, StrikeSource, FrameInput, Weapon, Incoming } from '../../../types/index.ts' */
/** @import { EscapeRoute } from './contracts.ts' */
// 狮子移动、攻击和受击驱动。
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as UnitTypes from '../../../types/unit.ts' */
/** @import * as CombatTypes from '../../../types/combat.ts' */
import { e as position, f as Ot } from '../../scenes/environment.js'
import {
  beginHuntAttack,
  advanceHuntAttack,
  tryDisarmFocus,
  lionAttacks,
  lionBrain,
  setLionMotion,
  advanceLionAttack,
  checkLionContact,
  t as zi,
  huntMoves,
} from '../../combat/ai.js'
import { l as qe, q as pt, s as kn } from '../../animation/lion.js'
import { CombatSimulation, tryStartSkill, fighterDriver, FighterPresentation } from '../../combat/damage.js'
import { d as de } from '../../animation/locomotion.js'
import { a as Gs, e as Xs, f as $s } from '../../combat/moves.js'
import { validateMove } from '../../combat/actions.ts'
import {
  clampToRing,
  currentTarget,
  lockTarget,
  isImmune,
  setStun,
  damageAndFlash,
  _ as strikePower,
  aa as landedStrike,
  sinAngle,
  ca as executeParry,
  cosAngle,
  da as hurtFighter,
  atan2Angle,
  ea as rewardEvade,
  ga as classifyIncomingHit,
  expScalar,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  zeroDirection,
  equippedWeapon,
  distanceXZ,
  yawTo,
  moveWithinRadius,
} from '../../combat/unit.js'
import { createActor } from '../../animation/idle.ts'
import { resetMobility } from '../../combat/mobility.ts'
import { difficultyRules } from '../../config/rules.js'
import { as, un, pn, $c, Kc, Jc } from './grapple.js'

var tl = lionAttacks.map((lionAttack) =>
    validateMove({
      id: lionAttack.key,
      name: lionAttack.name,
      begin: /** @param {LionBattle} t @param {LionUnit} n @param {LionSetup} start */ (t, n, { attack: attack2, escape }) => Kc(t.encounter.state, lionAttack, attack2, escape),
      /** @param {LionBattle} t @param {LionUnit} n @param {LionAttack} e @param {number} i */
      step(t, n, e, i) {
        let state = t.encounter.state,
          yaw = state.boss.yaw
        ;(advanceLionAttack(state, e, i), zi(state, e, i, yaw))
      },
    }),
  ),
  el = huntMoves.map(({ key, name }) =>
    validateMove({
      id: key,
      name,
      begin: /** @param {LionBattle} n @param {LionUnit} e @param {HuntSetup} start */ (n, e, { plan, view }) => beginHuntAttack(n.encounter.state, plan, view),
      step: /** @param {LionBattle} n @param {LionUnit} e @param {HuntAttack} i @param {number} o */ (n, e, i, o) => advanceHuntAttack(/** @type {Hunting} */ (n.encounter.state), o),
    }),
  ),
  cs = () => {},
  fn = Gs({
    id: 'lion',
    name: 'Lion',
    idle: 'idle',
    delay: 0,
    stunned: cs,
    caught: cs,
    rest: cs,
    moves: [...tl, ...el],
    brains: {
      default: {
        create: () => ({
          ...lionBrain.create(),
          rolls: 0,
        }),
        step: /** @param {LionBattle} s @param {LionUnit} t */ (s, t, /** @type {number} */ n) => Jc(s.encounter.state, n),
        cancel: /** @param {LionBattle} s @param {LionUnit} t */ (s, t, /** @type {number} */ n) => pn(s.encounter.state, n, 'interrupt'),
      },
    },
    disarm: /** @param {LionContext} s @param {number} t */ (s, t) => tryDisarmFocus(s, /** @type {LionAttack|null} */ (s.attack), t),
    ended: $c,
  })
/** @param {LionContext} s */
function fo(s) {
  let angle = yawTo(s.boss, s.player) - s.boss.yaw
  return {
    side: sinAngle(angle),
    front: cosAngle(angle),
  }
}
/** @param {Brace} t */
function mo(/** @type {ContractsTypes.AttackContext} */ s, t) {
  let { boss } = s,
    power = t.power
  ;((boss.reaction = {
    ...t,
    age: 0,
    support: ms(boss),
    duration: 0.34 + 0.28 * power,
    broken: !1,
  }),
    (boss.pendingBrace = null),
    un(s, boss.reaction))
}
/** @param {Reaction} t */
function ps(/** @type {ContractsTypes.AttackContext} */ s, t, /** @type {number} */ age, /** @type {number} */ duration, /** @type {boolean} */ barrage) {
  Object.assign(t, fo(s), {
    age,
    duration,
    barrage,
    power: barrage ? 0.65 : 1,
    support: ms(s.boss),
    serial: s.boss.impact?.serial ?? 0,
    broken: !barrage,
  })
}
/** @param {LionContext} s */
function fs(s, /** @type {number} */ t, /** @type {number} */ n, e = !1) {
  let { boss } = s,
    o = qe(n)
  ;((boss.pendingBrace = null),
    (boss.strain = 0),
    (boss.reaction = /** @type {Reaction} */ ({})),
    ps(s, boss.reaction, -o, Math.max(0.66, t - o), e),
    un(s, boss.reaction))
}
/** @param {LionBoss} s */
function ms(s) {
  let t = Math.max(s.speed, lengthXZ(s.gait.forward, s.gait.side), Math.abs(s.gait.turning) * 1.6)
  return 1 - smoothStep01((t - 0.95) / 3.4)
}
/** @param {LionContext} state */
function ds({ boss, attack: attack2 }) {
  return boss.y < 0.07 && !attack2?.flight && !boss.recovery?.drop
}
/** @param {LionContext} s */
function yo(s, /** @type {number} */ damage) {
  let { boss, battle: battle2 } = s,
    fraction = clamp(0.31 + damage * 0.011, 0.37, 1)
  if (
    ((boss.impact = {
      ...fo(s),
      age: 0,
      serial: (boss.impact?.serial ?? 0) + 1,
      strength: fraction,
      damage,
      overhead: !!battle2.trinity?.overhead,
    }),
    s.phase !== 'fight' || boss.reaction?.broken)
  )
    return
  if (battle2.charging) {
    let finishing = /** @type {Ultimate} */ (battle2.trinity).finishing,
      reaction = boss.reaction
    reaction?.barrage ? finishing && ps(s, reaction, 0, reaction.duration - reaction.age, !1) : fs(s, 1, boss.recovery?.drop ?? 0, !finishing)
    return
  }
  if (((boss.strain = (boss.strain ?? 0) + damage), damage < 32 && boss.strain < 53)) return
  let fraction2 = clamp(Math.max(damage / 92, boss.strain / 145), 0.38, 1)
  boss.strain = 0
  let reaction2 = boss.reaction
  if (reaction2 && reaction2.age < reaction2.duration - 0.09) {
    ;((reaction2.targetPower = Math.max(reaction2.targetPower ?? reaction2.power, fraction2)), fraction2 >= 0.62 && un(s, reaction2))
    return
  }
  let pendingBrace = {
    ...boss.impact,
    power: fraction2,
  }
  ds(s) ? mo(s, pendingBrace) : (boss.pendingBrace = pendingBrace)
}
function vo(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t) {
  let { boss, battle: battle2 } = s
  ;(boss.impact && (boss.impact.age += t), boss.strain && (boss.strain *= expScalar(-t * 2.35)))
  let reaction = boss.reaction
  if (reaction) {
    if (((reaction.age += t), !reaction.broken)) {
      let fraction = 1 - expScalar(-t * 32)
      ;((reaction.support = lerp(reaction.support, ds(s) ? ms(boss) : 0, fraction)),
        reaction.targetPower && (reaction.power = lerp(reaction.power, reaction.targetPower, fraction)))
    }
    ;(battle2.charging &&
      (reaction.broken && !/** @type {Ultimate} */ (battle2.trinity).finishing && reaction.age >= reaction.duration && ps(s, reaction, 0, 0.48, !0),
      (reaction.barrage || (reaction.broken && /** @type {Ultimate} */ (battle2.trinity).finishing)) && (reaction.duration = Math.max(reaction.duration, reaction.age + 0.48))),
      reaction.age >= reaction.duration && (boss.reaction = null))
  }
  let pendingBrace = boss.pendingBrace
  pendingBrace && ((pendingBrace.age += t), pendingBrace.age > 0.72 ? (boss.pendingBrace = null) : ds(s) && mo(s, pendingBrace))
}
/** @param {LionContext} battle2 */
function go(battle2, /** @type {number} */ t) {
  let { player, boss } = battle2,
    i = position.near + 2,
    o = position.end + 2
  ;((player.x = clamp(player.x, -5.3 / 2 + 0.47, 5.3 / 2 - 0.47)), (player.z = clamp(player.z, 12 - 0.2, Ot + 2)))
  let r = boss.z,
    a = (battle2.nearest = Math.min(battle2.nearest, player.z))
  if (((battle2.shade = null), battle2.path === 0)) {
    let c = a - 9
    ;((boss.z = Math.max(i, boss.z - Math.min(t * 8.6, Math.max(0, boss.z - c)))),
      setLionMotion(boss, r > boss.z ? 'run' : 'idle', Math.PI),
      boss.z <= i && (battle2.path = 1))
  }
  if (battle2.path === 1 || battle2.path === 3) {
    let c = battle2.path === 3
    boss.motion !== 'leap' && (setLionMotion(boss, 'leap', Math.PI), battle2.emit('roar', boss))
    let fraction = clamp((boss.motionTime - 0.57) / (c ? 1.27 : 0.95))
    ;((boss.x = lerp(position.x, c ? 0 : position.x, fraction)),
      (boss.z = lerp(c ? o : i, c ? 9 : position.far - 2, fraction)),
      (boss.y = position.y * (c ? 1 - fraction : 1) + (c ? 2.1 : 1.54) * 4 * fraction * (1 - fraction)))
    let h = c
      ? smoothStep01((boss.motionTime - 0.05) / 0.4) * (1 - smoothStep01((boss.motionTime - 1.62) / 0.5))
      : 0
    ;((boss.yaw = Math.PI - atan2Angle(-position.x, o - 12 + 3) * h),
      fraction === 1 && !boss.landed && ((boss.landed = !0), battle2.emit('land', boss)),
      boss.motionTime >= (c ? 2.12 : 1.77) && ((boss.landed = !1), battle2.path++, setLionMotion(boss, 'run', Math.PI)))
  } else if (battle2.path === 2 || battle2.path === 4) {
    let c = battle2.path === 4,
      l = c ? 3.25 : Math.min(boss.z, Math.max(o, a - 13)),
      h = c ? Math.min(8.9, Math.sqrt(14 * (boss.z - l))) : 6.1
    ;((boss.z = Math.max(l, boss.z - t * h)),
      setLionMotion(boss, r === boss.z ? 'idle' : h < 3.15 ? 'walk' : 'run', Math.PI),
      boss.z === (c ? 3.25 : o) && battle2.path++)
  } else
    battle2.path === 5 &&
      setLionMotion(boss, 'idle', boss.yaw + clamp(shortestAngleDelta(boss.yaw, yawTo(boss, player)), -t * 3.1, t * 3.1))
  ;(battle2.path < 4 &&
    boss.z < Ot - 5 &&
    boss.z > position.end &&
    (battle2.shade = {
      z: boss.z + 8.7,
      x: 0.46 * sinAngle(boss.z * 0.106),
      radius: 1.13,
      strength: clamp((Ot - 5 - boss.z) * 0.4),
    }),
    player.z <= 12 - 0.16 &&
      battle2.path === 5 &&
      (clampToRing(player, 12 - 0.002),
      (player.movementRadius = 12),
      (player.hp = 1),
      battle2.battle.restore(),
      (battle2.phase = 'fight'),
      (battle2.cool = 1.86),
      battle2.hunt ? setLionMotion(boss, 'idle', boss.yaw) : (setLionMotion(boss, 'roar', yawTo(boss, player)), battle2.emit('roar', boss))))
}
var rate = 120,
  xo = 1e-9,
  zo = -1 / 0,
  /** @type {(keyof Fighter)[]} */
  sl = [
    'x',
    'y',
    'z',
    'yaw',
    'clip',
    'time',
    'loop',
    'pitch',
    'trail',
    'dashing',
    'opacity',
    'weapon',
    'secondary',
    'stride',
  ],
  /** @type {(keyof LionUnit)[]} */
  il = ['x', 'y', 'z', 'yaw', 'recoil', 'trail']
/** @template {LiveUnit} S
 * @template {PoseActor} T
 * @param {S} s @param {T} t @param {(keyof S)[]} n */
function bo(s, t, n) {
  for (let e of n)
    Object.defineProperty(t, e, {
      enumerable: !0,
      get: () => s[e],
      set: (i) => {
        s[e] = i
      },
    })
  return (
    Object.defineProperty(t, 'hp', {
      enumerable: !0,
      get: () => s.health / s.maxHealth,
      set: (e) => {
        e !== s.health / s.maxHealth && (s.health = e * s.maxHealth)
      },
    }),
    t
  )
}
var Ao = /** @param {LiveUnit} s */ (s) => (s.ranged ? 22 : 4.1),
  Mo = /** @param {LionContext} s @param {Position} t @param {Position} n */ (s, t, n) => s.attack?.soars && n.y > 0.46 && t.y > 0.45
/** @param {Fighter} origin @param {LiveUnit} target */
function ko(origin, target) {
  let action = origin.action
  if (!action || !(/** @type {number} */ (action.reach) > 0) || action.id === 'roll' || action.id === 'dash' || cosAngle(/** @type {number} */ (action.dir) - yawTo(origin, target)) < 0.89)
    return
  let i = 1.55 + 1.34 * Math.max(0, cosAngle(yawTo(target, origin) - target.yaw))
  action.reach = Math.min(/** @type {number} */ (action.reach), Math.max(0, distanceXZ(origin, target) - i))
}
/** @param {LionBattle} s @param {Fighter} fighter */
function Bo(s, fighter) {
  let { state } = s.encounter,
    action = fighter.action
  action?.id !== 'attack' || action.start < state.exposedAt || s.slay(s.unit('lion'))
}
/** @param {Fighter} unit */
function ol(/** @type {LionBattle} */ battle2, unit, /** @type {string} */ n) {
  let { state } = battle2.encounter
  if (
    !state.profile ||
    !state.nightmare ||
    !(state.hunt?.opening > 0) ||
    unit.action?.id !== n ||
    n === 'attack' ||
    equippedWeapon(battle2, unit).moves.get(n).shared
  )
    return
  let multiplier = as(state, unit)
  multiplier !== 1 &&
    ((battle2.unit('lion').flank = {
      start: unit.action.start,
      multiplier,
    }),
    (state.hunt.opening = 0))
}
/** @param {LionBattle} s @param {Fighter} origin */
function rl(s, origin) {
  let { state } = s.encounter,
    e = s.unit('lion'),
    i = s.unit('lion-weak-point'),
    target = state.phase === 'exposed' ? state.sun : state.attack?.focus,
    r = !origin.ultimate && (origin.queue?.id ?? origin.action?.id ?? 'attack') === 'attack',
    present = !!target && r && (!!state.sun || distanceXZ(origin, target) <= Ao(origin))
  ;((i.present = present),
    present &&
      Object.assign(i, {
        x: /** @type {PlanarPoint} */ (target).x,
        z: /** @type {PlanarPoint} */ (target).z,
        yaw: e.yaw,
      }),
    lockTarget(origin, present ? i : e))
}
var al = Object.freeze({
    ...fighterDriver,
    /** @param {LionBattle} s @param {Fighter} t */
    command(s, t, /** @type {CombatTypes.FrameInput} */ n) {
      ;((t.held = !!s.encounter.state.grab), fighterDriver.command(s, t, n), rl(s, t))
    },
    /** @param {LionBattle} s @param {Fighter} t */
    permits(s, t, /** @type {string} */ n) {
      let { state } = s.encounter
      return !state.grab && (n !== 'ult' || state.phase === 'fight')
    },
    /** @param {Fighter} unit */
    began(/** @type {LionBattle} */ battle2, unit, /** @type {string} */ n) {
      let { state } = battle2.encounter
      state.integrated && (ko(unit, /** @type {LiveUnit} */ (currentTarget(battle2, unit))), ol(battle2, unit, n))
      let ultimate = /** @type {Ultimate & {echoes:Fighter[]}} */ (unit.ultimate)
      n === 'ult' &&
        state.film &&
        state.showcase &&
        ultimate.fusion &&
        ultimate.echoes.length === 2 &&
        (ultimate.staging = {
          echoSweep: 1.06,
          bladeWindup: -1.24,
        })
    },
  }),
  ys = /** @param {LionBattle} s @param {LionUnit} t */ (s, t) => /** @type {LionPlan} */ (/** @type {Pick<LionPlan,"id">} */ (s.content.bosses.get(t.boss))),
  Eo = Object.freeze({
    /** @param {LionBattle} s @param {LionUnit} enemy @param {{boss:string}} options */
    enter(s, enemy, { boss }) {
      ;((enemy.boss = boss), (enemy.cast = null), (enemy.mind = ys(s, enemy).brains.default.create(s, enemy)))
    },
    /** @param {LionBattle} s @param {LionUnit} fighter */
    step(s, fighter) {
      ;(s.flashes.fade(fighter, s.tick * 7.6),
        !(s.result || s.unit('p1').ultimate) && ((fighter.stun = Math.max(0, fighter.stun - s.tick)), Xs(s, fighter, s.tick)))
    },
    /** @param {LionBattle} s @param {LionUnit} origin */
    reach(s, origin, /** @type {Position} */ target, /** @type {number} */ e) {
      let { state } = s.encounter
      if (state.phase === 'entry') return zo
      if (Mo(state, origin, target)) return Math.max(e, 5.65)
      let angle = yawTo(origin, target) - origin.yaw,
        r = 0.74 + 1.04 * Math.max(0, cosAngle(angle))
      return e + r
    },
    /** @param {LionBattle} battle2 @param {LionUnit} t @param {Fighter} fighter */
    absorb(battle2, t, fighter, /** @type {number} */ e) {
      let { state } = battle2.encounter
      if (state.phase === 'entry' || battle2.result) return null
      if (state.phase === 'exposed') return (Bo(battle2, fighter), null)
      if (
        (Mo(state, t, fighter) && (battle2.interrupt(t, 2.6), state.emit('counter', state.boss)),
        t.flank && t.flank.start === (fighter.action ?? /** @type {Fighter & {start:number}} */ (fighter)).start)
      ) {
        let { multiplier } = /** @type {NonNullable<LionUnit["flank"]>} */ (t.flank)
        return ((t.flank = null), e * multiplier)
      }
      return e * as(state, fighter)
    },
    /** @param {LionBattle} s @param {LionUnit} t */
    impact(s, t, /** @type {number} */ n) {
      n > 0 && yo(s.encounter.state, n)
    },
    /** @param {LionBattle} s @param {LionUnit} t */
    harmed(s, t, /** @type {number} */ n) {
      let { state } = s.encounter
      if (n <= 0) return
      let { strength, serial } = /** @type {Impact} */ (state.boss.impact)
      ;(n >= 32 || serial % 4 === 1 || state.boss.reaction?.serial === serial) && state.emit('wound', state.boss, strength)
    },
    /** @param {LionBattle} s @param {LionUnit} t */
    interrupt(s, t, /** @type {number} */ n) {
      let { state } = s.encounter,
        drop = t.y
      ;(setStun(t, n),
        (t.recoil = null),
        (t.trail = 0),
        (t.y = 0),
        $s(s, t, n),
        n >= 0.87 && fs(state, n, drop),
        n > 0 && drop > 0.05 && (/** @type {Recovery} */ (state.boss.recovery).drop = drop))
    },
    /** @param {LionBattle} s @param {LionUnit} position2 */
    restrain(s, position2, /** @type {IdleTypes.PlanarPoint} */ position3) {
      ;((position2.x = position3.x), (position2.z = position3.z), (position2.y = 0), (position2.trail = 0))
    },
    /** @param {LionBattle} s @param {LionUnit} t */
    finish(s, t) {
      let { state } = s.encounter,
        e = s.result === '胜利'
      ;(e && (state.collapseAt = 0.81 + qe(t.y)), Eo.interrupt(s, t, 0), ys(s, t).ended(state, e))
    },
  }),
  cl = Object.freeze({
    step() {},
    reach: /** @param {LionBattle} s @param {LiveUnit} t @param {StrikeSource} n */ (s, t, n, /** @type {number} */ e) => (s.encounter.state.phase === 'entry' ? zo : e + 0.5),
    /** @param {LionBattle} battle2 @param {LiveUnit} t @param {Fighter} n */
    absorb(battle2, t, n) {
      let { state } = battle2.encounter,
        i = battle2.unit('lion')
      return (
        state.phase === 'entry' ||
          battle2.result ||
          (state.phase === 'exposed'
            ? Bo(battle2, n)
            : ys(battle2, i).disarm(state, Ao(n)) && (battle2.interrupt(i, 1.23), state.emit('counter', state.player))),
        null
      )
    },
  }),
  LionPresentation = class extends FighterPresentation {
    #t
    #n = !1
    #e = 0
    /** @param {Weapon|null} e @param {LionContent} content @param {Omit<LionEncounter,"state">} o */
    constructor(/** @type {ContractsTypes.AttackContext} */ state, /** @type {Weapon} */ n, e, content, o) {
      ;(super(), (this.state = state))
      let r = state.profile?.rules ?? (state.nightmare ? difficultyRules.nightmare : difficultyRules.hard)
      ;((this.difficulty = r.tier),
        (this.visualTime = 0),
        /** @param {string} kind @param {PoseActor} actor @param {number} d @param {number} u @param {number} f @param {Partial<CombatEvent>} [m] */ (this.emit = (kind, actor, d, u, f, m) =>
          this.events.push({
            kind,
            actor,
            x: d,
            y: u,
            z: f,
            ...m,
          })))
      let combatSimulation = new CombatSimulation({
        rate,
        seed: state.seed,
        rules: {
          ...r,
          ring: 12,
          victimHitstop: !1,
        },
        content,
        engaged: !0,
        encounter: {
          state,
          ...o,
        },
        arena: (l, unit) => clampToRing(unit, unit === this.#t ? 11 : /** @type {LionPlayer} */ (this.hero).movementRadius),
      })
      combatSimulation.drive('fighter', al).drive('lion', Eo).drive('weak-point', cl)
      let c = /** @type {Fighter} */ (combatSimulation.add('p1', {
        driver: 'fighter',
        seat: 0,
        x: 0,
        z: 5.4,
        yaw: Math.PI,
        health: 246,
        loadout: [n, e],
      }))
      ;((this.#t = /** @type {LionUnit} */ (combatSimulation.add('lion', {
        driver: 'lion',
        boss: 'lion',
        team: 'foe',
        kind: 'enemy',
        x: 0,
        z: -4.2,
        health: state.maxHealth,
        poiseLimit: 435,
      }))),
        (combatSimulation.add('lion-weak-point', {
          driver: 'weak-point',
          team: 'foe',
          kind: 'part',
          vital: !1,
        }).present = !1),
        this.attach(combatSimulation, c),
        (bo(c, /** @type {LionPlayer} */ (this.hero), sl).movementRadius = 1 / 0),
        (this.boss = bo(this.#t, /** @type {LionBoss} */ (createActor(1, 'boss', 0, 0, 0)), il)),
        Object.defineProperty(this.boss, 'flash', {
          enumerable: !0,
          get: () => combatSimulation.flashes.of(this.#t),
        }),
        lockTarget(c, this.#t),
        (this.actors = /** @type {PoseActor[]} */ ([])),
        this.#i())
    }
    get result() {
      return this.combat.result
    }
    get party() {
      let ultimate = this.unit.ultimate
      return ultimate ? [/** @type {LionPlayer & {weapon:Weapon}} */ (this.hero), ...(ultimate.echoes ?? [])] : null
    }
    get bossHealth() {
      return this.#t.maxHealth
    }
    get staggerLimit() {
      return this.#t.poiseLimit
    }
    get stun() {
      return this.#t.stun
    }
    get stunDuration() {
      return this.#t.stunLength
    }
    get lock() {
      return this.#n ? currentTarget(this.combat, this.unit) : null
    }
    get stagger() {
      return this.#t.poise
    }
    set stagger(poise) {
      this.#t.poise = poise
    }
    get freeze() {
      return this.unit.hitstop
    }
    set freeze(hitstop) {
      this.unit.hitstop = hitstop
    }
    get clock() {
      return this.unit.clock
    }
    set clock(clock2) {
      this.unit.clock = clock2
    }
    get attack() {
      return this.unit.action
    }
    set attack(action) {
      this.unit.action = action
    }
    get queue() {
      return this.unit.queue
    }
    set queue(queue2) {
      this.unit.queue = queue2
    }
    get energy() {
      return this.unit.energy
    }
    set energy(energy2) {
      this.unit.energy = energy2
    }
    get marks() {
      return this.unit.marks
    }
    set marks(marks2) {
      this.unit.marks = marks2
    }
    get air() {
      return this.unit.air
    }
    set air(air2) {
      this.unit.air = air2
    }
    get airSpent() {
      return this.unit.airSpent
    }
    set airSpent(airSpent2) {
      this.unit.airSpent = airSpent2
    }
    get invulnerable() {
      return this.unit.immune
    }
    set invulnerable(immune) {
      this.unit.immune = immune
    }
    get heroHealth() {
      return this.unit.maxHealth
    }
    set heroHealth(maxHealth) {
      let { unit } = this
      ;((unit.health = (unit.health / unit.maxHealth) * maxHealth), (unit.maxHealth = maxHealth))
    }
    #s() {
      this.unit.held = !!this.state.grab
    }
    #i() {
      let t = this.reflect({
        unit: this.#t,
        actor: this.boss,
      })
      ;((this.actors.length = 0), this.actors.push(/** @type {LionPlayer} */ (this.hero), this.boss, ...t))
    }
    /** @param {FrameInput} [n] */
    step(/** @type {number} */ delta, n = zeroDirection) {
      let { combat } = this
      ;((this.visualTime += delta),
        (this.#e += delta),
        this.state.profile && n.target === 'lock' && (this.#n = !this.#n))
      /** @type {FrameInput|null|undefined} */
      let i = this.owing(n)
      for (; this.#e + xo >= combat.tick;)
        ((this.#e = Math.max(0, this.#e - combat.tick)),
          (this.#t.hitstop = this.unit.hitstop),
          combat.step([i]),
          this.state.profile && this.#e + xo >= combat.tick && this.collect(),
          (i = this.spent(i)))
      this.#i()
    }
    /** @param {Weapon} [n] */
    linkFor(/** @type {string} */ t, n) {
      return (this.#s(), super.linkFor(t, n))
    }
    /** @param {Weapon} [n] */
    command(/** @type {string} */ t, n) {
      ;(this.#s(), super.command(t, n))
    }
    /** @param {Weapon} [n] @param {PlanarPoint} [e] */
    press(/** @type {string} */ t, n, e) {
      return (this.#s(), super.press(t, n, e))
    }
    act(/** @type {string} */ t, /** @type {IdleTypes.PlanarPoint} */ n, weapon = this.weapon) {
      let i = tryStartSkill(this.combat, this.unit, t, n, weapon)
      return (this.collect(), i)
    }
    /** @param {Partial<Incoming>} t */
    verdict(t) {
      return classifyIncomingHit(this.combat, this.unit, t)
    }
    parry(t = !1) {
      let { combat, unit } = this
      ;(lockTarget(unit, this.#t),
        executeParry(combat, unit, this.#t, t),
        this.state.integrated && ko(unit, this.#t),
        this.collect())
    }
    strike(/** @type {number} */ t, /** @type {number} */ n, /** @type {string} */ e, /** @type {number} */ i) {
      let o = landedStrike(this.combat, this.unit, t, n, e, i)
      return (this.collect(), o)
    }
    damageBoss(/** @type {number} */ t) {
      ;(strikePower(this.combat, this.unit, t, this.#t), this.collect())
    }
    harmBoss(/** @type {number} */ t, n = !1) {
      ;(damageAndFlash(this.combat, this.#t, t, n), this.collect())
    }
    cancelBoss(/** @type {number} */ t) {
      this.combat.interrupt(this.#t, t)
    }
    /** @param {boolean} t */
    end(t) {
      ;(this.combat.slay(t ? this.#t : this.unit), this.collect())
    }
    /** @param {number} [n] @param {number} [e] */
    hurt(/** @type {number} */ t, n, e) {
      ;(hurtFighter(this.combat, this.unit, t, this.#t, n, e), this.collect())
    }
    /** @param {boolean} n */
    takeHit(/** @type {number} */ t, n) {
      let { unit, state } = this,
        o = state.integrated ? clamp(t / 110, 0.39, 1) : 0
      ;(this.hurt(t, o ? 5.5 + 6.5 * o : void 0, n ? 0.86 : 0),
        o && (unit.hitstop = Math.max(unit.hitstop, 0.038 + 0.039 * o)),
        state.emit('hurt', /** @type {LionPlayer} */ (this.hero)))
    }
    evade(/** @type {string} */ t) {
      let { unit, cooldown } = this,
        i = unit.action?.id
      if (!(i !== 'roll' && i !== 'dash')) {
        if (this.combat.rules.evade) {
          if (t !== 'evaded') return
          rewardEvade(this.combat, unit)
        } else ((cooldown[i] = Math.max(unit.clock, cooldown[i] - 0.38)), (unit.energy = clamp(unit.energy + 0.05)))
        this.state.emit('evade', /** @type {LionPlayer} */ (this.hero))
      }
    }
    restore() {
      let { unit } = this
      ;((unit.energy = 0), resetMobility(unit, this.combat.rules), (this.#t.poise = 0))
      for (let fighter of Object.values(unit.decks)) ((fighter.cooldown = {}), (fighter.lastUse = {}))
    }
  }
/** @param {InstanceType<typeof LionPresentation>} s */
function So(s) {
  let { unit } = s,
    combatSimulation = new CombatSimulation({
      rate: 60,
      rules: s.combat.rules,
      content: de,
      engaged: !0,
      judge: () => null,
      arena: (i, unit2) => clampToRing(unit2, 12),
    })
  combatSimulation.drive('fighter', fighterDriver)
  let double = /** @type {Fighter} */ (combatSimulation.add('p1', {
    driver: 'fighter',
    seat: 0,
    x: unit.x,
    z: unit.z,
    yaw: unit.yaw,
    loadout: [unit.weapon],
  }))
  return (
    (double.y = unit.y),
    {
      combat: combatSimulation,
      double,
    }
  )
}
function ll(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t) {
  let { player, battle: battle2, boss } = s,
    o = !!battle2.reserve?.ranged
  if (o && battle2.kit.motion.squaresUp && battle2.attack?.id === 'roll') {
    let r = battle2.attack.length - (battle2.clock - battle2.attack.start),
      fraction = smoothStep01((0.28 - r) / 0.28),
      c = player.displayYaw ?? player.yaw,
      l = shortestAngleDelta(c, yawTo(player, boss)),
      fraction2 = clamp(l * t * 15 * fraction, -12 * t, 12 * t)
    return c + fraction2
  }
  if (player.displayYaw != null && !battle2.attack && !battle2.charging && !s.grab && !battle2.result && o && !player.y) {
    let r = shortestAngleDelta(player.displayYaw, player.yaw)
    if (Math.abs(r) > 0.09) return player.displayYaw + clamp(r, -8.4 * t, 8.4 * t)
  }
}
function Co(/** @type {ContractsTypes.AttackContext} */ s, /** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ yaw, /** @type {number} */ i) {
  let { player, battle: battle2 } = s,
    a = !!s.grab || !!battle2.result || battle2.charging || battle2.attack?.id === 'hurt',
    aim = !s.attack?.focus && !s.sun ? yawTo(player, s.boss) : null,
    sprint = s.phase === 'entry'
  battle2.plant(
    {
      x: t,
      z: n,
      yaw,
    },
    a,
    {
      dt: i,
      aim,
      sprint,
    },
  ) || (player.displayYaw = ll(s, i))
}
/** @param {Heading} t */
function hl(/** @type {IdleTypes.PlanarPoint} */ s, t) {
  let fraction = clamp(kn(t, t.yaw, s), 2.15, 12)
  return pt(t, t.yaw, fraction)
}
/** @param {LionContext} s
 * @param {LionAttack} t
 * @param {{time?:number}|null} [r]
 * @returns {Route | undefined} */
function ue(s, t, /** @type {number} */ yaw, /** @type {number} */ reaction, /** @type {number} */ i, jump = 1 / 0, r = null) {
  let attack2 = {
      ...t,
      cover: null,
    },
    player = {
      ...s.player,
    },
    l = {
      arena: s.arena,
      player,
      boss: {
        ...s.boss,
      },
      attack: attack2,
      emit: () => {},
    },
    h = attack2.wind + attack2.active,
    d,
    u = 0
  for (; attack2.elapsed < h - 1e-7;) {
    let f =
      attack2.elapsed < attack2.wind
        ? Math.min(0.027777777777777776, attack2.wind - attack2.elapsed)
        : Math.min(0.016666666666666666, h - attack2.elapsed)
    if (attack2.elapsed >= reaction && u < i) {
      let target = attack2.flood && hl(player, attack2.shade),
        w = Math.min(target ? distanceXZ(player, target) : i - u, 4.15 * f),
        v = target ? yawTo(player, target) : yaw
      ;(moveWithinRadius(player, v, w, 12), (u += w))
    }
    let fraction = clamp((attack2.elapsed - jump) / 0.86)
    ;((player.y = 6.8 * fraction * (1 - fraction)),
      advanceLionAttack(l, attack2, f),
      !attack2.extra &&
        player.y < 0.6 &&
        l.boss.y < 0.6 &&
        distanceXZ(l.boss, player) < 1.47 &&
        moveWithinRadius(player, yawTo(l.boss, player), 1.47 - distanceXZ(l.boss, player), 12),
      clampToRing(player, 12))
    let g = checkLionContact(attack2, player, i ? 0.21 : 0)
    if ((g && r && (r.time ??= attack2.elapsed), g === 'low' && !Number.isFinite(jump))) d ??= attack2.elapsed
    else if (g) return
    attack2.resolved = attack2.elapsed >= attack2.wind
  }
  return d !== void 0
    ? d < reaction + 0.11
      ? void 0
      : ue(s, t, yaw, reaction, i, Math.max(reaction, d - 0.25))
    : {
        yaw,
        stop: attack2.flood ? u : i,
        jump,
        reaction,
        x: player.x,
        z: player.z,
      }
}
var ul = {
  axis: /** @param {LionAttack} s */ (s) => s.axis + Math.PI,
  gate: /** @param {LionAttack} s */ (s) => s.gate.yaw,
  orbit: /** @param {LionAttack} s */ (s, /** @type {IdleTypes.PlanarPoint} */ position2) => atan2Angle(position2.x, position2.z) - (s.side * Math.PI) / 2,
}
/** @param {LionContext} s @param {LionAttack} t */
function Io(s, t, /** @type {number} */ angle, /** @type {number} */ e) {
  let attack2 = {
      ...t,
      cover: null,
    },
    { combat, double } = So(s.battle),
    a = {
      arena: s.arena,
      boss: {
        ...s.boss,
      },
      player: double,
      attack: attack2,
    },
    c = {
      x: sinAngle(angle),
      z: cosAngle(angle),
      skills: [],
    },
    l = {
      ...zeroDirection,
      skills: [],
    },
    h = attack2.wind + attack2.active
  for (; attack2.elapsed < h;) {
    if (attack2.elapsed >= e && !isImmune(double) && !tryStartSkill(combat, double, 'roll', c)) return !1
    if ((combat.step([isImmune(double) && double.action ? c : l]), advanceLionAttack(a, attack2, combat.tick), checkLionContact(attack2, double)))
      return double.clock + 0.033 < double.immune
  }
  return !0
}
/** @param {LionContext} s @param {LionAttack} t @param {{time?:number}} n @returns {Route | undefined} */
function dl(s, t, n) {
  let { player, battle: battle2 } = s,
    attack2 = battle2.attack,
    r = attack2 && attack2.id !== 'attack' ? Math.min(0.52, attack2.length - (battle2.clock - attack2.start)) : 0,
    a = Math.max((t.lockAt ?? 0) + (s.touch ? 0.4 : 0.27), r, Math.min(0.78, battle2.air - battle2.clock)),
    yaw = yawTo(t.origin, player),
    l = ue(s, t, yaw, a, 0, 1 / 0, n)
  if (l) return l
  if (t.flood) return ue(s, t, yaw, a, 1 / 0)
  let h = (battle2.cooldown.roll ?? 0) - battle2.clock,
    d = player.x * cosAngle(yaw) - player.z * sinAngle(yaw) > 0 ? -1 : 1,
    yaw2 = ul[/** @type {keyof typeof ul} */ (t.rollToward)]?.(t, player) ?? t.direction + (d * Math.PI) / 2,
    roll = /** @type {number} */ (n.time) - (t.rollLead ?? 0.12),
    m =
      !t.shade && !t.focus && !t.soars && Math.max(h, a) < roll
        ? {
            yaw: yaw2,
            stop: 0,
            roll,
            reaction: a,
          }
        : null
  if (m && (t.roll === 'always' || (t.roll === 'tested' && Io(s, t, yaw2, roll)))) return m
  if (t.channel) {
    let y = kn(t.origin, t.facing + Math.PI / 2, player),
      w = t.facing - (Math.sign(y) * Math.PI) / 2,
      v = ue(s, t, w, a, Math.abs(y))
    if (v) return v
  }
  let g = [
    Math.PI / 2,
    -Math.PI / 2,
    0,
    Math.PI,
    Math.PI / 4,
    -Math.PI / 4,
    (3 * Math.PI) / 4,
    (-3 * Math.PI) / 4,
  ]
  if (t.lockAt) {
    let y = t.line ?? t.track.yaw
    g.unshift(shortestAngleDelta(yaw, y + Math.PI / 2), shortestAngleDelta(yaw, y - Math.PI / 2))
  }
  if (t.shade) {
    let yaw3 = t.shade.yaw,
      w = Math.max(2.1, distanceXZ(player, t.shade)),
      target = {
        x: t.shade.x + w * sinAngle(yaw3),
        z: t.shade.z + w * cosAngle(yaw3),
      }
    g.unshift(shortestAngleDelta(yaw, yawTo(player, target)))
  }
  for (let y of g) {
    let w = ue(s, t, yaw + y, a, Math.max(2.2, 4.15 * (t.wind - a + 0.18)))
    if (w) return w
  }
  if (t.active > 0.35 && t.lateEscape !== !1)
    for (let y of g) {
      let w = ue(s, t, yaw + y, a, 4.15 * (t.wind + t.active - a))
      if (w) return w
    }
  if (m) {
    for (let y of [0, Math.PI, Math.PI / 2, -Math.PI / 2])
      if (Io(s, t, yaw2 + y, roll))
        return {
          ...m,
          yaw: yaw2 + y,
        }
  }
}
/** @param {LionContext} s @param {LionAttack} t @returns {EscapeRoute | undefined} */
function Fo(s, t) {
  /** @type {{time?:number}} */
  let n = {},
    e = dl(s, t, n)
  return (
    e &&
      ((e.from = {
        x: s.player.x,
        z: s.player.z,
      }),
      (e.contact = n.time)),
    /** @type {EscapeRoute|undefined} */ (e)
  )
}

export { fn, vo, go, LionPresentation, Co, Fo }
