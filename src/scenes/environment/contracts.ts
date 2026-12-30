import type { Color, Object3D, Vector3 } from 'three'
import type { LionAttack, LionContext, LionZone } from '../../combat/lion.ts'
import type { DamageEvent, LionModel, PoseActor, Position, PlanarPoint } from '../../../types/index.ts'
export type { Position }
export type Point = PlanarPoint
export type Layout = typeof import('./architecture.js').ya
export type Zone = LionZone &
  Point & { shape: string; yaw: number; outer: number; inner: number; width: number; length: number; arc: number }
export type Attack = Omit<LionAttack, 'zones' | 'hunting' | 'flight' | 'bank'> & {
  zones: (Zone & { rise: number })[]
  hunting?: boolean
  flight: number
  bank: Zone & { rise: number }
}
export type Actor = PoseActor & { chest?: Vector3; tip?: Vector3; displayYaw?: number; weapon?: string }
export type Hit = DamageEvent &
  Position & {
    weapon?: string
    skill?: string
    actor: Actor
    coat?: Fur
    vertex?: number
    impactPower: number
    technique?: string
    joint?: Object3D
    impact?: { weight: number; armored: boolean; side?: number; overhead?: boolean }
  }
export type Frame = Omit<LionContext, 'attack' | 'battle' | 'boss'> & {
  arena: LionContext['arena'] & { upperSpan: { y: number; end: number } }
  attack: (Attack & NonNullable<LionContext['attack']>) | null
  player: LionContext['player'] & Actor
  boss: LionContext['boss'] & Actor & { gait: Gait; recoil?: { age: number; duration: number; strength: number } }
  battle: LionContext['battle'] & { events: Hit[]; boss: Actor; hero: NonNullable<LionContext['battle']['hero']> }
}
export type Model = LionModel
export type Batch = ReturnType<typeof import('./solar-effects.js').xt>
export type Uniforms = Record<string, import('three').IUniform>
export type Ground = ReturnType<typeof import('./paw-trails.js').ni>
export type Fractures = ReturnType<typeof import('./floor-effects.js').Er>
export type Bursts = ReturnType<typeof import('./floor-effects.js').Dr>
/** The effects pools allocate inactive records, populated before the first visible frame. */
export interface Ejecta extends Position {
  age: number
  size: number
  hue: Color
  vertical: number
  yaw: number
  seed: number
  angle: number
  stone: boolean
}
export interface StoneChip extends Point {
  age: number
  dx: number
  dz: number
  up: number
  size: number
  shape: number
  spin: number
  tone: number
}
export interface Crack extends Point {
  age: number
  angle: number
  reach: number
  slash: boolean | number
  palette: boolean | number
}
export interface Scrape extends Position {
  life: number
  duration: number
  yaw: number
  length: number
  claw: boolean
  force: number
}
export interface Shard extends Position {
  life: number
  duration: number
  base: number
  fresh: boolean
  vx: number
  vy: number
  vz: number
  angle: number
  spin: number
  size: number
  strength: number
  tone: number
}
export interface TrailPoint {
  p: Vector3
  width: number
  u: number
  light: number
}
export type Outline = Pick<Zone, 'x' | 'z' | 'kind' | 'shape' | 'active'> & Partial<Zone>
export type Fur = import('three').SkinnedMesh<import('three').BufferGeometry, import('three').MeshStandardMaterial>
export interface TrailSample extends TrailPoint {
  anchor: Vector3
  age: number
  life: number
  power: number
  yaw: number
}
export interface Trail {
  data: TrailSample[]
  length: number
  tail?: boolean
  bone?: Object3D | null
}
export type Slash = { tip: Vector3; velocity: Vector3 }
export interface HitProfile {
  kind: number
  tint: [number, number, number]
  size: number
  shake: number
  ripple: number
}
export interface Flash {
  start: Vector3
  at: Vector3
  local: Vector3
  dir: Vector3
  age: number
  profile: HitProfile
  seed: number
  surface?: Fur | null
  vertex?: number
  marker?: Vector3 | null
  joint?: Object3D | null
}
export interface Spark extends Position {
  life: number
  floor: number | null
  duration: number
  fresh: boolean
  hue: number
  size: number
  dx: number
  dy: number
  dz: number
}
export type SparkBurst = Position & { name: string; weight: number }
export type BurstPoint = Point & { y?: number; yaw?: number; chest?: Vector3 }
export type Burst = { name: string; point: BurstPoint; attack?: Attack }
export type SparkStyle = {
  spark: number
  spread: number
  speed: number
  lift: number
  color: number
  ripple?: number
  light?: number
}
export type Edge = (a: Vector3, b: Vector3, width: number, color: number, scale?: number) => void

export type Shade = NonNullable<LionContext['shade']>
export type Scorch = { heat: number; reaches(p: Point): boolean }
export interface Sky {
  time: number
  camera: import('three').Camera
  overview: number
  dark: number
  dawn: number
  adjust: number
  player: Point
  shade: Shade | null
  scorch: Scorch | null
  events: Hit[]
}
export interface LeafPatch {
  first: number
  end: number
}
export interface Leaf extends Position {
  patch: LeafPatch
  size: number
  spin: number
  hue: Color
  rustled: number
  struck: number
  homeX: number
  homeZ: number
  dx: number
  dz: number
  lift: number
  glowing: boolean
  touched?: boolean | null
  airborne?: boolean
}
export interface FallingLeaf extends Position {
  phase: number
  life: number
  pitch: number
  speed: number
  size: number
  hue: Color
}
export type BodyParts = import('../../bosses/lion/contracts.ts').BodyParts
export type Grab = import('../../combat/lion.ts').Grab
export type HeroBody = Position & { yaw: number }
export type Posture = {
  count: number
  stride: number
  centers: ArrayLike<number>
  keys: string[]
  hands: Record<string, { tip: ArrayLike<number> }>
}

