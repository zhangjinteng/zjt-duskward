import { mapClips } from '../src/animation/clips.js'
import type { Weapon } from '../src/core/loadout.ts'
import { isWeapon } from './combat.ts'
import {
  count,
  dict,
  finite,
  id,
  list,
  natural,
  nullable,
  oneOf,
  positive,
  read,
  record,
  shape,
  type Checked,
} from './guards.ts'

export type Vec3 = readonly [x: number, y: number, z: number]
export type Rotation = readonly [x: number, y: number, z: number, w: number]
export type Matrix4 = readonly [...Rotation, ...Rotation, ...Rotation, ...Rotation]
export type Bone = readonly [name: string, parent: number, ...position: Vec3]
export type JointDelta = readonly [...Vec3, ...Rotation, ...Vec3]
const numbers = list(finite)
const rotation = (v: unknown): v is Rotation => numbers(v) && v.length === 4
const matrix = (v: unknown): v is Matrix4 => numbers(v) && v.length === 16
const delta = (v: unknown): v is JointDelta => numbers(v) && v.length === 10
const bone = (v: unknown): v is Bone =>
  Array.isArray(v) && v.length === 5 && id(v[0]) && Number.isSafeInteger(v[1]) && numbers(v.slice(2))
const target = shape({ name: id, rotation, scale: finite, deltas: list(nullable(delta)) })
const driver = shape({
  source: id,
  bones: list(id),
  axis: oneOf('X', 'Y', 'Z'),
  distance: oneOf('SwingAngle', 'Quaternion'),
  radius: positive,
  threshold: finite,
  lod: natural,
  base: natural,
  targets: list(target),
})
const shell = shape({ vertices: count, bones: list(bone), rotations: list(rotation), drivers: list(driver) })
const geometry = { vertices: count, indices: count }
const rig = {
  count,
  stride: count,
  keys: list(id),
  clips: dict(shape({ frames: count, seconds: positive, offset: natural })),
}
const socket = shape({ joint: natural, transform: matrix })
const cast = shape({
  geometry: shape({ hero: shape({ ...geometry, shell }), boss: shape(geometry), hammer: shape(geometry) }),
  hero: shape({ ...rig, sockets: list(socket) }),
  boss: shape(rig),
})
export type Cast = Checked<typeof cast>
export type Rig = Cast['hero'] | Cast['boss']
export type Mesh = Cast['geometry']['boss']
export type Shell = Cast['geometry']['hero']['shell']
export type Socket = Checked<typeof socket>

export function readCast(data: unknown): Cast {
  const result = read(cast, data, 'cast/index')
  const { hero, boss, geometry } = result
  const { bones, rotations, drivers } = geometry.hero.shell
  const names = new Set(bones.map(([name]) => name))
  if (
    !bones.length ||
    names.size !== bones.length ||
    rotations.length !== bones.length ||
    bones.some(([, parent], i) => (i === 0 ? parent !== -1 : parent < 0 || parent >= i))
  )
    throw new TypeError('Broken shell hierarchy')
  for (const d of drivers) {
    if (
      !names.has(d.source) ||
      d.bones.some((name) => !names.has(name)) ||
      d.base >= d.targets.length ||
      d.targets.some((t) => t.deltas.length !== d.bones.length)
    )
      throw new TypeError('Broken driver ' + d.source)
  }
  if (hero.sockets.some((s) => s.joint >= hero.count)) throw new RangeError('Broken socket')
  for (const track of [hero, boss]) {
    if (track.stride !== 8 * track.count + 3 * track.keys.length) throw new RangeError('Broken rig stride')
  }
  return result
}

export function verifyPoses(rig: Rig, buffer: ArrayBuffer): void {
  const values = new Float32Array(buffer)
  let offset = 0
  for (const clip of Object.values(rig.clips).sort((a, b) => a.offset - b.offset)) {
    if (clip.offset !== offset) throw new RangeError('Pose gap or overlap')
    offset += (clip.frames + 1) * rig.stride
  }
  if (offset !== values.length || !values.every(Number.isFinite)) throw new RangeError('Invalid pose data')
}

