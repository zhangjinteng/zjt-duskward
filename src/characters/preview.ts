import type { ClassStage, ResolutionController } from '../../types/index.ts'
import type { PointLight } from 'three'

export type Backend = Awaited<ReturnType<typeof import('./classes.js').openClasses>>
export type ActiveBackend = Backend & {
  graphics: ResolutionController
  stageLamp: PointLight
  shade: ReturnType<Backend['shadow']>
}
export type Failed = (reason: unknown) => void
export type Factory = (canvas: HTMLCanvasElement, gpu?: Backend, failed?: Failed) => ClassStage

// A buffered playback request retains the corresponding audio and cancellation handles.
type Play = Parameters<ClassStage['play']>
export interface Request {
  plan: Play[0]
  bindings: Play[1]
  audio: Play[2]
  report: Play[3]
  intro?: Play[4]
  options?: Play[5]
  sounds: ReturnType<Play[2]['prepare']>
  arenaLoad: AbortController | null
}
export interface OrbitDrag {
  pointer: number
  origin: number
  start: number
  width: number
}
export type Arena = Exclude<Awaited<ReturnType<typeof import('../scenes/forest.js').previewArena>>, void>
export type Rehearsal = ReturnType<typeof import('../scenes/training.js').stagePreview>
export type Profile = ReturnType<typeof import('../rendering/profiler.js').createProfile>
