import { a as PI, atan2Angle, lengthXZ, shortestAngleDelta } from './unit.js'
var p = ['begin', 'step', 'link', 'again', 'land', 'timing', 'onEvade', 'projectile'],
  moveSlug = (t) =>
    t
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
function z(t, o) {
  if (!Array.isArray(o)) throw new TypeError(`Move ${t} lists hits that are not an array`)
  let n = 0
  for (let e of o) {
    if (!Number.isFinite(e.at) || e.at < n) throw new RangeError(`Move ${t} lists its hits out of order`)
    if (!(e.power > 0)) throw new RangeError(`Move ${t} has a hit without power`)
    n = e.at
  }
}
function validateMove(t) {
  if (!t.id) throw new TypeError('A move needs an id')
  for (let o of p)
    if (t[o] != null && typeof t[o] != 'function')
      throw new TypeError(`Move ${t.id} has a ${o} that is not a function`)
  return (
    t.hits != null && z(t.id, t.hits),
    Object.freeze({
      reaction: !1,
      ...t,
    })
  )
}
function indexMoves(t, o) {
  let n = new Map()
  for (let e of o) {
    if (n.has(e.id)) throw new RangeError(`${t} defines the move ${e.id} twice`)
    n.set(e.id, e)
  }
  return n
}
function advanceCues(t, o, n, e, s, r) {
  for (; !t.result && n.next < e.length && s >= e[n.next].at;) (r(t, o, n, e[n.next], n.next), n.next++)
}
var i = (t, o) => lengthXZ(o.x - t.x, o.z - t.z),
  circleArea = (t, o) => ({
    shape: 'circle',
    x: t.x,
    z: t.z,
    radius: o,
  }),
  outsideArea = (t, o) => ({
    shape: 'outside',
    x: t.x,
    z: t.z,
    radius: o,
  }),
  frontalArea = (t, o) => ({
    shape: 'front',
    x: t.x,
    z: t.z,
    radius: o,
  })
var stripArea = (t, o, n) => ({
    shape: 'strip',
    x: t.x,
    z: t.z,
    x2: o.x,
    z2: o.z,
    width: n,
  }),
  sectorArea = (t, o, n, e, s) => ({
    shape: 'sector',
    x: t.x,
    z: t.z,
    yaw: o,
    inner: n,
    outer: e,
    spread: s,
  })
function w(t, o, n) {
  let e = t.x2 - t.x,
    s = t.z2 - t.z,
    r = lengthXZ(e, s),
    h = ((o.x - t.x) * e + (o.z - t.z) * s) / r,
    d = ((o.x - t.x) * s - (o.z - t.z) * e) / r
  return h >= -n && h <= r + n && Math.abs(d) < t.width / 2 + n
}
var l = 0.01
function a(t, o, n) {
  let e = i(t, o)
  if (e < t.inner - n || e > t.outer + n) return !1
  if (t.spread >= PI) return !0
  let s = atan2Angle(o.x - t.x, o.z - t.z)
  return Math.abs(shortestAngleDelta(t.yaw, s)) <= t.spread + n / Math.max(e, l)
}
var v = {
  circle: (t, o, n) => i(t, o) < t.radius + n,
  outside: (t, o, n) => i(t, o) > t.radius - n,
  front: (t, o, n) => i(t, o) <= t.radius + n,
  band: (t, o, n) => Math.abs(i(t, o) - t.radius) < t.depth + n,
  strip: w,
  sector: a,
  union: (t, o, n) => t.parts.some((e) => inArea(e, o, n)),
}
function inArea(t, o, n = 0) {
  let e = v[t.shape]
  if (!e) throw new RangeError('Unknown shape: ' + t.shape)
  return e(t, o, n)
}
export {
  circleArea,
  outsideArea,
  frontalArea,
  stripArea,
  sectorArea,
  inArea,
  moveSlug,
  validateMove,
  indexMoves,
  advanceCues,
}
