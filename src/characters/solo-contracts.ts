import type { BookSkill, SoundCue, LiveUnit, WeaponPlan } from '../../types/index.ts'
import type { Battle, Fighter, Action, Trigger, Ultimate } from '../combat/runtime.ts'
import type { ComboMove } from '../combat/combination.ts'
import type { Move } from '../combat/actions.ts'
import type { HammerControls } from '../skills/combat.ts'

/** Public action labels are attached when each solo kit is assembled. */
export type Slot = 'attack' | 'arc' | 'sky' | 'lastLight' | 'undertow' | 'ult'
export type Evade = 'dash' | 'roll'
export type MenuAction = ComboMove & {
  name: string
  description: string
  skill: { label: string }
  air?: ComboMove & { skill: { label: string } }
  controls?: HammerControls['controls'] & { iconUrl: string; airSkill?: { iconUrl: string } }
}
export type Locomotion = import('../animation/motions.ts').Movement
export type Guard = Action & { clip: string }
export type Dodge = Guard & { dir: number; reach: number; last: number }
export type Counter = Action & { dir: number; reach: number; last: number; power: number }
export type Hurt = Action & { y: number; knockback: number; clip?: string }
export type Knocked = Fighter & { action: Hurt }
export type Mobility = {
  id: Evade
  cooldown: number
  shared: boolean
  begin(battle: Battle, fighter: Fighter, trigger: Trigger): void
  step(battle: Battle, fighter: Fighter, action: Dodge, dt: number): void
}
export type Entry = Move & {
  onEvade?(battle: Battle, fighter: Fighter, action: Action): void
}
export type DashStyle = Partial<Pick<BookSkill, 'name' | 'role' | 'description'>>
export type Reactions = { pitch: number; shot?: boolean; dive?: boolean; fracture?: boolean; edge?: SoundCue }

export interface Trinity extends Ultimate {
  from: { y: number }
  echoes: Fighter[]
}
export interface TrinityAction {
  begin(battle: Battle, actor: Fighter, target: LiveUnit): Trinity
  advance(battle: Battle, actor: Fighter, cycle: Trinity, delta: number, target: LiveUnit): boolean
}
export type Nodachi = WeaponPlan & { ultimate: TrinityAction }
export type UpdatedFinisher = TrinityAction | ReturnType<typeof import('../combat/combos.js').b>
export type FinisherText = Pick<BookSkill, 'airSkill'> & { description?: string; technique?: string }
