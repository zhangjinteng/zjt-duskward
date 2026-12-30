/** @import { SoundCue,Lens,CameraBase,LionContext,LionBoss,CameraBattle,Attack,Point,CueAt,Impact,Reaction,Voice,PlayingVoice } from '../../combat/lion.ts' */
/** @import { PerspectiveCamera } from 'three' */
// 视角控制、开场和胜利镜头。
/** @import * as PlatformTypes from '../../../types/platform.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
import { e as position, j as Ne, m as me } from '../../scenes/environment.js'
import { CameraRig } from '../../rendering/camera.js'
import { a as ei } from '../../input/pointer.js'
import { Fc as Ps, Hc as Quaternion, Ic as Vector3 } from '../../vendor/three-webgl.js'
import { clamp as clampRef, lerp as lerpRef, distanceBetween, yawTowards, angleDelta } from '../../animation/idle.ts'
import { qo, Ae, Wo, Oo, Ho, Go, Do } from './patterns.js'

var gs = class extends /** @type {new (opts:PlatformTypes.BattleCameraOptions)=>CameraBase & Pick<Lens, "lift" | "blend">} */ (CameraRig) {
  /** @param {PerspectiveCamera} camera */
  constructor(camera, /** @type {boolean} */ n) {
    ;(super({
      camera,
      arenaLimit: 12 + 3.8,
      actionMode: ei(),
    }),
      n && (this.recoil = Do(/** @type {Lens} */ (this))),
      (this.from = new Vector3()),
      (this.rotation = new Quaternion()),
      (this.chase = new Vector3()))
  }
  impact(/** @type {PlatformTypes.CameraEvent[]} */ t, /** @type {number} */ n) {
    return this.recoil ? 0 : super.impact(t, n)
  }
  reset(high = !1) {
    ;(this.recoil?.reset(),
      super.reset(),
      (this.high = high),
      (this.shot = null),
      (this.profileSide = /** @type {number|null} */ (null)),
      (this.capture = null),
      (this.blend = 1),
      (this.flare = /** @type {number} */ (0)),
      (this.playbackRate = 1))
  }
  get wide() {
    return this.high
  }
  focusPlayer() {
    this.high = !1
  }
  toggle() {
    this.high = !this.high
  }
  /** @param {LionContext} t */
  overview(t, /** @type {boolean} */ n) {
    let { camera } = this,
      i = Math.max(1, 1.59 / camera.aspect)
    ;(n
      ? (camera.position.set(-7, 9.2 * i, t.player.z + 13 * i), camera.lookAt(-2.8, 1, t.player.z - 9))
      : (camera.position.set(0, 17.5 * 0.63 * i, 17.5 * 1.97 * i), camera.lookAt(0, 0, 17.5 * 0.14)),
      (camera.fov = 44))
  }
  /** @param {LionContext} t */
  track(t, /** @type {number} */ n, /** @type {boolean} */ e, /** @type {boolean} */ i) {
    let { camera, look } = this,
      { player, boss } = t,
      origin = t.phase === 'exposed' ? /** @type {Point} */ (t.sun) : boss,
      distance = distanceBetween(player, origin)
    if (!e) {
      let M = -yawTowards(origin, player)
      look.yaw += angleDelta(look.yaw, M) * (1 - Math.exp(-4.1 * n))
    }
    this.moveYaw = Math.PI - look.yaw
    let d = i ? clampRef((player.z - position.end) / 6) : 0,
      u = 1.8 * d * clampRef(1 - Math.abs(look.yaw) * 2.5),
      f = e ? (this.actionMode ? look.distance : 6.1 * this.zoom) : 7.65 + clampRef(distance / 12) * 3,
      angle = e ? Math.max(0.075, look.pitch + 0.12 * d) : lerpRef(0.52, 0.26, clampRef(distance / 20)),
      cosine = Math.cos(angle),
      y = -Math.sin(look.yaw),
      cosine2 = Math.cos(look.yaw),
      v = 1.35 + player.y * 0.43
    if ((camera.position.set(player.x + y * cosine * f, v + Math.sin(angle) * f, player.z + cosine2 * cosine * f), !e)) {
      let magnitude = Math.hypot(camera.position.x, camera.position.z)
      if (magnitude > this.arenaLimit) {
        let z = this.arenaLimit / magnitude
        ;((camera.position.x *= z), (camera.position.z *= z), (camera.position.y += 0.72 * (magnitude - this.arenaLimit)))
      }
    }
    let b = e ? 2.75 : Math.min(distance * 0.55, 4.1)
    ;(camera.lookAt(player.x - y * b - u, v, player.z - cosine2 * b), (camera.fov = camera.aspect < 1 ? 67 : 54))
  }
  /** @param {LionContext} t */
  profile(t) {
    let { camera } = this,
      { boss } = t,
      i = Math.max(11, 14.2 / camera.aspect),
      o = t.path < 3 ? position.y : t.path === 3 ? position.y * (1 - clampRef((boss.motionTime - 0.57) / 1.27)) : 0,
      r = Math.max(0, boss.y - o),
      a = o + 1.37 + r * 0.72,
      c = (this.profileSide ??= t.path < 5 ? 1 : -1)
    ;(camera.position.set(boss.x + c * i, a + 0.69, boss.z - c * i * 0.22), camera.lookAt(boss.x, a, boss.z), (camera.fov = 32))
  }
  /** @param {LionContext} t */
  clearPass(t, /** @type {number} */ n) {
    let { player, boss } = t,
      { camera, look } = this,
      sine = Math.sin(look.yaw),
      cosine = Math.cos(look.yaw),
      l = boss.x - player.x + Math.sin(boss.yaw) * boss.speed * 0.19,
      h = boss.z - player.z + Math.cos(boss.yaw) * boss.speed * 0.19,
      d = h * cosine - l * sine,
      u = Math.abs(l * cosine + h * sine),
      f = clampRef((3.6 - u) / 2) * clampRef((d + 2.7) / 3.1) * clampRef((this.boom + 3 - d) / 2),
      m = t.integrated ? 0.69 * Ae(t.attack) : 0,
      g = Math.max(f, m) * (1 - this.trinity)
    if (((this.lift = lerpRef(this.lift, g, 1 - Math.exp(-n * (g > this.lift ? 13 : 3)))), this.lift < 0.002))
      return
    let position2 = camera.position
    camera.getWorldDirection(this.eye).multiplyScalar(this.boom).add(position2)
    let w = Math.max(0, this.arenaLimit - Math.hypot(position2.x, position2.z)),
      v = Math.min(w, 2.9 * this.lift)
    ;((position2.x -= sine * v), (position2.z += cosine * v), (position2.y += 4.8 * this.lift), camera.lookAt(this.eye), (camera.fov += 6 * this.lift))
    let { offsetX, offsetY } = /** @type {NonNullable<PerspectiveCamera["view"]>} */ (camera.view)
    camera.setViewOffset(camera.aspect, 1, offsetX, offsetY + this.lift * 0.14, camera.aspect, 1)
  }
  shotFor(/** @type {boolean} */ t, /** @type {boolean} */ n, /** @type {boolean} */ e, /** @type {LionContext} */ { hunt, integrated, film, intro, phase }) {
    return this.high
      ? n
        ? 'span'
        : 'arena'
      : film && e && integrated && !t && !this.side && !this.reduced && phase !== 'victory'
        ? intro != null
          ? 'opening'
          : 'player'
        : e && integrated && !t
          ? this.side
            ? 'hunt-profile'
            : 'fight'
          : e && hunt && !t
            ? this.side
              ? 'hunt-profile'
              : 'hunt'
            : e && this.side
              ? 'profile'
              : t
                ? 'entry'
                : e
                  ? 'watch'
                  : this.actionMode
                    ? 'follow'
                    : 'duel'
  }
  update(/** @type {ContractsTypes.AttackContext} */ t, /** @type {number} */ n, e = 0, i = !1, o = !1) {
    let { camera } = this,
      a = t.phase === 'entry',
      c = a && t.player.z > position.end,
      shot = this.shotFor(a, c, i, t),
      h = this.shot !== shot
    if (h) {
      ;(this.from.copy(camera.position),
        this.rotation.copy(camera.quaternion),
        (this.fromZoom = camera.fov),
        (this.fromOffset = camera.view?.enabled ? camera.view.offsetY : 0),
        (this.fromSky = /** @type {number} */ (this.flare)),
        (this.duration = this.high || this.shot === 'arena' || this.shot === 'span' ? 0.82 : 0.35))
      let u = this.shot === 'opening' || (this.shot === 'player' && shot === 'fight')
      ;((this.blend = !this.shot || this.reduced || u ? 1 : 0),
        (this.shot = shot),
        (this.yaw = null),
        (this.boom = this.look.distance),
        (this.lift = 0),
        (this.playbackRate = 1))
    }
    ;(camera.view?.enabled && camera.clearViewOffset(),
      shot === 'opening'
        ? Oo(/** @type {Lens} */ (this), /** @type {LionContext & {intro:number}} */ (t))
        : shot === 'player'
          ? Ho(/** @type {Lens} */ (this), t, n)
          : shot === 'fight'
            ? Wo(/** @type {Lens} */ (this), t, n)
            : shot === 'hunt' || shot === 'hunt-profile'
              ? qo(/** @type {Lens} */ (this), t, n, this.side)
              : shot === 'profile'
                ? this.profile(t)
                : this.high
                  ? this.overview(t, c)
                  : a || i
                    ? this.track(t, n, a, c)
                    : this.actionMode
                      ? (this.follow(/** @type {CameraBattle} */ (t.battle), n), (t.integrated || t.hunt) && this.clearPass(t, n))
                      : (h || camera.position.copy(this.chase),
                        super.update(/** @type {CameraBattle} */ (t.battle), n, o),
                        this.chase.copy(camera.position)),
      (this.blend = Math.min(1, this.blend + n / /** @type {number} */ (this.duration))))
    let d = Ps.smootherstep(this.blend, 0, 1)
    if (((this.flare = t.overview = lerpRef(/** @type {number} */ (this.fromSky), +(shot === 'arena'), d)), d < 1)) {
      ;(camera.position.lerp(this.from, 1 - d),
        camera.quaternion.slerp(this.rotation, 1 - d),
        (camera.fov = lerpRef(/** @type {number} */ (this.fromZoom), camera.fov, d)))
      let u = camera.view?.enabled ? camera.view.offsetY : 0
      camera.setViewOffset(camera.aspect, 1, 0, lerpRef(/** @type {number} */ (this.fromOffset), u, d), camera.aspect, 1)
    }
    if ((Go(/** @type {Lens} */ (this), t, n), !this.recoil && !this.reduced && !this.high)) {
      let attack2 = t.battle.attack
      if (t.integrated && attack2?.id === 'hurt') {
        let f = clampRef(1 - (t.battle.clock - attack2.start) / 0.25)
        camera.fov += /** @type {number} */ (attack2.knockback) * 0.265 * f * f
      }
      ;((camera.position.y += Math.sin(t.time * 135) * e), (camera.position.x += Math.sin(t.time * 192) * e))
    }
    ;(camera.updateProjectionMatrix(), camera.updateMatrixWorld())
  }
}
/** @param {PerspectiveCamera} s */
function createLionCamera(s, { solo = !1 } = {}) {
  return new gs(s, solo)
}
var El = {
    hide: 2,
    marble: 2,
    flinch: 3,
    break: 2,
    maul: 1,
    snap: 1,
    claw: 1,
    rush: 1,
    halo: 1,
  },
  Xo = Object.fromEntries(
    Object.entries(El).map(([s, t]) => [
      'lion-' + s,
      Array.from(
        {
          length: t,
        },
        (n, e) => '/app/bosses/lion/foley/' + s + (t > 1 ? '-' + (e + 1) : '') + '.mp3',
      ),
    ]),
  ),
  /** @type {(s:string,t:number,gap:number,priority?:boolean,resonant?:boolean)=>SoundCue} */
  Wt = (/** @type {string} */ s, /** @type {number} */ t, /** @type {number} */ gap, priority = !1, resonant = !1) => ({
    layers: [['lion-' + s, t, 1, 0.052]],
    gap,
    priority,
    resonant,
  })
