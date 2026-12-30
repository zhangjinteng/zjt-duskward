/** Morrow 专用动作包、镜像和回放。只描述数据，不产生新的运行时依赖。 */
import type * as Three from 'three'
import type * as Anim from '../../animation/library.ts'
import type * as Stage from './stage-types.ts'
import type * as Duel from './duel.ts'
import type * as Presentation from './presentation.ts'

export type Fallback = [{ clip: string; end: number }, string | Anim.Clip]
export type Part = Three.Object3D & { isMesh?: boolean; material?: Three.Material }
export type Props = Parameters<Anim.Wardrobe['bindProps']> extends [Three.Group, ...infer Rest] ? Rest : never
export type WarmActor = Omit<Anim.PropActor, 'weapon' | 'clip'> & {
  clip?: string
  weapon?: Stage.Weapon
  base: Three.Vector3
  tip: Three.Vector3
  shield: Three.Vector3
  normal: Three.Vector3
  up: Three.Vector3
  hips: Three.Vector3
  chest: Three.Vector3
  leftHand: Three.Vector3
  rightHand: Three.Vector3
  leftTip: Three.Vector3
  rightTip: Three.Vector3
}
export type Plant = NonNullable<Presentation.Ending['plant']>
export type ExtraPose = { lift?: number; tap?: number; glance?: number }
export type Frame = Presentation.Frame & {
  plant?: Presentation.Ending['plant']
  move?: Duel.Recording | null
  origin?: import('../../animation/idle.ts').PlanarPoint
  look?: number
  shadow?: number
  answer?: number
  exit?: number
  release?: boolean
  glance?: number
}
export type Witness = Stage.MirrorActor & {
  impactPose?: Omit<Stage.Grip, 'planted'> | null
  gripPose?: Omit<Stage.Grip, 'planted'> | null
}
export type SceneId = Stage.AvatarSource | Duel.BattleView | null
export type PlayedSample = Duel.Sample & { clip: string }
export type RunnerModel = Stage.Model & { fallTime?: number }
export type Take = {
  at: number
  clip: string
  time: number
  loop: boolean
  yaw: number
  actor: { y: number; dashing: boolean; pitch: number; fallTime: number }
  pose: Float32Array
  plant: number
  anchors?: (Three.Matrix4 | null)[]
}
export type Gear = { geometry: Three.BufferGeometry; matrix: Three.Matrix4 }
export type ReplayActor = Stage.AvatarSource & {
  pitch?: number
  dashing?: boolean
  impactPose?: { weight: number } | null
  motionState?: { aerial?: boolean } | null
}
export interface Replay {
  transform: Three.Matrix4
  pose: Float32Array
  actor: {
    y: number
    pitch?: number
    dashing?: boolean
    fallTime?: number
    impactPose?: { weight: number } | null
    motionState?: { aerial: boolean } | null
  }
  dock: number
  shade: number
  plant: ArrayLike<number>
  gear?: Gear[]
}
