// 莫罗战斗入口，协调资源、输入、逻辑步与渲染帧。
/** @import * as WardenViewTypes from '../combat/warden-view.ts' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as PresentationTypes from './morrow/presentation.ts' */
/** @import * as CombatTypes from '../../types/combat.ts' */
/** @import * as CrossingTypes from './morrow/crossing.ts' */
/** @import * as ContractsTypes from './morrow/contracts.ts' */
/** @import * as DuelTypes from './morrow/duel.ts' */
import '../shaders/morrow-sources.ts'
import '../animation/impact-poses.js'
import '../skills/guard.js'
import '../ui/hud.js'
import { createSoloKeys } from '../ui/settings.js'
import '../input/gamepad-bindings.js'
import '../ui/armory.js'
import { skillShortcut } from '../ui/skill-description.js'
import '../skills/fusion.js'
import '../scenes/citadel.js'
import '../shaders/forge-glsl.js'
import '../core/random.ts'
import { randomSeed, createCameraRig } from '../rendering/camera.js'
import { createTrinityEffects } from '../combat/damage.js'
import { e as lp } from '../characters/wardrobe.js'
import { a as uo } from '../effects/beam.js'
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
import '../audio/playback.js'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.ts'
import '../rendering/viewport.js'
import '../config/outfits.js'
import { b as dr } from '../input/pointer.js'
import { disposeGraphics } from '../rendering/dispose.js'
import { orderedWeapons } from '../core/loadout.ts'
import '../config/roster.js'
import '../config/evasion.ts'
import '../skills/get-skills.js'
import '../audio/skill-cues.js'
import '../audio/sample-bank.js'
import '../input/keyboard.js'
import '../core/next-frame.ts'
import '../skills/hammer.js'
import '../effects/hammer.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import { Xc as Scene } from '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../audio/mixer.js'
import '../config/clip-names.js'
import '../skills/labels.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
import { mirrorPaneCenter } from './morrow/mirror-panes.js'
import './morrow/traversal-math.js'
import './morrow/traversal.js'
import { Yp, battlePrompt } from './morrow/journey.js'
import './morrow/reflection.js'
import { journeyCaption, createJourneyRoute, endingCaption, Yl } from './morrow/crossing-effects.js'
import './morrow/arrival-effects.js'
import { br } from './morrow/motion-library.js'
import './morrow/stage-loader.js'
import './morrow/mirror-model.js'
import { ea, V1 } from './morrow/forge-materials.js'
import './morrow/forge-geometry.js'
import './morrow/fracture-effects.js'
import './morrow/rush-effects.js'
import './morrow/portal-effects.js'
import './morrow/counter-effects.js'
import './morrow/blade-effects.js'
import { createDuelCues } from './morrow/duel-timing.js'
import './morrow/prediction.js'
import './morrow/clinch.js'
import './morrow/signature.js'
import { createDuelDialogue, createResponseCues } from './morrow/dialogue.js'
import './morrow/warning-marks.js'
import './morrow/air-combo.js'
import './morrow/followups.js'
import './morrow/feints.js'
import './morrow/pursuit.js'
import './morrow/glass-break.js'
import './morrow/finisher.js'
import './morrow/duel-driver.js'
import { rs } from './morrow/battle.js'
import { createHallAudio, createBossScore, cameraRelativePan, Hf, Nf } from './morrow/audio.js'
import { Yg, createFractureAudio } from './morrow/hit-feedback.js'
import './morrow/camera.js'
import { jg, dangers, silentSteps, createMorrowReadout } from './morrow/readout.js'
import { m6, v6 } from './morrow/hud.js'
import { g6 } from './morrow/view.js'