/** @returns {SoundCue} */
function Uo(/** @type {string} */ s, /** @type {number} */ t, /** @type {number} */ gap, /** @type {number} */ priority, /** @type {number} */ hold) {
  let bank = 'lion-' + s
  return {
    layers: [[bank, t, 1, 0.04]],
    gap,
    call: {
      bank,
      priority,
      hold,
      duck: 0.9,
    },
  }
}
var $o = {
    hide: Wt('hide', 0.42, 95),
    marble: Wt('marble', 0.87, 180, !0, !0),
    crush: Wt('maul', 0.69, 175, !0),
    clamp: Wt('snap', 0.73, 240, !0),
    claw: Wt('claw', 0.53, 105),
    bound: Wt('rush', 0.59, 220),
    halo: Wt('halo', 0.61, 220, !0, !0),
    collapse: Wt('marble', 0.93, 640, !0, !0),
    wound: Uo('flinch', 0.81, 1230, 2, 0.25),
    buckle: Uo('break', 1.02, 940, 3.5, 0.49),
  },
  set2 = new Set(['stone-skip', 'fault-line', 'furrows', 'fracture']),
  /** @type {(s:Attack)=>boolean} */
  Cl = (s) => s.family === 'paws' || s.family === 'tail' || s.kind === 'swipe' || s.kind === 'bite'
