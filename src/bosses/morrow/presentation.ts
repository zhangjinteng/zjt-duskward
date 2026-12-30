// A cue may be played in screen space (no source) or follow an actor in the hall.
import type { AudioMixer } from '../../audio/mixer.js'
import type { GamepadFamily, PadBindings, ResolutionController, WardrobeCache } from '../../../types/boundaries.ts'
import type { BattleCamera } from '../../../types/platform.ts'
import type { Tier } from '../../core/progress.ts'
import type { Weapon } from '../../core/loadout.ts'
import type { Library } from './contracts.ts'
import type { BattleView, DuelEvent, VisualPose } from './duel.ts'
import type { Cue } from './crossing.ts'

export interface HallOptions {
  group?: string
  priority?: number
  carry?: boolean
  layered?: boolean
  castSerial?: number
  force?: boolean
  pan?: number
  distance?: number
  repeat?: boolean
}
export type Mixer = InstanceType<typeof AudioMixer> & { hall?: ReturnType<typeof import('./audio.js').createHallAudio> }
export interface EndingTrack {
  voice?: AudioBuffer
  music?: AudioBuffer
  combined?: AudioBuffer
}
export type EndingTiming = ReturnType<typeof import('./journey.js').Jp>
export type Direction = VisualPose & { distance: number; pitch: number }
export type Family = GamepadFamily | null | undefined
export type Bindings = Pick<PadBindings, 'labelFor'> | null | undefined
export interface SpokenLine {
  id: string
  age: number
  started?: boolean
  resuming?: boolean
  interrupted?: boolean
}
export interface Speaking {
  source: AudioBufferSourceNode
  gain: AudioParam
  at: number
  fresh: boolean
  pan: PannerNode | (StereoPannerNode & { positionX?: never }) | undefined
}
export type DialogueCue = (key: string) => void
export type Observer = (battle: BattleView, events: readonly DuelEvent[], cue: DialogueCue) => void
export interface Streak {
  key: string
  at: number
  streak: number
}
export interface JourneyOptions {
  tier: Tier
  primary: Weapon
  rig: BattleCamera
  audio: Mixer
  cue: Cue
}
export interface StageOptions {
  assets?: WardrobeCache
  graphics: ResolutionController
  params: URLSearchParams
  rig: BattleCamera
  battle: BattleView
  library: Library
  body: ReturnType<typeof import('../../characters/wardrobe.js').e>
  accents: ReturnType<typeof import('../../effects/beam.js').a>
  weaponFX?: NonNullable<ReturnType<typeof import('../../combat/damage.js').createTrinityEffects>>['weaponFX']
  primary: Weapon
  secondary: Weapon | null
}
export interface ViewOptions extends StageOptions {
  audio: Mixer
  fractureAudio: ReturnType<typeof import('./hit-feedback.js').createFractureAudio>
  route: ReturnType<typeof import('./crossing-effects.js').createJourneyRoute>
}
export type StageFactory = (
  canvas: HTMLCanvasElement,
  options: StageOptions,
) => ReturnType<typeof import('./view.js').g6>
export type Located = Partial<DuelEvent> & { distance?: number }

export interface Reply {
  pane: number
  age: number
}
export interface GeometryBuilder {
  face(material: number, a: number[], b: number[], c: number[], d?: number[] | null, scale?: number): void
  shaft(x: number, z: number, segments: number, profile: number[][]): void
  rib(material: number, segments: number, sample: (t: number) => number[][]): void
  ring(
    material: number,
    x: number,
    y: number,
    z: number,
    radius: number,
    thickness: number,
    segments: number,
    wave?: number,
  ): void
}
export type Uniform<T> = { value: T }
export type Cracks = Uniform<import('three').Texture>
export interface Reflector {
  shader: import('three').ShaderMaterialParameters
  uniforms: NonNullable<Reflector['shader']['uniforms']>
  clock: Uniform<number>
  rate: number
  width: number
  height: number
  clipBias: number
}
export type MaterialFactory = (
  uniforms: NonNullable<Reflector['shader']['uniforms']>,
  defines?: Record<string, number>,
  width?: number,
  height?: number,
) => import('three').Material
export interface EchoSurface {
  batch: import('three').InstancedMesh
  poses: import('three').DataTexture
  skinMap: import('three').Texture | false | null
  clock: Uniform<number>
}
export interface Ending {
  x: number
  z: number
  duration: number
  voiceAt: number
  take: string
  shade?: never
  stride: import('../../skills/combat.ts').FootState
  walk?: import('./stage-types.ts').MirrorWalk
  dark: number
  horizon: number
  black: number
  matte: number
  tier: Tier
  time: number
  done: boolean
  boss: VisualPose & { opacity: number; footwork?: import('./stage-types.ts').MirrorWalk | null }
  hero: import('../../skills/combat.ts').Walking & { weapon: Weapon; opacity: number }
  side: number
  progress: number
  glance: number
  base: number
  fade?: never
  caption?: string
  opening: false
  origin: { x: number; z: number }
  reduced: boolean
  exit?: number
  ring?: import('three').Vector3
  ringNormal?: import('three').Vector3
  plant?: { joint: 'foot_l' | 'foot_r'; x: number; z: number; weight?: number } | null
  px: number
  pz: number
  facing: number
  controlYaw: number
  answerAt: number
  answer: number
  shadow?: number
  witness?: number
  yaw: number
}
// A victory seeds the actors before the first frame computes lighting and timing.
export type EndingSeed = Pick<
  Ending,
  | 'x'
  | 'z'
  | 'tier'
  | 'time'
  | 'duration'
  | 'voiceAt'
  | 'take'
  | 'stride'
  | 'hero'
  | 'boss'
  | 'origin'
  | 'answer'
  | 'yaw'
> &
  Partial<Ending>
export type Frame = Ending | import('./crossing.ts').Opening
export interface MemoryImage {
  cast?: import('./duel.ts').Cast | import('./duel.ts').Recording | import('./duel.ts').Blades['theft'] | null
  strength: number
  pane?: number
  body?: import('three').Object3D | null
  mesh: import('three').InstancedMesh
  equipment?: import('three').Object3D | null
}
export interface BridgeImpact {
  time: number
  x: number
  z: number
  turn: number
}
export type Bridge = Omit<ReturnType<typeof import('./fracture-effects.js').dm>, 'impact' | 'previous'> & {
  impact: BridgeImpact | null
  previous: BridgeImpact | null
  dropZ?: number
}

export interface CameraCheckpoint {
  appearance: number
  previous: number | null
  landing: { x: number; z: number } | null
  image: VisualPose & { opacity: number }
}
export type Hall = ReturnType<typeof import('./fracture-effects.js').xm>
export type CrossingLight = ReturnType<typeof import('./portal-effects.js').Hm> | false

export type HallBuffer = AudioBuffer & { file?: string; then?: never }
export interface HallBus {
  force?: boolean
  exceptGain?: AudioParam | null
}
export interface HallSignal {
  gain: AudioParam
  priority: number
  expires: number
  group: string | null
  name: string
}
export type FractureState = Pick<Bridge, 'active' | 'distance' | 'onBridge' | 'stress'> &
  Partial<Pick<Bridge, 'falling' | 'cleared'>>
export interface StolenVoice {
  actor?: { id: 102; weapon: Weapon | undefined }
}
export interface HallPlay {
  group?: string
  layered?: boolean
  carry?: boolean
  priority?: number
  castSerial?: number | null
}
