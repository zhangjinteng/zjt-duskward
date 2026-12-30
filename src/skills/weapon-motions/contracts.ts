/**
 * 武器编排在预览、实战和图标工具之间共享的最小接口。
 * 所有时间以秒为单位。hits 为发力时刻，contacts 可因弹道延后。
 * 导出仅用于静态检查，不参与游戏初始化。
 */
import type { PoseActor } from '../../animation/idle.ts'
import type { StrikeCue } from '../../combat/actions.ts'

export type Vector = InstanceType<typeof import('../../vendor/three-webgl.js').Ic>
export type RGB = readonly [red: number, green: number, blue: number]
export type Palette = { tint: RGB; accent: RGB }
export type Socket = 'tip' | 'shield'
export type Frame = Record<Socket | 'root' | 'chest' | 'base' | 'up' | 'forward' | 'normal', Vector>
export interface Track { sample(time: number, output?: Frame): Frame }
// 只有 begin 绑定轨迹后才可发出武器笔触。这里收窄随包渲染器的通用采样方法。
type PreviewRenderer = InstanceType<typeof import('../../effects/brush-strokes.js').i>
interface ActiveFrame {
  fields?: { pressure?(origin: Vector, age: number, strength: number): void }
  current: Frame
  track: Track
  t: number
  reduced: boolean
  target?: Vector
  v(x?: number, y?: number, z?: number): Vector
  offset(origin: Vector, axis: Vector, distance: number): Vector
  floor(position: Vector, elevation?: number): Vector
  point(time: number, socket: keyof Frame, output?: Vector): Vector
  at(time: number): Frame
  line(start: Vector, end: Vector, width: number, color: RGB, power: number): void
  glint(point: Vector, radius: number, color: RGB, power: number): void
  flash(point: Vector, time: number, radius: number, color: RGB): void
  illuminate(point: Vector, color: RGB, intensity: number): void
  burst(point: Vector, age: number, color: RGB, count: number, speed: number, options?: {
    axis?: Vector
    spread?: number
    lift?: number
    gravity?: number
    life?: number
    size?: number
    seed?: number
  }): void
}
export type Fx = Omit<PreviewRenderer, keyof ActiveFrame> & ActiveFrame
export type Curve = (position: Vector, progress: number) => void
export type Ribbon = (outer: Vector, inner: Vector, progress: number, sine: number) => void
export type Strip = (point: Vector, normal: Vector, progress: number) => void
export type Profile = readonly (readonly [height: number, radius: number, strength?: number])[]

export interface Brush extends Palette {
  fx: Fx
  power: number
  size: number
  basis?: Vector
}
export interface Contact extends Brush {
  point: Vector
  frame: Frame
  forward: Vector
  side: Vector
  age: number
  index: number
  last: boolean
  time: number
}
export interface Slash extends Contact {
  swing: Vector
  hand: Socket
  windup: number
  charge: number
  progress: number
}
export interface Melee extends Contact {
  clip: string
  socket: Socket
  velocity: Vector
  wind: number
  ground: Vector
  phase: number
  hand: 1 | -1
}
export type Eruption = Brush & Pick<Contact,"point"|"age"|"forward"|"side">
export type DrawSlash = (contact: Slash) => void
export type DrawMelee = (contact: Melee) => void
export type Slashes = Palette & { signature: DrawSlash; beats: DrawSlash[] }
export type Gestures = Palette & { gesture: DrawMelee; beats: DrawMelee[]; cast?: Cast }

export interface Preview {
  actors: Actor[]
  hero: Actor
  focusHeight(time: number): number
  clock: number
  clip: { seconds: number }
  charge?: number
}
export interface Showcase extends Palette {
  hits: number[]
  view: Camera
  createPerformance(): (state: Preview, preview: boolean, targets: boolean) => void
  focus(time: number): { distance: number; center: { x: number; y: number; z: number } }
  draw(fx: Fx): void
}
export interface Target { beats: number[]; lift: number; push: number; delay?: number; offset?: number }
export type Spawn = (track: Track, motion: AimedMotion) => (state: Preview, preview: boolean) => void
export interface Camera {
  turn: number
  pitch: number
  distance: number
  lead: number
  center?: Focus['center']
  fitHero?: boolean
}
export interface Kit extends Partial<Palette>, Partial<Camera> {
  dual?: boolean
  fists?: boolean
  shielded?: boolean
  offhand?: readonly number[]
  source?: string
  cuts?: readonly string[]
  reach?: number
  weight?: number
  crossWidth?: number
  aimContact?(point: Vector, target: Vector, index: number): void
  impact?(fx: Fx, contact: Vector, axis: Vector, frame: Frame, age: number, kit: Kit & Palette, power: number, index: number, style: string): void
}

