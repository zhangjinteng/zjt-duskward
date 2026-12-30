/** 角色动作求值器。单帧先存每骨骼的 8 个浮点数，再存每个锚点的 XYZ。 */
import type * as THREE from 'three'
import type { Weapon, Socket } from '../../types/index.ts'
import type { PoseActor, PlanarPoint } from '../animation/idle.ts'
import type * as Lib from '../animation/library.ts'
export type { Weapon, Socket }
export type Data = ArrayLike<number>
export type Attributes = Record<string, THREE.InterleavedBufferAttribute>
export type Skin = THREE.BufferGeometry<Attributes> & {
  index: THREE.BufferAttribute
  setAttribute(name: 'ivory', value: THREE.BufferAttribute): THREE.BufferGeometry
}
export type Bind = Record<string, readonly number[]>
export type Grip = { left: Data; right: Data; shaft: Data; tip?: Data }
export type Side = 'left' | 'right'
export type Hand = { index: number; tip: Data; wrist: readonly number[] }
export type Hands = Record<Side, Hand>
export interface Skeleton {
  count: number
  stride: number
  centers: Data
  keys: readonly string[]
  hands?: Hands
  bind?: Bind
  grip?: Grip
}
export type Bone = { bone: number; parent: number; offset: THREE.Vector3; center: THREE.Vector3; marker: number }
export interface Leg {
  thigh: Bone
  calf: Bone
  ankle: Bone
  ball: Bone
  twist?: Bone | null
  toe: THREE.Vector3
  heel: number
}
export interface FootSample {
  x: number
  y: number
  z: number
  dx: number
  dz: number
  time: number
}
export interface FootHistory {
  samples: FootSample[]
  cursor: number
  clock: number
  count: number
}
export interface Pivot extends PlanarPoint {
  side: number
  sole: Data
  reach: number
  land: number
  end: number
  release: number
  roll: number
  entry: PlanarPoint & { fraction: number; sole: Data; start: number; plant: number; release: number; end: number }
  recovery: PlanarPoint & { sole: Data; start: number; plant: number; release: number; end: number }
}
export type PivotStep = PlanarPoint & {
  time: number
  entry?: boolean
  recovery?: boolean
  endX: number
  endZ: number
  reach: number
  plant: number
  orbit: number
  tuck: number
  load: number
  yaw: number
}
export interface Clip extends Lib.Clip {
  samples?: Float32Array
  cycle?: Clip
  footLocks?: readonly (readonly number[])[]
  pivot?: Pivot
  gripStride?: number
  socketPack?: string
  keepPrimaryGrip?: boolean
  releasesBlades?: boolean
}
export type Track = { clip: string; time: number; weight: number }
export type Walk = { tracks: Track[]; weight: number; idle: string; full?: boolean }
export type Recoil = { age: number; duration: number; strength: number }
export type Reaction = {
  from?: Reaction & { base: string }
  clip: Clip
  time: number
  weight: number
  airborne: number
  airClip: Clip
  planted: boolean
}
export type Marker =
  | 'base'
  | 'tip'
  | 'leftHand'
  | 'rightHand'
  | 'rightTip'
  | 'leftTip'
  | 'up'
  | 'shield'
  | 'normal'
  | 'hips'
  | 'chest'
  | 'head'
  | 'neck'
  | 'leftShoulder'
  | 'rightShoulder'
  | 'leftKnee'
  | 'rightKnee'
  | 'leftFoot'
  | 'rightFoot'
export interface Rig extends Skeleton {
  keys: readonly Marker[]
  clips: Record<string, Clip>
  strideBones: readonly number[]
  bladeMarkers?: Record<string, { tip: Data; base: Data }>
  footwork?: { clip: string; idle: string; entries: Record<string, number> }
}
export interface Motion {
  time: number
  clip: string
  loop: boolean
  delta?: number
  recovering?: boolean
  restart?: boolean
  duration?: number
  serial: number
  fade: number
  blendPoses?: Float32Array | null
  outgoing?: { clip: string; time: number } | null
}
export type MotionFactory = (clips: Rig['clips']) => {
  update(
    actor: Actor & import('../characters/wardrobe/contracts.ts').MotionActor,
    walk: (Walk & import('../characters/wardrobe/contracts.ts').Locomotion) | null,
    dt: number,
  ): Motion | null | undefined
}
export type Actor = PoseActor &
  Partial<Record<Marker, THREE.Vector3>> & {
    displayYaw?: number
    weapon?: Weapon
    secondary?: Weapon | null
    smoothEcho?: boolean
    bare?: boolean
    footwork?: Walk | null
    motionPose?: Motion | null
    motionState?: { action?: string; aerial?: boolean }
    stride?: { clip: string; time: number } | null
    impactPose?: Reaction | null
    recoil?: Recoil | null
    previewClip?: (Clip & { group?: string }) | null
    bladeFloor?: number
    fullBodyAccent?: boolean
    pivotStep?: PivotStep
    previewTarget?: boolean
  }
