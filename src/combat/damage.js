/** @import { StrikeSource, LiveUnit, PlanarPoint, FrameInput, Weapon, PoseActor, SkillEdge, Target, PlantOptions } from '../../types/index.ts' */
/** @import { Restraint, Battle, Fighter, AirJump, Pose, Controls, EchoReference, Key, CombatEvent, State, Rules, Pair, Content, TrinityFrame, SimulationOptions, DigestWriter, HeroPose, Action, Queue, Driver, Pool, Admission } from './runtime.ts' */
/** @import { Enemy, Hazard, Threat } from './warden.ts' */
// 技能启动、命中反馈和冷却都写入模拟状态。扩展状态时同步检查快照、恢复与回放摘要。
import { a as prependSkills, b as clearSkillTarget } from '../skills/target.js'
import { c as kt } from '../animation/locomotion.js'
import { a as mt } from '../skills/projectiles.js'
import { O as yt } from '../skills/techniques.js'
import { n as N, o as ht } from '../skills/weapon-motions.js'
import {
  moveWithinArena,
  resolveSolidContacts,
  currentTarget,
  acquireTarget,
  aimPoint,
  applyTargetCommand,
  PARTY_TEAM,
  createUnit,
  setAnimationClip,
  advanceLoopingClip,
  a as PI,
  sinAngle,
  ca as executeParry,
  cosAngle,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  easeOutCubic,
  zeroDirection,
  hasMovement,
  directionYaw,
  equippedWeapon,
  emitAfterimage,
  distanceXZ,
  yawTo,
} from './unit.js'
import { b as weaponClips } from '../config/clip-names.js'
import { isHero, isPrimaryEcho, createActor } from '../animation/idle.ts'
import {
  cooldownReady,
  isMobilityAction,
  resetMobility,
  spendMobility,
} from './mobility.ts'
var set = new Set(['charge', 'split', 'cut', 'dive', 'finish']),
  Gt = /** @type {number} */ (N.hits.at(-1)) + 1.32
