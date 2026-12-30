// Data shared by the duelist, selector, recorder and echo presentation.
// Simulation time is in seconds. Attack windows refer to discrete frame numbers.
import type { Tier } from '../../core/progress.ts'
import type { Weapon } from '../../core/loadout.ts'
import type { Position } from '../../../types/boundaries.ts'
import type { PlanarPoint } from '../../animation/idle.ts'
import type { Fighter, Heading, Battle, Action, CombatEvent } from '../../combat/runtime.ts'
import type { WarningArc } from './contracts.ts'
import type { AerialWindow } from './crossing.ts'

export interface Sample extends Position {
  doubles?: (Omit<Sample, 'tick'> & { opacity: number })[]
  events?: Omit<DuelEvent, 'x' | 'y' | 'z' | 'unit'>[]
  tick: number
  yaw: number
  clip: string | null
  time: number
  pitch: number
  loop: boolean
  trail: number
  weapon: Weapon
  secondary?: Weapon | null
}
export interface Contact {
  final?: boolean
  kind?: string
  weapon?: Weapon
  index?: number
  echo?: DuelEvent['echo']
  frame: number
  reach: number
  power?: number
  halfAngle?: number
  at?: number
  range?: number
  bolt?: Pick<DuelEvent, 'hand' | 'index' | 'skill' | 'finisher' | 'count'>
  travel?: number
  damage?: number
  knockback?: number
  launch?: number
  landed?: boolean
  defended?: boolean
  heavy?: boolean
}
export type Marker = Omit<Contact, 'frame'> & { ranged?: boolean; area?: boolean }
export type Response =
  | { stage: string; move?: never; kind?: never; options?: never; pursue?: never }
  | { stage?: never; move: Pattern; kind: string; options?: CastOptions; pursue?: never }
  | { stage?: never; move?: never; kind?: never; options?: never; pursue: boolean }
export interface Skill {
  lane?: number
  slash?: boolean
  impact?: number
  id: string
  start: number
  weapon?: Weapon
  air?: boolean | number
  aerial?: boolean
  airborne?: boolean
  phaseStart?: number
  shotStart?: number
  second?: number
  spin?: number
}
export interface Pattern {
  name?: string
  windup?: string
  switchAt?: number
  id?: string
  clip?: string
  at?: number
  length?: number
  reach?: number
  responseLead?: number
  heavy?: boolean
  lunge?: boolean
  native?: string
  air?: boolean
  airborne?: boolean
  launches?: boolean
  maxDrive?: number
  power?: number
  halfAngle?: number
  launch?: number
  knockback?: number
  chases?: boolean
  slam?: boolean
  fullLunge?: boolean
  lift?: number
  forwardTravel?: number
  airPursuit?: string
  mindgame?: string
  arena?: string
  adapt?: string
  comboRole?: string
  habitRead?: string
  habitBias?: number
  offset?: number
  mirrorExit?: boolean
  height?: number
  range?: number
  paired?: boolean
  secondary?: Weapon | null
  weapon?: Weapon
  frames?: Sample[]
  hits?: Contact[]
  serial?: number
  pane?: number
}
export interface Recording extends Pattern {
  origin?: Heading
  id: string
  start: number
  range: number
  serial: number
  weapon: Weapon
  secondary: Weapon | null
  air: boolean
  pane: number
  frames: Sample[]
  hits: Contact[]
  lead: Sample[]
  damage: number
  outcome: string
  paired?: boolean
  hybrid?: boolean
  technique?: string
  marks?: number
  count?: number
}
// The ultimate stores its own timeline and is assigned a pane only after the last hit.
export type UltimateRecording = Omit<Recording, 'frames' | 'pane' | 'serial' | 'lead' | 'damage'> & {
  origin: Heading
  serial?: number
  pane?: number
  frames: Omit<Sample, 'tick'>[]
}
export type AttackTiming = import('../../skills/combat.ts').Attack & {
  section: number
  phase?: string
  phaseStart?: number
  slash?: import('../../skills/combat.ts').Slash
}
export interface Forecast extends Partial<Heading> {
  seconds: number
  range: number
  ranged?: boolean
  heavy?: boolean
  charged?: boolean
  area?: boolean
  index?: number
}
export interface Pane {
  move: Recording | null
  broken: boolean
  age: number
}
export interface Candidate {
  id: string
  attackKey: string | null
  role: string
  native: boolean
  eligible: boolean
  rejectReason: string | null
  score: number | null
}
export interface Choice {
  tick: number
  exchange: number
  source: string
  chosen: string
  attackKey: string | null
  role: string
  reason: string
  seeded: boolean
  streak: { previousKey: string | null; runLength: number; capped: boolean }
  context: {
    gap: number
    flight: number
    drift: number
    orbit: number
    pressure: number
    whiffs: number
    retreatReads: number
    escapes: number
    charges: number
    intent: string
    rimClear: number
  }
  eligibleCount: number
  eligibleNativeCount: number
  alternatives: string[]
  candidates: Candidate[]
}
export interface Selection {
  opening: Armed
  quick: Armed
  sweep: Armed
  pursuit: Armed
  pursuitCut?: Pattern | null
  riposte?: Pattern
  shot?: boolean
  reply?: Recording | null
}
export interface Sight {
  start: number
  id: string
  weapon?: Weapon
  first: number
  branch: number | null
}
export interface Reading {
  tier: Tier
  tick: number
  commitYaw: number
  habit: string
  plan: string
  weight: number
  side: number
  outcome?: string
}
type InitialTactics = ReturnType<typeof import('./duel-timing.js').W0>
export type Habits = Omit<
  InitialTactics['habits'],
  'evidence' | 'pending' | 'abandoned' | 'activeRead' | 'dominant' | 'lastRead'
