/** @import { BrowserLionView, MixerConstructor, LionContext, Attack, SoundCue, Duck, Samples, Point, PendingCue, SoundBus, LionFactory, LionReadout, Voice } from '../combat/lion.ts' */
/** @import { TrinityFrame } from '../combat/runtime.ts' */
/** @import { LionGpuView, LionFrame, DisposableScene, Position } from '../../types/index.ts' */
/** @import { Camera } from 'three' */
/** @import { EncounterConfig, OutfitCache } from '../combat/warden-view.ts' */
// 奥瑞尔战斗入口、输入与表现层连接。
/** @import * as PlatformTypes from '../../types/platform.ts' */
/** @import * as ContractsTypes from './lion/contracts.ts' */
/** @import * as IdleTypes from '../animation/idle.ts' */
import { p as pi } from '../scenes/environment.js'
import { lionAttacks } from '../combat/ai.js'
import '../animation/lion.js'
import { b as Ws, d as Vs, e as Hs } from '../audio/warden.js'
import '../effects/impact.js'
import '../rendering/visibility.js'
import '../core/random.ts'
import { randomSeed } from '../rendering/camera.js'
import { createTrinityEffects } from '../combat/damage.js'
import { c as Qs, e as Js } from '../characters/wardrobe.js'
import '../effects/beam.js'
import '../animation/motion-rig.js'
import '../effects/particles.js'
import '../animation/skeleton.js'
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
import { g as Os } from '../audio/playback.js'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.ts'
import '../rendering/viewport.js'
import '../config/outfits.js'
import '../input/pointer.js'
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
import { Mc as Vector4 } from '../vendor/three-webgl.js'
import '../combat/unit.js'
import { e as si, AudioMixer } from '../audio/mixer.js'
import '../config/clip-names.js'
import { cueFiles } from '../skills/labels.js'
import { clamp as clampRef } from '../animation/idle.ts'
import { assetRoot } from '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
import './lion/physics-math.js'
import './lion/physics-body.js'
import './lion/physics-constraints.js'
import './lion/physics-world.js'
import './lion/ragdoll.js'
import './lion/grapple.js'
import './lion/driver.js'
import { createLionFight, readLionStatus, stepLionFight } from './lion/patterns.js'
import { createLionCamera, Xo, $o, Ko, Qo, Jo } from './lion/camera.js'
import { tr, nr, sr, ir, or, ar, Rl } from './lion/audio.js'

var LionMixer = class extends /** @type {MixerConstructor} */ (AudioMixer) {
    /** @param {AudioNode} t */
    connectOutput(t) {
      ;((this.master = /** @type {AudioContext} */ (this.ctx).createGain()),
        this.master.connect(t),
        this.applyVolume(!0),
        (this.output = /** @type {AudioContext} */ (this.ctx).createGain()),
        (this.output.gain.value = 0.78),
        this.output.connect(this.master))
    }
    applyVolume(t = !1) {
      this.setGain(this.master, this.volume, t)
    }
    applyLevels(t = !1) {
      ;(super.applyLevels(t), this.arena?.applyLevels())
    }
    /** @param {LionContext} t */
    score(t) {
      t.phase !== 'fight' ||
        !t.integrated ||
        t.boss.hp > 0.5 ||
        this.theme !== 'music_combat' ||
        ((this.theme = 'music_rage'), this.mix())
    }
    /** @param {Duck|null} t */
    duck(t) {
      if (!this.output) return
      this.ducking = t && (t.bank ? 'voices' : 'effects')
      let gain = this.output.gain,
        currentTime = /** @type {AudioContext} */ (this.ctx).currentTime
      gain.cancelScheduledValues(currentTime)
      let i = t?.duck ?? 1
      ;(gain.setTargetAtTime(0.78 * i, currentTime, t ? 0.017 : 0.072), t && gain.setTargetAtTime(0.78, currentTime + t.hold, 0.14))
    }
    load(/** @type {string} */ t) {
      if (t !== 'boss_death_3' && t !== 'boss_roar_5') return super.load(t)
    }
  },
  /** @type {Record<string,SoundCue>} */
  rr = {
    ...tr,
    jump: {
      gap: 150,
      layers: [
        ['dash', 0.18, 1.23],
        ['stone', 0.09, 0.92],
      ],
    },
    evade: {
      gap: 180,
      layers: [['evade', 0.26, 1.15]],
    },
    swing: {
      gap: 105,
      layers: [
        ['wind', 0.61, 1.05, 0.08],
        ['hero_swing_heavy', 0.38, 1.11, 0.08],
      ],
    },
    hit: {
      gap: 80,
      layers: [['hit_boss', 0.37, 1.03, 0.055]],
    },
    hurt: {
      gap: 240,
      layers: [
        ['hit_hero', 0.38],
        ['hero_hurt', 0.26],
      ],
    },
    counter: {
      gap: 180,
      resonant: !0,
      layers: [
        ['parry', 0.68],
        ['armor_ring', 0.21, 1.19],
      ],
    },
    win: {
      gap: 1800,
      layers: [
        ['bell', 0.2],
        ['arrival', 0.29, 1, 0],
      ],
    },
    down: {
      gap: 1500,
      layers: [
        ['land', 0.78, 0.67],
        ['hero_hurt', 0.35, 0.83],
      ],
    },
  }
