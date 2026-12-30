import { validateMove, type Move } from '../src/combat/actions.ts'
import { skillPlan, resolveBuild } from '../src/skills/build.js'
import { f as displaySkills } from '../src/skills/fusion.js'
import { skillArt } from '../src/ui/skill-art.js'
import { createKeyboardBindings } from '../src/input/keyboard.js'
import type { Weapon } from '../src/core/loadout.ts'
import { isBinding, isWeapon, type KeyAction, type KeyPair } from './combat.ts'
import {
  finite,
  flag,
  id,
  list,
  natural,
  nullable,
  positive,
  read,
  record,
  shape,
  text,
  type Checked,
} from './guards.ts'

const cooldown = (v: unknown): v is number => finite(v) && v >= 0
const skill = { id, name: id, role: text, description: text, cooldown }
const moveHeader = shape({ id, reaction: flag })
const hits = list(shape({ at: finite, power: positive }))
type RegisteredMove = Readonly<Pick<Move, 'id' | 'reaction' | 'hits'>>
function move(v: unknown): v is RegisteredMove {
  if (!record(v) || (v.hits !== undefined && !hits(v.hits)) || !moveHeader(v)) return false
  // Shared game validation also enforces cue ordering and callable hooks.
  validateMove(v)
  return true
}
const moveMap = (v: unknown): v is ReadonlyMap<string, RegisteredMove> =>
  v instanceof Map && v.size > 0 && [...v].every(([key, item]) => move(item) && item.id === key)
const flight = shape({ boost: finite, ceiling: positive, duration: positive, burst: finite, travel: finite })
// Verify hook presence without guessing callable parameter types.
const hook = (v: unknown): v is (...args: [never, ...never[]]) => unknown => typeof v === 'function'
export const isSkill = shape(skill)
export const isSkillPlan = shape({
  id: isWeapon,
  name: id,
  ranged: flag,
  idle: id,
  hit: id,
  death: id,
  skills: list(isSkill),
  moves: moveMap,
  ultimate: shape({ begin: hook, advance: hook }),
  flight,
})
export const isSlot = shape({ ...skill, binding: isBinding, index: natural, fusion: flag, weapon: isWeapon })
export const isArt = shape({ url: id, size: text, position: text, overlay: nullable(id) })
export type Skill = Checked<typeof isSkill>
export type SkillPlan = Checked<typeof isSkillPlan>
export type Slot = Checked<typeof isSlot>
export type SkillArt = Checked<typeof isArt>

export type Order = readonly [arc: string, sky: string, lastLight: string, undertow: string]
const isOrder = (v: unknown): v is Order => list(id)(v) && v.length === 4 && new Set(v).size === 4
const isBuild = shape({ classic: flag, order: isOrder })
const isPair = (v: unknown): v is KeyPair => list(nullable(id))(v) && v.length === 2

export function keyboard() {
  const bindings = createKeyboardBindings()
  return {
    keysFor(action: KeyAction) {
      return read(isPair, bindings.keysFor(action), action)
    },
    assign(action: KeyAction, slot: 0 | 1, code: string | null) {
      return read(flag, bindings.assign(action, slot, code), 'key assignment')
    },
  }
}

// Resolve the same plan and HUD bindings used by the live character selector.
export function skillBook(primary: Weapon, hud: unknown = displaySkills(primary)) {
  const plan = read(isSkillPlan, skillPlan(primary), primary)
  const build = read(isBuild, resolveBuild(primary), primary + ' build')
  const slots = read(list(isSlot), hud, primary + ' slots')
  if (
    plan.id !== primary ||
    slots.some((slot, i) => slot.weapon !== primary || slot.index !== i) ||
    slots.length !== 9 ||
    new Set(slots.map((slot) => slot.binding)).size !== 9
  )
    throw new TypeError('Missing or duplicate skill binding for ' + primary)
  const art = slots.map((slot) => read(isArt, skillArt(slot), slot.id + ' art'))
  return { plan, build, slots, art }
}
