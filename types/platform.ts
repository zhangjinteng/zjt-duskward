/// <reference types="@webgpu/types" preserve="true" />
// IDs in the static game shell (index.html). Dynamic ids and elements inside
// replaceable panels keep their normal nullable DOM lookup signatures.
type ShellTags = {
  aside: 'skillPopover' | 'hud'
  b: 'best' | 'current'
  button:
    | 'changeClass'
    | 'classBack'
    | 'joinWaitlist'
    | 'fullscreen'
    | 'brief'
    | 'challenge'
    | 'prev'
    | 'next'
    | 'stopSkill'
    | 'turnLeft'
    | 'recenter'
    | 'turnRight'
    | 'reversePair'
    | 'prevClasses'
    | 'nextClasses'
    | 'groundSkills'
    | 'airSkills'
    | 'watchCombo'
    | 'editCombo'
    | 'equip'
    | 'equipFight'
    | 'playCombo'
    | 'resetCombo'
    | 'previewAir'
    | 'previewMove'
    | 'mainFinish'
    | 'altFinish'
    | 'cancelCombo'
    | 'applyCombo'
    | 'stopCombo'
    | 'pause'
    | 'raidWaitlist'
    | 'advance'
    | 'resume'
    | 'retry'
    | 'resultClass'
    | 'return'
    | 'waitlistDone'
    | 'closeGraphics'
    | 'closeSound'
    | 'soundEnabled'
    | 'musicEnabled'
    | 'effectsEnabled'
    | 'voices'
    | 'voiceSample'
    | 'keyboardTab'
    | 'controllerTab'
    | 'closeSettings'
    | 'vibration'
    | 'resetKeys'
    | 'cancelSettings'
    | 'saveSettings'
    | 'clearKey'
    | 'cancelKey'
    | 'swapKeys'
  canvas: 'scene' | 'fighter'
  dd: 'padMenu'
  dialog: 'waitlistDialog' | 'graphicsDialog' | 'soundDialog' | 'settingsDialog' | 'keyCapture'
  div:
    | 'panorama'
    | 'sparks'
    | 'classNavigation'
    | 'identity'
    | 'tactics'
    | 'threats'
    | 'playable'
    | 'tiers'
    | 'locked'
    | 'cards'
    | 'classStage'
    | 'hall'
    | 'turntable'
    | 'classPanel'
    | 'classLoadout'
    | 'target'
    | 'opener'
    | 'pairOptions'
    | 'classGallery'
    | 'classes'
    | 'classPaging'
    | 'skillStance'
    | 'classSkills'
    | 'skillInfo'
    | 'comboChain'
    | 'comboDetail'
    | 'comboLibrary'
    | 'comboFinish'
    | 'comboTrack'
    | 'damage'
    | 'frame'
    | 'dock'
    | 'stick'
    | 'rotate'
    | 'splash'
    | 'opponent'
    | 'loading'
    | 'matchup'
    | 'loadingHero'
    | 'loadingTier'
    | 'loadingBoss'
    | 'loadingStatus'
    | 'loadingSteps'
    | 'insignia'
    | 'round'
    | 'honors'
    | 'raidNotice'
    | 'controls'
    | 'waitlistFeedback'
    | 'bindingList'
    | 'captureSlot'
    | 'capturePrompt'
    | 'keyConflict'
  dl: 'result'
  form: 'waitlistForm'
  h1: 'classTitle' | 'title'
  h2:
    | 'weaponName'
    | 'comboClass'
    | 'comboHero'
    | 'loadingTitle'
    | 'headline'
    | 'waitlistTitle'
    | 'graphicsHeading'
    | 'soundHeading'
    | 'settingsTitle'
    | 'captureTitle'
  h3:
    | 'skillsTitle'
    | 'guideTitle'
    | 'qualityHeading'
    | 'frameRateHeading'
    | 'movementTitle'
    | 'gameTitle'
    | 'padTitle'
    | 'combatTitle'
    | 'reserveTitle'
  header: 'gameBar'
  i: 'progress' | 'stagePortrait'
  input: 'volumeLevel' | 'musicLevel' | 'effectsLevel' | 'voicesLevel' | 'sensitivity' | 'deadzone'
  main: 'selection'
  nav: 'rail'
  ol: 'comboSteps'
  output: 'volumeValue' | 'musicValue' | 'effectsValue' | 'voicesValue' | 'sensitivityValue' | 'deadzoneValue'
  p: 'quote' | 'copy' | 'waitlistThanks'
  section:
    | 'detail'
    | 'armory'
    | 'classMoves'
    | 'comboEditor'
    | 'comboPlayback'
    | 'overlay'
    | 'guide'
    | 'movementKeys'
    | 'gameKeys'
    | 'padOptions'
    | 'combatKeys'
    | 'reserveKeys'
  span:
    | 'classIcon'
    | 'crest'
    | 'phases'
    | 'name'
    | 'epithet'
    | 'difficulty'
    | 'count'
    | 'playingName'
    | 'openerIcon'
    | 'skillRole'
    | 'skillHold'
    | 'skillCooldown'
    | 'comboTiming'
    | 'tier'
    | 'loadingLabel'
    | 'waitlistError'
    | 'graphicsRenderer'
  strong: 'equippedClass' | 'skillName' | 'comboMove' | 'comboCurrent'
  time: 'time'
}
export type ShellId = ShellTags[keyof ShellTags]
export type ShellElement = {
  [Tag in keyof ShellTags as ShellTags[Tag]]: HTMLElementTagNameMap[Tag]
}