function Nl(/** @type {string} */ s) {
  return or[/** @type {keyof typeof or} */ (s)] ?? cueFiles(s).map((t) => assetRoot + 'audio/' + t)
}
/** @param {Map<string,AudioBuffer[]>} n */
function ql(/** @type {AudioContext} */ s, /** @type {keyof typeof ar} */ t, n) {
  let e = ar[t]
  return {
    previous: -1,
    count: e,
    /** @param {number} i */
    take(i) {
      return (
        n.has(t) ||
          n.set(
            t,
            Array.from(
              {
                length: e,
              },
              (o, r) => si(s, t, r),
            ),
          ),
        /** @type {AudioBuffer[]} */ (n.get(t))[i]
      )
    },
  }
}
/** @param {Samples} s */
function Ll(s) {
  if (s.next) return s.next()
  let t = Math.floor(Math.random() * s.count)
  return ((s.previous = t === s.previous ? (t + 1) % s.count : t), s.take(s.previous))
}
function cr(/** @type {InstanceType<typeof LionMixer>} */ s, { solo = !1 } = {}) {
  /** @type {Record<string,SoundCue>} */
  let n = solo
      ? {
          ...rr,
          ...$o,
        }
      : rr,
    /** @type {AudioContext} */ battle2,
    /** @type {GainNode} */
    i,
    /** @type {ReturnType<typeof Jo>} */
    o,
    /** @type {SoundBus | ReturnType<typeof ir>} */
    arena,
    a = s instanceof LionMixer,
    c = !1,
    /** @type {Set<AudioBufferSourceNode>} */
    set3 = new Set(),
    /** @type {Map<string, Samples>} */
    map = new Map(),
    /** @type {Map<string, number>} */
    map2 = new Map(),
    /** @type {Map<string, PendingCue>} */
    map3 = new Map(),
    f = sr(v, (z, A) => o?.follow(z, A), solo)
  function m() {
    ;(map3.clear(), o?.reset(), arena?.reset(), s?.duck(null), map2.clear())
    for (let set3Item of set3) set3Item.stop()
    set3.clear()
  }
  function g() {
    if (battle2.state === 'running')
      for (let [z, { pan, until, volume, pitch }] of map3)
        performance.now() > until ? map3.delete(z) : /** @type {Samples} */ (map.get(n[z].layers[0][0])).count && (map3.delete(z), v(z, pan, volume, pitch))
  }
  /** @param {AudioBuffer[]} z @param {Voice} [x] */
  async function y(z, /** @type {string[]} */ A, x) {
    let C = x ? Math.floor(Math.random() * A.length) : 0
    for (let index = 0; index < A.length; index++) {
      let S = A[(C + index) % A.length]
      try {
        if (a) {
          let k = await s.sampleFile(S)
          if (!k) continue
          z.push(k)
        } else {
          let k = await fetch(S)
          if (!k.ok) continue
          z.push(await battle2.decodeAudioData(await k.arrayBuffer()))
        }
      } catch {
        continue
      }
      map3.size && g()
    }
  }
  function w() {
    if (!(c || globalThis.document?.hidden || !globalThis.AudioContext)) {
      if (!battle2) {
        if (a) {
          if ((s.ctx || s.unlock(), !s.master)) return
          battle2 = /** @type {AudioContext} */ (s.ctx)
        } else
          try {
            battle2 = new AudioContext()
          } catch {
            return
          }
        if (((o = Jo(battle2)), (i = battle2.createGain()), (i.gain.value = 0.78), s?.master)) i.connect(s.master)
        else {
          let dynamicsCompressor = battle2.createDynamicsCompressor()
          ;((dynamicsCompressor.threshold.value = -10), i.connect(dynamicsCompressor).connect(battle2.destination))
        }
        ;((arena = ir(battle2, i)),
          a && ((arena = Rl(/** @type {LionMixer & {ctx:AudioContext}} */ (s), arena)), (s.arena = arena)),
          globalThis.document?.addEventListener('visibilitychange', () => {
            document.hidden && m()
          }))
        for (let z of Object.values(n))
          for (let [A] of z.layers) {
            if (map.has(A)) continue
            let x = Object.hasOwn(ar, A) ? ql(battle2, /** @type {keyof typeof ar} */ (A), s?.clips ?? new Map()) : nr(battle2, A)
            if (x) {
              map.set(A, x)
              continue
            }
            let clip = s?.clips?.get(A),
              B = clip ?? []
            ;(map.set(
              A,
              z.call
                ? Qo(B)
                : {
                    previous: -1,
                    get count() {
                      return B.length
                    },
                    take: /** @param {number} S */ (S) => B[S],
                  },
            ),
              clip || y(B, Xo[A] ?? (z.call ? Ko(A) : Nl(A)), z.call))
          }
      }
      ;(battle2.state === 'suspended' || battle2.state === 'interrupted') &&
        battle2
          .resume()
          .then(g)
          .catch(() => {})
    }
  }
  /** @param {string} z */
  function v(z, pan = 0, volume = 1, pitch = 1) {
    if (!battle2 || c || globalThis.document?.hidden || !Object.hasOwn(n, z)) return
    let { gap, layers, call, priority, duck, resonant, yields } = n[z],
      I = call ?? yields,
      /** @type {"voices"|"effects"} */
      W = I ? 'voices' : 'effects',
      level = s?.levels?.[W]
    if ((I && (s?.speech === !1 || level === 0)) || (I && !o.accepts(I))) return
    let N = performance.now()
    if (!(N < (map2.get(z) ?? 0) || (!call && !priority && set3.size >= 16))) {
      if (battle2.state !== 'running' || !/** @type {Samples} */ (map.get(layers[0][0])).count) {
        map3.set(z, {
          pan,
          until: N + (call ? 350 : 150),
          volume,
          pitch,
        })
        return
      }
      ;(map2.set(z, N + gap), duck && level !== 0 && s?.duck(duck))
      for (let [G, Y, L = 1, ut = 0.025, vt = 0] of layers) {
        if (G === 'hero_hurt' && s?.fighter) {
          s.play(G, Y * volume, 1, !1, pan)
          continue
        }
        if (level === 0 || (G === 'hero_hurt' && s?.speech === !1)) continue
        let Kt = /** @type {Samples} */ (map.get(G))
        if (!Kt.count) continue
        let bufferSource = battle2.createBufferSource()
        ;((bufferSource.buffer = /** @type {AudioBuffer} */ (Ll(Kt))), (bufferSource.playbackRate.value = pitch * L * (1 + (Math.random() * 2 - 1) * ut)))
        let gain = battle2.createGain()
        ;((gain.gain.value = volume * Y * (a ? 1 : (level ?? 1))), bufferSource.connect(gain))
        let Jt = (pan || call) && battle2.createStereoPanner ? battle2.createStereoPanner() : null
        ;(Jt && ((Jt.pan.value = clampRef(pan, -1, 1)), gain.connect(Jt)),
          arena.route(Jt ?? gain, !!call, !!resonant, W),
          call && (o.start(call, bufferSource, gain, Jt), s?.duck(call)),
          set3.add(bufferSource),
          (bufferSource.onended = () => {
            ;(call && o.free(bufferSource), set3.delete(bufferSource), bufferSource.disconnect(), gain.disconnect(), Jt?.disconnect())
          }),
          bufferSource.start(0, vt))
      }
    }
  }
  function b(/** @type {boolean} */ z) {
    ;((c = !!z), c && m())
  }
  /** @param {Camera} x */
  function M(/** @type {ContractsTypes.AttackContext} */ z, /** @type {number} */ A, x) {
    ;(map3.size && g(), s?.score?.(z), f.update(z, A, x))
  }
  return {
    unlock: w,
    play: v,
    setMuted: b,
    reset: m,
    hunt: f.hunt,
    contact: f.contact,
    resolve: f.resolve,
    update: M,
  }
}
var set4 = new Set(['clamp', 'wrench', 'fling', 'slam', 'bounce', 'body'])
/** @param {Pick<LionGpuView,"fx"|"lion">} s
 * @param {ReturnType<typeof cr>} t
 * @param {Point} i
 * @param {number} [o] */
