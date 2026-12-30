/** 内嵌 glTF 加载器用的类型。索引均指向同一 JSON 根对象的数组，二进制视图以字节计数。 */
import type * as Three from 'three'
import type { GLTFLoaderPlugin, GLTFParser, GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

export type Index = Record<string, number>
export type Transform = { texCoord?: number; rotation?: number; scale?: number[]; offset?: number[] }
export type TextureInfo = {
  index: number
  texCoord?: number
  strength?: number
  scale?: number
  extensions?: Record<string, Transform>
}
export type Attribute = Three.BufferAttribute | Three.InterleavedBufferAttribute
export type MaterialOptions = Three.MeshPhysicalMaterialParameters
export type MaterialSource = {
  name?: string
  doubleSided?: boolean
  alphaMode?: string
  alphaCutoff?: number
  emissiveFactor?: number[]
  normalTexture?: TextureInfo
  emissiveTexture?: TextureInfo
  occlusionTexture?: TextureInfo
  pbrMetallicRoughness?: {
    metallicFactor?: number
    roughnessFactor?: number
    baseColorFactor?: number[]
    metallicRoughnessTexture?: TextureInfo
    baseColorTexture?: TextureInfo
  }
}
type PrimitiveData = { bufferView: number; attributes: Index; indices: number }
export type Primitive = {
  mode?: number
  material?: number
  indices?: number
  attributes: Index
  targets?: Index[]
  extensions?: Record<string, PrimitiveData>
}
export type Mesh = {
  name?: string
  primitives: Primitive[]
  isSkinnedMesh?: boolean
  weights?: number[]
  extras?: { targetNames?: string[] }
}
type Component = 5120 | 5121 | 5122 | 5123 | 5125 | 5126
type SparseView = { bufferView: number; byteOffset?: number }
type Accessor = {
  componentType: Component
  count: number
  type: 'SCALAR' | 'VEC2' | 'VEC3' | 'VEC4' | 'MAT2' | 'MAT3' | 'MAT4'
  normalized?: boolean
  byteOffset?: number
  bufferView?: number
  min?: number[]
  max?: number[]
  sparse?: { count: number; indices: SparseView & { componentType: Component }; values: SparseView }
}
type Node = {
  name?: string
  children?: number[]
  mesh?: number
  skin?: number
  isBone?: boolean
  camera?: number
  weights?: number[]
  matrix?: number[]
  translation?: number[]
  rotation?: number[]
  scale?: number[]
}
export type Target = { path: 'translation' | 'rotation' | 'scale' | 'weights'; node: number }
export type Sampler = { input: number; output: number; interpolation?: 'CUBICSPLINE' | 'LINEAR' | 'STEP' }
type Animation = {
  name?: string
  samplers: Sampler[]
  channels: { sampler: number; target: Target }[]
  parameters?: number[]
}
type Projection = { znear: number; zfar: number; yfov: number; aspectRatio?: number; xmag: number; ymag: number }
type Camera = {
  name?: string
  type: 'perspective' | 'orthographic'
  perspective?: Projection
  orthographic?: Projection
}
type TextureSampler = {
  magFilter: 9728 | 9729
  minFilter: 9728 | 9729 | 9984 | 9985 | 9986 | 9987
  wrapS: 33071 | 33648 | 10497
  wrapT: 33071 | 33648 | 10497
}
export type Properties = { extras?: object; extensions?: Record<string, object> }
export type Decorated = { userData: object & { gltfExtensions?: Record<string, object> } }
export type Collection = Exclude<
  keyof Document,
  keyof Properties | 'asset' | 'scene' | 'extensionsUsed' | 'extensionsRequired'
>
export type Instances = (Three.Group & { children: Three.Mesh[] }) | (Three.Mesh & { isGroup?: false })
export type Document = Properties & {
  asset: { version: string }
  scene?: number
  extensionsUsed?: string[]
  extensionsRequired?: string[]
  scenes: (Properties & { name?: string; nodes: number[] })[]
  nodes: (Node & Properties)[]
  meshes: (Mesh & Properties)[]
  materials: (MaterialSource & Properties)[]
  buffers: { uri: string; type?: string }[]
  bufferViews: {
    buffer: number
    byteLength: number
    byteOffset?: number
    byteStride?: number
  }[]
  accessors: Accessor[]
  images: (Properties & { name?: string; uri: string; mimeType?: string; bufferView?: number })[]
  textures: { name?: string; source: number; sampler: number }[]
  samplers: TextureSampler[]
  cameras: (Camera & Properties)[]
  animations: (Animation & Properties)[]
  skins: { joints: number[]; inverseBindMatrices?: number }[]
}

export type Options = Omit<GLTFParser['options'], 'ktx2Loader' | 'meshoptDecoder'> &
  Pick<GLTFLoader, 'ktx2Loader' | 'meshoptDecoder'>
export type Draco = NonNullable<GLTFLoader['dracoLoader']> & {
  decodeDracoFile(
    buffer: ArrayBuffer,
    ready: (geometry: Three.BufferGeometry) => void,
    index: Index,
    constructors: Record<string, string>,
    colorSpace: string,
    fail: (reason: Error) => void,
  ): void
}
export type TextureSource = {
  isKTX2Loader?: boolean
  isImageBitmapLoader?: boolean
  load(
    url: string,
    onLoad: (image: Three.Texture | ImageBitmap) => void,
    progress: undefined,
    onError: (error: unknown) => void,
  ): void
  parse?(buffer: ArrayBuffer, onLoad: (image: Three.Texture) => void, onError: (error: Error) => void): void
}
export type Texture = Three.Texture & { isCompressedTexture?: boolean }
export type Refs = { refs: Index; uses: Index }
export type Parser = GLTFParser & {
  _addNodeRef(cache: Refs, index: number): void
  _getNodeRef<T extends Three.Object3D>(cache: Refs, index: number, node: T): T
  cache: Cache
}
export type Plugin = Omit<GLTFLoaderPlugin, 'name' | 'loadTexture' | 'loadMesh' | 'createNodeMesh'> & {
  name?: string
  loadTexture?(index: number): Promise<Three.Texture | null> | null
  loadMesh?(index: number): Promise<Three.Object3D> | null
  createNodeMesh?(index: number): Promise<Three.Object3D> | null

  _markDefs?(): void
  loadAnimation?(index: number): Promise<Three.AnimationClip>
  getDependency?<K extends keyof Dependency>(type: K, index: number): Promise<Dependency[K]> | undefined
}
export type Plugins = Record<string, Plugin>
export type Extensions = Record<string, object | true>
type Material = Three.Material & {
  color: Three.Color
  map: Three.Texture | null
  flatShading?: boolean
  normalScale?: Three.Vector2
  clearcoatNormalScale?: Three.Vector2
}
export type Model = Three.Object3D & {
  isPoints?: boolean
  isLine?: boolean
  material: Material
  geometry: Three.BufferGeometry
}
export type Animated = Three.Object3D & { isGroup?: boolean; morphTargetInfluences?: number[] }
export type Track = Three.KeyframeTrack & {
  createInterpolant?: ((result: Three.TypedArray) => Three.Interpolant) & {
    isInterpolantFactoryMethodGLTFCubicSpline?: boolean
  }
}
export type ExtensionHooks = {
  KHR_binary_glTF: { body: ArrayBuffer }
  KHR_texture_transform: { extendTexture(texture: Three.Texture, transform: Transform): Three.Texture }
  KHR_materials_unlit: {
    getMaterialType(): typeof Three.MeshBasicMaterial
    extendParams(params: MaterialOptions, source: MaterialSource, loader: TextureLoader): Promise<object[]>
  }
  KHR_draco_mesh_compression: { decodePrimitive(geometry: Primitive, parser: Reader): Promise<Three.BufferGeometry> }
}
export type TextureLoader = {
  assignTexture(
    params: MaterialOptions,
    name: string,
    data: TextureInfo,
    colorSpace?: string,
  ): Promise<Three.Texture | null>
}
export type Cache = {
  DefaultMaterial?: Three.MeshStandardMaterial
  get<T extends object>(key: string): T | null | undefined
  add(key: string, item: object | null | undefined): void
  remove(key: string): void
  removeAll(): void
}
export interface Dependency {
  accessor: Attribute
  buffer: ArrayBuffer
  bufferView: ArrayBuffer
  material: Three.MeshStandardMaterial | Three.MeshBasicMaterial
  texture: Texture | null
  scene: Three.Group
  camera: Three.Camera
  animation: Three.AnimationClip
  skin: Three.Skeleton
  mesh: Three.Object3D
  node: Three.Object3D
}
export type Reader = {
  json: Pick<Document, 'accessors'>
  getDependency<K extends keyof Dependency>(kind: K, index: number): Promise<Dependency[K]>
}

/** 游戏内置加载器会把格式解析错误和传输错误交给同一个回调。 */
export interface Loader extends Three.Loader<import('three/addons/loaders/GLTFLoader.js').GLTF> {
  dracoLoader: GLTFLoader['dracoLoader']
  ktx2Loader: GLTFLoader['ktx2Loader']
  meshoptDecoder: GLTFLoader['meshoptDecoder']
  pluginCallbacks: Parameters<GLTFLoader['register']>[0][]
  setDRACOLoader(loader: GLTFLoader['dracoLoader']): this
  setKTX2Loader(loader: GLTFLoader['ktx2Loader']): this
  setMeshoptDecoder(decoder: GLTFLoader['meshoptDecoder']): this
  register(callback: Parameters<GLTFLoader['register']>[0]): this
  unregister(callback: Parameters<GLTFLoader['register']>[0]): this
  parse(
    data: ArrayBuffer | string,
    path: string,
    onLoad: Parameters<GLTFLoader['parse']>[2],
    onError?: (error: Error | ErrorEvent) => void,
  ): void
  parseAsync: GLTFLoader['parseAsync']
}
