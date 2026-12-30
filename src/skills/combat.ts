/** 仅描述技能编排与战斗模拟交接处的状态，不生成运行时代码。 */
import type { Action as RuntimeAction, Fighter as Combatant, Battle } from '../combat/runtime.ts'
import type { LiveUnit, PlanarPoint, Position, Weapon } from '../../types/index.ts'
export type { Battle, LiveUnit, PlanarPoint, Position, Weapon }

export interface Window {
  id: string
  opens: number
  closes: number
}
export interface Charge {
  id?: string
  limit: number
  perfectStart: number
  perfectEnd: number
  weapon?: Weapon
}
export interface Hit {
  at: number
  key?: number
  power: number
  range?: number
  kind?: string
  height?: number
}
export type Echo = Position & {
  yaw: number
  weapon: Weapon
  secondary: Weapon | null
  clip: string | null
  loop: boolean
  time: number
  pitch: number
  shown: Weapon | null
  trail: number
  dashing: boolean
  opacity: number
}
export type AnimatedEcho = Omit<Echo, 'weapon' | 'secondary' | 'shown' | 'pitch'>
export type Fighter = Omit<Combatant, 'action' | 'stride'> & {
  stride: { clip: string; time: number } | null
  action: (Partial<Attack> & Pick<Attack, 'id' | 'start' | 'next'>) | null
}
export interface Attack extends Omit<RuntimeAction, 'decoy' | 'hits' | 'landed'> {
  count: number
  dir: number
  landed?: boolean
  landAt?: number
  shotStart?: number
  y: number
  last: number
  reach: number
  clip: string
  hits: Hit[]
  follow?: boolean
  connected?: boolean
  pulse?: number
  dive?: number
  spin?: number
  lift?: number
  facing?: number
  echo: number
  travel: number
  decoy?: Echo
  settled?: boolean
  perfect?: boolean
  retreat?: boolean
  knockback: number
  rate: number
  offset: number
  impact: number
  second?: number
  grade?: string
  beat: number
  power: number
}
export type Charging = Attack & { hold: NonNullable<Attack['hold']> }
export type Slash = Position & {
  start: number
  tilt: number
  dx: number
  dz: number
  travel: number
  hit?: number | null
}
export type Branch = { clip: string; hit: number; rate: number; travel: number; end: number } & (
  | { open: number; close: number; link: number }
  | { open?: never; close?: never; link?: never }
)
export interface Spinning extends Charging {
  phase?: number | string
  planted?: boolean
  moveTime?: number
  finished?: boolean
  slash?: Slash | null
}
export interface Cut extends Attack {
  phase: 'cut' | 'shot' | 'slide' | 'retreat'
  phaseStart: number
  pending?: Cut['phase'] | null
  fired?: boolean
}
export type Step<T = Attack> = (battle: Battle, fighter: Fighter, attack: T, time: number) => void
export interface Movement {
  length: number
  clip?: string
  travel?: number
  hits?: Hit[]
  rate?: number
  offset?: number
  dashing?: boolean
}
export interface Engage {
  combat: Battle
  fighter: Fighter
  t: number
  cross: boolean
  air: boolean
  airborne: boolean
}
export interface FirePlan {
  id: string
  dashing?: boolean
  data: Movement
  linked?: Movement
  links?:
    | {
        into: readonly string[]
        at: number
        until?: number
        volley?: boolean
      }
    | Partial<Record<Weapon, { id: string; text: string }>>
  hitstop?: number
  switchAt?: number
  strafe?: number
  crossDescent?: number
  echoes?: number
  snap?: boolean
  hop?: number
  leap?: { rise: number; land: number; peak: number; snap?: boolean }
  quiet?: boolean
  reaction?: boolean
  setup?(
    action: Partial<Attack> & Pick<Attack, 'hits' | 'id' | 'count' | 'start' | 'last' | 'dir' | 'reach' | 'next'>,
    context: {
      fighter: Fighter
      previous: Fighter['action']
      target: PlanarPoint & { shelter?: object | null }
      count: number
      cross: boolean
      steering: boolean
      toward: number
      direction: number
      gap: number
    },
  ): void
}
export interface SwordPlan {
  id: string
  data?: Partial<Movement>
  quiet?: boolean
  reaction?: boolean
  switchAt?: number
  faceAfter?: number | null
  carry?: number
  closes?: number
  landsOn?: number
  steered?: boolean
  backstep?: boolean
  dashing?: boolean
  eased?: boolean
  aloft?: boolean
  reach?: number | ((state: { yaw: number; facing: number; gap: number }) => number)
  opens?: number | ((action: Attack) => boolean)
  shape?(context: Engage): Partial<Movement> | void
  entered?(action: Attack, context: Pick<Engage, 'cross' | 'airborne'> & { previous: Fighter['action'] }): void
  show?(battle: Battle, fighter: Fighter, action: Attack, time: number, target: Position & { ground: number }): void
  plunge?: {
    lands: number
    pose(actor: Fighter, action: Attack, time: number, duration: number, target: Position & { ground: number }): void
  }
}
export type Land = (battle: Battle, fighter: Fighter, action: Attack, hit: Hit, index: number) => void
export type Fire = FirePlan & { land: Land }
export type Sword = SwordPlan & { land: Land; show: NonNullable<SwordPlan['show']>; carry: number }

