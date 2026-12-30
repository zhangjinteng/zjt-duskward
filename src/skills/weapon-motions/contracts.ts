/**
 * 武器编排在预览、实战和图标工具之间共享的最小接口。
 * 所有时间以秒为单位。hits 为发力时刻，contacts 可因弹道延后。
 * 导出仅用于静态检查，不参与游戏初始化。
 */
import type { PoseActor } from '../../animation/idle.ts'
import type { StrikeCue } from '../../combat/actions.ts'

export type Vector = InstanceType<typeof import('../../vendor/three-webgl.js').Ic>
export type RGB = readonly [red: number, green: number, blue: number]
export type Palette = { tint: RGB; accent: RGB }
export type Socket = 'tip' | 'shield'
export type Frame = Record<Socket | 'root' | 'base' | 'up' | 'forward' | 'normal', Vector>
export interface Track { sample(time: number): Frame }
// 只有 begin 绑定轨迹后才可发出武器笔触。这里收窄随包渲染器的通用采样方法。
type PreviewRenderer = InstanceType<typeof import('../../effects/brush-strokes.js').i>
interface ActiveFrame {
  current: Frame
  track: Track
  t: number
  reduced: boolean
  target?: Vector
  v(x?: number, y?: number, z?: number): Vector
  offset(origin: Vector, axis: Vector, distance: number): Vector
  floor(position: Vector, elevation?: number): Vector
  point(time: number, socket: keyof Frame, output?: Vector): Vector
  at(time: number): Frame
  line(start: Vector, end: Vector, width: number, color: RGB, power: number): void
  glint(point: Vector, radius: number, color: RGB, power: number): void
  flash(point: Vector, time: number, radius: number, color: RGB): void
  illuminate(point: Vector, color: RGB, intensity: number): void
  burst(point: Vector, age: number, color: RGB, count: number, speed: number, options?: {
    axis?: Vector
    spread?: number
    lift?: number
    gravity?: number
    life?: number
    size?: number
    seed?: number
  }): void
}
export type Fx = Omit<PreviewRenderer, keyof ActiveFrame> & ActiveFrame
export type Curve = (position: Vector, progress: number) => void
export type Ribbon = (outer: Vector, inner: Vector, progress: number, sine: number) => void
export type Strip = (point: Vector, normal: Vector, progress: number) => void
export type Profile = readonly (readonly [height: number, radius: number, strength?: number])[]

export interface Brush extends Palette {
  fx: Fx
  power: number
  size: number
  basis?: Vector
}
export interface Contact extends Brush {
  point: Vector
  frame: Frame
  forward: Vector
  side: Vector
  age: number
  index: number
  last: boolean
  time: number
}
export interface Slash extends Contact {
  swing: Vector
  hand: Socket
  windup: number
  charge: number
  progress: number
}
export interface Melee extends Contact {
  clip: string
  socket: Socket
  velocity: Vector
  wind: number
  ground: Vector
  phase: number
  hand: 1 | -1
}
export type DrawSlash = (contact: Slash) => void
export type DrawMelee = (contact: Melee) => void
export type Slashes = Palette & { signature: DrawSlash; beats: DrawSlash[] }
export type Gestures = Palette & { gesture: DrawMelee; beats: DrawMelee[]; cast?: Cast }

export interface Preview {
  actors: PoseActor[]
  hero: PoseActor
  clock: number
  clip: { seconds: number }
  charge?: number
}
export interface Showcase extends Palette {
  hits: number[]
  view: Camera
  createPerformance(): (state: Preview, preview: boolean, targets: boolean) => void
  focus(time: number): { distance: number; center: { x: number; y: number; z: number } }
  draw(fx: Fx): void
}
export interface Target { beats: number[]; lift: number; push: number; delay?: number; offset?: number }
export type Spawn = (track: Track, motion: AimedMotion) => (state: Preview, preview: boolean) => void
export interface Camera { turn: number; pitch: number; distance: number; lead: number }
export interface Kit extends Partial<Palette> {
  dual?: boolean
  fists?: boolean
  shielded?: boolean
  offhand?: readonly number[]
  source?: string
  cuts?: readonly string[]
  reach?: number
  weight?: number
}

interface Bolt extends Palette {
  fx: Fx
  point: Vector
  frame: Frame
  age: number
  index: number
  last: boolean
  skill: AimedMotion
  origin: Vector
  axis: Vector
}
export interface Impact extends Bolt { size: number; fade: number; bloom: number }
export interface Flight extends Bolt {
  scale: number
  side: Vector
  vertical: Vector
  direction: Vector
  flight: number
}
export interface Trail extends Partial<Palette> {
  arc?: number
  bend?: number
  twist?: number
  phase?: number
  width?: number
  radius?: number
  delay?: number
  linger?: number
  origin?: Vector
  end?: Vector
}
export type Aim = (target: Vector, index: number) => Vector
export type Cast = (fx: Fx, charge: number, motion: Motion) => void
export type HitEffect = (fx: Fx, point: Vector, frame: Frame, age: number, index: number, scale: number, motion: AimedMotion) => void
export type Firing = { aim: Aim; projectile: HitEffect }
export type Explosion = Palette & { cast: Cast; impact: HitEffect }
export type Point = readonly [x: number, y: number, z: number]
export interface Round {
  fire: number
  land: number
  hand: Socket
  barrel: number | null
  hit: number
  point: Point
  kind: string
  target: number
  weight: number
}

