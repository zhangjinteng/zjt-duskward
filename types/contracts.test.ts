// Compile-only examples. TypeScript reports TS2578 if a rejected operation
// becomes accepted. These functions are intentionally never run in the game.
import { createFrameLimiter } from '../src/config/resolution.ts'
import type { Weapon, Loadout } from '../src/core/loadout.ts'
import type { Actor, BossId, CombatFrame, FrameInput, KeyPair, SkillEdge } from './combat.ts'
import { warden } from './combat.ts'
import { keyboard, skillBook, type Order } from './skills.ts'
import { frameCallbacks, resolution, type RendererRequest, type Scene } from './rendering.ts'
import type { Bone, Motion, Matrix4, Rotation } from './animation.ts'

function accept<T>(_value: T): void {}

export function inputExamples(loadout: Loadout) {
  const game = warden('hard', loadout, 22)
  const key = { pointerId: 8 }
  const input: FrameInput = {
    x: 1,
    z: 0,
    target: 'previous',
    skills: [{ key, action: 'other_arc' }, { key, up: true, cancel: true }, { action: 'roll' }],
  }
  const frame: CombatFrame = game.step(input)
  accept<Weapon>(frame.hero.weapon)
  if (frame.boss.driver === 'morrow') accept<Weapon>(frame.boss.weapon)
  // @ts-expect-error Difficulty comes from progress.ts.
  warden('normal', loadout, 22)
  // @ts-expect-error Combat directions are numbers, not raw key names.
  game.step({ x: 'KeyA' })
  // @ts-expect-error Target commands are distinct from rebinding labels.
  game.step({ target: 'nextTarget' })
  // @ts-expect-error A release is matched by its source.
  game.step({ skills: [{ up: true }] })
  // @ts-expect-error Never combine a press and a cancellation.
  accept<SkillEdge>({ action: 'attack', cancel: true })
  // @ts-expect-error Movement bindings have no alternate-weapon variant.
  game.step({ skills: [{ action: 'other_roll' }] })
  // @ts-expect-error A touch-up cannot also trigger a new action.
  accept<SkillEdge>({ key, action: 'dash', up: true })
  // @ts-expect-error Combat observations do not grant mutation rights.
  frame.hero.health = 0
  // @ts-expect-error Weak points are not playable bosses.
  accept<BossId>('lion-weak-point')
  // @ts-expect-error The hammer boss does not expose a player weapon.
  if (frame.boss.id === 'warden') accept<Weapon>(frame.boss.weapon)
}

export function characterExamples(actor: Actor) {
  const keys = keyboard()
  accept<KeyPair>(keys.keysFor('other_lastLight'))
  keys.assign('attack', 0, 'KeyF')
  const { build, slots } = skillBook('gun-sword')
  accept<Order>(build.order)
  if (slots[0]) accept<number>(slots[0].cooldown)
  // @ts-expect-error Old motion labels are not equippable weapon IDs.
  skillBook('sword')
  // @ts-expect-error Only two physical codes per binding.
  keys.assign('attack', 2, null)
  // @ts-expect-error Localized labels do not identify keyboard actions.
  keys.keysFor('普攻')
  // @ts-expect-error Four configurable slots, even for paired weapons.
  accept<Order>(['arc', 'sky'])
  // @ts-expect-error The binding lookup can be empty.
  accept<number>(slots[0].cooldown)
  // @ts-expect-error A boss presentation may have no player weapon.
  if (actor.side === 'boss') accept<Weapon>(actor.weapon)
}

