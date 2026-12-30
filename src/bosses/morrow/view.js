/** @import * as Mo from './stage-types.ts' */
/** @import * as THREE from 'three' */
// 连接画布、场景和分辨率控制器。
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import { createTrinityEffects } from '../../combat/damage.js'
import { k as wl } from '../../effects/particles.js'
import { a as dl } from '../../skills/projectiles.js'
import { observeViewport } from '../../rendering/viewport.js'
import { Ne as WebGLRenderer, Xc as Scene, _ as xd } from '../../vendor/three-webgl.js'
import { Kh, e1 } from './arrival-effects.js'
import { _1 } from './stage-loader.js'
import { L1, E1, su } from './mirror-model.js'
import { ea, fu } from './forge-materials.js'
import { e0 } from './counter-effects.js'
import { Du, Wu } from './blade-effects.js'
import { ff } from './warning-marks.js'
import { Zf } from './audio.js'
import { Jf, td, ad } from './hit-feedback.js'
import { createDuelCamera } from './camera.js'
import { effectQuality } from './readout.js'

async function g6(
  /** @type {HTMLCanvasElement} */ canvas,
  /** @type {PresentationTypes.ViewOptions} */ {
    assets,
    graphics,
    rig,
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
  },
) {
  let webGLRenderer = new WebGLRenderer({
    canvas,
    antialias: !0,
    powerPreference: 'high-performance',
  })
  ;((webGLRenderer.toneMapping = xd),
    (webGLRenderer.toneMappingExposure = 1.07),
    (webGLRenderer.debug.onShaderError = (U, q, Q, he) => {
      throw new Error(
        [U.getProgramInfoLog(q), U.getShaderInfoLog(Q), U.getShaderInfoLog(he)].filter(Boolean).join(' '),
      )
    }))
  let scene = new Scene(),
    camera = rig.camera,
    x = !!rig.reduced,
    g = createDuelCamera(rig, !0),
    /** @type {ReturnType<typeof Kh> | undefined} */ y,
    /** @type {ReturnType<typeof e1> | undefined} */ w
  function M(/** @type {PresentationTypes.Frame|Mo.TimedEnding | null | undefined} */ U) {
    ;(U?.tier && !U.done && (y ??= Kh(scene)), y?.update(U))
  }
  let /** @type {ReturnType<typeof e0>} */ material,
    /** @type {ReturnType<typeof observeViewport>} */ z,
    /** @type {Awaited<ReturnType<typeof _1>>} */ figures,
    /** @type {ReturnType<typeof ff>} */ b,
    /** @type {ReturnType<typeof Jf>} */ T,
    /** @type {ReturnType<typeof td>} */ C,
    /** @type {ReturnType<typeof ad>} */ S,
    /** @type {ReturnType<typeof Du>} */ _,
    /** @type {ReturnType<typeof su>} */ L,
    /** @type {ReturnType<typeof Zf>} */ A,
    /** @type {ReturnType<typeof fu>} */ R,
    /** @type {ReturnType<typeof Wu>} */ F,
    /** @type {ReturnType<typeof wl>} */ D,
    /** @type {ReturnType<typeof dl>} */ I,
    /** @type {ReturnType<typeof createTrinityEffects>} */ G,
    /** @type {Mo.Model|null} */
    H = null,
    /** @type {DuelTypes.Decoy|null} */
    Z = null,
    /** @type {PresentationTypes.Reply | null | undefined} */ N = null,
    /** @type {DuelTypes.DuelEvent[]} */ events = [],
    Y = () => material?.restoreReflections?.()
  function J() {
    ;(canvas.removeEventListener('webglcontextrestored', Y),
      z?.dispose?.(),
      y?.dispose(),
      w?.dispose(),
      R?.dispose?.(),
      F?.dispose?.(),
      D?.dispose?.(),
      I?.dispose?.(),
      b?.dispose?.(),
      T?.reset?.(),
      T?.dispose?.(),
      C?.dispose?.(),
      S?.dispose?.(),
      _?.dispose?.(),
      L?.dispose?.(),
      A?.dispose?.(),
      figures?.dispose?.(),
      material?.dispose?.())
  }
  function E(/** @type {BoundariesTypes.ResolutionController['tier'] | undefined} */ U) {
    return U ? (z?.setPixelLimit(U.pixels), material?.setQuality?.(effectQuality(U)), !0) : !1
  }
  try {
    ;(graphics.connect(webGLRenderer),
      (material = e0(scene, webGLRenderer, !0, {
        quality: effectQuality(graphics.tier),
      })),
      canvas.addEventListener('webglcontextrestored', Y),
      (z = observeViewport(
        canvas,
        camera,
        webGLRenderer,
        {
          setSize() {},
        },
        graphics.tier.pixels,
      )),
      E(graphics.tier),
      z.sync(),
      route.journey.tier === 'nightmare' && material.prepareNightmare(camera),
      (figures = await _1(
        scene,
        (U, q) => {
          route.journey && (audio.footstep(), route.journey.plant?.(q), material.steps?.step(q, !1), fractureAudio.step())
        },
        !0,
        {
          primary,
          secondary,
          library,
          body,
          renderer: webGLRenderer,
          outfit: E1,
          wardrobe: () => L1(webGLRenderer, assets, primary, route.journey.tier, library, secondary),
          dressReflection: route.journey.tier !== 'easy',
        },
      )),
      (b = ff(scene, material.cracks)),
      (T = Jf(scene, material.uniforms)),
      (C = td(scene)),
      (S = ad(scene)),
      (_ = Du(scene)),
      (L = su(scene)),
      (A = Zf(scene)),
      (R = fu(scene, material.uniforms)),
      (F = Wu(scene)),
      (G = createTrinityEffects(primary, secondary)),
      (D = wl(scene, accents, {
        weaponFX,
      })),
      g.select(
        'walk',
        {
          x: /** @type {NonNullable<DuelTypes.BattleView["hero"]>} */ (battle2.hero).x,
          z: /** @type {NonNullable<DuelTypes.BattleView["hero"]>} */ (battle2.hero).z,
          yaw: /** @type {NonNullable<DuelTypes.BattleView["hero"]>} */ (battle2.hero).yaw,
        },
        !1,
      ))
  } catch (U) {
    throw (J(), graphics.renderer && graphics.dispose(), webGLRenderer.dispose(), U)
  }
  function O(/** @type {Mo.CastView} */ U, /** @type {DuelTypes.Mind} */ q, /** @type {number} */ Q) {
    let { hero } = U,
      hero2 = /** @type {Mo.Model} */ (q.fragment ? U.copies[0] : U.boss)
    ;(H && H !== hero2 && ((H.aimPoint = null), I?.clear()), (H = hero2))
    let theft = q.blades?.theft,
      re = theft?.broken ? null : (theft ?? q.cast),
      we = G &&
        theft &&
        !theft.broken &&
        !theft.move.technique &&
        theft.index >= theft.delay && {
          t: (theft.index - theft.delay + 1) * U.combat.tick,
          aerial: theft.move.air,
          center: theft,
          angle: Math.atan2(hero2.z - theft.z, hero2.x - theft.x),
        }
    if (
      (!theft && q.stage !== 'cast') ||
      !re?.move.frames ||
      re.index < re.delay ||
      (!we && !hero2.previewClip?.effect)
    ) {
      hero2.aimPoint && ((hero2.aimPoint = null), I?.clear())
      return
    }
    if (
      (G &&
        G.update({
          trinity: we || null,
          hero: hero2,
          events,
          visualTime: U.visualTime,
          weapon: hero2.weapon,
        }),
      (I ??= G?.weaponFX(scene) ?? dl(scene)),
      !hero2.aimPoint)
    )
      if (theft)
        hero2.aimPoint = {
          x: theft.x,
          y: 0,
          z: theft.z,
        }
      else {
        let reach = /** @type {DuelTypes.Contact} */ (/** @type {DuelTypes.Cast} */ (re).hits.at(-1)).reach,
          De = Math.min(reach, Math.hypot(hero.x - hero2.x, hero.z - hero2.z)),
          position = q.fragment ?? hero2,
          ue = q.fragment?.travel ?? De
        hero2.aimPoint = {
          x: position.x + Math.sin(position.yaw) * ue,
          y: 0,
          z: position.z + Math.cos(position.yaw) * ue,
        }
      }
    I.draw(hero2, camera, x, null, null, events, Q)
  }
  return {
    renderer: webGLRenderer,
    scene,
    camera,
    backend: void 0,
    steps: material.steps,
    figures,
    enter(/** @type {Partial<DuelTypes.VisualPose>} */ U) {
      ;(g.select('walk', U, !0), w?.(null, x), M(null))
    },
    travel(/** @type {number} */ U) {
      let journey2 = route.journey
      ;(route.follow(U),
        figures.journey(journey2, U, route.opening),
        material.finalDuel(0, x, null, 0),
        material.update(x ? 0 : journey2.clock, 0, 0, journey2.player, void 0, U, !0, null, x, journey2),
        journey2.tier === 'hard' && (w ??= e1(scene, audio)),
        w?.(journey2, x),
        M(route.opening),
        material.reflect?.(webGLRenderer, camera),
        webGLRenderer.render(scene, camera))
    },
    setReply(/** @type {PresentationTypes.Reply | null | undefined} */ U) {
      N = U
    },
    readTargets() {
      let tier = graphics.tier
      return {
        renderer: 'webgl2',
        width: canvas.width,
        height: canvas.height,
        hdr: !1,
        samples: 0,
        fxaa: !1,
        bloom: !1,
        quality: effectQuality(tier),
      }
    },
    applyTier: E,
    sync() {
      let U = graphics.sample()
      U && E(U)
      let q = z.sync()
      return (q && graphics.reset(), q || !!U)
    },
    async prepare() {
      webGLRenderer.compileAsync && (await webGLRenderer.compileAsync(scene, camera))
    },
    reset(/** @type {DuelTypes.BattleView} */ U) {
      ;(M(null),
        material.resetPanes(),
        route.journey.tier === 'nightmare' && material.prepareNightmare(camera),
        material.steps?.reset(),
        b.reset(),
        T.reset(),
        C.reset(),
        (Z = null),
        S.reset(),
        _.reset(),
        L.reset(),
        A.reset(),
        R.reset(),
        F.reset(),
        D.reset(),
        I?.clear(),
        (H = null),
        (N = null),
        g.select(
          'walk',
          {
            x: /** @type {NonNullable<DuelTypes.BattleView["hero"]>} */ (U.hero).x,
            z: /** @type {NonNullable<DuelTypes.BattleView["hero"]>} */ (U.hero).z,
            yaw: /** @type {NonNullable<DuelTypes.BattleView["hero"]>} */ (U.hero).yaw,
          },
          !1,
        ))
    },
    /** @param {Mo.Closing|null} [he] */
    render(/** @type {DuelTypes.BattleView} */ U, /** @type {number} */ q, /** @type {boolean} */ Q, he) {
      let mind = U.foe.mind,
        X = x ? mind.targetPhase : mind.phase
      he || (U.boss.opacity = mind.split ? 1 : U.foe.opacity * rig.bossVisibility(/** @type {Mo.Model} */ (U.hero), U.boss))
      let re = figures.fight(/** @type {Mo.CastView} */ (U), q, X, camera, x, he),
        { player, image } = g.follow(U, q, x, he)
      ;(/** @type {Mo.CastView} */ (U).placeGuards(), R.update(/** @type {Mo.CastView} */ (U), q, x), F.update(/** @type {Mo.CastView} */ (U), q, x))
      let position = !U.result && mind.arena?.decoy
      position && position.tell === 'fracture' && Z !== position && ((Z = position), C.burst(position.x, position.z, 'fracture'))
      let { hero, events: events2 } = /** @type {DuelTypes.BattleView & {hero:Mo.Model;events:Mo.RenderEvent[]}} */ (U)
      for (let events2Item of events2) {
        let { kind, x: $e, z: me, cue } = events2Item
        if (kind === 'morrow') {
          if (
            ((cue === 'shatter' || cue === 'reversal') && events2Item.pane >= 0 && material.breakPane(camera, events2Item.pane),
            (cue === 'release' || cue === 'clinch') && b.burst($e, me, 'hurt'),
            cue === 'turnback' && b.burst($e, me, 'parry'),
            (cue === 'slam' || cue === 'airLand' || cue === 'airCrash') &&
              (b.burst($e, me, 'shatter'), material.steps?.step(events2Item, !1)),
            cue === 'step' && material.steps?.step(events2Item, !1),
            (cue === 'shatter' || cue === 'awaken') && b.burst($e, me, cue),
            (cue === 'caught' || cue === 'adaptFailed' || cue === 'bluffBreak' || cue === 'signatureOpen') &&
              b.burst($e, me, 'parry'),
            (cue === 'arenaTrap' || cue === 'conditionTrap') && b.burst($e, me, 'hurt'),
            cue === 'opening' && b.burst($e, me, 'shatter'),
            cue === 'vanish' && C.burst($e, me, cue),
            events2Item.copies)
          )
            for (let copy of events2Item.copies) C.burst(copy.x, copy.z, cue === 'decoy' ? 'fracture' : cue)
          continue
        }
        if (kind === 'footstep' && events2Item.actor === hero) {
          let Le = Math.round(/** @type {number} */ (hero.footwork?.phase) * 2) % 2 === 1
          material.steps?.step((Le ? hero.rightFoot : hero.leftFoot) ?? events2Item)
        }
        ;((!mind.aerial || hero.y < 0.1) && (kind === 'parry' || kind === 'hurt') && b.burst($e, me, kind),
          (kind === 'hit' || kind === 'heavy') && b.burst($e, me, 'hit'))
      }
      ;(T.update(q, mind.split, x),
        C.update(q, mind.split, x),
        S.update(q, mind.split, x),
        _.update(U, q, x),
        L.update(U, x),
        A.update(U, x),
        material.duelPanes?.(mind, x, N),
        b.update(q, mind.warning, x),
        D.update(/** @type {DuelTypes.BattleView["actors"] & Mo.Model[]} */ (U.actors), events2, q, camera, U.combat.clock),
        O(/** @type {Mo.CastView} */ (U), mind, q),
        material.finalDuel(
          he?.dark ?? (ea(mind) ? /** @type {NonNullable<typeof mind.final>} */ (mind.final).fade : 0) ?? 0,
          x,
          U.result ? null : mind.decision,
          he?.horizon,
        ),
        material.update(x ? 0 : U.visualTime, X, 0, player, image, q, !0, null, x, null, !1, he?.shade),
        M(he),
        material.reflect?.(webGLRenderer, camera, re),
        webGLRenderer.render(scene, camera))
    },
    redraw() {
      ;(material.reflect?.(webGLRenderer, camera), webGLRenderer.render(scene, camera))
    },
    dispose: J,
  }
}

export { g6 }