export interface SourceMotion extends Partial<Palette> {
  clip: string
  label: string
  hits: readonly number[]
  contacts?: readonly number[]
  shots?: readonly number[]
  offhand?: readonly number[]
  charge?: number
  chargeAt?: Socket
  style?: string
  strikes?: readonly string[]
  effect?: Slashes
  view?: Camera
  reaction?: { lift?: number; push?: number; anchor?: string }
  icon?: string
  targetAnchors?: readonly string[]
  targetTimes?: readonly number[]
  blockTimes?: readonly number[]
  landingTimes?: readonly number[]
  impactTimes?: readonly number[]
  pauses?: readonly number[]
  finisher?: boolean
  overhead?: boolean
  targetLead?: number
  loopSeconds?: number
  spawnTargets?: Spawn
  draw?: (fx: Fx, charge?: number) => void
  cast?: Cast
  impact?: HitEffect
  projectile?: HitEffect
  aim?: Aim
}
export interface Motion extends SourceMotion {
  order: number
  draw: (fx: Fx, charge?: number) => void
  beats?: readonly string[]
  ranged?: boolean
  impactPoint?: (track: Track, index: number) => Vector
  rounds?: Round[]
  tapCount?: number
  hitStops?: number[]
}
export type AimedMotion = Motion & Palette & {
  contacts: readonly number[]
  impactPoint(track: Track, index: number): Vector
}
export interface Timing {
  at: number
  name: string
  offset: number
  gate?: number
  level: number
  rate: number
  pan: number
  impact?: boolean
  sync?: boolean
}
export interface Voice {
  pitch: number
  edge: string
  hit: string
  swing: string
  shot?: string
  pattern?: (clip: string) => { cues: [number, string, number, number?, number?][]; contacts: string[] } | undefined
}
export interface Score { cues: Timing[]; pitch: number; charge?: number }
export type Playback =
  | { from: number; to: number; time: number; section: number; contact?: never }
  | { contact: number; time: number }
export type CueSink = { play(cue: Timing, delay?: number): void }
export type Emit = { emit(name: 'skillAudio', actor: PoseActor, x: number, y: number, z: number, event: Playback & { technique: string }): void }
export type Advance = (battle: Emit, actor: PoseActor, cursor: { section?: number; cursor?: number }, time: number) => void
export interface AudioPlan {
  clip: string
  score: Score
  advance: Advance
  play(sink: CueSink, event: Playback): void
}
export type AudioFactory = (motion: Motion, voice: Voice, steps?: readonly number[]) => AudioPlan
export interface Description { role: string; cooldown: number; description: string; range?: number }
export interface Catalog {
  details: Record<string, Description>
  voice: Voice
  skills: readonly Motion[]
  audio?: AudioFactory
}
type PathLayer = { paths: [fill: string, path: string, stroke?: string, width?: number][] }
export type IconLayer = [part: string | PathLayer, x: number, y: number, scale?: number, angle?: number, flip?: number]
export type IconTable = Record<string, [palette: string, ...layers: IconLayer[]]>
export interface IllustratedCatalog extends Catalog { icons: IconTable }
export interface Tuning {
  role?: string
  description?: string
  cooldown?: number
  sourceClip?: string
  steps?: readonly number[]
  approach?: number
  pursue?: number
  strafe?: number
  lift?: number
  range?: number
  strain?: number
  redraw?: number
  strafeUntil?: number
  support?: 'heal' | 'power' | 'haste'
  air?: Technique
}
export interface Attack extends Tuning {
  skill: Motion
  voice: Voice
  audio: AudioPlan
  sidestep: number
  clip: string
  hits: (StrikeCue & { hand?: 'left' | 'right'; overhead?: boolean; hitStop?: number })[]
}
export interface Technique extends Attack {
  id: string
  name: string
  role: string
  cooldown: number
}
export type BuildAttack = (suffix: string, powers: readonly number[], tuning?: Tuning) => Attack
export type BuildTechnique = (suffix: string, powers: readonly number[], tuning?: Tuning) => Technique
export interface Hit {
  kind: string
  armor: number
  damage?: number
  impactPower?: number
  index: number
  hand?: 'left' | 'right'
  finisher?: boolean
  overhead?: boolean
}
export interface Feedback { weight: number; side: 1 | -1; armored: boolean; kick: number; overhead: boolean }

export type Actor = PoseActor
export interface Finale extends Brush {
  skill: Motion
  frame: Frame
  point: Vector
  ground: Vector
  end: number
  age: number
}
export interface WeaponEvent extends Hit {
  weapon?: string
  actor?: PoseActor & { weapon?: string; previewClip?: { effect?: { skill?: Motion; hands?: (1 | -1)[] } } }
  impact?: Feedback
  skill?: string
  technique?: string
  perfect?: boolean
}
export type PlayImpact = (sink: CueSink, sound: Timing, event: WeaponEvent & { impact: Feedback }) => void
export interface ImpactTrack {
  score: { cues: { name: string }[] }
  play(sink: CueSink, event: WeaponEvent): void
}
export interface GunnerLoadout {
  skills: { id: string; technique?: string; perfectStart?: number }[]
  paired?: boolean
}
export interface GunTrack {
  scores: { cues: Timing[]; pitch?: number; charge?: number }[]
  update(state: {
    weapon: string
    attack?: { id: string; start: number; release?: number }
    clock: number
    events: WeaponEvent[]
  }, sink: CueSink & { charge(pitch: number | null, level: number | null): void }): void
  covers(event: WeaponEvent): boolean
}

export interface Focus {
  distance: number
  lead: number
  center: { x: number; y: number; z: number }
}
export interface ThunderStrike extends Palette {
  draw(fx: Fx): void
  landingTimes: number[]
  hits: number[]
  contacts: number[]
  offhand: number[]
  spawnTargets(track: Track, skill: Motion, extra?: {
    combo?: { seconds: number; travel?: number[][] }
  }): (preview: Preview, reduced: boolean) => void
  focus(time: number, preview: Preview): Focus
  impactPoint(track: Track, index: number): Vector
}
