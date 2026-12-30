// Public game boundaries used directly by the reconstructed JavaScript.
// The input side describes what a function reads. Output types expose stable
// gameplay fields, without prescribing implementation-private properties.
import type { Weapon, SavedLoadout } from '../src/core/loadout.ts'
import type { Encounter, Result, Tier } from '../src/core/progress.ts'
import type { FrameRateMode, GraphicsPreset } from '../src/config/graphics.ts'
import type { Binding, KeyAction, KeyPair, Reserve, BossId } from './combat.ts'
import type { WeaponEvent, Feedback } from '../src/skills/weapon-motions/contracts.ts'
import type { Order, Skill, SkillPlan } from './skills.ts'

export interface BootElements {
  query: URLSearchParams
  scene: HTMLCanvasElement
  selection: HTMLElement
  overlay: HTMLElement
}

export interface BossCard {
  id: string
  title: string
  epithet: string
  name: string
  quote: string
  copy: string
  phases?: number
  surface?: 'plate' | 'hide' | 'glass'
  threats?: readonly string[]
  load?: () => Promise<
    typeof import('../src/bosses/warden.js') |
    typeof import('../src/bosses/lion.js') |
    typeof import('../src/bosses/morrow.js')
  >
}
export type BossEntry = Pick<BossCard, 'surface' | 'threats' | 'phases' | 'load'>
export interface SelectionParams {
  boss?: string
  tier?: string
  loadout?: SavedLoadout | null
  weapon?: string
}
export type Selection = {
  boss: BossCard & { id: BossId; load: NonNullable<BossCard['load']> }
  tier: Tier
  weapon: Weapon
}

export interface PlatformLink {
  capabilities: readonly string[]
  openLink(link: string): Promise<{ error?: string }>
}
export interface PlatformListener {
  listen(callback: (paused: boolean, sound: boolean) => void): () => void
}
export type SubmitScore = { ok: true; value: { state: string } } | { ok: false; error: string }
export interface HostPlatform extends PlatformLink {
  init(): Promise<void>
  onPause(callback: (paused: boolean) => void): void
  audio: { onHostMute(callback: (mute: boolean) => void): void }
  ready(): void | Promise<void>
  leaderboard(id: string): {
    submit(duration: number, data: { character: Weapon; mode: Tier; duration_ms: number }): Promise<SubmitScore>
  }
}
export interface SessionMetrics {
  reset(choice: Encounter): void
  playing(active: boolean): void
  finish(won: boolean): void
  leave(): void
}
export type AudioChannel = 'voices' | 'music' | 'effects'
export type MixChannel = AudioChannel | 'volume'
export interface VoiceMixer {
  readonly speech: boolean
  readonly volume: number
  level(channel: MixChannel): number
  enabled(channel: MixChannel): boolean
  toggle(channel: MixChannel): void
  setLevel(channel: MixChannel, value: number): void
}
export interface MixerOutput {
  readonly speech: boolean
  readonly volume: number
  setLevels(levels: Record<AudioChannel, number>): void
  toggleVoices(): void
  setVolume(volume: number, options: { persist: boolean }): void
}
export interface AudioSettings extends VoiceMixer {
  readonly sound: boolean
  toggleSound(): void
  toggleVoices(): void
  setVolume(volume: number): void
  attach(output: MixerOutput | null): void
}

export interface GraphicsSettings {
  readonly value: GraphicsPreset
  readonly frameRate: FrameRateMode
  select(value: GraphicsPreset): void
  selectFrameRate(rate: FrameRateMode): void
}

