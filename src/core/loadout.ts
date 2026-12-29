import { weapons } from '../config/roster.js'

export type Weapon = keyof typeof weapons

export interface Loadout {
  readonly sets: readonly Weapon[]
  readonly opener: Weapon
}

export interface LoadoutRules {
  readonly pairs?: ReadonlySet<string>
}

// URLs and browser storage can contain retired weapon IDs or a partial loadout.
export interface SavedLoadout {
  readonly sets?: unknown
  readonly opener?: unknown
}

function isWeapon(value: unknown): value is Weapon {
  return typeof value === 'string' && Object.hasOwn(weapons, value)
}

function sortedWeapons(input: unknown): Weapon[] | null {
  if (!Array.isArray(input) || input.length < 1 || input.length > 2) return null
  const sets: Weapon[] = []
  for (const weapon of input) {
    if (!isWeapon(weapon)) return null
    sets.push(weapon)
  }
  if (sets.length === 2 && sets[0] === sets[1]) return null
  return sets.sort()
}

// Pair unlocks are independent of which weapon the player starts with.
function pairKey(input: unknown): string | null {
  const sets = sortedWeapons(input)
  return sets?.length === 2 ? sets.join('+') : null
}

function createLoadout(input: unknown, opener: unknown, { pairs }: LoadoutRules = {}): Loadout | null {
  const sets = sortedWeapons(input)
  if (!sets || !isWeapon(opener) || !sets.includes(opener)) return null
  if (sets.length === 2 && !pairs?.has(sets.join('+'))) return null
  return Object.freeze({ sets: Object.freeze(sets), opener })
}

function normalizeLoadout(saved: SavedLoadout | null | undefined, rules?: LoadoutRules): Loadout | null {
  return createLoadout(saved?.sets, saved?.opener, rules)
}

function sameLoadout(left: Loadout, right: Loadout): boolean {
  return (
    left.opener === right.opener &&
    left.sets.length === right.sets.length &&
    left.sets.every((weapon, index) => weapon === right.sets[index])
  )
}

// Rematch links put the opener first, even when it sorts second in storage.
function orderedWeapons({ sets, opener }: Loadout): Weapon[] {
  return sets[0] === opener ? [...sets] : [opener, sets[0]!]
}

export {
  pairKey,
  pairKey as a,
  createLoadout,
  createLoadout as b,
  normalizeLoadout,
  normalizeLoadout as c,
  sameLoadout,
  sameLoadout as d,
  orderedWeapons,
  orderedWeapons as e,
}
