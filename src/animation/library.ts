// The cast index holds offsets into the base pose file. Downloaded motion packs
// additionally store their sampled tracks on the entry after decoding.
import type { Cast, MotionPack, DecodedClip, Motion } from '../../types/animation.ts'
import type { ClipOverride } from '../../types/boundaries.ts'
import type { Weapon } from '../core/loadout.ts'
import type { Motion as Effect, Track } from '../skills/weapon-motions/contracts.ts'
import type { PoseActor } from './idle.ts'
import type { Matrix4, Object3D } from 'three'

export type Decoded = Motion & DecodedClip & Clip
export type Attachment = {
  skill: Effect | (import('../effects/contracts.ts').Hammer & { createCombatLayer?: never; handAt?: never })
  track: Track
  createCombatLayer?: Effect['createCombatLayer'] | typeof import('../effects/weapon-trails.js').createWeaponTrail
  hands?: number[]
  contactTravel?: readonly import('three').Vector3Like[]
}
export type Clip = Cast['hero']['clips'][string] & {
  id?: string
  weapon?: Motion['weapon']
  gripStride?: number
  gripOffset?: number
  previewProp?: import('../effects/rig.ts').PropClip['previewProp']
  keepPrimaryGrip?: boolean
  releasesBlades?: boolean
  grips?: Float32Array | null
  effect?: Attachment
  poseHeight?: (time: number) => number
  samples?: Float32Array
}
export interface RigInfo {
  count: number
  stride: number
}
export type Grip = readonly [number, readonly number[]]
export interface Hero extends RigInfo {
  clips: Record<string, Clip>
  handClips: Record<string, Clip>
  sockets: Cast['hero']['sockets']
  keys: Cast['hero']['keys']
  gripPose?: Record<string, Grip[]>
}
export type Index = Omit<Cast, 'hero' | 'boss'> & {
  hero: Hero & import('../characters/wardrobe/contracts.ts').GripRig & import('../effects/rig.ts').Rig
  boss: Cast['boss'] & import('../effects/rig.ts').Rig
}
export type Pack = MotionPack & { gripPose?: Hero['gripPose'] }
export interface Definition extends ClipOverride {
  pose?: string
  unpack?(pack: Pack, buffer: ArrayBuffer): Record<string, Decoded>
}
export type Entry = readonly [Weapon, Definition]
export interface PropActor
  extends Pick<PoseActor, 'id' | 'x' | 'y' | 'z' | 'yaw' | 'loop' | 'clip' | 'time' | 'opacity'> {
  weapon: Weapon
  secondary?: Weapon | null
  bare?: boolean
  gripPose?: { clip: Clip; loop: boolean; time: number }
  motionPose?: Pick<PoseActor, 'clip' | 'time' | 'loop'>
  projectile?: { clip: string } | null
  previewClip?: Clip | null
  projectileClip?: Clip | null
}
export type Model = typeof import('../characters/wardrobe/accessories.js').Qo
export type Gear = ReturnType<typeof import('../effects/brush-strokes.js').K>
export type Item = { props: Gear; selected?: Clip }
export interface Present {
  (actor: PropActor, palette: Float32Array, index: number, matrix: Matrix4): number | undefined
  dispose(): void
}
export type Visitor = (child: Object3D) => void
export type Binding = (actor: PropActor, data: Float32Array, row: number, transform: Matrix4) => ReturnType<Present>
export type Uniform = { value: number }
export type SkinData = Float32Array
export type GltfLoader = import('three/addons/loaders/GLTFLoader.js').GLTFLoader
export type Gltf = import('three/addons/loaders/GLTFLoader.js').GLTF
export type Plugin = Parameters<GltfLoader['register']>[0]
export type Parser = Parameters<Plugin>[0]