function lr(s, t, /** @type {ContractsTypes.AttackContext} */ n, /** @type {string} */ e, i, o) {
  if (e === 'spent') return s.lion.spend(/** @type {number} */ (o))
  if (e === 'land' && n.profile && i === n.sun) return s.fx.burst(e, /** @type {Position} */ (i), /** @type {Attack} */ (n.attack))
  let r = (i.x - n.player.x) * 0.077
  if (set4.has(e)) {
    ;(t.contact(e, i, n, o), s.fx.burst(e === 'body' ? 'bounce' : e, /** @type {Position} */ (i), /** @type {Attack} */ (n.attack), o))
    return
  }
  if (t.resolve?.(e, n)) return s.fx.burst(e, /** @type {Position} */ (i), /** @type {Attack} */ (n.attack))
  if (e === 'wound') return t.hunt(e, i, n, /** @type {number} */ (o))
  ;(e === 'win' && t.play('death', r),
    e === 'down' && t.play('roar', (n.boss.x - n.player.x) * 0.077),
    e === 'tell' && !n.hunt && t.hunt(e, i, n, /** @type {number} */ (o)),
    e === 'hurt' && n.integrated && t.play('crush', r),
    n.hunt && n.phase === 'fight' && (!n.integrated || !['counter', 'swipe'].includes(e))
      ? t.hunt(e, i, n, /** @type {number} */ (o))
      : e === 'swipe'
        ? t.play('swing', r)
        : ['hit', 'hurt', 'tell'].includes(e) || t.play(e, r),
    s.fx.burst(e, /** @type {Position} */ (i), /** @type {Attack} */ (n.attack)))
}
/** @param {Camera} camera */
function createLionReadout(camera) {
  let prompt = {
    label: 'Strike the sun',
    binding: 'attack',
    position: new Vector4(),
  }
  return (/** @type {ContractsTypes.AttackContext} */ n) => {
    /** @type {LionReadout} */
    let e = readLionStatus(n)
    if (n.battle.result) return e
    if (n.phase === 'exposed')
      (prompt.position.set(/** @type {Point} */ (n.sun).x, 0.75, /** @type {Point} */ (n.sun).z, 1).applyMatrix4(camera.matrixWorldInverse),
        (prompt.position.y += 0.98),
        prompt.position.applyMatrix4(camera.projectionMatrix),
        (e.prompt = prompt),
        (e.tag = 'Eclipse'))
    else {
      e.tag = 'Locks ' + /** @type {NonNullable<LionReadout["locks"]>} */ (e.locks).left + ' / ' + /** @type {NonNullable<LionReadout["locks"]>} */ (e.locks).total
      let attack2 = n.attack
      attack2 && !n.grab && attack2.elapsed < attack2.wind && !attack2.damaged && !attack2.evaded && (e.progress = 1 - attack2.elapsed / attack2.wind)
    }
    return e
  }
}
/** @param {HTMLCanvasElement} s
 * @param {EncounterConfig} options
 * @param {URLSearchParams} params
 * @param {OutfitCache} [i]
 * @param {{repeatOpener?:boolean}} [o]
 * @param {LionFactory} [r] */
