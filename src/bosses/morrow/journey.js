// 从出发到对决的阶段切换和输入响应。
/** @import * as LoadoutTypes from '../../core/loadout.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as CombatTypes from '../../../types/combat.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as PlatformTypes from '../../../types/platform.ts' */
import { skillShortcut } from '../../ui/skill-description.js'
import { seededRandom } from '../../core/random.ts'
import { resolveTraversalClips, Rs } from './mirror-panes.js'
import { boundTraversalValue, easeTraversalRange, setTraversalClip } from './traversal-math.js'
import { createNightmareCrossing, Is, _l, Ll, qp, Up } from './traversal.js'

var gr = 155,
  nn = [
    [-5, 60],
    [65, 128],
  ],
  gt = {
    from: 88,
    to: 105,
    inner: 1.06,
    outer: 3.4,
    flare: 6,
  },
  ba = 120,
  Hp = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) => t + (e - t) * n,
  Es = 2.65,
  dx = nn[0][1] - 6
function Dl(/** @type {number} */ t) {
  let e = Math.min(t - gt.from, gt.to - t)
  return Hp(2.56, gt.outer, boundTraversalValue(1 + e / gt.flare, 0, 1))
}
function px(/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) {
  return (
    e >= n &&
    Math.abs(t) <= Dl(e) &&
    (e < gt.from || e > gt.to || Math.abs(t) >= gt.inner) &&
    nn.some(([a, i]) => e >= a && e <= i)
  )
}
/** @returns {CrossingTypes.Runner} */
function $p(/** @type {LoadoutTypes.Weapon} */ weapon) {
  return {
    weapon,
    upper: null,
    x: 0,
    y: 0,
    z: 194,
    yaw: Math.PI,
    fallTime: 0,
    dashing: !1,
    clip: null,
    loop: !1,
    time: 0,
  }
}
/** @param {import('../../core/progress.ts').Tier} tier @param {CrossingTypes.Cue} n @param {import('../../core/loadout.ts').Weapon} primary @returns {CrossingTypes.Traverse} */
function Vp(tier = 'easy', /** @type {string | undefined} */ e, n = () => {}, primary = 'nodachi', i = 1, { autoRetry = !0 } = {}) {
  let player = $p(primary),
    traversal = resolveTraversalClips(primary),
    fighter = /** @type {CrossingTypes.Traverse} */ ({
      player,
      autoRetry,
      startChase() {
        tier !== 'hard' ||
          fighter.chasing ||
          fighter.stage !== 'run' ||
          fighter.d >= p + 5 ||
          ((fighter.active = fighter.chasing = !0), (fighter.flash = 0.18), n('rift'))
      },
      tier,
      primary,
      traversal,
      deaths: 0,
      step: Z,
      reset: (/** @type {boolean} */ Y) => {
        Y || !C
          ? ((C = null), L(p, void 0, null))
          : (L(C.d, C.shortcut, C), C.name === 'fall' && (A(), H(0, 0, !1)))
      },
      get done() {
        return fighter.stage === 'done'
      },
    })
  if (tier === 'nightmare') return createNightmareCrossing(fighter, e, n, i)
  let l = tier === 'hard' ? Up(fighter, n, R) : null,
    u = l ? _l : 9.4,
    f = traversal.launch === traversal.jump ? 0 : 0.39,
    d = traversal.dive === traversal.jump && traversal.plunge === traversal.jump,
    p = l ? -68 : 0,
    h = [l ? Ll : 6.25],
    m = l ? 1.42 : 1.87,
    /** @type {number} */ v,
    /** @type {number} */ x,
    /** @type {number} */ g,
    /** @type {number} */ y,
    /** @type {number} */ w,
    /** @type {number} */ M,
    /** @type {boolean} */ k,
    /** @type {boolean} */ z,
    /** @type {boolean} */ P,
    /** @type {number} */ b,
    /** @type {number} */ T,
    /** @type {CrossingTypes.Checkpoint | null} */ C = null
  /** @param {string} [E] */
  function S(/** @type {string} */ checkpoint, /** @type {number} */ J, E) {
    if (!l) return
    let /** @type {Record<string, number>} */ O = {
      crossing: 1,
      towers: 2,
      mirrors: 2,
      clash: 3,
      jump: 4,
      launch: 4,
      fall: 5,
    }
    ;(C && (O[C.name] ?? 0) >= (O[checkpoint] ?? 0)) ||
      ((C = {
        name: checkpoint,
        d: J,
        shortcut: E ?? fighter.route,
        route: fighter.route,
        approach: fighter.approach
          ? {
              ...fighter.approach,
            }
          : null,
      }),
      (fighter.checkpoint = checkpoint))
  }
  function _(/** @type {number} */ Y) {
    ;(l?.move(fighter.d, Y),
      (fighter.d = Y),
      (player.z = 194 - Y),
      (fighter.reveal = l
        ? Math.max(easeTraversalRange(Y, -62, -34) * 0.34, easeTraversalRange(fighter.shattered, 0, 1.56))
        : Math.max(easeTraversalRange(Y, 40, 47), easeTraversalRange(fighter.shattered, 0, 1.56))),
      (fighter.front = Math.max(fighter.front, Y - 2.2)),
      l && Y >= 91 && S('clash', 91))
  }
  /** @param {CrossingTypes.Checkpoint | null} [E] */
  function L(Y = p, /** @type {string | null | undefined} */ J, E) {
    ;(Object.assign(player, $p(primary)),
      Object.assign(fighter, {
        d: Y,
        span: +(Y >= nn[1][0]),
        clock: 0,
        stage: 'run',
        drop: 0,
        launch: 0,
        takeoff: null,
        stress: 0,
        wind: 0,
        retry: 0,
        chasing: !1,
        gate: null,
        gateReady: !1,
        through: -1,
        landed: -1,
        cut: null,
        action: null,
        shattered: Y > 40 ? 5 : -1,
        front: p - 5,
        air: null,
        flash: 0,
        active: !1,
        checkpoint: C?.name ?? null,
      }),
      (x = Y),
      (v = g = y = w = 0),
      (k = !1),
      (z = P = Y > 40),
      (M = -10),
      l?.reset(J, E),
      _(Y))
  }
  function A() {
    ;((fighter.stage = 'fall'),
      (fighter.active = !0),
      (fighter.front = gr),
      (fighter.wind = 0.44),
      (player.yaw = Math.PI),
      _(gr),
      n('fall'))
  }
  function R() {
    ;((fighter.stage = 'miss'),
      fighter.deaths++,
      (T = player.y),
      (fighter.rival = fighter.threat = null),
      (player.clip = player.upper = null),
      (player.dashing = !1),
      (fighter.air = fighter.action = fighter.cut = fighter.gate = null),
      (fighter.gateReady = !1),
      (fighter.wind = 0),
      n('miss'))
  }
  function F() {
    ;(l && S('launch', 116),
      (fighter.stage = 'launch'),
      (player.clip = traversal.launch),
      (player.loop = !1),
      (player.time = 0),
      (fighter.takeoff = fighter.d),
      (b = player.x),
      (fighter.air = fighter.action = fighter.cut = null),
      (fighter.stress = 0),
      (player.yaw = Math.PI),
      (player.dashing = !1),
      n('lift'))
  }
  function D(/** @type {number} */ Y, /** @type {number} */ J) {
    let E = (fighter.launch = Math.min(1, fighter.launch + Y / Es)),
      O = Es * E,
      U = gr - /** @type {number} */ (fighter.takeoff),
      q = ((194 - gr - 6.1) * 1.25) / u,
      Q = E + (1 - (q * Es) / U) * E * (1 - E)
    ;(_(/** @type {number} */ (fighter.takeoff) + U * Q),
      (fighter.front = Math.max(fighter.front, /** @type {number} */ (fighter.takeoff) + O * 15)),
      (fighter.wind = 0.45 + 0.47 * Math.sin(Math.PI * E)),
      (b = boundTraversalValue(b + J * Y * 3, -3.4, 3.4)),
      (player.x = b),
      (player.y = 48 * E * (1 - E)),
      O < f
        ? setTraversalClip(player, traversal, traversal.launch, O, !1)
        : O < 1.92 || traversal.dive === traversal.jump
          ? setTraversalClip(player, traversal, traversal.jump, O - f, !0)
          : setTraversalClip(player, traversal, traversal.dive, O - 1.92, !1),
      l?.chase(),
      E === 1 && A())
  }
  function I() {
    return l
      ? fighter.route === 'towers' && Is.find(([Y]) => fighter.d >= Y - 7 && fighter.d <= Y)
      : fighter.span === 0 && fighter.d >= dx && [nn[0][1], nn[1][0]]
  }
  function G(/** @type {number} */ Y, /** @type {number} */ J, /** @type {number} */ E, /** @type {boolean | undefined} */ O, /** @type {boolean | undefined} */ U, /** @type {boolean | undefined} */ q, /** @type {boolean | undefined} */ Q) {
    if (!fighter.active && !(J || E || O || U)) return
    ;((fighter.active = !0), fighter.shattered >= 0 && (fighter.shattered += Y))
    let crossing2 = I(),
      ne = q ? 7.69 : 4.45
    if (!fighter.air && (O || (crossing2 && U))) {
      if (fighter.d >= ba && O) return F()
      g = 0
      let boost = l && crossing2 === Is[1],
        duration = boost ? 1.87 : crossing2 ? (l ? 1.3 : U ? 0.76 : 1.02) : 0.88,
        Te = crossing2 ? Math.max(crossing2[1] + 1.4 - fighter.d, ne * duration) : -E * ne * duration
      ;((fighter.air = {
        time: 0,
        duration,
        velocity: Te / duration,
        dodge: !O,
        crossing: crossing2,
        boost,
      }),
        n(O ? 'jump' : 'dash'))
    } else !fighter.air && g <= 0 && U && ((g = 0.38), n('dash'))
    if (
      ((player.clip = null),
      (player.loop = !1),
      (player.dashing = g > 0 || !!fighter.air?.dodge),
      (player.x += J * Y * (fighter.air ? 4.45 : ne)),
      fighter.air)
    ) {
      let air = /** @type {CrossingTypes.Jump} */ (fighter.air)
      air.time += Y
      let we = Math.min(1, air.time / air.duration)
      if (air.boost && !air.spent) {
        if (U && air.time > 0.22) ((air.spent = air.time), /** @type {ReturnType<typeof Up>} */ (l).boost(), n('dash'), (fighter.flash = 0.31))
        else if (air.time > 1.38) return R()
      }
      ;(_(fighter.d + Y * (air.velocity - (air.crossing ? Math.max(0, E) * ne : 0))),
        (player.y = (air.boost ? 4.65 : air.dodge ? 0.82 : l && air.crossing ? 2.97 : 1.8) * 4 * we * (1 - we)),
        air.spent && (player.y += 1.27 * Math.sin((Math.PI * (air.time - air.spent)) / (air.duration - air.spent))),
        (player.yaw = Math.atan2(J, -air.velocity)))
      let Te = air.spent && air.time - air.spent < 0.53
      ;(Te && (player.dashing = !0),
        setTraversalClip(player, traversal, player.dashing ? traversal.airDash : traversal.jump, Te ? air.time - /** @type {number} */ (air.spent) : air.time, !player.dashing),
        we === 1 && ((fighter.air = null), (fighter.flash = 0.36)))
    } else {
      let re = g > 0 && !J && !E ? -1 : E
      ;(_(fighter.d - re * Y * (g > 0 ? 12 : ne)),
        (J || re) && (player.yaw = Math.atan2(J, re)),
        g > 0 && ((player.clip = traversal.dash), (player.time = 0.38 - g), (g -= Y)))
    }
    if ((fighter.chasing && ((fighter.front += Y * 3.6), fighter.d >= -12 && (fighter.chasing = !1)), !fighter.air)) {
      if (
        l
          ? fighter.d < fighter.front || (fighter.d > 89 && fighter.d < 109 && Math.abs(player.x) > fighter.radius) || !qp(player.x, fighter.d)
          : !px(player.x, fighter.d, fighter.front)
      )
        return R()
      fighter.span = +(fighter.d >= nn[1][0])
    }
    ;(!l && !z && fighter.d >= 24 && ((z = !0), n('pass')),
      !l && !P && fighter.d >= 40 && ((P = !0), (fighter.shattered = 0), n('rift')))
    let X = I() || fighter.d >= ba
    if (
      ((fighter.action = !fighter.air && X ? 'jump' : null),
      (fighter.wind = 0.34 * fighter.reveal + (q && E < 0 ? 0.15 : 0)),
      fighter.d >= x + 0.16 || fighter.d < p + 5 || fighter.air?.crossing ? ((v = 0), (x = fighter.d)) : (v += Y),
      (fighter.stress = v / (fighter.action ? 3.8 : 2.35)),
      fighter.chasing && (fighter.stress = boundTraversalValue(1 - (fighter.d - fighter.front) / 3, 0, 1)),
      fighter.stress >= 1)
    )
      return R()
    l && (l.run(Y, Q, ne), fighter.stage === 'clash' && ((v = g = 0), (x = fighter.d)))
  }
  /** @param {boolean} [O] @param {boolean} [U] */
  function H(/** @type {number} */ Y, /** @type {number} */ J, /** @type {boolean | undefined} */ E, O, U) {
    y += Y
    let q = Math.min(1, y / u),
      Q = h[w] - y,
      he = Q <= m && Q >= 0
    if ((he && !k && ((k = !0), n('gate')), he && E && (!l || Math.abs(player.x) <= 1.52)))
      ((M = y), (k = !1), w++, n('through'))
    else if (Q < 0) return R()
    ;((fighter.through = y - M < 0.9 ? y - M : -1),
      (fighter.gateReady = k && (!l || Math.abs(player.x) <= 1.52)),
      (fighter.action = k ? 'dash' : null))
    let ne = l ? y > 5.4 && w === 0 : Q < 2.76
    ;((fighter.gate = fighter.through >= 0 ? -18 * fighter.through : ne ? (l ? 7.7 : 16) * Q : null),
      (fighter.drop = 135 * (q + (0.25 * Math.sin(Math.PI * 2 * q)) / (Math.PI * 2))),
      (fighter.wind = (0.47 + 0.53 * easeTraversalRange(q, 0, 0.31)) * (k ? 0.47 : 1)),
      (player.yaw = Math.PI),
      l && w
        ? (player.x *= Math.exp(-Y * 11))
        : (player.x = boundTraversalValue(player.x + J * Y * 4, -3.4, 3.4) * (l ? 1 : 1 - easeTraversalRange(q, 0.86, 0.998))),
      (player.z = Hp(194 - gr, 6.1, fighter.drop / 135)),
      (player.y = 0),
      (player.dashing = fighter.through >= 0 && fighter.through < 0.44))
    let X = q < 0.18 || q > 0.88 ? traversal.plunge : traversal.jump,
      re = d ? Es - f + y : y
    ;(setTraversalClip(player, traversal, player.dashing ? traversal.airDash : X, player.dashing ? fighter.through : re, !player.dashing),
      l?.aerial(y, J, O, U, E),
      q === 1 &&
        (l && ((player.x = 0), l.land()),
        (fighter.stage = 'land'),
        (fighter.landed = 0),
        (fighter.wind = 0),
        (fighter.flash = 1),
        (player.clip = traversal.land),
        (player.loop = !1),
        (player.time = traversal.landTime),
        n('land')))
  }
  function Z(/** @type {number} */ Y, /** @type {CrossingTypes.Input} */ J = {}) {
    let { x: E = 0, z: O = 0, jump, dodge, sprint, attack, guard } = J
    for (; Y > 0;) {
      let X = Math.min(Y, 0.016666666666666666)
      if (((player.upper = null), (fighter.clock += X), (fighter.flash = Math.max(0, fighter.flash - X * 1.75)), fighter.stage === 'run'))
        G(X, E, O, jump, dodge, sprint, guard)
      else if (fighter.stage === 'clash') /** @type {ReturnType<typeof Up>} */ (l).clash(X, E, guard, dodge)
      else if (fighter.stage === 'launch') D(X, E)
      else if (fighter.stage === 'fall') H(X, E, dodge, attack, guard)
      else if (fighter.stage === 'land')
        ((fighter.landed += X),
          l?.land(),
          (player.time = traversal.landTime + fighter.landed),
          fighter.landed > 0.95 && (player.clip = null),
          fighter.landed > 2.25 && (fighter.stage = 'done'))
      else if (fighter.stage === 'miss') {
        if (!fighter.autoRetry && fighter.retry >= 1.15) return
        if (
          ((fighter.retry += X),
          fighter.drop || (fighter.front += X * 7),
          (player.y = T - 9 * fighter.retry * fighter.retry),
          (player.fallTime = fighter.retry),
          fighter.retry >= 1.45)
        ) {
          fighter.reset(!1)
          return
        }
      }
      ;((jump = dodge = attack = guard = !1), (Y -= X))
    }
  }
  let /** @type {Record<string, number>} */ N = {
      crossing: -14,
      towers: 12,
      mirrors: 12,
      clash: 91,
      jump: 116,
      fall: gr,
    },
    B = l ? (Object.hasOwn(N, /** @type {string} */ (e)) ? N[/** @type {string} */ (e)] : p) : e === 'crossing' ? 50 : e === 'jump' ? 116 : 0
  return (L(B, e), l && Object.hasOwn(N, /** @type {string} */ (e)) && S(/** @type {string} */ (e), B, e), e === 'fall' && (A(), H(0, 0, !1)), fighter)
}
var /** @type {Record<string, string>} */ Ws = {
    leap: 'Leap',
    jump: 'Jump',
    dash: '冲刺',
    guard: '反击',
    attack: '斩击',
    left: 'Steer',
    right: 'Steer',
    skip: 'Skip',
  },
  /** @type {Record<string, string>} */ Np = {
    left: '\u25C0',
    right: '\u25B6',
  }
