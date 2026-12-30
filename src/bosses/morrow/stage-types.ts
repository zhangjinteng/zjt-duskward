import type { Vector4 } from 'three'
import type { ForgeUniforms } from './contracts.ts'
import type * as Three from 'three'
import type * as Duel from './duel.ts'
import type { Weapon } from '../../core/loadout.ts'
import type * as Anim from '../../animation/library.ts'
import type { Footwork } from '../../skills/combat.ts'
import type { EchoSurface } from './presentation.ts'

export type Palette = number[]
/** 轮廓起点只记录位置。后续点可指定面片颜色。 */
export type Profile = [number, number, Palette?, number?][]
export type Quad = [number[], number[], number[], number[]]
export type Facade = ReturnType<typeof import('./forge-materials.js').L4>
export type Sweep = (angle: number, height: number, radius: number, wave?: number) => number[]
export type Point = { x: number; z: number; t: number; ring?: number }
export type Uniforms = Partial<Broken> & { [K in keyof ForgeUniforms]: ForgeUniforms[K] } & {
  uDoorSite?: { value: Three.Vector4 }
  uDoorLight?: { value: Three.Vector3 }
  uHallWave?: { value: Vector4[] }
}
export type Broken = { uFault: { value: Vector4 }; uFractureDepth: { value: Float32Array } }

export type FloorMaps = { uSky: { value: Three.Texture | null }; uCracks: { value: Three.Texture | null } }
export interface WarningState {
  yaw: number
  age: number
  style: number
  x: number
  z: number
  reach: number
  valid: boolean
}
export type PanelBuilder = {
  shaft(x: number, z: number, sides: number, profile: number[][]): void
  rib(steps: number, sample: (t: number) => number[][], color?: number): void
  face(color: number, a: number[], b: number[], c: number[], d?: number[] | null, gain?: number): void
}
export type BuildPanel = (panel: PanelBuilder) => void
export type Surface = Three.Mesh<Three.BufferGeometry, Three.Material>
export type Hit = Duel.DuelEvent & { x: number; y: number; z: number; yaw: number; side: number; pane: number }
export type View = Omit<Duel.BattleView, 'events' | 'boss' | 'hero'> & {
  events: Duel.DuelEvent[]
  hero: NonNullable<Duel.BattleView['hero']>
  boss: Duel.Actor & { bare?: boolean }
}
export type Blade = Required<Pick<Duel.Lane, 'x' | 'z' | 'at' | 'lock' | 'broken' | 'pane'>> & {
  impact?: number
  until?: number
  width?: number
  radius?: number
  endX?: number
  endZ?: number
}
export type Glass = Three.InstancedMesh<Three.BufferGeometry, Three.ShaderMaterial>
export type ActiveBlades = Omit<Duel.Blades, 'lanes'> & { lanes: Required<Duel.Lane>[] }
export type Pane = { pane: number; x: number; z: number; yaw: number }

/** 只有可破碎或带镶嵌的地面才会装载对应纹理。 */
export type FloorUniforms = Uniforms & {
  uSky: { value: Three.Texture }
  uInlay?: { value: Three.Texture }
  uCracks?: { value: Three.Texture }
  uDrops?: { value: Three.DataTexture }
  uGlass?: { value: Three.Vector4 }
  uImpact?: { value: Three.Vector4 }
  uPreviousImpact?: { value: Three.Vector4 }
}
export type Floor = Surface & { getRenderTarget?(): Three.WebGLRenderTarget; dispose?(): void }
export interface ReflectionOptions {
  hidden?: Three.Object3D[]
  Target?: typeof Three.WebGLRenderTarget
  coordinateSystem?: Three.CoordinateSystem
  distant?(camera: Three.Camera): boolean
}
export type Render = Three.WebGLRenderer & { isWebGPURenderer?: boolean }

export type Future = NonNullable<Duel.Mind['future']>
export type MirrorCamera = Three.Camera & { far?: number; isOrthographicCamera?: boolean; viewport?: Three.Vector4 }
export interface ReflectorParams {
  color?: Three.ColorRepresentation
  textureWidth?: number
  textureHeight?: number
  clipBias?: number
  multisample?: number
  shader?: Three.ShaderMaterialParameters
}
export type HallMap = Three.Mesh<Three.BufferGeometry, Three.ShaderMaterial> & {
  getRenderTarget?(): Three.WebGLRenderTarget
  dispose?(): void
}

export type FighterView = Duel.Actor & { bare?: boolean; stun?: number; visualWeapon?: string }
export type TrackingPoint = { x: number; z: number; y?: number; yaw?: number }
export type Removable = Three.Object3D & {
  isReflector?: boolean
  geometry?: Three.BufferGeometry
  material?: Three.Material | Three.Material[]
  dispose?(): void
}