> & {
  evidence: Record<string, number>
  pending: { readyTick: number; habit: string | null; weight: number; dampen?: boolean }[]
  abandoned: Record<string, { until: number; fails: number }>
  activeRead: Reading | null
  lastRead: Reading | null
  dominant: string | null
}
export type Tactics = Omit<
  InitialTactics,
  'sample' | 'escapes' | 'lastMove' | 'lastChosenId' | 'recentNative' | 'habits'
> & {
  sample: (Heading & { tick: number } & Partial<Observation>) | null
  escapes: number[]
  recentNative: (string | null)[]
  lastMove: number | null
  lastChosenId: string | null
  habits: Habits
  openingWait?: number
  openFloor?: boolean
  crossing?: { shoulder: number; plan: string; bias: number; until: number } | null
}
export interface Observation {
  ready: number
  range: number
  ranged: boolean
  meleeStart: number
  heavy: boolean
  missed: boolean
}
export interface Transit {
  entry: number
  exit: number
  side: 'left' | 'right'
  run: number
  dashDur: number
  dashDist: number
  dashScale: number
  gap: number
  stage: string
  progress: number
  locked: boolean
  lockCleared: boolean
  burstEmitted: boolean
  aborted: string | null
  start: PlanarPoint
  target: Heading
  time: number
}
export interface Cast {
  serial?: number
  comboDrive?: number
  comboDriven?: number
  comboCurveAtHit?: number
  peakY?: number
  lockY?: number
  targetY?: number
  adaptRecorded?: boolean
  dashStartY?: number
  heavy?: boolean
  move: Pattern
  hits: Contact[]
  frames: number
  delay: number
  pane: number
  site?: MirrorSite
  index: number
  next: number
  landed: boolean
  hitsLanded: number
  outcome: string | null
  launched: boolean
  plant?: number
  intercept?: boolean
  range?: number
  pivot?: number | boolean | string
  choice?: Choice
  triggerStart?: number
  bias?: number
  leadAim?: number
  flank?: boolean
  orbitScale?: number
  windowStart?: number
  adaptOrigin?: Heading & { y: number; inThreat: boolean; gap: number }
  startY?: number
  readyAt?: number
  origin?: Heading
  retreatEscape?: boolean
  stoodGround?: boolean
  lastContactTick?: number
  contactTick?: number
  drive?: number
  driven?: number
  escape?: number
  habitQueued?: boolean
}
export interface Exchange {
  id: number
  phase: string
  beats: number
  hitsLanded: number
  maxBeats: number
  seenWeapon: Weapon
  weaponSwapped: boolean
  lostPane: number
  probeEscape: number
  lastOutcome: string | null
  plannedPane: number
  entryPane: number
  exitPane: number
  chaseUntil: number
  history: string[]
}
interface Phase {
  stage: string | null
  lastReason: string | null
  cooldownUntil: number
}
interface Duelist {
  charges: number
  next: number
  ready: number
  count: number
  last: number
  close: boolean
  previous: string | null
  spentAt: number
  answered: number
  active: Footwork | null
}
interface Feint {
  kind: string
  stage: string
  start: number
  threatStart?: number
  struck?: boolean
  guardFirst?: number
  trap?: boolean
  taken?: boolean
  rushTick?: number
  gapStartClock?: number
  startGap?: number
  duration?: number
  panicKind?: string | null
  panicTick?: number
}
export interface Escape extends Heading {
  width: number
  rim: number
}
export interface Plan {
  kind: string
  stage: string
  start: number
  deadline: number
  targetPane: number
  fracturedPane: number
  decoyPane: number
  cutoff: Heading
  escape: Escape
  blindSide: number
  originRim: number
  spoilFirst: number
  struck: boolean
  stepped: boolean
  spoiled?: string
}
export interface Adaptation {
  pooled?: boolean
  attackKey: string
  predictedReply: string
  planId: string
  steps: string[]
  stage: string
  start: number
  deadline: number
  waitTicks: number
  commitYaw: number
  pane: number
  copySerial: number
  adjusted?: boolean
  lostPane: boolean
  struck: boolean
  side: number
}
interface Pursuit {
  id: number
  stage: string
  trigger: string
  rangedSpam: boolean
  frame: number
  launchYaw: number
  targetPeakY: number
  dashHit: boolean
  land: { startY: number; distance: number; yaw: number; reason: string; touched: boolean } | null
}
export type Combo = Omit<ReturnType<typeof import('./air-combo.js').Yv>, keyof Phase | 'active' | 'lastBranches'> &
  Phase & { active: Exchange | null; lastBranches: string[] }
