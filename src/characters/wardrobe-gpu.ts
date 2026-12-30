// Types for the GPU passes bundled with the wardrobe and cast renderer.
import type * as GPU from 'three/webgpu'
import type { HeroWeapons } from '../../types/index.ts'
export type Float = GPU.Node<'float'>
export type Vec2 = GPU.Node<'vec2'>
export type Vec3 = GPU.Node<'vec3'>
export type Vec4 = GPU.Node<'vec4'>
export type Flag = GPU.Node<'bool'>
export type ColorPass = new (output: 'vec4') => GPU.Node
export type ScalarPass = new (output: 'float') => GPU.Node
export type Quad = new (material?: GPU.NodeMaterial) => GPU.QuadMesh
export type RenderFrame = GPU.NodeFrame & { renderer: GPU.Renderer }
export type RenderState = ReturnType<typeof GPU.RendererUtils.resetRendererState>
export type FootVertex = { mesh: GPU.SkinnedMesh<GPU.BufferGeometry, GPU.Material>; index: number }
export type Feet = Record<'foot_l' | 'foot_r', readonly number[]>
export type HighPass = { input: Vec4; threshold: Float; smoothWidth: Float }
export type BlurKernel = (weight: Float, radius: Float) => Float
export type BlurMaterial = GPU.NodeMaterial & {
  colorTexture: GPU.TextureNode
  direction: GPU.UniformNode<'vec2', GPU.Vector2>
  invSize: GPU.UniformNode<'vec2', GPU.Vector2>
}
export type Luminance = Record<
  'm' | 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' | 'highest' | 'lowest' | 'contrast',
  Float
>
export type Edge = { isHorizontal: Flag; pixelStep: Float; oppositeLuminance: Float; gradient: Float }
export type FloatArray = (values: number[]) => { element(index: number | GPU.Node<'int'>): Float }
export type SampleSize = (texture: GPU.TextureNode, level: number) => Vec2
export type InBounds = (uv: Vec2, center: Vec2, size: Vec2) => Flag
export type PassTexture = (source: GPU.Node, texture: GPU.Texture) => GPU.TextureNode
export type StageWeapons = HeroWeapons

export type Channel = (Float & { isNode: true }) | (number & { isNode?: false })
export type Selectable = GPU.Object3D &
  Partial<Pick<FootVertex['mesh'], 'isSkinnedMesh' | 'material' | 'geometry' | 'skeleton' | 'bindMatrix'>>
export type PassBuilder = GPU.NodeBuilder & { getSharedContext(): Parameters<typeof import('three/tsl').context>[0] }
export type ArrayData<T> = { element(index: number | GPU.Node<'int'> | GPU.Node<'float'>): T }
export type NamedLoop = (
  config: { name: 'j'; end: GPU.Node<'int'>; type: 'int'; condition: '<' },
  body: (args: { j: GPU.Node<'int'> }) => void,
) => void

import type * as App from '../../types/index.ts'
export type Shader = NonNullable<Parameters<App.WgslFactory>[1]>[number]
export type SceneFields = { shader: Shader; fields: Vec4[] }
export type ResolveInputs = [
  uv: Vec2,
  frame: GPU.TextureNode,
  sampler: GPU.Node,
  depth: Float,
  mirror: GPU.TextureNode,
  history: GPU.TextureNode,
  occlusion: Float | number,
  inverseVP: GPU.Node<'mat4'>,
  lastVP: GPU.Node<'mat4'>,
  eye: Vec3,
  settings: Vec4,
  eclipse: Vec4,
  source: Vec3,
  flame: Vec3,
]
export type SceneShader = (...values: [...ResolveInputs, ...Vec4[]]) => Vec4
export type Flags = Record<
  'aa' | 'lighting' | 'contacts' | 'ao' | 'reflections' | 'fog' | 'bloom' | 'particles',
  boolean
>
export interface Reflections {
  drawReflectedCast(camera: GPU.PerspectiveCamera): void
  finish?: SceneShader
}
export type Frame = { clock: number; visualTime: number; hero: App.Position }
export type Warden = App.WardenRenderOptions['battle']
export type Impact = ReturnType<typeof import('./wardrobe-rig.js').g>
export type Pipeline = ReturnType<typeof import('./wardrobe-rig.js').c>
export interface Startup {
  renderer: GPU.WebGPURenderer
  device: GPUDevice
  pipeline: Pipeline
  impact: Impact
  reduced: boolean
  flags: Flags
}
export type Compile = (render: () => void, particles: boolean) => void
export interface Emission {
  impact: Impact
  impulse: GPU.Vector4
  noise: import('../effects/forge.ts').Noise
}
export type CastParts = [
  import('../animation/library.ts').Stage,
  Awaited<ReturnType<typeof import('../animation/hammer.js').f>>,
  import('../animation/library.ts').Body | null,
]