interface Bolt extends Palette {
  fx: Fx
  point: Vector
  frame: Frame
  age: number
  index: number
  last: boolean
  skill: AimedMotion
  origin: Vector
  axis: Vector
}
export interface Impact extends Bolt { size: number; fade: number; bloom: number }
export interface Flight extends Bolt {
  scale: number
  side: Vector
  vertical: Vector
  direction: Vector
  flight: number
}
export interface Trail extends Partial<Palette> {
  arc?: number
  bend?: number
  twist?: number
  phase?: number
  width?: number
  radius?: number
  delay?: number
  linger?: number
  origin?: Vector
  end?: Vector
}
export type Aim = (target: Vector, index: number) => Vector
export type Cast = (fx: Fx, charge: number, motion: AimedMotion) => void
export type HitEffect = (fx: Fx, point: Vector, frame: Frame, age: number, index: number, scale: number, motion: AimedMotion) => void
export type Firing = Pick<SourceMotion, 'reaction' | 'tint' | 'accent'> & { aim: Aim; projectile: HitEffect }
export type Explosion = Palette & { cast: Cast; impact: HitEffect }
export type Point = readonly [x: number, y: number, z: number]
export interface Round {
  fire: number
  land: number
  hand: Socket
  barrel: number | null
  hit: number
  point: Point
  kind: string
  target: number
  weight: number
}

export interface Reaction {
  clip: ReactionClip
  weight: number
  time?: number
  from?: Reaction | null
  airClip?: ReactionClip
  planted?: boolean
  airborne?: number
}
export type HitResponse = (
  actor: Actor, reaction: Reaction, clips: ReactionClips,
  index: number, age: number, strength: number, side: number,
) => void
export interface SourceMotion extends Partial<Palette> {
  weapon?: string
  aimAtTarget?: boolean
  diveAtShoulder?: boolean
  voice?: Voice
  lens?(time: number): { turn: number; pitch: number; zoom: number }
  keepTargets?: boolean
  bareTargets?: boolean
  followupTrace?(shot: Flight, trail: Trail): void
  hitResponse?: HitResponse
  soundLayers?(skill: Motion): Timing[]
  recording?(skill: AimedMotion): Timing[] | Section
  focus?(time: number, preview: Preview, angle: number): Partial<Focus>
  clip: string
  label: string
  hits: readonly number[]
  contacts?: readonly number[]
  shots?: readonly number[]
  offhand?: readonly number[]
  charge?: number
  approachDistance?: number
  chargeAt?: Socket
  style?: string
  strikes?: readonly string[]
  effect?: Slashes
  view?: Camera
  reaction?: { lift?: number; push?: number; anchor?: string }
  icon?: string
  targetAnchors?: readonly string[]
  targetTimes?: readonly number[]
  blockTimes?: readonly number[]
  landingTimes?: readonly number[]
  impactTimes?: readonly number[]
  pauses?: readonly number[]
  finisher?: boolean
  overhead?: boolean
  targetLead?: number
  loopSeconds?: number
  spawnTargets?: Spawn
  follow?: (fx: Fx, arrow: Arrow) => void
  draw?: (fx: Fx, charge?: number) => void
  cast?: Cast
  impact?: HitEffect
  projectile?: HitEffect
  aim?: Aim
}
export interface Motion extends SourceMotion {
  order: number
  draw: (fx: Fx, charge?: number) => void
  beats?: readonly string[]
  drawShot?(fx: Fx, index: number): void
  handAt?(track: Track, index: number): number
  ranged?: boolean
  impactPoint?: (track: Track, index: number) => Vector
  rounds?: Round[]
  createCombatLayer?: (renderer: Fx) => Layer
  tapCount?: number
  hitStops?: number[]
}
export type AimedMotion = Motion & Palette & {
  contacts: readonly number[]
  impactPoint(track: Track, index: number): Vector
}
/** 枪手弹道由命中表和弹道生成器配对生成。枪口名只可能为左右两手。 */
export type GunMotion = AimedMotion & {
  aim: Aim
  cast: Cast
  impact: HitEffect
  targetAnchors?: readonly Socket[]
}
export interface Timing {
  at: number
  name: string
  offset: number
  gate?: number
  level: number
  rate: number
  pan: number
  impact?: boolean
  follow?: number
  atmosphere?: boolean
  beat?: number
  contact?: boolean
  sync?: boolean
  fallback?: string
  recorded?: boolean
  combat?: Partial<Timing>
}
export interface Voice {
  pitch: number
  edge: string
  hit: string
  swing: string
  shot?: string
  pattern?: (clip: string) => { cues: [number, string, number, number?, number?][]; contacts: string[] } | undefined
}
export interface Score { last?: number; cues: Timing[]; pitch?: number; charge?: number }
export type Playback =
  | { from: number; to: number; time: number; section: number; contact?: never }
  | { contact: number; time: number }
