// Handwritten option bags for JS functions whose empty default object causes
// TypeScript to omit destructured fields without their own defaults.
interface Point {
  x: number
  y: number
  z: number
}
interface Controls {
  actions: readonly string[]
  added?: Iterable<string>
  storageKey?: string
}
export interface ControllerOptions {
  root?: Document | HTMLElement
  initial?: HTMLElement
  back?: () => void
}
export interface BindingsOptions {
  browser?: { localStorage?: Pick<Storage, 'getItem' | 'setItem'> }
  profile?: Controls
}
export interface KeyboardOptions extends BindingsOptions {
  benchmark?: boolean
}
export interface PlantOptions {
  dt?: number
  aim?: number | null
  sprint?: boolean
}
export interface CameraOptions {
  actionMode?: boolean
  arenaLimit?: number
  camera?: object
}
export interface BurstOptions {
  axis?: Point
  spread?: number
  lift?: number
  gravity?: number
  life?: number
  size?: number
  seed?: number
}
export interface PropOptions {
  geometry?: boolean
  combat?: boolean
  model?: ((weapon: string, side: string, clock: unknown) => object | undefined) & {
    previewMaterials?: object
  }
  clock?: unknown
  joints?: Readonly<Record<string, unknown>>
}
export interface ParticleOptions {
  impactScale?: Readonly<Record<string, number>>
  weaponFX?: (scene: object) => object
  bossFX?: (scene: object) => object
  targetChest?: Point
  transparentStage?: boolean
}
export interface LightOptions {
  findTargets?: () => object | null | undefined
  findLamp?: () => object | null | undefined
}
export interface SkillButtonOptions {
  press?: (source: string | number, action: string) => void
  release?: (source: string | number) => void
  inspect?: (button: HTMLButtonElement, action: string, current: () => unknown) => void
}
export interface HudOptions {
  dt?: number
  camera?: object | null
  reduced?: boolean
  cinematic?: boolean
  paused?: boolean
  ended?: boolean
}
export interface DialogOptions {
  trigger?: HTMLElement
  glyph?: (action: string) => Element | null | undefined
  onCapture?: (slot: string | undefined, label: string) => void
}
export interface AudioOptions {
  loadLoops?: boolean
  fighterVoice?: object
  attackVoices?: boolean
  phaseVoice?: boolean
  smoothLevels?: boolean
  createMusic?: (context: AudioContext, output: AudioNode, host: Window) => unknown
  signals?: Readonly<Record<string, unknown>>
  effectMix?: Readonly<Record<string, { files?: readonly unknown[]; gain?: number; vocal?: boolean }>>
  floor?: string
  preload?: Iterable<string>
}