export type Cycle = readonly [string, number, number, number]
export type Cycles = Record<string, Cycle>
export interface GaitSetup {
  idle: string
  upper?: string[]
  walk: Cycles
  jog: Cycles
  lateral?: Cycle[]
  retreat?: Cycle[]
  sprint: Cycle
  freeSprint?: boolean
  shift: {
    jog: readonly number[]
    sprint: readonly number[]
    strafe: readonly number[]
    lateral?: readonly number[]
    retreat?: readonly number[]
    lateralYaw?: readonly number[] | null
  }
}
export interface Track {
  clip: string
  seconds: number
  span: number
  plant: number
}
export interface Gait {
  idle: string
  upper: Set<string>
  walk: number[]
  jog: number[]
  lateral: number[]
  retreat: number[]
  sprint: number
  shift: GaitSetup['shift']
  freeSprint: boolean
  tracks: Track[]
  clips: string[]
  ground: Set<string>
}
export interface Motion {
  gait: Gait
  fall: { clip: string; hold?: number }
  air: Set<string>
}
export interface Footwork {
  full: boolean
  weight: number
  tracks: { clip: string | null; weight: number; time: number }[]
}
export interface FootState {
  stepped: boolean
  footwork?: Footwork & {
    gait: Gait
    phase: number
    yaw: number
    targets: Float32Array
    tracks: (Track & { weight: number; time: number })[]
  }
  legs?: Footwork
}
export type Pivot = PlanarPoint & {
  entry: boolean
  recovery: boolean
  time: number
  reach: number
  endX: number
  endZ: number
  yaw: number
  plant: number
  orbit: number
  load: number
  tuck: number
}
export type Walking = Position & {
  clip: string
  time: number
  yaw: number
  displayYaw?: number
  strideOrigin?: PlanarPoint & { planted?: boolean }
  dashing?: boolean
  stride?: object | null
  footwork?: Footwork | null
  pivotStep?: Partial<Pivot> | null
}
export type PivotPlan = {
  move: string
  clip: string
  seconds: number
  maxStride: number
  support: number
  compression: number
  height: number
  tuck: number
}
export type WalkPlan = {
  clip: string
  idle: string
  left: string
  right: string
  distanceMm: number[]
  start: number
  pivot?: PivotPlan
  turnSeconds: number
  seconds: number
}
export type PivotCast = {
  key: string
  index: number
  sweeps: number
  follow: number
  to: PlanarPoint
  from: PlanarPoint
  yaw: number
  turn: number
  stride: number
}
export type WalkClock = { clock: number; cast?: { key: string } | null }
export type Plants = { seconds: number; plants: number[]; names?: Record<string, string> }
export type WalkOptions = {
  clip(name: string): string
  idle: string
  walk: Plants
  run: Plants
  sprint: { seconds: number; plant: number }
}