export type GamepadFamily = 'xbox' | 'standard' | 'nintendo' | 'playstation'
export interface BindingDraft {
  readonly actions: readonly KeyAction[]
  reset(): void
  cancel(): void
  save(): void
}
export interface KeyBindings extends BindingDraft {
  keysFor(action: string): KeyPair
  actionFor(key: string): KeyAction | undefined
  assign(action: string, slot: 0 | 1, key: string | null): boolean
}
export type PadAction = KeyAction | 'settings' | 'zoomIn' | 'zoomOut'
export interface PadBindings extends BindingDraft {
  readonly storageKey: string
  readonly deadzone: number
  readonly sensitivity: number
  readonly vibration: boolean
  chordFor(action: string): number | null | undefined
  ownerOf(mask: number): KeyAction | undefined
  actionFor(button: number, held: number): PadAction | undefined
  labelFor(action: string, family?: GamepadFamily): string
  assign(action: string, mask: number | null): boolean
  setPreference(key: 'deadzone' | 'sensitivity', value: number): boolean
  setPreference(key: 'vibration', value: boolean): boolean
  reload(): void
}

export interface SkillIcon {
  weapon: Weapon
  id: string
  binding?: Binding | Reserve
  index?: number
  artSlot?: Binding
  artIndex?: number
  fusion?: boolean
  classic?: boolean
  technique?: string
  labClip?: string
  icon?: string | null
  iconUrl?: string
  emblem?: string
  accent?: Weapon
  sheet?: string
}
export type ArtResult = {
  url: string
  size: 'cover' | ''
  position: string
  overlay: string | null
  accent: Weapon | null | undefined
}
export type AirSkill = {
  name?: string
  description?: string
  labClip?: string
  iconUrl?: string
}
export interface Finisher {
  name: string
  description: string
  role: string
  maxMarks: number
  markDuration: number
  sheet?: string
  emblem?: string
  accent?: Weapon
}
export type SkillTiming = { easy: number; hard: number; nightmare?: number }
export type SkillLink = { id: string; text: string }
export type ChainWindow = { at: number; into: readonly string[]; until?: number; volley?: boolean }
export type BookSkill = Skill & Partial<SkillIcon> & {
  shared?: boolean
  reserve?: boolean
  pairedDescription?: string
  inputSlot?: Binding
  links?: Partial<Record<Weapon, SkillLink>> | ChainWindow
  combo?: SkillLink
  airSkill?: AirSkill
  protection?: SkillTiming
  protectionStart?: number
  protectionDuration?: number
  redraw?: number
  parry?: SkillTiming
  charges?: number
  taps?: number
  opens?: number | ((action: { next: number }) => boolean)
  closes?: number
  perfect?: number
  rotation?: number
  perfectStart?: number
  perfectEnd?: number
  limit?: number
  markDuration?: number
  maxMarks?: number
}
export type BookPlan = SkillPlan & { readonly skills: readonly BookSkill[]; readonly ultimate: SkillPlan['ultimate'] & {clip?: string} }
export type BookPreview = Pick<BookPlan, 'id' | 'skills'>
export type PreviewSkill = BookSkill & SkillIcon & { aerial?: boolean }
export type DisplaySkill = PreviewSkill & { index: number; binding: Binding; fusion: boolean }
export type SecondarySkill = Omit<DisplaySkill, 'id'> & { id: Binding | Reserve; secondary?: true }
export type DemoStep = Omit<DisplaySkill, 'binding'> & {
  at: number
  hold?: number
  binding: Binding | Reserve
  artSlot: Binding
}
export type BuildOrder = { order: Order; classic: boolean }
export type SkillDescription = {
  name: string
  category: string
  tone: Weapon | 'paired'
  description: string
  facts: [label: string, value: string][]
}
export type Threats = Readonly<Record<string, {
  name: string
  clearance?: number | boolean
  parry?: boolean
  safeInside?: boolean
}>>

