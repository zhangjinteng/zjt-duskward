import { isRival, isHero, distanceBetween, type PoseActor } from '../src/animation/idle.ts'
import type { MobilityAction } from '../src/combat/mobility.ts'
import type { Weapon, Loadout } from '../src/core/loadout.ts'
import type { Tier } from '../src/core/progress.ts'
import { weapons } from '../src/config/roster.js'
import { createWardenSimulation } from '../src/bosses/warden-simulation.js'
import {
  dict,
  finite,
  flag,
  id,
  list,
  natural,
  nullable,
  oneOf,
  positive,
  read,
  record,
  shape,
  type Check,
  type Checked,
} from './guards.ts'

export const isWeapon = (v: unknown): v is Weapon => id(v) && Object.hasOwn(weapons, v)
export const isBoss = oneOf('warden', 'lion', 'morrow')
export type BossId = Checked<typeof isBoss>
export const isBinding = oneOf(
  'attack',
  'arc',
  'sky',
  'guard',
  'dash',
  'roll',
  'ult',
  'lastLight',
  'undertow',
)
export type Binding = Checked<typeof isBinding>
export type Reserve = `other_${Exclude<Binding, MobilityAction>}`
export type SkillAction = Binding | Reserve | 'swap' | 'jump'
export type KeyAction =
  | SkillAction
  | 'orbit'
  | 'forward'
  | 'back'
  | 'left'
  | 'right'
  | 'audio'
  | 'perspective'
  | 'menu'
  | 'restart'
  | 'lock'
  | 'nextTarget'
  | 'previousTarget'
export type KeyPair = readonly [primary: string | null, alternate: string | null]
export type Target = 'lock' | 'next' | 'previous' | 'clear'

// A press may omit its source for scripts. A release must reference its press.
// Input sources are opaque identities, including touch/gamepad objects.
export type InputKey = string | number | object
export type SkillEdge =
  | { readonly action: SkillAction; readonly key?: InputKey; readonly up?: never; readonly cancel?: never }
  | { readonly up: true; readonly key: InputKey; readonly cancel?: boolean; readonly action?: never }

export interface FrameInput {
  readonly x?: number
  readonly z?: number
  readonly attack?: boolean
  readonly guard?: boolean
  readonly jump?: boolean
  readonly dodge?: boolean
  readonly target?: Target
  readonly skills?: readonly SkillEdge[]
}

const pose = {
  x: finite,
  y: finite,
  z: finite,
  yaw: finite,
  pitch: finite,
  clip: id,
  time: finite,
  loop: flag,
  dashing: flag,
  opacity: finite,
  trail: finite,
}
const core = {
  ...pose,
  clip: nullable(id),
  id,
  team: id,
  kind: id,
  driver: id,
  radius: finite,
  reach: finite,
  ground: finite,
  health: finite,
  maxHealth: positive,
  floor: finite,
  alive: flag,
  present: flag,
  poise: finite,
  poiseLimit: finite,
  armor: finite,
  immune: finite,
  stun: finite,
  stunLength: finite,
  hitstop: finite,
  ticks: natural,
  clock: finite,
  locked: flag,
}
export const isUnit = shape(core)
export type Unit = Checked<typeof isUnit>

const deck = shape({ cooldown: dict(finite), lastUse: dict(finite) })
export const isFighter = shape({
  ...core,
  team: oneOf('party'),
  kind: oneOf('fighter'),
  driver: oneOf('fighter'),
  seat: natural,
  weapon: isWeapon,
  primary: isWeapon,
  secondary: nullable(isWeapon),
  alternate: nullable(isWeapon),
  decks: dict(deck),
  energy: finite,
  nextSwap: finite,
  marks: finite,
  air: finite,
  airSpent: flag,
  combo: finite,
  held: flag,
  ranged: flag,
})
export type Fighter = Checked<typeof isFighter>
const foe = { ...core, team: oneOf('foe'), kind: oneOf('enemy'), mind: record }
const isWarden = shape({
  ...foe,
  id: oneOf('warden'),
  boss: oneOf('warden'),
  driver: oneOf('boss'),
  anchored: flag,
  shelter: flag,
  wake: finite,
})
const isLion = shape({ ...foe, id: oneOf('lion'), boss: oneOf('lion'), driver: oneOf('lion') })
const isMorrow = shape({ ...foe, id: oneOf('morrow'), weapon: isWeapon, driver: oneOf('morrow') })
export type BossUnit = Checked<typeof isWarden> | Checked<typeof isLion> | Checked<typeof isMorrow>
export const isBossUnit = (v: unknown): v is BossUnit => isWarden(v) || isLion(v) || isMorrow(v)

