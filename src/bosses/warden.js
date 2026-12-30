/** @import { Scene, WebGLRenderer } from 'three' */
/** @import { PlanarPoint, Position, WeaponFeedback, PoseActor, CameraFrame, DisposableScene } from '../../types/index.ts' */
/** @import { CombatEvent } from '../combat/runtime.ts' */
/** @import { Hazard, WardenFactory } from '../combat/warden.ts' */
/** @import { WardenFrame, MountedWarden, ActiveBoss, ImpactEvent, WardenReadout, OutfitCache, EncounterConfig } from '../combat/warden-view.ts' */
/** @typedef {InstanceType<typeof nt>} Wardrobe */
/** @typedef {InstanceType<typeof AudioMixer>} Mixer */
// 先准备动作、渲染器和音频，再把推进模拟与绘制分开交给会话。重绘视口时避免重复推进战斗。
import { WardenBattle, createWardenSimulation } from './warden-simulation.js'
import { d as $, h as wt } from '../effects/finishers.js'
import { b as C, c as rt, d as I, e as W, f as st, g as it } from '../animation/hammer.js'
import '../animation/cloth.js'
import './warden-patterns.js'
import '../combat/hazards.js'
import '../config/quality.ts'
import { a as tt, c as et, e as at } from '../audio/warden.js'
import '../effects/impact.js'
import '../rendering/visibility.js'
import '../scenes/citadel.js'
import '../shaders/forge-glsl.js'
import { randomSeed, CameraRig } from '../rendering/camera.js'
import { createTrinityEffects } from '../combat/damage.js'
import { c as nt, e as ct } from '../characters/wardrobe.js'
import { a as lt } from '../effects/beam.js'
import '../animation/motion-rig.js'
import '../effects/particles.js'
import { f as mt, h as dt } from '../animation/skeleton.js'
import '../skills/target.js'
import '../animation/moves.js'
import '../animation/clips.js'
import '../effects/weapon-trails.js'
import '../animation/locomotion.js'
import '../skills/projectiles.js'
import '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import '../combat/actions.ts'
import { f as ot } from '../audio/playback.js'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.ts'
import '../rendering/viewport.js'
import '../config/outfits.js'
import { a as ut } from '../input/pointer.js'
import { disposeGraphics } from '../rendering/dispose.js'
import { orderedWeapons } from '../core/loadout.ts'
import '../config/roster.js'
import '../config/evasion.ts'
import '../skills/get-skills.js'
import '../core/next-frame.ts'
import '../skills/hammer.js'
import '../effects/hammer.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import { Hc as Quaternion, Ic as Vector3 } from '../vendor/three-webgl.js'
import '../combat/unit.js'
import { AudioMixer } from '../audio/mixer.js'
import '../config/clip-names.js'
import '../skills/labels.js'
import {
  isBoss,
  isPrimaryEcho,
  clamp,
  lerp,
  angleDelta,
  smoothStep,
} from '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
var bt = ['swing', 'slam-1', 'slam-2', 'drive', 'boot', 'lift', 'fracture', 'plate'],
  kt = ['hurt-1', 'hurt-2', 'hurt-3', 'crush-1', 'crush-2', 'effort-1', 'effort-2'],
  set = new Set(['boss_swing', 'boss_atk', 'bk_leap']),
  set2 = new Set(['leap', 'windup'])
