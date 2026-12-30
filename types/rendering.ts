import type { FrameHooks } from '../src/core/frame-loop.ts'
import type { DeviceLost, DisposableScene, ResolutionController } from './boundaries.ts'
import type { BattleCamera, LionRenderOptions, WardenRenderOptions } from './platform.ts'
import type { Fight } from '../src/core/progress.ts'
import { createCameraRig } from '../src/rendering/camera.js'
import { createResolutionController } from '../src/rendering/adaptive-resolution.js'
import { createRenderer } from '../src/rendering/renderer.js'
import type { BossId, FrameInput } from './combat.ts'
import { finite, flag, natural, oneOf, positive, read, shape, type Checked } from './guards.ts'

export interface Scene {
  readonly graphics: ResolutionController & DisposableScene
  reset(): void
  prepare(): void | Promise<void>
  sync(): void | boolean
  step(seconds: number, input: FrameInput): void
  draw(seconds: number, dragging: boolean): unknown
  redraw(): void
}

export type GraphicsScene = BossId | 'classes'
export type PlayableFight = Fight & { boss: { id: BossId } }
type LionViewFactory = typeof import('../src/rendering/lion-gpu.js').createCombatView
type WardenViewFactory = typeof import('../src/rendering/warden-gpu.js').createCombatView
// Each lazy module accepts a distinct argument list. The wrapper appends
// the device-loss callback after the scene-specific arguments.
export type CombatViewArguments =
  | [canvas: HTMLCanvasElement, options: LionRenderOptions]
  | [canvas: HTMLCanvasElement, camera: BattleCamera, params: URLSearchParams, options: WardenRenderOptions]
export type CombatViewFactory = (...args: CombatViewArguments) => ReturnType<LionViewFactory | WardenViewFactory>
export type CombatViewModuleFactory = (
  ...args: [...CombatViewArguments, onLoss: DeviceLost]
) => ReturnType<CombatViewFactory>
export interface RendererRequest<T extends Scene> {
  readonly canvas: HTMLCanvasElement
  readonly choice: PlayableFight
  readonly params: URLSearchParams
  readonly create: (canvas: HTMLCanvasElement, view?: CombatViewFactory) => Promise<T>
  readonly available: () => boolean
  readonly advance: () => void
}

// Fallback can replace the canvas. Never mount listeners on the stale one.
export async function loadScene<T extends Scene>(request: RendererRequest<T>) {
  let scene: T | undefined
  const result = await createRenderer({
    ...request,
    create: async (canvas: HTMLCanvasElement, view?: CombatViewFactory) => {
      scene = await request.create(canvas, view)
      return scene
    },
  })
  if (!scene || scene !== result.encounter) throw new Error('Renderer returned an unexpected scene')
  const canvas: unknown = result.canvas
  if (!(canvas instanceof HTMLCanvasElement)) throw new TypeError('Invalid combat canvas')
  return { canvas, scene }
}

export function frameCallbacks(
  scene: Scene,
  input: () => FrameInput,
  dragging: () => boolean,
): Pick<FrameHooks, 'update' | 'render' | 'redraw'> {
  return {
    update(seconds) {
      scene.step(seconds, input())
    },
    render(seconds) {
      scene.draw(seconds, dragging())
    },
    redraw() {
      scene.redraw()
    },
  }
}

const viewport = { pixels: positive, shadow: natural }
export const isGraphics = shape({
  scene: oneOf('warden', 'lion', 'morrow', 'classes'),
  preset: oneOf('auto', 'high', 'medium', 'low'),
  frameRate: oneOf('balanced', 'native'),
  level: natural,
  probing: flag,
  tier: shape(viewport),
})
export const isCombatTier = shape({ ...viewport, bloom: flag, fxaa: flag, samples: natural })
export type Graphics = Checked<typeof isGraphics>
export type CombatTier = Checked<typeof isCombatTier>

export function resolution(scene: GraphicsScene, width: number, height: number) {
  if (!positive(width) || !positive(height)) throw new RangeError('Invalid viewport')
  const controller = createResolutionController(scene)
  controller.setViewport(width, height)
  const settings = read(isGraphics, controller, scene + ' graphics')
  if (scene !== 'classes') read(isCombatTier, settings.tier, scene + ' effects')
  return settings
}

export const isCamera = shape({
  camera: shape({
    fov: positive,
    near: positive,
    far: positive,
    aspect: positive,
    position: shape({ x: finite, y: finite, z: finite }),
  }),
  look: shape({ yaw: finite, pitch: finite, distance: positive, zoom: positive }),
  locked: flag,
  actionMode: flag,
  high: flag,
  moveYaw: finite,
})
export type Camera = Checked<typeof isCamera>
const direction = shape({ x: finite, z: finite })

export function movement(horizontal: number, vertical: number) {
  const rig = createCameraRig()
  const camera = read(isCamera, rig, 'camera rig')
  const axes = read(direction, rig.movement(horizontal, vertical), 'movement')
  if (Math.hypot(axes.x, axes.z) > 1 + 1e-9) throw new RangeError('Unnormalized movement')
  return { camera, axes }
}