function Yp(/** @type {CrossingTypes.Traverse} */ fighter, /** @type {BoundariesTypes.KeyBindings} */ e, /** @type {CrossingTypes.ButtonName} */ n) {
  if (!fighter || fighter.stage === 'miss' || !Ws[/** @type {string} */ (fighter.action)]) return null
  let action = fighter.action === 'jump' && fighter.d >= ba ? 'leap' : /** @type {string} */ (fighter.action),
    i = action === 'leap' || action === 'skip' ? 'jump' : action,
    r = (n && Np[i]) || n?.(i) || skillShortcut(e, i)[0]
  return {
    action,
    id: i,
    key: r,
    label: Ws[action],
  }
}
function battlePrompt(/** @type {CrossingTypes.PromptState} */ t, /** @type {BoundariesTypes.KeyBindings} */ e, /** @type {CrossingTypes.ButtonName} */ n) {
  let { aerial, blades } = t.foe.mind,
    unit = t.unit,
    theft = blades?.theft
  return theft && !theft.broken && !theft.next && theft.at - /** @type {{time:number}} */ (blades).time <= t.combat.rules.parryWindow + t.combat.tick
    ? {
        action: 'guard',
        id: 'guard',
        key: n?.('guard') || skillShortcut(e, 'guard')[0],
        label: Ws.guard,
      }
    : aerial &&
        !aerial.gravity &&
        aerial.frame >= aerial.lock &&
        aerial.frame < aerial.strike &&
        !aerial.contact &&
        unit &&
        Math.hypot(unit.x - aerial.mark.x, unit.z - aerial.mark.z) <= aerial.mark.radius
      ? {
          action: 'attack',
          id: 'attack',
          key: n?.('attack') || skillShortcut(e, 'attack')[0],
          label: Ws.attack,
        }
      : Rs(aerial)
        ? {
            action: 'escape',
            id: 'jump',
            key: n?.('jump') || skillShortcut(e, 'jump')[0],
            label: 'Escape',
          }
        : null
}
function Kp(/** @type {HTMLButtonElement} */ t, /** @type {CrossingTypes.Prompt | null} */ fighter) {
  if (((t.hidden = !fighter), !fighter || (t.dataset.action === fighter.action && t.dataset.key === fighter.key))) return
  // The early return above covers a missing prompt.
  ;((t.dataset.action = /** @type {CrossingTypes.Prompt} */ (fighter).action),
    (t.dataset.key = /** @type {CrossingTypes.Prompt} */ (fighter).key ?? ''),
    Np[/** @type {CrossingTypes.Prompt} */ (fighter).id] ? delete t.dataset.skill : (t.dataset.skill = /** @type {CrossingTypes.Prompt} */ (fighter).id))
  let [n, a] = /** @type {HTMLCollectionOf<HTMLElement>} */ (t.children)
  ;((n.hidden = !/** @type {CrossingTypes.Prompt} */ (fighter).key), (n.textContent = /** @type {CrossingTypes.Prompt} */ (fighter).key ?? ''), (a.textContent = /** @type {CrossingTypes.Prompt} */ (fighter).label))
}
function Zp() {
  let map = new Map(),
    e = 0
  function n() {
    for (let a of map.keys()) map.set(a, -1 / 0)
  }
  return {
    reset() {
      ;(map.clear(), (e = 0))
    },
    read(/** @type {CombatTypes.FrameInput} */ a, /** @type {CrossingTypes.Traverse} */ fighter) {
      let r = fighter.stage === 'run'
      if (((!r || fighter.clock < e) && n(), (e = fighter.clock), !a?.skills)) return a
      let o = (/** @type {string} */ u) => /** @type {NonNullable<typeof a.skills>} */ (a.skills).some((skill) => skill.action === u),
        s = {
          ...a,
          jump: o('jump'),
          guard: o('guard'),
          attack: o('attack'),
        },
        c = r ? fighter.action === 'dash' : fighter.stage !== 'rise' || fighter.action === 'skip',
        dodge = !1
      for (let { key, action, up: d, cancel } of a.skills)
        if (
          (action === 'dash' && (c ? ((dodge = !0), map.set(key, -1 / 0)) : map.set(key, r ? fighter.clock : -1 / 0)),
          action === 'roll' && (dodge = !0),
          d && map.has(key))
        ) {
          let h = fighter.clock - map.get(key)
          ;(r && !cancel && h >= 0 && h < 0.16 && (dodge = !0), map.delete(key))
        }
      return {
        ...s,
        dodge,
        sprint: r && map.size > 0,
      }
    },
  }
}
var /** @type {Record<string,[number,string][]>} */ hx = {
  'hard-opening': [
    [0, 'Heh...'],
    [2.4, 'You came back.'],
    [4.32, 'I gave you my word.'],
    [6.56, 'Look up.'],
    [8.68, 'Every mirror in this hall bears witness.'],
    [11.65, 'Give them something to remember.'],
    [13.98, 'Run.'],
    [15.35, ''],
  ],
  'hard-ending': [
    [0, 'Heh...'],
    [2.77, 'Look at them.'],
    [4.14, 'Every one of them knew what you would do.'],
    [7.2, 'And then you chose differently.'],
    [9.7, ''],
    [10.61, 'That will be all.'],
    [11.99, 'The next trial is mine alone.'],
    [14.77, 'You have my full attention.'],
    [17.6, ''],
  ],
  'hard-ending-gaze': [
    [0, 'Heh...'],
    [2.05, 'Look at them.'],
    [3.43, 'Every eye in this hall was on you.'],
    [6.53, 'You held their gaze.'],
    [8.52, ''],
    [9.57, 'That will be all.'],
    [10.94, 'The next trial is mine alone.'],
    [13.57, 'You have my full attention.'],
    [16.58, ''],
  ],
  'nightmare-opening': [
    [0, 'Heh...'],
    [2.86, 'You accepted.'],
    [4.37, 'Good.'],
    [5.42, 'I sent the witnesses away.'],
    [7.41, ''],
    [8.48, 'Come closer.'],
    [9.73, 'I want to see the instant you decide.'],
    [12.9, 'Before even your shadow knows.'],
    [15.62, ''],
  ],
  'nightmare-ending': [
    [0, 'Heh...'],
    [2.45, 'All this time, you thought those mirrors were for me.'],
    [6.66, 'Look beside you.'],
    [8.13, 'I gave you my attention.'],
    [10.21, 'My strength remains my own.'],
    [12.61, ''],
    [13.49, 'Your trials are over.'],
    [15.4, "We'll meet again."],
    [16.93, 'Next time...'],
    [18.31, 'bring them all.'],
    [20.43, ''],
  ],
}
function Gs(/** @type {string} */ t, /** @type {number} */ e) {
  return hx[t].findLast(([n]) => n <= e)?.[1] ?? ''
}
var mx = {
  'hard-opening': 0.035,
  'nightmare-opening': 0.046,
  'hard-ending': 0.093,
  'hard-ending-gaze': 0.085,
  'nightmare-ending': 0.081,
}
function Os(/** @type {PresentationTypes.Mixer} */ t) {
  let /** @type {Map<string, AudioBuffer | null>} */ map = new Map(),
    /** @type {Map<AudioBufferSourceNode, AudioParam>} */ map2 = new Map(),
    /** @type {Set<string>} */ set = new Set()
  function i(/** @type {string} */ f) {
    if (map.has(f) || !t.audible) return
    let d = '/app/motions/audio/morrow/' + f + '.mp3'
    ;(map.set(f, null),
      set.add(d),
      t.sampleFile(d).then(
        (p) => {
          p ? map.set(f, p) : map.delete(f)
        },
        () => {
          map.delete(f)
        },
      ))
  }
  function r(/** @type {string} */ f) {
    ;(t.speech && t.levels.voices && i(f), t.levels.music && i(f.replace('-gaze', '') + '-score'))
  }
  function o() {
    for (let [f, d] of map2) {
      if (!t.voices.delete(f)) continue
      let currentTime = /** @type {AudioContext} */ (t.ctx).currentTime
      ;(d.cancelScheduledValues(currentTime), d.setTargetAtTime(0, currentTime, 0.015), f.stop(currentTime + 0.09))
    }
    ;(map2.clear(), set2.clear())
  }
  let /** @type {Set<string>} */ set2 = new Set()
  function c(/** @type {string} */ f, /** @type {AudioNode} */ d, /** @type {number} */ p, /** @type {number} */ h, /** @type {number} */ m) {
    let buffer = map.get(f)
    if (!buffer || set2.has(f) || t.voices.size >= 22) return
    let x = Math.min(buffer.duration, m)
    if (h >= x) return
    let { ctx, voices } = /** @type {PresentationTypes.Mixer & {ctx: AudioContext}} */ (t),
      bufferSource = ctx.createBufferSource(),
      gain = ctx.createGain(),
      currentTime = ctx.currentTime,
      z = x - h,
      P = Math.min(0.035, z * 0.35),
      b = Math.min(0.32, Math.max(0.015, z - P)),
      T = currentTime + Math.max(P, z - b)
    ;((bufferSource.buffer = buffer),
      bufferSource.connect(gain),
      gain.connect(d),
      gain.gain.setValueAtTime(0, currentTime),
      gain.gain.linearRampToValueAtTime(p, currentTime + P),
      gain.gain.setValueAtTime(p, T),
      gain.gain.linearRampToValueAtTime(0, currentTime + z),
      (bufferSource.onended = () => {
        ;(voices.delete(bufferSource), map2.delete(bufferSource))
      }),
      set2.add(f),
      map2.set(bufferSource, gain.gain),
      voices.add(bufferSource),
      bufferSource.start(currentTime, h, z))
  }
  function l(/** @type {string} */ f, /** @type {number} */ d, /** @type {boolean} */ p, h = 1 / 0) {
    if (!p || !t.audible || d >= h) return o()
    ;(r(f),
      !(d < 0) &&
        (t.speech && t.levels.voices && c(f, /** @type {GainNode} */ (t.dialogue), 0.96 , d, h),
        t.levels.music && c(f.replace('-gaze', '') + '-score', /** @type {GainNode} */ (t.music), mx[/** @type {keyof typeof mx} */ (f)], d, h)))
  }
  function u() {
    if ((o(), map.clear(), t.samples)) for (let f of set) t.samples.delete(f)
    set.clear()
  }
  return {
    prepare: r,
    update: l,
    silence: o,
    dispose: u,
  }
}
var Sn = 6.9,
  Vn = 1.7475