type Mindgame = Omit<ReturnType<typeof import('./signature.js').xv>, 'stage' | 'lastReason' | 'active' | 'bait'> & {
  bait: { rushes: number; at: number; watch: { at: number; gap: number; until: number; counted: boolean } | null }
} & Pick<Phase, 'stage' | 'lastReason'> & { active: Feint | null }
type Arena = Omit<ReturnType<typeof import('./followups.js').i2>, keyof Phase | 'active' | 'decoy'> &
  Phase & {
    active: Plan | null
    decoy: Decoy | null
  }
type Adapt = Omit<
  ReturnType<typeof import('./followups.js').M2>,
  keyof Phase | 'active' | 'solutions' | 'pooledAbandoned' | 'pending' | 'pendingHits' | 'recent' | 'lastDecision'
> &
  Phase & {
    lastDecision: PredictionReport | null
    pending: PendingRead[]
    pendingHits: { readyTick: number; hitClock: number }[]
    recent: RecentRead[]
    active: Adaptation | null
    solutions: Record<string, Solution>
    pooledAbandoned: Solution['abandoned']
  }
type Aerial = Omit<ReturnType<typeof import('./feints.js').E2>, keyof Phase | 'active' | 'recentJumps' | 'rangedSpam'> &
  Phase & { active: Pursuit | null; recentJumps: number[]; rangedSpam: number[] }
