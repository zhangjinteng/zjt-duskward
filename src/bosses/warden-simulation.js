// 按难度组合闪避、跳跃取消和场地规则，再由模拟推进首领与玩家状态。远程普攻的韧性倍率在此单独覆盖。
import {
  createWardenAttack,
  travelFitsArena,
  sampleWardenTravel,
  hammerTravel,
  wardenPatterns,
  wardenPatternsWithoutSpin,
  wardenAttacks,
} from './warden-patterns.js'
import {
  threatInfo,
  createHazard,
  updateHazards,
  removeHazards,
  whirlwindMotion,
  hammerMotion,
} from '../combat/hazards.js'
import {
  readBossStatus,
  CombatSimulation,
  fighterDriver,
  copyActorPose,
  FighterPresentation,
} from '../combat/damage.js'
import { d as X } from '../animation/locomotion.js'
import { P as jr } from '../skills/techniques.js'
import {
  a as Pr,
  b as Dr,
  c as L,
  d as Or,
  g as Rr,
  h as er,
  i as Ar,
  j as D,
  k as qr,
  l as Fr,
  m as Tr,
  n as z,
  o as Er,
  p as Cr,
} from '../combat/moves.js'
import { b as Gr } from '../config/evasion.ts'
import {
  moveWithinArena,
  turnTowards,
  clampToRing,
  createRingConstraint,
  acquireTarget,
  setAnimationClip,
  advanceLoopingClip,
  a as PI,
  sinAngle,
  cosAngle,
  acosAngle,
  square,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  zeroDirection,
  distanceXZ,
  yawTo,
  translateAlongYaw,
} from '../combat/unit.js'
import { createActor } from '../animation/idle.ts'
import { isMobilityAction } from '../combat/mobility.ts'
import { difficultyRules, defaultWeapon } from '../config/rules.js'
function Kr({ tier = 'easy', loadout = ['nodachi', null], seed = 1 } = {}) {
  let setup = Cr[tier]
  return nr({
    setup,
    seed,
    loadout,
  })
}
function nr({ setup, seed, loadout, library = X }) {
  if (!setup) throw new RangeError('Unknown difficulty')
  let combatSimulation = new CombatSimulation({
    seed,
    rules: setup.rules,
    content: library,
    arena: createRingConstraint(z),
    engaged: setup.engaged,
  })
  return (
    combatSimulation.drive('fighter', fighterDriver).drive('boss', Rr),
    combatSimulation.add('p1', {
      driver: 'fighter',
      seat: 0,
      x: 0,
      z: 5.4,
      yaw: PI,
      health: 246,
      loadout,
    }),
    combatSimulation.add('warden', {
      driver: 'boss',
      boss: 'warden',
      team: 'foe',
      kind: 'enemy',
      solid: !0,
      x: 0,
      z: -4.2,
      health: setup.health,
      poiseLimit: setup.poise,
    }),
    combatSimulation
  )
}
function Nr({ pursuit, landing }) {
  let t = jr(pursuit),
    a = 0
  return (n, i, o) => {
    let c = n.y
    if ((copyActorPose(n, i), landing))
      if (o == null) a = 0
      else if (!i.cast && !i.y && c > 0) {
        let l = Math.min(landing.maxSpeed, a + landing.gravity * o)
        ;((n.y = Math.max(0, c - (a + l) * 0.5 * o)), (a = l))
      } else o > 0 && (a = Math.min(landing.maxSpeed, Math.max(0, (c - i.y) / o)))
    t?.(n, o, i)
  }
}
var Mt = 1e-9,
  WardenBattle = class extends FighterPresentation {
    #r
    #n
    #a
    #t = 0
    constructor(r = 'easy', t = defaultWeapon, a = null, n = Kr) {
      ;(super(), (this.#a = n), this.reset(r, t, a))
    }
    reset(difficulty = this.difficulty, primary = this.primary, a = arguments.length > 1 ? null : this.alternate) {
      let battle = this.#a({
        tier: difficulty,
        loadout: [primary, a],
      })
      ;(this.attach(battle, battle.unit('p1')),
        (this.#r = battle.foes(this.unit)[0]),
        (this.#n = Nr(battle.content.bosses.get(this.#r.boss))),
        (this.difficulty = difficulty),
        (this.boss = createActor(1, 'boss', 0, 0, 0)),
        (this.visualTime = 0),
        (this.#t = 0),
        (this.actors = []),
        this.#e())
    }
    get foe() {
      return this.#r
    }
    get active() {
      return this.combat.state.engaged
    }
    set active(r) {
      this.combat.state.engaged = !!r
    }
    get result() {
      return this.combat.result
    }
    get stagger() {
      return this.#r.poise
    }
    get stun() {
      return this.#r.stun
    }
    get dangers() {
      return this.combat.state.hazards
    }
    get hazards() {
      return this.combat.content.bosses.get(this.#r.boss).hazards
    }
    get hard() {
      if (this.difficulty === 'easy') return null
      let enemy = this.#r
      return {
        phase: enemy.mind.phase,
        armored: enemy.armor < 1,
        current: enemy.cast,
        fields: this.dangers,
      }
    }
    get readout() {
      let enemy = this.#r,
        bossStatus = readBossStatus(this.combat, enemy, enemy.clock, this.unit)
      return ((bossStatus.staggered &&= !this.charging), (bossStatus.phase = enemy.mind.phase ?? null), bossStatus)
    }
    get nextBoss() {
      return this.#r.wake
    }
    set nextBoss(wake) {
      this.#r.wake = wake
    }
    stand(r, t) {
      ;((this.unit.z = r), (this.#r.z = t), this.#e())
    }
    step(tick = this.combat.tick, t = zeroDirection) {
      let { tick: tick2 } = this.combat
      ;((this.visualTime += tick), (this.#t += tick))
      let n = this.owing(t)
      for (; this.#t + Mt >= tick2;) {
        this.#t = Math.max(0, this.#t - tick2)
        let { x: i, z: o, yaw } = this.hero,
          unit = this.unit,
          u = unit.hitstop > 0,
          p = this.#r.hitstop > 0 ? 0 : tick2
        ;(this.combat.step([n]),
          (n = this.spent(n)),
          this.#e(p),
          u ||
            this.plant(
              {
                x: i,
                z: o,
                yaw,
              },
              !!this.result || this.charging || unit.action?.id === 'hurt',
            ))
      }
    }
    #e(r) {
      let unit = this.#r,
        a = this.reflect({
          unit,
          actor: this.boss,
        })
      ;(this.#n(this.boss, unit, r),
        (this.boss.hp = this.combat.vitality(unit)),
        (this.boss.phase = unit.mind.phase ?? 1),
        (this.boss.flash = this.combat.flashes.of(unit)),
        (this.boss.recoil = unit.recoil),
        (this.actors.length = 0),
        this.actors.push(this.hero, this.boss, ...a))
    }
  }
function G(e, position, t) {
  let orbit = e.orbit
  if (!orbit || orbit.id !== position.id) {
    e.orbit = {
      id: position.id,
      x: position.x,
      z: position.z,
      speed: 0,
      duration: 0,
    }
    return
  }
  let n = position.x - orbit.x,
    i = position.z - orbit.z
  ;((orbit.x = position.x), (orbit.z = position.z))
  let distance = lengthXZ(position.x, position.z),
    c = distance && t ? (position.z * n - position.x * i) / (distance * t) : 0,
    l = distance && t ? (position.x * n + position.z * i) / (distance * t) : 0
  if (distance < 4 || Math.abs(c) < 2 || Math.abs(c) > 8 || Math.abs(l) > 1.6) {
    orbit.duration = orbit.speed = 0
    return
  }
  ;(orbit.speed * c <= 0 && (orbit.duration = 0),
    (orbit.speed = orbit.duration ? orbit.speed + (c - orbit.speed) * clamp(7 * t) : c),
    (orbit.duration = Math.min(1, orbit.duration + t)))
}
function ar(e, r) {
  let orbit = e.orbit
  return orbit?.id === r.id && orbit?.duration >= 0.65
}
function K(e, position, t) {
  if (!ar(e, position)) return position
  let orbit = e.orbit,
    n = e.nightmare ? 0.94 : 0.68,
    fraction = clamp((orbit.speed * t * n) / lengthXZ(position.x, position.z), -1.1, 1.1),
    o = cosAngle(fraction),
    c = sinAngle(fraction)
  return {
    x: position.x * o + position.z * c,
    z: position.z * o - position.x * c,
  }
}
function Yr({ unit, foe: foe2 }, t) {
  let a = unit.x - foe2.x,
    n = unit.z - foe2.z,
    magnitude = Math.hypot(a, n)
  switch (t) {
    case 'plunge':
      return magnitude >= 8.6
        ? 'charge'
        : Math.abs(a * Math.cos(foe2.yaw) - n * Math.sin(foe2.yaw)) > 2.5
          ? 'spin'
          : magnitude < 3.6
            ? 'sweep'
            : 'sweep-advance'
    case 'sweep':
    case 'sweep-advance':
      return magnitude > 4 ? 'rising' : 'kick'
    case 'spin':
      return magnitude < 4.5 ? 'kick' : 'rush'
    case 'charge':
      return 'wave'
  }
}
var ir = qr([
    ['plunge', 'eruption', 'sweep', 'crossing', 'counter', 'plunge', 'wave', 'eruption'],
    ['caldera', 'wave', 'counter', 'eruption', 'plunge', 'crossing', 'sweep'],
    ['caldera', 'crossing', 'plunge', 'wave', 'sweep', 'eruption', 'counter', 'plunge'],
  ]),
  St = [
    ...wardenPatternsWithoutSpin,
    {
      id: 'sweep',
      max: 4.3,
    },
    {
      id: 'counter',
      max: 4.3,
    },
    {
      id: 'eruption',
    },
    {
      id: 'plunge',
    },
    {
      id: 'crossing',
    },
    {
      id: 'wave',
    },
  ],
  $r = (e) => e === 'wave' || e === 'crossing',
  vr = (e) => e === 'breaker' || e === 'charge' || e === 'pursuit'
function br(e, r) {
  let [t, a] = e.recent
  return r !== t && r !== a && !($r(r) && $r(t)) && !(vr(r) && vr(t))
}
var rt = Tr(({ id: e, travel }, { mind, orbit }) => {
  if (!br(mind, e)) return 0
  let n = mind.recent.indexOf(e),
    i = n < 0 ? 1 : (n - 1) * 0.16,
    o = travel || e === 'plunge' ? (mind.nightmare ? 2.5 : 1.6) : 1,
    c = e === 'plunge' || e === 'crossing' || e === 'eruption' || e === 'wave'
  return i * o * (orbit && c ? 2.5 : 1)
})
function Wt(mind, origin, target, a, n, i) {
  if (mind.pattern === 0 && mind.phase > 1) return mind.phase === 2 ? 'refuge' : 'caldera'
  if ((mind.untilSpin === void 0 && (mind.untilSpin = 1 + er(n, 0, 'ors-spin', 3)), mind.untilSpin <= 0 && a <= 12.5))
    return ((mind.untilSpin = (mind.nightmare ? 4 : 5) + er(n, mind.draws, 'ors-spin', 3)), 'whirlwind')
  let yaw = yawTo(origin, target),
    c = St.filter(
      (l) =>
        (!l.nightmare || mind.nightmare) &&
        a >= (l.min ?? 0) &&
        a <= (l.max ?? 1 / 0) &&
        (!l.travel || travelFitsArena(l.travel, origin, yaw, z.solid)),
    )
  if (mind.pattern > 0 && i) {
    for (let l of ['counter', 'wave']) if (br(mind, l) && c.some((u) => u.id === l)) return l
  }
  return rt.next(mind, c, Fr(n, 'ors'), {
    mind,
    orbit: ar(mind, target),
  }).id
}
var S = {
  enter: ir.enter,
  create: () => ({
    ...ir.create(),
    ...rt.create(),
    recent: [],
  }),
  next(e, origin, target, a, n = !1) {
    let distance = distanceXZ(origin, target)
    if (!e.hard) {
      let c = ir.next(e)
      return (c === 'sweep' || c === 'counter') && distance > 4.3 ? 'plunge' : c
    }
    let o = Wt(e, origin, target, distance, a, n)
    return S.record(e, o)
  },
  record(e, r) {
    return (
      r !== 'whirlwind' && e.untilSpin > 0 && e.untilSpin--,
      e.pattern++,
      e.recent.unshift(r),
      e.recent.length > 5 && e.recent.pop(),
      r
    )
  },
}
function or(e) {
  return e.map(([r, t, a, n]) => [r, t * 1.25, a * 1.25, n * 1.25])
}
var cr = {
    clip: 'hammer_skill_a_longrange',
    contact: 1.106,
    takeoff: 1.813 * 1.25,
    landing: 5.922 * 1.25,
    path: or([
      [0, 0, 0, 0],
      [0.1, -0.13, 0, 0.492],
      [0.167, -0.136, 0, 0.606],
      [0.2, -0.12, 0, 0.742],
      [0.233, -0.083, 0, 1.049],
      [0.3, 0, 0, 1.813],
      [0.333, 0.009, 0.234, 2.11],
      [0.367, 0.004, 0.681, 2.372],
      [0.4, 0, 0.932, 2.577],
      [0.467, 0, 1.303, 2.878],
      [0.533, 0, 1.482, 3.122],
      [0.6, 0, 1.574, 3.35],
      [0.767, 0, 1.663, 3.863],
      [0.833, 0.01, 1.972, 4.174],
      [0.867, 0, 2.064, 4.36],
      [0.9, -0.043, 2.02, 4.545],
      [0.933, -0.101, 1.884, 4.749],
      [0.967, -0.138, 1.649, 5.015],
      [1, -0.11, 0.915, 5.46],
      [1.033, -0.074, 0, 5.922],
      [1.067, -0.105, 0, 6.199],
      [1.106, -0.118, 0, 6.403],
    ]),
  },
  tt = {
    clip: 'hammer_skill_a_shortrange',
    contact: 0.968,
    takeoff: 0.349 * 1.25,
    landing: 3.974 * 1.25,
    path: or([
      [0, 0, 0, 0],
      [0.1, 0.107, 0, -0.117],
      [0.167, 0.163, 0, -0.105],
      [0.233, 0.217, 0, -0.038],
      [0.3, 0.218, 0, 0.143],
      [0.333, 0.157, 0, 0.349],
      [0.4, -0.044, 0.073, 0.939],
      [0.467, -0.044, 0.464, 1.481],
      [0.5, -0.041, 0.765, 1.736],
      [0.533, -0.041, 1.106, 1.823],
      [0.567, -0.042, 1.285, 1.898],
      [0.667, -0.04, 1.333, 2.167],
      [0.8, -0.018, 1.317, 2.618],
      [0.867, 0.062, 1.22, 2.658],
      [0.9, 0.102, 1.121, 2.83],
      [0.933, 0.096, 0.979, 3.864],
      [0.967, 0.067, 0.448, 3.974],
      [1, 0.066, 0, 4.027],
    ]),
  },
  _ = {
    clip: 'hammer_attack_2combo_all',
    contact: 0.583,
    follow: 1.111,
    path: or([
      [0, 0, 0, 0],
      [0.133, 0.072, 0, 0.652],
      [0.3, -0.178, 0, 1.73],
      [0.333, -0.218, 0, 1.919],
      [0.367, -0.209, 0, 2.028],
      [0.533, -0.096, 0, 1.973],
      [0.567, -0.069, 0, 2.095],
      [0.633, -0.113, 0, 2.175],
      [0.8, -0.148, 0, 1.994],
      [0.9, -0.105, 0, 1.995],
      [0.967, -0.055, 0, 2.064],
      [1.033, -0.063, 0, 2.311],
      [1.133, -0.111, 0, 2.387],
      [1.167, -0.14, 0, 2.366],
      [1.2, -0.238, 0, 2.129],
      [1.233, -0.228, 0, 2.063],
      [1.367, -0.154, 0, 1.949],
      [1.6, -0.155, 0, 2.026],
    ]),
  },
  et = Math.max(..._.path.map((e) => e[3]))
function Bt(e, r, t) {
  let { takeoff, landing, path } = e,
    o = path.at(-1)[3],
    c = Math.min(1, r / (o - landing + takeoff)),
    l = (t - takeoff) / (landing - takeoff)
  return t * c + (r - o * c) * clamp(l)
}
function N(e, position, t, a, n) {
  let { path } = a,
    o = 1
  for (; o < path.length - 1 && path[o][0] < n;) o++
  let c = path[o - 1],
    l = path[o],
    fraction = clamp((n - c[0]) / (l[0] - c[0])),
    p = lerp(c[1], l[1], fraction),
    M = lerp(c[3], l[3], fraction),
    T = a === _ ? M * t.scale : Bt(a, t.reach, M),
    fr = cosAngle(t.yaw),
    dr = sinAngle(t.yaw)
  ;((position.x = t.from.x + fr * p + dr * T),
    (position.z = t.from.z + fr * T - dr * p),
    (position.y = lerp(c[2], l[2], fraction)),
    e.arena?.(e, position))
}
function nt(battle, origin, t, a) {
  if (t.reach === void 0) {
    let target = battle.state.hazards.find((hazard) => hazard.owner === origin.id && hazard.id === t.mark)
    if (((origin.yaw = yawTo(origin, target)), origin.clock < t.lock))
      return setAnimationClip(origin, 'hammer_guard_all', origin.clock - t.start)
    let distance = distanceXZ(origin, target)
    ;((t.reach = Math.max(0, distance - (distance < target.radius ? 1.65 : 3.05 * 1.25))),
      (t.long = t.reach > tt.path.at(-1)[3]),
      (t.yaw = origin.yaw))
  }
  let n = t.long ? cr : tt,
    i = Math.max(t.lock, t.impact - n.contact)
  if (origin.clock < i) return setAnimationClip(origin, 'hammer_guard_all', origin.clock - t.start)
  let o = 1 + Math.min(0, a) / (t.impact - i)
  ;(setAnimationClip(origin, n.clip, n.contact * o + Math.max(0, a)),
    !t.landed && (N(battle, origin, t, n, o * n.path.at(-1)[0]), (t.landed = a >= 0)))
}
function lr(position, r, t, a) {
  let fraction = clamp((position.clock - r.start) / (t - r.start)),
    fraction2 = clamp((fraction - 0.08) / 0.92),
    fraction3 = smoothStep01(fraction2)
  ;((position.x = lerp(r.from.x, r.to.x, fraction3)), (position.z = lerp(r.from.z, r.to.z, fraction3)), (position.y = a * 4 * fraction2 * (1 - fraction2)))
}
var origin2 = {
  x: 0,
  z: 0,
}
function jt(target, r) {
  let t = 6.2 + D(r, 0, 'ors-radius') * 1.6,
    distance = distanceXZ(origin2, target),
    n = (l) => acosAngle(clamp((distance * distance + t * t - l * l) / (2 * Math.max(0.01, distance) * t), 0, 1)),
    i = D(r, 0, 'ors-side') < 0.5 ? -1 : 1,
    o = lerp(n(6), n(9), D(r, 0, 'ors-refuge')),
    angle = distance < 0.1 ? i * 2 * o : yawTo(origin2, target) + i * o
  return {
    x: sinAngle(angle) * t,
    z: cosAngle(angle) * t,
  }
}
function it(battle, enemy, t, origin) {
  let target = jt(origin, battle.state.seed),
    { nightmare } = enemy.mind,
    inner = nightmare ? 1.55 : 2.35,
    c = (distanceXZ(origin, target) - inner) / 4.1,
    action = origin.action,
    u = action?.length ? Math.max(0, action.length - (origin.clock - action.start)) : 0,
    p = c + (nightmare ? 0.74 : 1.18) + Math.max(0, u - 0.34)
  ;((t.impact = t.start + Math.max(nightmare ? 1.95 : 2.35, p)),
    (enemy.armor = 0.35),
    createHazard(battle, enemy, t, 'nova', target, battle.rules.ring, 96, t.impact, {
      inner,
      heroX: origin.x,
      heroZ: origin.z,
      ...(nightmare && {
        power: battle.capacity(origin),
      }),
    }))
}
var { clip, contact, seconds } = whirlwindMotion,
  Pt = 0.3,
  from = 1.9,
  sr = 2.33,
  Y = 0.83,
  lt = 1.63
function ot(position, r) {
  ;((position.x = lerp(r.from.x, position.x, r.entryScale)), (position.z = lerp(r.from.z, position.z, r.entryScale)))
}
function mt(e, r, t, a) {
  createHazard(e, r, t, 'strike', a, 3.25, 16, t.follow, {
    strike: t.index,
    swing: !0,
  })
}
function Dt(e, origin, t) {
  let target = e.unit(origin.target),
    n = shortestAngleDelta(origin.yaw, yawTo(origin, target)),
    i = Math.abs(n) > 1.82,
    o = origin.mind.nightmare ? 0.88 : 0.72
  ;((t.yaw = origin.yaw), (t.turn = i ? 0 : clamp(n, -o, o)))
  let angle = t.yaw + t.turn,
    l = i ? 3.8 : clamp(distanceXZ(origin, target) - 1.5, 1.6, whirlwindMotion.maxStride),
    u = Math.max(z.solid - 1.8, lengthXZ(origin.x, origin.z)),
    p = origin.x * sinAngle(angle) + origin.z * cosAngle(angle),
    M = origin.x * cosAngle(angle) - origin.z * sinAngle(angle),
    T = Math.sqrt(Math.max(0, u * u - M * M)) - p
  ;((t.stride = clamp(T, 0, l)),
    (t.from = {
      x: origin.x,
      z: origin.z,
    }),
    (t.to = {
      ...t.from,
    }),
    translateAlongYaw(t.to, angle, t.stride),
    (t.follow += seconds),
    mt(e, origin, t, t.to))
}
function Ot(battle, position, t) {
  let path = {
      from: {
        x: 0,
        z: 0,
      },
      yaw: position.yaw,
    },
    unit = {
      solid: !0,
    }
  ;(sampleWardenTravel(battle, unit, path, hammerTravel, from),
    (path.from.x = position.x - unit.x),
    (path.from.z = position.z - unit.z),
    (t.path = path),
    sampleWardenTravel(battle, unit, path, hammerTravel, sr))
  let i = cosAngle(position.yaw),
    o = sinAngle(position.yaw)
  ;((unit.x += i * 0.9 + o * 3.23),
    (unit.z += i * 3.23 - o * 0.9),
    clampToRing(unit, battle.rules.ring),
    (t.follow += Y),
    (t.end = t.follow + lt),
    createHazard(battle, position, t, 'strike', unit, 3.05, 38, t.follow, {
      strike: t.index,
    }))
}
function Rt(actor, r) {
  let fraction = clamp(1 - (r.follow - actor.clock) / seconds),
    fraction2 = smoothStep01(fraction)
  ;((actor.yaw = r.yaw + r.turn * fraction2),
    (actor.x = lerp(r.from.x, r.to.x, fraction2)),
    (actor.z = lerp(r.from.z, r.to.z, fraction2)),
    (actor.y = Math.min(0.28, r.stride * 0.12) * 4 * fraction * (1 - fraction)))
  let n = r.index === 1 ? 0 : 5 - r.sweeps,
    time = contact + (r.index - 1 + n + fraction) * Pt
  setAnimationClip(actor, clip, time)
}
function At(e, actor, t) {
  actor.clock >= t.follow && (t.landed ??= actor.clock)
  let a = actor.clock - (t.landed ?? t.follow),
    n = 0.16,
    time = a < -n ? lerp(from, sr - n, (a + Y) / (Y - n)) : sr + a
  ;(sampleWardenTravel(e, actor, t.path, hammerTravel, time),
    setAnimationClip(actor, clip, time),
    (actor.trail = clamp(1 - Math.abs(a) * 3.5)))
}
var wardenAttack = createWardenAttack({
  id: whirlwindMotion.move,
  clip,
  wind: 1.21,
  recovery: 4 * seconds + Y + lt,
  prepare(e, origin, t, target) {
    ;((t.sweeps = origin.mind.nightmare ? 5 : 3), (t.index = 0), (t.follow = t.impact))
    let target2 = {
      solid: !0,
    }
    ;(sampleWardenTravel(e, target2, t, hammerTravel, contact),
      (t.entryScale = clamp((distanceXZ(origin, target) - 1.35) / Math.max(0.01, distanceXZ(origin, target2)))),
      ot(target2, t),
      (t.to = target2),
      mt(e, origin, t, target2))
  },
  animate(e, actor, t, a, n) {
    if (t.index === t.sweeps) return At(e, actor, t)
    if (t.index) Rt(actor, t)
    else {
      let time = contact + Math.min(0, n)
      if (time < 0) return setAnimationClip(actor, 'hammer_guard_all', actor.clock - t.start)
      ;(sampleWardenTravel(e, actor, t, hammerTravel, time), ot(actor, t), setAnimationClip(actor, clip, time))
    }
    ;((actor.trail = clamp(1 + (n + 0.23) * 4)),
      !(actor.clock < t.follow) && (t.index++, t.index === t.sweeps ? Ot(e, actor, t) : Dt(e, actor, t)))
  },
})
var target3 = {
    x: 0,
    z: 0,
  },
  contact2 = 0.746,
  ut = 1.334,
  $ = 0.633,
  F = (position, angle, t) => ({
    x: position.x + sinAngle(angle) * t,
    z: position.z + cosAngle(angle) * t,
  })
function v(battle, r, t, position, yaw, i, silent = !1) {
  let l = position.x * sinAngle(yaw) + position.z * cosAngle(yaw),
    u = Math.max(0, Math.abs(position.x * cosAngle(yaw) - position.z * sinAngle(yaw)) - 1.17),
    root = Math.sqrt(Math.max(0, square(battle.rules.ring) - square(u))),
    M = F(position, yaw, -l - root)
  createHazard(battle, r, t, 'lane', M, 1.17, 35, i, {
    yaw,
    length: root * 2,
    silent,
    origin: {
      x: position.x,
      z: position.z,
    },
  })
}
function qt(e, r, t, a, n, i) {
  let o = Math.floor(n / 2)
  for (let index = 0; index < n; index++) {
    let l = t.yaw + PI / 4 + ((index - o) * PI) / n
    v(e, r, t, a, l, i, index !== o)
  }
}
var wardenAttack2 = createWardenAttack({
    id: 'plunge',
    clip: 'hammer_jump_attack',
    wind: 1.05,
    recovery: 0.49,
    sound: 'leap',
    prepare(battle, origin, t, a) {
      let n = 3.28 * 1.25,
        target = K(origin.mind, a, t.impact - t.start)
      t.yaw = origin.yaw = yawTo(origin, target)
      let o = Math.max(1.55 * 1.25, distanceXZ(origin, target) - 0.17),
        unit = F(origin, t.yaw, Math.max(0, o - n))
      ;(clampToRing(unit, battle.rules.ring - 0.75), (t.to = unit))
      let l = F(origin, t.yaw, o)
      createHazard(battle, origin, t, 'strike', l, 3.08, 37, t.impact)
    },
    animate(e, actor, t, a, n) {
      if (
        (t.landed || lr(actor, t, t.impact, 3.25),
        n < -0.32
          ? setAnimationClip(actor, 'hammer_jump_all', (0.42 * (actor.clock - t.start)) / (t.impact - 0.32 - t.start))
          : n < -0.18
            ? setAnimationClip(actor, 'hammer_jump_attack', 0.32 + n)
            : n < 0.72
              ? setAnimationClip(actor, 'hammer_attack_hammerdown_all', contact2 + n)
              : setAnimationClip(actor, 'hammer_idle', n - 0.72, !0),
        !(n < 0 || t.landed) && ((t.landed = !0), actor.mind.phase > 1 || actor.mind.nightmare))
      ) {
        let i = t.impact + 0.89
        ;(v(e, actor, t, t.to, t.yaw, i),
          actor.mind.nightmare && v(e, actor, t, t.to, t.yaw + PI / 2, i + 0.52),
          (t.end = i + (actor.mind.nightmare ? 0.62 : 0.1)))
      }
    },
  }),
  wardenAttack3 = createWardenAttack({
    id: 'eruption',
    clip: cr.clip,
    wind: 1.65,
    recovery: 0.59,
    prepare(e, enemy, t, a) {
      enemy.armor = 0.65
      let n = K(enemy.mind, a, t.impact - t.start)
      ;((t.lock = n === a ? t.start + 0.56 * enemy.mind.wind : t.start),
        (t.mark = createHazard(e, enemy, t, 'brand', n, 2.86, 41, t.impact, {
          lock: t.lock,
          baited: !1,
        }).id))
    },
    animate(e, r, t, a, n) {
      ;(nt(e, r, t, n), n >= 0 && (r.armor = 1))
    },
  }),
  wardenAttack4 = createWardenAttack({
    id: 'crossing',
    clip: 'hammer_attack_hammerdown_all',
    wind: 0.99,
    contact: contact2,
    recovery: 1.7,
    prepare(e, origin, t, a) {
      let target = K(origin.mind, a, t.impact - t.start)
      ;((t.yaw = origin.yaw = yawTo(origin, target)),
        v(e, origin, t, t.from, t.yaw, t.impact),
        (t.pivot = {
          x: target.x,
          z: target.z,
        }))
    },
    animate(e, enemy, t, a, n) {
      if (n < 0 || t.follow) return
      t.follow = t.impact + ut
      let i = enemy.mind.nightmare || enemy.mind.phase === 3 ? 3 : 2
      qt(e, enemy, t, t.pivot, i, t.follow)
    },
  }),
  Ct = createWardenAttack({
    id: 'sweep',
    clip: _.clip,
    wind: 0.75,
    recovery: 1.1,
    prepare(e, origin, t, target) {
      let i = distanceXZ(origin, target) - 1.6
      t.scale = i < 1.8 * 1.25 ? 0 : Math.min(1, i / et)
      let o = {
        ...t.from,
        solid: !0,
      }
      ;(t.scale && N(e, o, t, _, _.contact),
        createHazard(e, origin, t, 'strike', F(o, t.yaw, 1.64 * 1.25), 2.9, 28, t.impact))
    },
    animate(e, actor, t, a, n) {
      if (t.scale) {
        let time = n < 0 ? _.contact * a : lerp(_.contact, _.follow, clamp(n / $)) + Math.max(0, n - $)
        ;(setAnimationClip(actor, _.clip, time), N(e, actor, t, _, time))
      } else
        n < -0.31
          ? setAnimationClip(actor, 'hammer_guard_all', actor.clock - t.start)
          : n < 0.14
            ? setAnimationClip(actor, 'hammer_attack_basic_a', 0.31 + n)
            : setAnimationClip(actor, 'hammer_attack_basic_b', 0.617 + n - $)
      if (n < 0 || t.follow) return
      t.follow = t.impact + $
      let target = e.unit(actor.target)
      ;((actor.yaw = yawTo(actor, target)),
        createHazard(e, actor, t, 'strike', F(actor, actor.yaw, 1.62 * 1.25), 3.28, 31, t.follow, {
          strike: 1,
        }))
    },
  }),
  Ut = createWardenAttack({
    id: 'counter',
    clip: 'hammer_attack_basic_b',
    wind: 1.22,
    contact: 0.617,
    recovery: 0.68,
    sound: 'riposte',
    prepare(battle, r, t) {
      ;((r.armor = 0.23),
        createHazard(battle, r, t, 'counter', r, 4.65, 58, t.impact, {
          parry: battle.rules.parryWindow,
        }))
    },
    animate(e, actor, t, a, n) {
      ;(n < -0.617
        ? setAnimationClip(actor, 'hammer_guard_all', actor.clock - t.start)
        : setAnimationClip(actor, 'hammer_attack_basic_b', 0.617 + n),
        n >= 0 && (actor.armor = 1))
    },
  })
function ht(battle, origin, t, a, n) {
  let o = battle.rules.ring + distanceXZ(origin, target3) + 11.4 * battle.tick
  createHazard(battle, origin, t, 'wave', origin, o, a, n, {
    end: n + o / 11.4,
  })
}
var Vt = createWardenAttack({
  id: 'wave',
  clip: 'hammer_attack_hammerdown_all',
  wind: 1.07,
  contact: contact2,
  recovery: 1.8,
  sound: 'quake',
  prepare(e, enemy, t) {
    ;(ht(e, enemy, t, 39, t.impact), (t.second = enemy.mind.nightmare || (enemy.mind.hard && enemy.mind.phase === 3)))
  },
  animate(e, actor, t, a, n) {
    if (!(n < 0)) {
      if (!t.second) {
        n > 1.33
          ? setAnimationClip(actor, 'hammer_idle', n - 1.33, !0)
          : n > 0.33 && setAnimationClip(actor, 'hammer_attack_hammerdown_end', n - 0.33)
        return
      }
      t.follow || ((t.follow = t.impact + ut), ht(e, actor, t, 41, t.follow))
    }
  },
})
function pt(origin, r) {
  ;((origin.shelter = !0), (r.to = target3), distanceXZ(origin, target3) > 0.01 && (origin.yaw = yawTo(origin, target3)))
}
function ft(actor, r, t) {
  let a = Math.min(r.impact - r.start - contact2, r.key === 'refuge' ? 1.6 : 1 / 0),
    n = actor.clock - r.start
  if (!r.centered) {
    let i = r.start + a * 0.65
    ;(lr(actor, r, i, 2.75), (r.centered = actor.clock >= i))
  }
  t >= -contact2
    ? setAnimationClip(actor, 'hammer_attack_hammerdown_all', contact2 + t)
    : n < a
      ? setAnimationClip(actor, 'hammer_jump_all', (0.9667 * n) / a)
      : setAnimationClip(actor, 'hammer_guard_all', n - a, !0)
}
var It = createWardenAttack({
    id: 'refuge',
    clip: 'hammer_attack_hammerdown_all',
    wind: 2,
    recovery: 1.65,
    sound: 'eclipse',
    prepare(e, r, t, a) {
      ;(pt(r, t), it(e, r, t, a))
    },
    animate(e, actor, t, a, n) {
      ;(ft(actor, t, n),
        !(n < 0) &&
          ((actor.mind.refugeResolved = !0),
          (actor.armor = 1),
          (actor.shelter = !1),
          actor.floor === 1 && (actor.floor = 0),
          n > 1.33
            ? setAnimationClip(actor, 'hammer_idle', n - 1.33, !0)
            : n > 0.33 && setAnimationClip(actor, 'hammer_attack_hammerdown_end', n - 0.33)))
    },
  }),
  Ht = createWardenAttack({
    id: 'caldera',
    clip: 'hammer_attack_hammerdown_all',
    wind: 2.03,
    recovery: 0.57,
    sound: 'eclipse',
    prepare(battle, enemy, t, origin) {
      pt(enemy, t)
      let inner = enemy.mind.phase === 3 ? 4.5 : 5.25,
        i = (distanceXZ(origin, target3) - inner) / 4.1
      ;((t.impact = Math.max(t.impact, t.start + i + 0.6)),
        createHazard(battle, enemy, t, 'nova', target3, battle.rules.ring, 67, t.impact, {
          inner,
        }))
    },
    animate(e, actor, t, a, n) {
      ;(ft(actor, t, n),
        !(n < 0 || actor.mind.phase < 3) &&
          (t.follow ||
            ((t.follow = t.impact + 1.58),
            (actor.shelter = !1),
            createHazard(e, actor, t, 'vent', target3, 5.6, 48, t.follow),
            (t.end = t.follow + 0.4)),
          n > 0.963
            ? setAnimationClip(actor, 'hammer_attack_basic_b', n - 0.963)
            : n > 0.42 && setAnimationClip(actor, 'hammer_guard_all', n - 0.42)))
    },
  }),
  moves = [wardenAttack2, Ct, Ut, wardenAttack3, wardenAttack4, Vt, Ht, It, wardenAttack, ...wardenAttacks]
var Jt = {
  easy: {
    wind: 1.15,
    force: 0.77,
    rest: 0.68,
  },
  hard: {
    wind: 1,
    force: 1.14,
    rest: 0.4,
  },
  nightmare: {
    wind: 0.93,
    force: 1.36,
    rest: 0.29,
  },
}
function Lt(battle, position, prey) {
  let { mind } = position,
    n = battle.vitality(position),
    i = 1 + mind.healthMarks.filter((healthMark) => n <= healthMark).length,
    o = mind.hard && i >= 2 && !mind.refugeResolved,
    c = o ? 2 : i
  if (
    (mind.nightmare && !mind.refugeResolved && !position.floor && (position.floor = 1),
    o &&
      (isMobilityAction(prey.action?.id) ||
        prey.dashing ||
        battle.state.hazards.some((hazard) => hazard.owner === position.id && !hazard.spent)))
  )
    return
  S.enter(mind, c) && ((mind.rage = !0), battle.emit('rage', position, position.x, 1.4, position.z))
  let l = !!battle.rules.solo && prey.marks > 0 && prey.marks === battle.content.pairing?.marks.max,
    u = S.next(mind, position, prey, battle.state.seed, l)
  L(battle, position, u, {
    prey,
  })
}
function Xt(battle, origin, target, delta) {
  turnTowards(origin, target, delta * 12)
  let distance = distanceXZ(origin, target)
  if (distance <= 2.12 || !origin.mind.pattern) return advanceLoopingClip(origin, 'hammer_idle', delta)
  ;(moveWithinArena(battle, origin, origin.yaw, Math.min(distance - 2.1, delta * (4.3 + origin.mind.phase * 0.5))),
    advanceLoopingClip(origin, hammerMotion.clip, delta))
}
var gt = {
    healthMarks: Object.freeze([2 / 3, 1 / 3]),
    create({ rules: { tier }, state: { seed } }) {
      return {
        ...S.create(),
        ...Jt[tier],
        healthMarks: tier === 'easy' ? gt.healthMarks : [0.61 + 0.14 * D(seed, 0, 'ors-phase'), 1 / 3],
        nightmare: tier === 'nightmare',
        hard: tier !== 'easy',
        rage: !1,
        serial: 0,
      }
    },
    cancel(e, enemy) {
      ;(enemy.cast?.key === 'refuge' && !enemy.mind.refugeResolved && (enemy.mind.pattern = 0),
        removeHazards(e, enemy),
        (enemy.armor = 1),
        (enemy.shelter = !1))
    },
    step(battle, unit, delta) {
      let target = acquireTarget(battle, unit)
      if (!target) return advanceLoopingClip(unit, 'hammer_idle', delta)
      ;(battle.rules.solo && G(unit.mind, target, delta),
        !unit.cast && unit.clock >= unit.wake && Lt(battle, unit, target),
        unit.cast ? Or(battle, unit, delta) : Xt(battle, unit, target, delta),
        updateHazards(battle, unit, target))
    },
  },
  B = Pr({
    ...Er,
    pursuit: hammerMotion,
    landing: Object.freeze({
      gravity: 36,
      maxSpeed: 12,
    }),
    delay: 0.55,
    brains: {
      default: gt,
    },
    hazards: threatInfo,
    moves,
  })
var b = B.brains.default,
  wt = ['plunge', 'rush', 'breaker'],
  set = new Set([...wt, 'charge', 'sweep']),
  set2 = new Set([...set, 'spin', 'kick'])
function Gt(e, origin, target, a) {
  if (e === 'sweep' || e === 'sweep-advance') return a <= 7.5 ? 'sweep' : null
  if (e === 'counter' || e === 'wave' || e === 'crossing' || e === 'plunge') return e
  let n = wardenPatterns.find((wardenPattern) => wardenPattern.id === e)
  return !n || a < (n.min ?? 0) || a > (e === 'spin' ? 9.9 : n.max)
    ? null
    : travelFitsArena(n.travel, origin, yawTo(origin, target), z.solid)
      ? e
      : null
}
function Kt(foe2, unit, t, a) {
  switch (t) {
    case 'rush': {
      let n = (unit.x - foe2.x) * Math.cos(foe2.yaw) - (unit.z - foe2.z) * Math.sin(foe2.yaw)
      return Math.abs(n) > 2.5 ? 'crossing' : a < 4 ? 'kick' : a <= 10.5 ? 'breaker' : 'wave'
    }
    case 'breaker':
      return a < 4 ? 'counter' : a <= 7.9 ? 'rising' : 'crossing'
    case 'kick':
      return a < 3.2 ? 'sweep' : 'rising'
    default:
      return Yr(
        {
          unit,
          foe: foe2,
        },
        t,
      )
  }
}
function kt(enemy) {
  ;((enemy.mind.single = !0), (enemy.wake += 0.45), enemy.mind.untilSpin === 0 && (enemy.mind.untilSpin = 1))
}
function Nt(battle, unit, delta) {
  let { mind } = unit,
    pending = mind.pending
  if (
    (!pending && (mind.phase !== 1 || mind.pattern || unit.clock < unit.wake)) ||
    ((mind.pending = null), battle.vitality(unit) <= mind.healthMarks[mind.phase - 1])
  )
    return
  let target = acquireTarget(battle, unit)
  if (!target || (pending && target.marks > 0 && target.marks === battle.content.pairing?.marks.max)) return
  if (pending && unit.ticks < pending.ready)
    return ((mind.pending = pending), G(mind, target, delta), advanceLoopingClip(unit, B.idle, delta), updateHazards(battle, unit, target), !0)
  let distance = distanceXZ(unit, target),
    c = pending ? Kt(unit, target, pending.key, distance) : Ar(battle.state.seed, 0, 'ors-opener', wt),
    l = Gt(c, unit, target, distance)
  if ((!pending && !l && (l = distance < 4.8 ? 'sweep' : 'plunge'), !l)) {
    pending.chain > 1 && kt(unit)
    return
  }
  ;(S.record(mind, l),
    l === 'spin' && (mind.untilSpin = mind.nightmare ? 4 : 5),
    L(battle, unit, l, {
      prey: target,
    }),
    (unit.cast.chain = pending ? pending.chain + 1 : 1),
    pending?.early && (unit.cast.previousEarly = !0))
}
function Qt(e, r, t) {
  if (t.early || t.impact - r.clock <= 0.36) return
  let action = e.unit(r.target)?.action
  isMobilityAction(action?.id) && action.start > t.warningAt && (t.early = !0)
}
var Yt = {
    ...b,
    create(e, r) {
      let t = b.create(e, r)
      return (t.nightmare && (r.floor = 1), t)
    },
    cancel(e, enemy) {
      ;((enemy.cast?.chain || enemy.mind.pending) && (enemy.mind.single = !0), (enemy.mind.pending = null), b.cancel(e, enemy))
    },
    step(e, fighter, t) {
      if (!fighter.cast && Nt(e, fighter, t)) return
      let { mind, cast } = fighter
      if (
        (cast?.chain && cast.chain < 3 && Qt(e, fighter, cast),
        b.step(e, fighter, t),
        !cast && fighter.cast && (!mind.single && set.has(fighter.cast.key) && (fighter.cast.chain = 1), (mind.single = !1)),
        fighter.cast?.chain && (fighter.cast.warningAt ??= e.unit(fighter.target).clock),
        !cast?.chain || fighter.cast || fighter.stun || e.result)
      )
        return
      if (cast.chain === 3 || !set2.has(cast.key)) return kt(fighter)
      let o = cast.early && cast.previousEarly ? (mind.nightmare ? 12 : 15) : 0
      mind.pending = {
        chain: cast.chain,
        key: cast.key,
        early: !!cast.early,
        ready: fighter.ticks + 1 + o,
      }
    },
  },
  { hazards: hazards2 } = B,
  yt = Object.freeze({
    ...B,
    brains: {
      default: Yt,
    },
    hazards: {
      ...hazards2,
      strike: {
        ...hazards2.strike,
        labels: {
          ...hazards2.strike.labels,
          sweep: 'Sweep',
        },
      },
    },
  })
function createSetup(e, health, poise) {
  return Object.freeze({
    rules: {
      ...Gr(e, {
        rangedBasicPoise: 0.5,
      }),
      jumpCancel: !0,
      ring: z.fighter,
    },
    health,
    poise,
    engaged: !0,
  })
}
var normalRules = {
    ...difficultyRules.easy,
    startEnergy: 0.5,
    energyPerFill: 395,
    ultimateStun: 0.72,
    strainWhileStunned: !1,
  },
  difficultySetups = new Map([
    ['easy', createSetup(normalRules, 1650, 330)],
    ['hard', createSetup(difficultyRules.hard, 2400, 435)],
    ['nightmare', createSetup(difficultyRules.nightmare, 3050, 515)],
  ])
function simulationFor(e) {
  let library = Object.freeze({
    ...X,
    bosses: Dr([e]),
  })
  return ({ tier = 'easy', loadout = ['nodachi', null], seed = 1 } = {}) =>
    nr({
      setup: difficultySetups.get(tier),
      seed,
      loadout,
      library,
    })
}
var normalSimulation = simulationFor(B),
  hardSimulation = simulationFor(yt)
function createWardenSimulation(e = {}) {
  if (!e.tier || e.tier === 'easy') return normalSimulation(e)
  let r = hardSimulation(e)
  return ((r.unit('warden').z = -5.5), (r.unit('p1').z = 2.5), r)
}
export { WardenBattle, WardenBattle as a, createWardenSimulation, createWardenSimulation as b }