declare global {
  interface Document {
    getElementById<K extends ShellId>(id: K): ShellElement[K]
    readonly webkitFullscreenEnabled?: boolean
    readonly webkitFullscreenElement?: Element | null
    webkitExitFullscreen?(): Promise<void> | void
  }
  interface HTMLElement {
    webkitRequestFullscreen?(): Promise<void> | void
  }
  interface DOMStringMap {
    gamepad?: import('./boundaries.ts').GamepadFamily
  }
  interface Navigator {
    readonly standalone?: boolean
  }
}
import type { Weapon } from '../src/core/loadout.ts'
import type { ActorIdentity, PlanarPoint } from '../src/animation/idle.ts'
import type { Position } from './boundaries.ts'

export interface CameraEvent {
  kind: string
  actor?: ActorIdentity | null
  impact?: { kick: number } | null
  finisher?: boolean
}
type UltimateFrame = { t: number; fusion?: boolean }
export type CameraFrame = {
  weapon: Weapon
  hero: Position & { dashing: boolean }
  boss: Position
  visualTime: number
  result?: string | null
  events: readonly CameraEvent[]
  lock?: PlanarPoint | null
  floor?: number
  kit?: { frameUltimate?(frame: CameraFrame, yaw: number, limit: number): number }
} & ({ charging: true; trinity: UltimateFrame } | { charging: false; trinity?: UltimateFrame | null })

// Approach and ending shots use follow() without a weapon or ultimate timeline.
export type FollowFrame =
  | CameraFrame
  | (Pick<CameraFrame, 'boss' | 'events' | 'lock' | 'floor' | 'visualTime'> & {
      hero: Position & { dashing?: boolean }
      charging?: boolean
      kit?: never
    })

export interface BattleCameraOptions {
  camera?: import('three').PerspectiveCamera
  actionMode?: boolean
  arenaLimit?: number
}
export interface BattleCamera {
  camera: import('three').PerspectiveCamera
  arenaLimit: number
  actionMode: boolean
  look: ReturnType<typeof import('../src/input/pointer.js').b>
  offset: number
  zoom: number
  high: boolean
  reduced: boolean
  eye: import('three').Vector3
  boom: number
  focus: number
  yaw: number | null | undefined
  moveYaw: number | undefined
  kick: number
  velocity: number
  pull: number
  trinity: number
  pitch: number
  locked: boolean | undefined
  readonly zoomLift: number
  readonly closeUp: number
  reset(): void
  orbit(x: number, y: number): void
  dolly(delta: number, reset?: boolean): void
  center(from: PlanarPoint, to: PlanarPoint): void
  lockOnto(from: PlanarPoint, to: PlanarPoint | null | undefined, dt: number): void
  impact(events: readonly CameraEvent[], dt: number): number
  bossVisibility(hero: Position, boss: Position): number
  follow(frame: FollowFrame, dt: number): void
  update(frame: CameraFrame, dt: number, keepOrbit?: boolean): void
  movement(x: number, y: number): PlanarPoint
}

export type AudioHost = Pick<typeof globalThis, 'Audio' | 'clearTimeout' | 'setTimeout'>
export interface StreamControl {
  handles(key: string): boolean
  finish(won: boolean, onEnded?: () => void): void
  readonly starting?: Promise<void>
  readonly ending: boolean
  select(key: string | null): void
  duck(amount: number, seconds: number): void
  phase(phase: number): void
  reset(): void
  silence(): void
  dispose(): void
}
export interface PhaseMixer {
  readonly streams?: StreamControl
  readonly ctx?: AudioContext
  readonly levels: { effects: number }
  play(id: string, volume: number): AudioParam | undefined
}
export type PhaseSound = { kind: string; actor?: ActorIdentity | null }
export type PhaseAudioFrame = { result?: string | null; events: readonly PhaseSound[] }
export type PhaseDanger = { type: string; fired?: boolean }
export type WardenAudioFrame = PhaseAudioFrame & {
  boss: { phase: number }
  foe: { cast?: object | null }
  dangers: readonly PhaseDanger[]
}
export type AudioMix = Record<string, { files?: readonly string[]; gain?: number; tail?: number; vocal?: boolean }>

export interface MixerConfig {
  loadLoops?: boolean
  fighterVoice?: string
  attackVoices?: boolean
  phaseVoice?: boolean
  smoothLevels?: boolean
  createMusic?(context: AudioContext, output: GainNode, host: Window & typeof globalThis): StreamControl | undefined
  signals?: Record<string, string>
  effectMix?: AudioMix
  floor?: string
  preload?: readonly string[]
}

