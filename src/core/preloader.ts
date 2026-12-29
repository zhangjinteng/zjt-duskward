import { preloadRenderer } from '../rendering/renderer.js'
import { bossTexture } from '../config/quality.js'
import { reservedSkills } from '../ui/settings.js'
import { graphicsSettings } from '../config/graphics.js'
import { assetSize, assetGroup, bindAssetLoader, createAssetLoader } from './assets.ts'
import type { Encounter } from './progress.ts'
import type { Loadout } from './loadout.ts'

type Preview = Encounter & { loadout?: Loadout | null }
type Connection = { saveData?: boolean; effectiveType?: string }

function motionFiles(name: string) {
  return ['/assets/motions/' + name + '.json', '/assets/motions/' + name + '.bin.pack']
}

// Preserve transfer order as well as membership. Several files are shared by two classes.
export function encounterAssets(
  { boss, tier, loadout }: Preview,
  { group = assetGroup, size = assetSize } = {},
) {
  if (!boss.load) return []
  const paths: string[] = []
  const cast = (...files: string[]) => paths.push(...files.map((file) => '/assets/cast/' + file))
  const include = (name: string) => paths.push(...(group(name) ?? []))

  if (boss.id === 'lion') {
    paths.push('/assets/app/bosses/lion/lion.glb.pack', '/assets/app/bosses/lion/base.glb.pack')
    for (const piece of ['cathedral', 'island', 'edge', 'support']) {
      paths.push('/assets/app/raid-blockout/scenery/' + piece + '.glb.pack')
    }
  } else if (boss.id === 'warden') {
    cast(
      bossTexture(Infinity, graphicsSettings.value) + '.jpg',
      'boss.poses.pack',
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

  cast('hero.mesh.pack', 'index.json', 'shell.bin.pack', 'skin.bin.pack')
  if (loadout) {
    const clips = loadout.sets.map((weapon) =>
      weapon === 'gun-sword' ? 'gun-sword-duel' : 'solo-' + weapon,
    )
    const handsOnly =
      boss.id !== 'morrow' && clips.every((clip) => clip.startsWith('solo-') && size(motionFiles(clip)[1]))
    cast(handsOnly ? 'hands.poses.pack' : 'hero.poses.pack')
    if (!handsOnly) paths.push(...motionFiles('techniques'))
    for (const clip of clips) paths.push(...motionFiles(clip))
    paths.push('/wardrobe/maps/presets.json')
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

export function createPreloader(query: URLSearchParams, host = globalThis) {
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
    const connection = (host.navigator as Navigator & { connection?: Connection })?.connection
    if (
      !choice.boss.load ||
      host.document.hidden ||
      connection?.saveData ||
      ['slow-2g', '2g'].includes(connection?.effectiveType ?? '')
    ) {
      loader.select([])
      return
    }
    const paths = encounterAssets(choice)
    loader.retain(paths)
    // Browsing the carousel is speculative. Do not delay a confirmed fight.
    timer = host.setTimeout(() => {
      if (host.document.hidden) return
      importEncounter(choice, query).catch(() => {})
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
    const modules = importEncounter(choice, query)
    const paths = encounterAssets(choice).filter((path) => !cached?.has?.(path))
    loader.select(paths, report)
    return modules
  }

  function finish(force?: boolean) {
    cancel()
    host.document.removeEventListener('visibilitychange', onVisibility)
    release?.(force)
    release = pending = undefined
    starting = false
  }
  return { predict, begin, finish }
}