function Jp(t = 24) {
  let scale = t / 24,
    a = (/** @type {number} */ l) => 4.2 + l * scale,
    i = a(14.4),
    r = Math.max(a(20.88) + 1.15, a(24) - 1.97),
    walkAt = r + 1.22,
    cross = walkAt + Sn / Vn,
    seal = cross + 2.1
  return {
    scale,
    voiceAt: 4.2,
    open: i,
    turnAt: r,
    walkAt,
    cross,
    seal,
    end: seal + 5.6,
  }
}
var Bl = ['/app/motions/audio/morrow/easy-ending.mp3', '/app/motions/audio/morrow/easy-score.mp3'],
  Qp = () => new Promise((t) => setTimeout(t, 0))
async function jp(/** @type {PresentationTypes.Mixer} */ t) {
  let [combined, n] = await Promise.all(Bl.map((y) => t.sampleFile(y)))
  if (!combined) return {}
  if (!n || combined.sampleRate !== n.sampleRate || Math.abs(combined.duration - n.duration) > 0.05)
    return {
      combined,
    }
  let { length, sampleRate } = combined,
    buffer = /** @type {AudioContext} */ (t.ctx).createBuffer(1, length, sampleRate),
    buffer2 = /** @type {AudioContext} */ (t.ctx).createBuffer(2, length, sampleRate),
    channelData = combined.getChannelData(0),
    channelData2 = n.getChannelData(0),
    channelData3 = n.getChannelData(n.numberOfChannels - 1),
    channelData4 = buffer.getChannelData(0),
    f = buffer2.getChannelData(0),
    d = buffer2.getChannelData(1),
    p = 10 ** (-13 / 20),
    h = 10 ** (-3 / 20),
    m = 20.6 * sampleRate,
    v = 21.4 * sampleRate,
    x = n.length,
    g = 65536
  for (let y = 0; y < length; y += g) {
    let w = Math.min(length, y + g)
    for (let index = y; index < w; index++) {
      let k = index < m ? p : index >= v ? h : p * 10 ** ((0.5 * (index - m)) / (v - m))
      if (index < x) {
        let z = channelData2[index] * k,
          P = channelData3[index] * k
        ;((f[index] = z), (d[index] = P), (channelData4[index] = channelData[index] - (z + P) * 0.5))
      } else channelData4[index] = channelData[index]
    }
    w < length && (await Qp())
  }
  return (
    t.clips && t.levels?.effects && !t.clips.get('morrow_seal')?.[0] && (await vx(t)),
    {
      voice: buffer,
      music: buffer2,
    }
  )
}
var vo = 1.16
function Il(/** @type {Float32Array} */ t, /** @type {number} */ e, /** @type {() => number} */ n) {
  let a = 0,
    i = 0
  for (let index = 0; index < t.length; index++) {
    let o = index / e - vo,
      s = 2 * n() - 1
    ;((a += 0.042 * (s - a)), (i += 0.27 * (s - i)))
    let c = (2 * a + 0.18 * i) * Math.max(0, 1 + o / vo) ** 2,
      angle = 2 * Math.PI * (44 * o + 2.8 * (1 - Math.exp(-Math.max(0, o) * 32))),
      u = (0.9 * Math.sin(angle) + a * 4) * Math.exp(-6 * o),
      f = 0.18 * a * Math.exp(-2.9 * o)
    t[index] = Math.tanh(o < 0 ? c : u + f)
  }
}
async function vx(/** @type {PresentationTypes.Mixer} */ t) {
  let e = 'morrow_seal',
    n = t.clips.get(e)?.[0]
  if (n) return n
  let a = 24e3,
    buffer = /** @type {AudioContext} */ (t.ctx).createBuffer(2, Math.round(a * (vo + 2.2)), a),
    r = seededRandom(18791)
  return (Il(buffer.getChannelData(0), a, r), await Qp(), Il(buffer.getChannelData(1), a, r), t.clips.set(e, [buffer]), buffer)
}
function gx(/** @type {PresentationTypes.Mixer} */ t) {
  if (!t.levels.effects) return
  let e = 'morrow_seal',
    n = t.clips.get(e)?.[0]
  if (n) return n
  let a = 24e3,
    buffer = /** @type {AudioContext} */ (t.ctx).createBuffer(2, Math.round(a * (vo + 2.2)), a),
    r = seededRandom(18791)
  for (let index = 0; index < 2; index++) Il(buffer.getChannelData(index), a, r)
  return (t.clips.set(e, [buffer]), buffer)
}
var xx = () => {}
function eh(/** @type {PresentationTypes.Mixer} */ t, /** @type {number} */ e, /** @type {PresentationTypes.EndingTiming} */ n, /** @type {PresentationTypes.EndingTrack} */ { voice, music, combined }) {
  if (!t.audible || e >= n.end) return xx
  let o = gx(t),
    { ctx, voices } = /** @type {PresentationTypes.Mixer & {ctx: AudioContext}} */ (t),
    currentTime = ctx.currentTime,
    /** @type {{source:AudioBufferSourceNode; gain: AudioParam}[]} */ u = []
  function f(/** @type {AudioBuffer | null | undefined} */ buffer, /** @type {AudioNode} */ p, /** @type {number} */ h, /** @type {number} */ m) {
    if (!buffer || voices.size >= 22 || e >= m + buffer.duration) return
    let bufferSource = ctx.createBufferSource(),
      gain = ctx.createGain()
    ;((bufferSource.buffer = buffer), bufferSource.connect(gain), gain.connect(p))
    let g = Math.max(0, e - m)
    ;((gain.gain.value = g ? 0 : h),
      g && gain.gain.setTargetAtTime(h, currentTime, 0.003),
      voices.add(bufferSource),
      (bufferSource.onended = () => voices.delete(bufferSource)),
      bufferSource.start(currentTime + Math.max(0, m - e), g),
      u.push({
        source: bufferSource,
        gain: gain.gain,
      }))
  }
  return (
    t.speech && t.levels.voices && f(voice ?? (t.levels.music ? combined : null), /** @type {GainNode} */ (t.dialogue), 0.95, n.voiceAt),
    t.levels.music && f(music, /** @type {GainNode} */ (t.music), 0.475, n.voiceAt),
    f(o, /** @type {GainNode} */ (t.effects), 0.29, n.seal - vo),
    () => {
      for (let { source, gain } of u) {
        if (!voices.delete(source)) continue
        let currentTime2 = ctx.currentTime
        ;(gain.cancelScheduledValues?.(currentTime2), gain.setTargetAtTime(0, currentTime2, 0.004), source.stop(currentTime2 + 0.025))
      }
    }
  )
}
var /** @type {{easy?: never; hard:number; nightmare:number}} */ El = {
    hard: 17.8,
    nightmare: 16.5,
  },
  Wl = 262,
  xo = {
    hard: 0.418,
    nightmare: 0.657,
  },
  xr = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) => t + (e - t) * n
