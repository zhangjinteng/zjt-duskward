import type { GraphicsPreset } from './graphics.ts'

interface TextureHost {
  navigator?: { deviceMemory?: number }
  matchMedia?(query: string): { matches: boolean }
}

// Preloading and rendering must pick the same image whenever the GPU limit permits.
function bossTexture(maxTextureSize: number, preset: GraphicsPreset, host: TextureHost = globalThis as TextureHost) {
  return maxTextureSize < 6144 ||
    preset === 'low' ||
    preset === 'medium' ||
    (host.navigator?.deviceMemory as number) <= 4 ||
    host.matchMedia?.('(pointer: coarse)').matches
    ? 'boss-albedo-compact'
    : 'boss-albedo'
}

export { bossTexture }
