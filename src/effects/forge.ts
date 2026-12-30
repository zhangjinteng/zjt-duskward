/** 锻炉守卫的姿态帧、受击脉冲和火山场地的池化对象。 */
import type * as THREE from 'three'
import type { PoseActor, Position, WeaponFeedback, LiveUnit } from '../../types/index.ts'
import type { MountedWarden, ImpactEvent } from '../combat/warden-view.ts'
import type { Hazard, WardenCast, Warden, WardenActor } from '../combat/warden.ts'
import type { CombatEvent } from '../combat/runtime.ts'
import type { Brush } from './contracts.ts'
export type { MountedWarden, ImpactEvent, Hazard, CombatEvent, Brush, Warden }
export interface Take {
  frames: number
  samples: Float32Array
  offset: number
  seconds?: number
}
export interface Rig {
  count: number
  stride: number
  keys: readonly string[]
  centers: ArrayLike<number>
  bind: Record<string, readonly number[]>
}
export interface Library extends Rig {
  clips: Record<string, Take>
}
export interface Choice {
  z?: number
  phase?: number
  take?: string
  escape?: boolean
  tier?: string
}
export interface Move extends Choice {
  id: string
  name: string
  group: string
  duration: number
  move?: string
  gap?: number
  turn?: number
}
export type Actor = WardenActor & { displayYaw?: number; footwork?: { tracks: { clip: string; time: number }[] } }
export type ActiveCast = WardenCast & {
  sweeps?: number
  last?: number
  index?: number
  long?: boolean
  mark?: number
  lock?: number
  scale?: number
  second?: boolean
}
export type Frame = {
  id: string
  frame: number
  breath?: number
  cast?: WardenCast | null
  caught?: boolean
  contact?: ImpactEvent
  recoil?: LiveUnit['recoil']
}
export type Timed = Frame & { tick: number; start: number; x: number; z: number; yaw: number }
export interface Impulse {
  force: THREE.Vector3
  age: number
  duration: number
  overhead: boolean
  recoil?: (progress: number) => number
}
export type Hit = ImpactEvent & {
  finisher?: boolean
  actor: PoseActor & { tip?: THREE.Vector3 }
  impact: WeaponFeedback
}
export type MountedBoss = WardenActor & {
  hips: THREE.Vector3
  chest: THREE.Vector3
  head?: THREE.Vector3
  leftShoulder?: THREE.Vector3
  rightShoulder?: THREE.Vector3
  rightKnee?: THREE.Vector3
  leftKnee?: THREE.Vector3
}
export type Volcanic = Hazard & {
  clock: number
  inner: number
  strike: number
  yaw: number
  duration: number
  lanes: { x: number; z: number; yaw: number; length: number }[]
}
export interface Eruption {
  point: THREE.Vector3
  field: Volcanic
  x: number
  z: number
  age: number
  power: number
  spin: boolean
  seed: number
  ground: boolean
  front: number
  cancelled: boolean
  start: number
  lastWave: number
}
export type Noise = { value: THREE.Texture | null }
export type Trail = {
  sweep: number
  size: number
  get(index: number): { tip: THREE.Vector3; base: THREE.Vector3; time: number }
}
export interface Flash {
  point: THREE.Vector3
  normal: THREE.Vector3
  axis: THREE.Vector3
  across: THREE.Vector3
  start: number
  seed: number
  weight: number
  authored: boolean
}
export interface Transition {
  current: Float32Array
  from: Float32Array
  x?: number
  z?: number
  yaw?: number
  entry?: boolean
  fade?: number
}
export interface Fracture {
  start: number
  seed: number
  paths: THREE.Vector3[]
}
export type Dust = Pick<Position, 'x' | 'z'> & { dx: number; dz: number; seed: number; size: number; start: number }
