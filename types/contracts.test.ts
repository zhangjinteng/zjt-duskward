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