export type FoleyKit = { files: string[]; gain: number; landing?: FoleyKit }
export type FoleyBank = { clips: AudioBuffer[]; last: AudioBuffer | null; ready?: Promise<void> }
export type MixLayers = Record<string, [string, number, number?, number?][]>
export type MixEvent = {
  kind: string
  actor: ActorIdentity & { weapon: Weapon; visualWeapon?: Weapon }
  hand?: string
  skill?: string
  finisher?: boolean
  index?: number
  count?: number
  weapon?: Weapon
  style?: Weapon | 'paired'
  marks?: number
  surface?: string
  landing?: boolean
  cross?: boolean
  fusion?: boolean
  hybrid?: boolean
  stolen?: boolean
}
export interface MixPlayOptions {
  position?: Position
  take?: number
  offset?: number
  gate?: number
}
export interface CueOutput {
  readonly clips: Map<string, AudioBuffer[]>
  readonly ctx?: AudioContext
  play(
    id: string,
    level: number,
    pitch?: number,
    loop?: boolean,
    pan?: number,
    options?: MixPlayOptions,
  ): AudioParam | undefined
}
export type MixScore<Event extends MixEvent = MixEvent> = (
  weapon: Weapon,
  output: CueOutput,
  event: Event,
) => boolean | void

export interface EnemyPanel {
  name?: string
  health?: number | null
  stagger?: number | null
  progress?: number | null
  cue?: string
  marks?: readonly number[]
  value?: string
  tag?: string
  cast?: string
  disabled?(binding: string, reserve: boolean): boolean
}
export type DamageEvent = Partial<Position> & {
  kind: string
  cue?: string
  reversed?: boolean
  intercepted?: boolean
  stolen?: boolean
  unit?: string
  actor?: ActorIdentity
  damage?: number
  armor?: number
  finisher?: boolean
  hand?: string
  impact?: { side?: number }
}
type HitTarget = Position & ActorIdentity & { side?: string }
export interface DamageFrame {
  events: readonly DamageEvent[]
  hero: ActorIdentity
  boss: HitTarget
  unit?: { id: string }
  foe?: { id?: string; boss?: string }
  combat?: { unit?(id: string): { team: string } | null | undefined }
  state?: { boss: HitTarget }
  bossHealth?: number
}
export interface DamageView {
  dt?: number
  camera?: import('three').Camera | null
  reduced?: boolean
  cinematic?: boolean
  paused?: boolean
  ended?: boolean
}
export interface HitNumber {
  amount: number
  text: string
  tier: 'heavy' | 'normal' | 'armored' | 'finish'
  side: number
  wx: number
  wy: number
  wz: number
}
export interface HitLabel extends HitNumber {
  el: HTMLSpanElement | null
  active: boolean
  visible: boolean
  age: number
  life: number
  ox: number
  oy: number
  rise: number
  drift: number
  punch: number
  halfW: number
  halfH: number
  screenX: number
  screenY: number
  seq: number
  renderedTier: string
  renderedText: string
}

import type * as GPU from 'three/webgpu'
export type WgslNodeConstructor = new (nodeType?: string | null) => GPU.Node
export type BrushShader = (
  uv: GPU.Node<'vec2'>,
  light: GPU.Node<'vec3'>,
  brush: GPU.Node<'vec2'>,
  clock: GPU.Node<'float'>,
) => GPU.Node<'vec4'>
export type SkinAtlas = { albedo: GPU.Texture; normal: GPU.Texture }
export type ForgeSkin = {
  drape: { offsets: Float32Array; uniforms: { tabardFloor: { value: number } } }
  uniforms: { uHeat: { value: number } }
}
export type PaletteRow = (index: GPU.Node<'float'>, row: number) => GPU.Node<'vec4'>
export type SkinProjector = (rows: GPU.Node<'vec4'>[], read: PaletteRow) => GPU.Node<'vec3'>
export type OutfitNodes = Record<'cloth' | 'trim' | 'metal' | 'glow', GPU.Node<'vec3'>>
export interface HeroWeapons {
  primary: Weapon
  alternate?: Weapon | null
}
export type PropFactory = typeof import('../src/characters/wardrobe/accessories.js').Qo
export type LitTarget = GPU.Mesh<GPU.BufferGeometry, GPU.MeshStandardNodeMaterial>
export type FindTarget = () => LitTarget | null | undefined
export interface PreviewLights {
  findTargets?: FindTarget
  findLamp?(): GPU.PointLight | undefined
}
export interface LightVector {
  illumination: { light: GPU.Vector3; focus: GPU.Vector3 }
}
export interface LightReceiver {
  setLight(position: GPU.Vector3, color: GPU.Vector3): void
}
export type StrikePattern = Parameters<typeof import('../src/effects/hammer.js').d>[0]
export type StrokeSampler = Parameters<typeof import('../src/effects/hammer.js').d>[1]
export interface StrikeCuePoint {
  time: number
  p: GPU.Vector3
  axis: GPU.Vector3
  last: boolean
  block?: boolean
  major: boolean
  size: number
  seed: number
  worldHit?: GPU.Vector3
  worldHead?: GPU.Vector3
  worldAxis?: GPU.Vector3
}
export interface ImpactClip {
  time: number
  held?: number
  power?: number
  tail?: boolean
  cues: readonly StrikeCuePoint[]
  clip: { seconds: number; effect: { skill: StrikePattern } }
}
export interface ImpactFrame {
  clock: number
  holdTime?: number
  charge?: number
  clip: { seconds: number }
}
export type HighQualityTimer = Omit<
  NonNullable<ReturnType<typeof import('../src/rendering/gpu-timer.js').createGpuTimer>>,
  'disjoint'
