// 场地局部坐标。位移预测只复制平面状态，攻击专属字段由起手阶段写入。
import type { Area, PlanarPoint, Position, PoseActor } from '../../types/index.ts'
import type { Heading, HeroPose } from './runtime.ts'
export type Point = PlanarPoint
export type LionPlayer = HeroPose & { displayYaw?: number; movementRadius: number }
export type LionBoss = PoseActor & {
  motion: string
  landed?: boolean
  motionTime: number
  speed: number
  gait: import('../animation/lion-motion.ts').Gait
  reaction: Reaction | null
  pendingBrace: Brace | null
  recovery: Recovery | null
  impact?: Impact
  strain?: number
}
export type ShadeSpec = { width: number; flare: number }
export type Shade = Heading & ShadeSpec
export interface LionArena {
  compassSpokes: number
  radius: number
  gates: Heading[]
  innerRing: number
  outerRing: number
  gateHeight: number
  shelter: ShadeSpec
  plateShade: ShadeSpec
}
export interface PlayerRead {
  retreat: number
  orbit: number
  plant: number
  volley: number
  air: number
  evade: number
  last: { id: string } | null
}
export interface Intercept {
  gap: number
  line: number
  radial: number
  crossing: number
  intercept: number
  angle: number
  error: number
}
export interface Forecast {
  boss: Point
  player: Point
  velocity?: Point
  hard: boolean
  arena: LionArena
}
export interface Weighing {
  gap: number
  rear: boolean
  player: LionPlayer
  boss: LionBoss
  arena: LionArena
  fleeing?: boolean
  radial?: number
}
export type Weight = (context: Weighing, move: LionMove) => number
interface MoveProperties {
  id: number
  name: string
  key?: string
  motion: string
  family: string
  shape: string
  response: string
  reach: number
  wind: number
  hit: number
  recovery: number
  forecast?: number
  roles?: string[]
  needs?: ('rings' | 'gates')[]
  hard?: boolean
  faceAfter?: number
  facingOffset?: number
  follows?: string
  landing?: string
  seizes?: string
  roll?: string
  rollLead?: number
  rollToward?: string
  waves?: number
  interval?: number
  guardWithin?: number
  launches?: boolean
  pursuitDelay?: number
  afoot?: boolean
  countered?: boolean
  detached?: boolean
  alwaysPerfect?: boolean
  channel?: boolean
  punishesRear?: boolean
  flood?: boolean
  floodsArena?: boolean
  soars?: boolean
  arc?: number
  guardable?: boolean
  lateEscape?: boolean
  extra?: boolean
}
export interface LionMove extends MoveProperties {
  weight: Weight
  roles: string[]
  key: string
  active: number
}
export interface LionZone {
  area: Area
  kind: string
  active: boolean
  rise?: number
}
export type Contact = { kind: string; active?: boolean }
export interface ExtraMove extends MoveProperties {
  frame: number
  endFrame?: number
  weight?: Weight
  active: number
  setup?(context: LionContext, attack: LionAttack): void
  step(context: LionPreview, attack: LionAttack, delta: number): void
  covers?(attack: LionAttack, target: Position): boolean
  early?(attack: LionAttack, target: Position): Contact | null | undefined
  shielded?(context: LionContext, attack: LionAttack): boolean
}
export interface CoreMove extends MoveProperties {
  weight: Weight
  roles: string[]
  active?: number
  setup?(context: LionContext, attack: LionAttack): void
  step?(context: LionPreview, attack: LionAttack, elapsed: number, dt: number, yaw: number): void
  sweep?(attack: LionAttack, target: Position): string | undefined
  contains(attack: LionAttack, target: Position, margin: number): boolean
  touch(attack: LionAttack, target: Position): string | undefined
}
export interface LionAttack extends Omit<LionMove, 'weight'> {
  origin: Point
  target: Point
  elapsed: number
  direction: number
  resolved: boolean
  initial: number
  facing: number
  side: number
  zones: LionZone[]
  objects: (Position & { yaw: number; size: number; type: string })[]
  live: boolean
  winding: number
  progress: number
  lockAt: number
  mark: Point
  hardLead: boolean
  end: Point
  hook: Point
  angle: number
  runup: Point
  brake: number
  flight: boolean | number
  mouth: number
  rise: number
  length: number
  count: number
  axis: number
  offset: number
  growth: number
  detachedOrb: boolean
  pass: number
  rain: Point[]
  gate: Heading
  spots: Point[]
  cover: Shade | null
  shade: Shade
  other: Heading
  walls: { gate: Heading; yaw: number; length: number; offset: number }[]
  gap: Point
  line: number
  ascent: { start: number; takeoff: number; climb: number; peak: number; gate: Point; launch: Point; sprint: number }
  down: number
  running: boolean
  crack: number
  cageRadius: number
  focus: Point
  trench: Point
  bank: LionZone
  approach: number
  ceiling: number
  disarmed?: boolean
  power: number
  ends: Point[]
  step: Point
  launch: Point
  runTime: number
  airTime: number
  inward: number
  wave: number
  track: Heading & { length: number }
  stagger?: number
  sunMarks: SunMark[]
  arc: number
  interval: number
  waves: number
  guardWithin: number
  damaged?: boolean
  evaded?: boolean
  caught?: boolean
  frame: number
  moving?: boolean
  retaliation?: boolean
  escape?: EscapeRoute
  hunting?: false
  kind?: string
  braceSpeed?: number
  approaching?: boolean
  coursing?: boolean
}
export interface SunMark extends Point {
  area: Area
  outer: number
  impact: number
  end: number
  kind: string
}
export type HuntKind = 'bite' | 'swipe' | 'rush' | 'pounce'
export interface HuntDefinition {
  id: number
  key: string
  name: string
  motion: string
  frame: number
  hit: number
  active: number
  landing?: string
  countered?: boolean
  alwaysPerfect?: boolean
  roll?: string
  afoot?: boolean
  seizes?: 'any'
}
export type Interruptible = Partial<Pick<LionAttack, 'gate' | 'focus' | 'flood' | 'shade' | 'flight' | 'coursing'>> & {
  hunting?: boolean
  resolved: boolean
  wind: number
  elapsed: number
}
export interface HuntPlan {
  kind: HuntKind
  predicted: Point
  speed?: number
  wind: number
  airTime: number
  side?: number
  retaliation?: boolean
}
export interface HuntAttack extends HuntDefinition {
  caught?: boolean
  extra?: false
  floodsArena?: false
  focus?: undefined
  soars?: false
  launches?: false
  roles?: string[]
  family?: string
  flood?: false
  gate?: undefined
  stagger?: number
  disarmed?: boolean
  kind: HuntKind
  side: number
  origin: Point
  target: Point
  wind: number
  airTime: number
  lockAt: number
  hunting: true
  retaliation: boolean
  facing: number
  elapsed: number
  live: boolean
  running: boolean
  flight: boolean
  resolved: boolean
  moving: boolean
  startSpeed: number
  speed?: number
  progress?: number
  winding?: number
  damaged?: boolean
  evaded?: boolean
}
export interface Decision {
  motion?: string
  kind?: HuntKind
  result?: string
  id: number
  time: number
  origin: Point
  side?: number
  target: Point
  wind?: number
  retaliation?: HuntKind
  moving?: boolean
  shape?: string
  response?: string
  gate?: number
  remaining?: number
}
export interface HuntState {
  side: number
  accel: number
  brakeEarly: boolean
  effort: number
  exit: Point | null
  mode: string
  age: number
  brakeTime: number
  closeStreak: number
  pursuitStreak: number
  opening: number
  rest: number
  until: number
  linked: boolean
  retaliateAt: number
  provoked: { reaction: Reaction; heavy: boolean; pursuit: number } | null
  deadline: number
  ambush: boolean
  range: number
  last: Attack | null
  available: Set<string>
  outflanked: number
  sinceStrike: number
  spring: boolean
}
export interface LionContext extends Forecast {
  boss: LionBoss
  player: LionPlayer
  battle: InstanceType<typeof import('../bosses/lion/driver.js').LionPresentation>
  read: PlayerRead
  integrated: boolean
  nightmare: boolean
  velocity: Point
  history: LionMove[]
  random(): number
  arena: LionArena
  previousOpener?: number
  remaining: LionMove[]
  spent: number[]
  mind: { draws: number; rolls: number }
  plate?: Point | null
  decisions: Decision[]
  hunt: HuntState
  predator: HuntState
  phase: string
  endAge: number
  path: number
  timeScale?: number
  showcase: boolean
  touch: boolean
  practice?: number
  cool: number
  thinkAt: number
  reposition: number
  exposedAt: number
  collapseAt: number
  maxHealth: number
  nearest: number
  seed: number
  grab: Grab | null
  grabs: number
  lastGrab: number
  sun: Point | null
  shade: (Point & { radius: number; strength: number }) | null
  film?: boolean
  overview?: number
  intro?: number
  profile: LionProfile | null
  time: number
  attack: HuntAttack | LionAttack | null
  emit(kind: string, position: Point, id?: number): void
}
export type Hunting = LionContext & { attack: HuntAttack }

