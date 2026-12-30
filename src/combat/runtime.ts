// 模拟层的静态类型。CombatSimulation.add 先同步装配控制器状态，再连接表现层。
import type {
  Weapon,
  Tier,
  FrameInput,
  PoseActor,
  PlanarPoint,
  InputKey,
  ArmedUnit,
  LiveUnit,
  StrikeSource,
  UnitOptions,
  ContactScene,
  StrikeScene,
  BookSkill,
  WeaponPlan,
  WeaponFeedback,
  Position,
} from '../../types/index.ts'
import type { Enemy, Hazard, BossPlan } from './warden.ts'
export type Battle = InstanceType<typeof import('./damage.js').CombatSimulation>
export type Pair = readonly [Weapon, (Weapon | null)?]
export type Key = InputKey | null
export type Controls = 'jump' | 'guard' | 'dodge'
export interface Heading extends PlanarPoint {
  yaw: number
}
export interface AirJump {
  style: string
  paired: boolean
  yaw: number
  duration: number
  burst: number
  reach: number
  peak: number
  start: number
  rise: number
  fall: number
  bend: number
  left: boolean
  facing: number
  last: number
  echo: number
  interrupted: boolean
}
interface Hold {
  key: Key
  releasedAt: number | null
}
export interface Queue {
  id: string
  weapon: Weapon
  until: number
  hold: Hold | null
}
export interface Action {
  id: string
  start: number
  length: number
  next: number
  cross?: boolean
  aerial?: boolean
  airborne?: boolean
  hold?: Hold | null
  release?: number
  offset?: number
  section?: number
  power?: number
  strideOrigin?: PlanarPoint
  count?: number
  last?: number
  dir?: number
  reach?: number
  y?: number
  landed?: number | boolean
  steered?: number
  aimAtTarget?: boolean
  decoy?: Fighter
  hits?: { at: number }[]
}
export interface Ultimate {
  overhead?: boolean
  finishing?: boolean
  fusion?: boolean
  staging?: { echoSweep: number; bladeWindup: number }
  target: string
  paired: boolean
  hybrid?: boolean
  technique?: string
  aimAtTarget?: boolean
  echoes?: Fighter[]
  t: number
  center: PlanarPoint
  angle: number
  aerial?: boolean
}
export type Projectile = Pick<LiveUnit, 'x' | 'y' | 'z' | 'ground' | 'yaw' | 'team' | 'zone' | 'target'> & {
  weapon: Weapon
  impact?: Position | true
  time?: number
  nextShot?: Projectile
  id: string
  start: number
  index: number
  clip: string
  airJump: boolean
  ranged: boolean
}
export type Fighter = ArmedUnit & {
  empower?: number
  primary: Weapon
  alternate: Weapon | null
  action: Action | null
  airJump: AirJump | null
  airSpent: boolean
  stride: object | null
  comboEnds: number
  comboAir: boolean
  queue: Queue | null
  nextSwap: number
  held: boolean
  pressed: Record<Controls, boolean>
  ultimate: Ultimate | null
  finishHeight: number
  finishedAt: number
  projectile: Projectile | null
}
export type Pose = PoseActor & {
  weapon?: Weapon
  secondary?: Weapon | null
  born?: number
  stride?: object | null
  strideOrigin?: PlanarPoint
  projectile?: Projectile | null
  projectileTarget?: Position | null
  aimPoint?: Position | null
  motionState?: Partial<Action> & {
    parryWindow: number
    action?: string
    elapsed?: number
    firstHit?: number
    frozen?: boolean
    locked?: boolean
  }
}
export type Trigger = { input: PlanarPoint; count: number; cross: boolean; air: boolean }
export interface Move {
  id: string
  reaction?: boolean
  perfect?: number
  reserve?: boolean
  cooldown: number
  shared?: boolean
  protection?: Record<Tier, number>
  technique?: string
  limit?: number
  unbuffered?: boolean
  link?(battle: Battle, fighter: Fighter, action: Action, skill: string, weapon: Weapon, time: number): number
  again?(battle: Battle, fighter: Fighter, input: PlanarPoint): boolean
  begin(battle: StrikeScene, fighter: ArmedUnit, start: Trigger | { perfect: boolean } | { power: number }): void
  step(battle: Battle, fighter: Fighter, action: Action, dt: number, input: PlanarPoint, air: number): void
  projectile(battle: Battle, fighter: Fighter, projectile: Projectile): void
}
export interface Finisher {
  begin(battle: Battle, actor: Fighter, target: LiveUnit, count: number, marks: number): Ultimate
  advance(battle: Battle, actor: Fighter, action: Ultimate, dt: number, victim: LiveUnit | null): boolean
}
type Flight = WeaponPlan['flight'] & { lateral?: boolean; bend?: number }
// At dispatch, ids have been validated against the equipped weapon's registry.
export interface Registry<K, V> extends ReadonlyMap<K, V> {
  get(key: K): V
}
export type EquippedWeapon = Omit<WeaponPlan, 'moves' | 'ultimate' | 'flight' | 'skills'> & {
  skills: readonly (BookSkill & { slot?: string })[]
  moves: Registry<string, Move>
  ultimate: Finisher
  flight: Flight
  buffered?: boolean
  roam(battle: Battle, fighter: Fighter, dt: number, input: PlanarPoint, air: number): void
  victory(fighter: Fighter, elapsed: number): void
  airPose(fighter: Fighter, jump: AirJump, elapsed: number): void
}
interface WeaponRegistry extends Registry<Weapon, EquippedWeapon> {
  get(key: Weapon): EquippedWeapon
  get(key: Weapon | null): EquippedWeapon | undefined
}
export interface Content {
  weapons: WeaponRegistry
  bosses: Registry<string, BossPlan>
  pairing: { flight: Flight; marks: { max: number; duration: number }; ultimate: Finisher }
}
export type Rules = StrikeScene['rules'] & {
  tier: Tier
  startEnergy: number
  breakStun: number
  ultimateStun: number
  jumpCancel: boolean
  solo: null | { recharge: number; rangedBasicEnergy: number; rangedBasicPoise: number }
  ring: number | null
  cooldowns: Readonly<Record<string, number>>
}
export type Admission = UnitOptions & { loadout?: Pair; boss?: string; setup?: object }
export interface Driver {
  enter?(battle: Battle, unit: LiveUnit, options: Admission): void
  step(battle: Battle, unit: LiveUnit, input: FrameInput | null): void
  fall?(battle: Battle, unit: LiveUnit): void
  finish?(battle: Battle, unit: LiveUnit): void
  command?(battle: Battle, unit: LiveUnit, input: FrameInput | null): void
  skill?(battle: Battle, unit: LiveUnit, skill: string): { id: string; weapon: Weapon } | null
  impact?(battle: Battle, unit: LiveUnit, value: number): void
  harmed?(battle: Battle, unit: LiveUnit, value: number): void
  absorb?(battle: Battle, unit: LiveUnit, source: StrikeSource, value: number): number | null | symbol
  reach?(battle: Battle, unit: LiveUnit, source: StrikeSource, value: number): number
  permits?(battle: Battle, unit: LiveUnit, id: string): boolean
  began?(battle: Battle, unit: LiveUnit, id: string): void
  attackMarker?(battle: Battle, unit: LiveUnit, reach: number | null, id: string, source: StrikeSource): void
  interrupt?(battle: Battle, unit: LiveUnit, seconds: number): void
  staggered?(battle: Battle, unit: LiveUnit): void
  restrain?(battle: Battle, unit: LiveUnit, on: Restraint): void
}
export interface Pool {
  health: number
  maxHealth: number
}
export interface CombatEvent extends Position {
  airborne?: boolean
  armor?: number
  index?: number
  cinder?: Hazard
  impactPower?: number
  kind: string
  unit?: string | null
  actor?: PoseActor
  technique?: string
  skill?: string
  cross?: boolean
  fusion?: boolean
  landing?: boolean
  damage?: number
  impact?: WeaponFeedback | null
  decoy?: boolean
  echo?: number
  weapon?: Weapon
  secondary?: Weapon | null
  yaw?: number
  clip?: string
  time?: number
}
export interface State {
  frame: number
  round: number
  clock: number
  seed: number
  engaged: boolean
  result: string | null
  units: LiveUnit[]
  pools: Record<string, Pool>
  events: CombatEvent[]
  hazards: Hazard[]
}
export interface SimulationOptions {
  rate?: number
  seed?: number
  engaged?: boolean
  arena?: ContactScene['arena']
  judge?(battle: Battle): string | null
  content?: Partial<Content> | typeof import('../animation/locomotion.js').d
  rules?: Partial<Rules>
  encounter?: object | null
}
export interface TrinityFrame {
  hero: PoseActor
  visualTime: number
  weapon: Weapon
  events: CombatEvent[]
  trinity: (Pick<Ultimate, 't' | 'center' | 'angle' | 'aerial' | 'technique'> & { paired?: boolean }) | null
}
export interface EchoReference {
  unit: Enemy | LiveUnit
  actor: PoseActor
}

export type HeroPose = Pose & { motionState: NonNullable<Pose['motionState']> }
export interface DigestWriter {
  byte(value: number): void
  number(value: number | boolean): void
  text(value: string | number): void
}

export interface Restraint extends PlanarPoint {
  time: number
  reel: number
  lead: number
  cycle: number
}
