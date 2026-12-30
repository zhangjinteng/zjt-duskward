import type { CameraFrame, Tier, Loadout, WeaponFeedback, PoseActor } from '../../types/index.ts'
import type { CombatEvent, HeroPose } from './runtime.ts'
import type { Hazard, Warden, WardenActor } from './warden.ts'
type LiveBattle = InstanceType<typeof import('../bosses/warden-simulation.js').WardenBattle>
export type ActiveBoss = WardenActor & { hp: number; phase: number }
export type ImpactEvent = CombatEvent & {
  actor: PoseActor & { displayYaw?: number }
  impact: WeaponFeedback
}
export type WardenFrame = CameraFrame & {
  foe: Warden
  hero: HeroPose
  boss: ActiveBoss
  events: CombatEvent[]
  dangers: Hazard[]
}
export type MountedWarden = LiveBattle & {
  visualTime: number
  hero: HeroPose
  boss: ActiveBoss
  actors: PoseActor[]
}
export type WardenReadout = LiveBattle['readout'] & {
  tag?: string
  cast?: string
  cue?: string
  progress?: number | null
}
export interface EncounterConfig {
  tier: Tier
  loadout: Loadout
}
export type OutfitCache = ReturnType<typeof import('../characters/wardrobe.js').a>