export type ArrivalUniforms = {
  hand: { value: Three.Vector3 }
  source: { value: Three.Vector3[] }
} & Record<'clockTime' | 'base' | 'motion' | 'show' | 'split' | 'attendance' | 'vista', { value: number }>
export type Cue = NonNullable<import('./crossing.ts').Traverse['fx']>
export interface CueState {
  fx: Cue
  air: boolean
  z: number
}
export type Outfit = Awaited<ReturnType<typeof import('../../characters/wardrobe.js').d>>
export type MirrorActor = Duel.Actor & { witnessIndex?: number; wardrobePose?: { y?: number } }
export type Armor = Three.InstancedMesh<Three.BufferGeometry, Three.MeshStandardMaterial & { isNodeMaterial?: boolean }>
export type ArmorFactory = (
  params: Omit<import('./presentation.ts').EchoSurface, 'batch'> & {
    albedo: Three.Texture
    orm: Three.Texture
    uniforms: Record<string, Three.IUniform>
  },
) => Three.MeshStandardMaterial
export type Aerial = NonNullable<Duel.Mind['aerial']>
export type Pursuit = NonNullable<NonNullable<Duel.Mind['airPursuit']>['active']>

export type { Weapon }
export interface Grip {
  clip: Anim.Clip | null
  time: number
  weight: number
  planted: boolean
}
/** 过场读取走位和武器快照。绑定骨骼后才能访问下方 Model 的手部和武器挂点。 */
export type AvatarSource = {
  x: number
  z: number
  y?: number
  yaw: number
  weapon?: Weapon
  fallTime?: number
  opacity?: number
  wardrobePose?: { y?: number }
  smoothEcho?: boolean
  clip?: string | null
  time?: number
  loop?: boolean
  secondary?: Weapon | null
}
export type Model = MirrorActor &
  import('../../effects/contracts.ts').Frame & {
    aimPoint?: Three.Vector3Like | null
    leftHand: Three.Vector3
    leftTip: Three.Vector3
    displayYaw: number
    previewClip?: Anim.Clip | null
    rightFoot: Three.Vector3
    leftFoot: Three.Vector3
    hips: Three.Vector3
    weapon: Weapon
    bare?: boolean
    stepped?: boolean
    footwork?: (Footwork & { phase: number }) | null
    impactPose?: Grip | null
    gripPose?: Grip | null
    smoothEcho?: boolean
    base: Three.Vector3
    tip: Three.Vector3
  }
export type PoseFactory = (
  actor: AvatarSource,
  preview: boolean,
  delta: number,
  reset?: boolean,
  impact?: Grip | null,
) => Model
export type Heroes = import('./contracts.ts').Library & {
  hero: Anim.Index['hero']
  echoGear: NonNullable<import('./contracts.ts').Library['echoGear']>
}
export type CastView = Duel.BattleView & {
  hero: Model
  boss: Model
  actors: Model[]
  copies: Model[]
  events: Duel.DuelEvent[]
}
export type Batch = Three.InstancedMesh<Three.BufferGeometry, Three.Material & { poseMap?: Three.Texture }>
export type Stage = Awaited<ReturnType<typeof import('../../animation/skeleton.js').d>> & { echoSurface: EchoSurface }
export type Costume = Awaited<ReturnType<ReturnType<typeof import('../../characters/wardrobe.js').e>>>
export type Reflection = ReturnType<Stage['bindReflection']>
export type ArmorView = Awaited<ReturnType<typeof import('./mirror-model.js').E1>>
export type Wardrobe = Awaited<ReturnType<typeof import('./mirror-model.js').L1>>
export type Commands = Record<string, { value: number }>
export type FigureOptions = Omit<import('./contracts.ts').FigureOptions, 'body' | 'previewMaterial' | 'showcase'> & {
  body?: ReturnType<typeof import('../../characters/wardrobe.js').e>
  previewMaterial?: (
    ...args: [...Parameters<NonNullable<Anim.StageOptions['nodeMaterial']>>, Commands]
  ) => Three.Material
  showcase?: { actor: Duel.Actor; load(library: Heroes): Promise<void> }
}
export type RecordedCast = (Duel.Cast | NonNullable<Duel.Blades['theft']>) & { move: Duel.Recording }
export type RenderEvent = Hit &
  import('../../effects/contracts.ts').Impact & { cue: string; copies?: { x: number; z: number }[] }

export type Triangle = (a: number[], b: number[], c: number[], tag?: number) => void
export type GeometryScript = (write: Triangle, random: () => number) => void
export type CrossingMesh = Three.Object3D & {
  isReflector?: boolean
  dispose?(): void
  geometry?: Three.BufferGeometry
  material?: Three.Material
}
export type ClosingCamera = Pick<
  import('../../../types/platform.ts').CameraFrame,
  'boss' | 'events' | 'lock' | 'visualTime'
> & {
  hero: Three.Vector3Like
  charging?: boolean
}
/** 简单难度按语音时长推进，另外两档难度使用带 tier 的交互式结局。 */
export type TimedEnding = {
  tier?: never
  caption?: never
  dark?: never
  horizon?: never
  x: number
  z: number
  yaw: number
  exitYaw: number
  timing: import('./presentation.ts').EndingTiming
  time: number
  base: number
  reduced: boolean
  done: boolean
  turn: number
  stride: number
  distance: number
  opacity: number
  focus: number
  shade: number
  matte: number
  side?: number
}
export type MirrorWalk = {
  idle: string
  full: boolean
  weight?: number
  tracks: { clip: string; weight: number; time?: number }[]
}
export type Closing = import('./presentation.ts').Ending | TimedEnding
export type ClosingShot = (
  frame: Closing,
  battle: Duel.BattleView,
  camera: import('../../../types/platform.ts').BattleCamera,
  state: ClosingCamera,
  hero: Three.Vector3Like,
  dt: number,
) => void