>

// The two WebGPU backends receive the same render presets as the WebGL path.
import type { CombatTier } from './rendering.ts'
import type { PoseActor } from '../src/animation/idle.ts'
type Wardrobe = InstanceType<typeof import('../src/characters/wardrobe.js').c>
type BodyFactory = ReturnType<typeof import('../src/characters/wardrobe.js').e>
type Trinity = NonNullable<ReturnType<typeof import('../src/combat/damage.js').createTrinityEffects>>
type WardenBattle = import('../src/combat/warden-view.ts').MountedWarden
export interface RenderSettings {
  tier: CombatTier
  renderer?: GPU.WebGPURenderer
  connect(
    renderer: GPU.WebGPURenderer,
    timer: undefined,
    backend: { name: string; timer: HighQualityTimer | null },
  ): void
  reset(): void
  dispose(): void
  sample(): CombatTier | undefined
}
export interface WardenRenderOptions {
  library: Wardrobe
  body(renderer: GPU.WebGPURenderer, params?: URLSearchParams): ReturnType<BodyFactory>
  graphics: RenderSettings
  weaponFX?: Trinity['weaponFX']
  battle: WardenBattle
  accents: ReturnType<typeof import('../src/effects/beam.js').a>
}
export interface LionRenderOptions extends HeroWeapons {
  params: URLSearchParams
  library: Wardrobe
  body: WardenRenderOptions['body']
  graphics: RenderSettings
  weaponFX?: Trinity['weaponFX']
}
export interface UltraTargets {
  renderer: string
  width: number
  height: number
  hdr: boolean
  samples: number
  taa: boolean
  fxaa: boolean
  bloom: boolean
  reflections: boolean
  ao: boolean
  fog: boolean
  particles: boolean
}
export interface LionFrame {
  battle: HeroWeapons & {
    hero: PoseActor & { flash?: number; opacity?: number }
    visualTime: number
    clock: number
    events: readonly DamageEvent[]
    actors: readonly PoseActor[]
  }
  player: PoseActor
  boss: PoseActor
  time: number
  phase: string
  endAge: number
}
export interface LionModel {
  root: GPU.Group
  orb: GPU.Object3D
  grip: GPU.Vector3
  update(dt: number, motion?: string, time?: number, frame?: LionFrame): void
  spend(id: number): void
  reset(): void
  dispose(): void
  runClip: GPU.AnimationClip
}
export type LionImpulse = { age: number; strength: number; center: GPU.Vector3 }
export interface LionEffects {
  burst(name: string, point: Position, attack?: LionHit, strength?: number): void
  slash(): { tip: GPU.Vector3; velocity: GPU.Vector3 } | null
  readonly impulse: LionImpulse
  update(dt: number, frame: LionFrame, model?: LionModel): readonly DamageEvent[]
  reset(): void
  readonly ground: number
  readonly shake: number
}
export type LionHit = { id?: number; caught?: boolean; side?: number; elapsed?: number }
export type LionRecoil = {
  project(frame: LionFrame, dt: number, events: readonly DamageEvent[], effects: LionEffects): void
}
export interface LionGpuView {
  scene: GPU.Scene
  camera: GPU.PerspectiveCamera
  renderer: GPU.WebGPURenderer
  fx: LionEffects
  lion: LionModel
  render(dt?: number): void
  prepare(): Promise<void>
  dispose(): void
  draw(frame: LionFrame, dt: number, recoil?: LionRecoil): void
  backend: { name: string; timer: HighQualityTimer | null }
  applyTier(tier: CombatTier): boolean
  syncViewport(force?: boolean): boolean
  readTargets(): UltraTargets
}

export interface PadState {
  id: string
  index: number
  family: import('./boundaries.ts').GamepadFamily
  buttons: number
  down: number
  blocked: number
  previous?: number
  move?: { x: number; y: number } | null
  look?: { x: number; y: number } | null
  blockMove?: boolean
  blockLook?: boolean
  actuator?: GamepadHapticActuator
}
export type PadProfile = Pick<import('./boundaries.ts').PadBindings, 'deadzone' | 'sensitivity' | 'vibration'> & {
  bindings: Record<string, number | null>
}
export type KeyMap = Record<string, import('./combat.ts').KeyPair>
export type PreviewRequest = {
  plan: import('./boundaries.ts').BookPlan
  bindings: readonly (import('./combat.ts').Binding | import('./combat.ts').Reserve)[]
  partner?: import('./boundaries.ts').BookPlan | null
  playing: boolean
  ready?: Promise<void | void[] | null>
}
declare global {
  const __MOTION_ICONS__: readonly string[]
  interface Navigator {
    readonly connection?: { saveData?: boolean; effectiveType: string }
  }
}