export interface Mind {
  spar: boolean
  focus?: boolean
  rehearsal: boolean
  verdict: boolean
  duelist: Duelist
  combo: Combo
  mindgame: Mindgame
  arena: Arena
  adapt: Adapt
  airPursuit: Aerial
  sight: {
    swing: Sight | null
    shot: Sight | null
    flash?: (Heading & { tick: number; first: number; start: number; weapon?: Weapon; id: string; air: boolean }) | null
  } | null
  stage: string
  since: number
  phase: number
  targetPhase: number
  awake: number
  still: number
  lastX: number
  lastZ: number
  wait: number
  cooldown: number
  serial: number
  read: number
  resumed: number
  memory: Recording[]
  recording: Recording | null
  flying: Recording | null
  marker: Marker | null
  shotMarker: Marker | null
  broken: number
  book: null | { steps: Sample[]; recent: Recording[]; best: Recording[]; score: number }
  phrase: Recording[] | null
  habit: number
  openUntil: number
  reserveUltimate: boolean
  bladePlan: {
    combined?: boolean
    next: number
    practice: boolean
    stolen: boolean
    crossed: boolean
    lastStolen?: number
    pending?: boolean
  } | null
  panes: Pane[]
  nextPane: number
  fragmentAt: number
  transit: Transit | null
  routePane: number
  routeAt: number
  mirrorPursuit: {
    until: number
    entry: number
    exit: number
    dashed: boolean
    burst: {
      startX: number
      startZ: number
      yaw: number
      dist: number
      dur: number
      scale: number
      time: number
    } | null
  } | null
  executionAt: number
  practiceExecution: boolean
  cast: Cast | null
  warning: WarningArc | null
  expected: string | null
  chain: Recording | null | undefined
  choice: Choice | null
  choices: Choice[]
  tactics: Tactics
  feintAt: number
  landing: { y: number; length: number; since: number } | null
  ultHeld: boolean
  followThrough: number
  splits: number
  splitParried: boolean
  escapeLane: number | null
  deadline: number
  side: number
  repeats: number
  locked?: boolean
  moved?: boolean
  stepYaw?: number
  finalOpener?: boolean
  final: Finale | null
  decision: Decision | null
  split: Split | null
  execution: Finish | null
  perfect: {
    frame: number
    beats: Beat[]
    end: number
    yaw: number
    locked: boolean
    hits: number
    easy: boolean
  } | null
  blades: ReturnType<typeof import('./glass-break.js').Lf> | null
  fragment: (WarningArc & { travel: number; echo: Partial<Sample> }) | null
  roll: (Heading & { start: number }) | null
  future: {
    clock: number
    strength: number
    tier: Tier
    index: number
    steps: { site: VisionSite; twin: VisionSite | null }[]
    depth: number[]
    off: number
    stage: string
    frame: number
    duration: number
    height: number
    progress: number
  } | null
  early?: boolean
  form?: Recording[] | null
  aerial: AerialAttack | null
  ultimateRecording?: UltimateRecording | null
  brokenRead?: Pattern
}
export type Morrow = Fighter & { mind: Mind }
export type Challenger = Fighter & {
  queue: (import('../../combat/runtime.ts').Queue & { lane?: number }) | null
  action: (Action & Partial<Skill>) | null
}
export type Duel = {
  events: DuelEvent[]
  unit(id: 'p1'): Challenger
  unit(id: 'morrow'): Morrow
  unit(id: string): ReturnType<Battle['unit']>
  rules: Battle['rules'] & { tier: Tier; ring: number }
} & Battle

// Aerial launch, glass fracture and the final sequence are mutually timed phases.
export interface AerialAttack extends AerialWindow {
  mark: PlanarPoint & { radius: number }
  launch: number
  draw: number
  burnAt: number
  land: number
  nightmare: boolean
  end: number
  from: Position
  knight: PlanarPoint
  origin: PlanarPoint
  yaw: number
  right: PlanarPoint
  pads: (PlanarPoint & { radius: number })[]
  burned: number
  landed: number
  missed: boolean
  vx: number
  vz: number
  reversed: boolean
  hit: boolean
  dive: number
  surface: number
  weapon: Weapon
  traversal: import('./crossing.ts').TravelClips
  impactY?: number
}
export interface Split {
  stage: keyof Split['times']
  frame: number
  progress: number
  locked: boolean
  lastX: number
  lastZ: number
  drift: number
  origin: PlanarPoint
  yaw: number
  real: number
  bait: number
  lead: number
  times: { vanish: number; rise: number; read: number; commit: number; strike: number }
  points: SplitPoint[]
}
export interface Decision {
  exit: Heading
  locked: boolean
  fade: number
  steps: number
  passed: boolean
  moves: Recording[]
  stage: string
  since: number
  progress: number
  caught?: boolean
  origin?: PlanarPoint
  moved?: boolean
}
export interface Beat {
  lane: Lane & { yaw: number; travel: number }
  side: number
  resolved?: 'down' | 'evaded' | 'hurt' | 'cleared' | 'parried'
  index: number
  move: Recording
  pane: number
  broken: boolean
  show: number
  lock: number
  at: number
  until: number
  angle: number
  next: number
  pulse: number
  trap: boolean
}
export interface Finale {
  start: number
  fade: number
  round: number
  beats: Pattern[]
  next: number
  guardAt: number
  lastGuard: number
  parries: number
  missed: number
  temporary?: boolean
  check?: number
}
export interface Finish {
  leadYaw: number
  outYaw: number
  from: PlanarPoint
  to: PlanarPoint
  lip: PlanarPoint
  caught: Position
  floor: PlanarPoint
  riseAt: number
  socket: PlanarPoint
  base: PlanarPoint
  release: number
  launchYaw: number
  follow: PlanarPoint
  sinceRelease: number
  rest: PlanarPoint
  ghost: Position | null
  radius: number
  entry: MirrorSite
  exit: MirrorSite
  take: string
  yaw: number
  mark: Position
  origin: PlanarPoint
  reach: number
  locked: boolean
  feint: boolean
  samples: PlanarPoint[] | null
  spacing: number
  prepare: number
  contact: number
  lead: number
  rush: number
  reversed: boolean
  perfect: boolean
  steer: number
  stage: string
  frame: number
  frames: number
  progress: number
  miss: 'slide' | 'pivot'
  rise: 'rise' | 'roll'
  start: PlanarPoint & { y?: number }
  dodge?: string
}
export interface DuelEvent extends CombatEvent {
  angle?: number
  copies?: PlanarPoint[]
  fracturedPane?: number
  reason?: string
  attackKey?: string | null
  plan?: string
  reply?: string
  step?: number
  pan?: number
  note?: number
  stolen?: boolean
  lane?: number
  cue?: string
  pane?: number
  move?: Pattern | string
  impactScale?: number
  _placed?: boolean
  lunge?: boolean
  fullLunge?: boolean
  native?: string | null
  heavy?: boolean
  airPursuit?: string | null
  slam?: boolean
  mirrorExit?: boolean
  comboRole?: string | null
  castSerial?: number | null
  flank?: boolean
  perfect?: boolean
  airExtended?: boolean
  warnKind?: string | null
  reach?: number
  halfAngle?: number
  outcome?: string | null
  site?: PlanarPoint & {
    pane?: number
    y?: number
    yaw?: number
    mirrorLand?: boolean
    mirrorBurst?: boolean
    exitPane?: number
  }
  side?: number
  reversed?: boolean
  mirrorLand?: boolean
  height?: number
  inversion?: Tier
  hybrid?: boolean
  count?: number
  marks?: number
  finisher?: boolean
  hand?: string
  foot?: string
}