function th(/** @type {CrossingTypes.Traverse} */ action, /** @type {number} */ e) {
  let n = action.tier === 'hard'
  return action.stage !== 'run' || action.deaths || !El[action.tier]
    ? {}
    : !n && e >= El.nightmare && action.beat === 'arrival'
      ? {
          z: -1,
        }
      : e < 1 && action.player.z > (n ? Wl : 11.6) - 0.76
        ? {
            z: -0.34,
          }
        : {}
}
function wx(/** @type {CrossingTypes.Traverse} */ t, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ time, /** @type {boolean} */ i) {
  let r = Math.max(e, easeTraversalRange(n, 0, 15)),
    opacity = easeTraversalRange(r, 0.18, 0.26) * (1 - easeTraversalRange(r, 0.81, 0.91)),
    rival = t.rival
  return i && rival
    ? {
        ...rival,
        opacity: Math.max(rival.opacity, opacity),
      }
    : r >= 0.91 && rival
      ? {
          ...rival,
          opacity: rival.opacity * easeTraversalRange(r, 0.91, 1),
        }
      : {
          x: -2.35,
          y: -5.25,
          z: Wl - 35 + Vn * time,
          yaw: 0,
          clip: 'walk_combat_loop_f_0',
          time,
          loop: !0,
          inverted: !0,
          opacity,
        }
}
 /** @returns {CrossingTypes.Opening | null} */