export interface WarmMesh {
  visible: boolean
  isGroup?: false
  isInstancedMesh?: boolean
  count?: number
  frustumCulled: boolean
  material: { isMaterial?: boolean; isNodeMaterial?: boolean }
  geometry: {
    drawRange: { count: number }
    isInstancedBufferGeometry?: boolean
    instanceCount?: number
    boundingSphere: object | null
  }
  boundingSphere?: object | null
}
export type WarmNode = WarmMesh | { visible: boolean; isGroup: true; isInstancedMesh?: false; count?: never; children: WarmMesh[] }
export interface DisposableScene {
  dispose(): void
  disposeTargets?(): void
  renderer: { dispose(): void }
}
export type Position = { x: number; y: number; z: number }
export type ClothPose = Position & {
  yaw: number
  displayYaw?: number
  hips: Position
  leftKnee: Position
  rightKnee: Position
  leftFoot: Position
  rightFoot: Position
}
export type GpuSample = { gpu?: number | null }

export interface ControllerHost {
  layout: Pick<PadBindings, 'deadzone' | 'sensitivity' | 'vibration'>
  onChange?(family: GamepadFamily | null): void
  onCancel?(): void
  onDisconnect?(): void
  blockReconnect?: boolean
  browser?: Pick<Window, 'window' | 'document' | 'navigator' | 'addEventListener'>
}
export interface GamepadInput {
  family: GamepadFamily
  dt: number
  buttons: number
  modifiers: number
  pressed: number[]
  released: number[]
  x: number
  y: number
  look: number
  dx: number
  dy: number
  zoom: number
}
export interface WeaponBlueprint {
  id: Weapon
  name: string
  ranged?: boolean
  speed: number
  range: number
  moves: Record<import('../src/characters/solo-contracts.ts').Slot, import('../src/characters/solo-contracts.ts').MenuAction>
  impact?: WeaponPlan['impact']
  impactAudio?: import('./platform.ts').SoundWeapon['impactAudio']
  frameUltimate?(frame: { hero: Position; boss: Position; trinity?: { t: number; technique?: string } }, yaw: number, radius: number): number
}

export type SampleMap = Map<string, Promise<AudioBuffer | void>>
export interface SampleConsumer {
  ctx?: AudioContext
  limiter?: DynamicsCompressorNode
  samples: SampleMap
  loadsClip(id: string): boolean
  filesFor(id: string): Iterable<string>
}
export interface ClipOverride {
  file: string
  clips: readonly string[]
  idle?: string
  standalone?: boolean
  requiresGrips?: boolean
}

export type BackendRenderer =
  | import('three/webgpu').WebGPURenderer
  | (import('three').WebGLRenderer & { isWebGPURenderer?: false })
export interface ProfileGraphics {
  scene?: string
  renderer?: BackendRenderer
  preset: GraphicsPreset
  level: number
  gpuMs?: number | null
  tier: { pixels: number }
  readTargets?(): object
}
export interface RenderSample extends GpuSample {
  width: number
  height: number
  level: number | null
  calls: number | null
  triangles: number | null
  geometries: number | null
  textures: number | null
  programs: number | null
  rendererBytes?: number
}
export interface TargetSample {
  frame: number
  frames: number
  level: number | null
  preset: GraphicsPreset
  canvas: [number, number]
  requested: { pixels: number }
}

// Reference the shipped constructor by its existing alias instead of expanding
// the entire WebGPU renderer class for each exported scene.
export type GpuRenderer = InstanceType<typeof import('../src/vendor/three-webgpu.js').Xa>
export type DeviceLost = (reason: Error | { message: string }) => void
export type GpuDevice = GPUDevice
export interface GpuSession {
  device: GpuDevice
  renderer: GpuRenderer
  detach(): void
}

