// 楼梯、跨越、浮空与坠落的逐帧推进。
/** @import * as CrossingTypes from './crossing.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import { seededRandom } from '../../core/random.ts'
import { boundTraversalValue, easeTraversalRange, setTraversalClip, mr, Hn, Di, $a, distanceToCrossingEnd, Ii, vr, onCrossingPath, createEchoRecorder } from './traversal-math.js'

function createNightmareCrossing(/** @type {CrossingTypes.Traverse} */ fighter, /** @type {string | null | undefined} */ e, /** @type {CrossingTypes.Cue} */ n, /** @type {number} */ a) {
  let { player, traversal } = fighter,
    o = {
      ...player,
      z: 11.6,
    },
    s = seededRandom(a),
    set = new Set(),
    /** @type {Record<string, number>} */ l = {
      record: 1,
      stairs: 2,
      seal: 3,
      suspend: 4,
      return: 5,
    },
    /** @type {ReturnType<typeof createEchoRecorder>} */ u,
    /** @type {number} */ f,
    /** @type {number} */ d,
    /** @type {number} */ p,
    /** @type {number} */ h,
    /** @type {boolean} */ m,
    /** @type {string | null} */ checkpoint = null,
    /** @type {CrossingTypes.Steps | null} */ x = null
  function g(/** @type {string} */ A) {
    ;(l[/** @type {string} */ (checkpoint)] ?? 0) >= (l[A] ?? 0) ||
      ((checkpoint = A),
      (x = fighter.approach
        ? {
            ...fighter.approach,
          }
        : null),
      (fighter.checkpoint = checkpoint))
  }
  function y(/** @type {string} */ beat, stage = 'run') {
    ;((fighter.beat = beat),
      (fighter.stage = stage),
      (fighter.t = 0),
      (fighter.action = null),
      (beat === 'record' || beat === 'stairs' || beat === 'return') && g(beat),
      (beat === 'rise' || beat === 'suspend') && fighter.deaths > 0 && set.add(beat))
  }
  function w(/** @type {string} */ A) {
    A === 'crossing' || A === 'record'
      ? (y('record'), P(0))
      : A === 'stairs'
        ? (y('stairs'), P(113))
        : A === 'seal' || A === 'jump'
          ? (y('seal'), P(172))
          : (A === 'suspend' || A === 'fall' || A === 'return') &&
            ((player.x = 0),
            (player.y = 0),
            (player.z = 6.1),
            (fighter.active = !0),
            z(traversal.jump, 3),
            y(A === 'suspend' ? 'suspend' : 'return', A === 'suspend' ? 'suspend' : 'fall'))
  }
  function M(/** @type {string | null} */ A = checkpoint) {
    Object.assign(player, o)
    let R = s() < 0.5 ? -1 : 1
    ;(Object.assign(fighter, {
      step: L,
      reset: (/** @type {boolean | undefined} */ F) => {
        F ? ((checkpoint = null), (x = null), set.clear(), M(null)) : M(checkpoint)
      },
      clock: 0,
      active: !1,
      d: 0,
      retry: 0,
      air: null,
      wind: 0,
      stress: 0,
      checkpoint,
      approach: x
        ? {
            ...x,
          }
        : {
            route: 'nightmare',
            left: 0,
            right: 0,
            counters: 0,
            dodges: 0,
            attacks: 0,
          },
      recordingId: fighter.deaths + 1,
      recordTime: 0,
      echoTime: 0,
      echo: null,
      hazards: [],
      front: -6,
      answerAt: null,
      pulse: 100,
      lane: 5.4 * (Math.floor(s() * 3) - 1),
      bait: null,
      open: !1,
      openAge: 0,
      drop: 0,
      landed: -1,
      launch: 0,
      flash: 0,
      gate: null,
      through: -1,
      gates: [
        {
          at: 3.75,
          x: 3.45 * R,
          radius: 2.04,
        },
        {
          at: 6.9,
          x: -3.45 * R,
          radius: 1.92,
        },
        {
          at: 10.25,
          x: 4 * (Math.floor(s() * 3) - 1),
          radius: 1.65,
          trueMirror: !0,
        },
      ],
    }),
      (u = createEchoRecorder(fighter, n, k)),
      (fighter.plant = u.plant),
      (h = d = p = 0),
      (m = !1),
      y('arrival'),
      A && w(A))
  }
  function k() {
    ;((fighter.stage = 'miss'),
      (f = player.y),
      fighter.deaths++,
      (fighter.action = fighter.air = player.clip = null),
      (player.dashing = !1),
      (fighter.wind = 0),
      n('miss'))
  }
  function z(/** @type {string} */ A, /** @type {number} */ R, F = !0) {
    setTraversalClip(player, traversal, A, R, F)
  }
  function P(/** @type {number} */ A) {
    ;((fighter.d = A), (player.z = 194 - A))
  }
  function b(/** @type {number} */ A, /** @type {boolean} */ R) {
    let F = fighter.t
    if ((fighter.deaths > 0 || set.has('rise')) && F > 0.35 && ((fighter.action = 'skip'), R)) {
      ;(set.add('rise'),
        P(0),
        (player.x = 0),
        (player.yaw = Math.PI),
        (player.clip = null),
        (fighter.wind = 0.19),
        y('record'),
        (fighter.active = !1),
        n('land'))
      return
    }
    F < 0.72 ||
      (F - A < 0.72 && n('rift'),
      (fighter.wind = Math.sin((Math.PI * (F - 0.72)) / 4.28)),
      (player.yaw = Math.PI),
      (player.x *= Math.exp(-A * 2.4)),
      F >= 2.5 && P(0),
      z(F < 1.11 ? traversal.launch : traversal.jump, F < 1.11 ? F - 0.72 : F - 1.11, F >= 1.11),
      F >= 5 && (set.add('rise'), (player.clip = null), (fighter.wind = 0.19), y('record'), (fighter.active = !1), n('land')))
  }
  function T() {
    ;(y('launch', 'launch'), (d = 0), (fighter.air = null), (player.dashing = !1), (player.yaw = Math.PI), n('lift'))
  }
  function C(/** @type {number} */ A, /** @type {boolean | undefined} */ R) {
    let F = distanceToCrossingEnd(player, fighter.d)
    !fighter.open &&
      !fighter.bait &&
      (F <= $a || fighter.d > Di + $a) &&
      ((fighter.bait = {
        x: player.x,
        d: fighter.d,
        age: 0,
      }),
      n('gate'))
    let bait = fighter.bait
    if (bait) {
      if (((bait.age += A), bait.age >= 1.65 && bait.age - A < 1.65)) {
        if (Math.hypot(player.x - bait.x, fighter.d - bait.d) < $a) return k()
        ;((fighter.open = distanceToCrossingEnd(bait, bait.d) <= $a),
          fighter.open &&
            (player.dashing && fighter.approach.dodges++,
            Math.abs(player.x - bait.x) > 1 && fighter.approach[player.x < bait.x ? 'left' : 'right']++),
          n(fighter.open ? 'collision' : 'miss'))
      }
      bait.age > 2.15 && (fighter.bait = null)
    }
    fighter.open
      ? ((fighter.openAge += A),
        (fighter.wind = 0.54),
        F <= $a && !fighter.air ? ((fighter.action = 'jump'), R && T()) : (fighter.action = null))
      : (fighter.action = bait && bait.age < 1.65 && Math.hypot(player.x - bait.x, fighter.d - bait.d) < $a ? 'dash' : null)
  }
  function S(/** @type {number} */ A, /** @type {number} */ R, /** @type {number} */ F, /** @type {boolean | undefined} */ D, /** @type {boolean | undefined} */ I, /** @type {boolean | undefined} */ G) {
    if (!fighter.active && !(R || F || D || I)) return
    if (((fighter.active = !0), fighter.open && D && !fighter.air && distanceToCrossingEnd(player, fighter.d) <= $a)) return T()
    let H = G ? 7.69 : 4.45,
      Z = !1
    if (
      (!fighter.air &&
        d <= 0 &&
        (D
          ? ((fighter.air = {
              time: 0,
              duration: fighter.action === 'jump' ? 1.26 : 0.88,
            }),
            n('jump'))
          : I && ((d = 0.38), (Z = !0), n('dash'))),
      (player.clip = null),
      (player.loop = !1),
      (player.dashing = d > 0),
      d > 0)
    )
      (!R && !F && (F = -1), z(traversal.dash, 0.38 - d, !1), (d -= A))
    else if (fighter.air) {
      fighter.air.time += A
      let B = Math.min(1, fighter.air.time / fighter.air.duration)
      ;((player.y = 7.2 * B * (1 - B)), z(traversal.jump, fighter.air.time), B === 1 && ((fighter.air = null), (Z = !0)))
    }
    let N = (player.dashing ? 11 : H) * A
    if (((player.x += R * N), (R || F) && (player.yaw = Math.atan2(R, F)), fighter.beat === 'arrival')) {
      player.z += F * N
      let magnitude = Math.hypot(player.x, player.z)
      if (!fighter.air && magnitude > 12.65) return k()
      magnitude <= 4.25 &&
        !fighter.air &&
        ((d = 0),
        (player.clip = null),
        (player.dashing = !1),
        (player.yaw = Math.atan2(-player.x, -player.z)),
        y('rise', 'rise'),
        n('hush'))
      return
    }
    if (
      (P(fighter.d - F * N),
      fighter.d >= 130 && (fighter.front = Math.max(fighter.front, Math.min(168, fighter.d - 2.4))),
      !fighter.air && (fighter.d < fighter.front || !onCrossingPath(player.x, fighter.d, fighter.lane)))
    )
      return k()
    if (((fighter.pulse += A), fighter.beat === 'record'))
      ((fighter.action =
        !fighter.air && Ii.some((B) => B.d - fighter.d > 0 && B.d - fighter.d <= 3.36 && Math.abs(B.x - player.x) < vr.x)
          ? 'jump'
          : null),
        u.record(A, Z),
        (fighter.stress = easeTraversalRange(fighter.recordTime, 48, 60)),
        fighter.d >= mr && fighter.stage !== 'miss' && ((fighter.stress = 0), y('replay'), n('pass')))
    else if (fighter.beat === 'replay') {
      if ((u.replay(A), fighter.stage === 'miss')) return
      fighter.d >= 112 && (y('stairs'), (fighter.echo = null), (fighter.hazards.length = 0))
    } else if (fighter.beat === 'stairs') {
      let B = fighter.answerAt != null && fighter.clock >= fighter.answerAt
      ;(fighter.d >= 112 &&
        fighter.d < 130 &&
        (B || (fighter.t > 0.46 && fighter.pulse >= 1.83)) &&
        !fighter.air &&
        ((fighter.answerAt = null), (fighter.pulse = 0), n('answer', fighter.lane)),
        fighter.d >= 168 && (y('seal'), n('pass')))
    } else fighter.beat === 'seal' && C(A, D)
  }
  function _(/** @type {number} */ A, /** @type {number} */ R, /** @type {boolean | undefined} */ F, /** @type {boolean | undefined} */ D) {
    let I = fighter.t
    if (fighter.beat === 'launch')
      ((fighter.launch = Math.min(1, I / 4)),
        (player.x *= Math.exp(-3 * A)),
        (player.z += (6.1 - player.z) * (1 - Math.exp(-3 * A))),
        (fighter.wind = 1 - easeTraversalRange(I, 2.7, 4)),
        I < 0.4 && traversal.launch !== traversal.jump
          ? z(traversal.launch, I, !1)
          : I < 2.96 || traversal.dive === traversal.jump
            ? z(traversal.jump, I)
            : z(traversal.dive, I - 2.96, !1),
        I >= 4 && (y('suspend', 'suspend'), (player.x = 0), (player.z = 6.1), n('hush')))
    else if (fighter.beat === 'suspend') {
      if ((fighter.deaths > 0 || set.has('suspend')) && I > 0.35 && ((fighter.action = 'skip'), D)) {
        ;(set.add('suspend'), I < Hn && n('collision'), y('return', 'fall'), n('fall'))
        return
      }
      ;(I >= Hn && I - A < Hn && n('collision'),
        I >= 6.5 && (set.add('suspend'), y('return', 'fall'), n('fall')))
    } else {
      let G = Math.min(1, I / 12.5)
      ;((fighter.drop = 135 * G),
        (fighter.wind = 0.44 + 0.55 * easeTraversalRange(I, 0, 2)),
        F && p <= 0 && ((p = 0.85), n('dash')),
        (player.dashing = p > 0.49),
        (p = Math.max(0, p - A)),
        (player.x = boundTraversalValue(player.x + R * A * (player.dashing ? 8 : 4.9), -6, 6)),
        h === 3 && (player.x *= Math.exp(-A * 3)),
        (player.yaw = Math.PI),
        player.dashing ? z(traversal.airDash, 0.85 - p, !1) : z(G < 0.19 || G > 0.88 ? traversal.plunge : traversal.jump, I + 4))
      let gate = fighter.gates[h]
      if ((gate && gate.at - I <= 3 && !m && (n('gate'), (m = !0)), gate && I >= gate.at)) {
        if (Math.abs(player.x - gate.x) > gate.radius) return k()
        ;(h++, (m = !1), n('through'))
      }
      G === 1 &&
        (y('land', 'land'),
        (fighter.wind = fighter.landed = player.x = 0),
        (player.dashing = !1),
        z(traversal.land, traversal.landTime, !1),
        n('land'))
    }
  }
  function L(/** @type {number} */ A, /** @type {CrossingTypes.Input} */ { x: R = 0, z: F = 0, jump, dodge, sprint, attack } = {}) {
    for (; A > 0 && !fighter.done;) {
      let Z = Math.min(A, 0.016666666666666666)
      ;((fighter.clock += Z), fighter.stage !== 'miss' && (fighter.t += Z))
      let N = !!(jump || dodge || attack)
      if (fighter.stage === 'run') S(Z, R, F, jump, dodge, sprint)
      else if (fighter.stage === 'rise') b(Z, N)
      else if (fighter.stage === 'miss') {
        if (!fighter.autoRetry && fighter.retry >= 1.15) return
        if (((fighter.retry += Z), (player.fallTime = fighter.retry), (player.y = f - 9 * fighter.retry * fighter.retry), fighter.retry >= 1.45)) {
          M()
          return
        }
      } else
        fighter.stage === 'land'
          ? ((fighter.landed = fighter.t),
            (player.time = traversal.landTime + fighter.t),
            fighter.t > 0.95 && (player.clip = null),
            fighter.t > 2.25 && (fighter.stage = 'done'))
          : _(Z, R, dodge, N)
      ;((jump = dodge = attack = !1), (A -= Z))
    }
  }
  if ((M(null), e)) {
    w(e)
    let A = e === 'crossing' ? 'record' : e === 'jump' ? 'seal' : e === 'fall' ? 'return' : e
    l[A] && g(A)
  }
  return fighter
}
var Is = [
    [24, 31],
    [52, 62],
  ],
  fx = [29, 52, 67],
  _l = 11.8,
  Ll = 10.35,
  Op = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) => Math.min(n, Math.max(e, t))