// This is the 17-float GPU layout in animation/skeleton.js. The shell palette
// is larger than the 66-joint motion rig. Keep the shipped weights untouched.
export function verifyMesh(mesh: Mesh, palette: number, buffer: ArrayBuffer): void {
  const n = mesh.vertices * 17
  if (!count(palette) || mesh.indices % 3 || buffer.byteLength !== 4 * (n + mesh.indices))
    throw new RangeError('Invalid triangle buffer')
  const values = new Float32Array(buffer, 0, n)
  const faces = new Uint32Array(buffer, n * 4)
  if (!values.every(Number.isFinite) || faces.some((i) => i >= mesh.vertices))
    throw new RangeError('Invalid geometry')
  for (let i = 0; i < n; i += 17) {
    let total = 0
    for (let k = i + 8; k < i + 12; k++) {
      const joint = values[k]!
      const weight = values[k + 4]!
      if (!natural(joint) || joint >= palette || weight < 0 || weight > 1)
        throw new RangeError('Invalid skin')
      total += weight
    }
    if (total <= 0 || total > 1.0001) throw new RangeError('Invalid skin weight sum')
  }
}

export interface Motion {
  readonly id: string
  readonly weapon: Weapon | 'sword'
  readonly frames: number
  readonly seconds: number
  readonly gripStride?: 0 | 7 | 10 | 14
  readonly anchors?: number
  readonly footLocks?: readonly [left: readonly number[], right: readonly number[]]
}
const motion = (v: unknown): v is Motion =>
  record(v) &&
  id(v.id) &&
  (isWeapon(v.weapon) || v.weapon === 'sword') &&
  count(v.frames) &&
  positive(v.seconds) &&
  (v.gripStride === undefined || (finite(v.gripStride) && [0, 7, 10, 14].includes(v.gripStride))) &&
  (v.anchors === undefined || (natural(v.anchors) && v.anchors !== 1)) &&
  (v.footLocks === undefined || (list(numbers)(v.footLocks) && v.footLocks.length === 2))
const motionPack = shape({ count, stride: count, clips: list(motion) })
export type MotionPack = Checked<typeof motionPack>
const floats = (v: unknown): v is Float32Array => v instanceof Float32Array
const decoded = shape({
  id,
  frames: count,
  seconds: positive,
  samples: floats,
  grips: nullable(floats),
  offset: natural,
})
export type DecodedClip = Checked<typeof decoded>

// The shared mapClips consumes poses and optional grips for every clip. As in
// animation/moves.js, each skill track then appends times and 8 XYZ anchors.
export function verifyMotions(rig: Rig, meta: unknown, buffer: ArrayBuffer): MotionPack {
  const pack = read(motionPack, meta, 'motion metadata')
  if (rig.count !== pack.count || rig.stride !== pack.stride || !pack.clips.length)
    throw new TypeError('Motion rig mismatch')
  let offset = 0
  function take(length: number) {
    if (!natural(length) || offset + length * 4 > buffer.byteLength)
      throw new RangeError('Incomplete motion data')
    const result = new Float32Array(buffer, offset, length)
    offset += result.byteLength
    if (!result.every(Number.isFinite)) throw new RangeError('Non-finite motion sample')
    return result
  }
  const clips = read(dict(decoded), mapClips(pack, take), 'decoded motion')
  const ids = new Set(Object.values(clips).map((c) => c.id))
  if (ids.size !== pack.clips.length) throw new TypeError('Duplicate motion ID')
  for (const { frames, footLocks, anchors } of pack.clips) {
    if (footLocks?.some((row) => row.length && row.length !== (frames + 1) * 2))
      throw new RangeError('Invalid foot lock length')
    if (!anchors) continue
    const times = take(anchors)
    if (times.some((t, i) => i > 0 && t <= times[i - 1]!)) throw new RangeError('Unordered anchors')
    take(anchors * 8 * 3)
  }
  if (offset !== buffer.byteLength) throw new RangeError('Unexpected motion data')
  return pack
}
