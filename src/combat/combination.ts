// 三种武器管线共享连招初始化。投射物只保存发射时的姿势快照。
import type { Weapon, PlanarPoint } from '../../types/index.ts'
import type { Action, Fighter, Battle } from './runtime.ts'
import type { Attack } from '../skills/weapon-motions/contracts.ts'
export type Support = NonNullable<Attack['support']> | keyof typeof import('../skills/weapon-motions.js').C
export interface ComboImpact {
  id: string
  damageScale?: number
  connected?: boolean
  landed?: number
}
interface Joint {
  release: number
  next: number
  last: number
  aerial: boolean
  y: number
  reach: number
  dir: number
}
export type ComboAction = Action &
  ComboImpact &
  Joint & {
    count: number
    offset: number
    section: number
    aimAtTarget: boolean
  }
export interface ComboUltimate extends Joint {
  id?: undefined
  technique: string
  aimAtTarget: boolean
  t: number
  bonus: number
  overhead?: boolean
  finishing?: boolean
}
export interface ComboMove extends Omit<Attack, 'air' | 'audio' | 'support' | 'skill' | 'voice' | 'sidestep'> {
  sidestep?: number
  air?: ComboMove
  support?: Support
  skill: Pick<Attack['skill'], 'shots' | 'hits' | 'clip' | 'overhead'> & { aimAtTarget?: boolean }
  audio: { advance(battle: Battle, fighter: Fighter, action: ComboAction | ComboUltimate, time: number): void }
  launch?: boolean
  antiAir?: boolean
  retreat?: number
  landAt?: number
  spacing?: number
  duration?: number
  comboBonus?: number
  planted?: readonly number[]
  setup?(fighter: Fighter, action: ComboAction): void
  poseHeight?(time: number): number
  height?(time: number): number
  sourceTime?(action: ComboAction, time: number): number
  flight?(time: number, action: ComboAction | ComboUltimate, fighter: Fighter): number
}
export interface ComboBook {
  id: Weapon
  range: number
  moves: Record<string, ComboMove>
}
export type Stride = Partial<PlanarPoint> & { planted?: boolean }