import type { EscapeRoute, Ragdoll, FallState } from '../bosses/lion/contracts.ts'
import type { Battle, Rules } from './runtime.ts'
export interface LionPreview {
  boss: LionBoss
  player: Position & { yaw: number; dashing?: boolean }
  velocity?: Point
  arena: LionArena
}
export type Attack = LionAttack | HuntAttack
export interface Impact {
  side: number
  front: number
  age: number
  strength: number
  damage: number
  serial: number
  overhead: boolean
}
export type Brace = Impact & { power: number }
export interface Reaction {
  power: number
  age: number
  support: number
  duration: number
  broken: boolean
  serial: number
  targetPower?: number
  barrage?: boolean
  front: number
  side: number
}
export interface Recovery {
  duration: number
  time: number
  clipTime: number
  move?: string
  interrupted: boolean
  drop?: number
}
export interface Grab extends FallState {
  grip: number
  phase: string
  variant: number
  beats: number[][]
  first: number
  land: number
  duration: number
  riseAt: number
  getUp: number
  lastImpact: number
  landing: Point
  start: Point
  initial: Position
  local: Position
  strength: number
  fatal: boolean
  ragdoll: Ragdoll
}
export interface LionProfile {
  health: number
  force: number
  cap: number
  lead: number
  recovery: number
  answer: number
  respite: number
  rules: Partial<Rules> & { tier: import('../../types/index.ts').Tier }
  cadence?: { link: number; reset: number; miss: number; rise: number; bite: number; commit: number }
}
export interface LionEncounter {
  state: LionContext
  escape(context: LionContext, attack: LionAttack): EscapeRoute | null | undefined
  entrance(context: LionContext, delta: number): void
}
export type LionBattle = {
  unit(id: 'lion'): LionUnit
  unit(id: 'p1'): Fighter
  unit(id: 'lion-weak-point'): LiveUnit
  encounter: LionEncounter
} & Battle
export type ContinueBattle = (context: LionContext) => boolean

