import type { Object3D, PerspectiveCamera, PointLight, Scene, Vector3 } from 'three'
import type { Binding, BookPlan, ClassStage, Position, PreviewAudio, Reserve, Weapon } from '../../types/index.ts'
import type * as Motion from '../skills/weapon-motions/contracts.ts'
import type { CombatEvent, EquippedWeapon, Pose } from '../combat/runtime.ts'
import type { MountedWarden } from '../combat/warden-view.ts'
export type { Position, PreviewAudio, Weapon }
export type Slot = Binding | Reserve
export type Report = Parameters<ClassStage['play']>[3]
export interface Segment {
  clip: string
  length: number
  trim: number
  contact: number
  from: number[]
  to: number[]
  audition?: boolean
}
export interface Shot extends Segment {
  start: number
  end: number
  accent: number
}
export interface Playback {
  active: boolean
  time: number
  skill: Motion.Showcase | null
  paired?: boolean
}
export type Effect = {
  skill: Motion.AimedMotion &
    Motion.GuardSkill & {
      spawnTargets(
        track: Motion.Track,
        skill: Motion.Motion,
        responses: Motion.ReactionClips,
      ): (preview: Motion.Preview, reduced: boolean) => void
    }
  track: Motion.Track
}
export type Clip = import('../effects/rig.ts').Review & { seconds: number; effect: Effect }
export type Actor = Motion.Actor &
  Pose & {
    motionPose?: { fade: number; recovering: boolean }
    previewClip?: Clip
    displayYaw?: number
  }
export interface CharacterStage {
  actor: Actor & { weapon: Weapon }
  motion(clip: string): Clip | undefined
  responses: Motion.ReactionClips
  perform(actors: Actor[], delta: number): void
}
export type Cue = readonly [number, string, Weapon, { hold?: number }?]
export interface Skill {
  id: string
  reaction?: boolean
  perfectStart?: number
  perfectEnd?: number
  taps?: number
  range?: number
}
export type Kit = EquippedWeapon &
  BookPlan & {
    idle: string
    ranged?: boolean
    demo: { gap: number; previews: Record<string, { gap?: number; cues?: readonly Cue[] }> }
  }
export type Battle = MountedWarden & {
  events: import('../../types/platform.ts').TrackEvent[]
  kit: Kit
  hero: Actor & { footwork?: import('../skills/combat.ts').FootState }
}
export interface Step {
  id: string
  binding: Slot
  reach: number
  gap: number
  cues: readonly Cue[]
  aerial: boolean
  presses: number
}
export type Paired = ReturnType<typeof import('../skills/paired-demo.js').pairedDemo>['steps'][number]
export type Options = { aerial?: boolean | readonly Slot[]; partner?: BookPlan; idleTime?: number }
export type Slash = Position & { dx: number; dz: number; travel: number }
export type Attack = NonNullable<Battle['attack']> & { slash?: Slash; taps?: number }
export type Event = CombatEvent & { angle?: number; finisher?: boolean }
export interface Arena {
  update(time: number, hero: Actor, target: Actor | null, events: Event[]): void
  setLight?(point: Vector3, light: Vector3): void
}
type CompiledStage = Object3D | void | Set<import('three').Material>
export type Compile = () => Promise<CompiledStage>
export interface Graphics {
  graphics: import('../../types/index.ts').ResolutionController
  renderer: import('three/webgpu').WebGPURenderer
  stageLamp: PointLight
  stageEffects(
    stage: Scene,
    camera: PerspectiveCamera,
    settings: Graphics,
  ): {
    fields: Parameters<typeof import('../skills/projectiles.js').a>[3]
    // 高阶阴影会同时编译阴影管线，等待两个任务后返回元组。
    prepare(
      weapon: Weapon,
      skills: ReturnType<typeof import('../effects/particles.js').k>,
      compile: Compile,
    ): Promise<CompiledStage | [CompiledStage, void]>
    update(actor: Actor, light: PointLight, arena: Arena | null | undefined, reduced: boolean): void
    reset(arena: Arena | null | undefined): void
    dispose(): void
  }
}