async function createEncounter(s, { tier, loadout }, params, i, o, r) {
  let [primary, c = null] = orderedWeapons(loadout),
    trinityEffects = createTrinityEffects(primary, c),
    matches = matchMedia('(pointer: coarse)').matches,
    resolutionController = createResolutionController('lion'),
    library = new Qs(loadout.sets, i?.cast).preloadCombat(),
    body = Js(primary, i),
    graphics = r
      ? await r(s, {
          graphics: resolutionController,
          params,
          body,
          library,
          weaponFX: trinityEffects?.weaponFX,
          primary,
          alternate: c,
        })
      : /** @type {BrowserLionView} */ (await pi(s, !0, !0, body, library, trinityEffects?.weaponFX, /** @type {PlatformTypes.RenderSettings["tier"]} */ (resolutionController.tier)))
  ;((resolutionController.readTargets = graphics.readTargets), (resolutionController.disposeTargets = graphics.dispose))
  try {
    ;(resolutionController.connect(graphics.renderer, void 0, graphics.backend), graphics.applyTier(/** @type {PlatformTypes.RenderSettings["tier"]} */ (resolutionController.tier)))
  } catch (x) {
    throw (disposeGraphics(/** @type {DisposableScene} */ (resolutionController)), x)
  }
  let rig = createLionCamera(graphics.camera, {
      solo: !0,
    }),
    lionReadout = createLionReadout(graphics.camera),
    audio = new LionMixer(Hs(primary, Ws, Os)),
    v = Vs(audio),
    b = cr(audio, {
      solo: !0,
    }),
    hard = tier !== 'easy',
    /** @type {ContractsTypes.AttackContext} */ z
  /** @param {Point} C @param {number} [B] */
  function A(/** @type {string} */ x, C, B) {
    lr(graphics, b, z, x, C, B)
  }
  return {
    rig,
    graphics: resolutionController,
    audio,
    get battle() {
      return z.battle
    },
    prepare: graphics.prepare,
    redraw: graphics.render,
    sync() {
      let x = resolutionController.sample(),
        C = x ? graphics.applyTier(/** @type {PlatformTypes.RenderSettings["tier"]} */ (x)) : graphics.syncViewport()
      return (C && resolutionController.reset(), C || !!x)
    },
    reset() {
      ;(graphics.fx.reset(), graphics.lion.reset(), b.reset(), v.reset())
      let previousOpener = z?.spent[0]
      if (
        ((z = createLionFight({
          solo: !0,
          hard,
          nightmare: tier === 'nightmare',
          primary,
          secondary: c,
          touch: matches,
          direct: !0,
          emit: A,
          seed: randomSeed(),
        })),
        o?.repeatOpener || (z.previousOpener = previousOpener),
        !hard)
      )
        for (let lionAttack of lionAttacks) lionAttack.hard && graphics.lion.spend(lionAttack.id)
      rig.reset(!1)
    },
    /** @param {boolean} x */
    audible(x) {
      ;(b.setMuted(!x), x && b.unlock())
    },
    step: (/** @type {number} */ x, /** @type {IdleTypes.PlanarPoint} */ C) => stepLionFight(z, C, x),
    draw(/** @type {number} */ x, /** @type {boolean} */ C) {
      return (
        v.update(z),
        trinityEffects?.update(/** @type {TrinityFrame} */ (z.battle)),
        rig.update(z, x, graphics.fx.shake, !1, C),
        graphics.draw(/** @type {LionFrame & LionContext} */ (z), x, /** @type {PlatformTypes.LionRecoil|undefined} */ (rig.recoil)),
        b.update(z, x, graphics.camera),
        lionReadout(z)
      )
    },
  }
}
export { createEncounter, createLionReadout }