import type { LiveUnit, Weapon } from '../../types/index.ts'
import type { Boss, BossDefinition } from './warden.ts'
import type { Fighter } from './runtime.ts'
export type LionUnit = Boss & {
  mind: LionContext['mind']
  flank?: { start: number; multiplier: number } | null
}
export interface LionSetup {
  attack: LionAttack
  escape: EscapeRoute
}
export interface HuntSetup {
  plan: HuntPlan
  view: Intercept
}
export interface DriverMove {
  id: string
  name: string
  begin(battle: LionBattle, actor: LionUnit, context: LionSetup | HuntSetup): void
  step(battle: LionBattle, actor: LionUnit, attack: Attack, dt: number): void
}
export interface LionDefinition extends Omit<BossDefinition, 'hazards' | 'moves' | 'brains'> {
  moves: DriverMove[]
  brains: {
    default: {
      create(battle: LionBattle, actor: LionUnit): LionContext['mind']
      step(battle: LionBattle, actor: LionUnit, dt: number): void
      cancel(battle: LionBattle, actor: LionUnit, duration: number): void
    }
  }
  disarm(state: LionContext, range: number): void | boolean
  ended(state: LionContext, won: boolean): void
}
export type LionPlan = Omit<LionDefinition, 'moves'> & { moves: Map<string, DriverMove> }
export type LionContent = typeof import('../animation/locomotion.js').d
export type LionPresentation = InstanceType<typeof import('../bosses/lion/driver.js').LionPresentation>
export type Route = Partial<EscapeRoute> & Pick<EscapeRoute, 'reaction' | 'yaw' | 'stop'>
export type LionStart = Partial<Omit<LionContext, 'read' | 'hunt' | 'predator' | 'random'>> & {
  read: PlayerRead | null
  hunt: HuntState | null
  predator: HuntState | null
  random: (() => number) | null
}
export interface FightOptions {
  hard?: boolean
  nightmare?: boolean
  solo?: boolean
  bridge?: boolean
  primary?: Weapon
  secondary?: Weapon | null
  seed?: number
  random?: (() => number) | null
  emit?: LionContext['emit']
  practice?: number
  hunt?: boolean
  showcase?: boolean
  direct?: boolean
  touch?: boolean
  arena?: LionArena
}