// Both the chain and library are populated with the editor's generated buttons.
export interface ComboButton extends HTMLButtonElement {
  readonly firstElementChild: HTMLElement
  readonly lastElementChild: HTMLElement
}
export interface ComboList extends HTMLDivElement {
  readonly children: HTMLCollectionOf<ComboButton>
  readonly firstElementChild: ComboButton
}

export type ComboSteps = HTMLOListElement & {
  children: HTMLCollectionOf<
    HTMLLIElement & {
      dataset: DOMStringMap & { binding: string }
      lastElementChild: HTMLElement
    }
  >
}

export type GuideAction = { heading?: undefined; reserveBinding?: string } & (
  | import('./boundaries.ts').DisplaySkill
  | { name: string; binding: string; weapon?: undefined }
)
export type GuideEntry = GuideAction | { heading: `Active · ${string}` | `Reserve · ${string}` }
export interface OverlayStats {
  time: number
  health: number
  won?: boolean
  flawless?: boolean
  record: { best: import('../src/core/progress.ts').Score | null; improved?: boolean }
}
export type ProgressMeter = HTMLDivElement & {
  setAttribute(name: 'aria-valuenow' | 'aria-valuemax', value: number): void
  style: { setProperty(name: '--loaded', value: number): void }
}

// Bundled TSL wraps native functions as callable includes. Its stock type
// loses the WGSL signature and only accepts CodeNodes in the includes array.
// Preserve tuple arity and return dimensions for the shaders used by the game.
type WgslTypes = {
  f32: GPU.Node<'float'>
  u32: GPU.Node<'uint'>
  vec2f: GPU.Node<'vec2'>
  vec3f: GPU.Node<'vec3'>
  vec4f: GPU.Node<'vec4'>
  mat2x2f: GPU.Node<'mat2'>
  mat4x4f: GPU.Node<'mat4'>
  'texture_2d<f32>': GPU.TextureNode
  'texture_cube<f32>': GPU.CubeTextureNode
  sampler: GPU.Node
}
type WgslType<K extends string> = K extends keyof WgslTypes ? WgslTypes[K] : GPU.Node
type WgslInput<P extends string> = P extends `${string}: ${infer K}`
  ? WgslType<K> | (K extends 'f32' | 'u32' ? number : K extends 'vec3f' ? GPU.Node<'color'> : never)
  : GPU.Node
type WgslParams<P extends string> = P extends `${infer First},${infer More}`
  ? [WgslInput<First>, ...WgslParams<More>]
  : P extends ''
    ? []
    : [WgslInput<P>]
type WgslCallable<S extends string> = S extends `${string}fn ${string}(${infer P}) -> ${infer K} {${string}`
  ? (...args: WgslParams<P>) => WgslType<K>
  : ReturnType<typeof import('three/tsl').wgslFn>
// Includes are dependencies. The container never calls them itself.
export type WgslFactory = <S extends string>(
  code: S,
  includes?: readonly (GPU.CodeNode | ((...args: never[]) => GPU.Node))[],
) => WgslCallable<S>

export type MetricsHost = typeof globalThis & {
  doNotTrack?: string
  navigator: { globalPrivacyControl?: boolean; msDoNotTrack?: string }
  document: { prerendering?: boolean }
}
export type FightMetric = 'start' | 'beat' | 'pause' | 'leave' | 'win' | 'loss'
export interface FightVisit {
  fight: string
  mode: import('../src/core/progress.ts').Tier
  boss: string
  retry: boolean
  seq: number
}
import type { RenderSample } from './boundaries.ts'

export interface FrameState {
  level: number | null
  preset: string | null
  pixels: number | null
  visible: boolean | null
  focused: boolean | null
}
export interface FrameProfile extends FrameState, RenderSample {
  cpu: number
  interval: number | null
  gap: number | null
  heap?: number
}
export interface RendererStats {
  autoReset: boolean
  reset(): void
  render: { drawCalls?: number; calls: number; triangles: number }
  memory: { geometries: number; textures: number; programs?: number; total?: number }
  programs?: readonly object[] | null
}
export interface ProfileHeader {
  screen: string
  scene: string
  boss: string
  difficulty: import('../src/core/progress.ts').Tier
  weapon: Weapon
  qualityRequest: string
  userAgent: string | null
  renderer: string | null
}
declare global {
  interface Performance {
    readonly memory?: { usedJSHeapSize: number }
  }
}