export type PlayRange = {section: number; from: number; to: number}
export type CueSink = { play(cue: Partial<Timing> & {name:string;level:number},  delay?: number): void }
export type Emit = { emit(name: 'skillAudio', actor: import("../../../types/index.ts").LiveUnit, x: number, y: number, z: number, event: Playback & { technique: string }): void }
export type Advance = (battle: Emit, actor: import("../../../types/index.ts").LiveUnit, cursor: { section?: number; cursor?: number; next?: number }, time: number) => void
export interface Section { cues: Timing[]; last?: number }
export type SoundPart = (at:number, source:string, sample:number, level:number, rate:number, pan:number, options?:Partial<Timing>) => void
export interface AudioPlan {
  swings?: ((voice: SwingVoice, alternate?: SwingVoice) => {score: {cues: Timing[]}})
    | ((voice: { strike: PlayImpact }) => {score: {cues: Timing[]}})
    | ((voice?: { punch: PlayImpact }) => {score: {cues: Timing[]}})
  clip: string
  score: Score
  advance: Advance
  play(sink: CueSink, event: Playback | PlayRange): void
}
export type AudioFactory = (motion: Motion, voice: Voice, steps?: readonly number[]) => AudioPlan
export interface Description { role: string; cooldown: number; description: string; range?: number }
export interface Catalog {
  details: Record<string, Description>
  voice: Voice
  skills: readonly Motion[]
  audio?: AudioFactory
}
export type PathLayer = { paths: [fill: string, path: string, stroke?: string, width?: number][] }
export type IconLayer = [part: string | PathLayer, x: number, y: number, scale?: number, angle?: number, flip?: number]
export type IconTable = Record<string, [palette: string, ...layers: IconLayer[]]>
export interface IllustratedCatalog extends Catalog { icons: IconTable }
export interface Tuning {
  spacing?: number
  ranged?: boolean
  comboBonus?: number
  height?(time: number): number
  antiAir?: boolean
  releasesBlades?: boolean
  launch?: boolean
  retreat?: number
  protection?: { easy: number; hard: number }
  duration?: number
  poseHeight?(time: number): number
  name?: string
  role?: string
  description?: string
  cooldown?: number
  sourceClip?: string
  steps?: readonly number[]
  approach?: number
  pursue?: number
  strafe?: number
  lift?: number
  range?: number
  strain?: number
  redraw?: number
  strafeUntil?: number
  landAt?: number
  fullBody?: boolean
  planted?: readonly number[]
  support?: 'guard' | 'heal' | 'power' | 'haste' | 'challenge' | 'cover'
  air?: Attack
}
export interface Attack extends Tuning {
  skill: Motion
  voice: Voice
  audio: AudioPlan
  sidestep: number
  clip: string
  hits: (StrikeCue & { hand?: 'left' | 'right'; overhead?: boolean; hitStop?: number })[]
}
export interface Technique extends Attack {
  id: string
  name: string
  role: string
  cooldown: number
}
export type BuildAttack = (suffix: string, powers: readonly number[], tuning?: Tuning) => Attack
export type BuildTechnique = (suffix: string, powers: readonly number[], tuning?: Tuning) => Technique
export interface Hit {
  kind: string
  armor?: number
  damage?: number
  impactPower?: number
  index: number
  hand?: 'left' | 'right'
  finisher?: boolean
  overhead?: boolean
}
export interface Feedback { travel?: { x:number; y:number; z:number }; weight: number; side: 1 | -1; armored: boolean; kick: number; overhead: boolean }

export interface Actor extends PoseActor {
  weapon?: string
  motionPreview?: boolean
  previewTarget?: boolean
  impactTime?: number
  hitYaw?: number
  impactPose?: Reaction | null
  displayYaw?: number
  tumbling?: boolean
  anchorToCaster?: boolean
}
export interface Finale extends Brush {
  skill: Pick<Motion,"hits" | "contacts" | "landingTimes" | "offhand">
  frame: Frame
  point: Vector
  ground: Vector
  end: number
  age: number
}
export interface WeaponEvent extends Omit<Hit,'index'> {
  index?: number
  weapon?: string
  actor?: PoseActor & { weapon?: string; previewClip?: { effect?: { skill?: Motion; hands?: (1 | -1)[]; contactTravel?: Vector[] } } }
  impact?: Feedback | null
  crown?: number | null
  fusion?: boolean
  skill?: string
  technique?: string
  perfect?: boolean
}
export type PlayImpact = (sink: CueSink, sound: Pick<Timing,'level'|'name'> & Partial<Timing>, event: WeaponEvent & { impact: Feedback }) => void
export interface ImpactTrack {
  score: { cues: { name: string }[] }
  play(sink: CueSink, event: WeaponEvent): void
}
export interface GunnerLoadout {
  skills: { id: string; technique?: string; perfectStart?: number }[]
  paired?: boolean
}
export interface GunTrack {
  scores: { cues: Timing[]; pitch?: number; charge?: number }[]
  update(state: {
    weapon: string
    attack?: { id: string; start: number; release?: number } | null
    clock: number
    events: WeaponEvent[]
  }, sink: CueSink & { charge(pitch: number | null, level: number | null): void }): void
  covers(event: WeaponEvent): boolean
}

