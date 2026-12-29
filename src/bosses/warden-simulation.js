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
import { b as Gr } from '../config/evasion.js'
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
import { createActor } from '../animation/idle.js'
import { isMobilityAction } from '../combat/mobility.ts'
import { difficultyRules, defaultWeapon } from '../config/rules.js'
function Kr({ tier: e = 'easy', loadout: r = ['nodachi', null], seed: t = 1 } = {}) {
  let a = Cr[e]
  return nr({
    setup: a,
    seed: t,
    loadout: r,
  })
}
function nr({ setup: e, seed: r, loadout: t, library: a = X }) {
  if (!e) throw new RangeError('Unknown difficulty')
  let n = new CombatSimulation({
    seed: r,
    rules: e.rules,
    content: a,
    arena: createRingConstraint(z),
    engaged: e.engaged,
  })
  return (
    n.drive('fighter', fighterDriver).drive('boss', Rr),
    n.add('p1', {
      driver: 'fighter',
      seat: 0,
      x: 0,
      z: 5.4,
      yaw: PI,
      health: 246,
      loadout: t,
    }),
    n.add('warden', {
      driver: 'boss',
      boss: 'warden',
      team: 'foe',
      kind: 'enemy',
      solid: !0,
      x: 0,
      z: -4.2,
      health: e.health,
      poiseLimit: e.poise,
    }),
    n
  )
}
function Nr({ pursuit: e, landing: r }) {
  let t = jr(e),
    a = 0
  return (n, i, o) => {
    let c = n.y
    if ((copyActorPose(n, i), r))
      if (o == null) a = 0
      else if (!i.cast && !i.y && c > 0) {
        let l = Math.min(r.maxSpeed, a + r.gravity * o)
        ;((n.y = Math.max(0, c - (a + l) * 0.5 * o)), (a = l))
      } else o > 0 && (a = Math.min(r.maxSpeed, Math.max(0, (c - i.y) / o)))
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
    reset(r = this.difficulty, t = this.primary, a = arguments.length > 1 ? null : this.alternate) {
      let n = this.#a({
        tier: r,
        loadout: [t, a],
      })
      ;(this.attach(n, n.unit('p1')),
        (this.#r = n.foes(this.unit)[0]),
        (this.#n = Nr(n.content.bosses.get(this.#r.boss))),
        (this.difficulty = r),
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
      let r = this.#r
      return {
        phase: r.mind.phase,
        armored: r.armor < 1,
        current: r.cast,
        fields: this.dangers,
      }
    }
    get readout() {
      let r = this.#r,
        t = readBossStatus(this.combat, r, r.clock, this.unit)
      return ((t.staggered &&= !this.charging), (t.phase = r.mind.phase ?? null), t)
    }
    get nextBoss() {
      return this.#r.wake
    }
    set nextBoss(r) {
      this.#r.wake = r
    }
    stand(r, t) {
      ;((this.unit.z = r), (this.#r.z = t), this.#e())
    }
    step(r = this.combat.tick, t = zeroDirection) {
      let { tick: a } = this.combat
      ;((this.visualTime += r), (this.#t += r))
      let n = this.owing(t)
      for (; this.#t + Mt >= a;) {
        this.#t = Math.max(0, this.#t - a)
        let { x: i, z: o, yaw: c } = this.hero,
          l = this.unit,
          u = l.hitstop > 0,
          p = this.#r.hitstop > 0 ? 0 : a
        ;(this.combat.step([n]),
          (n = this.spent(n)),
          this.#e(p),
          u ||
            this.plant(
              {
                x: i,
                z: o,
                yaw: c,
              },
              !!this.result || this.charging || l.action?.id === 'hurt',
            ))
      }
    }
    #e(r) {
      let t = this.#r,
        a = this.reflect({
          unit: t,
          actor: this.boss,
        })
      ;(this.#n(this.boss, t, r),
        (this.boss.hp = this.combat.vitality(t)),
        (this.boss.phase = t.mind.phase ?? 1),
        (this.boss.flash = this.combat.flashes.of(t)),
        (this.boss.recoil = t.recoil),
        (this.actors.length = 0),
        this.actors.push(this.hero, this.boss, ...a))
    }
  }
function G(e, r, t) {
  let a = e.orbit
  if (!a || a.id !== r.id) {
    e.orbit = {
      id: r.id,
      x: r.x,
      z: r.z,
      speed: 0,
      duration: 0,
    }
    return
  }
  let n = r.x - a.x,
    i = r.z - a.z
  ;((a.x = r.x), (a.z = r.z))
  let o = lengthXZ(r.x, r.z),
    c = o && t ? (r.z * n - r.x * i) / (o * t) : 0,
    l = o && t ? (r.x * n + r.z * i) / (o * t) : 0
  if (o < 4 || Math.abs(c) < 2 || Math.abs(c) > 8 || Math.abs(l) > 1.6) {
    a.duration = a.speed = 0
    return
  }
  ;(a.speed * c <= 0 && (a.duration = 0),
    (a.speed = a.duration ? a.speed + (c - a.speed) * clamp(7 * t) : c),
    (a.duration = Math.min(1, a.duration + t)))
}
function ar(e, r) {
  let t = e.orbit
  return t?.id === r.id && t?.duration >= 0.65
}
function K(e, r, t) {
  if (!ar(e, r)) return r
  let a = e.orbit,
    n = e.nightmare ? 0.94 : 0.68,
    i = clamp((a.speed * t * n) / lengthXZ(r.x, r.z), -1.1, 1.1),
    o = cosAngle(i),
    c = sinAngle(i)
  return {
    x: r.x * o + r.z * c,
    z: r.z * o - r.x * c,
  }
}
function Yr({ unit: e, foe: r }, t) {
  let a = e.x - r.x,
    n = e.z - r.z,
    i = Math.hypot(a, n)
  switch (t) {
    case 'plunge':
      return i >= 8.6
        ? 'charge'
        : Math.abs(a * Math.cos(r.yaw) - n * Math.sin(r.yaw)) > 2.5
          ? 'spin'
          : i < 3.6
            ? 'sweep'
            : 'sweep-advance'
    case 'sweep':
    case 'sweep-advance':
      return i > 4 ? 'rising' : 'kick'
    case 'spin':
      return i < 4.5 ? 'kick' : 'rush'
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
var rt = Tr(({ id: e, travel: r }, { mind: t, orbit: a }) => {
  if (!br(t, e)) return 0
  let n = t.recent.indexOf(e),
    i = n < 0 ? 1 : (n - 1) * 0.16,
    o = r || e === 'plunge' ? (t.nightmare ? 2.5 : 1.6) : 1,
    c = e === 'plunge' || e === 'crossing' || e === 'eruption' || e === 'wave'
  return i * o * (a && c ? 2.5 : 1)
})
function Wt(e, r, t, a, n, i) {
  if (e.pattern === 0 && e.phase > 1) return e.phase === 2 ? 'refuge' : 'caldera'
  if ((e.untilSpin === void 0 && (e.untilSpin = 1 + er(n, 0, 'ors-spin', 3)), e.untilSpin <= 0 && a <= 12.5))
    return ((e.untilSpin = (e.nightmare ? 4 : 5) + er(n, e.draws, 'ors-spin', 3)), 'whirlwind')
  let o = yawTo(r, t),
    c = St.filter(
      (l) =>
        (!l.nightmare || e.nightmare) &&
        a >= (l.min ?? 0) &&
        a <= (l.max ?? 1 / 0) &&
        (!l.travel || travelFitsArena(l.travel, r, o, z.solid)),
    )
  if (e.pattern > 0 && i) {
    for (let l of ['counter', 'wave']) if (br(e, l) && c.some((u) => u.id === l)) return l
  }
  return rt.next(e, c, Fr(n, 'ors'), {
    mind: e,
    orbit: ar(e, t),
  }).id
}
var S = {
  enter: ir.enter,
  create: () => ({
    ...ir.create(),
    ...rt.create(),
    recent: [],
  }),
  next(e, r, t, a, n = !1) {
    let i = distanceXZ(r, t)
    if (!e.hard) {
      let c = ir.next(e)
      return (c === 'sweep' || c === 'counter') && i > 4.3 ? 'plunge' : c
    }
    let o = Wt(e, r, t, i, a, n)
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
  let { takeoff: a, landing: n, path: i } = e,
    o = i.at(-1)[3],
    c = Math.min(1, r / (o - n + a)),
    l = (t - a) / (n - a)
  return t * c + (r - o * c) * clamp(l)
}
function N(e, r, t, a, n) {
  let { path: i } = a,
    o = 1
  for (; o < i.length - 1 && i[o][0] < n;) o++
  let c = i[o - 1],
    l = i[o],
    u = clamp((n - c[0]) / (l[0] - c[0])),
    p = lerp(c[1], l[1], u),
    M = lerp(c[3], l[3], u),
    T = a === _ ? M * t.scale : Bt(a, t.reach, M),
    fr = cosAngle(t.yaw),
    dr = sinAngle(t.yaw)
  ;((r.x = t.from.x + fr * p + dr * T),
    (r.z = t.from.z + fr * T - dr * p),
    (r.y = lerp(c[2], l[2], u)),
    e.arena?.(e, r))
}
function nt(e, r, t, a) {
  if (t.reach === void 0) {
    let c = e.state.hazards.find((u) => u.owner === r.id && u.id === t.mark)
    if (((r.yaw = yawTo(r, c)), r.clock < t.lock))
      return setAnimationClip(r, 'hammer_guard_all', r.clock - t.start)
    let l = distanceXZ(r, c)
    ;((t.reach = Math.max(0, l - (l < c.radius ? 1.65 : 3.05 * 1.25))),
      (t.long = t.reach > tt.path.at(-1)[3]),
      (t.yaw = r.yaw))
  }
  let n = t.long ? cr : tt,
    i = Math.max(t.lock, t.impact - n.contact)
  if (r.clock < i) return setAnimationClip(r, 'hammer_guard_all', r.clock - t.start)
  let o = 1 + Math.min(0, a) / (t.impact - i)
  ;(setAnimationClip(r, n.clip, n.contact * o + Math.max(0, a)),
    !t.landed && (N(e, r, t, n, o * n.path.at(-1)[0]), (t.landed = a >= 0)))
}
function lr(e, r, t, a) {
  let n = clamp((e.clock - r.start) / (t - r.start)),
    i = clamp((n - 0.08) / 0.92),
    o = smoothStep01(i)
  ;((e.x = lerp(r.from.x, r.to.x, o)), (e.z = lerp(r.from.z, r.to.z, o)), (e.y = a * 4 * i * (1 - i)))
}
var at = {
  x: 0,
  z: 0,
}
function jt(e, r) {
  let t = 6.2 + D(r, 0, 'ors-radius') * 1.6,
    a = distanceXZ(at, e),
    n = (l) => acosAngle(clamp((a * a + t * t - l * l) / (2 * Math.max(0.01, a) * t), 0, 1)),
    i = D(r, 0, 'ors-side') < 0.5 ? -1 : 1,
    o = lerp(n(6), n(9), D(r, 0, 'ors-refuge')),
    c = a < 0.1 ? i * 2 * o : yawTo(at, e) + i * o
  return {
    x: sinAngle(c) * t,
    z: cosAngle(c) * t,
  }
}
function it(e, r, t, a) {
  let n = jt(a, e.state.seed),
    { nightmare: i } = r.mind,
    o = i ? 1.55 : 2.35,
    c = (distanceXZ(a, n) - o) / 4.1,
    l = a.action,
    u = l?.length ? Math.max(0, l.length - (a.clock - l.start)) : 0,
    p = c + (i ? 0.74 : 1.18) + Math.max(0, u - 0.34)
  ;((t.impact = t.start + Math.max(i ? 1.95 : 2.35, p)),
    (r.armor = 0.35),
    createHazard(e, r, t, 'nova', n, e.rules.ring, 96, t.impact, {
      inner: o,
      heroX: a.x,
      heroZ: a.z,
      ...(i && {
        power: e.capacity(a),
      }),
    }))
}
var { clip: Q, contact: mr, seconds: hr } = whirlwindMotion,
  Pt = 0.3,
  ct = 1.9,
  sr = 2.33,
  Y = 0.83,
  lt = 1.63
function ot(e, r) {
  ;((e.x = lerp(r.from.x, e.x, r.entryScale)), (e.z = lerp(r.from.z, e.z, r.entryScale)))
}
function mt(e, r, t, a) {
  createHazard(e, r, t, 'strike', a, 3.25, 16, t.follow, {
    strike: t.index,
    swing: !0,
  })
}
function Dt(e, r, t) {
  let a = e.unit(r.target),
    n = shortestAngleDelta(r.yaw, yawTo(r, a)),
    i = Math.abs(n) > 1.82,
    o = r.mind.nightmare ? 0.88 : 0.72
  ;((t.yaw = r.yaw), (t.turn = i ? 0 : clamp(n, -o, o)))
  let c = t.yaw + t.turn,
    l = i ? 3.8 : clamp(distanceXZ(r, a) - 1.5, 1.6, whirlwindMotion.maxStride),
    u = Math.max(z.solid - 1.8, lengthXZ(r.x, r.z)),
    p = r.x * sinAngle(c) + r.z * cosAngle(c),
    M = r.x * cosAngle(c) - r.z * sinAngle(c),
    T = Math.sqrt(Math.max(0, u * u - M * M)) - p
  ;((t.stride = clamp(T, 0, l)),
    (t.from = {
      x: r.x,
      z: r.z,
    }),
    (t.to = {
      ...t.from,
    }),
    translateAlongYaw(t.to, c, t.stride),
    (t.follow += hr),
    mt(e, r, t, t.to))
}
function Ot(e, r, t) {
  let a = {
      from: {
        x: 0,
        z: 0,
      },
      yaw: r.yaw,
    },
    n = {
      solid: !0,
    }
  ;(sampleWardenTravel(e, n, a, hammerTravel, ct),
    (a.from.x = r.x - n.x),
    (a.from.z = r.z - n.z),
    (t.path = a),
    sampleWardenTravel(e, n, a, hammerTravel, sr))
  let i = cosAngle(r.yaw),
    o = sinAngle(r.yaw)
  ;((n.x += i * 0.9 + o * 3.23),
    (n.z += i * 3.23 - o * 0.9),
    clampToRing(n, e.rules.ring),
    (t.follow += Y),
    (t.end = t.follow + lt),
    createHazard(e, r, t, 'strike', n, 3.05, 38, t.follow, {
      strike: t.index,
    }))
}
function Rt(e, r) {
  let t = clamp(1 - (r.follow - e.clock) / hr),
    a = smoothStep01(t)
  ;((e.yaw = r.yaw + r.turn * a),
    (e.x = lerp(r.from.x, r.to.x, a)),
    (e.z = lerp(r.from.z, r.to.z, a)),
    (e.y = Math.min(0.28, r.stride * 0.12) * 4 * t * (1 - t)))
  let n = r.index === 1 ? 0 : 5 - r.sweeps,
    i = mr + (r.index - 1 + n + t) * Pt
  setAnimationClip(e, Q, i)
}
function At(e, r, t) {
  r.clock >= t.follow && (t.landed ??= r.clock)
  let a = r.clock - (t.landed ?? t.follow),
    n = 0.16,
    i = a < -n ? lerp(ct, sr - n, (a + Y) / (Y - n)) : sr + a
  ;(sampleWardenTravel(e, r, t.path, hammerTravel, i),
    setAnimationClip(r, Q, i),
    (r.trail = clamp(1 - Math.abs(a) * 3.5)))
}
var st = createWardenAttack({
  id: whirlwindMotion.move,
  clip: Q,
  wind: 1.21,
  recovery: 4 * hr + Y + lt,
  prepare(e, r, t, a) {
    ;((t.sweeps = r.mind.nightmare ? 5 : 3), (t.index = 0), (t.follow = t.impact))
    let n = {
      solid: !0,
    }
    ;(sampleWardenTravel(e, n, t, hammerTravel, mr),
      (t.entryScale = clamp((distanceXZ(r, a) - 1.35) / Math.max(0.01, distanceXZ(r, n)))),
      ot(n, t),
      (t.to = n),
      mt(e, r, t, n))
  },
  animate(e, r, t, a, n) {
    if (t.index === t.sweeps) return At(e, r, t)
    if (t.index) Rt(r, t)
    else {
      let i = mr + Math.min(0, n)
      if (i < 0) return setAnimationClip(r, 'hammer_guard_all', r.clock - t.start)
      ;(sampleWardenTravel(e, r, t, hammerTravel, i), ot(r, t), setAnimationClip(r, Q, i))
    }
    ;((r.trail = clamp(1 + (n + 0.23) * 4)),
      !(r.clock < t.follow) && (t.index++, t.index === t.sweeps ? Ot(e, r, t) : Dt(e, r, t)))
  },
})
var W = {
    x: 0,
    z: 0,
  },
  A = 0.746,
  ut = 1.334,
  $ = 0.633,
  F = (e, r, t) => ({
    x: e.x + sinAngle(r) * t,
    z: e.z + cosAngle(r) * t,
  })
function v(e, r, t, a, n, i, o = !1) {
  let l = a.x * sinAngle(n) + a.z * cosAngle(n),
    u = Math.max(0, Math.abs(a.x * cosAngle(n) - a.z * sinAngle(n)) - 1.17),
    p = Math.sqrt(Math.max(0, square(e.rules.ring) - square(u))),
    M = F(a, n, -l - p)
  createHazard(e, r, t, 'lane', M, 1.17, 35, i, {
    yaw: n,
    length: p * 2,
    silent: o,
    origin: {
      x: a.x,
      z: a.z,
    },
  })
}
function qt(e, r, t, a, n, i) {
  let o = Math.floor(n / 2)
  for (let c = 0; c < n; c++) {
    let l = t.yaw + PI / 4 + ((c - o) * PI) / n
    v(e, r, t, a, l, i, c !== o)
  }
}
var Ft = createWardenAttack({
    id: 'plunge',
    clip: 'hammer_jump_attack',
    wind: 1.05,
    recovery: 0.49,
    sound: 'leap',
    prepare(e, r, t, a) {
      let n = 3.28 * 1.25,
        i = K(r.mind, a, t.impact - t.start)
      t.yaw = r.yaw = yawTo(r, i)
      let o = Math.max(1.55 * 1.25, distanceXZ(r, i) - 0.17),
        c = F(r, t.yaw, Math.max(0, o - n))
      ;(clampToRing(c, e.rules.ring - 0.75), (t.to = c))
      let l = F(r, t.yaw, o)
      createHazard(e, r, t, 'strike', l, 3.08, 37, t.impact)
    },
    animate(e, r, t, a, n) {
      if (
        (t.landed || lr(r, t, t.impact, 3.25),
        n < -0.32
          ? setAnimationClip(r, 'hammer_jump_all', (0.42 * (r.clock - t.start)) / (t.impact - 0.32 - t.start))
          : n < -0.18
            ? setAnimationClip(r, 'hammer_jump_attack', 0.32 + n)
            : n < 0.72
              ? setAnimationClip(r, 'hammer_attack_hammerdown_all', A + n)
              : setAnimationClip(r, 'hammer_idle', n - 0.72, !0),
        !(n < 0 || t.landed) && ((t.landed = !0), r.mind.phase > 1 || r.mind.nightmare))
      ) {
        let i = t.impact + 0.89
        ;(v(e, r, t, t.to, t.yaw, i),
          r.mind.nightmare && v(e, r, t, t.to, t.yaw + PI / 2, i + 0.52),
          (t.end = i + (r.mind.nightmare ? 0.62 : 0.1)))
      }
    },
  }),
  Tt = createWardenAttack({
    id: 'eruption',
    clip: cr.clip,
    wind: 1.65,
    recovery: 0.59,
    prepare(e, r, t, a) {
      r.armor = 0.65
      let n = K(r.mind, a, t.impact - t.start)
      ;((t.lock = n === a ? t.start + 0.56 * r.mind.wind : t.start),
        (t.mark = createHazard(e, r, t, 'brand', n, 2.86, 41, t.impact, {
          lock: t.lock,
          baited: !1,
        }).id))
    },
    animate(e, r, t, a, n) {
      ;(nt(e, r, t, n), n >= 0 && (r.armor = 1))
    },
  }),
  Et = createWardenAttack({
    id: 'crossing',
    clip: 'hammer_attack_hammerdown_all',
    wind: 0.99,
    contact: A,
    recovery: 1.7,
    prepare(e, r, t, a) {
      let n = K(r.mind, a, t.impact - t.start)
      ;((t.yaw = r.yaw = yawTo(r, n)),
        v(e, r, t, t.from, t.yaw, t.impact),
        (t.pivot = {
          x: n.x,
          z: n.z,
        }))
    },
    animate(e, r, t, a, n) {
      if (n < 0 || t.follow) return
      t.follow = t.impact + ut
      let i = r.mind.nightmare || r.mind.phase === 3 ? 3 : 2
      qt(e, r, t, t.pivot, i, t.follow)
    },
  }),
  Ct = createWardenAttack({
    id: 'sweep',
    clip: _.clip,
    wind: 0.75,
    recovery: 1.1,
    prepare(e, r, t, a) {
      let i = distanceXZ(r, a) - 1.6
      t.scale = i < 1.8 * 1.25 ? 0 : Math.min(1, i / et)
      let o = {
        ...t.from,
        solid: !0,
      }
      ;(t.scale && N(e, o, t, _, _.contact),
        createHazard(e, r, t, 'strike', F(o, t.yaw, 1.64 * 1.25), 2.9, 28, t.impact))
    },
    animate(e, r, t, a, n) {
      if (t.scale) {
        let o = n < 0 ? _.contact * a : lerp(_.contact, _.follow, clamp(n / $)) + Math.max(0, n - $)
        ;(setAnimationClip(r, _.clip, o), N(e, r, t, _, o))
      } else
        n < -0.31
          ? setAnimationClip(r, 'hammer_guard_all', r.clock - t.start)
          : n < 0.14
            ? setAnimationClip(r, 'hammer_attack_basic_a', 0.31 + n)
            : setAnimationClip(r, 'hammer_attack_basic_b', 0.617 + n - $)
      if (n < 0 || t.follow) return
      t.follow = t.impact + $
      let i = e.unit(r.target)
      ;((r.yaw = yawTo(r, i)),
        createHazard(e, r, t, 'strike', F(r, r.yaw, 1.62 * 1.25), 3.28, 31, t.follow, {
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
    prepare(e, r, t) {
      ;((r.armor = 0.23),
        createHazard(e, r, t, 'counter', r, 4.65, 58, t.impact, {
          parry: e.rules.parryWindow,
        }))
    },
    animate(e, r, t, a, n) {
      ;(n < -0.617
        ? setAnimationClip(r, 'hammer_guard_all', r.clock - t.start)
        : setAnimationClip(r, 'hammer_attack_basic_b', 0.617 + n),
        n >= 0 && (r.armor = 1))
    },
  })
function ht(e, r, t, a, n) {
  let o = e.rules.ring + distanceXZ(r, W) + 11.4 * e.tick
  createHazard(e, r, t, 'wave', r, o, a, n, {
    end: n + o / 11.4,
  })
}
var Vt = createWardenAttack({
  id: 'wave',
  clip: 'hammer_attack_hammerdown_all',
  wind: 1.07,
  contact: A,
  recovery: 1.8,
  sound: 'quake',
  prepare(e, r, t) {
    ;(ht(e, r, t, 39, t.impact), (t.second = r.mind.nightmare || (r.mind.hard && r.mind.phase === 3)))
  },
  animate(e, r, t, a, n) {
    if (!(n < 0)) {
      if (!t.second) {
        n > 1.33
          ? setAnimationClip(r, 'hammer_idle', n - 1.33, !0)
          : n > 0.33 && setAnimationClip(r, 'hammer_attack_hammerdown_end', n - 0.33)
        return
      }
      t.follow || ((t.follow = t.impact + ut), ht(e, r, t, 41, t.follow))
    }
  },
})
function pt(e, r) {
  ;((e.shelter = !0), (r.to = W), distanceXZ(e, W) > 0.01 && (e.yaw = yawTo(e, W)))
}
function ft(e, r, t) {
  let a = Math.min(r.impact - r.start - A, r.key === 'refuge' ? 1.6 : 1 / 0),
    n = e.clock - r.start
  if (!r.centered) {
    let i = r.start + a * 0.65
    ;(lr(e, r, i, 2.75), (r.centered = e.clock >= i))
  }
  t >= -A
    ? setAnimationClip(e, 'hammer_attack_hammerdown_all', A + t)
    : n < a
      ? setAnimationClip(e, 'hammer_jump_all', (0.9667 * n) / a)
      : setAnimationClip(e, 'hammer_guard_all', n - a, !0)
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
    animate(e, r, t, a, n) {
      ;(ft(r, t, n),
        !(n < 0) &&
          ((r.mind.refugeResolved = !0),
          (r.armor = 1),
          (r.shelter = !1),
          r.floor === 1 && (r.floor = 0),
          n > 1.33
            ? setAnimationClip(r, 'hammer_idle', n - 1.33, !0)
            : n > 0.33 && setAnimationClip(r, 'hammer_attack_hammerdown_end', n - 0.33)))
    },
  }),
  Ht = createWardenAttack({
    id: 'caldera',
    clip: 'hammer_attack_hammerdown_all',
    wind: 2.03,
    recovery: 0.57,
    sound: 'eclipse',
    prepare(e, r, t, a) {
      pt(r, t)
      let n = r.mind.phase === 3 ? 4.5 : 5.25,
        i = (distanceXZ(a, W) - n) / 4.1
      ;((t.impact = Math.max(t.impact, t.start + i + 0.6)),
        createHazard(e, r, t, 'nova', W, e.rules.ring, 67, t.impact, {
          inner: n,
        }))
    },
    animate(e, r, t, a, n) {
      ;(ft(r, t, n),
        !(n < 0 || r.mind.phase < 3) &&
          (t.follow ||
            ((t.follow = t.impact + 1.58),
            (r.shelter = !1),
            createHazard(e, r, t, 'vent', W, 5.6, 48, t.follow),
            (t.end = t.follow + 0.4)),
          n > 0.963
            ? setAnimationClip(r, 'hammer_attack_basic_b', n - 0.963)
            : n > 0.42 && setAnimationClip(r, 'hammer_guard_all', n - 0.42)))
    },
  }),
  dt = [Ft, Ct, Ut, Tt, Et, Vt, Ht, It, st, ...wardenAttacks]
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
function Lt(e, r, t) {
  let { mind: a } = r,
    n = e.vitality(r),
    i = 1 + a.healthMarks.filter((p) => n <= p).length,
    o = a.hard && i >= 2 && !a.refugeResolved,
    c = o ? 2 : i
  if (
    (a.nightmare && !a.refugeResolved && !r.floor && (r.floor = 1),
    o &&
      (isMobilityAction(t.action?.id) ||
        t.dashing ||
        e.state.hazards.some((p) => p.owner === r.id && !p.spent)))
  )
    return
  S.enter(a, c) && ((a.rage = !0), e.emit('rage', r, r.x, 1.4, r.z))
  let l = !!e.rules.solo && t.marks > 0 && t.marks === e.content.pairing?.marks.max,
    u = S.next(a, r, t, e.state.seed, l)
  L(e, r, u, {
    prey: t,
  })
}
function Xt(e, r, t, a) {
  turnTowards(r, t, a * 12)
  let n = distanceXZ(r, t)
  if (n <= 2.12 || !r.mind.pattern) return advanceLoopingClip(r, 'hammer_idle', a)
  ;(moveWithinArena(e, r, r.yaw, Math.min(n - 2.1, a * (4.3 + r.mind.phase * 0.5))),
    advanceLoopingClip(r, hammerMotion.clip, a))
}
var gt = {
    healthMarks: Object.freeze([2 / 3, 1 / 3]),
    create({ rules: { tier: e }, state: { seed: r } }) {
      return {
        ...S.create(),
        ...Jt[e],
        healthMarks: e === 'easy' ? gt.healthMarks : [0.61 + 0.14 * D(r, 0, 'ors-phase'), 1 / 3],
        nightmare: e === 'nightmare',
        hard: e !== 'easy',
        rage: !1,
        serial: 0,
      }
    },
    cancel(e, r) {
      ;(r.cast?.key === 'refuge' && !r.mind.refugeResolved && (r.mind.pattern = 0),
        removeHazards(e, r),
        (r.armor = 1),
        (r.shelter = !1))
    },
    step(e, r, t) {
      let a = acquireTarget(e, r)
      if (!a) return advanceLoopingClip(r, 'hammer_idle', t)
      ;(e.rules.solo && G(r.mind, a, t),
        !r.cast && r.clock >= r.wake && Lt(e, r, a),
        r.cast ? Or(e, r, t) : Xt(e, r, a, t),
        updateHazards(e, r, a))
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
    moves: dt,
  })
var b = B.brains.default,
  wt = ['plunge', 'rush', 'breaker'],
  xt = new Set([...wt, 'charge', 'sweep']),
  Zt = new Set([...xt, 'spin', 'kick'])
function Gt(e, r, t, a) {
  if (e === 'sweep' || e === 'sweep-advance') return a <= 7.5 ? 'sweep' : null
  if (e === 'counter' || e === 'wave' || e === 'crossing' || e === 'plunge') return e
  let n = wardenPatterns.find((i) => i.id === e)
  return !n || a < (n.min ?? 0) || a > (e === 'spin' ? 9.9 : n.max)
    ? null
    : travelFitsArena(n.travel, r, yawTo(r, t), z.solid)
      ? e
      : null
}
function Kt(e, r, t, a) {
  switch (t) {
    case 'rush': {
      let n = (r.x - e.x) * Math.cos(e.yaw) - (r.z - e.z) * Math.sin(e.yaw)
      return Math.abs(n) > 2.5 ? 'crossing' : a < 4 ? 'kick' : a <= 10.5 ? 'breaker' : 'wave'
    }
    case 'breaker':
      return a < 4 ? 'counter' : a <= 7.9 ? 'rising' : 'crossing'
    case 'kick':
      return a < 3.2 ? 'sweep' : 'rising'
    default:
      return Yr(
        {
          unit: r,
          foe: e,
        },
        t,
      )
  }
}
function kt(e) {
  ;((e.mind.single = !0), (e.wake += 0.45), e.mind.untilSpin === 0 && (e.mind.untilSpin = 1))
}
function Nt(e, r, t) {
  let { mind: a } = r,
    n = a.pending
  if (
    (!n && (a.phase !== 1 || a.pattern || r.clock < r.wake)) ||
    ((a.pending = null), e.vitality(r) <= a.healthMarks[a.phase - 1])
  )
    return
  let i = acquireTarget(e, r)
  if (!i || (n && i.marks > 0 && i.marks === e.content.pairing?.marks.max)) return
  if (n && r.ticks < n.ready)
    return ((a.pending = n), G(a, i, t), advanceLoopingClip(r, B.idle, t), updateHazards(e, r, i), !0)
  let o = distanceXZ(r, i),
    c = n ? Kt(r, i, n.key, o) : Ar(e.state.seed, 0, 'ors-opener', wt),
    l = Gt(c, r, i, o)
  if ((!n && !l && (l = o < 4.8 ? 'sweep' : 'plunge'), !l)) {
    n.chain > 1 && kt(r)
    return
  }
  ;(S.record(a, l),
    l === 'spin' && (a.untilSpin = a.nightmare ? 4 : 5),
    L(e, r, l, {
      prey: i,
    }),
    (r.cast.chain = n ? n.chain + 1 : 1),
    n?.early && (r.cast.previousEarly = !0))
}
function Qt(e, r, t) {
  if (t.early || t.impact - r.clock <= 0.36) return
  let n = e.unit(r.target)?.action
  isMobilityAction(n?.id) && n.start > t.warningAt && (t.early = !0)
}
var Yt = {
    ...b,
    create(e, r) {
      let t = b.create(e, r)
      return (t.nightmare && (r.floor = 1), t)
    },
    cancel(e, r) {
      ;((r.cast?.chain || r.mind.pending) && (r.mind.single = !0), (r.mind.pending = null), b.cancel(e, r))
    },
    step(e, r, t) {
      if (!r.cast && Nt(e, r, t)) return
      let { mind: a, cast: n } = r
      if (
        (n?.chain && n.chain < 3 && Qt(e, r, n),
        b.step(e, r, t),
        !n && r.cast && (!a.single && xt.has(r.cast.key) && (r.cast.chain = 1), (a.single = !1)),
        r.cast?.chain && (r.cast.warningAt ??= e.unit(r.target).clock),
        !n?.chain || r.cast || r.stun || e.result)
      )
        return
      if (n.chain === 3 || !Zt.has(n.key)) return kt(r)
      let o = n.early && n.previousEarly ? (a.nightmare ? 12 : 15) : 0
      a.pending = {
        chain: n.chain,
        key: n.key,
        early: !!n.early,
        ready: r.ticks + 1 + o,
      }
    },
  },
  { hazards: ur } = B,
  yt = Object.freeze({
    ...B,
    brains: {
      default: Yt,
    },
    hazards: {
      ...ur,
      strike: {
        ...ur.strike,
        labels: {
          ...ur.strike.labels,
          sweep: 'Sweep',
        },
      },
    },
  })
function createSetup(e, r, t) {
  return Object.freeze({
    rules: {
      ...Gr(e, {
        rangedBasicPoise: 0.5,
      }),
      jumpCancel: !0,
      ring: z.fighter,
    },
    health: r,
    poise: t,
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
  let r = Object.freeze({
    ...X,
    bosses: Dr([e]),
  })
  return ({ tier: t = 'easy', loadout: a = ['nodachi', null], seed: n = 1 } = {}) =>
    nr({
      setup: difficultySetups.get(t),
      seed: n,
      loadout: a,
      library: r,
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