// The roster is fixed before preloading starts. A resolved view has already
// connected its renderer, so it has a disposal path even if preparation fails.
export type OpenEncounter = import('./boundaries.ts').CombatSession['encounter'] & import('./rendering.ts').Scene
export type TrialSettings = { create?: import('../src/combat/warden.ts').WardenFactory }
export type ReadyModules = [
  {
    start: typeof import('../src/core/session.js').start & {
      prepareTrial?(
        fight: import('./boundaries.ts').RosterFight,
        params: URLSearchParams,
      ): Promise<TrialSettings | undefined>
    }
  },
  {
    createEncounter(
      canvas: HTMLCanvasElement,
      fight: import('./boundaries.ts').RosterFight,
      params: URLSearchParams,
      cache?: import('./boundaries.ts').WardrobeCache,
      trial?: TrialSettings,
      renderer?: import('./rendering.ts').CombatViewFactory,
    ): Promise<OpenEncounter>
  },
  typeof import('../src/characters/solo.js'),
  typeof import('../src/skills/build.js'),
]

export interface KeySlot {
  id: import('./combat.ts').KeyAction
  row: HTMLDivElement
  button: HTMLButtonElement
  index: 0 | 1
  savedKey?: string | null
  savedChord?: number | null
}
export type AssignedKey = string | number | null | undefined
export type KeyCapture = Pick<KeySlot, 'id' | 'button' | 'index'> & {
  before: AssignedKey
  pending?: string | number
  other?: HTMLButtonElement
}
export type KeyLabel = HTMLSpanElement & { previousElementSibling: HTMLElement | SVGElement }

export type GaugeAttack = { id: string; aerial?: boolean }
export interface GaugeSkill {
  id: string
  name: string
  airSkill?: { name?: string }
  timing?(attack: GaugeAttack, clock: number): { progress: number; stage: string } | null | undefined
  perfectStart?: number
  perfectEnd?: number
  limit?: number
}
export interface GaugeLoadout {
  slots: ReadonlyMap<Weapon, { skills: ReadonlyMap<string, GaugeSkill> }>
}
export interface DeckButton {
  button: HTMLButtonElement
  art: HTMLSpanElement
  dial: HTMLSpanElement
  describe(name: string): void
  skill?: import('./boundaries.ts').DisplaySkill
}
export interface EquippedButton extends DeckButton {
  skill: import('./boundaries.ts').DisplaySkill
  ground: import('./boundaries.ts').DisplaySkill
  air?: import('./boundaries.ts').DisplaySkill | ''
  link?: number
  tick?: number
  count?: number | null
  meter?: HTMLSpanElement | null
  charges?: (HTMLElement & { fill?: number })[] | null
}
export interface Deck {
  group: HTMLDivElement
  keys: HTMLDivElement
  reserve: boolean
  slots: EquippedButton[]
}

export type KeyShell = ShellElement & {
  settings: HTMLElement | null
  padSettings: HTMLElement | null
}
export interface SessionActions {
  padLayout?: import('./boundaries.ts').PadBindings
  running(): boolean
  configuring?(): boolean
  cameraActive?(): boolean
  disconnected?(): void
  unlock(): void
  centerCamera(): void
  controllerChanged?(
    family: import('./boundaries.ts').GamepadFamily | null,
    layout: import('./boundaries.ts').PadBindings,
  ): void
  menu?(): void
  perspective?(): void
  restart?(): void
  audio?(): void
}
export type InputRig = Pick<BattleCamera, 'actionMode' | 'locked' | 'high' | 'look' | 'dolly' | 'orbit' | 'movement'>
export type PadInterceptor = (input: import('./boundaries.ts').GamepadInput) => boolean
export interface TouchSession {
  rig: InputRig
  actions: SessionActions
  running(): boolean
  press(action: import('./combat.ts').KeyAction, key?: import('./combat.ts').InputKey): void
  finish(key: import('./combat.ts').InputKey, cancel?: boolean): void
  browser?: typeof globalThis
}
export interface RumbleFrame {
  hero: ActorIdentity
  events: readonly {
    actor?: ActorIdentity
    kind: string
    impact?: { kick: number; weight: number } | null
  }[]
}
export interface Prompt {
  binding: string
  label: string
  position: { x: number; y: number; w: number }
}
export type SessionReadout = EnemyPanel &
  import('./boundaries.ts').RoundDetails & {
    cinematic?: boolean
    approach?: boolean
    prompt?: Prompt | null
  }
export type SessionBattle = DamageFrame &
  import('./boundaries.ts').HudFighter &
  import('./boundaries.ts').CueFrame &
  RumbleFrame & {
    hero: PlanarPoint & { flash: number }
    boss: { hp: number }
    combat?: { rules?: { tier?: import('../src/core/progress.ts').Tier } }
    arrived?: boolean
    practiceDrill?: boolean
    foe?: { mind?: { focus?: boolean } }
    forget(): void
    spent(): void
  }
export type ResultInput = Pick<import('./boundaries.ts').CombatSession, 'choice' | 'records' | 'platform'> & {
  battle: SessionBattle
  elapsed: number
  flawless: boolean
}
export interface MountedSession {
  battle: SessionBattle
  graphics: import('./boundaries.ts').ResolutionController & import('./boundaries.ts').DisposableScene
  bossScore?: import('./boundaries.ts').CueLayer
  presenting?: boolean
  audible?(playing: boolean): void
  centerCamera?(): void
  controllerChanged?: SessionActions['controllerChanged']
  relabel?(bindings: import('./boundaries.ts').KeyBindings): void
  draw(delta: number, dragging: boolean): SessionReadout
  step(delta: number, input: import('./combat.ts').FrameInput): void
}