export interface Focus {
  distance: number
  lead: number
  center: { x: number; y: number; z: number }
}
export interface ThunderStrike extends Palette {
  draw(fx: Fx): void
  landingTimes: number[]
  hits: number[]
  contacts: number[]
  offhand: number[]
  spawnTargets(track: Track, skill: Motion, extra?: {
    combo?: { seconds: number; travel?: number[][] }
  }): (preview: Preview, reduced: boolean) => void
  focus(time: number, preview: Preview): Focus
  impactPoint(track: Track, index: number): Vector
}

export interface Shot extends Palette {
  origin: Vector
  axis: Vector
  side: Vector
  vertical: Vector
  scale: number
  index: number
}
export interface Arrow extends Palette {
  point: Vector
  side: Vector
  frame: Frame
  age: number
  duration: number
  time: number
  size: number
  index: number
  last: boolean
}
export type ArrowEffect = Palette & { projectile: HitEffect }
export interface BowFrame {
  fx: Fx
  forward: Vector
  right: Vector
  vertical: Vector
  reach: number
  lag: number
  fold: number
  stroke: number
  power: number
  center: Vector
  at(x: number, y: number, z: number): Vector
}
export interface Flash extends Palette {
  fx: Fx
  point: Vector
  age: number
  power: number
}

export interface StaffBolt extends Palette {
  fx: Fx
  point: Vector
  frame: Frame
  age: number
  index: number
  size: number
  skill: AimedMotion
  wind: number
  axis: Vector
  hand: Vector
  time: number
  flight: number
  power: number
  after: number
  last: boolean
}

export type ReactionClip = { seconds: number }
export type ReactionClips = Record<'left' | 'right' | 'high' | 'low' | 'air' | 'lift' | 'combo' | 'block', ReactionClip>
export type GuardBeat = { time: number; path: Vector; low: boolean; previous?: WeakMap<Actor, Reaction & {base:string}> }
export type GuardSkill = Pick<SourceMotion, 'blockTimes' | 'style' | 'contacts' | 'hits' | 'targetTimes' | 'impactTimes' | 'hitResponse'> & {
  markers?: readonly number[]
  details?: Description
  hitStops?: readonly number[]
  targetPoint?(track: Track, index: number): Vector
  impactPoint?(track: Track, index: number): Vector
  targetAnchors?: readonly (keyof Frame)[]
}
export type Perform = (preview: Preview, reduced: boolean, targets: boolean) => void
export interface SwingVoice {
  score: { cues: Timing[] }
  windup(cue: Timing): Timing | null
  play(sink: CueSink, event: WeaponEvent, clock: number): void
}

/** drawShot 只供按接触序号单独推进的飞行物使用。 */
export type ShotMotion = {
  contacts: readonly number[]
  drawShot(fx: PreviewRenderer, index: number): void
}
export type TrailMotion = Pick<SourceMotion, 'clip' | 'weapon' | 'charge' | 'chargeAt' | 'tint' | 'accent' | 'shots' | 'hits'> & {
  contacts: readonly number[]
  aimAtTarget?: boolean
  diveAtShoulder?: boolean
  ranged?: boolean
  landAtContact?: boolean
  aim?: Aim
  draw(fx: PreviewRenderer, power: number): void
}
export type PlayingShot = {
  [K in 'projectile' | 'projectileClip' | 'projectileTarget']-?: NonNullable<import('../../../types/index.ts').TrailActor[K]>
} & { projectileClip: { effect: { skill: ShotMotion; track: Track } } }
export type Layer = ReturnType<typeof import('../../effects/weapon-trails.js').createWeaponTrail>
export type LayerRenderer = PreviewRenderer & {
  target?: Vector | null
  fields?: ReturnType<typeof import('../../rendering/gpu-pipeline.js').l>['fields'] | null
}
export type Cinematic = {
  active: boolean
  time: number
  center?: import('../../../types/index.ts').PlanarPoint | null
  yaw?: number
  skill?: {draw(fx: PreviewRenderer):void} | null
}
