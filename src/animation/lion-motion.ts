import type { Vector3 } from 'three'
import type { PlanarPoint } from './idle.ts'
import type { LionZone } from '../combat/lion.ts'

export interface Leg {
  seat: number
  front: boolean
  side: number
  origin: number
  anchor: PlanarPoint
  grounded: boolean
  paw: { raw: Vector3 }
}
export type Gait = ReturnType<typeof import('./lion.js').g> & { lead?: number; breath?: number; airborne?: boolean }
export type Arc = PlanarPoint & { shape: 'arc'; yaw: number; inner: number; outer: number; arc: number }
export type Strip = PlanarPoint & { shape: 'strip'; yaw: number; length: number; width: number }
export type ZoneShape = (Arc | Strip) & Partial<LionZone>
export interface ZoneBuffer {
  live: boolean
  zones: LionZone[]
}