export interface FootTransition extends PlanarPoint {
  current: Float32Array
  from: Float32Array
  fade: number
  yaw: number
  entry?: boolean | number
  push?: boolean
  turning?: boolean
  turnAge: number
  swingLeft?: boolean
}
export interface Plant {
  current: Float32Array
  footClip?: Clip | null
  feet?: FootHistory[]
}

/** 一组样本同时服务握把动画及其弓弦的附加三维位置。 */
export type GripSamples = {
  samples?: Float32Array
  offset?: number
  frames: number
  grips: Float32Array
  gripStride: number
}
export type GripClip = Clip & GripSamples
export type GripRig = Pick<Rig, 'count' | 'stride' | 'centers' | 'clips' | 'bladeMarkers'> & {
  hands: Hands
  gripPose?: Record<string, Lib.Grip[]>
  sockets: readonly { joint: number }[]
}
export type GripActor = Pick<PoseActor, 'clip' | 'time'> & {
  motionPose?: Motion | null
  footwork?: Walk | null
  impactPose?: { weight: number } | null
  handGrips?: Record<Side, THREE.Vector3> | null
}
export type ReadHand = (out: THREE.Matrix4, pose: Float32Array, slot: number) => void
export type Sample = (
  out: THREE.Matrix4,
  pose: Float32Array,
  slot: number,
  clip: PropClip | GripSamples,
  progress: number,
) => void
export type Contact = { weight: number; height: number; facing: number }
export type Pair = { right: Contact; left: Contact; guide: number }
export type Joints = Record<string, THREE.Vector3>
export type Attribute = (THREE.BufferAttribute | THREE.InterleavedBufferAttribute) & {
  gpuType?: THREE.AttributeGPUType
  isInterleavedBufferAttribute?: boolean
}
export type MeshMorphs = Record<string, Attribute[]>
export type Tint = 'silver' | 'ebony' | 'gold' | 'ice' | 'ember'
export type Part = (tint: Tint, geometry: THREE.BufferGeometry, surface?: 'steel') => void
export type Draw = ((add: Part) => void) & { tip?: Data }
export type Materials = (name: Tint, parameters: THREE.MeshStandardMaterialParameters) => THREE.Material
export type Handle = readonly [min: number, max: number, paired?: boolean, pivot?: readonly [number, number, number]]
export type Group = THREE.Group & { parent: THREE.Group }
export type Anchors = Record<'base' | 'tip' | 'shield' | 'up' | 'normal', THREE.Vector3>
export type Trace = (endpoints: Anchors, world: THREE.Matrix4) => void
export type Markers = Pick<Anchors, 'base' | 'tip'> &
  Partial<Record<'leftTip' | 'rightTip' | 'rightHand', THREE.Vector3>>
export interface PropClip extends Partial<Omit<Clip, 'weapon'>> {
  weapon?: Weapon | 'sword' | 'throwing'
  socketPack?: string
  pack?: string
  previewProp?: { socket?: THREE.Matrix4; draw: Draw; handle?: Handle; maxSupportTurn?: number }
}
export type ModelOptions = {
  geometry?: boolean
  combat?: boolean
  joints?: Joints
  clock?: Lib.Uniform
  model?: Lib.Model & { previewMaterials?: Record<string, Materials> }
}
export type ModelRig = GripRig & Rig
export type Attach = (side: Side, draw: Draw, sample: Sample, window?: number[]) => Group
export type Prop = {
  info: ModelRig
  poses: Float32Array
  geometry: boolean
  gripStride?: number
  attach: Attach
  palm: (side: Side, angle?: number) => ReadHand
  offhand: (offset?: number) => Sample
  main: (name: string, draw?: Draw) => Group
  shield: () => Group
  joints?: Joints
}
export type Setup = {
  nock?: THREE.Vector3
  finishGrip?: (palette?: Float32Array, slot?: number) => void
  markers?: (points: Markers, world: THREE.Matrix4) => void
  anchors?: Trace
  stow?: (palette: Float32Array, slot: number) => void
}
export type Model = (prop: Prop, name: string) => Setup | void
export interface Item {
  anchor: THREE.Group
  item: THREE.Group
  draw: Draw
  sample: Sample
  side: Side
  window?: number[]
  active: number[] | null
  tracked?: Sample
  palm?: Sample
  transition?: (
    matrix: THREE.Matrix4,
    pose: Float32Array,
    slot: number,
    actor: GripActor | undefined,
    sample: Sample,
    clip: PropClip,
  ) => void
  pair?: (
    palette: Float32Array,
    slot: number,
    matrix: THREE.Matrix4,
    actor: GripActor,
    clip: Clip,
    time: number,
  ) => void
  fit?: (palette: Float32Array, slot: number, matrix: THREE.Matrix4) => void
  grip?: THREE.Vector3
  align?: (matrix: THREE.Matrix4, released?: boolean) => boolean
  released?: boolean
}
export type Review = Clip & {
  id: string
  weapon: Weapon
  travel?: readonly (readonly number[])[]
  lift?: number
  framing?: { focus?: number; height?: number }
}
