// 先恢复入口选择并绑定菜单，再预测所需资源。确认开战后把预加载结果交给会话并维护地址栏状态。
/** @import * as App from '../../types/index.ts' */
import { createRenderer } from '../rendering/renderer.js'
import '../input/controller.js'
import { createProgress, clearFightParams, readRematch } from './progress.ts'
import { loadoutRules } from '../config/pairs.js'
import '../ui/icons.js'
import '../config/quality.ts'
import '../ui/settings.js'
import '../input/gamepad-bindings.js'
import { tierIcon } from '../ui/armory.js'
import { warmSkillArt } from '../ui/skill-art.js'
import '../ui/skill-description.js'
import '../skills/fusion.js'
import '../audio/playback.js'
import '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.ts'
import '../rendering/viewport.js'
import '../config/outfits.js'
import '../input/pointer.js'
import { disposeGraphics } from '../rendering/dispose.js'
import { orderedWeapons } from './loadout.ts'
import { resolveSelection } from '../config/roster.js'
import '../config/evasion.ts'
import '../skills/get-skills.js'
import '../audio/sample-bank.js'
import '../input/keyboard.js'
import '../audio/mixer.js'
import '../config/clip-names.js'
import '../skills/labels.js'
import '../animation/idle.ts'
import './assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import './exports.ts'
import { createPreloader } from './preloader.ts'
import { createComboStore } from './combo-store.ts'
import { createArmory } from '../ui/class-picker.js'
import { createSettings } from '../ui/settings-panel.js'
import { readGuestInvite, bindSessionMetrics, createPlatform } from './platform.js'
import { showSelection } from '../ui/selection.js'
import { createMusic } from '../audio/music.js'
import { createOverlay } from '../ui/overlay.js'

/** @param {import('../../types/index.ts').BootElements} elements */
export async function startGame({ query, scene, selection, overlay }) {
  const guestProgress = location.hash ? await readGuestInvite(window, query, loadoutRules) : null
  const records = guestProgress ?? createProgress(window, loadoutRules)
  for (const element of /** @type {NodeListOf<HTMLElement & {dataset: {icon: string}}>} */ (document.querySelectorAll('[data-icon]'))) {
    element.innerHTML = tierIcon(element.dataset.icon)
  }

  const platform = createPlatform()
  const settings = createSettings(platform)
  const sessionMetrics = bindSessionMetrics(settings)
  const music = createMusic(settings, platform, document.getElementById('soundDialog'))
  const comboStore = createComboStore(window)
  const armory = createArmory(settings, platform, comboStore)
  const rematch = /** @type {App.RosterFight | null} */ (readRematch(query, loadoutRules, records))
  const choice = rematch ?? resolveSelection(query, records.choice)
  const preloader = createPreloader(query, window, comboStore.read)
  let /** @type {App.OpenEncounter | null} */ activeEncounter

  for (const button of /** @type {NodeListOf<HTMLButtonElement>} */ (document.querySelectorAll('.key-settings'))) {
    button.onclick = () => {
      const [primary, secondary] = armory.weapon
        ? orderedWeapons(/** @type {App.Equipment} */ (armory.loadout))
        : [activeEncounter?.battle.weapon, activeEncounter?.battle.secondary]
      settings.openKeys(button, primary, secondary, armory.skills, armory.reserveSkills)
    }
  }
  for (const button of /** @type {NodeListOf<HTMLButtonElement>} */ (document.querySelectorAll('.graphics-settings'))) {
    button.onclick = () => settings.openGraphics(button)
  }
  for (const button of /** @type {NodeListOf<HTMLButtonElement>} */ (document.querySelectorAll('.sound-settings'))) {
    button.onclick = () => settings.openSound(button, armory.voiceWeapon ?? choice.weapon)
  }

  /**
   * @param {App.RosterFight} fight
   * @param {App.WardrobeCache} [cache]
   */
  async function launchEncounter(fight, cache) {
    music.loading()
    const hud = createOverlay(fight)
    const advance = hud.loading()
    selection.hidden = true
    scene.hidden = false
    try {
      const [{ start }, { createEncounter }, { enableSoloClasses }, { configureSkills, resolveBuild }] =
        /** @type {App.ReadyModules} */ (await preloader.begin(fight, advance.transfer, cache))
      advance()
      enableSoloClasses(fight.weapon)
      for (const weapon of fight.loadout.sets) {
        const build = resolveBuild(weapon, comboStore.read(weapon))
        configureSkills(weapon, build.order, build.classic)
      }
      warmSkillArt(fight.loadout, undefined, 'high')
      const trial = await start.prepareTrial?.(fight, query)
      const rendered = await createRenderer({
        canvas: scene,
        choice: fight,
        params: query,
        advance,
        create: (canvas, renderer) => createEncounter(canvas, fight, query, cache, trial, renderer),
        available: () => !platform.paused && !document.hidden,
      })
      activeEncounter = rendered.encounter
      const canvas = rendered.canvas
      const label = document.getElementById('graphicsRenderer')
      label.textContent = activeEncounter.graphics.renderer.isWebGPURenderer ? 'WebGPU' : 'WebGL 2'
      label.hidden = false
      const profile =
        query.get('profile') === '1'
          ? (await import('../rendering/profiler.js')).createProfile(
              canvas,
              fight,
              'combat',
              activeEncounter.graphics,
            )
          : null
      advance()
      start({
        canvas,
        encounter: activeEncounter,
        choice: fight,
        records,
        platform,
        settings,
        overlay: hud,
        armory,
        profile,
        music,
        measure: sessionMetrics,
      })
      selection.remove()
    } catch (error) {
      disposeGraphics(activeEncounter?.graphics)
      activeEncounter = null
      music.leave()
      hud.failed(error)
    } finally {
      preloader.finish(!activeEncounter)
      cache?.clear()
    }
  }

  if (query.has('rematch')) history.replaceState(history.state, '', clearFightParams(location.href))
  if (rematch) {
    await launchEncounter(rematch)
  } else {
    showSelection({
      choice,
      records,
      settings,
      platform,
      armory,
      launch: launchEncounter,
      music,
      predict: preloader.predict,
    })
    overlay.hidden = true
  }
  requestAnimationFrame(platform.ready)
}
