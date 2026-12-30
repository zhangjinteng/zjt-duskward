export type GraphicsPreset = 'high' | 'medium' | 'low' | 'auto'
export type FrameRateMode = 'balanced' | 'native'

interface GraphicsTier {
  pixels: number
  scale: number
  shadow: number
  bloom: boolean
  fxaa: boolean
  textures?: string
}

interface GraphicsProfile {
  filter: () => {
    sample(frameMs: number, level: number, lastLevel: number): number
    reset(): void
  }
  presets: Record<Exclude<GraphicsPreset, 'auto'>, number>
  tiers: GraphicsTier[]
}

export interface ResolutionRecord {
  renderer: string
  width: number
  height: number
  ratio: number
  level: number
}

function createQualityFilter() {
  let elapsedMs = 0
  let frames = 0
  let slowFrames = 0
  let stableMs = 0
  let promotionDelayMs = 8000
  let warmupFrames = 3

  function reset() {
    elapsedMs = frames = slowFrames = stableMs = 0
    warmupFrames = 3
  }

  function sample(frameMs: number, level: number, lastLevel: number) {
    // Ignore pauses and the first three frames after a resize or tier change.
    if (!(frameMs > 0 && frameMs < 500)) {
      reset()
      return 0
    }
    if (warmupFrames > 0) {
      warmupFrames--
      return 0
    }
    elapsedMs += frameMs
    frames++
    if (frameMs > 35) slowFrames++
    if (elapsedMs < 1000 || frames < 6) return 0

    const fps = (1000 * frames) / elapsedMs
    const oftenSlow = slowFrames * 2 >= frames
    stableMs = fps >= 55 && slowFrames === 0 ? stableMs + elapsedMs : 0
    elapsedMs = frames = slowFrames = 0

    // Larger level numbers mean cheaper effects. Skip medium only below 16 FPS.
    let step: number
    if (level < lastLevel && oftenSlow && fps < (level === 2 ? 20 : 28)) {
      step = level === 0 && fps < 16 ? 2 : 1
    } else if (level > 0 && stableMs >= promotionDelayMs) {
      // Each promotion doubles the next recovery window, even across resets.
      step = -1
      promotionDelayMs = Math.min(32000, promotionDelayMs * 2)
    } else {
      return 0
    }
    reset()
    return step
  }

  return { sample, reset }
}

const graphicsPresets: GraphicsProfile = {
  filter: createQualityFilter,
  presets: { high: 0, medium: 1, low: 3 },
  tiers: [
    { pixels: 1920 * 1080, scale: 1, shadow: 2048, bloom: true, fxaa: true },
    { pixels: 1280 * 720, scale: 1, shadow: 1024, bloom: true, fxaa: true },
    { pixels: 960 * 540, scale: 1, shadow: 768, bloom: true, fxaa: true },
    { pixels: 960 * 540, scale: 1, shadow: 512, bloom: false, fxaa: false },
  ],
}

function normalizePreset(value: string | null | undefined): GraphicsPreset {
  const preset = value === 'performance' ? 'low' : value
  return preset === 'high' || preset === 'medium' || preset === 'low' ? preset : 'auto'
}

function resolveGraphics(profile: GraphicsProfile, requested?: string | null) {
  const { tiers, filter } = profile
  const preset = normalizePreset(requested)
  const automatic = preset === 'auto' ? filter() : null
  const lastLevel = tiers.length - 1
  let level = preset === 'auto' ? 0 : profile.presets[preset]
  return {
    preset,
    textures: tiers[level]!.textures,
    get level() {
      return level
    },
    get tier() {
      return tiers[level]!
    },
    sample(frameMs: number) {
      const step = automatic?.sample(frameMs, level, lastLevel)
      if (step) {
        level += step
        return tiers[level]
      }
    },
    reset() {
      automatic?.reset()
    },
  }
}

const GRAPHICS_KEY = 'duskward.solo.graphics.v1'
const FRAME_RATE_KEY = 'duskward.solo.frameRate.v1'
const autoKey = (scene: string) => 'duskward.solo.auto.v2.' + scene

type SettingsHost = Partial<Pick<Window, 'location' | 'history' | 'localStorage'>>

function readSetting(host: SettingsHost, key: string) {
  try {
    return host.localStorage?.getItem(key) ?? null
  } catch {
    return null
  }
}

function writeSetting(host: SettingsHost, key: string, value: string) {
  try {
    host.localStorage?.setItem(key, value)
  } catch {
    // A blocked storage API should not disable this session's controls.
  }
}

function createGraphicsSettings(host: SettingsHost = globalThis) {
  const subscribers = new Set<(value: GraphicsPreset) => void>()
  const query = new URLSearchParams(host.location?.search).get('quality')
  let overridden = query === 'auto' || normalizePreset(query) !== 'auto'
  let current = normalizePreset(overridden ? query : readSetting(host, GRAPHICS_KEY))
  let frameRate: FrameRateMode = readSetting(host, FRAME_RATE_KEY) === 'native' ? 'native' : 'balanced'

  function select(value: string) {
    const preset = normalizePreset(value)
    if (preset !== value || (!overridden && preset === current)) return
    // Explicit selection ends a temporary URL override, even for the same tier.
    if (overridden && host.location?.href) {
      const url = new URL(host.location.href)
      url.searchParams.delete('quality')
      try {
        host.history!.replaceState(host.history!.state, '', url)
      } catch {
        // An embedded document may be unable to rewrite the URL.
      }
    }
    overridden = false
    current = preset
    writeSetting(host, GRAPHICS_KEY, preset)
    for (const subscriber of subscribers) subscriber(preset)
  }

  return {
    get value() {
      return current
    },
    select,
    get frameRate() {
      return frameRate
    },
    selectFrameRate(value: string) {
      if (value === frameRate || (value !== 'balanced' && value !== 'native')) return
      frameRate = value
      writeSetting(host, FRAME_RATE_KEY, value)
    },
    subscribe(subscriber: (value: GraphicsPreset) => void) {
      subscribers.add(subscriber)
      return () => subscribers.delete(subscriber)
    },
    recall(scene: string): unknown {
      try {
        return JSON.parse(readSetting(host, autoKey(scene)) ?? 'null')
      } catch {
        return null
      }
    },
    remember(scene: string, record: ResolutionRecord) {
      if (!overridden && current === 'auto') writeSetting(host, autoKey(scene), JSON.stringify(record))
    },
  }
}

const graphicsSettings = createGraphicsSettings(globalThis.window ?? {})
export { graphicsPresets, resolveGraphics, graphicsSettings }
