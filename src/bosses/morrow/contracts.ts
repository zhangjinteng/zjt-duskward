// Reconstructed from the traversal, duel and rendering call sites. Only for editors and tests.
import type { Weapon } from '../../core/loadout.ts'
import type { Tier } from '../../core/progress.ts'
import type { FrameInput } from '../../../types/combat.ts'
import type { Position } from '../../../types/boundaries.ts'
import type { br as MorrowMotionLibrary } from './motion-library.js'
import type { E1 as dressMirrorFigures, L1 as loadMirrorWardrobe } from './mirror-model.js'
import type { Ne as Renderer, Xc as Scene } from '../../vendor/three-webgl.js'

export type Stage = 'arena' | 'pursuit' | 'return' | 'duel' | 'blades' | 'reflection' | 'perfect'
  | 'execution' | 'future' | 'aerial' | 'final' | 'verdict' | 'spar' | 'focus'

// Crossing choices bias the first response, without modifying the incoming state.
export interface Approach {
  route?: 'nightmare' | 'towers' | 'mirrors' | null
  left?: number
  right?: number
  dodges?: number
  counters?: number
  attacks?: number
}

export interface DuelOptions {
  seed?: number
  stage?: Stage
  tier?: Tier
  start?: { x?: number; z?: number; yaw?: number }
  image?: { x?: number; z?: number }
  approach?: Approach | null
  primary?: Weapon
  secondary?: Weapon | null
}

export interface ClipSource {
  id: string
  clip: string
  source: string
  end: number
  fallback: string
}

export interface EndingOptions {
  dt?: number
  input?: FrameInput | null
  figures?: { ring: Position; ringNormal: Position }
  startAt?: number
}

export type Library = InstanceType<typeof MorrowMotionLibrary>
export type StageScene = InstanceType<typeof Scene>
type Uniform = { value: number }
type StageRenderer = InstanceType<typeof Renderer>
export interface FigureOptions {
  primary?: Weapon
  secondary?: Weapon | null
  library?: Library
  body?: (renderer: StageRenderer) => Promise<object>
  renderer?: StageRenderer
  replayMaterial?: (age: Uniform, alpha: Uniform) => object
  previewMaterial?: (mesh: object, controls: object, palette: object, uniforms: Record<string, Uniform>) => object
  showcase?: { actor: object; load(library: Library): Promise<void> }
  outfit?: typeof dressMirrorFigures
  wardrobe?: (library: Library) => ReturnType<typeof loadMirrorWardrobe>
  dressReflection?: boolean
}

export interface EchoSample {
  at: number
  x: number
  d: number
  y: number
  yaw: number
  clip: string | null
  time: number
  loop: boolean
}
export interface EchoStamp {
  x: number
  d: number
  at: number
  radius: number
  harmless: boolean
}
export interface CrossingState {
  player: Pick<EchoSample, 'x' | 'y' | 'yaw' | 'clip' | 'time' | 'loop'> & { dashing: boolean }
  stage: string
  air: object | null
  beat: string
  pulse: number
  d: number
  answerAt: number | null
  clock: number
  recordTime: number
  echoTime: number
  echo: EchoSample | null | undefined
  hazards: (EchoStamp & { age: number })[]
  approach: Required<Pick<Approach, 'left' | 'right' | 'dodges'>>
}

export interface CueState {
  message: string
  expires: number
  attackCue: string
}

export interface Readout {
  name: string
  marks: number[]
  phase: number
  health: number
  stagger: number | null
  tag: string
  cast: string
  cue: string
  progress: number | null
  disabled?: (action: string) => boolean
  cinematic?: boolean
  caption?: string
}

// The telegraph is populated in two steps. Some moves provide no visible arc.
export interface WarningArc {
  echo?: Partial<import("./duel.ts").Sample>
  x: number
  z: number
  yaw: number
  progress: number
  locked: boolean
  kind: string
  reach?: number
  halfAngle?: number
  pane?: number
  travel?: number
  final?: boolean
  total?: number
  beat?: number
  late?: boolean
  perfect?: boolean
}
export type BurstDirection = number | { dx?: number; dz?: number; yaw?: number; style?: number }
export interface Fracture {
  strength: number
  clock: number
  tier: Tier
  depth: ArrayLike<number>
}
type Vector = import('three').Vector3
type Vector4 = import('three').Vector4
export interface ForgeUniforms {
  uTransit: { value: Vector4 }
  uDuel: { value: Vector4 }
  uHorizon: Uniform
  uShadow: Uniform
  uTime: Uniform
  uPhase: Uniform
  uBreak: Uniform
  uInversion: Uniform
  uRoll: { value: import('three').Matrix3 }
  uStrike: { value: import('three').Vector2 }
  uNoise: { value: import('three').Texture }
  uSource: { value: Vector }
  uPlayer: { value: Vector }
  uImage: { value: Vector }
}