export function rigExamples() {
  const bind: Rotation = [0, 0, 0, 1]
  accept<Bone>(['root', -1, 0, 0, 0])
  accept<Matrix4>([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ...bind])
  const motion: Motion = { id: 'example', weapon: 'sword', frames: 12, seconds: 0.3, gripStride: 7 }
  accept<Motion>({ ...motion, footLocks: [[], []] })
  // @ts-expect-error A joint requires an integer index representation, not a string.
  accept<Bone>(['pelvis', 'root', 0, 0, 0])
  // @ts-expect-error Euler triples do not represent quaternions.
  accept<Rotation>([0, 0, 0])
  // @ts-expect-error Socket transforms contain all 16 matrix elements.
  accept<Matrix4>([...bind, ...bind, ...bind])
  // @ts-expect-error Foot locks are left/right pairs.
  accept<Motion>({ ...motion, footLocks: [[]] })
  // @ts-expect-error Current packs only have zero, 7, 10 or 14 grip channels.
  accept<Motion>({ ...motion, gripStride: 8 })
}

export function sceneExamples(scene: Scene, request: RendererRequest<Scene>) {
  const callbacks = frameCallbacks(
    scene,
    () => ({ attack: true }),
    () => false,
  )
  callbacks.update(1 / 120)
  callbacks.render(1 / 60, 22)
  const graphics = resolution(request.choice.boss.id, 1024, 768)
  const limiter = createFrameLimiter()
  limiter.observe(1 / 120, true, graphics.frameRate)
  // @ts-expect-error Quality presets are distinct from frame rate modes.
  limiter.observe(1 / 120, true, graphics.preset)
  // @ts-expect-error Gallery placeholders cannot load an arena.
  resolution('unreleased', 800, 600)
  // @ts-expect-error WebGL canvas creation requires a canvas, not an arbitrary element.
  request.create(document.createElement('div'))
  // @ts-expect-error Drag state is not a timestamp.
  scene.draw(0, 1)
  frameCallbacks(
    scene,
    // @ts-expect-error A simulation frame cannot be replaced with render time.
    () => 1 / 60,
    () => false,
  )
}

// Exercise the actual JavaScript entry points as well as the checked adapters.
// These assertions run a second time in the isolated declaration consumer.
import { createKeyboardBindings } from '../src/input/keyboard.js'
import { createGamepadBindings } from '../src/input/gamepad-bindings.js'
import { createController } from '../src/input/controller.js'
import { resolveSelection } from '../src/config/roster.js'
import { a as prepend } from '../src/skills/target.js'
import { a as reserve, b as title, c as finish, d as pairTitle } from '../src/skills/fusion.js'
import { defaultOrder, choicesFor, hasClassic, finisherNames, swapSkill } from '../src/skills/configure.js'
import { createUnit, applyTargetCommand, setAnimationClip, lengthXZ, yawTo, ha as takeHit } from '../src/combat/unit.js'
import { mapClips } from '../src/animation/clips.js'
import { pixelScale } from '../src/rendering/viewport.js'
import { a as withWarmupVisibility } from '../src/rendering/visibility.js'
import { skillArt } from '../src/ui/skill-art.js'
import type { BookSkill, Finisher } from './boundaries.ts'
import type { ArmedUnit, StrikeScene, Outcome } from './unit.ts'
import type { MotionPack } from './animation.ts'

export function directControls(params: URLSearchParams) {
  const { weapon, boss } = resolveSelection(params)
  accept<Weapon>(weapon)
  accept<BossId>(boss.id)
  const keys = createKeyboardBindings()
  accept<KeyPair>(keys.keysFor('roll'))
  // @ts-expect-error The primary and secondary keys have indices zero and one.
  keys.assign('roll', 2, 'KeyB')
  const layout = createGamepadBindings()
  layout.setPreference('vibration', true)
  // @ts-expect-error Vibration is never a numeric analog setting.
  layout.setPreference('vibration', 0.5)
  // @ts-expect-error Do not use the keyboard's DOM key code as a gamepad chord.
  layout.assign('guard', 'Space')
  const pad = createController({ layout })
  accept<number | undefined>(pad.poll(1 / 60)?.dx)
  // @ts-expect-error A frame uses elapsed seconds.
  pad.poll('60fps')
  prepend({}, [{ action: 'guard' }])
  // @ts-expect-error Every button release must identify its source.
  prepend({}, [{ up: true }])
  accept<string | undefined>(title(weapon))
  accept<string | null>(pairTitle(weapon, 'gunner'))
  accept<Finisher>(finish(weapon, 'gunner'))
  // @ts-expect-error Shared evasion controls have no reserve binding.
  reserve('dash')
  accept<Order>(defaultOrder(weapon))
  accept<BookSkill[]>(choicesFor(weapon))
  accept<boolean>(hasClassic(weapon))
  accept<[string, string | undefined]>(finisherNames(weapon))
  // @ts-expect-error A four-slot editor cannot address the fifth slot.
  swapSkill(defaultOrder(weapon), 4, 'arc')
  // @ts-expect-error Unknown weapon ids cannot select a sprite sheet.
  skillArt({ weapon: 'not-a-weapon', id: 'ult' })
}

