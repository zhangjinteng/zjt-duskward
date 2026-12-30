// 穿越路线的缓动、边界和落点检测。
/** @import * as ContractsTypes from './contracts.ts' */

/** @param {number} t @param {number} e @param {number} n */
var boundTraversalValue = (t, e, n) => Math.min(n, Math.max(e, t))
/** @param {number} t @param {number} e @param {number} n */
function easeTraversalRange(t, e, n) {
  let a = boundTraversalValue((t - e) / (n - e), 0, 1)
  return a * a * (3 - 2 * a)
}
/** @param {{clip: string | null, loop: boolean, time: number}} t
 * @param {{jump: string, hold?: number}} e
 * @param {string} clip
 * @param {number} a
 * @param {boolean} i */
function setTraversalClip(t, e, clip, a, i) {
  let r = clip === e.jump ? e.hold : void 0
  ;((t.clip = clip), (t.loop = i && r == null), (t.time = r == null ? a : Math.min(a, r)))
}
var mr = 56,
  Hn = 5.6,
  Di = 182,
  $a = 2.15,
  distanceToCrossingEnd = /** @param {{x: number}} t @param {number} e */ (t, e) => Math.hypot(t.x, e - Di),
  crossingHalfWidth = /** @param {number} t */ (t) => 4.8 + 3.2 * easeTraversalRange(t, 112, 120),
  Ii = [
    {
      x: -4.3,
      d: 17.4,
    },
    {
      x: 4.3,
      d: 38.3,
    },
  ],
  vr = {
    x: 5.55,
    d: 2.24,
  }
/** @param {number} t @param {number} e */
function cx(t, e) {
  return Ii.some((n) => ((t - n.x) / vr.x) ** 2 + ((e - n.d) / vr.d) ** 2 < 1)
}
/** @param {number} t @param {number} e @param {number} n */
function onCrossingPath(t, e, n) {
  return e < -6 || e > 194
    ? !1
    : e >= 130 && e < 168
      ? Math.abs(t - n) <= 1.86
      : Math.abs(t) <= crossingHalfWidth(e) && (e > 42 || !cx(t, e))
}
/** 常规采样间隔至少 1/60 秒，强制记录可额外采样。重放用片段内时间，提前 1.25 秒加入落印预警。
 * @param {import('./contracts.ts').CrossingState} action
 * @param {(cue: 'stamp') => void} e
 * @param {() => void} n */
function createEchoRecorder(action, e, n) {
  let player = action.player,
    /** @type {ContractsTypes.EchoSample[]} */ i = [],
    /** @type {ContractsTypes.EchoStamp[]} */ r = [],
    o = 0,
    s = 0,
    c = -1
  function l(/** @type {number} */ p, /** @type {number} */ h, /** @type {number} */ radius) {
    r.push({
      x: p,
      d: h + mr,
      at: action.recordTime,
      radius,
      harmless: h < 9,
    })
  }
  /** @param {import('../../animation/idle.ts').PlanarPoint} position */
  function u(position) {
    action.stage !== 'run' ||
      action.air ||
      player.dashing ||
      (action.beat === 'stairs' && action.d < 130 && action.pulse > 1.14 && (action.answerAt ??= action.clock + 0.22),
      action.beat === 'record' && l(position.x, 194 - position.z, 1.14))
  }
  /** @param {number} p @param {boolean} h */
  function f(p, h) {
    ;((action.recordTime += p),
      h && l(player.x, action.d, 1.65),
      (!i.length || action.recordTime - /** @type {ContractsTypes.EchoSample} */ (i.at(-1)).at >= 1 / 60 - 1e-6 || h) &&
        i.push({
          x: player.x,
          d: action.d + mr,
          y: player.y,
          yaw: player.yaw,
          clip: player.clip,
          time: player.time,
          loop: player.loop,
          at: action.recordTime,
        }),
      action.recordTime >= 60 && n())
  }
  /** @param {number} p */
  function d(p) {
    for (action.echoTime += p; i[o + 1]?.at <= action.echoTime;) o++
    action.echo = i[o]
    let hazards = action.hazards
    for (; r[s]?.at <= action.echoTime + 1.25;) {
      let m = r[s++]
      hazards.push({
        ...m,
        age: -1 / 0,
      })
    }
    for (; hazards.length && (hazards.length > 12 || action.echoTime - hazards[0].at > 0.55);) hazards.shift()
    for (let hazard of hazards) {
      let age = hazard.age
      if (((hazard.age = action.echoTime - hazard.at), hazard.age < 0 || hazard.age > 0.24)) continue
      let magnitude = Math.hypot(player.x - hazard.x, action.d - hazard.d)
      if ((age < 0 && magnitude < 11 && e('stamp'), hazard.harmless)) continue
      if (magnitude < hazard.radius && player.y < 0.64 && !player.dashing) return n()
      let g = Math.floor((hazard.d - mr) / 12)
      g > c &&
        Math.abs(action.d - hazard.d) < 1.5 &&
        magnitude < 4.5 &&
        ((c = g),
        player.dashing
          ? action.approach.dodges++
          : Math.abs(player.x - hazard.x) > 0.6 && action.approach[player.x < hazard.x ? 'left' : 'right']++)
    }
  }
  return {
    plant: u,
    record: f,
    replay: d,
  }
}

export { boundTraversalValue, easeTraversalRange, setTraversalClip, mr, Hn, Di, $a, distanceToCrossingEnd, crossingHalfWidth, Ii, vr, onCrossingPath, createEchoRecorder }
