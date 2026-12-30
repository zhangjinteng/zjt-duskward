// Both versions of the approach run install their state synchronously in reset.
// Only the active route uses its own attack and checkpoint fields.
import type { Position } from '../../../types/boundaries.ts'
import type { CrossingState } from './contracts.ts'
import type { Tier } from '../../core/progress.ts'
import type { Weapon } from '../../core/loadout.ts'
import type { PlanarPoint } from '../../animation/idle.ts'

export type Route = 'towers' | 'mirrors' | 'nightmare' | null
export interface Steps {
  left: number
  right: number
  counters: number
  dodges: number
  attacks: number
  route: Route
}
export type Cue = (sound: string, lane?: number) => void
export interface Checkpoint {
  name: string
  d: number
  shortcut: string | null
  route: Route
  approach: Steps | null
}
export interface Input {
  x?: number
  z?: number
  jump?: boolean
  dodge?: boolean
  sprint?: boolean
  attack?: boolean
  guard?: boolean
}
export interface TravelClips {
  jump: string
  hold?: number
  launch: string
  dive: string
  plunge: string
  land: string
  landTime: number
  dash: string
  airDash: string
  roll: string
  guard: string
  counter: string
  airCounter: string
  airAttack: string
  airLeadIn: number
}
export interface Runner extends Position {
  weapon: Weapon
  clip: string | null
  loop: boolean
  time: number
  yaw: number
  upper: string | null
  fallTime: number
  dashing: boolean
}
export interface Rival extends Position {
  yaw: number
  clip: string
  time: number
  loop: boolean
  opacity: number
  inverted?: boolean
}
export interface Gate {
  at: number
  x: number
  radius: number
  trueMirror?: boolean
}
export interface Jump {
  time: number
  duration: number
  velocity: number
  dodge: boolean
  crossing: number[] | false | undefined
  boost: boolean | null
  spent?: number
}
export interface AirResponse {
  at: number
  start: number
  parry?: boolean
  lastKnock?: number
}
export interface Traverse extends Omit<CrossingState, 'player' | 'approach' | 'air'> {
  player: Runner
  traversal: TravelClips
  tier: Tier
  primary: Weapon
  active: boolean
  autoRetry: boolean
  chasing: boolean
  readonly done: boolean
  startChase(): void
  step(seconds: number, input?: Input): void
  reset(restart?: boolean): void
  plant(position: PlanarPoint): void
  t: number
  deaths: number
  span: number
  retry: number
  front: number
  reveal: number
  lane: number
  drop: number
  takeoff: number | null
  stress: number
  wind: number
  launch: number
  landed: number
  opening?: Opening | null
  divePitch?: number | null
  openingLens?: { yaw: number; pitch: number; distance: number }
  shattered: number
  flash: number
  through: number
  platform: number
  radius: number
  gate: number | null
  gateReady: boolean
  escaped: boolean
  open: boolean
  openAge: number
  gates: Gate[]
  action: string | null
  route: Route
  approach: Steps
  checkpoint: string | null
  air: (Pick<Jump, 'time' | 'duration'> & Partial<Jump>) | null
  rival: Rival | null
  recordingId: number
  threat: { x: number; at: number; side: number; remaining?: number } | null
  cut: {
    at: number
    side: number
    x: number
    resolved?: boolean
    parry?: boolean
    guardAt?: number
    guardUntil?: number
    hitTime?: number
    countered?: boolean
  } | null
  bait: { x: number; d: number; age: number } | null
  breach: { x: number; d: number; at: number } | null
  fx: (Position & { kind: string; at: number; side: number }) | null
}
export interface Prompt {
  action: string
  id: string
  key?: string
  label: string
}
export type ButtonName = ((key: string) => string | null | undefined) | null | undefined
export interface AerialWindow {
  gravity: boolean
  escapedAt: number | null
  frame: number
  lock: number
  strike: number
  contact: number
  mark: PlanarPoint & { radius: number }
}
export interface PromptState {
  combat: { rules: { parryWindow: number }; tick: number }
  unit: PlanarPoint | null
  foe: {
    mind: {
      aerial: AerialWindow | null
      blades?: { time: number; theft: { broken: boolean; next: number; at: number } | null } | null
    }
  }
}

export interface Opening extends PlanarPoint {
  tier: Tier
  opening: true
  time: number
  base: number
  duration: number
  progress: number
  reduced: boolean
  done: boolean
  fade: number
  fast: boolean
  started?: number
  onPath?: boolean
  release: boolean
  movedRelease: boolean
  cut: boolean
  look: number
  witness: number
  shadow: number
  yaw: number
  hero: Runner
  boss: Rival
  directing?: boolean
  matte?: number
  caption?: string
  speaking?: boolean
  view?: {
    manual: boolean
    released: boolean
    releaseBlend: number
    yaw: number
    pitch: number
    distance: number
    last?: number
  }
}
