import { bosses, difficulties, resolveSelection } from '../config/roster.js'
import {
  createLoadout,
  normalizeLoadout,
  orderedWeapons,
  type Loadout,
  type LoadoutRules,
  type SavedLoadout,
  type Weapon,
} from './loadout.ts'

const STORAGE_KEY = 'duskward.solo.v1'
const TRIAL_ORDER = ['easy', 'hard', 'nightmare'] as const
export type Tier = (typeof TRIAL_ORDER)[number]

interface Boss {
  id: string
  load?: () => Promise<unknown>
}

export interface Encounter {
  boss: Boss
  tier: Tier
}

export interface Fight extends Encounter {
  loadout: Loadout
  weapon: Weapon
}

export interface Choice {
  boss: string
  tier: Tier
  loadout: Loadout | null
}

export interface Score {
  time: number
  weapon: Weapon
  loadout?: Loadout
  flawless: boolean
  clears: number
}

export interface Result {
  won: boolean
  time: number
  flawless?: boolean
}

interface SavedProgress {
  choice?: {
    boss: string
    tier: Tier
    weapon?: unknown
    loadout?: SavedLoadout | null
  }
  scores?: Record<string, Score>
}

interface StorageHost {
  readonly localStorage: Pick<Storage, 'getItem' | 'setItem'>
}

// The oldest v1 saves stored a weapon ID instead of a loadout.
function restoreChoice(saved: SavedProgress['choice'], rules?: LoadoutRules): Readonly<Choice> | undefined {
  if (!saved || typeof saved !== 'object') return
  const { boss, tier, weapon } = saved
  const loadout = Object.hasOwn(saved, 'loadout')
    ? normalizeLoadout(saved.loadout, rules)
    : createLoadout([weapon], weapon)
  return Object.freeze({ boss, tier, loadout })
}

function scoreKey({ boss, tier }: Encounter): string {
  return boss.id + '/' + tier
}

function createProgress(host: StorageHost, rules?: LoadoutRules) {
  let saved: SavedProgress | null = null
  try {
    saved = JSON.parse(host.localStorage.getItem(STORAGE_KEY) ?? 'null')
  } catch {
    // Invalid JSON and browsers with disabled storage both start a fresh session.
  }
  const scores = new Map(Object.entries(saved?.scores ?? {}))
  let choice = restoreChoice(saved?.choice, rules)

  function save() {
    try {
      host.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, scores: Object.fromEntries(scores) }))
    } catch {
      // The active play session keeps its records if persistence is blocked.
    }
  }

  if (choice?.loadout && saved?.choice && !Object.hasOwn(saved.choice, 'loadout')) save()

  function remember({ boss, tier }: Encounter, loadout?: Loadout | null) {
    if (!boss?.load || !Object.hasOwn(difficulties, tier) || !loadout) return
    if (choice?.boss === boss.id && choice.tier === tier && choice.loadout === loadout) return
    choice = Object.freeze({ boss: boss.id, tier, loadout })
    save()
  }

  function best(encounter: Encounter): Score | null {
    const score = scores.get(scoreKey(encounter))
    return score && Number.isFinite(score.time) && score.time > 0 ? score : null
  }

  return {
    get choice() {
      return choice
    },
    equip(encounter: Encounter, input: SavedLoadout) {
      const loadout = normalizeLoadout(input, rules)
      if (loadout) remember(encounter, loadout)
    },
    rememberFight(encounter: Encounter) {
      remember(encounter, choice?.loadout)
    },
    best,
    finish(fight: Fight, { won, time, flawless }: Result) {
      const previous = best(fight)
      if (!won || !Number.isFinite(time) || time <= 0) {
        return { best: previous, improved: false }
      }

      // A slower clear may still earn the flawless badge. Keep the fastest build.
      const improved = !previous || time < previous.time
      const loadout = improved ? fight.loadout : previous.loadout
      const score: Score = {
        time: improved ? time : previous.time,
        weapon: improved ? fight.weapon : previous.weapon,
        ...(loadout?.sets?.length === 2 && { loadout }),
        flawless: flawless || !!previous?.flawless,
        clears: (previous?.clears ?? 0) + 1,
      }
      scores.set(scoreKey(fight), score)
      save()
      return { best: score, improved }
    },
  }
}

export type Progress = ReturnType<typeof createProgress>
type TrialProgress = Pick<Progress, 'best'> & { guestUntil?: number }
const morrow: Boss = bosses.find((boss: Boss) => boss.id === 'morrow')!

function canChallengeMorrow(records: TrialProgress | undefined, tier: Tier): boolean {
  if ((records?.guestUntil ?? 0) > Date.now() && TRIAL_ORDER.includes(tier)) return true
  const index = TRIAL_ORDER.indexOf(tier)
  return (
    index >= 0 &&
    TRIAL_ORDER.slice(0, index).every(
      (earlier) => (records?.best({ boss: morrow, tier: earlier })?.clears ?? 0) > 0,
    )
  )
}

function morrowTrial(tier: Tier) {
  const index = TRIAL_ORDER.indexOf(tier)
  return index < 0 ? null : { next: TRIAL_ORDER[index + 1], raid: tier === 'nightmare' }
}

function clearFightParams(source: string | URL): URL {
  const url = new URL(source)
  for (const key of ['weapon', 'boss', 'mode', 'rematch', 'skills']) {
    url.searchParams.delete(key)
  }
  return url
}

function makeRematchUrl(source: string | URL, { boss, tier }: Encounter, loadout: Loadout): URL {
  const url = clearFightParams(source)
  url.searchParams.set('boss', boss.id)
  url.searchParams.set('mode', tier)
  url.searchParams.set('rematch', orderedWeapons(loadout).join(','))
  return url
}

function createFight(
  { boss, tier }: Encounter,
  loadout?: Loadout | null,
  records?: TrialProgress,
): Readonly<Fight> | null {
  if (boss.id === 'morrow' && !canChallengeMorrow(records, tier)) return null
  if (!boss.load || !loadout) return null
  return Object.freeze({ boss, tier, loadout, weapon: loadout.opener })
}

function readRematch(params: URLSearchParams, rules?: LoadoutRules, records?: TrialProgress) {
  const weapons = params.get('rematch')?.split(',')
  if (!weapons) return null
  const selection: Encounter = resolveSelection(params)
  // A rematch must specify a playable boss and tier. Ignore roster defaults.
  if (selection.boss.id !== params.get('boss') || selection.tier !== params.get('mode')) return null
  return createFight(selection, createLoadout(weapons, weapons[0], rules), records)
}

export {
  createProgress,
  createProgress as a,
  canChallengeMorrow,
  canChallengeMorrow as b,
  morrowTrial,
  morrowTrial as c,
  clearFightParams,
  clearFightParams as d,
  makeRematchUrl,
  makeRematchUrl as e,
  createFight,
  createFight as f,
  readRematch,
  readRematch as g,
}
