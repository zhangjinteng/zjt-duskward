import type { Body } from 'cannon-es'
import type { Position } from '../../../types/boundaries.ts'

export interface FallState {
  point: Position
  initialYaw: number
  yaw: number
  velocity: number
  lift: number
  side: number
  spin: number
  age: number
  release: number
  shake: number
}
type Limb = 'Thigh' | 'Shin' | 'Foot' | 'Arm' | 'Forearm' | 'Hand'
type Joint = 'waist' | 'chest' | 'pelvis' | 'neck' | `${'left' | 'right'}${Limb}`
export type BodyParts = { [K in Joint]: Body & { part: K } }
export interface FloorHit extends Position {
  force: number
  speed: number
  major: boolean
  part: Joint
  weight: number
}
export interface Ragdoll {
  parts: BodyParts
  mass: number
  step(dt: number, heldAt?: Position | null): FloorHit | null
}

export interface AttackContext {
  battle: { combat: { unit(id: 'lion'): object } }
}
// The AI simulates escape before committing to the attack.
// stop is a scalar. A timed roll and a simulated route have different results.
export interface EscapeRoute {
  from: Pick<Position, 'x' | 'z'>
  contact?: number
  yaw: number
  stop: number
  reaction: number
  jump?: number
  roll?: number
  x?: number
  z?: number
}
export type AttackStart =
  | { plan: { kind: string }; view: object }
  | { attack: object; escape: EscapeRoute }