export interface Threat extends PlanarPoint {
  start: number
  area: boolean
  ranged: boolean
  range: number
  eta: number
  heavy: boolean
  recent: boolean
  age: number
  air: boolean
  index: number
  charged?: boolean
  id: string
  yaw: number
  hit?: boolean
  slash?: boolean
}

export interface Solution {
  seen: number
  counts: Record<string, number>
  punishes: number
  streakReply: string | null
  streak: number
  baseContactTicks: number
  abandoned: Record<string, { until: number; fails: number }>
  lastTick: number
  decayTick: number
}
export interface Lane extends PlanarPoint {
  pane: number
  endX: number
  endZ: number
  width: number
  yaw: number
  at?: number
  lock?: number
  broken?: boolean
}
export type EchoBlade = NonNullable<ReturnType<typeof import('./pursuit.js').vk>> & Heading
export type TimedLane = Lane & { at: number; lock: number; broken: boolean }
export interface Blades {
  time: number
  frame: number
  lock: number
  end: number
  landed: boolean
  theft: Theft | null
  lanes: TimedLane[]
  echo: EchoBlade | null
}
export interface Theft extends PlanarPoint {
  impact?: number
  pane: number
  site: Heading & { pane: number }
  move: Recording
  delay: number
  beats: number
  landed: number
  index: number
  next: number
  radius: number
  lock: number
  at: number
  broken: boolean
  until: number
}
export type VisualPose = Position & { yaw: number; displayYaw?: number }
export type Actor = import('../../combat/runtime.ts').Pose & {
  chest?: Position
  fullBodyAccent?: boolean
  rival?: boolean
  previewTarget?: boolean
  bladeFloor?: number
  footwork?: (import('../../skills/combat.ts').Footwork & { phase: number }) | null
  base?: Position
  tip?: Position
  weapon?: Weapon
  secondary?: Weapon | null
  displayYaw?: number
  echo?: boolean
}
// The subclass attaches a fighter before the first sync. Its event stream also
// carries the telegraphs and voice cues produced by the duel.
type FighterView = InstanceType<typeof import('../../combat/damage.js').FighterPresentation>
export type DuelViewBase = Omit<FighterView, 'events' | 'hero'> & {
  arrived?: boolean
  dangers?: typeof import('./readout.js').dangers
  hero: import('../../combat/runtime.ts').HeroPose
  events: DuelEvent[]
  observeDialogue?: (view: BattleView, events: DuelEvent[]) => void
  observePlaytest?: (input: import('../../../types/combat.ts').FrameInput) => void
}
export type BattleView = InstanceType<typeof import('./battle.js').rs>
export type EventFrame = { hero?: Actor; events: DuelEvent[] }