export function directCombat(scene: StrikeScene, hero: ArmedUnit, pack: MotionPack) {
  const unit = createUnit('p1', { health: 80, capacity: 100 })
  setAnimationClip(unit, 'idle_combat', 0)
  applyTargetCommand(scene, hero, 'previous')
  // @ts-expect-error Display bindings are not targeting commands.
  applyTargetCommand(scene, hero, 'previousTarget')
  accept<Outcome>(takeHit(scene, hero, { power: 10, parry: true }))
  // @ts-expect-error Damage resolution needs a power value.
  takeHit(scene, hero, { parry: true })
  // @ts-expect-error Coordinates are numerical simulation units.
  lengthXZ('0', 1)
  // @ts-expect-error A planar target must include its Z coordinate.
  yawTo(hero, { x: 1, y: 0 })
  // @ts-expect-error Clip playback uses seconds.
  setAnimationClip(unit, 'idle_combat', '0')
  // @ts-expect-error Pose samples require float32 storage.
  mapClips(pack, (n) => new Uint8Array(n))
  // @ts-expect-error Device pixel ratio is numerical.
  pixelScale(720, 1280, '2x', 1_000_000)
  accept<Promise<number>>(withWarmupVisibility([], async () => 1))
}

import type { l as makeLens } from '../src/rendering/gpu-pipeline.js'
import type { forestView } from '../src/scenes/forest-gpu.js'
import type { TextureNode, Node } from 'three/webgpu'
export function shaderInputs(
  lens: ReturnType<typeof makeLens>,
  forest: ReturnType<typeof forestView>,
  texture: TextureNode,
  uv: Node<'vec2'>,
) {
  accept<Node<'vec4'>>(lens.refract(texture, uv))
  accept<number>(lens.illumination.well.value.w)
  // @ts-expect-error A uniform representing the clock receives seconds, not a label.
  forest.clock.value = 'now'
  // @ts-expect-error CPU coordinate pairs do not participate in the shader graph.
  lens.refract(texture, [0, 0])
  // @ts-expect-error The well contains a four-component vector, not a scalar.
  lens.illumination.well.value = 1
}

import { createRagdoll } from '../src/bosses/lion/ragdoll.js'
import { createDuelSimulation } from '../src/bosses/morrow/duel-driver.js'
import { fa as floorAt } from '../src/scenes/environment/arena-layout.js'
import type { FallState, FloorHit, AttackStart } from '../src/bosses/lion/contracts.ts'

export function splitModuleExamples(fall: FallState) {
  const arena = { radius: 12 }
  accept<FloorHit | null>(createRagdoll(fall, arena).step(1 / 60))
  const { velocity: _velocity, ...missingVelocity } = fall
  // @ts-expect-error Releasing the grab needs the throw velocity.
  createRagdoll(missingVelocity, arena)
  // @ts-expect-error An AI escape route contains timing and direction.
  accept<AttackStart>({ attack: {}, escape: true })
  accept<number | null>(floorAt(0, 0))
  // @ts-expect-error A gap has no floor.
  accept<number>(floorAt(0, 0))
  createDuelSimulation({ stage: 'arena', approach: { dodges: 2 } })
  // @ts-expect-error A move name cannot be used as a duel stage.
  createDuelSimulation({ stage: 'roll' })
}