async function createEncounter(/** @type {HTMLCanvasElement} */ t, /** @type {WardenViewTypes.EncounterConfig} */ { tier, loadout }, /** @type {URLSearchParams} */ params, /** @type {BoundariesTypes.WardrobeCache | undefined} */ assets, /** @type {{create?:PresentationTypes.StageFactory} | undefined} */ r, /** @type {PresentationTypes.StageFactory | undefined} */ o) {
  let [primary, secondary = null] = orderedWeapons(loadout),
    trinityEffects = createTrinityEffects(primary, secondary),
    cameraRig = createCameraRig()
  cameraRig.actionMode = !0
  let resolutionController = createResolutionController('morrow'),
    library = new br(loadout.sets, assets?.cast)
  o || library.preloadCombat()
  let p = !1,
    h = !1,
    m = library.loadTechniques.bind(library),
    v = library.load.bind(library)
  ;((library.loadTechniques = (...X) => ((p = !0), m(...X))), (library.load = (...X) => ((h = !0), v(...X))))
  let body = lp(primary, assets),
    audio = m6(primary),
    bossScore = createBossScore(audio),
    fractureAudio = createFractureAudio(audio),
    M = V1(audio),
    k = createDuelCues(audio),
    z = createResponseCues(audio),
    P = Nf(audio),
    soloKeys = createSoloKeys(),
    seed = randomSeed(),
    C = 0,
    /** @type {CombatTypes.FrameInput | null} */ input,
    /** @type {CrossingTypes.ButtonName | null} */ _,
    L = soloKeys,
    route = createJourneyRoute({
      tier,
      primary,
      rig: cameraRig,
      audio,
      cue(/** @type {string} */ X, /** @type {number | undefined} */ re) {
        if (X === 'answer') return Y.answer(/** @type {number} */ (re))
        if (X === 'stamp') return fractureAudio.step()
        k.cue(X)
      },
    })
  route.reset(seed)
   /** @param {ContractsTypes.DuelOptions} [X] */
  function R(X) {
    let re = new rs(X?.start, void 0, X?.stage ?? 'arena', {
      tier,
      primary,
      secondary,
      seed,
      approach: X?.approach,
    })
    return ((re.arrived = !!X), (re.dangers = dangers), re)
  }
  let battle2 = R(),
    D = uo(battle2),
    accents = (/** @type {InstanceType<typeof import('../effects/brush-strokes.js').b>} */ X, /** @type {BoundariesTypes.BeamActor} */ re, /** @type {number} */ we, /** @type {boolean | undefined} */ Te) => D(X, re, we, Te),
    weaponFX = trinityEffects?.weaponFX,
    graphics = o
      ? await o(t, {
          graphics: resolutionController,
          params,
          rig: cameraRig,
          battle: battle2,
          library,
          body,
          accents,
          weaponFX,
          primary,
          secondary,
        })
      : await g6(t, {
          assets,
          graphics: resolutionController,
          params,
          rig: cameraRig,
          battle: battle2,
          library,
          body,
          accents,
          weaponFX,
          primary,
          secondary,
          audio,
          fractureAudio,
          route,
        }),
    Z = graphics.camera ?? cameraRig.camera,
    N = Yl(graphics.scene ?? new Scene(), audio)
  audio.hall = createHallAudio(audio, Z)
  let B = Hf(audio, Z),
    Y = Yg(audio, Z, graphics.steps ?? silentSteps),
    J = createDuelDialogue(audio, Z, P)
  battle2.observeDialogue = J.observe
  let E = {
      message: '',
      expires: 0,
      attackCue: '斩击',
    },
    O = v6(soloKeys, E),
    U = !1
  function q() {
    U ||
      ((U = !0),
      N.dispose(),
      route.silence(),
      J?.dispose(),
      z.reset(),
      P.dispose(),
      B.reset(),
      Y.dispose(),
      k.reset(),
      audio.hall?.reset(),
      O.dispose(),
      graphics.dispose?.())
  }
  ;((resolutionController.readTargets = graphics.readTargets), (resolutionController.disposeTargets = q))
  try {
    ;(!resolutionController.renderer && graphics.renderer && (resolutionController.connect(graphics.renderer, void 0, graphics.backend), graphics.applyTier?.(resolutionController.tier)),
      o && library.hero && (!p || !h) && (await Promise.all([!p && library.loadTechniques(), !h && library.load()])))
  } catch (X) {
    throw (resolutionController.renderer ? disposeGraphics(/** @type {BoundariesTypes.ResolutionController & BoundariesTypes.DisposableScene} */ (resolutionController)) : (q(), graphics.renderer?.dispose?.()), X)
  }
  let phase = battle2.foe.mind.phase,
    he = !1,
    /** @type {DuelTypes.Decoy | null} */ ne = null
  return {
    rig: cameraRig,
    graphics: resolutionController,
    audio,
    bossScore,
    get battle() {
      return battle2
    },
    prepare: () => graphics.prepare?.(),
    sync: () => graphics.sync?.() ?? !1,
    redraw: () => graphics.redraw?.(),
    get journey() {
      return route.journey
    },
    get opening() {
      return route.opening
    },
    centerCamera() {
      route.journey
        ? ((cameraRig.look.yaw = 0), (cameraRig.look.pitch = dr().pitch), (route.journey.divePitch = null))
        : cameraRig.center(battle2.hero, battle2.boss)
    },
    get presenting() {
      return battle2.result === '胜利' && !N.frame?.done
    },
    relabel(/** @type {BoundariesTypes.KeyBindings} */ X) {
      ;((L = X), O.relabel(X))
    },
    controllerChanged(/** @type {PresentationTypes.Family} */ X, /** @type {PresentationTypes.Bindings} */ re) {
      ;((_ = X && re ? (we) => re.labelFor(we, X) : null), O.controllerChanged(X, re))
    },
    reset({ retry = !1 } = {}) {
      ;(J?.dispose(),
        N.reset(),
        (seed = randomSeed()),
        route.reset(seed, retry),
        (C = 0),
        (input = null),
        (battle2 = R()),
        (D = uo(battle2)),
        (phase = battle2.foe.mind.phase),
        (he = !1),
        (ne = null),
        (E.message = ''),
        (E.expires = 0),
        z.reset(),
        P.reset(),
        B.reset(),
        Y.reset(),
        k.reset(),
        audio.hall?.reset(),
        audio.streams?.reset(),
        (J = createDuelDialogue(audio, Z, P)),
        (battle2.observeDialogue = J.observe),
        cameraRig.reset(),
        graphics.reset?.(battle2),
        O.reset())
    },
    audible(/** @type {boolean} */ X) {
      X || (route.silence(), N.silence(), J?.pause(), P.silence(), B.reset(), k.reset(), z.reset())
    },
    step(/** @type {number} */ delta, /** @type {CombatTypes.FrameInput} */ re) {
      if (((C += delta * 1e3), (input = re), route.journey)) {
        let we = route.step(delta, re)
        ;(route.journey?.stage === 'miss' &&
          !battle2.result &&
          ((battle2.hero.hp = battle2.unit.health = 0), (battle2.combat.state.result = '战败'), P.silence()),
          we &&
            (graphics.enter?.(we.start),
            (battle2 = R(we)),
            (battle2.observeDialogue = J.observe),
            (D = uo(battle2)),
            k.reset(),
            fractureAudio.update(null, 0)))
        return
      }
      ;(battle2.result === '胜利' && re?.jump && N.skip(), battle2.step(delta, battle2.result ? void 0 : re))
    },
    draw(/** @type {number} */ X, /** @type {boolean} */ re) {
      let journey2 = route.journey
      if (journey2) {
        ;(audio.hall?.listen(journey2.player),
          (journey2.beat === 'stairs' || journey2.beat === 'replay') && Y.prepare(),
          !battle2.result && !route.opening?.speaking && P.approach(journey2, X),
          k.update(X, journey2.wind),
          fractureAudio.update(
            {
              active: journey2.active,
              onBridge: journey2.stage === 'run',
              distance: journey2.d,
              stress: journey2.stress,
            },
            X,
          ),
          graphics.travel ? graphics.travel(X) : graphics.render?.(battle2, X, re))
        let $ = journeyCaption(journey2),
          cinematic = !!route.opening?.directing,
          V = cinematic ? [_?.('jump') || skillShortcut(L, 'jump')[0], 'Skip'].filter(Boolean).join(' \xB7 ') : '',
          xe = cinematic ? null : Yp(journey2, L, _),
          cast = xe ? [xe.key, xe.label].filter(Boolean).join(' \xB7 ') : $
        return (
          O.update(battle2, xe ? '' : route.opening?.caption || $, V, xe),
          {
            name: jg,
            tag: '',
            health: 1,
            cast,
            approach: !0,
            cinematic,
          }
        )
      }
      let Te = N.update(battle2, C, !0, cameraRig.reduced, void 0, {
        dt: X,
        input,
        figures: graphics.figures,
      })
      Te && !Te.tier && Y.departure(Te)
      let mind = battle2.foe.mind,
        phase2 = mind.phase
      ;(phase2 !== phase &&
        (M(phase, phase2, mind.targetPhase),
        phase === 0 && phase2 > 0 && k.cue('lift'),
        phase < 1.79 && phase2 >= 1.79 && k.cue('collision'),
        (phase = phase2)),
        !he && ea(mind) && ((he = !0), k.cue('hush')),
        trinityEffects?.update(battle2),
        audio.hall?.listen(battle2.hero))
      let ue = P.update(battle2, X)
      ;(J.update(battle2, X), Y.prepare())
      let Pe = B.update(battle2, X)
      graphics.setReply?.(Pe)
      let morrowReadout = createMorrowReadout(battle2, X, E)
      ;(graphics.render?.(battle2, X, re, Te), Te && ((morrowReadout.cinematic = !Te.done), (morrowReadout.caption = Te.caption ?? endingCaption(Te.base))))
      let { hero, events } = battle2,
        elements = Z.matrixWorld.elements,
        Le = !battle2.result && mind.arena?.decoy
      Le && Le.tell === 'fracture' && ne !== Le && ((ne = Le), z.cue('decoyFracture', cameraRelativePan(hero, elements, Le), 0, Le))
      let Ne = 0
      for (let event of events) {
        let { kind, cue } = event
        if (kind === 'morrow') {
          if (cue === 'resonate') continue
          if (cue === 'arenaDecoy') {
            z.cue('ingress', cameraRelativePan(hero, elements, event), 0, event)
            continue
          }
          if (cue === 'behind') {
            let ve = event.step ? 0.42 : -0.52
            audio.play('morrow_step_return', event.step ? 0.139 : 0.115, event.step ? 1 : 0.94, !1, ve, {
              offset: 0,
              gate: 0.86,
              position: {
                x: ve,
                y: -1.2,
                z: event.step ? 1.85 : 3.15,
              },
            })
            continue
          }
          ;(cue === 'slam' || cue === 'airLand' || cue === 'airCrash' || cue === 'step') && fractureAudio.step()
          let xe = /** @type {number} */ (event.pane) >= 0,
            ye = event.site ?? (xe ? mirrorPaneCenter(/** @type {number} */ (event.pane)) : event),
            Ae = xe ? cameraRelativePan(hero, elements, ye) : event.pan
          z.cue(cue === 'decoy' ? 'perfectGap' : /** @type {string} */ (cue), Ae, event.note, ye) && P.accent(/** @type {string} */ (cue))
          continue
        }
        if (kind === 'footstep' && event.actor === battle2.boss) {
          !mind.split && mind.stage !== 'turn' && !battle2.result && Y.step(hero, event)
          continue
        }
        ;(kind === 'footstep' && fractureAudio.step(),
          kind !== 'death' &&
            (event.stolen &&
              kind === 'skillAudio' &&
              (/** @type {DuelTypes.DuelEvent | PresentationTypes.StolenVoice} */ (event).actor = {
                id: 102,
                weapon: event.weapon ?? battle2.boss.weapon,
              }),
            (events[Ne++] = event)))
      }
      return (
        (events.length = Ne),
        z.update(
          X,
          !ue &&
            !battle2.result &&
            !ea(mind) &&
            !mind.decision &&
            !mind.verdict &&
            mind.awake === 1 &&
            mind.stage !== 'turn' &&
            !mind.split &&
            !mind.future &&
            !mind.perfect,
        ),
        O.update(battle2, Te ? morrowReadout.caption : J.caption, '', battlePrompt(battle2, L, _)),
        morrowReadout
      )
    },
    dispose() {
      resolutionController.renderer ? disposeGraphics(/** @type {BoundariesTypes.ResolutionController & BoundariesTypes.DisposableScene} */ (resolutionController)) : q()
    },
  }
}
export { createEncounter, createMorrowReadout }