function Pt(/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) {
  let a = Op((t - e) / (n - e), 0, 1)
  return a * a * (3 - 2 * a)
}
function Bs(/** @type {number} */ t) {
  return (2.35 + 3.65 * Pt(t, 0, 12)) * (1 - Pt(t, 76, 88))
}
function Rl(/** @type {number} */ t) {
  return 1.36 + 1.04 * Pt(t, 0, 12)
}
function Fl(/** @type {number} */ t) {
  return t < 0 ? 2.56 + 1.15 * Pt(t, -14, 0) : Math.max(2.56, Math.sqrt(Math.max(0, 100 - (t - 99) ** 2)))
}
function qp(/** @type {number} */ t, /** @type {number} */ e) {
  return e < -73 || e > 128
    ? !1
    : e < 0 || e >= 88
      ? Math.abs(t) <= Fl(e)
      : t < 0 && Is.some(([n, a]) => e > n && e < a)
        ? !1
        : Math.abs(Math.abs(t) - Bs(e)) <= Rl(e)
}
function Up(/** @type {CrossingTypes.Traverse} */ fighter, /** @type {CrossingTypes.Cue} */ e, /** @type {() => void} */ n) {
  let { player, traversal } = fighter,
    r = () => player.z + fighter.d,
    /** @type {number} */ o,
    /** @type {number} */ s,
    /** @type {{at:number, counter:boolean, radius:number, side:number} | null} */ c,
    /** @type {number} */ l,
    /** @type {number} */ u,
    /** @type {number} */ f,
    /** @type {CrossingTypes.AirResponse | null} */ d,
    /** @type {boolean} */ p,
    /** @type {boolean} */ h,
    /** @type {boolean} */ m,
    /** @type {number} */ v,
    x,
    /** @type {{at:number, x:number, z:number} | null} */ position
  function y(/** @type {string} */ kind, /** @type {BoundariesTypes.Position} */ I, side = 1) {
    let { x: H, y: Z, z: N } = I
    fighter.fx = {
      kind,
      at: fighter.clock,
      x: H,
      y: Z,
      z: N,
      side,
    }
  }
  // w installs the current rival before the following pose and effect reads.
  function w(/** @type {number} */ D, /** @type {number} */ I, /** @type {number} */ G, /** @type {string} */ clip, /** @type {number} */ Z, opacity = 1, yaw = 0, loop = !1) {
    fighter.rival = {
      x: D,
      y: I,
      z: G,
      yaw,
      clip,
      time: Math.max(0, Z),
      loop,
      opacity,
    }
  }
  function M() {
    ;((fighter.rival = fighter.fx = fighter.threat = null), (fighter.action = null))
  }
  function k(/** @type {string | null | undefined} */ D, /** @type {CrossingTypes.Checkpoint | null | undefined} */ I) {
    ;(M(),
      (fighter.route = I?.route ?? (D === 'towers' || D === 'mirrors' ? D : null)),
      (fighter.approach = I?.approach
        ? {
            ...I.approach,
          }
        : {
            route: fighter.route,
            left: 0,
            right: 0,
            counters: 0,
            attacks: 0,
            dodges: 0,
          }),
      fighter.route && fighter.d < 88 && (player.x = fighter.route === 'towers' ? -6 : 6),
      (fighter.platform = -1),
      (fighter.radius = 15),
      (fighter.breach = null),
      (position = null),
      (x = 0),
      (fighter.escaped = fighter.d > 96),
      (fighter.shattered = fighter.d > -35 ? 5 : -1),
      (fighter.reveal = fighter.d >= -35 ? 1 : 0),
      (o = s = l = u = 0),
      (f = -10),
      (c = d = null),
      (m = fighter.d > -35),
      (h = fighter.d > -17),
      (p = !1),
      (v = fighter.route === 'towers' ? -1 : 1))
  }
  function z(/** @type {number} */ D, /** @type {number} */ I) {
    if (
      (D < 0 &&
        I >= 0 &&
        !fighter.route &&
        ((fighter.approach.route = fighter.route = player.x < 0 ? 'towers' : 'mirrors'), (v = player.x < 0 ? -1 : 1), e('pass')),
      fighter.route && D < 88)
    ) {
      let G = (/** @type {number} */ H) => Bs(Math.max(0, H))
      player.x += v * (G(I) - G(D))
    }
  }
  function P() {
    let { d: D, clock } = fighter
    if (
      ((fighter.rival = /** @type {CrossingTypes.Rival | null} */ (null)),
      D < -35
        ? (w(
            -2.35,
            -5.25,
            player.z - 13 + Math.sin(0.65 * clock) * 1.5,
            'walk_combat_loop_f_0',
            clock,
            Pt(D, -67, -59),
            Math.PI,
            !0,
          ),
          (/** @type {CrossingTypes.Rival} */ (fighter.rival).inverted = !0))
        : m ||
          ((m = !0),
          (fighter.shattered = 0),
          y(
            'vanish',
            {
              x: -2.35,
              y: 5.25,
              z: player.z - 13,
            },
            -1,
          ),
          e('rift')),
      D >= -25 && !h)
    ) {
      let G = Pt(D, -25, -17)
      ;((x ||= player.x > 0.25 ? -1 : 1),
        w(
          1.55 * x,
          6 * (1 - G),
          player.z + 1.8 - 4.8 * G,
          'attack_air_to_floor_02_loop',
          clock,
          Pt(D, -25, -23),
          Math.PI,
          !0,
        ),
        D >= -17 &&
          ((position = {
            at: clock,
            x: /** @type {CrossingTypes.Rival} */ (fighter.rival).x,
            z: /** @type {CrossingTypes.Rival} */ (fighter.rival).z,
          }),
          (h = !0),
          y('split', /** @type {CrossingTypes.Rival} */ (fighter.rival), x),
          e('collision')))
    }
    if (position && clock - position.at < 0.86) {
      let G = clock - position.at
      w(position.x, 0, position.z, 'attack_air_to_floor_02_end', G, 1 - Pt(G, 0.47, 0.86), Math.PI)
    }
  }
  function b(/** @type {number} */ D) {
    Math.abs(D) > 0.2 && fighter.approach[D < 0 ? 'left' : 'right']++
  }
  function T(/** @type {boolean | undefined} */ D, /** @type {number} */ I) {
    let G = fx[o]
    if (G == null || fighter.d < G - 10) return
    let side = o === 1 ? -1 : 1,
      Z = 6 + side * 3.25,
      N = r() - G
    fighter.cut ||
      ((fighter.cut = {
        at: G,
        side,
        x: 6 + side * 0.81,
      }),
      y(
        'portal',
        {
          x: Z,
          y: 0,
          z: N,
        },
        side,
      ))
    let cut = fighter.cut,
      Y = G - fighter.d,
      J = Pt(fighter.d, G - 10, G - 6)
    if (
      (cut.parry && !cut.resolved && fighter.clock > /** @type {number} */ (cut.guardUntil) && (cut.parry = !1),
      Y <= 0.35 + I * 0.47 &&
        !cut.resolved &&
        ((fighter.action = 'guard'),
        D && !cut.parry && ((cut.parry = !0), (cut.guardAt = fighter.clock), (cut.guardUntil = fighter.clock + 0.55))),
      cut.parry &&
        !cut.resolved &&
        !fighter.air &&
        ((player.upper = 'guard'),
        (player.clip = traversal.guard),
        (player.time = Math.min(0.22, fighter.clock - /** @type {number} */ (cut.guardAt))),
        (fighter.action = null)),
      Y <= 0.35 && !cut.resolved)
    ) {
      let q = Math.abs(player.x - cut.x) > 1.55,
        Q = cut.parry && fighter.clock <= /** @type {number} */ (cut.guardUntil)
      if (!q && !player.dashing && !Q) return (y('hit', player, side), n())
      ;((cut.resolved = !0),
        (cut.hitTime = fighter.clock),
        Q && !q && !player.dashing
          ? ((cut.countered = !0), fighter.approach.counters++, y('clash', player, side), e('through'))
          : (player.dashing && fighter.approach.dodges++,
            b(player.x - 6),
            y(
              'cut',
              {
                x: Z,
                y: 0,
                z: N,
              },
              side,
            )),
        (fighter.action = null))
    }
    let time = fighter.clock - (cut.hitTime ?? fighter.clock)
    cut.countered &&
      cut.resolved &&
      time < 0.5 &&
      !fighter.air &&
      ((player.upper = 'counter'), (player.clip = traversal.counter), (player.time = time))
    let O = Pt(fighter.d, G - 3, G - 0.25),
      U = Pt(time, 0.2, 0.7)
    ;(w(
      Z - side * (J * 0.57 + O * 1.6) * (1 - U),
      0,
      N,
      cut.resolved && cut.countered ? 'hit_combat_f' : 'combo_attack_01_02',
      cut.resolved ? time + (cut.countered ? 0 : 0.274) : 0.274 * O,
      J * (1 - U),
      (-side * Math.PI) / 2,
    ),
      (Y < -3 || U === 1) && ((fighter.rival = fighter.cut = null), o++))
  }
  function C(/** @type {number} */ D, /** @type {boolean | undefined} */ I, /** @type {number} */ G) {
    ;(P(),
      fighter.route === 'mirrors' && fighter.d < 80 && T(I, G),
      fighter.route === 'towers' && fighter.air?.boost && !fighter.air.spent && fighter.air.time > 0.22 && (fighter.action = 'dash'),
      fighter.d > 81 &&
        !fighter.escaped &&
        fighter.stage === 'run' &&
        (w(0, 0, r() - 101, 'idle_combat', fighter.clock, Pt(fighter.d, 81, 88), 0, !0),
        fighter.d >= 96 &&
          !fighter.air &&
          ((fighter.stage = 'clash'),
          (fighter.platform = 0),
          (player.dashing = !1),
          (player.yaw = Math.PI),
          (fighter.stress = 0),
          (fighter.action = null),
          e('gate'))))
  }
  function S(/** @type {boolean} */ counter) {
    ;((c = {
      at: fighter.platform,
      counter,
      radius: fighter.radius,
      side: player.x > 0 ? -1 : 1,
    }),
      (fighter.action = null),
      (fighter.threat = null),
      counter ? (fighter.approach.counters++, y('clash', player), e('through')) : e('rift'))
  }
  function _(/** @type {number} */ D, /** @type {number} */ I, /** @type {boolean | undefined} */ G, /** @type {boolean | undefined} */ H) {
    let Z = (fighter.platform += D)
    if (((player.clip = null), (player.loop = !1), c)) {
      player.dashing = !1
      let time = Z - c.at,
        ne = Pt(time, 0, 1)
      c.counter && time < 0.7 && ((player.clip = traversal.counter), (player.time = time))
      let X = c.counter ? 1.5 * Math.sin(ne * Math.PI) - ne * ne * 3.2 : 5 * ne,
        re = c.counter ? player.x * (1 - ne) + c.side * 7.8 * ne : player.x * 0.5
      ;(w(
        re,
        X,
        player.z - 2 - 5 * ne,
        c.counter ? 'hit_combat_f' : 'jump_combat_loop_0',
        time,
        1 - Pt(time, 0.69, 0.99),
      ),
        c.counter &&
          time > 0.53 &&
          !fighter.breach &&
          ((fighter.breach = {
            x: re,
            d: r() - /** @type {CrossingTypes.Rival} */ (fighter.rival).z,
            at: fighter.clock,
          }),
          y(
            'split',
            {
              x: re,
              y: 0,
              z: /** @type {CrossingTypes.Rival} */ (fighter.rival).z,
            },
            c.side,
          )))
      let we = Pt(time, 0.56, 1.1)
      ;((fighter.radius = Math.min(c.radius, c.radius * (1 - we) + Math.max(2.9, Math.abs(player.x) + 0.4) * we)),
        (fighter.stress = Math.max(fighter.stress, ne)),
        time >= 1.1 &&
          ((fighter.rival = null),
          (fighter.stage = 'run'),
          (fighter.escaped = !0),
          (fighter.stress = 0),
          (fighter.flash = 1),
          (fighter.platform = -1)))
      return
    }
    let N = [2.25, 4.34, 6.16],
      remaining = N[s] - Z
    if (
      ((l = Math.max(0, l - D)),
      (u = Math.max(0, u - D)),
      u <= 0 && l <= 0 && (G ? (l = 0.62) : H && ((u = 0.73), e('dash'))),
      (player.dashing = u > 0.18),
      (player.x += I * D * (player.dashing ? 7.1 : 4.45)),
      (player.yaw = Math.atan2((fighter.rival?.x ?? 0) - player.x, -2.8)),
      (fighter.stress = Math.min(1, Z / 6.16)),
      (fighter.radius = 8.7 - fighter.stress * 5.8),
      Math.abs(player.x) > fighter.radius)
    )
      return n()
    ;((l > 0 || player.dashing) &&
      (l > 0 && (player.upper = 'guard'),
      (player.clip = l > 0 ? traversal.guard : traversal.roll),
      (player.time = l > 0 ? 0.62 - l : 0.73 - u)),
      remaining < 1.36 &&
        !fighter.threat &&
        ((fighter.threat = {
          x: player.x,
          at: fighter.d,
          side: s === 1 ? -1 : 1,
        }),
        y('warn', /** @type {CrossingTypes.Rival} */ (fighter.rival), fighter.threat.side)),
      fighter.threat && (fighter.threat.remaining = remaining))
    let Y = fighter.threat?.x ?? player.x,
      E = 5 - 3.42 * Pt(0.48 - remaining, 0, 0.48),
      O = ['combo_attack_01_01', 'combo_attack_01_04', 'combo_attack_01_02'][s],
      U = [0.384, 0.268, 0.274][s],
      q = Pt(Z - f, 0, 0.46),
      Q = fighter.threat ? 1 : Pt(Z, 0, 1)
    if (
      (w(
        Y * Q,
        0,
        player.z - 1.58 - (E - 1.58) * q,
        fighter.threat ? O : 'idle_combat',
        fighter.threat ? U - remaining : Z,
        1,
        Math.atan2(player.x - Y * Q, E),
        !fighter.threat,
      ),
      (fighter.action = remaining <= 0.51 && !l && !u ? 'guard' : null),
      !(remaining > 0))
    ) {
      if (l > 0.09 && Math.abs(player.x - Y) < 1.47) return S(!0)
      if (Math.abs(player.x - Y) < 1.47 && !player.dashing) return (y('hit', player), n())
      ;(b(player.x - Y),
        player.dashing && fighter.approach.dodges++,
        y('cut', /** @type {CrossingTypes.Rival} */ (fighter.rival), /** @type {{side:number}} */ (fighter.threat).side),
        (fighter.action = fighter.threat = null),
        (f = Z),
        ++s === N.length && S(!1))
    }
  }
  function L() {
    y('evade', player, -1)
  }
  function A() {
    let launch2 = fighter.launch
    if (launch2 < 0.17) return
    let I = v,
      G = Pt(launch2, 0.17, 0.64)
    w(
      player.x + I * (2.3 + 1.15 * G),
      player.y - 5.2 + 6.58 * G,
      player.z + 1.5 - 3.8 * Pt(launch2, 0.17, 0.85),
      'jump_combat_loop_0',
      fighter.clock,
      Pt(launch2, 0.17, 0.38),
      -I * 1.6,
      !0,
    )
  }
  function R(/** @type {number} */ D, /** @type {number} */ I, /** @type {boolean | undefined} */ G, /** @type {boolean | undefined} */ H, /** @type {boolean | undefined} */ Z) {
    if (D >= 7.2) {
      ;((fighter.rival = null),
        D < Ll && Math.abs(player.x) > 1.52 && (fighter.action = player.x > 0 ? 'left' : 'right'),
        D >= 10.45 &&
          w(
            0,
            (1 - Pt(D, 10.45, _l)) * 4,
            0,
            D < 11.6 ? 'attack_air_to_floor_02_loop' : 'idle_combat',
            D,
            Pt(D, 10.45, 11.45),
            0,
            !0,
          ))
      return
    }
    let N = D < 4.38,
      B = N ? 2.91 : 6.1,
      Y = N ? v : -v,
      J = B - D,
      action = N ? 'attack' : 'dash',
      O = Pt(D, B - 1.52, B),
      U = d?.at === B
    if ((J < 1.52 && !U && !p && ((p = !0), y('warn', player, Y), e('gate')), J < 1.12 && !U)) {
      if (((fighter.action = action), N ? G || H : Z))
        ((d = {
          at: B,
          start: D,
          parry: N && H,
        }),
          N ? (H ? fighter.approach.counters++ : fighter.approach.attacks++) : (fighter.approach.dodges++, b(I)),
          (fighter.action = null),
          e(N ? 'through' : 'dash'),
          y(N ? 'clash' : 'evade', player, Y))
      else if (J < 0) return (y('hit', player, Y), n())
    }
    // q implies d is the response for this exact beat.
    let q = d?.at === B,
      Q = q ? D - /** @type {CrossingTypes.AirResponse} */ (d).start : 0,
      he = Pt(Q, 0.1, 1.03),
      ne = q ? 1 : O,
      X = player.x + Y * (3.45 - 2.04 * ne + he * 5),
      re = (1 - ne) * 1.38 + he * (N ? 3 : -5),
      we = player.z - 2.3 + 2.11 * ne - 1.7 * he
    if (
      (w(
        X,
        re,
        we,
        q && N ? 'hit_combat_f' : O > 0 ? 'combo_attack_air_02' : 'jump_combat_loop_0',
        q ? Q : O > 0 ? 0.23 - J : D,
        (1 - he) * (N ? 1 : Pt(D, 4.38, 4.91)),
        -Y * 1.57,
        O === 0,
      ),
      q &&
        Q < 0.61 &&
        ((player.clip = N ? (/** @type {CrossingTypes.AirResponse} */ (d).parry ? traversal.airCounter : traversal.airAttack) : traversal.airDash),
        (player.loop = !1),
        (player.time = Q + (N && !/** @type {CrossingTypes.AirResponse} */ (d).parry ? traversal.airLeadIn : 0)),
        (player.dashing = !N),
        (player.yaw = Y * 1.57)),
      N && D > 4 && (p = !1),
      !N && q)
    ) {
      if (Q < 0.52) {
        let lastKnock = Pt(Q, 0, 0.52),
          De = (lastKnock - (/** @type {CrossingTypes.AirResponse} */ (d).lastKnock ?? 0)) * (-Y * 3.35)
        ;((/** @type {CrossingTypes.AirResponse} */ (d).lastKnock = lastKnock), (player.x = Op(player.x + De, -3.4, 3.4)))
      }
      Q >= 0.52 && Math.abs(player.x) > 1.52 && (fighter.action = player.x > 0 ? 'left' : 'right')
    }
  }
  function F() {
    w(0, 0, 0, 'idle_combat', fighter.clock, 1, 0, !0)
  }
  return {
    reset: k,
    move: z,
    run: C,
    clash: _,
    chase: A,
    boost: L,
    aerial: R,
    land: F,
  }
}

export { createNightmareCrossing, Is, _l, Ll, Bs, Rl, Fl, qp, Up }
