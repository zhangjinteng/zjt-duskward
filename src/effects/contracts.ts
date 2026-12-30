/** 战斗层交给 WebGL 特效的渲染数据。所有向量均使用当前帧的世界坐标。 */
import type * as THREE from 'three'
import type { PoseActor } from '../animation/idle.ts'
import type { Position, Weapon, TrailActor, TrailContact, WardenRenderOptions } from '../../types/index.ts'
import type { Hazard as HazardField } from '../combat/warden.ts'
import type { RGB } from '../skills/weapon-motions/contracts.ts'
export type { RGB }
export type Brush = InstanceType<typeof import('./brush-strokes.js').b>
export type Frame = PoseActor &
  TrailActor & {
    previewClip?: import('../animation/library.ts').Clip | null
    weapon: Weapon
    visualWeapon?: Weapon
    secondary?: Weapon | null
    motionPreview?: boolean
    raid?: boolean
    motionState?: { action?: string; locked?: boolean; parryWindow?: number }
    base: THREE.Vector3
    hips: THREE.Vector3
    chest: THREE.Vector3
    tip: THREE.Vector3
    leftTip?: THREE.Vector3
    rightTip?: THREE.Vector3
    leftFoot?: THREE.Vector3
  }
/** 标记出现后，施法时的英雄位置用于绘制内圈引导。 */
export type Field = HazardField & {
  heroX: number
  heroZ: number
  clock: number
  inner: number
  length: number
  yaw: number
}
export type Impact = TrailContact & {
  actor?: Frame
  cinder?: Field
  weapon?: Weapon
  angle?: number
  radius?: number
  duration?: number
  yaw?: number
  style?: Weapon | 'paired'
  impact?: import('../../types/index.ts').WeaponFeedback | null
  impactScale?: number
  hand?: string
  count?: number
  skill?: string
  crown?: number | null
  hybrid?: boolean
  fusion?: boolean
  finisher?: boolean
}
export type Burst = [tint: RGB, power: number, sparks: number]
export interface Spark {
  p: THREE.Vector3
  v: THREE.Vector3
  dust: boolean
  age: number
  life: number
  heat: number
  tint: RGB
  radius: number
  smear: number
}
export interface Options {
  impactScale?: Readonly<Record<string, number>>
  weaponFX?: WardenRenderOptions['weaponFX']
  bossFX?: (scene: THREE.Scene) => ReturnType<typeof import('../animation/hammer.js').a> & {
    contact?(event: Impact, time: number, light: THREE.PointLight, reduced: boolean): THREE.Vector3 | false
  }
  targetChest?: Position | null
  transparentStage?: boolean
}

import type { HammerView } from '../skills/combat.ts'
import type * as Wm from '../skills/weapon-motions/contracts.ts'
export type Hammer = HammerView & { order: number }
export type Guard = Hammer & { blockTimes: number[]; charge: number }
export type HammerBrush = Omit<Wm.Fx, 'fields' | 'held' | 'floor' | 'strength'> & {
  fields?: {
    sun(point: THREE.Vector3, scale: number): void
    crystal(index: number, position: THREE.Vector3, scale: number): void
  }
  layer: InstanceType<typeof import('./hammer.js').a>
  held: number
  strength: number
  floor(point: Pick<Position, 'x' | 'z'>, elevation?: number): THREE.Vector3
}
export type Beat = Position & { side: number; loft: number; time: number; block?: boolean; low: boolean }
export type Victim = Wm.Actor & { landing?: number }
export type HammerPreview = Wm.Preview & {
  actors: Victim[]
  centerZ: number
  clip: { victim: { travel: readonly (readonly number[])[]; id: string } }
}
export interface HammerCue {
  p: THREE.Vector3
  floorPoint: THREE.Vector3 | null
  axis: THREE.Vector3
  time: number
  last: boolean
  block?: boolean
  major: boolean
  size: number
  seed: number
  start: number
  contact?: THREE.Vector3
  worldHit?: THREE.Vector3
  worldHead?: THREE.Vector3
  worldAxis?: THREE.Vector3
  worldFloor?: THREE.Vector3
}
export interface StrikeTrack {
  cues: HammerCue[]
  tail?: boolean
  offset: number
  lastHit: number
  time: number
  power: number
  held: number
}

export type CombatPreview = StrikeTrack & {
  clip: { seconds: number; effect: { skill: Hammer; track: Wm.Track } }
  start?: number
}
export interface MotionTrack extends Wm.Track {
  point(time: number, socket: keyof Wm.Frame, out: THREE.Vector3): THREE.Vector3
}
export type Snapshot = Wm.Frame & { offhandBase?: THREE.Vector3 }
