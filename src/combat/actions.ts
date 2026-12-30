import { a as PI, atan2Angle, lengthXZ, shortestAngleDelta } from './unit.js'
import type { PlanarPoint } from '../animation/idle.ts'

const hooks = ['begin', 'step', 'link', 'again', 'land', 'timing', 'onEvade', 'projectile'] as const
export interface Cue { at: number }
export interface StrikeCue extends Cue { power: number }
export type Move = {
  id: string
  hits?: readonly StrikeCue[]
  reaction?: boolean
} & Partial<Record<typeof hooks[number], (...args: never[]) => unknown>>

export const moveSlug = (label: string) =>
  label.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-')

function validateHits(id: string, hits: readonly StrikeCue[]) {
  if (!Array.isArray(hits)) throw new TypeError(`Move ${id} lists hits that are not an array`)
  let previous = 0
  for (const hit of hits) {
    if (!Number.isFinite(hit.at) || hit.at < previous) throw new RangeError(`Move ${id} lists its hits out of order`)
    if (!(hit.power > 0)) throw new RangeError(`Move ${id} has a hit without power`)
    previous = hit.at
  }
}

export function validateMove<M extends Move>(move: M) {
  if (!move.id) throw new TypeError('A move needs an id')
  for (const hook of hooks) {
    if (move[hook] != null && typeof move[hook] !== 'function')
      throw new TypeError(`Move ${move.id} has a ${hook} that is not a function`)
  }
  if (move.hits != null) validateHits(move.id, move.hits)
  return Object.freeze({ reaction: false, ...move })
}
export function indexMoves<M extends { id: string }>(owner: string, moves: Iterable<M>) {
  const byId = new Map<string, M>()
  for (const move of moves) {
    if (byId.has(move.id)) throw new RangeError(`${owner} defines the move ${move.id} twice`)
    byId.set(move.id, move)
  }
  return byId
}

// 同一模拟步可能跨过多次命中。回调先读取当前下标，结算后再推进，战斗结束立即停发。
export function advanceCues<B extends { result: unknown }, A, S extends { next: number }, C extends Cue>(
  battle: B, actor: A, action: S, cues: readonly C[], elapsed: number,
  apply: (battle: B, actor: A, action: S, cue: C, index: number) => void,
) {
  while (!battle.result && action.next < cues.length && elapsed >= cues[action.next]!.at) {
    apply(battle, actor, action, cues[action.next]!, action.next)
    action.next++
  }
}

type Radial<K extends string> = PlanarPoint & { shape: K; radius: number }
type Strip = PlanarPoint & { shape: 'strip'; x2: number; z2: number; width: number }
type Sector = PlanarPoint & { shape: 'sector'; yaw: number; inner: number; outer: number; spread: number }
export type Area = Radial<'circle'> | Radial<'outside'> | Radial<'front'> | (Radial<'band'> & { depth: number })
  | Strip | Sector | { shape: 'union'; parts: readonly Area[] }

const distance = (from: PlanarPoint, to: PlanarPoint) => lengthXZ(to.x - from.x, to.z - from.z)
export const circleArea = (center: PlanarPoint, radius: number): Radial<'circle'> =>
  ({ shape: 'circle', x: center.x, z: center.z, radius })
export const outsideArea = (center: PlanarPoint, radius: number): Radial<'outside'> =>
  ({ shape: 'outside', x: center.x, z: center.z, radius })
export const frontalArea = (center: PlanarPoint, radius: number): Radial<'front'> =>
  ({ shape: 'front', x: center.x, z: center.z, radius })
export const stripArea = (start: PlanarPoint, end: PlanarPoint, width: number): Strip =>
  ({ shape: 'strip', x: start.x, z: start.z, x2: end.x, z2: end.z, width })
export const sectorArea = (center: PlanarPoint, yaw: number, inner: number, outer: number, spread: number): Sector =>
  ({ shape: 'sector', x: center.x, z: center.z, yaw, inner, outer, spread })

function inStrip(area: Strip, point: PlanarPoint, margin: number) {
  const dx = area.x2 - area.x
  const dz = area.z2 - area.z
  const length = lengthXZ(dx, dz)
  const forward = ((point.x - area.x) * dx + (point.z - area.z) * dz) / length
  const lateral = ((point.x - area.x) * dz - (point.z - area.z) * dx) / length
  return forward >= -margin && forward <= length + margin && Math.abs(lateral) < area.width / 2 + margin
}
const minimumDistance = 0.01
function inSector(area: Sector, point: PlanarPoint, margin: number) {
  const range = distance(area, point)
  if (range < area.inner - margin || range > area.outer + margin) return false
  if (area.spread >= PI) return true
  const yaw = atan2Angle(point.x - area.x, point.z - area.z)
  return Math.abs(shortestAngleDelta(area.yaw, yaw)) <= area.spread + margin / Math.max(range, minimumDistance)
}

// 保留原判定的开闭边界。圆的边缘不算命中，正面区域的边缘算命中。
type Contains<T> = (area: T, point: PlanarPoint, margin: number) => boolean
const areaTests: { [S in Area['shape']]: Contains<Extract<Area, { shape: S }>> } = {
  circle: (area, point, margin) => distance(area, point) < area.radius + margin,
  outside: (area, point, margin) => distance(area, point) > area.radius - margin,
  front: (area, point, margin) => distance(area, point) <= area.radius + margin,
  band: (area, point, margin) => Math.abs(distance(area, point) - area.radius) < area.depth + margin,
  strip: inStrip,
  sector: inSector,
  union: (area, point, margin) => area.parts.some(part => inArea(part, point, margin)),
}
export function inArea(area: Area, point: PlanarPoint, margin = 0): boolean {
  const contains = areaTests[area.shape] as Contains<Area>
  if (!contains) throw new RangeError('Unknown shape: ' + area.shape)
  return contains(area, point, margin)
}