// Stage preview loads, equips, then releases each body. Activation happens
// after the pose data and the clothing have both finished loading.
export type Wardrobe = InstanceType<typeof import('../characters/wardrobe.js').c> & {
  bindEchoProps?: (
    scene: Object3D,
    info: Hero,
    data: SkinData,
    clock: Uniform,
  ) => ReturnType<InstanceType<typeof import('../characters/wardrobe.js').c>['bindProps']>
}
export type Outfit = NonNullable<Awaited<ReturnType<ReturnType<typeof import('../characters/wardrobe.js').e>>>>
export type Surface = import('../characters/wardrobe/contracts.ts').TextureCache
export type CastRequest = Promise<[Index, ArrayBuffer]>
export type Preview = { id: Weapon; ultimate: { clip?: string }; skills: readonly { labClip?: string }[] }
export type HammerMesh = {
  positions: Float32Array
  normals: Float32Array
  groups: Record<string, number[]>
}
export type Catalog = Pack & { hammerModel: HammerMesh }
export type Reactions = Record<keyof import('../skills/weapon-motions/contracts.ts').ReactionClips, Decoded>
export interface PendingClips {
  installed: boolean
  controller: AbortController
  promise: Promise<Record<string, Clip>>
}
export type Body = { bind: Outfit['bind']; dispose(): void }
export type Actor = import('../effects/rig.ts').Actor & {
  weapon?: Weapon
  secondary?: Weapon | null
  displayYaw?: number
  previewTarget?: boolean
  bare?: boolean
  fallTime?: number
}
export type DrawMaps = { albedo: import('three').Texture; normal: import('three').Texture }
export interface StageOptions {
  nodeMaterial?: (
    kind: string,
    texture: import('three').DataTexture,
    options: {
      maps: DrawMaps
      mannequin: boolean
      name: string
      atlas?: import('three').Texture
      skinMap?: import('three').Texture | false | null
    },
  ) => import('three').Material
  propModel?: Model
}
export interface Finish {
  albedo?: string
  key?: string
  uniforms?: Record<string, import('three').IUniform>
  drape?: ReturnType<typeof import('./cloth.js').b>
  vertex?: string
  vertexHeader?: string
  header?: string
  surface?: string
}
/** 完整首领动画返回新姿态，抓取覆盖层也可直接修改传入的样本。 */
export interface Deform {
  (
    actor: PoseActor,
    samples: Float32Array,
    rig: import('../effects/forge.ts').Rig & import('../scenes/environment/contracts.ts').Posture,
  ): Float32Array | void
  handlesRecoil?(actor: PoseActor): boolean
}
export interface Stage extends StageOptions {
  meta: Index
  library: Wardrobe | undefined
  hero: Float32Array
  boss?: Float32Array | null
  meshes: Record<string, ArrayBuffer>
  textures: Record<string, DrawMaps>
  skin?: ArrayBuffer
  shell?: import('three').DataTexture
  deform?: Deform | null
  bossDeform?: Deform | null
  bossFinish?: Finish
  bossVisibility?: Uniform
  bodyOf?: ((actor: PoseActor) => Body | null) | null
}

// Shell solvers address joints by bone name, while the final skin palette
// stores each transform as twelve consecutive floats.
export type Shell = Cast['geometry']['hero']['shell']
export type Driver = Shell['drivers'][number]
export type Matrices = Record<string, Matrix4>
export type Vectors = Record<string, import('three').Vector3>
export type Quaternions = Record<string, import('three').Quaternion>
export interface DrivenBone {
  name: string
  parent: DrivenBone | null
  rest: Matrix4
  position: import('three').Vector3
  rotation: import('three').Quaternion
  scale: import('three').Vector3
  write?: boolean
  inverse?: Matrix4 | false
}
export interface TwistBone {
  name: string
  parent: TwistBone | null
  pivot: import('three').Vector3
  rest: import('three').Quaternion
  inverse: import('three').Quaternion
  local?: import('three').Quaternion
  point?: import('three').Vector3
  affected?: boolean
}

export type CapePose = import('../../types/boundaries.ts').ClothPose &
  Record<'neck' | 'leftShoulder' | 'rightShoulder' | 'chest', import('../../types/boundaries.ts').Position>