/** @param {CueAt} s */
function Zo(s) {
  let /** @type {LionBoss} */ t, /** @type {Attack|null} */ n, /** @type {Impact|null|undefined} */ e, /** @type {Reaction|null} */ i, /** @type {number} */ o
  /** @param {LionContext} l */
  function r(/** @type {string} */ c, l) {
    let { boss, attack: attack2 } = l
    return !attack2 || (c !== 'land' && c !== 'swipe')
      ? !1
      : (me.has(attack2.key) || set2.has(attack2.key)
          ? s('marble', boss, l)
          : Ne(attack2) || s('halo', boss, l, 1, attack2.family === 'tail' ? 1.24 : 0.95),
        !0)
  }
  /** @param {LionContext} c */
  function a(c) {
    let { time, boss, attack: attack2, grab, battle: battle2 } = c,
      { impact, reaction } = boss
    if ((t !== boss && ((t = boss), (o = -1 / 0), (i = e = n = null)), grab)) {
      e = impact
      return
    }
    if (impact && impact !== e) {
      e = impact
      let strength = impact.strength
      s('hide', boss, c, 0.35 + 0.65 * strength, 1.28 - 0.44 * strength)
      let finishing = battle2.trinity?.finishing,
        z = reaction?.broken && reaction !== i,
        A = !reaction?.broken && strength >= 0.94 && time - o >= 0.57
      finishing || (!battle2.charging && (z || A))
        ? (z && (i = reaction), s('buckle', boss, c, 1, z ? 0.91 : 1.04), (o = time))
        : !battle2.charging &&
          !attack2?.retaliation &&
          !reaction?.broken &&
          strength >= 0.5 &&
          time - o >= 1.23 &&
          (s('wound', boss, c, 0.7 + 0.3 * strength, 1.18 - 0.24 * strength), (o = time))
    }
    if (!attack2 || n === attack2 || battle2.charging) return
    let y = Cl(attack2)
    if (!y && !Ne(attack2) && !me.has(attack2.key)) return
    let w = attack2.wind - attack2.elapsed,
      v = attack2.seizes ? 1.17 : 1
    w > (y ? 0.25 : 0.37) / v ||
      w < 0.04 ||
      ((n = attack2),
      s(y ? 'claw' : 'bound', boss, c, 1, v),
      !attack2.hunting && Ne(attack2) && s(attack2.seizes ? 'bite' : 'snarl', boss, c, 0.74, attack2.seizes ? 0.96 : 1.03))
  }
  return {
    resolve: r,
    update: a,
  }
}
var $t = {
  roar: {
    bank: 'roar',
    takes: 3,
    gain: 1.21,
    gap: 4700,
    priority: 3,
    hold: 0.91,
    duck: 0.55,
  },
  growl: {
    bank: 'stalk',
    takes: 5,
    gain: 0.79,
    gap: 5250,
    priority: 1,
    hold: 0.44,
    duck: 0.86,
  },
  snarl: {
    bank: 'strike',
    takes: 7,
    gain: 1.26,
    gap: 1120,
    priority: 3,
    hold: 0.52,
    duck: 0.59,
  },
  bite: {
    bank: 'bite',
    takes: 4,
    gain: 1.19,
    gap: 1150,
    priority: 3,
    hold: 0.48,
    duck: 0.61,
  },
  wound: {
    bank: 'grunt',
    takes: 7,
    gain: 0.8,
    gap: 1830,
    priority: 2,
    hold: 0.26,
    duck: 0.8,
  },
  rage: {
    bank: 'rage',
    takes: 5,
    gain: 1.42,
    gap: 1200,
    priority: 4,
    hold: 0.75,
    duck: 0.46,
  },
  death: {
    bank: 'death',
    takes: 2,
    gain: 1.2,
    gap: 3e3,
    priority: 5,
    hold: 3.5,
    duck: 0.53,
  },
}
function Ko(/** @type {string} */ s) {
  let { takes } = /** @type {Required<Voice>} */ (Object.values($t).find((n) => n.bank === s))
  return Array.from(
    {
      length: takes,
    },
    (n, e) => '/app/bosses/lion/voice/' + s + '-' + String.fromCharCode(97 + e) + '.mp3',
  )
}
/** @param {AudioBuffer[]} s */
function Qo(s, random = Math.random) {
  let set3 = /** @type {Set<AudioBuffer>} */ (new Set()),
    /** @type {AudioBuffer | undefined} */
    e,
    /** @type {AudioBuffer | undefined} */
    i
  function o() {
    return s.length > 1 || (s.length === 1 && e !== s[0])
  }
  function r() {
    if (!o()) return
    set3.size === s.length && set3.clear()
    let a = s.filter((c) => c !== e && !set3.has(c) && (s.length < 4 || c !== i))
    return ((i = e), (e = a[Math.floor(random() * a.length)]), set3.add(e), e)
  }
  return {
    get count() {
      return o() ? s.length : 0
    },
    next: r,
  }
}
function Jo(/** @type {AudioContext} */ s) {
  /** @type {PlayingVoice|null} */
  let t,
    n = 0
  /** @param {AudioBufferSourceNode} c */
  function e(c) {
    t?.source === c && ((n = s.currentTime + 0.33), (t = null))
  }
  /** @param {Voice} c */
  function i(c) {
    return c.priority === $t.growl.priority
      ? !t && s.currentTime >= n
      : t
        ? c.priority === $t.wound.priority
          ? s.currentTime >= t.hold + (t.priority === $t.rage.priority ? 0.43 : 0)
          : c.priority > t.priority || s.currentTime >= t.hold
        : !0
  }
  /** @param {Voice} c
   * @param {AudioBufferSourceNode} source
   * @param {GainNode} gain
   * @param {StereoPannerNode|null} panner */
  function o(c, source, gain, panner) {
    let currentTime = s.currentTime
    if (t) {
      let gain2 = t.gain.gain
      ;(gain2.cancelScheduledValues(currentTime),
        gain2.setValueAtTime(gain2.value, currentTime),
        gain2.linearRampToValueAtTime(0, currentTime + 0.046),
        t.source.stop(currentTime + 0.05))
    }
    t = {
      source,
      gain,
      panner,
      level: gain.gain.value,
      hold: currentTime + c.hold,
      priority: c.priority,
    }
  }
  /** @param {number} c */
  function r(c, /** @type {number} */ l) {
    if (!t) return
    let currentTime = s.currentTime
    ;(t.panner?.pan.setTargetAtTime(c, currentTime, 0.046), t.gain.gain.setTargetAtTime(t.level * l, currentTime, 0.064))
  }
  function a() {
    ;((t = null), (n = 0))
  }
  return {
    accepts: i,
    start: o,
    free: e,
    follow: r,
    reset: a,
  }
}

export { createLionCamera, Xo, $o, Zo, $t, Ko, Qo, Jo }