/** @param {Mixer} k */
function Mt(k) {
  let t = []
  k.effectMix = {
    ...k.effectMix,
    boss_death_3: {
      files: ['/app/motions/ors-sound/defeat.mp3'],
    },
  }
  for (let e of [...bt, ...kt]) {
    let M = 'ors-' + e
    ;(t.push(M),
      (k.effectMix[M] = {
        files: ['/app/motions/ors-sound/' + e + '.mp3'],
        vocal: kt.includes(e),
      }))
  }
  k.preload = [...t, ...k.preload.filter((e) => !set.has(e))]
  let /** @type {WeakSet<Hazard>} */ r,
    /** @type {number} */ s,
    /** @type {number} */ n,
    /** @type {number} */ c,
    /** @type {number} */ l,
    /** @type {boolean} */ o,
    /** @type {AudioParam|null} */ f,
    p = 0,
    m = 0,
    a = 0,
    d = 0,
    g = 0
  function w() {
    ;((r = new WeakSet()), (s = n = c = l = -1 / 0), (o = !1), (f = null))
  }
  w()
  /** @param {string} e @param {number} M @param {number} [F] @param {number} [b] */
  function h(e, M, F = 1, b = 0) {
    return k.play('ors-' + e, M, F, !1, b)
  }
  /** @param {number} e */
  function v(e) {
    ;(f && e - s < 1.6 && f.setTargetAtTime(0, /** @type {AudioContext} */ (k.ctx).currentTime, 0.012), (f = null))
  }
  /** @param {number} e @param {string} M @param {number} F @param {number} b */
  function i(e, M, F, b) {
    let V = h(M, F, b)
    V && (v(e), (f = V), (s = e))
  }
  /** @param {Hazard} e @param {number} M */
  function y(e, M) {
    if (e.fired || e.silent || r.has(e)) return
    let F = C(/** @type {Hazard & {swing:boolean}} */ (e))
    if (F === 'fracture') return
    let b = F === 'floor',
      V = F === 'boot' ? 1.42 : b ? 0.88 : 1.08 + 0.06 * (m % 3),
      z = e.impact - /** @type {number} */ (e.clock)
    if (z > 0.25 / V + 0.065 || (r.add(e), z < 0.13)) return
    let q = ++m % 2 ? -0.14 : 0.14
    ;(h('swing', b ? 0.65 : F === 'boot' ? 0.21 : 0.48, V, b ? 0 : q),
      b && M - n > 4 && M - s > 1.6 && (i(M, 'effort-' + (1 + (g++ % 2)), 0.29, 0.96), (n = M)))
  }
  /** @param {Hazard} e @param {boolean} M @param {boolean} F */
  function O(e, M, F) {
    let b = C(/** @type {Hazard & {swing:boolean}} */ (e))
    if (b === 'fracture') return h('fracture', 0.53)
    if (M) return h('drive', 0.32, 1.06)
    if (b === 'floor') {
      let V = [0.98, 1.04, 0.94, 1][p % 4],
        z = e.key === 'pursuit' && !e.strike ? 0.76 : 0.91
      h('slam-' + (1 + (p++ % 2)), z, V) || k.play('bk_slam', z)
    } else F && (b === 'boot' ? h('boot', 0.67) : h('drive', 0.65, /** @type {number} */ (e.strike) % 2 ? 1.06 : 0.94))
  }
  /** @param {WardenFrame} e */
  function x(e) {
    let { hero, boss, foe, events, visualTime } = e,
      q = !o && foe.stun > 0 && !e.charging
    o = foe.stun > 0
    let D = !1,
      X = !1,
      L = !1,
      R = !1,
      S
    for (let event of events) {
      if (event.actor === boss) {
        event.kind === 'overload' ? (L = !0) : set2.has(event.kind) && h('lift', event.kind === 'leap' ? 0.32 : 0.16, 0.86)
        continue
      }
      if (event.actor === hero) (event.kind === 'parry' && (D = !0), event.kind === 'hurt' && (X = !0))
      else if (!isPrimaryEcho(/** @type {PoseActor} */ (event.actor))) continue
      !event.impact ||
        !(/** @type {number} */ (event.damage ?? event.impactPower) > 0) ||
        (event.kind === 'finish' && (R = !0), (!S || S.weight < event.impact.weight) && (S = event.impact))
    }
    for (let event2 of events) event2.actor === boss && event2.cinder && O(event2.cinder, D, X)
    if (e.result) {
      foe.health <= 0 && v(visualTime)
      return
    }
    S && visualTime - l > 0.16 && (h('plate', 0.08 + S.weight * 0.14, 1.13 - S.weight * 0.32, 0.12 * S.side), (l = visualTime))
    let B = n === s ? 1 / 0 : visualTime - s,
      vt = S && !e.charging && !S.armored && S.weight >= 0.67 && B >= 0.56 && visualTime - c > 2
    if (L || R || (S && q) || vt) ((c = visualTime), i(visualTime, 'crush-' + (1 + (d++ % 2)), 0.64, 0.97))
    else if (D || (S && !e.charging && B >= (S.armored ? 1.9 : 1.35))) {
      let u = D ? 0.54 : (/** @type {WeaponFeedback} */ (S).armored ? 0.36 : 0.46) + /** @type {WeaponFeedback} */ (S).weight * 0.13
      i(visualTime, 'hurt-' + (1 + (a++ % 3)), u, a % 2 ? 0.97 : 1.04)
    }
    for (let danger of e.dangers) y(danger, visualTime)
  }
  /** @param {CombatEvent} e */
  function P(e) {
    return isBoss(/** @type {PoseActor} */ (e.actor)) && (!!e.cinder || set2.has(e.kind) || e.kind === 'heavy')
  }
  return {
    update: x,
    reset: w,
    covers: P,
  }
}
var A = class extends /** @type {new (...opts:ConstructorParameters<typeof CameraRig>)=>InstanceType<typeof CameraRig> & {lift:number}} */ (CameraRig) {
  /** @param {{actionMode?:boolean}} [options] */
  constructor({ actionMode = ut() } = {}) {
    ;(super({
      actionMode,
    }),
      (this.normalEye = new Vector3()),
      (this.normalRotation = new Quaternion()))
  }
  reset() {
    ;(super.reset(), (this.zone = null), (this.lift = 0))
  }
  /** @param {WardenFrame} t @param {number} r */
  follow(t, r) {
    ;(super.follow(t, r), this.frameCircle(t, r, Math.PI - this.look.yaw))
  }
  /** @param {WardenFrame} t @param {number} r @param {boolean} [s] */
  update(t, r, s) {
    ;(this.lift && (this.camera.position.copy(this.normalEye), (this.camera.fov = /** @type {number} */ (this.normalFov))),
      super.update(t, r, s),
      this.frameCircle(t, r, /** @type {number} */ (this.moveYaw)))
  }
  /** @param {WardenFrame} t @param {number} r @param {number} angle */
  frameCircle(t, r, angle) {
    let zone = t.foe.cast?.key === 'refuge' && !this.high && t.dangers.find((danger) => danger.key === 'refuge')
    if ((zone && (this.zone || (this.entryYaw = angle), (this.zone = zone)), !this.zone)) return
    if (((this.lift = clamp(this.lift + (zone ? r / 0.34 : -r / 0.48))), !this.lift)) {
      this.zone = null
      return
    }
    let { camera, zone: zone2, normalEye, normalRotation } = this,
      { hero } = t,
      fraction = smoothStep(this.lift)
    ;(!this.actionMode && !this.high && ((angle += angleDelta(angle, /** @type {number} */ (this.entryYaw)) * fraction), (this.moveYaw = angle)),
      normalEye.copy(camera.position),
      normalRotation.copy(camera.quaternion),
      (this.normalFov = camera.fov))
    let a = (hero.x + zone2.x) * 0.38,
      d = (hero.z + zone2.z) * 0.38,
      g = Math.max(Math.hypot(hero.x - a, hero.z - d) + 0.4, Math.hypot(zone2.x - a, zone2.z - d) + /** @type {number} */ (zone2.inner)),
      w = Math.max(12, 3.18 * g) * Math.max(1, 0.93 / camera.aspect),
      h = Math.min(w * 0.49, this.arenaLimit - Math.hypot(a, d) - 0.1)
    ;(camera.position.set(a - h * Math.sin(angle), Math.sqrt(w * w - h * h), d - h * Math.cos(angle)),
      camera.lookAt(a, 0, d),
      camera.position.lerp(normalEye, 1 - fraction),
      camera.quaternion.slerp(normalRotation, 1 - fraction),
      (camera.fov = lerp(this.normalFov, 60, fraction)))
    let { view, aspect } = camera
    ;(view?.enabled ? camera.setViewOffset(aspect, 1, view.offsetX, view.offsetY * (1 - fraction), aspect, 1) : camera.updateProjectionMatrix(),
      camera.updateMatrixWorld())
  }
}
var /** @type {(event: CombatEvent) => object | boolean} */ St = (k) => k.cinder || k.impact || k.kind === 'hurt' || k.kind === 'parry',
  Ft = 0.013,
  _ = class extends A {
    reset() {
      ;(super.reset(),
        (this.strength = 0),
        (this.age = this.duration = this.lastFall = 0),
        this.camera.view?.enabled && this.camera.clearViewOffset())
    }
    /** @param {Position} t @param {ActiveBoss} r */
    bossVisibility(t, r) {
      if (r.hp <= 0) return 1
      let s = super.bossVisibility(t, r)
      return s + (1 - s) * smoothStep(this.lift)
    }
    /** @param {CombatEvent[]} t @param {number} r */
    impact(t, r) {
      return (
        (/** @type {number} */ (this.age) += r),
        (/** @type {number} */ (this.age) >= /** @type {number} */ (this.duration) || this.high || this.reduced) && (this.strength = 0),
        !this.strength && !t.some(St) ? super.impact(t, r) : ((this.kick = 0), 0)
      )
    }
    /** @param {WardenFrame} t @param {number} r */
    follow(t, r) {
      ;(super.follow(t, r), this.recoil(t))
    }
    /** @param {WardenFrame} t @param {number} r @param {boolean} [s] */
    update(t, r, s) {
      ;(this.camera.view?.enabled && this.camera.clearViewOffset(), super.update(t, r, s), this.recoil(t))
    }
    /** @param {number} strength @param {number} duration @param {number} horizontal @param {number} vertical */
    pulse(strength, duration, horizontal, vertical) {
      ;(this.strength && strength <= this.strength * (1 - /** @type {number} */ (this.age) / /** @type {number} */ (this.duration)) ** 2) ||
        ((this.strength = strength), (this.duration = duration), (this.age = 0), (this.horizontal = horizontal), (this.vertical = vertical))
    }
    /** @param {PlanarPoint} position
     * @param {ActiveBoss} r
     * @param {CombatEvent|undefined} s
     * @param {boolean} n
     * @param {boolean} c
     * @param {number[]} l */
    incoming(position, r, s, n, c, l) {
      let cinder = s?.cinder,
        f = cinder && C(/** @type {Hazard & {swing:boolean}} */ (cinder)),
        position2 = cinder?.key === 'refuge' || !cinder ? r : /** @type {CombatEvent} */ (s),
        m = position.x - position2.x,
        a = position.z - position2.z,
        magnitude = Math.hypot(m, a),
        g = (m * l[0] + a * l[2]) / Math.max(1, magnitude)
      if (c) return this.pulse(0.66, 0.105, -0.48 * g, -0.86)
      if (f === 'floor' || f === 'fracture') {
        let v = f === 'fracture' ? 0.34 : /** @type {Hazard} */ (cinder).key === 'pursuit' && !/** @type {Hazard} */ (cinder).strike ? 0.76 : 1,
          i = 1 - smoothStep((magnitude - 1.5) / 13),
          y = Math.max(n ? 0.67 : 0, v * i)
        return this.pulse(y, 0.12 + 0.082 * y, 0.32 * g, 0.96)
      }
      if (!n) return
      if (f === 'boot') return this.pulse(0.5, 0.1, 0.65 * g, -0.7)
      if (cinder?.key === 'rising') return this.pulse(0.76, 0.14, 0.34 * g, -0.94)
      if (!cinder) return this.pulse(0.63, 0.14, 0.46 * g, 0.85)
      let angle = cinder.yaw ?? r.yaw,
        h = Math.cos(angle) * l[0] - Math.sin(angle) * l[2]
      this.pulse(cinder.swing ? 0.48 : 0.69, 0.13, (/** @type {number} */ (cinder.strike) % 2 ? -0.8 : 0.8) * h, 0.58)
    }
    /** @param {ImpactEvent} event @param {number[]} s */
    outgoing({ actor, impact }, s) {
      let { travel, overhead, side = 1, kick } = impact
      if (!(kick > 0)) return
      let f = 0.85 * clamp(kick)
      if (!travel) return this.pulse(f, 0.09 + 0.09 * f, overhead ? 0 : 0.65 * side, overhead ? 1 : 0.65)
      let angle = actor.displayYaw ?? actor.yaw,
        sine = Math.sin(angle),
        cosine = Math.cos(angle),
        d = cosine * travel.x + sine * travel.z,
        g = cosine * travel.z - sine * travel.x,
        w = d * s[0] + g * s[2],
        h = Math.max(Math.abs(travel.y), 0.32 * (1 - Math.abs(w)))
      this.pulse(f, 0.09 + 0.09 * f, w, travel.y > 0 ? -h : h)
    }
    /** @param {WardenFrame} frame */
    recoil({ hero, boss, events, foe, result }) {
      if (this.high || this.reduced) return
      let { camera } = this,
        elements = camera.matrixWorld.elements,
        f = !1,
        p = !1,
        m
      for (let event of events)
        (event.actor === boss && event.cinder && (m = event),
          event.actor === hero && (event.kind === 'hurt' && (f = !0), event.kind === 'parry' && (p = !0)),
          event.impact && (event.actor === hero || isPrimaryEcho(/** @type {PoseActor} */ (event.actor))) && this.outgoing(/** @type {ImpactEvent} */ (event), elements))
      if (((m || f || p) && this.incoming(hero, boss, m, f, p, elements), result === '胜利')) {
        let lastFall = rt(foe)
        ;(lastFall >= W && /** @type {number} */ (this.lastFall) < W
          ? this.pulse(0.39, 0.146, 0, 1)
          : lastFall >= I && /** @type {number} */ (this.lastFall) < I && this.pulse(0.19, 0.1, 0, 1),
          (this.lastFall = lastFall))
      }
      if (!this.strength) return
      let a = /** @type {number} */ (this.age) / /** @type {number} */ (this.duration),
        d = Ft * this.strength * Math.cos(a * 2.5 * Math.PI) * (1 - a) ** 2 * (1 - this.lift),
        { view, aspect } = camera,
        h = view?.enabled ? view.offsetX : 0,
        v = view?.enabled ? view.offsetY : 0
      camera.setViewOffset(aspect, 1, h + /** @type {number} */ (this.horizontal) * d, v + /** @type {number} */ (this.vertical) * d, aspect, 1)
    }
  }