import type * as MotionAudio from '../src/skills/weapon-motions/contracts.ts'
import type { BookPlan, CueFrame } from './boundaries.ts'

/** A recorded clip may omit pan and offset. The synthesizer supplies defaults. */
export type SoundCue = Parameters<MotionAudio.CueSink['play']>[0]
export type SoundSink = MotionAudio.CueSink & {
  charge(pitch: number | null, level: number | null, drone?: string): void
}
export type SoundSource = {
  source: AudioBufferSourceNode
  gain: AudioParam
  level?: number
  pitch?: number
  impact?: boolean
  sync?: boolean
  when: number
  at?: number
}
export type SoundScore = { cues: { name: string }[]; charge?: number; drone?: string }
export type SoundTrack = {
  scores: SoundScore[]
  update(frame: CueFrame, sink: SoundSink): void
  covers(event: MotionAudio.WeaponEvent): boolean
}
export type SoundSurface = 'body' | 'hide' | 'plate' | 'glass'
export type SoundLoadout = {
  skills: { id: string; technique?: string; perfectStart?: number; labClip?: string; classic?: boolean }[]
  paired?: boolean
}
export type SoundWeapon = Omit<BookPlan, 'skills'> & {
  skills: readonly import('./boundaries.ts').BookSkill[]
  techniques?: readonly SoundTechnique[]
  impactAudio?(surface: SoundSurface): StrikeTrack
}
export type SoundTechnique = MotionAudio.Attack & {
  impactAudio?(surface: SoundSurface): StrikeTrack | SoundSurface
}
export type SoundBeat = {
  release: number
  lead: MotionAudio.Timing[]
  impact: MotionAudio.Timing[]
  at: number
  shot: MotionAudio.Timing[]
  accents: MotionAudio.Timing[]
}
export type SoundAction = {
  id: string
  start: number
  clip?: string
  release?: number
  phase?: string
  impact?: number
  aerial?: boolean
  beat?: number
  retreat?: boolean
  shotStart?: number
  second?: number
  hits?: readonly { at: number }[]
}
export type SoundSelection = {
  score?: MotionAudio.Score
  fullCharge?: number
  beat(action: SoundAction, index: number): SoundBeat | null | undefined
}
export type SoundTrinity = { paired?: boolean; aerial?: boolean; t: number }
export type SoundSection = { score: MotionAudio.Score; beats: SoundBeat[] }
export type SoundResolver = (clip: string) => SoundSection
export type SampleVolume = { gain: number; overlap?: number; tail?: number }
export type TrackEvent = MotionAudio.WeaponEvent & MixEvent
export type ChargedScore = MotionAudio.Score & { charge: number; pitch: number; drone?: string }
export type LoadedTrack = {
  score: MotionAudio.Score
  play(sink: SoundSink, event: MotionAudio.Playback | MotionAudio.PlayRange): void
  contact?(sink: SoundSink, event: MotionAudio.WeaponEvent, clock: number): void
}
export type StrikeTrack = {
  score: SoundScore
  play(sink: SoundSink, event: MotionAudio.WeaponEvent, clock: number): void
}
// Combat binds the matching impact voice for each weapon. Hammer overrides pass
// their target surface through unchanged, while firearms supply a strike callback.
export type BindStrike = (
  primary: StrikeTrack | { strike: MotionAudio.PlayImpact } | { punch: MotionAudio.PlayImpact },
  alternate?: StrikeTrack | SoundSurface,
) => LoadedTrack
export type LoopCue = {
  name: 'hum'
  loop: true
  rate: number
  offset: number
  recorded?: false
  level?: never
} & Partial<MotionAudio.Timing>

// The Three r187 serializer uses Node.element() for buffer rows. The generic
// BufferNode declaration omits that method for dynamically typed buffers.
export type ShaderRowBuffer = GPU.Node & { element(index: GPU.Node<'uint'>): GPU.Node<'vec4'> }
export type ThreeScalars = [GPU.Node<'float'>, GPU.Node<'float'>, GPU.Node<'float'>]
export type SixVectors = [
  GPU.UniformNode<'vec4', GPU.Vector4>,
  GPU.UniformNode<'vec4', GPU.Vector4>,
  GPU.UniformNode<'vec4', GPU.Vector4>,
  GPU.UniformNode<'vec4', GPU.Vector4>,
  GPU.UniformNode<'vec4', GPU.Vector4>,
  GPU.UniformNode<'vec4', GPU.Vector4>,
]
export type RenderBackend = GPU.WebGPURenderer['backend'] & { isWebGPUBackend?: boolean; device: GPUDevice }
export type SurfaceMesh = GPU.Mesh<GPU.BufferGeometry, GPU.MeshStandardMaterial & { isMeshPhysicalMaterial?: boolean }>
export type BrushMaterial = GPU.NodeMaterial & {
  uniforms: {
    clock: GPU.UniformNode<'float', number>
    strength?: GPU.UniformNode<'float', number>
  }
}
export type BrushMesh = GPU.Mesh<
  GPU.BufferGeometry,
  GPU.Material & {
    isShaderMaterial?: boolean
    fog: boolean
    uniforms: { clock: { value: number }; strength: { value: number } }
  }