export interface MovementSet {
  gait: { tracks: readonly { clip: string; seconds: number }[]; sprint: number; upper: Set<string> }
  air: Set<string>
  fall: { clip: string; hold?: number }
  squaresUp: boolean
}
export type WeaponFeedback = Feedback & { hold?: number; travel?: Readonly<Position> }
export type WeaponPlan = BookPlan & {
  motion: MovementSet
  afterImages: boolean
  impact?(event: WeaponEvent): WeaponFeedback | null
}
export interface CombatRegistry {
  weapons: Map<Weapon, WeaponPlan>
  pairing: {
    ultimate: BookPlan['ultimate']
    marks: { max: number; duration: number }
    flight: BookPlan['flight'] & { bend: number }
    duos: typeof import('../src/config/paired-combos.js').pairedCombos
  }
  bosses: Map<string, { id: string; name: string; idle: string; delay: number }>
}
export type LookState = ReturnType<typeof import('../src/input/pointer.js').b>
export interface HudFighter {
  result?: string | null
  loadout: import('./platform.ts').GaugeLoadout
  weapon: Weapon
  secondary: Weapon | null
  hero: { hp: number; y: number }
  unit: { y: number; air: number; mobility?: import('../src/combat/mobility.ts').Mobility }
  energy: number
  heroHealth: number
  energyLimit: number
  clock: number
  marks: number
  canAirJump: boolean
  canSwap: boolean
  airSpent: boolean
  charging: boolean
  attack?: { id: string; aerial?: boolean } | null
  trinity?: { aerial?: boolean } | null
  cooldownsFor(weapon: Weapon): Record<string, number>
  lastUseFor(weapon: Weapon): Record<string, number>
  linkFor(action: string, weapon: Weapon): number
}
export type ReadSkill = () => { action: PreviewSkill; key?: string }
export type PreviewStep = DemoStep | (DisplaySkill & { hold?: number })
export interface ComboPreview {
  describe(element: HTMLElement, read: ReadSkill): void
  play(slot: Binding | null, button?: HTMLElement, air?: boolean): void
  stop(): void
}
export interface PreviewAudio {
  attach(mixer: SampleConsumer): void
  onPlayback(listener: (active: boolean) => void): () => void
  prepare(plan: BookPlan, bindings: readonly (Binding | Reserve)[], partner?: BookPlan | null): Promise<unknown> | undefined
  update(frame: CueFrame): void
  sync(): Promise<void | void[]> | undefined | null
  stop(): void
  dispose(): void
}
export type Platform = ReturnType<typeof import('../src/core/platform.js').createPlatform>
export type Settings = ReturnType<typeof import('../src/ui/settings-panel.js').createSettings>
export interface ClassChoice extends Encounter {
  boss: BossCard
  weapon: Weapon
}
export type Equipment = import('../src/core/loadout.ts').Loadout
export type ArmoryAction = (loadout: Equipment, edited: boolean, outfitAssets?: WardrobeCache) => void
export interface Armory {
  readonly active: boolean
  readonly weapon?: Weapon
  readonly voiceWeapon?: Weapon
  readonly skills?: readonly BookSkill[]
  readonly reserveSkills?: readonly BookSkill[]
  readonly loadout?: Equipment
  open(choice: ClassChoice, current: Equipment | null | undefined, callbacks: {
    equip?: ArmoryAction
    cancel?: ArmoryAction
    fight?: ArmoryAction | null
    predict?(loadout: Equipment): void
  }): void
}
export type RosterFight = ClassChoice & import('./rendering.ts').PlayableFight
export type WardrobeCache = import('../src/combat/warden-view.ts').OutfitCache
export interface SelectionMenu {
  choice: ClassChoice
  records: import('../src/core/progress.ts').Progress
  settings: Settings
  platform: Platform
  armory: Armory
  launch(fight: RosterFight, outfitAssets?: WardrobeCache): void
  music: ReturnType<typeof import('../src/audio/music.js').createMusic>
  predict?(fight: ClassChoice & {loadout?: Equipment | null}): void
}
export interface ResolutionController {
  readTargets?(): object
  disposeTargets?(): void
  readonly scene: import('./rendering.ts').GraphicsScene
  readonly preset: GraphicsPreset
  readonly frameRate: FrameRateMode
  readonly level: number
  readonly probing: boolean
  readonly tier: { pixels: number; shadow: number; samples?: number; bloom?: boolean; fxaa?: boolean }
  readonly renderer?: BackendRenderer
  readonly gpuMs: number | null
  connect(renderer: BackendRenderer, invalidate?: () => void, backend?: {
    name: string
    timer: ReturnType<typeof import('../src/rendering/gpu-timer.js').createGpuTimer> | import('./platform.ts').HighQualityTimer
  }): void
  setViewport(width: number, height: number): void
  reset(): void
  sample(): ResolutionController['tier'] | undefined
  begin(budgetMs?: number): void
  end(sample?: GpuSample | null): void
  dispose(): void
  startProbe(): void
  stopProbe(): void
}