/** @param {HTMLCanvasElement} k
 * @param {EncounterConfig} options
 * @param {URLSearchParams} s
 * @param {OutfitCache} [n]
 * @param {{create?:WardenFactory}} [c]
 * @param {typeof wt} [l] */
async function createEncounter(k, { tier, loadout }, s, n, c, l = wt) {
  let [o, f = null] = orderedWeapons(loadout),
    trinityEffects = createTrinityEffects(o, f),
    m = c?.create ?? createWardenSimulation,
    wardenBattle = /** @type {MountedWarden} */ (new WardenBattle(tier, o, f, (y) =>
      m({
        ...y,
        seed: randomSeed(),
      }),
    )),
    rig = new _(),
    library = new nt(loadout.sets, n?.cast).preloadCombat(),
    audioMixer = new AudioMixer(at(o, tt, ot)),
    h = et(audioMixer),
    resolutionController = createResolutionController('warden'),
    i = await l(k, rig, s, {
      library,
      graphics: resolutionController,
      battle: wardenBattle,
      body: ct(o, n),
      accents: lt(wardenBattle),
      weaponFX: trinityEffects?.weaponFX,
      /** @param {Scene} y @param {Wardrobe|undefined} O @param {Promise<import('../animation/library.ts').Body|null>|null|undefined} x @param {import('../animation/library.ts').Finish} [bossFinish] */
      async castFactory(y, O, x, bossFinish) {
        let [e, M] = await Promise.all([mt(O, x, bossFinish, { standaloneBoss: true }), st()])
        return dt(y, {
          ...e,
          bossFinish,
          bossDeform: M(wardenBattle, rig.reduced),
        })
      },
      createStage: /** @param {Scene} y @param {WebGLRenderer} O @param {boolean} x */ (y, O, x) => $(y, O, x, it.bind(null, wardenBattle)),
    })
  ;((resolutionController.readTargets = i.readTargets), (resolutionController.disposeTargets = i.dispose))
  try {
    await Promise.all([library.loadTechniques(), library.load()])
  } catch (y) {
    throw (disposeGraphics(/** @type {typeof resolutionController & DisposableScene} */ (resolutionController)), y)
  }
  return {
    rig,
    graphics: resolutionController,
    battle: wardenBattle,
    audio: audioMixer,
    bossScore: Mt(audioMixer),
    prepare: i.prepare,
    sync: i.sync,
    redraw: i.redraw,
    reset() {
      ;(wardenBattle.reset(tier, o, f), h.reset(), rig.reset(), i.reset())
    },
    step: /** @param {number} y @param {PlanarPoint} O */ (y, O) => wardenBattle.step(y, O),
    /** @param {number} y @param {boolean} O */
    draw(y, O) {
      ;(h.update(wardenBattle), trinityEffects?.update(wardenBattle), i.render(wardenBattle, y, O))
      let /** @type {WardenReadout} */ readout = wardenBattle.readout
      return (
        (readout.tag = '阶段 ' + readout.phase),
        (readout.cast = readout.staggered ? 'Staggered' : readout.threat?.name),
        tier !== 'easy' && readout.threat?.kind === 'nova' && (readout.cue = '#7fffd1'),
        (readout.progress = readout.staggered ? null : readout.threat?.progress),
        readout
      )
    },
  }
}
export { createEncounter }