export type Ranked = Omit<Candidate, 'score' | 'attackKey'> & {
  move: Pattern | null
  score: number | null
  attackKey: string | null
}
export interface MoveTiming {
  clip: string
  range?: number
  support?: boolean | string
  steps?: readonly number[]
  hits: readonly { at: number; power: number; range?: number; kind?: string }[]
  controls?: { taps?: number }
  skill: { style?: string; ranged?: boolean; shots?: readonly number[]; charge?: number; pauses?: readonly number[] }
  air?: MoveTiming
}
export interface TimingWindow {
  move: MoveTiming
  range: number
}
export interface CastOptions {
  leadAim?: number
  decision?: Choice | null
  source?: string
  reason?: string
  tickOffset?: number
  role?: string
}

export interface FootworkReply {
  ward: boolean
  met: boolean
  counter?: Pattern | null
  blocked: boolean
  adapt?: string
}
export interface SensedThreat extends Heading {
  start: number
  weapon?: Weapon
  id: string
  age: number
  eta: number
  index: number
  recent: boolean
  ranged: boolean
  heavy: boolean
  area: boolean
  charged?: boolean
  range: number
  air: boolean
}
export interface HitOption {
  move: Recording
  reach: number
  heavy?: boolean
  weapon: Weapon
  id: string
}

// Phase handlers run only after their matching attack or telegraph has been installed.
export interface FootworkFields {
  adapt?: string
  area?: boolean
  press?: boolean
  blocked?: boolean
  fullStride?: boolean
  line?: number
  retreatDrive?: number
  adaptSlip?: boolean
  avoid?: number
  combo?: string
  mindgame?: string
  arena?: string
}
export type Step = NonNullable<ReturnType<typeof import('./motion-library.js').Sa>> & FootworkFields
export type Ward = ReturnType<typeof import('./arrival-effects.js').au> & FootworkFields
export type Footwork = (Step & Partial<Ward>) | (Ward & Partial<Step>)
export type ActiveWarning = WarningArc & { reach: number; locked: boolean; progress: number }
export type ActiveFragment = Mind & { cast: Cast & { move: Recording }; fragment: NonNullable<Mind['fragment']> }
export type Armed = Pattern & { at: number; reach: number }

export interface MirrorSite extends Heading {
  pane: number
}
export interface VisionSite extends Heading {
  id: number
}

export interface Decoy extends Position {
  pane: number
  stage: string
  tell: string
  origin: Position
  target: Position
  yaw: number
  clip: string
  time: number
  opacity: number
  start: number
  frame: number
  duration: number
  progress: number
  aborted: boolean
  abortReason: string | null
  abortTicks: number
}
interface PendingRead {
  readyTick: number
  attackKey: string
  reply: string
  landed: boolean
  contactTicks: number
  resolvedClock: number
  punishWatchEnd: number
  punishLogged: boolean
  applied: boolean
}
interface RecentRead {
  tick: number
  resolvedClock: number
  attackKey: string
  reply: string
  contactTicks: number
  punished: boolean
}
export interface SplitPoint extends Position {
  move: number
  halfWidth: number
  yaw: number
  spent: boolean
  time: number
  trail: number
  clip: string
  startX: number
  startZ: number
  targetDistance: number
  length: number
}

export type Input = import('../../../types/combat.ts').FrameInput | null
export type TravelWeapon = Omit<import('../../../types/boundaries.ts').WeaponPlan, 'moves'> & {
  stock: Record<string, string>
  traversal?: Partial<import('./crossing.ts').TravelClips>
  moves: ReadonlyMap<string, { data?: { clip?: string } }>
}

// Fields are set by the corresponding branch before the timed response is evaluated.
export type ScheduledFeint = Feint &
  Required<Pick<Feint, 'duration' | 'panicTick' | 'guardFirst' | 'startGap' | 'gapStartClock'>>
export interface PredictionContext {
  ring: number
  gap: number
  toPlayer: number
  px: number
  pz: number
  charges: number
  punishes: number
  baseContactTicks: number
  playerRange: number
}
export interface PredictionReport {
  tick: number
  attackKey: string
  targetReply: string
  evidenceCount: number
  confidence: number
  budgetUsed: number
  budgetCap: number
  chosenPlan: string
  chosenScore: number
  runnerUpPlan: string | null
  runnerUpScore: number | null
  factors: Record<'damage' | 'safety' | 'position' | 'cost' | 'recovery' | 'counterRisk', number>
  candidates: { id: string; total: number }[]
}