const actor = { ...pose, id: natural, flash: finite, hp: finite }
export const isHeroActor = shape({
  ...actor,
  side: oneOf('hero'),
  weapon: isWeapon,
  secondary: nullable(isWeapon),
})
// Lion's presentation has a motion clock. Morrow uses a rival hero skeleton.
const isHammer = shape({ ...actor, side: oneOf('boss'), phase: natural })
const isBeast = shape({
  ...actor,
  pitch: (v: unknown): v is number | undefined => v === undefined || finite(v),
  side: oneOf('boss'),
  motion: id,
  motionTime: finite,
})
const isRivalActor = shape({ ...actor, side: oneOf('hero'), rival: flag, weapon: isWeapon })
export const enemyActors = { warden: isHammer, lion: isBeast, morrow: isRivalActor } satisfies Record<
  BossId,
  Check<unknown>
>
export type Actor = Checked<typeof isHeroActor> | Checked<(typeof enemyActors)[BossId]>

export function presentation(id: BossId, hero: unknown, foe: unknown) {
  const player = read(isHeroActor, hero, 'player presentation')
  const enemy = read<Actor>(enemyActors[id], foe, id + ' presentation')
  const actors: readonly PoseActor[] = [player, enemy]
  if (!isHero(player) || isRival(enemy) !== (id === 'morrow')) throw new Error('Actor identity mismatch')
  return { actors, distance: distanceBetween(player, enemy) }
}

const event = shape({ kind: id, unit: nullable(id), x: finite, y: finite, z: finite })
export type CombatEvent = Checked<typeof event>
export const isState = shape({
  frame: natural,
  clock: finite,
  round: natural,
  seed: natural,
  engaged: flag,
  result: nullable(oneOf('胜利', '战败')),
  units: list(isUnit),
  events: list(event),
  hazards: list(record),
})
export type SimulationState = Checked<typeof isState>

export interface CombatFrame {
  readonly state: SimulationState
  readonly hero: Fighter
  readonly boss: BossUnit
}

// Views reference live JS objects. Recheck after stepping instead of treating a
// successful first read as a guarantee about all future mutations.
export function combatFrame(state: unknown, id: BossId): CombatFrame {
  const current = read(isState, state, 'simulation state')
  const hero = read(
    isFighter,
    current.units.find((unit) => unit.id === 'p1'),
    'fighter p1',
  )
  const boss = read(
    isBossUnit,
    current.units.find((unit) => unit.id === id),
    id,
  )
  if (boss.id !== id || !hero.decks[hero.weapon]) throw new TypeError('Broken combat reference')
  return { state: current, hero, boss }
}

export interface Simulation {
  readonly tick: number
  frame(): CombatFrame
  step(input: FrameInput): CombatFrame
  digest(): string
}

// Call registerSoloClasses() once before starting a solo session, as in the app.
export function warden(tier: Tier, loadout: Loadout, seed: number): Simulation {
  if (!natural(seed) || seed > 0xffffffff) throw new RangeError('Expected uint32 seed')
  const { opener, sets } = loadout
  const secondary = sets.find((weapon) => weapon !== opener) ?? null
  const sim = createWardenSimulation({ tier, loadout: [opener, secondary], seed })
  const frame = () => combatFrame(sim.state, 'warden')
  return {
    tick: read(positive, sim.tick, 'simulation tick'),
    frame,
    step(input) {
      if (!finite(input.x ?? 0) || !finite(input.z ?? 0)) throw new RangeError('Invalid input axis')
      sim.step([input])
      return frame()
    },
    digest: () => read(id, sim.digest(), 'simulation digest'),
  }
}