>

export type IndexPair = (x: GPU.Node<'uint'>, y: GPU.Node<'uint'>) => GPU.Node<'ivec2'>
export type SurfaceProperty = GPU.MeshStandardMaterial[keyof GPU.MeshStandardMaterial]
export type MatrixColumn = { element(index: number): GPU.Node<'vec4'> }
export type FlameRows = Float32Array[] | number[][]
export type ForgeInputs = [GPU.TextureNode, GPU.Node, GPU.Node<'float'>]
export type ForgeHeat = GPU.UniformNode<'float', number>
export type ForgeImpulse = GPU.UniformNode<'vec4', GPU.Vector4>
export type ForgeContacts = { sampleContacts(out: GPU.Vector4[]): void }
export type ForgeMantle = GPU.Mesh<
  GPU.BufferGeometry,
  GPU.ShaderMaterial & {
    uniforms: Record<'uLeft' | 'uRight' | 'uFacing', { value: GPU.Vector3 }>
  }
>
export type ForgeBoss = import('../src/combat/warden-view.ts').ActiveBoss & { opacity?: number }
export type ForgeFloor = [
  ...Parameters<typeof import('../src/shaders/forge-wgsl.js').h>,
  GPU.Node<'vec4'>,
  GPU.Node<'vec4'>,
  GPU.Node<'vec4'>,
  GPU.Node<'vec4'>,
]

export type ForgeMesh = GPU.Mesh<GPU.BufferGeometry, GPU.Material>
export type ForgeFeet = [...SixVectors, ForgeImpulse, ForgeImpulse, ForgeImpulse, ForgeImpulse]
export type ForgeFloorShader = (
  ...values: Parameters<typeof import('../src/shaders/forge-wgsl.js').h> | ForgeFloor
) => GPU.Node<'vec4'>

export type SkyMesh = GPU.Mesh<
  GPU.BufferGeometry,
  GPU.ShaderMaterial & {
    uniforms: Record<'ridges' | 'ocean', { value: GPU.Texture }> &
      Record<'seconds' | 'overview' | 'night' | 'loaded', { value: number }>
  }
>
export type LionAttributes = GPU.BufferGeometry & { attributes: Record<string, GPU.InstancedBufferAttribute> }
type LionScalars =
  | 'seconds'
  | 'charge'
  | 'close'
  | 'force'
  | 'gesture'
  | 'gold'
  | 'progress'
  | 'spin'
  | 'impact'
  | 'intensity'
  | 'moveId'
  | 'outflow'
  | 'release'
  | 'scatter'
  | 'span'
  | 'sunAge'
  | 'gateHeight'
  | 'arenaRadius'
export type LionUniforms = Record<LionScalars, { value: number }> &
  Record<'hero' | 'shape' | 'spare', { value: GPU.Vector2 }> &
  Record<'shoulder' | 'crest' | 'forward' | 'hue', { value: GPU.Vector3 }> &
  Record<'gate' | 'other' | 'lane' | 'shadow' | 'cover', { value: GPU.Vector4 }> & {
    marble: { value: GPU.Texture | null }
    noiseField: { value: GPU.Texture }
  }
export type LionMaterial = GPU.ShaderMaterial & { uniforms: LionUniforms; defines: { SEGMENT_STEP: number } }
export type LionMesh = GPU.Mesh<LionAttributes, LionMaterial>
export type LionTerrain = { radius: number; clipToFloor(point: string): string }
export type LionLight = { dark: number; dawn: number; player: Pick<Position, 'x' | 'z'> | null }
export type LionSkins = { mannequin?: boolean; atlas?: GPU.Texture; skinMap?: GPU.Texture | false | null }
export type LionSkillParams = {
  targetChest: GPU.Vector3
  impactScale: Record<'parry' | 'heavy' | 'bolt' | 'hit' | 'hurt', number>
}
export type LionMaterialFactory = (material: LionMaterial, geometry: LionAttributes) => GPU.NodeMaterial
export type MatrixRows = GPU.Node<'mat4'> & MatrixColumn
export type LionShade = GPU.MeshStandardNodeMaterial | GPU.MeshLambertNodeMaterial
export type LionBranch = GPU.Object3D & {
  isMesh?: boolean
  isLight?: boolean
  isSkinnedMesh?: boolean
  isDirectionalLight?: boolean
}
export type LionBackdrop = GPU.Group & { getObjectByName(name: string): GPU.Object3D }
export type LionHeight = { level(index: number): GPU.TextureNode }
export type SkipFirst<Args extends readonly object[] | readonly (number | object)[]> = Args extends [
  infer _First,
  ...infer Tail,
]
  ? Tail
  : never
export type SkipLast<Args extends readonly object[] | readonly (number | object)[]> = Args extends [
  ...infer Head,
  infer _Last,
]
  ? Head
  : never