// Shader graph values are Three nodes. Keep the UV node distinct from a CPU
// Vector2, and the writable lens uniforms distinct from their sampled colors.
export interface ImpactLens {
  well: import('three/webgpu').UniformNode<'vec4'>
  ring: import('three/webgpu').UniformNode<'vec4'>
  sample(texture: import('three/webgpu').TextureNode, uv?: import('three/webgpu').Node<'vec2'>): import('three/webgpu').Node<'vec4'>
  update(
    camera: import('three').PerspectiveCamera | null,
    impact: import('three').Vector4,
    age: number,
    center: import('three').Vector4 | null,
  ): void
}

export type ForestTexture = import('three').Texture<HTMLImageElement | ImageBitmap>
export type ForestExterior = Awaited<ReturnType<typeof import('../src/effects/instancing.js').e.textures>> & {
  uTime: { value: number }
  uNoise: { value: import('three').Texture }
  uHeight: { value: number }
  uQuakes: { value: import('three').Vector4[] }
}
export type ForestForeground = ForestExterior & { uReflections: { value: import('three').CubeTexture } }
export type ForestFloor = ForestForeground & {
  uStone: { value: import('three').Texture }
  uHero: { value: import('three').Vector3 }
  uBoss: { value: import('three').Vector3 }
}
export type TerrainHit = { x: number; y?: number; z: number; kind: string; technique?: string }
export interface TipRow {
  action: DisplaySkill
  key: string
  cooldown: string | null
  hold: string | null
  description: string
}

export interface ClassStage {
  readonly outfitAssets?: WardrobeCache
  play(
    plan: BookPlan,
    bindings: readonly (Binding | Reserve)[],
    audio: PreviewAudio,
    report: (binding: Binding | Reserve | null, index?: number) => void,
    intro?: Promise<void>,
    options?: { aerial: boolean; partner?: BookPlan },
  ): void
  stop(): void
  turn(direction: number): void
  pause(paused: boolean): void
  select(weapon: Weapon): void
  dispose(): void
}
export interface SkillPreview extends ComboPreview {
  readonly active: boolean
  readonly full: boolean
  refresh(): void
}
export type PreviewSequence = (
  combo: boolean,
  binding: Binding | null,
  selected: BookPlan,
) => { selected: BookPlan; partner?: BookPlan; steps?: DemoStep[] }

export interface RoundSummary extends Result {
  health: number
  record: ReturnType<import('../src/core/progress.ts').Progress['finish']>
  trial?: ReturnType<typeof import('../src/core/progress.ts').morrowTrial>
}
export interface RoundDetails {
  phase?: number
  locks?: { left: number; total: number }
}
export interface Overlay {
  loading(): (() => void) & { transfer(loaded: number, total: number): void }
  hide(): void
  initialFocus(paused: boolean): HTMLElement | null
  bind(actions: {
    pause(): void
    resume(): void
    retry(): void
    changeClass(): void
    advance?(tier: Tier): void
    waitlist?(trigger: HTMLElement): void
  }): void
  paused(time: number, health: number, best: import('../src/core/progress.ts').Score | null, details?: RoundDetails): void
  end(result: RoundSummary, details?: RoundDetails): void
  failed(error: unknown): void
}

