import type { PlanarPoint } from '../src/animation/idle.ts'
import type { Weapon } from '../src/core/loadout.ts'
import type { Unit } from './combat.ts'
import type { Position, WeaponPlan } from './boundaries.ts'
import type { Mobility } from '../src/combat/mobility.ts'

// Simulation writes into these objects. Public observations in combat.ts stay read-only.
export interface UnitOptions {
  team?: string
  kind?: string
  driver?: string | null
  seat?: number | null
  zone?: string | null
  pool?: string | null
  solid?: boolean
  vital?: boolean
  x?: number
  z?: number
  yaw?: number
  radius?: number
  reach?: number
  health?: number
  capacity?: number
  poiseLimit?: number
  glare?: number
  endless?: boolean
}
export type LiveUnit = { -readonly [K in keyof Omit<Unit, 'driver'>]: Unit[K] } &
  Required<Pick<UnitOptions, 'driver' | 'seat' | 'zone' | 'pool' | 'solid' | 'vital' | 'endless' | 'glare'>> & {
    shown: Weapon | null
    staged: boolean
    locked: boolean
    target: string | null
    recoil: { age: number; duration: number; strength: number } | null
  }
export type AimPoint = PlanarPoint & { y: number; ground: number; reach: number }
export interface Targeting<U extends LiveUnit = LiveUnit> {
  sees(unit: U, target: U): boolean
  hostile(unit: U, target: U): boolean
  unit(id: string): U | null | undefined
  nearest(unit: U, foes?: U[]): U | null
  foes(unit: U): U[]
}
export interface ContactScene {
  result: string | null
  state: { units: LiveUnit[] }
  sees(unit: LiveUnit, target: LiveUnit): boolean
  arena?(battle: ContactScene, unit: LiveUnit): void
}
export interface HealthScene {
  flashes: Map<LiveUnit, number>
  capacity(victim: LiveUnit): number
  harm(victim: LiveUnit, damage: number, floor: number): number
}

export type ArmedUnit = LiveUnit & {
  weapon: Weapon
  secondary: Weapon | null
  energy: number
  marks: number
  markUntil: number
  strikes: number
  ranged: boolean
  combo: number
  air: number
  action: {
    id: string
    start: number
    evaded?: boolean
    beat?: number
    next?: number
  } | null
  mobility?: Mobility
  decks: Record<string, { cooldown: Record<string, number>; lastUse: Record<string, number> }>
}
export interface HitOptions {
  weapon?: Weapon
  technique?: string
  antiAir?: boolean
  aerialShot?: boolean
  hitStop?: number
  index?: number
}
export interface HitImpact extends HitOptions {
  damage?: number
  armor?: number
  impactPower?: number
  intercepted?: true
}
export interface Incoming {
  power: number
  source?: LiveUnit | null
  perfect?: boolean
  knockback?: number
  launch?: number
  parry?: boolean
  unavoidable?: boolean
  clearance?: number | null
}
export type Outcome = 'down' | 'immune' | 'evaded' | 'cleared' | 'parried' | 'hurt'
export interface BattleContent {
  content: { weapons: ReadonlyMap<Weapon, WeaponPlan> }
}
export interface StrikeScene extends Targeting, HealthScene, BattleContent {
  result: string | null
  rules: {
    victimHitstop?: boolean
    energyPerFill: number
    strainWhileStunned?: boolean
    parryWindow: number
    hurtImmunity: number
    stagger?: boolean
    solo?: { rangedBasicEnergy: number; rangedBasicPoise: number }
    evade?: { moves: readonly string[]; power: number; within: number; refund: number; heal?: number; energy?: number }
  }
  attackMarker(attacker: ArmedUnit, reach: number | null, kind: string, source?: LiveUnit): void
  reach(victim: LiveUnit, source: LiveUnit, reach: number): number
  absorb(victim: LiveUnit, source: LiveUnit, power: number): number | symbol | null
  stagger(victim: LiveUnit): void
  interrupt(victim: LiveUnit, duration: number): void
  heal(unit: LiveUnit, amount: number): void
  emit(kind: string, unit: LiveUnit, x: number, y: number, z: number, details?: object): void
}
export type TrailEvent = Position & {
  actor: object
  technique: string
  index: number
  damage?: number
  impactPower?: number
}
