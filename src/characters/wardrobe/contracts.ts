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
  lift: number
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
  height: number
  collar?: boolean
  stole?: boolean
  panels: readonly Panel[]
  motif: keyof typeof import('./ornaments.js').ts
}
export interface MantleGrid {
  panels: readonly { start: number; columns: number; rows: number; lift: number; spread: number; weight: number; minClearance: number }[]
  collarSize: number
  constraints: Float32Array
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
  loadRig?(name: string, loader: InstanceType<typeof import('../../animation/motion-rig.js').b>): Promise<import('../../animation/library.ts').Gltf>
  texture(name: string): Promise<import('three').Texture<HTMLImageElement>>
  clear(): void
}
export interface SurfaceSet {
  refresh(preset: SurfacePreset): Promise<void>
  style(colors: Pick<Appearance, 'hairColor' | 'skinColor'>): void
  dispose(): void
}

export type CachedAsset = Presets | ArrayBuffer | HTMLImageElement
export type SurfaceChannel = 'color' | 'normal' | 'orm'
export type SurfaceMaps = Partial<Record<SurfaceChannel, import('three').Texture<HTMLImageElement>>>
export interface SurfaceTexture {
  name: string
  ready: Promise<import('three').Texture<HTMLImageElement>>
  uploaded: boolean
  users: number
}
export interface PreparedSurface {
  key?: string
  material: import('three').MeshStandardMaterial
  entries: SurfaceTexture[]
}
export interface SurfaceRequest {
  name: string
  surface: { kind: string; key?: string }
  previous: PreparedSurface | null
  entries: SurfaceTexture[]
  maps?: SurfaceMaps
}
export type SurfaceResources = ReturnType<typeof import('./materials.js').de>
export type GarmentMesh = import('three').Mesh<import('three').BufferGeometry, import('three').MeshStandardMaterial>

// 软布按骨骼深度共用积分层，各挂点保留独立的静止旋转及法线。
export interface ClothLayer {
  bend: number
  velocity: number
  wind: number
  trail: number
  speed: number
}
export interface HemContact {
  bone: import('three').Bone
  matrix: import('three').Matrix4
  parent: import('three').Matrix4
  length: number
  rest: Vector
  points: number[] | Float32Array
  radiusSq: number
  height?: number
  moved?: boolean
  prior?: HemContact
}
export type ResolvedHem = HemContact & { height: number; prior?: ResolvedHem }
export interface ClothSample {
  z: number
  influences: Array<{bone: import('three').Bone; local: Vector; weight: number; matrix?: import('three').Matrix4}>
}

// Three 的遍历参数只有 Object3D，衣装 GLB 则只有单材质网格和普通节点。
// 保留标记与骨架的对应关系，便于遍历回调按 isSkinnedMesh 细分。
type WardrobeSkin = import('three').SkinnedMesh<import('three').BufferGeometry, import('three').MeshStandardMaterial>
export type ModelNode =
  | (Root & { isMesh?: false; isSkinnedMesh?: false; geometry?: never; material?: never; skeleton?: never })
  | (GarmentMesh & { isSkinnedMesh?: false; skeleton?: never })
  | WardrobeSkin
export interface ArmorSize {
  wrist: number
  forearm: number
  shoulder: number
  layers: number
  flare: number
  side?: 'r' | 'l'
}
export type ArmorRing = [length: number, radius: number, offset: number, relief: number, color: import('three').Color, angle?: number, span?: number]
export interface HairJoint {
  node: Root
  axis: Vector
  back: Vector
  gain: number
  rest: import('three').Quaternion
  phase: number
}

export type RibbonProfile = [ratio: number, scale: number, color?: string][]
export type RibbonPath = [x: number, y: number, width: number, depth: number, offset?: number][]
export type AccessoryBuilder = (finish: string, shape: import('three').BufferGeometry) => void
export interface AccessoryMaterial {
  shield: boolean
  engraved: boolean
}

export type MotionState = NonNullable<MotionActor['motionState']>
export interface PreviousMotion extends MotionState {
  weapon: string
  frame?: MotionState | null
  clip: string
  time: number
  free?: boolean | null
  weight: number
}
export interface Recovery {
  clip: string
  time: number
  blend: number
  carry: number
}
export interface ActiveRecovery extends Recovery {
  elapsed: number
  release: number
  end: number
}

export interface BoundJoint {
  bone: Root
  parent?: BoundJoint
  index: number
  scale: number
  rest: import('three').Quaternion
  rotation: import('three').Quaternion
  offset: Vector
  position: Vector
}
export interface FootProbe { joint: BoundJoint; local: Vector; weight: number }
export type GripRig = import('../../effects/rig.ts').ModelRig & {
  hands: Record<'left' | 'right', {index: number; wrist: readonly number[]; tip: readonly number[]}>
}
export type GripActor = import('../../animation/library.ts').PropActor & MotionActor & {
  flash?: number
  base: Vector
  tip: Vector
  displayYaw?: number
  visualWeapon?: Weapon | null
  handGrips?: Record<'left' | 'right', Vector> | null
  motionPose?: import('../../effects/rig.ts').Motion
} & Partial<Record<'hips'|'chest'|'head'|'leftFoot'|'rightFoot'|'leftHand'|'rightHand'|'leftTip'|'rightTip', Vector>>
export interface OutfitParts {update: ClothUpdate; dispose(): void}
export type CostumeVertex = [point: Vector, color: number, brightness: number, joint: string, other?: string, weight?: number]
