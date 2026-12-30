import type { LiveUnit, PlanarPoint } from '../../types/index.ts'
export type HazardKind = 'lane' | 'wave' | 'strike' | 'vent' | 'brand' | 'counter' | 'nova'
export interface Hazard extends PlanarPoint {
  id: number
  owner: string
  key: string
  type: HazardKind
  radius: number
  power: number
  clock?: number
  impact: number
  end: number
  start: number
  spent: boolean
  fired: boolean
  parry?: number
  volcanic?: boolean
  origin?: PlanarPoint
  silent?: boolean
  baited?: boolean
  heroX?: number
  heroZ?: number
  strike?: number
  swing?: boolean
  inner?: number
  length?: number
  yaw?: number
  lock?: number
}
export interface Threat {
  ahead?: number
  name: string
  labels?: Record<string, string>
  parry?: boolean
  safeInside?: boolean
  clearance?: number
  arrival?(hazard: Hazard, target: PlanarPoint): number
}
import type { Battle, Fighter, Registry, Restraint } from './runtime.ts'
export interface Mind {
  force: number
  serial: number
  healthMarks?: readonly number[]
}
export interface Cast {
  key: string
  field?: number
}
export interface CastOptions {
  prey: LiveUnit
  chain?: number
}
export type Boss = LiveUnit & {
  boss: string
  cast: Cast | null
  wake: number
  finishedAt: number
  anchored: boolean
  shelter: boolean
}
export type Enemy = Boss & { mind: Mind }
export interface Rotation {
  phase: number
  pattern: number
}
export type BasicEnemy = Boss & {
  cast: DirectCast | FieldCast | null
  mind: Rotation & { rage: boolean; fields: number; remaining: string[]; marks: number[] }
}
export interface HammerHit {
  at: number
  power: number
  key: number
  radius: number
}
export interface HammerMove {
  id: string
  clip: string
  duration: number
  hits: HammerHit[]
  slam?: boolean
  leaps?: boolean
}
export interface DirectCast extends Cast, PlanarPoint {
  rate: number
  t: number
  next: number
  fromX: number
  fromZ: number
  toX: number
  toZ: number
}
export interface FieldCast extends Cast {
  field: number
  start: number
  impact: number
  from: PlanarPoint
  target: PlanarPoint
  chase: boolean
}
export type Field = Hazard & {
  type: Exclude<HazardKind, 'vent'>
  struck: string[]
  yaw: number
  length: number
  inner: number
}
export interface FieldMove extends Omit<HammerMove, 'duration'> {
  type: Field['type']
  recover: number
  offset?: number
  herald?: string
  shelters?: boolean
  chases?: boolean
  scorches?(mind: BasicEnemy['mind'], ranged: boolean, distance: number): boolean
  approach?(actor: BasicEnemy, cast: FieldCast, progress: number, elapsed: number): number | null
}
export interface BossMove {
  id: string
  begin(battle: Battle, actor: Boss, context: CastOptions): void
  step(battle: Battle, actor: Boss, cast: Cast, dt: number): void
}
export interface Brain {
  healthMarks?: readonly number[]
  create(battle: Battle, actor: LiveUnit): object
  cancel(battle: Battle, actor: Boss, duration: number): void
  step(battle: Battle, actor: Boss, dt: number): void
  harmed?(battle: Battle, actor: Boss): void
}
export interface BossDefinition {
  pursuit?: typeof import('./hazards.js').hammerMotion
  landing?: { gravity: number; maxSpeed: number }
  id: string
  name: string
  idle: string
  delay: number
  brains: Record<string, Brain>
  moves: BossMove[]
  hazards?: Record<string, Threat>
  stunned(actor: Boss): void
  caught(actor: Boss, pose: Restraint): void
  rest(battle: Battle, actor: Boss, elapsed: number, delta: number): void
}
export interface BossPlan extends Omit<BossDefinition, 'moves'> {
  hazards: Record<string, Threat>
  moves: Registry<string, BossMove>
}

// Warden 的每个招式在 prepare 阶段写入专属字段，后续各帧的 animate 读取同一对象。
import type { Pair, Content, Rules, Pose } from './runtime.ts'
import type { Tier } from '../../types/index.ts'
export interface WardenChoice {
  id: string
  travel?: number[]
  nightmare?: boolean
  min?: number
  max?: number
}
export interface WardenPattern extends WardenChoice {
  clip: string
  travel: number[]
  max: number
  wind?: number
  strikes: (PlanarPoint & { at: number; radius: number; power: number; pivot?: number })[]
}
export interface Travel {
  from: PlanarPoint
  yaw: number
}
export type Sample = PlanarPoint & { solid: boolean; y?: number }
export interface WardenCast extends Cast, Travel {
  start: number
  impact: number
  end: number
  follow?: number
  chain?: number
  early?: boolean
  previousEarly?: boolean
  warningAt?: number
}
export type TravelCast = WardenCast & {
  follow: number
  index: number
  last: number
  redirect?: Travel & { angle: number; time: number }
}
export type Spin = WardenCast & {
  to: PlanarPoint
  follow: number
  index: number
  sweeps: number
  landed?: number
  stride: number
  entryScale: number
  turn: number
  path: Travel
}
export type Leap = WardenCast & { to: PlanarPoint; centered?: boolean; landed?: boolean }
export type Eruption = WardenCast & { mark: number; lock: number; reach?: number; long?: boolean; landed?: boolean }
export type Crossing = WardenCast & { pivot: PlanarPoint }
export type Sweep = WardenCast & { scale: number }
export type Wave = WardenCast & { second: boolean }
export interface WardenAttack<C extends WardenCast = WardenCast> {
  id: string
  clip: string
  wind: number
  recovery: number
  sound?: string
  contact?: number
  prepare(battle: RingBattle, enemy: Warden, cast: C, target: Fighter): void
  animate?(battle: RingBattle, enemy: Warden, cast: C, progress: number, elapsed: number): void
}
export interface Pending {
  chain: number
  key: string
  early: boolean
  ready: number
}
export interface WardenMind extends Mind, Rotation {
  healthMarks: readonly number[]
  orbit?: PlanarPoint & { id: string; speed: number; duration: number }
  hard: boolean
  nightmare: boolean
  wind: number
  rest: number
  rage: boolean
  recent: string[]
  refugeResolved?: boolean
  pending?: Pending | null
  draws: number
  untilSpin?: number
  single?: boolean
}
export type Warden = Boss & { cast: WardenCast | null; floor?: number; mind: WardenMind }
export type RingBattle = Battle & { rules: { ring: number } }
export type WardenActor = Pose & {
  chest?: import('../../types/index.ts').Position
  hp?: number
  flash?: number
  phase?: number
  recoil?: LiveUnit['recoil']
}
export type WardenOptions = { tier?: Tier; loadout?: Pair; seed?: number }
export type WardenSetup = { rules: Partial<Rules>; health: number; poise: number; engaged: boolean }
export type InitWarden = {
  setup?: WardenSetup
  library?: Partial<Content> | typeof import('../animation/locomotion.js').d
  seed: number
  loadout: Pair
}
export type WardenBrain = {
  create(battle: RingBattle, unit: Warden): WardenMind
  healthMarks: readonly number[]
  cancel(battle: RingBattle, enemy: Warden): void
  step(battle: RingBattle, unit: Warden, dt: number): void
}
export type WardenFactory = (options?: WardenOptions) => Battle
export type WardenContext = { mind: WardenMind; orbit: boolean }
export interface MotionPath {
  path: number[][]
  takeoff?: number
  landing?: number
  contact: number
}
