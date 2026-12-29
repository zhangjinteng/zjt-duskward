import { a as qe, b as X } from '../combat/combos.js'
import { f as be, g as xe, h as Me } from '../animation/moves.js'
import { clipOverrides, setClipSource } from '../animation/clips.js'
import '../effects/weapon-trails.js'
import { b as ve, c as j, d as A } from '../animation/locomotion.js'
import { a as V } from '../skills/projectiles.js'
import { L as ye } from '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import { validateMove } from '../combat/actions.js'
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
import { a as O } from '../config/clip-names.js'
import { skillLabel } from '../skills/labels.js'
import '../animation/idle.js'
import '../core/assets.ts'
import '../combat/mobility.ts'
import { k as me, weaponRegistry, weaponLook } from '../config/rules.js'
import '../core/exports.js'
var De = {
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
  Ie = {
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
function G(e, a) {
  let s = e.id === 'roll'
  return validateMove({
    ...e,
    ...De[e.id],
    ...Ie[a]?.[e.id],
    protection: s ? Be : void 0,
    begin(r, t, o) {
      ;(s || (t.immune = t.clock), e.begin(r, t, o), s && (t.action.length = 0.46))
    },
  })
}
function Ce(e, a) {
  return (s, r, t, o, n) => {
    if ((turnTowards(r, aimPoint(s, r), t * 26), (r.stride = null), hasMovement(o))) {
      let i = directionYaw(o),
        l = Math.abs(shortestAngleDelta(r.yaw, i)) < PI / 3 ? e.speed : e.speed * 0.82
      moveWithinArena(s, r, i, l * t * clamp(lengthXZ(o.x, o.z)))
    }
    n ? setAnimationClip(r, a.jump, (1 - n) * 0.86, !0) : advanceLoopingClip(r, a.idle, t)
  }
}
function Z(e, a, s, r) {
  return (
    (a.stride = null),
    (a.combo = 0),
    (a.action = {
      id: s,
      length: r,
      start: a.clock,
      last: 0,
      next: 0,
    }),
    e.emit(s, a, a.x, a.y + 0.05, a.z),
    a.action
  )
}
function $(e, a) {
  let s = a === 'roll',
    r = s ? 0.43 : 0.29
  return G({
    id: a,
    cooldown: s ? 1.05 : 0.74,
    shared: !0,
    begin(t, o, { input: n, air: i }) {
      let l = o.action
      l && equippedWeapon(t, o).moves.get(l.id).onEvade?.(t, o, l)
      let c = aimPoint(t, o),
        f = yawTo(o, c),
        p = Z(t, o, a, r + 0.1),
        d = hasMovement(n)
      ;((p.dir = d ? directionYaw(n) : f + (s ? PI : 0)),
        (p.reach = s ? 4.2 : d ? 5.8 : clamp(distanceXZ(o, c) - 1.85, 0, 6.7)))
      let y = (4 + Math.round((shortestAngleDelta(f, p.dir) * 2) / PI)) % 4
      p.clip = (i && e.evade ? e.evade : e[a])[y]
    },
    step(t, o, n, i) {
      let l = o.clock - n.start,
        c = smoothStep01(l / r)
      ;(moveWithinArena(t, o, n.dir, n.reach * (c - n.last)),
        (n.last = c),
        (o.dashing = l < r),
        turnTowards(o, aimPoint(t, o), i * 25),
        setAnimationClip(o, n.clip, l))
    },
  })
}
function Oe(e) {
  return validateMove({
    id: 'guard',
    name: '反击',
    role: '格挡反击',
    description: 'Parry an incoming strike and counterattack.',
    parry: me,
    perfect: 0.12,
    cooldown: 2.4,
    reserve: !0,
    shared: !0,
    begin(a, s, { air: r }) {
      let t = Z(a, s, 'guard', 0.56)
      t.clip = r && e.airGuard ? e.airGuard : e.guard
    },
    step(a, s, r, t) {
      ;(turnTowards(s, aimPoint(a, s), t * 29), setAnimationClip(s, r.clip, s.clock - r.start))
    },
  })
}
function je(e, a) {
  return validateMove({
    id: 'counter',
    reaction: !0,
    begin(s, r, { perfect: t }) {
      let o = aimPoint(s, r),
        n = Z(s, r, 'counter', 0.79)
      ;((n.dir = yawTo(r, o)),
        (n.reach = e.ranged ? -2.4 : clamp(distanceXZ(r, o) - 1.65, 0, 4.1)),
        (n.power = t ? 96 : 62))
    },
    step(s, r, t, o) {
      let n = r.clock - t.start,
        i = easeOutCubic(n / 0.34)
      ;(moveWithinArena(s, r, t.dir, t.reach * (i - t.last)),
        (t.last = i),
        turnTowards(r, aimPoint(s, r), o * 25),
        setAnimationClip(r, a.counter, n),
        !t.next &&
          n >= 0.35 &&
          (t.next++,
          landedStrike(s, r, t.power, e.range, 'heavy', 1.46, {
            weapon: e.id,
          })))
    },
  })
}
var Ue = 28,
  We = (e) => e + '_big'
function ee({ hit: e, airHit: a = e }, { landing: s, turnToTarget: r = !1 } = {}) {
  let t = We(e)
  return validateMove({
    id: 'hurt',
    reaction: !0,
    begin(o, n, { power: i }) {
      let l = n.action
      if (!l.knockback) return
      let c = n.air > n.clock || l.y > 0.06
      ;((l.clip = c ? a : i >= Ue ? t : e),
        (n.stride = null),
        (n.trail = 0),
        (n.dashing = !1),
        setAnimationClip(n, l.clip, 0))
    },
    step(o, n, i, l) {
      r && turnTowards(n, aimPoint(o, n), l * 26)
      let c = n.clock - i.start,
        f = 1 - c / i.length,
        d = n.air > n.clock ? square(f) : 1 - smoothStep01(c / (s ?? i.length))
      ;((n.y += i.y * d),
        moveWithinArena(o, n, n.yaw, -l * i.knockback * f),
        setAnimationClip(n, i.clip ?? e, c))
    },
  })
}
var oe = ['strike-1.mp3', 'strike-2.mp3', 'strike-3.mp3', 'strike-4.mp3'],
  re = 'aftershock.mp3',
  ct = [...oe, re],
  Le = [0.15, 0.17, 0.19, 0.39],
  Ae = 'armor_ring_2.mp3',
  te = ['block_1.mp3', 'block_2.mp3'],
  v = {
    name: 'sk_trinity_cut_3.mp3',
    offset: 0.038,
    gate: 0.075,
    level: 0.16,
  },
  ae = {
    name: 'bk_slam_3.mp3',
    gate: 0.29,
    level: 0.25,
  },
  Fe = {
    name: 'sk_trinity_split_1.mp3',
    gate: 0.14,
    level: 0.23,
  },
  He = {
    name: 'hit_hero_3.mp3',
    offset: 0.14,
    gate: 0.105,
    level: 0.26,
  },
  Je = {
    hammer: {
      pitch: 0.78,
      edge: ae,
      fracture: !0,
    },
    greatsword: {
      pitch: 0.84,
      edge: v,
      fracture: !0,
    },
    scythe: {
      pitch: 0.92,
      edge: v,
    },
    staff: {
      pitch: 0.88,
      edge: Fe,
      dive: !0,
    },
    nodachi: {
      pitch: 0.96,
      edge: v,
    },
    'sword-shield': {
      pitch: 1.02,
      edge: v,
    },
    'gun-sword': {
      pitch: 1.07,
      edge: v,
      shot: !0,
    },
    spear: {
      pitch: 1.14,
      edge: v,
    },
    'dual-swords': {
      pitch: 1.19,
      edge: v,
    },
    gunner: {
      pitch: 1.21,
      shot: !0,
    },
    bow: {
      pitch: 1.12,
      edge: He,
      dive: !0,
    },
  }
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
function ne(e, a, s = Ee) {
  let r = e === 'plate',
    t = Je[a] ?? {
      pitch: 1,
    },
    o = [...oe, 'depth']
  ;(t.edge && o.push(t.edge.name),
    t.dive && o.push(ae.name),
    (t.dive || t.fracture) && o.push(re),
    t.shot && o.push('pulse'),
    r && o.push(Ae, ...te))
  let n = {
      cues: o.map((p) => ({
        name: p,
      })),
    },
    i = 0,
    l = -1 / 0,
    c = -1 / 0
  function f(p, d, y) {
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
      let w = d.hand === 'left' ? -0.13 : 0.13
      ;(p.play({
        name: 'pulse',
        pan: w,
        level: y - c < 0.125 ? 0.14 : 0.27,
        rate: t.pitch,
        gate: 0.15,
      }),
        (c = y))
    }
    let se = d.impact
    if (!se) return
    let { side: Re, weight: h, armored: _, overhead: z } = se,
      T = d.kind === 'finish',
      P = !T && (d.kind === 'cut' || y - l < 0.32) && h < 0.71,
      M = P && y - l < 0.125
    l = y
    let R = T ? 3 : i % 3
    i++
    let D = Re * 0.1,
      I = (1.23 - 0.34 * h + (R - 1) * 0.035) * t.pitch,
      B = (0.37 + 0.26 * h) * (M ? 0.53 : P ? 0.76 : 1) * (_ ? 0.78 : 1)
    if (
      (p.play({
        name: oe[R],
        gate: M ? 0.095 : Le[R],
        rate: I,
        level: B,
        pan: D,
        contact: !0,
        impact: !0,
      }),
      r && (!M || a === 'fists'))
    ) {
      let w = _ ? te[i % te.length] : Ae
      p.play(
        {
          name: w,
          offset: _ ? 0 : 0.01,
          gate: _ ? 0.075 : 0.055 + 0.022 * h,
          level: B * (_ ? 0.49 : 0.33),
          rate: I * 1.08,
          pan: D,
          impact: !0,
        },
        0.009,
      )
    }
    if (z && t.dive)
      p.play(
        {
          ...ae,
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
          rate: I,
          pan: D,
          level: w.level * B * 1.6,
          impact: !0,
        },
        0.004,
      )
    }
    ;(!P &&
      h >= 0.42 &&
      p.play(
        {
          name: 'depth',
          rate: 1.15 - 0.34 * h,
          gate: 0.12 + 0.13 * h,
          level: h * (r ? 0.31 : 0.38),
          impact: !0,
        },
        0.012,
      ),
      T &&
        (z || t.fracture) &&
        p.play(
          {
            name: re,
            rate: z ? 0.96 : 0.84,
            level: 0.33,
            gate: 0.83,
          },
          0.086,
        ))
  }
  return {
    score: n,
    play: f,
    windup: s,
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
function x(e, a) {
  let { name: s, description: r, cooldown: t = 0, protection: o } = e.moves[a],
    n = {
      id: a,
      name: s,
      description: r,
      cooldown: t,
      protection: o,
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
function playable(e) {
  let { id: a, name: s, ranged: r = !1 } = e,
    t = be(e),
    o = xe(e, t),
    n = r ? 8.5 : 2.8
  return ye({
    id: a,
    name: s,
    ranged: r,
    impact: e.impact ?? Y,
    impactAudio: e.impactAudio ?? ((i) => ne(i, a)),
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
      run: o.gait.tracks[o.gait.sprint].clip,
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
      lateral: r,
    },
    motion: o,
    roam: Ce(e, t),
    airPose: (i, l, c) => setAnimationClip(i, t.double, c),
    victory: (i, l) => setAnimationClip(i, t.idle, l, !0),
    ultimate: X(e.moves.ult, r),
    frameUltimate: e.frameUltimate,
    demo: {
      gap: n,
      combo: {
        gap: n,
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
  })
}
function Ke(e) {
  let a = playable(e),
    { id: s, name: r, skills: t, ranged: o } = a,
    n = s === 'sword-shield',
    i = Me(e),
    l = Object.freeze({
      ...weaponLook('gun-sword'),
      shield: n,
      bladeShine: n || s === 'greatsword',
      gripBlend: !i.requiresGrips && s !== 'fists',
      poseGrip: !i.requiresGrips,
      offhand: i.requiresGrips,
      handGrips: !0,
      cold: o,
      warm: n,
    })
  ;(weaponRegistry.set(
    s,
    Object.freeze({
      id: s,
      name: r,
      skills: t,
      ranged: o,
      look: l,
      link: s,
      partner: 'nodachi',
      theme: null,
      deferred: !0,
      sheet: weaponRegistry.get('nodachi').sheet,
      lobby: null,
      secondJump: o ? 'Jump again to evade sideways.' : 'Jump again to vault toward the target.',
      effects: V,
    }),
  ),
    clipOverrides.set(s, i),
    ve(a))
}
function Ne() {
  let e = A.weapons.get('nodachi'),
    a = {
      begin(r, t, o) {
        let n = e.ultimate.begin(r, t, o)
        return (t.y > 0.15 && ((n.aerial = !0), (n.technique = O), (n.from.y -= E(0))), n)
      },
      advance(r, t, o, n, i) {
        let l = e.ultimate.advance(r, t, o, n, i)
        if (o.aerial) {
          let c = E(o.t)
          t.y += c
          for (let f of o.echoes) f.y += c
        }
        return l
      },
    },
    s = {
      name: 'Air Trinity',
      labClip: O,
      description: _e[O].description,
    }
  Pe(e, a, {
    airSkill: s,
  })
}
function Pe(e, a, s) {
  let { id: r } = e,
    t = validateMove({
      ...e.moves.get('ult'),
      ...s,
    }),
    o = new Map(e.moves).set('ult', t)
  for (let i of ['dash', 'roll']) o.set(i, G(e.moves.get(i), r))
  for (let [i, l] of Object.entries(Ve))
    o.has(i) &&
      o.set(
        i,
        validateMove({
          ...o.get(i),
          description: l,
        }),
      )
  o.set(
    'hurt',
    ee(e, {
      landing: 0.24,
      turnToTarget: r === 'gun-sword',
    }),
  )
  let n = Object.freeze(e.skills.map((i) => o.get(i.id)))
  ;(A.weapons.set(
    r,
    Object.freeze({
      ...e,
      moves: o,
      skills: n,
      ultimate: a,
      impact: Y,
      impactAudio: r === 'gunner' ? we : (i) => ne(i, r),
    }),
  ),
    weaponRegistry.set(
      r,
      Object.freeze({
        ...weaponRegistry.get(r),
        skills: n,
        effects: V,
      }),
    ))
}
function ze(e, a) {
  let s = A.weapons.get(e)
  s.ultimate.clip !== a.clip &&
    Pe(s, X(a, s.ranged, !0), {
      technique: a.skill.clip,
      description: a.description,
      airSkill: skillLabel(a.air),
    })
}
var Te = !1
function registerSoloClasses() {
  if (!Te) {
    ;(Ne(), ze('gunner', N), ze('gun-sword', Q))
    for (let e of ke) weaponRegistry.has(e.id) || Ke(e)
    for (let [e, a] of Object.entries(Se)) {
      let { air: s, gait: r } = j(e)
      for (let t of a)
        (!t.fullBody && (t.strafe || t.sidestep) && r.upper.add(t.clip),
          t.air && s.add(t.air.clip),
          (t.lift || t.poseHeight || t.fullBody) && s.add(t.clip))
    }
    ;(j('gunner').air.add(N.air.clip), j('gun-sword').air.add(Q.air.clip), (Te = !0))
  }
}
function enableSoloClasses(e) {
  ;(registerSoloClasses(), setClipSource(e))
}
export { enableSoloClasses, playable, registerSoloClasses }
