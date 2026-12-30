// Public type-only entry for editors, tests and authoring tools. Do not import
// the verification modules from the browser startup path.
export type { Weapon, Loadout, LoadoutRules, SavedLoadout } from '../src/core/loadout.ts'
export type { Choice, Encounter, Fight, Progress, Result, Score, Tier } from '../src/core/progress.ts'
export type { Area, Cue, StrikeCue, Move } from '../src/combat/actions.ts'
export type { FrameHooks } from '../src/core/frame-loop.ts'
export type { Mobility, MobilityAction } from '../src/combat/mobility.ts'
export type { PoseActor, ClipState, ActorIdentity, PlanarPoint } from '../src/animation/idle.ts'
export type { GraphicsPreset, FrameRateMode, ResolutionRecord } from '../src/config/graphics.ts'
export type * from './animation.ts'
export type * from './combat.ts'
export type * from './rendering.ts'
export type * from './skills.ts'
export type * from './options.ts'