/** The procedural controller rig is distinct from the bind-pose joints of the detailed skin. */
export interface Control {
  name: string
  node: Object3D
  raw: Vector3
  orientation: import('three').Quaternion
  target: Vector3
  facing: import('three').Quaternion
  scale: Vector3
  original: import('three').Matrix4
  pose: import('three').Matrix4
  rest: Vector3
  base: import('three').Quaternion
  sample(): void
  restore(): void
  apply(): void
  offset(x: number, y: number, z: number, pitch?: number, yaw?: number, roll?: number): void
}
export interface Leg extends importLeg {
  id: string
  upper: Control
  shin: Control
  hock: Control
  paw: Control
  anchor: Vector3
  previousStep?: { goal: Vector3; angle: number; yaw: number } | null
  solve(goal: Vector3, w: number, angle: number, yaw: number, reach: boolean | number | undefined, side: Vector3): void
}
type importLeg = import('../../animation/lion-motion.ts').Leg
export type Gait = import('../../animation/lion-motion.ts').Gait & { lead: number }
export type Boss = Frame['boss']
export type Impact = import('../../combat/lion.ts').Impact
export type Reaction = import('../../combat/lion.ts').Reaction
export interface Joint {
  control: Object3D
  joint: import('three').Bone
  local: import('three').Matrix4
  socket: import('three').Matrix4 | null
  position: Vector3
  orientation: import('three').Quaternion
  scale: Vector3
  native: Vector3
  facing: import('three').Quaternion
  rest: Vector3
  base: import('three').Quaternion
  opposite?: Joint
  inverseRest?: import('three').Quaternion
}
export type Bind = (name: string, control: string, offset?: Vector3 | null, socket?: boolean) => Joint
export interface Limb {
  parts: Joint[]
  front: boolean
  articulate(): void
  followGallop(weight: number): void
  plant(mix?: number): void
}
export type Fold = (limb: Limb, weight: number) => void
export type ModelFile = { scene: import('three').Group; animations: import('three').AnimationClip[] }
export type Actions = JointTable<string, import('three').AnimationAction>
export interface Tail {
  bone: Object3D
  length: number
  padding: number
  rest: import('three').Quaternion
  restAxis: Vector3
  saved: import('three').Quaternion
  tangent: Vector3
  velocity: Vector3
}
export type Expressions = Record<
  'gaze' | 'pitch' | 'breath' | 'crouch' | 'drive' | 'brake' | 'rush' | 'brace' | 'reach' | 'twist',
  number
>
export type JawPose = Record<'heave' | 'opening' | 'yaw' | 'pitch' | 'roll', number>

export type AttackFamily = { family?: string; key: string; hunting?: boolean }
export type Collapse = { time: number; side: number }
export type Snarl = Pick<Attack, 'kind' | 'side' | 'damaged' | 'wind'>
type StoredTransform = Vector3 | import('three').Quaternion
export type SavedBone = { value: StoredTransform; saved: StoredTransform }
export type Eyelids = {
  side: number
  ear: Object3D
  cheek: Object3D
  eye: Object3D
  upper: Object3D
  lower: Object3D
  closedUpper: number
  closedLower: number
}
export type SampleTrack = import('three').KeyframeTrack & { createInterpolant(): import('three').Interpolant }
export type LoadedSkin = import('three').SkinnedMesh<
  import('three').BufferGeometry,
  import('three').MeshBasicMaterial | import('three').MeshStandardMaterial
>
/** Used only for bone maps constructed from the complete list of keys in the same rig. */
export interface JointTable<K, V> extends Map<K, V> {
  get(k: K): V
}

export type Renderer = import('three').WebGLRenderer | import('three/webgpu').WebGPURenderer
export type Tier = import('../../../types/index.ts').CombatTier
export interface Scaler {
  setSize(width: number, height: number): void
  dispose(): void
}
export interface Pipeline<T> extends Scaler {
  applyTier(tier: Tier): boolean | void
  readTargets(): T
}
export type PipelineFactory<R extends Renderer> = (
  renderer: R,
) => Promise<import('../../animation/library.ts').Body | null> | null
export type SceneOptions = import('../../animation/library.ts').StageOptions & {
  backdrop?: import('three').Group & { fog?: import('three').Fog | null }
}
export type Skills = ReturnType<typeof import('../../effects/particles.js').k>
export type DrawBeam = ReturnType<typeof import('../../effects/beam.js').a>
export type EffectsFactory<T extends Skills> = (
  scene: import('three').Scene,
  draw: DrawBeam,
  options: import('../../../types/index.ts').LionSkillParams,
) => T
export type RenderFrame = import('../../../types/index.ts').LionFrame
export type Recoil = import('../../../types/index.ts').LionRecoil
export type PostRender = (frame: RenderFrame, dt: number, sky: Sky) => void
export type WeaponFx = import('../../../types/index.ts').LionRenderOptions['weaponFX']
