/** 演出角色以 XZ 为地面。id 区分本体、同伴和残影，不能直接用阵营判断。 */
export interface PlanarPoint { x: number; z: number }
export interface ActorIdentity { id: number; rival?: boolean; echo?: boolean }
export interface ClipState {
  clip: string
  loop: boolean
  time: number
  pitch?: number
  visualWeapon?: string | null
}
export interface PoseActor extends ActorIdentity, PlanarPoint, ClipState {
  side: 'hero' | 'boss'
  y: number
  yaw: number
  flash: number
  trail: number
  dashing: boolean
  opacity: number
  hp: number
}

type OptionalActor = ActorIdentity | null | undefined
const isHero = (actor: ActorIdentity) => actor.id === 0
const isBoss = (actor: ActorIdentity) => actor.id === 1
const isRival = (actor: OptionalActor) => !!actor?.rival
const isAlly = (actor: OptionalActor) => !!actor && !actor.rival && !actor.echo && actor.id >= 2 && actor.id < 102
const isEcho = (actor: OptionalActor) => !!actor && (!!actor.echo || actor.id >= 102)
const isPrimaryEcho = (actor: ActorIdentity) => actor.id >= 102 && actor.id < 104
const isSecondaryEcho = (actor: ActorIdentity) => actor.id >= 104

function createActor(id: number, side: PoseActor['side'], x: number, z: number, yaw: number): PoseActor {
  return {
    id, side, x, y: 0, z, yaw, time: 0,
    clip: side === 'boss' ? 'hammer_idle' : 'idle_combat',
    loop: true, flash: 0, trail: 0, dashing: false, opacity: 1, hp: 1,
  }
}

// 每次切片先释放演出武器，避免在下一个动作中留住上一把武器。
function setClip(actor: ClipState, clip: string, time: number, loop = false, pitch = 0) {
  actor.visualWeapon = null
  actor.clip = clip
  actor.pitch = pitch
  actor.time = Math.max(0, time)
  actor.loop = loop
}
const clamp = (value: number, lower = 0, upper = 1) => Math.min(upper, Math.max(lower, value))
const lerp = (from: number, to: number, fraction: number) => from + (to - from) * fraction
const distanceBetween = (from: PlanarPoint, to: PlanarPoint) => Math.hypot(from.x - to.x, from.z - to.z)
const yawTowards = (from: PlanarPoint, to: PlanarPoint) => Math.atan2(to.x - from.x, to.z - from.z)
const angleDelta = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))
const smoothStep = (progress: number) => clamp(progress) ** 2 * (3 - 2 * clamp(progress))
const easeOutCubic = (progress: number) => 1 - (1 - clamp(progress)) ** 3
const TAU = Math.PI * 2

function confineActor(actor: PlanarPoint, radius = 11.85) {
  const distance = Math.hypot(actor.x, actor.z)
  if (distance > radius) {
    actor.x *= radius / distance
    actor.z *= radius / distance
  }
}

export {
  isHero, isBoss, isRival, isAlly, isEcho, isPrimaryEcho, isSecondaryEcho,
  createActor, setClip, clamp, lerp, distanceBetween, yawTowards, angleDelta,
  smoothStep, easeOutCubic, TAU as q, confineActor,
}
