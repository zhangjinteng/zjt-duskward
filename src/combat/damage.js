import { a as wt, b as xt } from '../skills/target.js'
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
import { b as ft } from '../config/clip-names.js'
import { isHero, isPrimaryEcho, createActor } from '../animation/idle.js'
import {
  cooldownReady,
  isMobilityAction,
  resetMobility,
  spendMobility,
} from './mobility.ts'
var Pt = new Set(['charge', 'split', 'cut', 'dive', 'finish']),
  Gt = N.hits.at(-1) + 1.32
function tagTrinityEvents(s) {
  let { trinity: t } = s
  if (!(!t || t.paired || s.weapon !== 'nodachi')) {
    for (let e of s.events)
      e.technique ||
        e.fusion ||
        !e.actor ||
        (!(e.kind === 'link' && e.skill === 'ult' && !e.cross) && !Pt.has(e.kind)) ||
        ((isHero(e.actor) || isPrimaryEcho(e.actor)) && (e.technique = t.technique ?? ft.nodachi.ult))
    return t
  }
}
function createTrinityEffects(s, t) {
  if (s !== 'nodachi' || t) return
  let e = {
      skill: null,
      time: 0,
      center: null,
      yaw: 0,
      active: !1,
    },
    n,
    o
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
    weaponFX: (i) => mt(i, !1, e),
  }
}
var Vt = Object.freeze([]),
  U = class {
    #e = new Map()
    set(t, e) {
      this.#e.set(t.id, e)
    }
    fade(t, e) {
      let n = this.#e.get(t.id)
      n !== void 0 && (n > e ? this.#e.set(t.id, n - e) : this.#e.delete(t.id))
    }
    of(t) {
      return this.#e.get(t.id) ?? 0
    }
  }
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
function readBossStatus(s, t, e = t.clock, n) {
  let o = s.content.bosses.get(t.boss),
    r = o.brains[s.rules.tier] ?? o.brains.default
  return {
    name: o.name,
    health: s.vitality(t),
    stagger: t.poise,
    marks: t.mind?.healthMarks ?? r.healthMarks ?? Vt,
    staggered: t.stun > 0,
    threat: Bt(s.state.hazards, o.hazards, e, n),
  }
}
var Nt = ['attack', 'arc', 'sky']
function E(s, t) {
  let e = t.action
  return t.airSpent || t.ultimate || s.result || t.y < 0.08 || (e && !Nt.includes(e.id))
    ? !1
    : t.air > t.clock
      ? !0
      : !!e && e.next > 0 && (e.id === 'sky' || !!e.airborne || !!e.aerial)
}
function vt(s, t, e) {
  let n = aimPoint(s, t),
    o = !!t.secondary,
    r = o ? s.content.pairing.flight : equippedWeapon(s, t).flight,
    { boost: i, ceiling: a, duration: l, burst: u, bend: c = 0 } = r,
    p = !o && !!r.lateral,
    m = hasMovement(e),
    w = yawTo(t, n),
    y = t.x * cosAngle(w) - t.z * sinAngle(w) > 0 ? -1 : 1,
    h = m ? directionYaw(e) : w + (p ? (y * PI) / 2 : 0),
    z = shortestAngleDelta(w, h) > 0,
    Ct = m || p ? r.travel : clamp(distanceXZ(t, n) - 1.7, 0, r.travel),
    I = Math.max(t.y + 0.65, Math.min(a, t.y + i)),
    Z = o ? 'paired' : t.weapon
  ;((t.airJump = {
    style: Z,
    paired: o,
    yaw: h,
    duration: l,
    burst: u,
    reach: Ct,
    peak: I,
    start: t.clock,
    rise: Math.sqrt(I - t.y),
    fall: Math.sqrt(I),
    bend: y * c,
    left: z,
    facing: p ? h + ((z ? -1 : 1) * PI) / 2 : h,
    last: 0,
    echo: 0,
    interrupted: !1,
  }),
    (t.air = t.clock + l),
    (t.airSpent = !0),
    t.action?.id === 'sky' && (t.immune = t.clock),
    (t.action = null),
    (t.stride = null),
    s.emit('airjump', t, t.x, t.y, t.z, {
      style: Z,
      weapon: t.weapon,
      yaw: h,
      duration: l,
    }))
}
function jt(s, t, e, n, o) {
  let r = t.airJump,
    i = t.clock - r.start,
    a = lerp(-r.rise, r.fall, 1 - o)
  if (((t.y = Math.max(0, r.peak - a * a)), t.action && (r.interrupted = !0), r.interrupted)) return !1
  let l = r.paired ? smoothStep01(i / r.burst) : easeOutCubic(i / r.burst)
  if ((moveWithinArena(s, t, r.yaw, (l - r.last) * r.reach), r.bend)) {
    let c = sinAngle(l * PI) - sinAngle(r.last * PI)
    moveWithinArena(s, t, r.yaw + PI / 2, r.bend * c)
  }
  if (((r.last = l), (t.dashing = i < r.burst), !t.dashing)) {
    let c = Math.min(1, lengthXZ(n.x, n.z))
    c > 0.03 && moveWithinArena(s, t, directionYaw(n), e * c * 4)
  }
  let u = i < r.burst * 0.54 ? r.facing : yawTo(t, aimPoint(s, t))
  return (
    (t.yaw += shortestAngleDelta(t.yaw, u) * clamp(e * 32)),
    equippedWeapon(s, t).airPose(t, r, i),
    t.dashing && i >= r.echo && (emitAfterimage(s, t), (r.echo += 0.052)),
    !0
  )
}
var Xt = 0.24,
  qt = 0.86,
  Yt = new Set(['roll', 'dash', 'guard', 'ult']),
  _t = [
    ['jump', 'jump'],
    ['guard', 'guard'],
    ['dodge', 'roll'],
  ]
function Kt(s, t) {
  ;((s.weapon = t),
    (s.secondary = t === s.primary ? s.alternate : s.primary),
    (s.stride = null),
    (s.combo = 0),
    (s.comboEnds = 0))
}
function bt(s, t, e) {
  ;(Kt(t, e), (t.ranged = equippedWeapon(s, t).ranged))
}
function St(s, t, e, n, o) {
  let r = t.weapon
  ;(bt(s, t, e),
    s.emit('swap', t, t.x, t.y + 1, t.z, {
      fromWeapon: r,
      weapon: e,
      skill: n,
      count: o,
      manual: n === 'swap',
      airborne: t.y > 0.45,
    }))
}
function Qt(s, t, { loadout: e }) {
  let [n, o = null] = e
  if (o === n) throw new RangeError('Weapons must be different')
  t.decks = {}
  for (let r of o === null ? [n] : [n, o]) {
    if (!s.content.weapons.has(r)) throw new RangeError('Unknown weapon: ' + r)
    t.decks[r] = {
      cooldown: {},
      lastUse: {},
    }
  }
  ;(Object.assign(t, {
    primary: n,
    alternate: o,
    queue: null,
    action: null,
    ultimate: null,
    energy: s.rules.startEnergy,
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
    resetMobility(t, s.rules),
    bt(s, t, n),
    setAnimationClip(t, equippedWeapon(s, t).idle, 0, !0))
}
var j = (s, t, e) => s.content.weapons.get(t).moves.get(e)
function Mt(s, t, e, n) {
  if (!t.decks[n]) return !1
  if (e === 'jump') return n === t.weapon
  let o = j(s, n, e)
  return !!o && !o.reaction && (n === t.weapon || !!o.reserve)
}
function startSkillCooldown(s, t, e, n) {
  let o = j(s, e, n)
  if (t.mobility && isMobilityAction(n)) return (spendMobility(t, n), o)
  let r = s.rules.cooldowns[n] ?? o.cooldown
  for (let [i, a] of Object.entries(t.decks))
    (i !== e && !o.shared) || ((a.cooldown[n] = t.clock + r), (a.lastUse[n] = t.clock))
  return o
}
function X(s, t) {
  return !t.secondary || s.result || t.ultimate || t.action ? !1 : t.clock >= t.nextSwap
}
function R(s, t, e, n = t.weapon) {
  if (t.held || !s.permits(t, e)) return 0
  if (e === 'swap') return X(s, t) ? 1 : 0
  if ((e === 'jump' && t.airSpent) || !Mt(s, t, e, n) || t.ultimate || s.result) return 0
  let o = t.decks[n].cooldown[e] ?? 0
  if (
    (t.mobility && isMobilityAction(e) ? !cooldownReady(o, t.clock) : o > t.clock) ||
    (e === 'ult' && (t.energy < 1 || !(currentTarget(s, t) ?? s.nearest(t))))
  )
    return 0
  let r = t.action
  if (!r) return 1
  let i = t.clock - r.start,
    { link: a } = equippedWeapon(s, t).moves.get(r.id)
  return a ? Math.min(6, a(s, t, r, e, n, i)) : 1
}
function T(s, t, e, n = t.weapon) {
  if (!(s.result || !t.alive || t.held || !s.permits(t, e))) {
    if (e === 'swap') {
      if (!t.secondary || t.ultimate || t.clock < t.nextSwap) return
    } else if (!Mt(s, t, e, n)) return
    ;(e === 'jump' && (t.airSpent || t.ultimate)) ||
      ((s.state.engaged = !0),
      !(e === 'attack' && t.queue && t.queue.id !== 'attack') &&
        (t.queue = {
          id: e,
          weapon: n,
          until: t.clock + Xt,
          hold: null,
        }))
  }
}
function Y(s) {
  s.queue = null
}
function J(s, t, e, n = t.weapon, o = zeroDirection, r = null) {
  if (
    (n === t.weapon && t.action?.id === e && j(s, n, e)?.again?.(s, t, o)) ||
    (t.queue?.id === e && t.queue.weapon === n)
  )
    return
  let i = s.content.weapons.get(n),
    a = i?.moves.get(e)
  if (!!i && (!i.buffered || !!a?.unbuffered) && e !== 'swap' && !R(s, t, e, n)) return
  T(s, t, e, n)
  let u = t.queue
  a?.limit &&
    u?.id === e &&
    !u.hold &&
    (u.hold = {
      key: r,
      releasedAt: null,
    })
}
function _(s, t, e, n = !1) {
  let { queue: o, action: r } = t,
    i = o?.hold?.key === e,
    a = !i && r?.hold?.key === e
  ;(!i && !a) ||
    (n
      ? i
        ? (t.queue = null)
        : r.release == null && (t.action = null)
      : ((i ? o : r).hold.releasedAt = a ? t.clock - r.start : 0))
}
var findWeaponSkill = (s, t, e) =>
  s.content.weapons.get(t).skills.find((n) => (n.inputSlot ? n.inputSlot === e : n.id === e || n.slot === e))
function $t(s, t, e) {
  if (e === 'jump' || e === 'swap')
    return {
      id: e,
      weapon: t.weapon,
    }
  let n = e.startsWith('other_'),
    o = n ? t.secondary : t.weapon
  if (!o) return null
  let r = findWeaponSkill(s, o, n ? e.slice(6) : e)
  return !r || (n && !r.reserve)
    ? null
    : {
        id: r.id,
        weapon: o,
      }
}
function At(s) {
  let t = s?.x || 0,
    e = s?.z || 0,
    n = Math.max(1, lengthXZ(t, e))
  return {
    x: t / n,
    z: e / n,
  }
}
function gt(s, t, e) {
  if ((t.queue && !s.permits(t, t.queue.id) && Y(t), !e || !t.alive)) return
  e.target && !t.ultimate && applyTargetCommand(s, t, e.target)
  let n = At(e)
  if (e.skills)
    for (let r of e.skills) {
      if (r.up) {
        _(s, t, r.key, !!r.cancel)
        continue
      }
      let i = s.skill(t, r.action)
      i && J(s, t, i.id, i.weapon, n, r.key)
    }
  else for (let [r, i] of _t) (e[r] && !t.pressed[r] && J(s, t, i, t.weapon, n), (t.pressed[r] = !!e[r]))
  let o = !t.action || t.action.id === 'attack'
  e.attack && !t.queue && !t.ultimate && o && T(s, t, 'attack')
}
function tryStartSkill(s, t, e, n, o = t.weapon) {
  let r = ee(s, t, e, n, o)
  return (r && s.began(t, e), r)
}
function ee(s, t, e, n, o) {
  let r = t.clock,
    i = t.action,
    a = R(s, t, e, o)
  if (!a) return !1
  if (e === 'swap') return (St(s, t, t.secondary, e, a), (t.nextSwap = r + 0.25), !0)
  if (e === 'jump' && E(s, t)) return (vt(s, t, n), !0)
  if (t.airJump && r - t.airJump.start < 0.1) return !1
  let l = equippedWeapon(s, t).ranged
  if (i) {
    let h = r - i.start
    if (i.id === 'hurt' && h < 0.21) return !1
    let z = (s.rules.jumpCancel || l) && e === 'jump' && i.id === 'attack'
    if (
      (a === 1 && !z && !Yt.has(e) && h < i.length - 0.06) ||
      ((i.id === 'dash' || i.id === 'roll') && h < 0.15)
    )
      return !1
  }
  let u = t.weapon,
    c = o !== u,
    p = c && a > 1,
    m = t.y > 0.45
  if (e === 'jump' && (t.air > r || t.y > 0.06)) return !1
  p && m && (t.air = 0)
  let w = t.air > r
  if ((c && St(s, t, o, e, a), a > 1)) {
    let h = !p && j(s, o, e)?.technique
    s.emit('link', t, t.x, t.y + 1, t.z, {
      from: i.id,
      ...(h && {
        technique: h,
      }),
      skill: e,
      count: a,
      fromWeapon: u,
      weapon: o,
      cross: p,
      airborne: m,
    })
  }
  if (e === 'ult') return (se(s, t, o, a), !0)
  if (e === 'jump')
    return (
      ((l && i?.id !== 'attack') || (i?.cross && i.airborne)) && (t.action = null),
      (t.air = r + qt),
      s.emit('jump', t, t.x, 0, t.z),
      !0
    )
  let y = startSkillCooldown(s, t, o, e)
  return (
    y.protection && (t.immune = r + (y.protection[s.rules.tier] ?? y.protection.hard)),
    y.begin(s, t, {
      input: n,
      count: a,
      cross: p,
      air: w,
    }),
    (t.action.cross = p),
    (t.action.airborne = m),
    !0
  )
}
function Ft(s, t, e) {
  return e ? s.content.pairing.ultimate : equippedWeapon(s, t).ultimate
}
function se(s, t, e, n) {
  let o = currentTarget(s, t),
    r = !!t.secondary
  ;((t.energy = 0),
    s.interrupt(o, s.rules.ultimateStun),
    (t.ultimate = Ft(s, t, r).begin(s, t, o, n, t.marks)),
    (t.ultimate.paired = r),
    (t.staged = !0),
    (t.ultimate.target = o.id),
    (t.action = null),
    (t.air = 0),
    (t.airJump = null),
    (t.hitstop = o.hitstop = 0),
    startSkillCooldown(s, t, e, 'ult'),
    s.emit('charge', t, t.x, t.y + 1, t.z, {
      fusion: r,
      marks: t.marks,
      count: n,
      hybrid: !!t.ultimate.hybrid,
      ...(t.ultimate.technique && {
        technique: t.ultimate.technique,
      }),
    }),
    (t.marks = t.markUntil = 0))
}
function ne(s, t, e, n) {
  let o = t.clock
  ;((t.trail = 0), (t.dashing = !1))
  let r = t.queue
  r && (r.until < o || tryStartSkill(s, t, r.id, n, r.weapon)) && (t.queue = null)
  let i = t.ultimate
  if (i) {
    let l = s.unit(i.target)
    Ft(s, t, i.paired).advance(s, t, i, e, l) && ((t.ultimate = null), (t.staged = !1))
    return
  }
  t.air <= o && (t.airJump = null)
  let a = clamp((t.air - o) / (t.airJump?.duration ?? qt))
  ;((t.y = a * (1 - a) * 6.8), !(t.airJump && jt(s, t, e, n, a)) && oe(s, t, e, n, a))
}
function oe(s, t, e, n, o) {
  let r = equippedWeapon(s, t)
  t.action && t.clock - t.action.start >= t.action.length && (t.action = null)
  let { action: i } = t
  i ? r.moves.get(i.id).step(s, t, i, e, n, o) : r.roam(s, t, e, n, o)
}
function re(s, t) {
  let e = equippedWeapon(s, t),
    n = t.clock - t.finishedAt
  ;((t.y = t.finishHeight * (1 - smoothStep01(n / 0.25))),
    (t.trail = 0),
    (t.dashing = !1),
    t.alive && s.result === '胜利'
      ? e.victory(t, n)
      : t.alive && s.result === 'Timeout'
        ? advanceLoopingClip(t, e.idle, s.tick)
        : setAnimationClip(t, e.death, n))
}
function zt(s) {
  ;((s.finishedAt = s.clock),
    (s.finishHeight = s.y),
    (s.airJump = null),
    (s.stride = null),
    (s.action = null),
    s.projectile && (s.projectile = null),
    (s.queue = null))
}
function ie(s, t, e) {
  let { tick: n } = s
  if (
    (t.marks && t.clock >= t.markUntil && (t.marks = t.markUntil = 0),
    s.flashes.fade(t, n * 6.8),
    (s.result || !t.alive) && !t.ultimate)
  )
    return re(s, t)
  if (!t.held) {
    t.ultimate || acquireTarget(s, t)
    let r = At(e)
    if (!s.state.engaged && !hasMovement(r)) return advanceLoopingClip(t, equippedWeapon(s, t).idle, n)
    ;((s.state.engaged = !0), ne(s, t, n, r))
  }
  let o = t.projectile
  ;(o && j(s, o.weapon, o.id).projectile(s, t, o),
    !t.held && t.airSpent && !t.ultimate && t.air <= t.clock && t.y <= 1e-4 && ((t.airSpent = !1), (t.y = 0)))
}
var fighterDriver = Object.freeze({
  enter: Qt,
  step: ie,
  command: gt,
  skill: $t,
  fall: (s, t) => zt(t),
  finish: (s, t) => t.alive && zt(t),
})
var le = [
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
  W = Object.freeze([]),
  ce = 0.22
function copyActorPose(s, t) {
  for (let e of le) s[e] = t[e]
  return ((s.visualWeapon = t.shown ?? null), s)
}
var FighterPresentation = class {
  #e = null
  #t = null
  #s = [createActor(102, 'hero', 0, 0, 0), createActor(103, 'hero', 0, 0, 0)]
  #n = []
  #o = 104
  #c = 0
  #r = 0
  #a = 0
  #p = null
  #d = {}
  #l = !1
  #u = W
  #i = null
  constructor() {
    this.events = []
  }
  attach(t, e) {
    ;((this.#e = t), (this.#t = e), (this.#l = !1))
    let { weapons: n } = t.content,
      o = Object.keys(e.decks).map((r) => [
        r,
        {
          weapon: r,
          skills: n.get(r).moves,
        },
      ])
    ;((this.loadout = {
      slots: new Map(o),
    }),
      (this.hero = createActor(0, 'hero', 0, 0, 0)),
      (this.hero.motionState = {
        parryWindow: t.rules.parryWindow,
      }),
      (this.events.length = 0),
      (this.#u = W),
      (this.#i = null),
      (this.#n.length = 0),
      (this.#o = 104),
      (this.#r = t.state.frame),
      (this.#a = t.events.length))
  }
  get combat() {
    return this.#e
  }
  get unit() {
    return this.#t
  }
  get primary() {
    return this.#t?.primary
  }
  get alternate() {
    return this.#t?.alternate
  }
  get clock() {
    return this.#t.clock
  }
  get finishedAt() {
    return this.#t.finishedAt
  }
  get weapon() {
    return this.#t.weapon
  }
  get kit() {
    return equippedWeapon(this.#e, this.#t)
  }
  get secondary() {
    return this.#t.secondary
  }
  get reserve() {
    return this.#e.content.weapons.get(this.#t.secondary) ?? null
  }
  get attack() {
    return this.#t.action
  }
  get queue() {
    return this.#t.queue
  }
  get trinity() {
    return this.#t.ultimate
  }
  get lock() {
    let t = this.#t
    return t?.locked ? currentTarget(this.#e, t) : null
  }
  get charging() {
    return this.#t.ultimate !== null
  }
  get combo() {
    return this.#t.combo
  }
  get energy() {
    return this.#t.energy
  }
  get marks() {
    return this.#t.marks
  }
  get airJump() {
    return this.#t.airJump
  }
  get airSpent() {
    return this.#t.airSpent
  }
  get heroHealth() {
    return this.#t.maxHealth
  }
  get energyLimit() {
    return this.#e.rules.energyPerFill
  }
  get canSwap() {
    return X(this.#e, this.#t)
  }
  get canAirJump() {
    return E(this.#e, this.#t)
  }
  get cooldown() {
    return this.cooldownsFor()
  }
  get lastUse() {
    return this.lastUseFor()
  }
  cooldownsFor(t = this.weapon) {
    return this.#t.decks[t]?.cooldown
  }
  lastUseFor(t = this.weapon) {
    return this.#t.decks[t]?.lastUse
  }
  linkFor(t, e = this.weapon) {
    return R(this.#e, this.#t, t, e)
  }
  press(t, e = this.weapon, n = zeroDirection) {
    let o = ++this.#c
    if ((J(this.#e, this.#t, t, e, n, o), this.#t.queue?.hold?.key === o))
      return (r) => _(this.#e, this.#t, o, !!r)
  }
  command(t, e = this.weapon) {
    T(this.#e, this.#t, t, e)
  }
  owing(t) {
    let e = wt(t, this.#u)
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
  spent(t) {
    return ((this.#u = W), (this.#i = null), xt(t))
  }
  forget() {
    Y(this.#t)
  }
  parry(t = !1) {
    ;(executeParry(this.#e, this.#t, currentTarget(this.#e, this.#t), t), this.collect())
  }
  plant(t, e, { dt: n = this.#e.tick, aim: o, sprint: r } = {}) {
    let i = this.hero,
      a = this.#t,
      l = yt(i, this.#d, kt(a.weapon), t, n, {
        held: e,
        aim: o,
        sprint: r,
      }),
      u = !e && a.alive && !a.held && !this.#e.result,
      c = i.y <= 0.001,
      p = c && a.air <= a.clock,
      m = this.#l && p && !a.action
    return (
      (p || !u) && (this.#l = !1),
      u &&
        c &&
        !i.dashing &&
        !a.hitstop &&
        (m || this.#d.stepped) &&
        this.events.push({
          kind: 'footstep',
          actor: i,
          landing: m,
          x: i.x,
          y: i.y,
          z: i.z,
        }),
      l
    )
  }
  #h(t) {
    let e = createActor(this.#o++, 'hero', t.x, t.z, t.yaw)
    ;(this.#o > 111 && (this.#o = 104),
      Object.assign(e, {
        y: t.y,
        clip: t.clip,
        time: t.time,
        loop: !1,
        pitch: 0,
        weapon: t.weapon,
        secondary: t.secondary,
        born: this.clock,
        opacity: 0.49,
      }),
      this.#n.push(e))
  }
  collect() {
    let t = this.#t,
      e = this.#e,
      n = this.#p,
      { frame: o } = e.state
    ;(o !== this.#r && (this.#a = 0), (this.#r = o))
    let { events: r } = e
    for (; this.#a < r.length; this.#a++) {
      let i = r[this.#a],
        a = i.unit !== t.id
      if (a && i.unit !== n?.unit.id) continue
      let l = {
        ...i,
        y: i.y - t.ground,
      }
      if (i.kind === 'afterimage') this.#h(l)
      else {
        let u = i.decoy || i.echo > 0 ? this.#s[i.decoy ? 0 : i.echo - 1] : this.hero
        if (
          ((l.actor = a ? n.actor : u),
          l.actor === this.hero &&
            (i.kind === 'jump' || i.kind === 'airjump'
              ? (this.#l = !0)
              : i.kind === 'land' && (this.#l = !1)),
          !a && i.weapon && i.damage != null)
        ) {
          let c = e.content.weapons.get(i.weapon)?.impact
          c && (l.impact = c(l))
        }
        this.events.push(l)
      }
    }
  }
  reflect(t = null) {
    let e = this.#t
    copyActorPose(this.hero, e).hp = e.health / e.maxHealth
    let { motionState: n } = this.hero,
      { action: o } = e
    ;((n.action = e.ultimate ? 'ult' : o?.id),
      (n.start = o?.start),
      (n.firstHit = o?.hits?.[0]?.at),
      (n.elapsed = o ? e.clock - o.start : 0),
      (n.offset = o?.offset),
      (n.section = o?.section),
      (n.power = o?.power),
      (n.aerial = o?.aerial ?? o?.airborne),
      (n.frozen = e.hitstop > 0),
      (n.locked = !!this.#e.result || e.held || !e.alive),
      (this.hero.flash = this.#e.flashes.of(e)),
      (this.hero.stride = e.stride),
      (this.hero.strideOrigin = o?.strideOrigin))
    let r = e.projectile?.time != null ? e.projectile : null
    ;((this.hero.projectile = r ?? null),
      (this.hero.projectileTarget = r ? (r.impact ?? currentTarget(this.#e, r)) : null),
      (this.hero.aimPoint = e.ultimate?.aimAtTarget
        ? this.#e.unit(e.ultimate.target)
        : e.ranged || e.action?.aimAtTarget
          ? currentTarget(this.#e, e)
          : null),
      (this.#p = t),
      this.collect())
    let i = e.action?.decoy,
      l = (e.ultimate?.echoes ?? (i ? [i] : [])).map((c, p) => copyActorPose(this.#s[p], c))
    for (let c of this.#n) c.opacity = 0.49 * clamp(1 - (this.clock - c.born) / ce)
    for (; this.#n.length && !this.#n[0].opacity;) this.#n.shift()
    let u = []
    for (let c of l) (i || c.opacity > 0.001) && u.push(c)
    return (u.push(...this.#n), u)
  }
}
var Jt = new DataView(new ArrayBuffer(8)),
  Q = class {
    constructor() {
      ;((this.a = 2166136261), (this.b = 3335048903))
    }
    byte(t) {
      ;((this.a = Math.imul(this.a ^ t, 16777619) >>> 0), (this.b = Math.imul(this.b ^ t, 2246822519) >>> 0))
    }
    number(t) {
      Jt.setFloat64(0, typeof t == 'number' ? t : t ? 1 : 0)
      for (let e = 0; e < 8; e++) this.byte(Jt.getUint8(e))
    }
    text(t) {
      let e = t == null ? '\0' : String(t)
      this.number(e.length)
      for (let n = 0; n < e.length; n++) {
        let o = e.charCodeAt(n)
        ;(this.byte(o & 255), this.byte(o >>> 8))
      }
    }
    get value() {
      return this.a.toString(16).padStart(8, '0') + this.b.toString(16).padStart(8, '0')
    }
  }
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
function Wt(s = {}) {
  for (let e of Object.keys(s)) if (!Object.hasOwn(Tt, e)) throw new RangeError('Unknown combat rule: ' + e)
  let { evade: t = null } = s
  return Object.freeze({
    ...Tt,
    ...s,
    evade:
      t &&
      Object.freeze({
        ...t,
        moves: Object.freeze([...t.moves]),
      }),
    cooldowns: Object.freeze({
      ...s.cooldowns,
    }),
  })
}
var Dt = 60,
  Ze = 1 / Dt
function pe(s) {
  let t = new Map()
  for (let e of s.state.units) e.vital && t.set(e.team, (t.get(e.team) ?? !1) || e.alive)
  return t.get(PARTY_TEAM) === !1 ? '战败' : t.get('foe') === !1 ? '胜利' : null
}
var CombatSimulation = class {
  #e = new Map()
  #t = []
  constructor({
    seed: t = 1,
    rules: e = {},
    content: n = {},
    arena: o = null,
    encounter: r = null,
    judge: i = pe,
    engaged: a = !1,
    rate: l = Dt,
  } = {}) {
    if (!(Number.isInteger(l) && l > 0))
      throw new RangeError('A combat steps a whole number of times a second')
    ;((this.tick = 1 / l),
      (this.rules = Wt(e)),
      (this.content = n),
      (this.arena = o),
      (this.encounter = r),
      (this.judge = i),
      (this.flashes = new U()),
      (this.state = {
        frame: 0,
        clock: 0,
        seed: t >>> 0,
        round: 0,
        engaged: a,
        result: null,
        units: [],
        hazards: [],
        pools: {},
        events: [],
      }))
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
  drive(t, e) {
    return (this.#e.set(t, e), this)
  }
  use(t) {
    return (this.#t.push(t), this)
  }
  #s(t) {
    return this.#e.get(t.driver)
  }
  add(t, e = {}) {
    if (this.unit(t)) throw new RangeError('Unit already exists: ' + t)
    if (e.driver && !this.#e.has(e.driver)) throw new RangeError('Unknown driver: ' + e.driver)
    if (e.pool && !this.state.pools[e.pool]) throw new RangeError('Unknown pool: ' + e.pool)
    let n = createUnit(t, e)
    return (this.state.units.push(n), this.#s(n)?.enter?.(this, n, e), n)
  }
  remove(t) {
    let { units: e } = this.state,
      n = e.findIndex((o) => o.id === t)
    n >= 0 && e.splice(n, 1)
  }
  unit(t) {
    for (let e of this.state.units) if (e.id === t) return e
    return null
  }
  dismiss(t) {
    let { units: e, pools: n } = this.state
    for (let o of e.filter((r) => r.team === t)) (o.pool && delete n[o.pool], this.remove(o.id))
  }
  share(t, e, n = e) {
    if (e > n) throw new RangeError('Health above capacity: ' + t)
    this.state.pools[t] = {
      health: e,
      maxHealth: n,
    }
  }
  hostile(t, e) {
    return t.team !== e.team
  }
  sees(t, e) {
    return t.zone === null || e.zone === null || t.zone === e.zone
  }
  foes(t) {
    return this.state.units.filter((e) => e.alive && e.present && this.hostile(t, e) && this.sees(t, e))
  }
  nearest(t, e = this.foes(t)) {
    let n = null,
      o = 1 / 0
    for (let r of e) {
      let i = distanceXZ(t, r)
      i < o && ((n = r), (o = i))
    }
    return n
  }
  #n(t) {
    return t.pool ? this.state.pools[t.pool] : t
  }
  health(t) {
    return this.#n(t).health
  }
  capacity(t) {
    return this.#n(t).maxHealth
  }
  vitality(t) {
    let e = this.#n(t)
    return e.health / e.maxHealth
  }
  harm(t, e, n = 0) {
    let o = this.#n(t),
      r = o.health
    if (t.endless) return this.#o(t, o, e)
    let i = Math.max(n, t.floor)
    return !t.alive || r <= i
      ? 0
      : (this.#s(t)?.impact?.(this, t, e),
        (o.health = Math.max(i, r - e)),
        o.health <= 0 ? this.#c(t) : this.#s(t)?.harmed?.(this, t, e),
        r - o.health)
  }
  #o(t, e, n) {
    this.#s(t)?.impact?.(this, t, n)
    let o = (e.health - n) % e.maxHealth
    return ((e.health = o > 0 ? o : o + e.maxHealth), this.#s(t)?.harmed?.(this, t, n), n)
  }
  reserves(t) {
    let e = new Set(),
      n = 0,
      o = 0
    for (let r of this.state.units) {
      if (r.team !== t || e.has(r.pool)) continue
      r.pool && e.add(r.pool)
      let i = this.#n(r)
      ;((n += i.health), (o += i.maxHealth))
    }
    return {
      health: n,
      capacity: o,
    }
  }
  heal(t, e) {
    let n = this.#n(t)
    n.health = Math.min(n.maxHealth, n.health + e)
  }
  revive(t, e) {
    ;((t.alive = !0), (t.health = Math.min(t.maxHealth, e)))
  }
  #c(t) {
    let e = (t.pool ? this.state.units.filter((n) => n.pool === t.pool) : [t]).filter((n) => n.alive)
    for (let n of e) ((n.alive = !1), this.#s(n)?.fall?.(this, n))
    this.#r()
    for (let n of e) this.emit('death', n, n.x, 0, n.z)
  }
  #r() {
    let t = this.state
    if (!t.result && ((t.result = this.judge(this)), !!t.result))
      for (let e of t.units) this.#s(e)?.finish?.(this, e)
  }
  slay(t) {
    t.alive && ((this.#n(t).health = 0), this.#c(t))
  }
  absorb(t, e, n) {
    let o = this.#s(t)?.absorb
    return o ? o(this, t, e, n) : n
  }
  reach(t, e, n) {
    let o = this.#s(t)?.reach
    return o ? o(this, t, e, n) : n + t.reach
  }
  skill(t, e) {
    return this.#s(t)?.skill?.(this, t, e) ?? null
  }
  permits(t, e) {
    return this.#s(t)?.permits?.(this, t, e) ?? !0
  }
  began(t, e) {
    this.#s(t)?.began?.(this, t, e)
  }
  attackMarker(t, e, n, o = t) {
    this.#s(t)?.attackMarker?.(this, t, e, n, o)
  }
  interrupt(t, e) {
    this.#s(t)?.interrupt?.(this, t, e)
  }
  stagger(t) {
    let e = this.#s(t)
    e?.staggered ? e.staggered(this, t) : e?.interrupt?.(this, t, this.rules.breakStun)
  }
  restrain(t, e) {
    this.#s(t)?.restrain?.(this, t, e)
  }
  emit(t, e, n, o, r, i) {
    this.state.events.push({
      kind: t,
      unit: e?.id ?? null,
      x: n,
      y: o + (e?.ground ?? 0),
      z: r,
      ...i,
    })
  }
  step(t = []) {
    let { state: e, tick: n } = this
    ;((e.events.length = 0), e.frame++, (e.clock = e.frame * n))
    let o = e.units.slice(),
      r = o.map((i) => i.hitstop > 0)
    for (let [i, a] of o.entries()) {
      let l = this.#s(a),
        u = a.seat === null ? null : (t[a.seat] ?? null)
      if (
        (l?.command?.(this, a, u),
        a.recoil && ((a.recoil.age += n), a.recoil.age >= a.recoil.duration && (a.recoil = null)),
        r[i])
      ) {
        a.hitstop = Math.max(0, a.hitstop - n)
        continue
      }
      ;(a.ticks++, (a.clock += n), l && l.step(this, a, u))
    }
    for (let i of this.#t) i(this)
    ;(resolveSolidContacts(this), this.#r())
  }
  snapshot() {
    return structuredClone(this.state)
  }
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