import type { Vector3 } from 'three'
import type { BattleCamera, CameraFrame, CameraEvent, DamageEvent } from '../../types/platform.ts'
import type { CombatEvent, Ultimate } from './runtime.ts'
export interface CaptureRoute {
  angle: number
  yaw: number
  cost: number
  entry: number
}
export interface Capture extends CaptureRoute {
  arc?: number
  rise?: number
  grab: Grab
  focus: Vector3
}
export interface Lens extends Omit<BattleCamera, 'update'> {
  yaw: number
  side: boolean
  shot: string | null
  blend: number
  flare: number
  from: Vector3
  chase: Vector3
  playbackRate: number
  lift: number
  pan: number
  shoulder: number
  elevation: number
  lens: number
  ramp: number
  cross: number
  sweep?: { yaw: number; side: number } | null
  finale?: number | null
  wraith?: { shot: Ultimate; pan: number } | null
  capture: Capture | null
}
export type CameraBase = Omit<BattleCamera, 'update' | 'reset' | 'impact'> & {
  reset(): void
  impact(events: readonly CameraEvent[], dt: number): number
  flare: number
  fromSky: number
  side: boolean
  capture: Capture | null
  pan: number
  shoulder: number
  elevation: number
  lens: number
  ramp: number
  cross: number
  update(frame: CameraFrame | LionContext, dt: number, keepOrbit?: number | boolean): void
}
export type Team = (PoseActor & { weapon: Weapon })[]
export type CameraBattle = CameraFrame & LionPresentation & { events: (CombatEvent & CameraEvent)[] }
export type RecoilEvent = DamageEvent & {
  joint?: string
  actor?: { displayYaw?: number; yaw: number }
  impact?: {
    kick: number
    side?: number
    overhead?: boolean
    travel?: Position
  }
}
export interface Voice {
  priority: number
  hold: number
  takes?: number
  bank: string
  gain?: number
  gap?: number
  duck: number
}
export interface PlayingVoice {
  priority: number
  source: AudioBufferSourceNode
  gain: GainNode
  panner?: StereoPannerNode | null
  level: number
  hold: number
}
export interface LionMixer {
  speech: boolean
  ctx: AudioContext
  levels: Record<string, number>
  ducking?: string | null
  setGain(node: GainNode, volume: number, immediate: boolean): void
  duck(effect: { hold: number; duck: number; bank?: string } | null): void
}
export type CuePlayer = (name: string, pan?: number, gain?: number, speed?: number) => void
export type CueAt = (name: string, position: Point, context: LionContext, gain?: number, speed?: number) => void

import type { LionGpuView, LionRenderOptions, MixerConfig } from '../../types/platform.ts'
export interface Duck {
  duck: number
  hold: number
  bank?: string
}
export type Layer = [string, number, number?, number?, number?]
export interface SoundCue {
  gap: number
  layers: Layer[]
  call?: Voice
  yields?: Voice
  duck?: Duck
  priority?: boolean
  resonant?: boolean
}
export interface PendingCue {
  pan: number
  until: number
  volume: number
  pitch: number
}
export interface SampleSet {
  next?: undefined
  count: number
  previous: number
  take(index: number): AudioBuffer
}
export type Samples = SampleSet | ReturnType<typeof import('../bosses/lion/camera.js').Qo>
type Mixer = InstanceType<typeof import('../audio/mixer.js').AudioMixer>
export type SoundBus = ReturnType<typeof import('../bosses/lion/audio.js').Rl>
export type MixerConstructor = new (options?: MixerConfig) => Omit<
  Mixer,
  'load' | 'connectOutput' | 'applyLevels' | 'applyVolume'
> & {
  arena?: SoundBus
  load(name: string): Promise<void> | undefined
  connectOutput(target: AudioNode): void
  applyLevels(immediate?: boolean): void
  applyVolume(immediate?: boolean): void
}
export type LionReadout = ReturnType<typeof import('../bosses/lion/patterns.js').readLionStatus> & {
  tag?: string
  prompt?: { label: string; binding: string; position: import('three').Vector4 }
  progress?: number
}
export type LionFactory = (
  canvas: HTMLCanvasElement,
  options: Omit<LionRenderOptions, 'body' | 'graphics'> & {
    graphics: import('../../types/index.ts').ResolutionController
    body: ReturnType<typeof import('../characters/wardrobe.js').e>
  },
) => Promise<LionGpuView>
export type BrowserLionView = Omit<LionGpuView, 'renderer' | 'backend' | 'readTargets' | 'applyTier'> & {
  renderer: import('three').WebGLRenderer
  backend?: undefined
  readTargets(): object
  applyTier(tier: import('../../types/index.ts').ResolutionController['tier']): boolean
}
