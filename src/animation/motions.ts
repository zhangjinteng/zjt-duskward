/** 动作包中的采样时长、速度可在八个方向共用，也可分别指定。 */
import type { Cycle, Cycles, GaitSetup } from '../skills/combat.ts'
import type { Attack, Motion } from '../skills/weapon-motions/contracts.ts'
import type { WeaponBlueprint } from '../../types/boundaries.ts'
import type * as Combat from '../skills/combat.ts'
import type { Trigger } from '../combat/runtime.ts'

export type Direction = number | number[]
export type Speeds = [seconds: Direction, distance: Direction, plants: number[]]
export type Profile = {
  walk: Speeds
  jog: Speeds
  lateral?: Speeds
  backStrafe?: Speeds
  sprint: [number, number, number]
  shift?: GaitSetup['shift']
}
export type Strides = { walk: Cycles; jog: Cycles; lateral: Cycle[]; sprint: Cycle }
export type Movement = {
  idle: string
  jump: string
  double: string
  airHit: string
  death: string
  hit: string
  guard: string
  counter: string
  dash: string[]
  roll: string[]
  evade?: string[]
  airGuard?: string
}
export type Weapon = Pick<WeaponBlueprint, 'id'> & {
  moves: Record<string, Strike>
}
export type Strike = Pick<
  Attack,
  'sourceClip' | 'clip' | 'strafe' | 'duration' | 'poseHeight' | 'releasesBlades' | 'lift'
> & {
  skill: Pick<Motion, 'clip'>
  sidestep?: number
  air?: Strike
  flight?: object
}
/** Promise.allSettled 的另一侧字段在 JS 中读取为 undefined，当前逻辑会按先后顺序寻找失败原因。 */
export type Settled<T> = (PromiseFulfilledResult<T> & { reason?: never }) | (PromiseRejectedResult & { value?: never })
export type TextureSource = import('three').Object3D & { material?: import('three').MeshStandardMaterial }

/** 枪剑的起手钩子负责补齐动作长度及派生阶段，之后才进入逐帧求值。 */
export type Begin<T> = (battle: Combat.Battle, fighter: Combat.Fighter, action: T, input: Trigger) => void
export type Cast<T> = (
  battle: Combat.Battle,
  fighter: Combat.Fighter,
  action: T,
  elapsed: number,
  delta: number,
  input: Combat.PlanarPoint,
) => void
export type Opens<T> = (action: T, move: string, time: number) => boolean | undefined
export type Timing<T> = (action: T, time: number) => { progress: number; stage?: string } | null
export type Play<T> = {
  id: string
  start: Begin<T>
  cast: Cast<T>
  aloft?: boolean
  opens?: Opens<T>
  combo?: boolean
  timing?: Timing<T>
  land?: typeof import('../skills/techniques.js').h
  again?(battle: Combat.Battle, actor: Combat.Fighter, input: Combat.PlanarPoint): boolean
}
export type Sparring = import('../combat/warden.ts').Boss & {
  mind: { rage: boolean; sparring: boolean; near: boolean }
}