/** 录制锤击动作时使用帧号。拼接完成后秒数只出现在 HammerTimeline 中。 */
export interface CutFrames {
  source: string
  from: number
  to: number
  blend: number
  start?: number
  contact?: number
  trim?: number
  stride?: number
}
export type HeightCurve = readonly (readonly [frame: number, height: number])[]
export interface HammerCues {
  taps?: number[]
  contacts?: number[]
  pauses?: number[]
  strikes?: number[]
  hold?: number
  blocks?: number[]
  flight?: HeightCurve
  victim?: string
  floorHit?: number
}
export interface HammerTimeline {
  key: string
  cuts: CutFrames[]
  victim?: string
  seconds: number
  hits: number[]
  flight?: HeightCurve
  floorHit?: number
  charge?: number
  contacts?: number[]
  pauses?: number[]
  impactTimes?: number[]
  blockTimes?: number[]
}
export interface HammerView extends HammerTimeline {
  score(skill: HammerTimeline): import('./weapon-motions/contracts.ts').Score
  lens?(time: number): { turn: number; pitch: number; zoom: number }
  clip: string
  details: import('./weapon-motions/contracts.ts').Description
  label: string
  icon: string
  hitStops: number[]
  lift: number
  push: number
  beats: number[]
  markers: number[]
  stylized?: boolean
  view: import('./weapon-motions/contracts.ts').Camera
}
export type HammerAction = Omit<Charging, 'release'> & {
  taps: number
  release?: number | null
  damageScale?: number
}
export interface HammerControls {
  controls: {
    taps?: number
    limit?: number
    perfectStart?: number
    perfectEnd?: number
    timing?(action: HammerAction, clock: number): { progress: number; stage?: string } | null
    again?(battle: Battle, fighter: Fighter & { action: HammerAction }): boolean
  }
  setup(fighter: Fighter, action: HammerAction): void
  sourceTime?(action: HammerAction, clock: number): number
}
export interface HammerAttack {
  skill: HammerView & { aimAtTarget: boolean; skipReturn: boolean }
  steps?: readonly number[]
  air?: HammerAttack
  clip: string
  hits: (Hit & { hitStop: number })[]
  audio: { score: import('./weapon-motions/contracts.ts').Score; clip: string }
  controls: HammerControls['controls'] & { iconUrl: string; airSkill?: { iconUrl: string } }
  flight?: (time: number, action: Attack & { section: number }, fighter: Fighter) => number
  impactAudio<T>(voice: T): T
  id: string
  name: string
  role: string
  description: string
  cooldown: number
  duration?: number
}
export type HammerOptions = Omit<import('./weapon-motions/contracts.ts').Tuning, 'air'> & {
  basic?: boolean
  controls?(skill: HammerView): HammerControls
  air?: HammerAttack
}

export interface LoadoutMove {
  id: string
  reaction?: boolean
  begin?(battle: Battle, actor: Fighter, state: import('../combat/runtime.ts').Trigger & { perfect: boolean }): void
  step?(battle: Battle, actor: Fighter, action: Charging, dt: number, input: PlanarPoint, air: number): void
}
export interface WeaponDefinition {
  id: Weapon
  name: string
  moves: Pick<import('../combat/actions.ts').Move, 'id' | 'reaction' | 'step' | 'begin'>[]
  stock: Record<string, string>
  idle: string
  hit: string
  death: string
  flight: object
  ultimate: object
  demo: {
    gap: number
    combo: { gap: number; cues: readonly (readonly (string | number | { hold?: number; retreat?: boolean })[])[] }
    previews: Record<string, object>
  }
  motion: {
    gait?: Gait | null
    squaresUp?: boolean
    fall: Motion['fall']
    air: string[]
  }
  tactics?: { punish?: string; opens?: boolean; holds?: number }
  victory: (actor: Fighter, time: number) => void
  airPose(actor: Fighter, state: import('../combat/runtime.ts').AirJump, time: number): void
  roam(battle: Battle, actor: Fighter, dt: number, input: PlanarPoint, air: number): void
}
export type CompiledWeapon = {
  id: Weapon
  motion: import('../../types/boundaries.ts').MovementSet
}