function ah(/** @type {CrossingTypes.Traverse} */ t, /** @type {number} */ e, duration = El[t.tier], reduced = !1) {
  let { tier, player, beat, t: s } = t,
    c = tier === 'hard',
    l = beat === 'rise'
  if (
    !duration ||
    t.deaths ||
    (c ? t.stage !== 'run' || t.route || t.d >= -35 : tier !== 'nightmare' || !(beat === 'arrival' || l))
  )
    return (t.opening = null)
  let progress = boundTraversalValue(e / duration, 0, 1),
    f = c ? t.d - -68 : 11.6 - Math.hypot(player.x, player.z),
    magnitude = Math.hypot(player.x, (c ? Wl : 11.6) - player.z),
    movedRelease = !!(t.opening?.movedRelease || magnitude > 1.08 || t.air || player.dashing),
    release = !!(t.opening?.release || movedRelease),
    cut = release && !t.opening?.release,
    fast = !!t.opening?.fast || f > (c ? 4 : 1.35) || l,
    x = c ? easeTraversalRange(f, 12, 23) : l ? easeTraversalRange(s, 0.11, 0.72) : 0,
    fade = (c ? 1 - easeTraversalRange(progress, 0.88, 1) : 1) * (1 - x),
    done2 = (c && progress >= 1) || x >= 1,
    w = Math.max(progress, easeTraversalRange(f, 0, 10)),
    look = c ? easeTraversalRange(w, 0.349, 0.384) * (1 - easeTraversalRange(w, 0.422, 0.536)) : 0,
    witness = c ? easeTraversalRange(w, 0.49, 0.649) : 0,
    shadow = c ? 0 : easeTraversalRange(progress, 0.763, 0.823) * (1 - easeTraversalRange(progress, 0.881, 0.936)) * (1 - +release),
    started = t.active ? (t.opening?.started ?? t.clock - e) : void 0,
    b = started == null ? 0 : t.clock - started,
    onPath = t.opening?.onPath || (release && progress < 0.18),
    position = c
      ? wx(t, progress, f, b, onPath)
      : {
          x: 0,
          y: 0,
          z: 0,
          yaw: 0,
          clip: 'idle_combat',
          time: t.clock,
          loop: !0,
          opacity: l ? 1 - easeTraversalRange(s, 0.61, 0.72) : 1,
        }
  return (
    c && !done2 && (t.rival = position),
    (t.opening = {
      tier,
      opening: !0,
      time: e,
      base: e,
      duration,
      progress,
      reduced,
      done: done2,
      fade,
      fast,
      started,
      onPath,
      release,
      movedRelease,
      cut,
      view: t.opening?.view,
      look,
      witness,
      shadow,
      x: position.x,
      z: position.z,
      yaw: position.yaw,
      hero: player,
      boss: position,
    })
  )
}
function go(/** @type {PresentationTypes.Direction} */ position, /** @type {PresentationTypes.Direction} */ position2, /** @type {number} */ n) {
  return {
    x: xr(position.x, position2.x, n),
    y: xr(position.y, position2.y, n),
    z: xr(position.z, position2.z, n),
    distance: xr(position.distance, position2.distance, n),
    pitch: xr(position.pitch, position2.pitch, n),
    yaw: xr(position.yaw, position2.yaw, n),
  }
}
function yx(/** @type {CrossingTypes.Opening} */ { progress, hero, boss: boss2 }) {
  let a = easeTraversalRange(progress, 0.015, 0.24),
    i = easeTraversalRange(progress, 0.24, 0.37),
    r = {
      x: hero.x,
      y: -2.18 + 0.43 * a - 0.7 * i,
      z: hero.z,
      distance: 2.54 + 1.62 * a - 1.73 * i,
      pitch: 0.81 + 0.052 * i,
      yaw: 2.23 + 0.83 * easeTraversalRange(progress, 0, 0.38),
    }
  if (progress < xo.hard) return r
  let o = easeTraversalRange(progress, xo.hard, 0.548),
    s = {
      x: boss2.x + 0.03,
      y: 2.78 - 0.31 * o,
      z: boss2.z,
      distance: 2.43 + 1.39 * o,
      pitch: -0.184 - 0.09 * o,
      yaw: -0.09 - 0.38 * o,
    },
    c = {
      x: hero.x - 0.53,
      y: hero.y + 0.55,
      z: hero.z - 4.6,
      distance: 8.85,
      pitch: 0.056,
      yaw: -0.293,
    }
  return go(s, c, easeTraversalRange(progress, 0.522, 0.651))
}
function kx(/** @type {CrossingTypes.Opening} */ { progress, hero }) {
  let n = {
      x: 0,
      y: 5.18,
      z: -21,
      distance: 16.7,
      pitch: -0.115,
      yaw: 0,
    },
    a = {
      x: 0.12,
      y: -0.37,
      z: 0,
      distance: 6.3,
      pitch: -0.033,
      yaw: -0.05,
    },
    i = {
      x: -0.13,
      y: 0.44,
      z: 0,
      distance: 2.26,
      pitch: -0.135,
      yaw: -0.26,
    },
    r = go(n, a, easeTraversalRange(progress, 0.045, 0.305))
  if (progress < xo.nightmare) return go(r, i, easeTraversalRange(progress, 0.308, 0.633))
  let o = easeTraversalRange(progress, xo.nightmare, 0.845),
    s = {
      x: hero.x,
      y: -1.88 + 0.14 * o,
      z: hero.z - 0.43,
      distance: 4.74 - 0.23 * o,
      pitch: 0.53 - 0.08 * o,
      yaw: 1.68 - 0.4 * o,
    },
    c = {
      x: hero.x - 0.55,
      y: hero.y + 0.37,
      z: hero.z - 1.87,
      distance: 6.95,
      pitch: -0.069,
      yaw: 0.11,
    }
  return go(s, c, easeTraversalRange(progress, 0.835, 0.957))
}
function nh(/** @type {PlatformTypes.BattleCamera} */ t, /** @type {CrossingTypes.Traverse} */ e, /** @type {CrossingTypes.Opening | null | undefined} */ n, /** @type {number} */ a) {
  if (!n || n.done || n.reduced) return !1
  let { hero, progress } = n,
    { look } = t,
    { yaw, pitch, distance } = look,
    u = (n.view ??= {
      yaw,
      pitch,
      distance,
      releaseBlend: 0,
      manual: !1,
      released: !1,
    })
  if (progress >= 1) return !1
  if (n.movedRelease || (n.release && !u.manual))
    return (
      (n.release = !0),
      u.released || ((u.released = !0), (t.boom = distance * (t.camera.aspect < 1 ? 1.18 : 1)), (t.focus = hero.y)),
      !1
    )
  if (
    ((Math.hypot(yaw - u.yaw, pitch - u.pitch) > 0.28 || Math.abs(distance - u.distance) > 0.45) &&
      ((n.release = !0), (u.manual = !0)),
    u.manual &&
      ((u.releaseBlend = Math.min(1, (u.releaseBlend ?? 0) + (a > 0 ? a / 0.35 : 0))), u.releaseBlend >= 1))
  )
    return (
      u.released || ((u.released = !0), (t.boom = distance * (t.camera.aspect < 1 ? 1.18 : 1)), (t.focus = hero.y)),
      !1
    )
  let d = {
      x: hero.x,
      y: hero.y,
      z: hero.z,
      yaw,
      pitch,
      distance,
    },
    p = n.tier === 'hard',
    h = p ? yx(n) : kx(n),
    m = n.directing ? easeTraversalRange(progress, 0.67, 0.782) : easeTraversalRange(progress, 0.777, 0.931),
    v = Math.max(p ? m : easeTraversalRange(progress, 0.902, 0.999), easeTraversalRange(u.releaseBlend ?? 0, 0, 1)),
    x = go(h, d, v)
  ;((look.yaw = x.yaw), (look.pitch = x.pitch), (look.distance = x.distance))
  let g = xo[/** @type {keyof typeof xo} */ (n.tier)]
  return (
    (u.last == null || (u.last < g && progress >= g)) &&
      ((t.boom = x.distance * (t.camera.aspect < 1 ? 1.18 : 1)), (t.focus = x.y)),
    (u.last = progress),
    t.follow(
      {
        hero: x,
        boss: x,
        events: [],
        lock: null,
        visualTime: e.clock,
      },
      a,
    ),
    Object.assign(look, {
      yaw,
      pitch,
      distance,
    }),
    !0
  )
}
function rh(/** @type {PresentationTypes.Mixer} */ t, /** @type {boolean} */ e) {
  let n = Os(t),
    /** @type {CrossingTypes.Opening | null | undefined} */ a,
    /** @type {number} */ i,
    /** @type {number | undefined} */ r,
    /** @type {boolean} */ o,
    /** @type {number} */ s
  function c() {
    ;((r = void 0), n.silence())
  }
  function l(/** @type {boolean} */ f) {
    ;(c(), (o = f), (i = 0), (s = 1 / 0), (a = null))
  }
  function u(/** @type {CrossingTypes.Traverse} */ f, /** @type {number} */ d, /** @type {CombatTypes.FrameInput} */ p, /** @type {number} */ h, /** @type {boolean} */ m, /** @type {boolean} */ v) {
    if (e && a?.done) return a
    let x = o && f.tier === 'hard' && !f.deaths
    m && r != null && (i += Math.max(0, h - r) * 0.001)
    let directing = x && !e && !f.chasing && i < 13.98
    if (directing && p?.jump) return (f.startChase(), l(!1), (f.opening = null), f.step(d, {}), null)
    if ((x && !e && i >= 13.98 && f.startChase(), f.step(d, e || directing ? th(f, i) : p), !o)) return null
    if (((r = m && f.active ? h : void 0), (a = ah(f, i, void 0, v)), !a || a.done)) return (c(), (o = !1), a)
    ;((/** @type {CrossingTypes.Opening} */ (a).directing = directing), x && !e && !directing && (/** @type {CrossingTypes.Opening} */ (a).release = !0))
    let y = f.tier + '-opening'
    return (
      m && n.prepare(y),
      /** @type {CrossingTypes.Opening} */ (a).fast &&
        !Number.isFinite(s) &&
        (s =
          (f.tier === 'hard'
            ? [4.18, 6.22, 7.91, 11.54, 13.84, 15.69]
            : [1.16, 2.76, 4.29, 5.27, 7.42, 9.62, 12.63, 15.58]
          ).find((M) => M > i + 0.06) ?? /** @type {CrossingTypes.Opening} */ (a).duration),
      (/** @type {CrossingTypes.Opening} */ (a).matte = 0.77 * (1 - +/** @type {CrossingTypes.Opening} */ (a).release) * /** @type {CrossingTypes.Opening} */ (a).fade),
      (/** @type {CrossingTypes.Opening} */ (a).speaking = f.active && i < Math.min(s, /** @type {CrossingTypes.Opening} */ (a).duration)),
      (/** @type {CrossingTypes.Opening} */ (a).caption = /** @type {CrossingTypes.Opening} */ (a).speaking ? Gs(y, i) : ''),
      n.update(y, i, m && /** @type {CrossingTypes.Opening} */ (a).speaking, Math.min(s, /** @type {CrossingTypes.Opening} */ (a).duration)),
      /** @type {CrossingTypes.Opening} */ (a).fast && (/** @type {CrossingTypes.Opening} */ (a).matte *= 1 - easeTraversalRange(i, s - 0.5, s)),
      a
    )
  }
  return {
    step: u,
    reset: l,
    silence: c,
    get frame() {
      return a
    },
  }
}

export { nn, gt, ba, Dl, Vp, Yp, battlePrompt, Kp, Zp, Gs, Os, Sn, Vn, Jp, Bl, jp, eh, nh, rh }
