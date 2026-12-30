export interface Panel {
  width: number
  flare: number
  length: number
  offset?: number
  spread?: number
  bias?: number
  split?: number
  slit?: number
  scallop?: number
  torn?: number
  lift?: number
  curve?: number
  weight?: number
  secondary?: boolean
  minClearance?: number
}

// 服装挂点使用角色局部空间。位移以米计，帧间隔以秒计，转角以弧度计。
export type Root = import('three').Object3D
export type Vector = import('three').Vector3
export type Weapon = keyof typeof import('../../config/outfits.js').outfits
export interface Livery {
  cloth: number
  trim: number
  metal: number
  glow: number
  finish?: string
}
export interface MantlePalette {
  cloth: number
  trim: number
  motif: keyof typeof import('./ornaments.js').ts
}
export interface MantleGrid {
  panels: readonly { start: number; columns: number; rows: number }[]
  rest: Float32Array
}
export interface TorsoFrame { neck: Vector; back: Vector; up: Vector; side: Vector }
export type Positions = Record<string, Vector>
export interface ClothInput {
  positions?: Positions | null
  reset?: boolean
  height?: number
  speed?: number
  verticalSpeed?: number
  velocityX?: number
  velocityZ?: number
}
export type ClothUpdate = (delta: number, turn?: number, input?: ClothInput) => void
export interface Travel extends ClothInput {
  speed: number
  verticalSpeed: number
  action: string
  time: number
  flightProgress?: number
  doubleTime?: number
  casting?: boolean
  tideTime?: number
}
export interface SurfacePreset { body: string; face: string; eyes: string; lashes: string; hairColor?: string }
export interface Appearance {
  id: string
  hair: string | null
  materials: string
  preset: SurfacePreset
  hairColor: string
  skinColor: string
  reactiveCloth?: boolean
  textureAliases?: Readonly<Record<string, string>>
}
export interface DressedRig {
  id: string
  root: import('three').Group
  height: number
  eyeHeight: number
  update(delta: number, turn?: number, movement?: Travel): 'l' | 'r' | undefined
  updateDetails: ClothUpdate
  customize(next: Appearance): Promise<void>
  dispose(): void
  prepareMovement(options?: { travel?: boolean }): Promise<number>
  resetMovement(): void
}

// 主动作、恢复段和上一段的淡出共享时间轴。状态对象被逐帧复用。
export type ClipTable = Readonly<Record<string, {
  id?: string
  seconds: number
  effect?: { skill: { hits: readonly number[]; skipReturn?: boolean } }
}>>
export interface MotionActor {
  weapon: string
  y: number
  clip: string
  time: number
  loop: boolean
  motionState?: {
    action?: string | null
    frozen?: boolean
    locked?: boolean
    airborne?: boolean
    aerial?: boolean
    section?: number
    start?: number
    elapsed?: number
    firstHit?: number
    offset?: number
  } | null
}
export interface Locomotion {
  full: boolean
  weight: number
  gait: { walk: readonly number[]; jog: readonly number[]; sprint: number }
  tracks: readonly { weight: number }[]
}
export interface MotionFrame {
  serial: number
  fade: number
  restart: boolean
  delta: number
  recovering: boolean
  duration: number
  clip: string
  time: number
  loop: boolean
  outgoing?: { clip: string; time: number; release: number; end: number } | null
}

export interface BindPose {
  count: number
  hands: Record<'left' | 'right', { index: number }>
}
export interface PoseBinding {
  positions: Positions
  update(actor: { y?: number }, palette: Float32Array): void
}
export type Presets = Readonly<Record<string, SurfacePreset | Readonly<Record<string, string>>>> & {
  textureAliases: Readonly<Record<string, string>>
}
export interface TextureCache {
  has(name: string): boolean
  presets(): Promise<Presets>
  readRig(name: string): Promise<ArrayBuffer>
  texture(name: string): Promise<import('three').Texture>
  clear(): void
}
export interface SurfaceSet {
  refresh(preset: SurfacePreset): Promise<void>
  style(colors: Pick<Appearance, 'hairColor' | 'skinColor'>): void
  dispose(): void
}