export type CombatSession = {
  canvas: HTMLCanvasElement
  encounter: import('./platform.ts').MountedSession & Awaited<ReturnType<
    typeof import('../src/bosses/warden.js').createEncounter |
    typeof import('../src/bosses/lion.js').createEncounter |
    typeof import('../src/bosses/morrow.js').createEncounter
  >>
  choice: ClassChoice & { loadout: Equipment }
  records: SelectionMenu['records'] & { guestUntil?: number }
  platform: Platform
  settings: Settings
  overlay: Overlay
  armory: Armory
  profile?: (ReturnType<typeof import('../src/rendering/profiler.js').createProfile> & { gpuSample?: GpuSample }) | null
  music: SelectionMenu['music']
  measure?: SessionMetrics
  startPaused?: boolean
}

export interface MusicTrack {
  file: string
  gain: number
  src?: string
  onEnded?: () => void
  phrases?: readonly { file: string; at: readonly number[] }[]
}
export type PlayableTrack = MusicTrack | (Omit<MusicTrack, 'file' | 'src'> & { src:string; file?:never })
export interface TrackPlayer {
  select(track: PlayableTrack | null | undefined, interval?: number): void
  cancel(): void
  silence(options?: { rewind?: boolean }): void
  dispose(): void
  readonly active: boolean
  readonly starting: Promise<void> | undefined
}
export interface CueFrame {
  attack?: import('./platform.ts').SoundAction | null
  trinity?: import('./platform.ts').SoundTrinity | null
  result?: string | null
  hero: { clip: string; time: number }
  events: import('./platform.ts').TrackEvent[]
  clock: number
  weapon: Weapon
}
export type CueMixer = SampleConsumer & Pick<
  InstanceType<typeof import('../src/audio/mixer.js').AudioMixer>,
  'enabled' | 'audible' | 'ctx' | 'effects' | 'levels' | 'sampleFile' | 'update'
>
export interface CueLayer {
  reset(): void
  covers(event: WeaponEvent): boolean
  update(frame: CueFrame): void
}
export interface CombatAudio {
  prepare(plan: BookPlan, bindings?: readonly (Binding | Reserve)[], partner?: BookPlan | null): Promise<void[]> | undefined | null
  warm(): Promise<void[]> | undefined | null
  update(frame: CueFrame): void
  silence(): void
  stop(): void
  dispose(): void
}
export type TrailRenderer = InstanceType<typeof import('../src/effects/brush-strokes.js').i>
export type TrailCamera = Pick<import('three').Camera, 'position' | 'quaternion'>
export type TrailActor = Position & {
  time: number
  yaw: number
  displayYaw?: number
  aimPoint?: (Position & {kind?: string}) | null
  motionState?: { start?: number; aerial?: boolean; offset?: number; elapsed?: number; power?: number }
  projectile?: (Position & {time: number; index: number; yaw: number}) | null
  projectileTarget?: Position | null
  projectileClip?: {
    effect?: {
      skill: import('../src/skills/weapon-motions/contracts.ts').ShotMotion
      track: import('../src/skills/weapon-motions/contracts.ts').Track
    }
  } | null
  previewClip?: {
    seconds: number
    poseHeight?(time: number): number
    effect?: {
      skill: import('../src/skills/weapon-motions/contracts.ts').TrailMotion
      track: import('../src/skills/weapon-motions/contracts.ts').Track
      createCombatLayer?: typeof import('../src/effects/weapon-trails.js').createWeaponTrail
    }
  } | null
}
export type TrailContact = Position & Partial<Pick<import('./unit.ts').TrailEvent, 'index' | 'actor' | 'technique' | 'damage' | 'impactPower'>> & { kind: string }
export interface BeamScene {
  attack?: { id: string; start: number } | null
  trinity?: { hybrid?: boolean } | null
  events?: readonly TrailContact[]
  boss?: { chest?: Position }
}
export type BeamActor = Position & {
  weapon: Weapon
  visualWeapon?: Weapon
  yaw: number
  tip?: Position
  leftTip?: Position
  rightTip?: Position
}

export type * from './platform.ts'
