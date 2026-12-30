import { preloadRenderer } from '../rendering/renderer.js'
import { bossTexture } from '../config/quality.ts'
import { reservedSkills } from '../ui/settings.js'
import { graphicsSettings } from '../config/graphics.ts'
import { assetSize, assetGroup, bindAssetLoader, createAssetLoader } from './assets.ts'
import type { Encounter } from './progress.ts'
import type { Loadout, Weapon } from './loadout.ts'
import { canPredictImages, warmSkillSheets, warmSkillArt, releaseHud } from '../ui/skill-art.js'

type Preview = Encounter & { weapon?: Weapon; loadout?: Loadout | null }

function motionFiles(name: string): [metadata: string, payload: string] {
  return ['/assets/motions/' + name + '.json', '/assets/motions/' + name + '.bin.pack']
}

// The cast index unlocks motion decoding and the wardrobe map unlocks the
// outfit rigs. Fetch both before the large packs that depend on them.
export function encounterAssets(
  { boss, tier, loadout }: Preview,
  { group = assetGroup, size = assetSize } = {},
) {
  if (!boss.load) return []
  const paths: string[] = []
  const cast = (...files: string[]) => paths.push(...files.map((file) => '/assets/cast/' + file))
  const include = (name: string) => paths.push(...(group(name) ?? []))

  cast('index.json')
  if (loadout) paths.push('/wardrobe/maps/presets.json')
  cast('hero.mesh.pack')

  if (boss.id === 'lion') {
    paths.push('/assets/app/bosses/lion/lion.glb.pack', '/assets/app/bosses/lion/base.glb.pack')
    for (const piece of ['cathedral', 'island', 'edge', 'support']) {
      paths.push('/assets/app/raid-blockout/scenery/' + piece + '.glb.pack')
    }
  } else if (boss.id === 'warden') {
    cast(
      bossTexture(Infinity, graphicsSettings.value) + '.jpg',
      'boss.mesh.pack',
      'hammer.mesh.pack',
      'boss-normal.jpg',
      'hammer-albedo.jpg',
      'hammer-normal.jpg',
    )
    paths.push(
      '/app/motions/hammer-unreal/ors-moves.pack',
      '/app/motions/hammer-unreal/ors-hammerfall.pack',
      '/assets/basalt.jpg',
    )
  } else if (boss.id === 'morrow') {
    paths.push(
      '/assets/morrow/albedo.jpg',
      '/assets/morrow/armor.mesh.pack',
      '/assets/morrow/dynamics.bin.pack',
      '/assets/morrow/metallic-roughness.jpg',
      ...motionFiles('morrow-interactions'),
      ...motionFiles('morrow-walls'),
    )
    if (loadout && tier !== 'easy') {
      cast('idles.json')
      for (const weapon of reservedSkills(tier, loadout.sets[0], loadout.sets[1])) {
        include(weapon)
        cast('stances/' + weapon + '.poses.pack')
      }
    }
  }

  cast('shell.bin.pack', 'skin.bin.pack')
  if (loadout) {
    const clips = loadout.sets.map((weapon) => (weapon === 'gun-sword' ? 'gun-sword-duel' : 'solo-' + weapon))
    const handsOnly =
      boss.id !== 'morrow' && clips.every((clip) => clip.startsWith('solo-') && size(motionFiles(clip)[1]))
    cast(handsOnly ? 'hands.poses.pack' : 'hero.poses.pack')
    if (!handsOnly) paths.push(...motionFiles('techniques'))
    for (const clip of clips) paths.push(...motionFiles(clip))
    include(loadout.opener)
  }
  return [...new Set(paths.filter((path) => size(path)))]
}

function importEncounter(choice: Preview, query: URLSearchParams) {
  preloadRenderer(choice, query)
  return Promise.all([
    import('./session.js'),
    choice.boss.load!(),
    import('../characters/solo.js'),
    import('../skills/build.js'),
  ])
}

export function createPreloader(
  query: URLSearchParams,
  host = globalThis,
  readCombo?: (weapon: Weapon) => unknown,
) {
  const loader = createAssetLoader()
  let release: ReturnType<typeof bindAssetLoader> | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  let pending: Preview | undefined
  let starting = false

  function onVisibility() {
    if (pending) predict(pending)
  }

  function bind() {
    if (release) return
    release = bindAssetLoader(loader)
    host.document.addEventListener('visibilitychange', onVisibility)
  }

  function cancel() {
    host.clearTimeout(timer)
    timer = undefined
  }

  function predict(choice: Preview) {
    if (starting) return
    bind()
    pending = choice
    cancel()
    if (!choice.boss.load || !canPredictImages(host)) {
      loader.select([])
      return
    }
    const paths = encounterAssets(choice)
    loader.retain(paths)
    // Browsing the carousel is speculative. Do not delay a confirmed fight.
    timer = host.setTimeout(() => {
      if (!canPredictImages(host)) return
      const opener = choice.loadout?.opener ?? choice.weapon
      const loadout = choice.loadout ?? (opener && { opener, sets: [opener] })
      if (loadout) warmSkillSheets(loadout)
      importEncounter(choice, query)
        .then(([, , classes, builds]) => {
          if (!loadout || starting || pending !== choice || !canPredictImages(host)) return
          // Same read-only plans as the class picker. Only launchEncounter equips them.
          classes.registerSoloClasses()
          warmSkillArt(loadout, (weapon: Weapon) => builds.skillPlan(weapon, readCombo?.(weapon)), 'low')
        })
        .catch(() => {})
      loader.select(paths)
    }, 450)
  }

  function begin(
    choice: Preview,
    report?: (received: number, total: number) => void,
    cached?: { has?(path: string): boolean },
  ) {
    bind()
    starting = true
    cancel()
    warmSkillSheets(choice.loadout, 'high')
    const modules = importEncounter(choice, query)
    const paths = encounterAssets(choice).filter((path) => !cached?.has?.(path))
    loader.select(paths, report)
    return modules
  }

  function finish(force?: boolean) {
    cancel()
    host.document.removeEventListener('visibilitychange', onVisibility)
    // start() can return before the first HUD layout. Keep the decoded images
    // alive until CSS has had a frame to claim them.
    if (force || !host.requestAnimationFrame) releaseHud()
    else host.requestAnimationFrame(() => host.requestAnimationFrame(releaseHud))
    release?.(force)
    release = pending = undefined
    starting = false
  }
  return { predict, begin, finish }
}