/** @param {TrinityFrame} s */
function tagTrinityEvents(s) {
  let { trinity: trinity2 } = s
  if (!(!trinity2 || trinity2.paired || s.weapon !== 'nodachi')) {
    for (let event of s.events)
      event.technique ||
        event.fusion ||
        !event.actor ||
        (!(event.kind === 'link' && event.skill === 'ult' && !event.cross) && !set.has(event.kind)) ||
        ((isHero(event.actor) || isPrimaryEcho(event.actor)) && (event.technique = trinity2.technique ?? weaponClips.nodachi.ult))
    return trinity2
  }
}
/** @param {Weapon} s @param {Weapon|null} [t] */
function createTrinityEffects(s, t) {
  if (s !== 'nodachi' || t) return
  let /** @type {{ skill: typeof ht | typeof N | null; center: PlanarPoint | null; time:number; yaw:number; active:boolean }} */ e = {
      skill: null,
      time: 0,
      center: null,
      yaw: 0,
      active: !1,
    },
    /** @type {PoseActor | undefined} */ n,
    /** @type {number} */ o
  /** @param {TrinityFrame} i */
  function r(i) {
    let a = tagTrinityEvents(i)
    a
      ? ((n = i.hero),
        (o = i.visualTime - a.t),
        (e.active = !0),
        (e.skill = a.aerial ? ht : N),
        (e.time = a.t),
        (e.center = a.center),
        (e.yaw = -Math.PI / 2 - a.angle))
      : e.skill &&
        ((e.active = !1), (e.time = i.visualTime - o), (n !== i.hero || e.time >= Gt) && (e.skill = null))
  }
  return {
    update: r,
    weaponFX: /** @param {import('three').Object3D} i */ (i) => mt(i, !1, e),
  }
}
var /** @type {readonly number[]} */ Vt = Object.freeze([]),
  U = class {
    /** @type {Map<string, number>} */
    #e = new Map()
    /** @param {LiveUnit} t @param {number} e */
    set(t, e) {
      this.#e.set(t.id, e)
    }
    /** @param {LiveUnit} t @param {number} e */
    fade(t, e) {
      let n = this.#e.get(t.id)
      n !== void 0 && (n > e ? this.#e.set(t.id, n - e) : this.#e.delete(t.id))
    }
    /** @param {LiveUnit} t */
    of(t) {
      return this.#e.get(t.id) ?? 0
    }
  }
/** @param {Hazard[]} s @param {Record<string,Threat>} t @param {number} e @param {PlanarPoint} [n] */
function Bt(s, t, e, n) {
  let o = null,
    r = 1 / 0
  for (let i of s) {
    if (i.spent) continue
    let a = t[i.type]
    if (!a) continue
    let l = n && a.arrival ? a.arrival(i, n) : i.impact
    l <= e || l >= r || ((r = l), (o = i))
  }
  return (
    o && {
      kind: o.type,
      name: t[o.type].labels?.[o.key] ?? t[o.type].name,
      progress: (r - e) / (r - o.start),
    }
  )
}
/** @param {Battle} battle @param {Enemy} fighter @param {number} [clock2] @param {PlanarPoint} [n] */
function readBossStatus(battle, fighter, clock2 = fighter.clock, n) {
  let bosse = battle.content.bosses.get(fighter.boss),
    r = bosse.brains[battle.rules.tier] ?? bosse.brains.default
  return {
    name: bosse.name,
    health: battle.vitality(fighter),
    stagger: fighter.poise,
    marks: fighter.mind?.healthMarks ?? r.healthMarks ?? Vt,
    staggered: fighter.stun > 0,
    threat: Bt(battle.state.hazards, bosse.hazards, clock2, n),
  }
}
var Nt = ['attack', 'arc', 'sky']
/** @param {Battle} s @param {Fighter} fighter */
function E(s, fighter) {
  let action = fighter.action
  return fighter.airSpent || fighter.ultimate || s.result || fighter.y < 0.08 || (action && !Nt.includes(action.id))
    ? !1
    : fighter.air > fighter.clock
      ? !0
      : !!action && action.next > 0 && (action.id === 'sky' || !!action.airborne || !!action.aerial)
}
/** @param {Battle} battle @param {Fighter} unit2 @param {PlanarPoint} e */
function vt(battle, unit2, e) {
  let target = aimPoint(battle, unit2),
    paired = !!unit2.secondary,
    r = paired ? battle.content.pairing.flight : equippedWeapon(battle, unit2).flight,
    { boost, ceiling, duration, burst, bend = 0 } = r,
    p = !paired && !!r.lateral,
    m = hasMovement(e),
    yaw = yawTo(unit2, target),
    y = unit2.x * cosAngle(yaw) - unit2.z * sinAngle(yaw) > 0 ? -1 : 1,
    yaw2 = m ? directionYaw(e) : yaw + (p ? (y * PI) / 2 : 0),
    left = shortestAngleDelta(yaw, yaw2) > 0,
    reach = m || p ? r.travel : clamp(distanceXZ(unit2, target) - 1.7, 0, r.travel),
    I = Math.max(unit2.y + 0.65, Math.min(ceiling, unit2.y + boost)),
    style = paired ? 'paired' : unit2.weapon
  ;((unit2.airJump = {
    style,
    paired,
    yaw: yaw2,
    duration,
    burst,
    reach,
    peak: I,
    start: unit2.clock,
    rise: Math.sqrt(I - unit2.y),
    fall: Math.sqrt(I),
    bend: y * bend,
    left,
    facing: p ? yaw2 + ((left ? -1 : 1) * PI) / 2 : yaw2,
    last: 0,
    echo: 0,
    interrupted: !1,
  }),
    (unit2.air = unit2.clock + duration),
    (unit2.airSpent = !0),
    unit2.action?.id === 'sky' && (unit2.immune = unit2.clock),
    (unit2.action = null),
    (unit2.stride = null),
    battle.emit('airjump', unit2, unit2.x, unit2.y, unit2.z, {
      style,
      weapon: unit2.weapon,
      yaw: yaw2,
      duration,
    }))
}
/** @param {Battle} battle
 * @param {Fighter} unit2
 * @param {number} e
 * @param {PlanarPoint} position
 * @param {number} o */
function jt(battle, unit2, e, position, o) {
  let airJump2 = /** @type {AirJump} */ (unit2.airJump),
    i = unit2.clock - airJump2.start,
    a = lerp(-airJump2.rise, airJump2.fall, 1 - o)
  if (((unit2.y = Math.max(0, airJump2.peak - a * a)), unit2.action && (airJump2.interrupted = !0), airJump2.interrupted)) return !1
  let l = airJump2.paired ? smoothStep01(i / airJump2.burst) : easeOutCubic(i / airJump2.burst)
  if ((moveWithinArena(battle, unit2, airJump2.yaw, (l - airJump2.last) * airJump2.reach), airJump2.bend)) {
    let c = sinAngle(l * PI) - sinAngle(airJump2.last * PI)
    moveWithinArena(battle, unit2, airJump2.yaw + PI / 2, airJump2.bend * c)
  }
  if (((airJump2.last = l), (unit2.dashing = i < airJump2.burst), !unit2.dashing)) {
    let c = Math.min(1, lengthXZ(position.x, position.z))
    c > 0.03 && moveWithinArena(battle, unit2, directionYaw(position), e * c * 4)
  }
  let u = i < airJump2.burst * 0.54 ? airJump2.facing : yawTo(unit2, aimPoint(battle, unit2))
  return (
    (unit2.yaw += shortestAngleDelta(unit2.yaw, u) * clamp(e * 32)),
    equippedWeapon(battle, unit2).airPose(unit2, airJump2, i),
    unit2.dashing && i >= airJump2.echo && (emitAfterimage(battle, unit2), (airJump2.echo += 0.052)),
    !0
  )
}
var Xt = 0.24,
  qt = 0.86,
  set2 = new Set(['roll', 'dash', 'guard', 'ult']),
  /** @type {[Controls, string][]} */ _t = [
    ['jump', 'jump'],
    ['guard', 'guard'],
    ['dodge', 'roll'],
  ]
/** @param {Fighter} s @param {Weapon} weapon2 */
function Kt(s, weapon2) {
  ;((s.weapon = weapon2),
    (s.secondary = weapon2 === s.primary ? s.alternate : s.primary),
    (s.stride = null),
    (s.combo = 0),
    (s.comboEnds = 0))
}
/** @param {Battle} battle @param {Fighter} unit2 @param {Weapon} e */
function bt(battle, unit2, e) {
  ;(Kt(unit2, e), (unit2.ranged = equippedWeapon(battle, unit2).ranged))
}
/** @param {Battle} battle
 * @param {Fighter} position
 * @param {Weapon} weapon2
 * @param {string} skill
 * @param {number} o */
function St(battle, position, weapon2, skill, o) {
  let weapon3 = position.weapon
  ;(bt(battle, position, weapon2),
    battle.emit('swap', position, position.x, position.y + 1, position.z, {
      fromWeapon: weapon3,
      weapon: weapon2,
      skill,
      count: o,
      manual: skill === 'swap',
      airborne: position.y > 0.45,
    }))
}
/** @param {Battle} battle @param {Fighter} actor @param {{loadout:Pair}} options */
function Qt(battle, actor, { loadout }) {
  let [primary2, alternate2 = null] = loadout
  if (alternate2 === primary2) throw new RangeError('Weapons must be different')
  actor.decks = {}
  for (let r of alternate2 === null ? [primary2] : [primary2, alternate2]) {
    if (!battle.content.weapons.has(r)) throw new RangeError('Unknown weapon: ' + r)
    actor.decks[r] = {
      cooldown: {},
      lastUse: {},
    }
  }
  ;(Object.assign(actor, {
    primary: primary2,
    alternate: alternate2,
    queue: null,
    action: null,
    ultimate: null,
    energy: battle.rules.startEnergy,
    air: 0,
    airJump: null,
    airSpent: !1,
    nextSwap: 0,
    marks: 0,
    markUntil: 0,
    struck: null,
    strikes: 0,
    finishedAt: 0,
    finishHeight: 0,
    held: !1,
    pressed: {
      jump: !1,
      guard: !1,
      dodge: !1,
    },
  }),
    resetMobility(actor, battle.rules),
    bt(battle, actor, primary2),
    setAnimationClip(actor, equippedWeapon(battle, actor).idle, 0, !0))
}
/** @param {Battle} s @param {Weapon} t @param {string} e */
var j = (s, t, e) => s.content.weapons.get(t).moves.get(e)
/** @param {Battle} s @param {Fighter} fighter @param {string} e @param {Weapon} n */
function Mt(s, fighter, e, n) {
  if (!fighter.decks[n]) return !1
  if (e === 'jump') return n === fighter.weapon
  let o = j(s, n, e)
  return !!o && !o.reaction && (n === fighter.weapon || !!o.reserve)
}
/** @param {Battle} battle @param {Fighter} fighter @param {Weapon} e @param {string} n */
function startSkillCooldown(battle, fighter, e, n) {
  let fighter2 = j(battle, e, n)
  if (fighter.mobility && isMobilityAction(n)) return (spendMobility(/** @type {Fighter & {mobility: import('./mobility.ts').Mobility}} */ (fighter), n), fighter2)
  let r = battle.rules.cooldowns[n] ?? fighter2.cooldown
  for (let [i, fighter3] of Object.entries(fighter.decks))
    (i !== e && !fighter2.shared) || ((fighter3.cooldown[n] = fighter.clock + r), (fighter3.lastUse[n] = fighter.clock))
  return fighter2
}
/** @param {Battle} s @param {Fighter} fighter */
function X(s, fighter) {
  return !fighter.secondary || s.result || fighter.ultimate || fighter.action ? !1 : fighter.clock >= fighter.nextSwap
}
/** @param {Battle} battle @param {Fighter} unit2 @param {string} e @param {Weapon} [weapon2] */
function R(battle, unit2, e, weapon2 = unit2.weapon) {
  if (unit2.held || !battle.permits(unit2, e)) return 0
  if (e === 'swap') return X(battle, unit2) ? 1 : 0
  if ((e === 'jump' && unit2.airSpent) || !Mt(battle, unit2, e, weapon2) || unit2.ultimate || battle.result) return 0
  let o = unit2.decks[weapon2].cooldown[e] ?? 0
  if (
    (unit2.mobility && isMobilityAction(e) ? !cooldownReady(o, unit2.clock) : o > unit2.clock) ||
    (e === 'ult' && (unit2.energy < 1 || !(currentTarget(battle, unit2) ?? battle.nearest(unit2))))
  )
    return 0
  let action = unit2.action
  if (!action) return 1
  let i = unit2.clock - action.start,
    { link } = equippedWeapon(battle, unit2).moves.get(action.id)
  return link ? Math.min(6, link(battle, unit2, action, e, weapon2, i)) : 1
}
/** @param {Battle} battle @param {Fighter} t @param {string} e @param {Weapon} [weapon2] */
function T(battle, t, e, weapon2 = t.weapon) {
  if (!(battle.result || !t.alive || t.held || !battle.permits(t, e))) {
    if (e === 'swap') {
      if (!t.secondary || t.ultimate || t.clock < t.nextSwap) return
    } else if (!Mt(battle, t, e, weapon2)) return
    ;(e === 'jump' && (t.airSpent || t.ultimate)) ||
      ((battle.state.engaged = !0),
      !(e === 'attack' && t.queue && t.queue.id !== 'attack') &&
        (t.queue = {
          id: e,
          weapon: weapon2,
          until: t.clock + Xt,
          hold: null,
        }))
  }
}
/** @param {Fighter} s */
function Y(s) {
  s.queue = null
}
/** @param {Battle} s
 * @param {Fighter} fighter
 * @param {string} e
 * @param {Weapon} [weapon2]
 * @param {PlanarPoint} [o]
 * @param {Key} [r] */
function J(s, fighter, e, weapon2 = fighter.weapon, o = zeroDirection, r = null) {
  if (
    (weapon2 === fighter.weapon && fighter.action?.id === e && j(s, weapon2, e)?.again?.(s, fighter, o)) ||
    (fighter.queue?.id === e && fighter.queue.weapon === weapon2)
  )
    return
  let weapon3 = s.content.weapons.get(weapon2),
    move = weapon3?.moves.get(e)
  if (!!weapon3 && (!weapon3.buffered || !!move?.unbuffered) && e !== 'swap' && !R(s, fighter, e, weapon2)) return
  T(s, fighter, e, weapon2)
  let queue2 = fighter.queue
  move?.limit &&
    queue2?.id === e &&
    !queue2.hold &&
    (queue2.hold = {
      key: r,
      releasedAt: null,
    })
}
/** @param {Battle} s @param {Fighter} fighter @param {Key} e @param {boolean} [n] */
function _(s, fighter, e, n = !1) {
  let { queue: queue2, action } = fighter,
    i = queue2?.hold?.key === e,
    a = !i && action?.hold?.key === e
  ;(!i && !a) ||
    (n
      ? i
        ? (fighter.queue = null)
        : /** @type {Action} */ (action).release == null && (fighter.action = null)
      : (/** @type {NonNullable<Queue['hold']>} */ (/** @type {Queue | Action} */ (i ? queue2 : action).hold).releasedAt = a ? fighter.clock - /** @type {Action} */ (action).start : 0))
}
/** @param {Battle} s @param {Weapon} t @param {string} e */
var findWeaponSkill = (s, t, e) =>
  s.content.weapons.get(t).skills.find((skill) => (skill.inputSlot ? skill.inputSlot === e : skill.id === e || skill.slot === e))
/** @param {Battle} s @param {Fighter} t @param {string} e */
function $t(s, t, e) {
  if (e === 'jump' || e === 'swap')
    return {
      id: e,
      weapon: t.weapon,
    }
  let n = e.startsWith('other_'),
    weapon2 = n ? t.secondary : t.weapon
  if (!weapon2) return null
  let r = findWeaponSkill(s, weapon2, n ? e.slice(6) : e)
  return !r || (n && !r.reserve)
    ? null
    : {
        id: r.id,
        weapon: weapon2,
      }
}
/** @param {FrameInput|null} [position] */
function At(position) {
  let t = position?.x || 0,
    e = position?.z || 0,
    n = Math.max(1, lengthXZ(t, e))
  return {
    x: t / n,
    z: e / n,
  }
}
/** @param {Battle} s @param {Fighter} fighter @param {FrameInput|null} e */
function gt(s, fighter, e) {
  if ((fighter.queue && !s.permits(fighter, fighter.queue.id) && Y(fighter), !e || !fighter.alive)) return
  /** @type {FrameInput} */ (e).target && !fighter.ultimate && applyTargetCommand(s, fighter, /** @type {FrameInput} */ (e).target)
  let n = At(/** @type {FrameInput} */ (e))
  if (/** @type {FrameInput} */ (e).skills)
    for (let skill of /** @type {FrameInput} */ (e).skills) {
      if (skill.up) {
        _(s, fighter, skill.key, !!skill.cancel)
        continue
      }
      let i = s.skill(fighter, skill.action)
      i && J(s, fighter, i.id, i.weapon, n, skill.key)
    }
  else for (let [r, i] of _t) (/** @type {FrameInput} */ (e)[r] && !fighter.pressed[r] && J(s, fighter, i, fighter.weapon, n), (fighter.pressed[r] = !!/** @type {FrameInput} */ (e)[r]))
  let o = !fighter.action || fighter.action.id === 'attack'
  ;/** @type {FrameInput} */ (e).attack && !fighter.queue && !fighter.ultimate && o && T(s, fighter, 'attack')
}
/** @param {Battle} s @param {Fighter} t @param {string} e @param {PlanarPoint} n @param {Weapon} [weapon2] */
function tryStartSkill(s, t, e, n, weapon2 = t.weapon) {
  let r = ee(s, t, e, n, weapon2)
  return (r && s.began(t, e), r)
}
/** @param {Battle} battle
 * @param {Fighter} unit2
 * @param {string} skill
 * @param {PlanarPoint} input
 * @param {Weapon} weapon2 */
function ee(battle, unit2, skill, input, weapon2) {
  let clock2 = unit2.clock,
    action = unit2.action,
    a = R(battle, unit2, skill, weapon2)
  if (!a) return !1
  if (skill === 'swap') return (St(battle, unit2, /** @type {Weapon} */ (unit2.secondary), skill, a), (unit2.nextSwap = clock2 + 0.25), !0)
  if (skill === 'jump' && E(battle, unit2)) return (vt(battle, unit2, input), !0)
  if (unit2.airJump && clock2 - unit2.airJump.start < 0.1) return !1
  let ranged = equippedWeapon(battle, unit2).ranged
  if (action) {
    let h = clock2 - action.start
    if (action.id === 'hurt' && h < 0.21) return !1
    let z = (battle.rules.jumpCancel || ranged) && skill === 'jump' && action.id === 'attack'
    if (
      (a === 1 && !z && !set2.has(skill) && h < action.length - 0.06) ||
      ((action.id === 'dash' || action.id === 'roll') && h < 0.15)
    )
      return !1
  }
  let weapon3 = unit2.weapon,
    c = weapon2 !== weapon3,
    cross = c && a > 1,
    airborne = unit2.y > 0.45
  if (skill === 'jump' && (unit2.air > clock2 || unit2.y > 0.06)) return !1
  cross && airborne && (unit2.air = 0)
  let air = unit2.air > clock2
  if ((c && St(battle, unit2, weapon2, skill, a), a > 1)) {
    let technique = !cross && j(battle, weapon2, skill)?.technique
    battle.emit('link', unit2, unit2.x, unit2.y + 1, unit2.z, {
      from: /** @type {Action} */ (action).id,
      ...(technique && {
        technique,
      }),
      skill,
      count: a,
      fromWeapon: weapon3,
      weapon: weapon2,
      cross,
      airborne,
    })
  }
  if (skill === 'ult') return (se(battle, unit2, weapon2, a), !0)
  if (skill === 'jump')
    return (
      ((ranged && action?.id !== 'attack') || (action?.cross && action.airborne)) && (unit2.action = null),
      (unit2.air = clock2 + qt),
      battle.emit('jump', unit2, unit2.x, 0, unit2.z),
      !0
    )
  let y = startSkillCooldown(battle, unit2, weapon2, skill)
  return (
    y.protection && (unit2.immune = clock2 + (y.protection[battle.rules.tier] ?? y.protection.hard)),
    y.begin(battle, unit2, {
      input,
      count: a,
      cross,
      air,
    }),
    (/** @type {Action} */ (unit2.action).cross = cross),
    (/** @type {Action} */ (unit2.action).airborne = airborne),
    !0
  )
}
/** @param {Battle} battle @param {Fighter} unit2 @param {boolean} e */
function Ft(battle, unit2, e) {
  return e ? battle.content.pairing.ultimate : equippedWeapon(battle, unit2).ultimate
}
/** @param {Battle} battle @param {Fighter} unit2 @param {Weapon} e @param {number} n */
function se(battle, unit2, e, n) {
  let target = /** @type {LiveUnit} */ (currentTarget(battle, unit2)),
    r = !!unit2.secondary
  ;((unit2.energy = 0),
    battle.interrupt(target, battle.rules.ultimateStun),
    (unit2.ultimate = Ft(battle, unit2, r).begin(battle, unit2, target, n, unit2.marks)),
    (unit2.ultimate.paired = r),
    (unit2.staged = !0),
    (unit2.ultimate.target = target.id),
    (unit2.action = null),
    (unit2.air = 0),
    (unit2.airJump = null),
    (unit2.hitstop = target.hitstop = 0),
    startSkillCooldown(battle, unit2, e, 'ult'),
    battle.emit('charge', unit2, unit2.x, unit2.y + 1, unit2.z, {
      fusion: r,
      marks: unit2.marks,
      count: n,
      hybrid: !!unit2.ultimate.hybrid,
      ...(unit2.ultimate.technique && {
        technique: unit2.ultimate.technique,
      }),
    }),
    (unit2.marks = unit2.markUntil = 0))
}
/** @param {Battle} s @param {Fighter} actor @param {number} e @param {PlanarPoint} n */
function ne(s, actor, e, n) {
  let clock2 = actor.clock
  ;((actor.trail = 0), (actor.dashing = !1))
  let queue2 = actor.queue
  queue2 && (queue2.until < clock2 || tryStartSkill(s, actor, queue2.id, n, queue2.weapon)) && (actor.queue = null)
  let ultimate = actor.ultimate
  if (ultimate) {
    let l = s.unit(ultimate.target)
    Ft(s, actor, ultimate.paired).advance(s, actor, ultimate, e, l) && ((actor.ultimate = null), (actor.staged = !1))
    return
  }
  actor.air <= clock2 && (actor.airJump = null)
  let fraction = clamp((actor.air - clock2) / (actor.airJump?.duration ?? qt))
  ;((actor.y = fraction * (1 - fraction) * 6.8), !(actor.airJump && jt(s, actor, e, n, fraction)) && oe(s, actor, e, n, fraction))
}
/** @param {Battle} battle @param {Fighter} unit2 @param {number} e @param {PlanarPoint} n @param {number} o */
function oe(battle, unit2, e, n, o) {
  let r = equippedWeapon(battle, unit2)
  unit2.action && unit2.clock - unit2.action.start >= unit2.action.length && (unit2.action = null)
  let { action } = unit2
  action ? r.moves.get(action.id).step(battle, unit2, action, e, n, o) : r.roam(battle, unit2, e, n, o)
}
/** @param {Battle} battle @param {Fighter} unit2 */
function re(battle, unit2) {
  let e = equippedWeapon(battle, unit2),
    time = unit2.clock - unit2.finishedAt
  ;((unit2.y = unit2.finishHeight * (1 - smoothStep01(time / 0.25))),
    (unit2.trail = 0),
    (unit2.dashing = !1),
    unit2.alive && battle.result === '胜利'
      ? e.victory(unit2, time)
      : unit2.alive && battle.result === 'Timeout'
        ? advanceLoopingClip(unit2, e.idle, battle.tick)
        : setAnimationClip(unit2, e.death, time))
}
/** @param {Fighter} fighter */
function zt(fighter) {
  ;((fighter.finishedAt = fighter.clock),
    (fighter.finishHeight = fighter.y),
    (fighter.airJump = null),
    (fighter.stride = null),
    (fighter.action = null),
    fighter.projectile && (fighter.projectile = null),
    (fighter.queue = null))
}
/** @param {Battle} battle @param {Fighter} unit2 @param {FrameInput|null} e */
function ie(battle, unit2, e) {
  let { tick } = battle
  if (
    (unit2.marks && unit2.clock >= unit2.markUntil && (unit2.marks = unit2.markUntil = 0),
    battle.flashes.fade(unit2, tick * 6.8),
    (battle.result || !unit2.alive) && !unit2.ultimate)
  )
    return re(battle, unit2)
  if (!unit2.held) {
    unit2.ultimate || acquireTarget(battle, unit2)
    let r = At(e)
    if (!battle.state.engaged && !hasMovement(r)) return advanceLoopingClip(unit2, equippedWeapon(battle, unit2).idle, tick)
    ;((battle.state.engaged = !0), ne(battle, unit2, tick, r))
  }
  let projectile = unit2.projectile
  ;(projectile && j(battle, projectile.weapon, projectile.id).projectile(battle, unit2, projectile),
    !unit2.held && unit2.airSpent && !unit2.ultimate && unit2.air <= unit2.clock && unit2.y <= 1e-4 && ((unit2.airSpent = !1), (unit2.y = 0)))
}
var fighterDriver = Object.freeze({
  enter: Qt,
  step: ie,
  command: gt,
  skill: $t,
  fall: /** @param {Battle} s @param {Fighter} t */ (s, t) => zt(t),
  finish: /** @param {Battle} s @param {Fighter} t */ (s, t) => t.alive && zt(t),
})
var /** @type {readonly (keyof Pose & keyof LiveUnit)[]} */ le = [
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
  ],
  /** @type {readonly SkillEdge[]} */ W = Object.freeze([]),
  ce = 0.22
/** @template {Pose} Actor
 * @param {Actor} s @param {LiveUnit} t */
function copyActorPose(s, t) {
  for (let e of le) /** @type {Record<typeof e, LiveUnit[typeof e]>} */ (s)[e] = t[e]
  return ((s.visualWeapon = t.shown ?? null), s)
}
var FighterPresentation = class {
  /** @type {Battle | null} */
  #e = null
  /** @type {Fighter | null} */
  #t = null
  #s = [createActor(102, 'hero', 0, 0, 0), createActor(103, 'hero', 0, 0, 0)]
  /** @type {(Pose & {born:number})[]} */
  #n = []
  #o = 104
  #c = 0
  #r = 0
  #a = 0
  /** @type {EchoReference|null} */
  #p = null
  #d = /** @type {import('../skills/combat.ts').FootState} */ ({})
  #l = !1
  /** @type {readonly SkillEdge[]} */
  #u = W
  /** @type {Target|null} */
  #i = null
  constructor() {
    /** @type {CombatEvent[]} */
    this.events = []
  }
  /** @param {Battle} battle @param {Fighter} fighter */
  attach(battle, fighter) {
    ;((this.#e = battle), (this.#t = fighter), (this.#l = !1))
    let { weapons } = battle.content,
      o = /** @type {Weapon[]} */ (Object.keys(fighter.decks)).map(/** @returns {[Weapon, {weapon:Weapon, skills: import('./runtime.ts').EquippedWeapon['moves']}]} */ (weapon2) => [
        weapon2,
        {
          weapon: weapon2,
          skills: weapons.get(weapon2).moves,
        },
      ])
    ;((this.loadout = {
      slots: new Map(o),
    }),
      (this.hero = /** @type {HeroPose} */ (createActor(0, 'hero', 0, 0, 0))),
      (this.hero.motionState = {
        parryWindow: battle.rules.parryWindow,
      }),
      (this.events.length = 0),
      (this.#u = W),
      (this.#i = null),
      (this.#n.length = 0),
      (this.#o = 104),
      (this.#r = battle.state.frame),
      (this.#a = battle.events.length))
  }
  get combat() {
    return /** @type {Battle} */ (this.#e)
  }
  get unit() {
    return /** @type {Fighter} */ (this.#t)
  }
  get primary() {
    return /** @type {Fighter} */ (this.#t)?.primary
  }
  get alternate() {
    return /** @type {Fighter} */ (this.#t)?.alternate
  }
  get clock() {
    return /** @type {Fighter} */ (this.#t).clock
  }
  get finishedAt() {
    return /** @type {Fighter} */ (this.#t).finishedAt
  }
  get weapon() {
    return /** @type {Fighter} */ (this.#t).weapon
  }
  get kit() {
    return equippedWeapon(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t))
  }
  get secondary() {
    return /** @type {Fighter} */ (this.#t).secondary
  }
  get reserve() {
    return /** @type {Battle} */ (this.#e).content.weapons.get(/** @type {Fighter} */ (this.#t).secondary) ?? null
  }
  get attack() {
    return /** @type {Fighter} */ (this.#t).action
  }
  get queue() {
    return /** @type {Fighter} */ (this.#t).queue
  }
  get trinity() {
    return /** @type {Fighter} */ (this.#t).ultimate
  }
  get lock() {
    let unit2 = /** @type {Fighter} */ (this.#t)
    return unit2?.locked ? currentTarget(/** @type {Battle} */ (this.#e), unit2) : null
  }
  get charging() {
    return /** @type {Fighter} */ (this.#t).ultimate !== null
  }
  get combo() {
    return /** @type {Fighter} */ (this.#t).combo
  }
  get energy() {
    return /** @type {Fighter} */ (this.#t).energy
  }
  get marks() {
    return /** @type {Fighter} */ (this.#t).marks
  }
  get airJump() {
    return /** @type {Fighter} */ (this.#t).airJump
  }
  get airSpent() {
    return /** @type {Fighter} */ (this.#t).airSpent
  }
  get heroHealth() {
    return /** @type {Fighter} */ (this.#t).maxHealth
  }
  get energyLimit() {
    return /** @type {Battle} */ (this.#e).rules.energyPerFill
  }
  get canSwap() {
    return X(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t))
  }
  get canAirJump() {
    return E(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t))
  }
  get cooldown() {
    return this.cooldownsFor()
  }
  get lastUse() {
    return this.lastUseFor()
  }
  /** @param {Weapon} [weapon2] */
  cooldownsFor(weapon2 = this.weapon) {
    return /** @type {Fighter} */ (this.#t).decks[weapon2]?.cooldown
  }
  /** @param {Weapon} [weapon2] */
  lastUseFor(weapon2 = this.weapon) {
    return /** @type {Fighter} */ (this.#t).decks[weapon2]?.lastUse
  }
  /** @param {string} t @param {Weapon} [weapon2] */
  linkFor(t, weapon2 = this.weapon) {
    return R(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t), t, weapon2)
  }
  /** @param {string} t @param {Weapon} [weapon2] @param {PlanarPoint} [n] */
  press(t, weapon2 = this.weapon, n = zeroDirection) {
    let o = ++this.#c
    if ((J(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t), t, weapon2, n, o), /** @type {Fighter} */ (this.#t).queue?.hold?.key === o))
      return /** @param {boolean} [r] */ (r) => _(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t), o, !!r)
  }
  /** @param {string} t @param {Weapon} [weapon2] */
  command(t, weapon2 = this.weapon) {
    T(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t), t, weapon2)
  }
  /** @param {FrameInput} t */
  owing(t) {
    let e = prependSkills(t, this.#u)
    return (
      (this.#u = e.skills ?? W),
      (this.#i = e.target ?? this.#i),
      this.#i
        ? {
            ...e,
            target: this.#i,
          }
        : e
    )
  }
  /** @param {FrameInput|null|undefined} t */
  spent(t) {
    return ((this.#u = W), (this.#i = null), clearSkillTarget(t))
  }
  forget() {
    Y(/** @type {Fighter} */ (this.#t))
  }
  parry(t = !1) {
    ;(executeParry(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t), currentTarget(/** @type {Battle} */ (this.#e), /** @type {Fighter} */ (this.#t)), t), this.collect())
  }
  /** @param {PlanarPoint&{yaw:number}} t @param {boolean} held @param {PlantOptions} [options] */
  plant(t, held, { dt: tick = /** @type {Battle} */ (this.#e).tick, aim, sprint } = {}) {
    let hero = /** @type {HeroPose} */ (this.hero),
      fighter = /** @type {Fighter} */ (this.#t),
      l = yt(hero, this.#d, kt(fighter.weapon), t, tick, {
        held,
        aim,
        sprint,
      }),
      u = !held && fighter.alive && !fighter.held && !/** @type {Battle} */ (this.#e).result,
      c = hero.y <= 0.001,
      p = c && fighter.air <= fighter.clock,
      landing = this.#l && p && !fighter.action
    return (
      (p || !u) && (this.#l = !1),
      u &&
        c &&
        !hero.dashing &&
        !fighter.hitstop &&
        (landing || this.#d.stepped) &&
        this.events.push({
          kind: 'footstep',
          actor: hero,
          landing,
          x: hero.x,
          y: hero.y,
          z: hero.z,
        }),
      l
    )
  }
  /** @param {CombatEvent} actor */
  #h(actor) {
    let actor2 = /** @type {Pose & {born:number}} */ (createActor(this.#o++, 'hero', actor.x, actor.z, /** @type {number} */ (actor.yaw)))
    ;(this.#o > 111 && (this.#o = 104),
      Object.assign(actor2, {
        y: actor.y,
        clip: actor.clip,
        time: actor.time,
        loop: !1,
        pitch: 0,
        weapon: actor.weapon,
        secondary: actor.secondary,
        born: this.clock,
        opacity: 0.49,
      }),
      this.#n.push(actor2))
  }
  collect() {
    let t = /** @type {Fighter} */ (this.#t),
      battle = /** @type {Battle} */ (this.#e),
      n = this.#p,
      { frame } = battle.state
    ;(frame !== this.#r && (this.#a = 0), (this.#r = frame))
    let { events: events2 } = battle
    for (; this.#a < events2.length; this.#a++) {
      let i = events2[this.#a],
        a = i.unit !== t.id
      if (a && i.unit !== n?.unit.id) continue
      let l = {
        ...i,
        y: i.y - t.ground,
      }
      if (i.kind === 'afterimage') this.#h(l)
      else {
        let u = i.decoy || /** @type {number} */ (i.echo) > 0 ? this.#s[i.decoy ? 0 : /** @type {number} */ (i.echo) - 1] : this.hero
        if (
          ((l.actor = a ? /** @type {EchoReference} */ (n).actor : u),
          l.actor === this.hero &&
            (i.kind === 'jump' || i.kind === 'airjump'
              ? (this.#l = !0)
              : i.kind === 'land' && (this.#l = !1)),
          !a && i.weapon && i.damage != null)
        ) {
          let impact = battle.content.weapons.get(/** @type {Weapon} */ (i.weapon))?.impact
          impact && (l.impact = impact(/** @type {typeof l & import('../skills/weapon-motions/contracts.ts').WeaponEvent} */ (l)))
        }
        this.events.push(l)
      }
    }
  }
  /** @param {EchoReference|null} [t] */
  reflect(t = null) {
    let unit2 = /** @type {Fighter} */ (this.#t)
    copyActorPose(/** @type {HeroPose} */ (this.hero), unit2).hp = unit2.health / unit2.maxHealth
    let { motionState } = /** @type {HeroPose} */ (this.hero),
      { action } = unit2
    ;((motionState.action = unit2.ultimate ? 'ult' : action?.id),
      (motionState.start = action?.start),
      (motionState.firstHit = action?.hits?.[0]?.at),
      (motionState.elapsed = action ? unit2.clock - action.start : 0),
      (motionState.offset = action?.offset),
      (motionState.section = action?.section),
      (motionState.power = action?.power),
      (motionState.aerial = action?.aerial ?? action?.airborne),
      (motionState.frozen = unit2.hitstop > 0),
      (motionState.locked = !!/** @type {Battle} */ (this.#e).result || unit2.held || !unit2.alive),
      (/** @type {HeroPose} */ (this.hero).flash = /** @type {Battle} */ (this.#e).flashes.of(unit2)),
      (/** @type {HeroPose} */ (this.hero).stride = unit2.stride),
      (/** @type {HeroPose} */ (this.hero).strideOrigin = action?.strideOrigin))
    let unit3 = unit2.projectile?.time != null ? unit2.projectile : null
    ;((/** @type {HeroPose} */ (this.hero).projectile = unit3 ?? null),
      (/** @type {HeroPose} */ (this.hero).projectileTarget = unit3 ? (/** @type {import('../../types/index.ts').Position | undefined} */ (unit3.impact) ?? currentTarget(/** @type {Battle} */ (this.#e), unit3)) : null),
      (/** @type {HeroPose} */ (this.hero).aimPoint = unit2.ultimate?.aimAtTarget
        ? /** @type {Battle} */ (this.#e).unit(unit2.ultimate.target)
        : unit2.ranged || unit2.action?.aimAtTarget
          ? currentTarget(/** @type {Battle} */ (this.#e), unit2)
          : null),
      (this.#p = t),
      this.collect())
    let decoy = unit2.action?.decoy,
      l = (unit2.ultimate?.echoes ?? (decoy ? [decoy] : [])).map((c, index) => copyActorPose(this.#s[index], c))
    for (let c of this.#n) c.opacity = 0.49 * clamp(1 - (this.clock - c.born) / ce)
    for (; this.#n.length && !this.#n[0].opacity;) this.#n.shift()
    let u = []
    for (let c of l) (decoy || c.opacity > 0.001) && u.push(c)
    return (u.push(...this.#n), u)
  }
}
var dataView = new DataView(new ArrayBuffer(8)),
  Q = class {
    constructor() {
      ;((this.a = 2166136261), (this.b = 3335048903))
    }
    /** @param {number} t */
    byte(t) {
      ;((this.a = Math.imul(this.a ^ t, 16777619) >>> 0), (this.b = Math.imul(this.b ^ t, 2246822519) >>> 0))
    }
    /** @param {number|boolean} t */
    number(t) {
      dataView.setFloat64(0, typeof t == 'number' ? t : t ? 1 : 0)
      for (let index = 0; index < 8; index++) this.byte(dataView.getUint8(index))
    }
    /** @param {string|number} t */
    text(t) {
      let e = t == null ? '\0' : String(t)
      this.number(e.length)
      for (let index = 0; index < e.length; index++) {
        let o = e.charCodeAt(index)
        ;(this.byte(o & 255), this.byte(o >>> 8))
      }
    }
    get value() {
      return this.a.toString(16).padStart(8, '0') + this.b.toString(16).padStart(8, '0')
    }
  }
/** @param {DigestWriter} s @param {unknown} t @param {WeakSet<object>} e @param {WeakMap<object,string>} [n] */
function S(s, t, e, n) {
  if (t == null) return s.byte(0)
  if (typeof t == 'number' || typeof t == 'boolean') return (s.byte(1), s.number(t))
  if (typeof t == 'string') return (s.byte(2), s.text(t))
  if (typeof t != 'object') return s.byte(3)
  let o = n?.get(t)
  if (o) return (s.byte(7), s.text(o))
  if (e.has(t)) return s.byte(3)
  if ((e.add(t), t instanceof Set)) {
    s.byte(8)
    for (let i of t) S(s, i, e, n)
    return s.byte(6)
  }
  if (t instanceof Map) {
    s.byte(9)
    for (let [i, a] of t) (S(s, i, e, n), S(s, a, e, n))
    return s.byte(6)
  }
  let r = Array.isArray(t) ? t.entries() : Object.entries(t)
  s.byte(Array.isArray(t) ? 4 : 5)
  for (let [i, a] of r) (s.text(i), S(s, a, e, n))
  s.byte(6)
}
/** @param {State} s */
function Rt(s) {
  let t = new Q()
  return (S(t, s, new WeakSet()), t.value)
}
var Tt = Object.freeze({
  tier: 'easy',
  parryWindow: 0.46,
  perfectWindows: null,
  jumpCancel: !1,
  energyPerFill: 348,
  startEnergy: 1,
  breakStun: 1.03,
  ultimateStun: 2.57,
  strainWhileStunned: !0,
  victimHitstop: !0,
  stagger: !0,
  hurtImmunity: 0.41,
  evade: null,
  solo: null,
  ring: null,
  cooldowns: Object.freeze({}),
})
/** @param {Partial<Rules>} [s] @returns {Rules} */
function Wt(s = {}) {
  for (let e of Object.keys(s)) if (!Object.hasOwn(Tt, e)) throw new RangeError('Unknown combat rule: ' + e)
  let { evade = null } = s
  return Object.freeze({
    ...Tt,
    ...s,
    evade:
      evade &&
      Object.freeze({
        ...evade,
        moves: Object.freeze([...evade.moves]),
      }),
    cooldowns: Object.freeze({
      ...s.cooldowns,
    }),
  })
}
var Dt = 60,
  Ze = 1 / Dt
/** @param {Battle} battle */
function pe(battle) {
  let map = new Map()
  for (let unit2 of battle.state.units) unit2.vital && map.set(unit2.team, (map.get(unit2.team) ?? !1) || unit2.alive)
  return map.get(PARTY_TEAM) === !1 ? '战败' : map.get('foe') === !1 ? '胜利' : null
}
var CombatSimulation = class {
  /** @type {Map<string | null, Driver>} */
  #e = new Map()
  /** @type {((battle: Battle) => void)[]} */
  #t = []
  /** @param {SimulationOptions} [options] */
  constructor({
    seed = 1,
    rules = {},
    content = {},
    arena = null,
    encounter = null,
    judge = pe,
    engaged = !1,
    rate = Dt,
  } = {}) {
    if (!(Number.isInteger(rate) && rate > 0))
      throw new RangeError('A combat steps a whole number of times a second')
    ;((this.tick = 1 / rate),
      (this.rules = Wt(rules)),
      (this.content = /** @type {Content} */ (content)),
      (this.arena = arena),
      (this.encounter = encounter),
      (this.judge = judge),
      (this.flashes = new U()),
      (this.state = /** @type {State} */ ({
        frame: 0,
        clock: 0,
        seed: seed >>> 0,
        round: 0,
        engaged,
        result: null,
        units: [],
        hazards: [],
        pools: {},
        events: [],
      })))
  }
  get clock() {
    return this.state.clock
  }
  get units() {
    return this.state.units
  }
  get events() {
    return this.state.events
  }
  get result() {
    return this.state.result
  }
  /** @param {string} t @param {Driver} e @returns {Battle} */
  drive(t, e) {
    return (this.#e.set(t, e), this)
  }
  /** @param {(battle:Battle)=>void} t @returns {Battle} */
  use(t) {
    return (this.#t.push(t), this)
  }
  /** @param {LiveUnit} t */
  #s(t) {
    return this.#e.get(t.driver)
  }
  /** @param {string} t @param {Admission} [e] */
  add(t, e = {}) {
    if (this.unit(t)) throw new RangeError('Unit already exists: ' + t)
    if (e.driver && !this.#e.has(e.driver)) throw new RangeError('Unknown driver: ' + e.driver)
    if (e.pool && !this.state.pools[e.pool]) throw new RangeError('Unknown pool: ' + e.pool)
    let unit2 = createUnit(t, e)
    return (this.state.units.push(unit2), this.#s(unit2)?.enter?.(this, unit2, e), unit2)
  }
  /** @param {string} t */
  remove(t) {
    let { units: units2 } = this.state,
      n = units2.findIndex((o) => o.id === t)
    n >= 0 && units2.splice(n, 1)
  }
  /** @param {string} t */
  unit(t) {
    for (let unit2 of this.state.units) if (unit2.id === t) return unit2
    return null
  }
  /** @param {string} t */
  dismiss(t) {
    let { units: units2, pools } = this.state
    for (let o of units2.filter((r) => r.team === t)) (o.pool && delete pools[o.pool], this.remove(o.id))
  }
  /** @param {string} t @param {number} health @param {number} [maxHealth] */
  share(t, health, maxHealth = health) {
    if (health > maxHealth) throw new RangeError('Health above capacity: ' + t)
    this.state.pools[t] = {
      health,
      maxHealth,
    }
  }
  /** @param {StrikeSource} t @param {LiveUnit} e */
  hostile(t, e) {
    return t.team !== e.team
  }
  /** @param {StrikeSource} t @param {LiveUnit} e */
  sees(t, e) {
    return t.zone === null || e.zone === null || t.zone === e.zone
  }
  /** @param {LiveUnit} t */
  foes(t) {
    return this.state.units.filter((unit2) => unit2.alive && unit2.present && this.hostile(t, unit2) && this.sees(t, unit2))
  }
  /** @param {LiveUnit} origin @param {LiveUnit[]} [e] */
  nearest(origin, e = this.foes(origin)) {
    let n = null,
      o = 1 / 0
    for (let target of e) {
      let distance = distanceXZ(origin, target)
      distance < o && ((n = target), (o = distance))
    }
    return n
  }
  /** @param {LiveUnit} t */
  #n(t) {
    return t.pool ? this.state.pools[t.pool] : t
  }
  /** @param {LiveUnit} t */
  health(t) {
    return this.#n(t).health
  }
  /** @param {LiveUnit} t */
  capacity(t) {
    return this.#n(t).maxHealth
  }
  /** @param {LiveUnit} t */
  vitality(t) {
    let e = this.#n(t)
    return e.health / e.maxHealth
  }
  /** @param {LiveUnit} t @param {number} e @param {number} [n] */
  harm(t, e, n = 0) {
    let o = this.#n(t),
      health = o.health
    if (t.endless) return this.#o(t, o, e)
    let i = Math.max(n, t.floor)
    return !t.alive || health <= i
      ? 0
      : (this.#s(t)?.impact?.(this, t, e),
        (o.health = Math.max(i, health - e)),
        o.health <= 0 ? this.#c(t) : this.#s(t)?.harmed?.(this, t, e),
        health - o.health)
  }
  /** @param {LiveUnit} t @param {Pool} e @param {number} n */
  #o(t, e, n) {
    this.#s(t)?.impact?.(this, t, n)
    let o = (e.health - n) % e.maxHealth
    return ((e.health = o > 0 ? o : o + e.maxHealth), this.#s(t)?.harmed?.(this, t, n), n)
  }
  /** @param {string} t */
  reserves(t) {
    let set3 = new Set(),
      health = 0,
      capacity = 0
    for (let unit2 of this.state.units) {
      if (unit2.team !== t || set3.has(unit2.pool)) continue
      unit2.pool && set3.add(unit2.pool)
      let i = this.#n(unit2)
      ;((health += i.health), (capacity += i.maxHealth))
    }
    return {
      health,
      capacity,
    }
  }
  /** @param {LiveUnit} t @param {number} e */
  heal(t, e) {
    let n = this.#n(t)
    n.health = Math.min(n.maxHealth, n.health + e)
  }
  /** @param {LiveUnit} t @param {number} e */
  revive(t, e) {
    ;((t.alive = !0), (t.health = Math.min(t.maxHealth, e)))
  }
  /** @param {LiveUnit} t */
  #c(t) {
    let e = (t.pool ? this.state.units.filter((unit2) => unit2.pool === t.pool) : [t]).filter((n) => n.alive)
    for (let n of e) ((n.alive = !1), this.#s(n)?.fall?.(this, n))
    this.#r()
    for (let position of e) this.emit('death', position, position.x, 0, position.z)
  }
  #r() {
    let state = this.state
    if (!state.result && ((state.result = this.judge(this)), !!state.result))
      for (let unit2 of state.units) this.#s(unit2)?.finish?.(this, unit2)
  }
  /** @param {LiveUnit} t */
  slay(t) {
    t.alive && ((this.#n(t).health = 0), this.#c(t))
  }
  /** @param {LiveUnit} t @param {StrikeSource} e @param {number} n */
  absorb(t, e, n) {
    let absorb = this.#s(t)?.absorb
    return absorb ? absorb(this, t, e, n) : n
  }
  /** @param {LiveUnit} t @param {StrikeSource} e @param {number} n */
  reach(t, e, n) {
    let reach = this.#s(t)?.reach
    return reach ? reach(this, t, e, n) : n + t.reach
  }
  /** @param {LiveUnit} t @param {string} e */
  skill(t, e) {
    return this.#s(t)?.skill?.(this, t, e) ?? null
  }
  /** @param {LiveUnit} t @param {string} e */
  permits(t, e) {
    return this.#s(t)?.permits?.(this, t, e) ?? !0
  }
  /** @param {LiveUnit} t @param {string} e */
  began(t, e) {
    this.#s(t)?.began?.(this, t, e)
  }
  /** @param {LiveUnit} t @param {number|null} e @param {string} n @param {StrikeSource} [o] */
  attackMarker(t, e, n, o = t) {
    this.#s(t)?.attackMarker?.(this, t, e, n, o)
  }
  /** @param {LiveUnit} t @param {number} e */
  interrupt(t, e) {
    this.#s(t)?.interrupt?.(this, t, e)
  }
  /** @param {LiveUnit} t */
  stagger(t) {
    let battle = this.#s(t)
    battle?.staggered ? battle.staggered(this, t) : battle?.interrupt?.(this, t, this.rules.breakStun)
  }
  /** @param {LiveUnit} t @param {Restraint} e */
  restrain(t, e) {
    this.#s(t)?.restrain?.(this, t, e)
  }
  /** @param {string} kind
   * @param {LiveUnit|null} e
   * @param {number} n
   * @param {number} o
   * @param {number} r
   * @param {object} [i] */
  emit(kind, e, n, o, r, i) {
    this.state.events.push({
      kind,
      unit: e?.id ?? null,
      x: n,
      y: o + (e?.ground ?? 0),
      z: r,
      ...i,
    })
  }
  /** @param {readonly (FrameInput|null|undefined)[]} [t] */
  step(t = []) {
    let { state, tick } = this
    ;((state.events.length = 0), state.frame++, (state.clock = state.frame * tick))
    let o = state.units.slice(),
      r = o.map((i) => i.hitstop > 0)
    for (let [i, a] of o.entries()) {
      let l = this.#s(a),
        u = a.seat === null ? null : (t[a.seat] ?? null)
      if (
        (l?.command?.(this, a, u),
        a.recoil && ((a.recoil.age += tick), a.recoil.age >= a.recoil.duration && (a.recoil = null)),
        r[i])
      ) {
        a.hitstop = Math.max(0, a.hitstop - tick)
        continue
      }
      ;(a.ticks++, (a.clock += tick), l && l.step(this, a, u))
    }
    for (let i of this.#t) i(this)
    ;(resolveSolidContacts(this), this.#r())
  }
  snapshot() {
    return structuredClone(this.state)
  }
  /** @param {State} t */
  restore(t) {
    this.state = structuredClone(t)
  }
  digest() {
    return Rt(this.state)
  }
}
export {
  tagTrinityEvents,
  createTrinityEffects,
  readBossStatus,
  CombatSimulation,
  startSkillCooldown,
  findWeaponSkill,
  tryStartSkill,
  fighterDriver,
  copyActorPose,
  FighterPresentation,
}
