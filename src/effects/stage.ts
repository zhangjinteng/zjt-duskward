/** WebGL 终结演出。图形预设、角色和后处理的生命周期各自独立。 */
import type * as THREE from 'three'
import type { CameraFrame, Position, WardenRenderOptions } from '../../types/index.ts'
import type { Actor, Body, Wardrobe } from '../animation/library.ts'
import type { Frame, Field, Impact } from './contracts.ts'
import type { graphicsPresets } from '../config/graphics.ts'

export type BossPose = Frame & {
  leftShoulder: THREE.Vector3
  rightShoulder: THREE.Vector3
  head: THREE.Vector3
  neck: THREE.Vector3
  phase?: number
}
export type StageFrame = CameraFrame & {
  hero: Frame
  boss: BossPose
  actors: (Actor & Frame)[]
  events: Impact[]
  clock: number
  dangers: Field[]
  lock: Position | null
}
export type Heat = Record<'uHeat' | 'uPulse' | 'uShown', { value: number }> & {
  // WebGL uses the viewport height in the point shader. WebGPU replaces this material.
  uHeight?: { value: number }
  uNoise: { value: THREE.Texture | null }
}
export type Uniforms = THREE.ShaderMaterial['uniforms']
export type Shader = Pick<THREE.ShaderMaterialParameters, 'name' | 'vertexShader' | 'fragmentShader' | 'defines'> & {
  uniforms: Uniforms
}
export interface Pass {
  isPass: boolean
  enabled: boolean | undefined
  clear: boolean
  renderToScreen: boolean
  needsSwap: boolean
  setSize(width: number, height: number): void
  render(
    renderer: THREE.WebGLRenderer,
    output: THREE.WebGLRenderTarget,
    input: THREE.WebGLRenderTarget,
    dt: number,
    mask?: boolean,
  ): void
  dispose(): void
}
export type World = Awaited<ReturnType<typeof import('../scenes/citadel.js').g>>
export type Cast = { update(actors: (Actor & Frame)[], dt: number, opacity: number): void }
export type Tier = import('../../types/index.ts').ResolutionController['tier']
export type Stage = ReturnType<typeof import('./finishers.js').d> & { profile?: typeof graphicsPresets }
export interface StageOptions {
  battle?: import('../combat/warden-view.ts').MountedWarden
  library?: Wardrobe
  body?(renderer: THREE.WebGLRenderer, params: URLSearchParams): Promise<Body | null>
  accents?: WardenRenderOptions['accents']
  weaponFX?: WardenRenderOptions['weaponFX']
  graphics?: import('../../types/index.ts').ResolutionController
  castFactory?(
    scene: THREE.Scene,
    library: Wardrobe,
    body: Promise<Body | null> | null,
    finish: import('../animation/library.ts').Finish | undefined,
  ): Promise<Cast>
  createStage?(scene: THREE.Scene, renderer: THREE.WebGLRenderer, reduced: boolean): Stage
  scenery?: Parameters<typeof import('../scenes/citadel.js').g>[2]
}
export type Viewport = {
  canvas: HTMLCanvasElement
  resolution: HTMLElement | null
  maxPixels: number
  quality: string | null
  graphics?: StageOptions['graphics']
  profile?: typeof graphicsPresets
}

export type CrownPose = Pick<BossPose, 'head' | 'neck' | 'hips' | 'leftShoulder' | 'rightShoulder'>
