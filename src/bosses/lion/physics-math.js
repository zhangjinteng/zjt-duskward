/** @import * as C from 'cannon-es' */
/** @import {LocalConstructor} from './physics-contracts.ts' */
  /** @typedef {{type:string;target?:object}} PhysicsEvent */
/** @typedef {(event:PhysicsEvent)=>void} EventListener */
// 刚体数学、矩阵与形状参数。
import { c as Ys, d as Us } from '../../combat/moves.js'

var lionUnit = /** @param {import('./contracts.ts').AttackContext} s */ (s) => /** @type {import('../../combat/lion.ts').LionUnit} */ (s.battle.combat.unit('lion')),
  beginPredatorMove = /** @param {import('./contracts.ts').AttackContext} s @param {string} t @param {import('./contracts.ts').AttackStart} n */ (s, t, n) => Ys(s.battle.combat, lionUnit(s), t, n),
  stepPredatorMove = /** @param {import('./contracts.ts').AttackContext} s @param {number} t */ (s, t) => Us(s.battle.combat, lionUnit(s), t)
var /** @type {typeof import('cannon-es').Mat3} */ PhysicsMatrix3 = class s {
    /** @param {number[]} [elements] */
    constructor(elements) {
      ;(elements === void 0 && (elements = [0, 0, 0, 0, 0, 0, 0, 0, 0]), (this.elements = elements))
    }
    identity() {
      let elements = this.elements
      ;((elements[0] = 1),
        (elements[1] = 0),
        (elements[2] = 0),
        (elements[3] = 0),
        (elements[4] = 1),
        (elements[5] = 0),
        (elements[6] = 0),
        (elements[7] = 0),
        (elements[8] = 1))
    }
    setZero() {
      let elements = this.elements
      ;((elements[0] = 0),
        (elements[1] = 0),
        (elements[2] = 0),
        (elements[3] = 0),
        (elements[4] = 0),
        (elements[5] = 0),
        (elements[6] = 0),
        (elements[7] = 0),
        (elements[8] = 0))
    }
    /** @param {C.Vec3} position2 */
    setTrace(position2) {
      let elements = this.elements
      ;((elements[0] = position2.x), (elements[4] = position2.y), (elements[8] = position2.z))
    }
    /** @param {C.Vec3} [position2] */
    getTrace(position2) {
      position2 === void 0 && (position2 = new p())
      let elements = this.elements
      return ((position2.x = elements[0]), (position2.y = elements[4]), (position2.z = elements[8]), position2)
    }
    /** @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    vmult(position2, position3) {
      position3 === void 0 && (position3 = new p())
      let elements = this.elements,
        i = position2.x,
        o = position2.y,
        r = position2.z
      return (
        (position3.x = elements[0] * i + elements[1] * o + elements[2] * r),
        (position3.y = elements[3] * i + elements[4] * o + elements[5] * r),
        (position3.z = elements[6] * i + elements[7] * o + elements[8] * r),
        position3
      )
    }
    /** @param {number} t */
    smult(t) {
      for (let index = 0; index < this.elements.length; index++) this.elements[index] *= t
    }
    /** @param {C.Mat3} t @param {C.Mat3} [n] */
    mmult(t, n) {
      n === void 0 && (n = new s())
      let elements = this.elements,
        elements2 = t.elements,
        elements3 = n.elements,
        element = elements[0],
        element2 = elements[1],
        element3 = elements[2],
        element4 = elements[3],
        h = elements[4],
        d = elements[5],
        u = elements[6],
        f = elements[7],
        m = elements[8],
        g = elements2[0],
        y = elements2[1],
        w = elements2[2],
        v = elements2[3],
        b = elements2[4],
        M = elements2[5],
        z = elements2[6],
        A = elements2[7],
        x = elements2[8]
      return (
        (elements3[0] = element * g + element2 * v + element3 * z),
        (elements3[1] = element * y + element2 * b + element3 * A),
        (elements3[2] = element * w + element2 * M + element3 * x),
        (elements3[3] = element4 * g + h * v + d * z),
        (elements3[4] = element4 * y + h * b + d * A),
        (elements3[5] = element4 * w + h * M + d * x),
        (elements3[6] = u * g + f * v + m * z),
        (elements3[7] = u * y + f * b + m * A),
        (elements3[8] = u * w + f * M + m * x),
        n
      )
    }
    /** @param {C.Vec3} position2 @param {C.Mat3} [n] */
    scale(position2, n) {
      n === void 0 && (n = new s())
      let elements = this.elements,
        elements2 = n.elements
      for (let index = 0; index !== 3; index++)
        ((elements2[3 * index + 0] = position2.x * elements[3 * index + 0]),
          (elements2[3 * index + 1] = position2.y * elements[3 * index + 1]),
          (elements2[3 * index + 2] = position2.z * elements[3 * index + 2]))
      return n
    }
    /** @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    solve(position2, position3) {
      position3 === void 0 && (position3 = new p())
      let e = 3,
        i = 4,
        o = [],
        r,
        a
      for (r = 0; r < e * i; r++) o.push(0)
      for (r = 0; r < 3; r++) for (a = 0; a < 3; a++) o[r + i * a] = this.elements[r + 3 * a]
      ;((o[3] = position2.x), (o[7] = position2.y), (o[11] = position2.z))
      let c = 3,
        l = c,
        h,
        d = 4,
        u
      do {
        if (((r = l - c), o[r + i * r] === 0)) {
          for (a = r + 1; a < l; a++)
            if (o[r + i * a] !== 0) {
              h = d
              do ((u = d - h), (o[u + i * r] += o[u + i * a]))
              while (--h)
              break
            }
        }
        if (o[r + i * r] !== 0)
          for (a = r + 1; a < l; a++) {
            /** @type {number} */
            let f = o[r + i * a] / o[r + i * r]
            h = d
            do ((u = d - h), (o[u + i * a] = u <= r ? 0 : o[u + i * a] - o[u + i * r] * f))
            while (--h)
          }
      } while (--c)
      if (
        ((position3.z = o[2 * i + 3] / o[2 * i + 2]),
        (position3.y = (o[1 * i + 3] - o[1 * i + 2] * position3.z) / o[1 * i + 1]),
        (position3.x = (o[0 * i + 3] - o[0 * i + 2] * position3.z - o[0 * i + 1] * position3.y) / o[0 * i + 0]),
        isNaN(position3.x) || isNaN(position3.y) || isNaN(position3.z) || position3.x === 1 / 0 || position3.y === 1 / 0 || position3.z === 1 / 0)
      )
        throw `Could not solve equation! Got x=[${position3.toString()}], b=[${position2.toString()}], A=[${this.toString()}]`
      return position3
    }
    /** @overload @param {number} t @param {number} n @returns {number} */
    /** @overload @param {number} t @param {number} n @param {number} e @returns {void} */
    /** @param {number} t @param {number} n @param {number} [e] */
    e(t, n, e) {
      if (e === void 0) return this.elements[n + 3 * t]
      this.elements[n + 3 * t] = e
    }
    /** @param {C.Mat3} t */
    copy(t) {
      for (let index = 0; index < t.elements.length; index++) this.elements[index] = t.elements[index]
      return this
    }
    toString() {
      let t = ''
      for (let index = 0; index < 9; index++) t += this.elements[index] + ','
      return t
    }
    /** @param {C.Mat3} [t] */
    reverse(t) {
      t === void 0 && (t = new s())
      let n = 3,
        e = 6,
        i = hr,
        o,
        r
      for (o = 0; o < 3; o++) for (r = 0; r < 3; r++) i[o + e * r] = this.elements[o + 3 * r]
      ;((i[3] = 1),
        (i[9] = 0),
        (i[15] = 0),
        (i[4] = 0),
        (i[10] = 1),
        (i[16] = 0),
        (i[5] = 0),
        (i[11] = 0),
        (i[17] = 1))
      let a = 3,
        c = a,
        l,
        h = e,
        d
      do {
        if (((o = c - a), i[o + e * o] === 0)) {
          for (r = o + 1; r < c; r++)
            if (i[o + e * r] !== 0) {
              l = h
              do ((d = h - l), (i[d + e * o] += i[d + e * r]))
              while (--l)
              break
            }
        }
        if (i[o + e * o] !== 0)
          for (r = o + 1; r < c; r++) {
            let u = i[o + e * r] / i[o + e * o]
            l = h
            do ((d = h - l), (i[d + e * r] = d <= o ? 0 : i[d + e * r] - i[d + e * o] * u))
            while (--l)
          }
      } while (--a)
      o = 2
      do {
        r = o - 1
        do {
          let u = i[o + e * r] / i[o + e * o]
          l = e
          do ((d = e - l), (i[d + e * r] = i[d + e * r] - i[d + e * o] * u))
          while (--l)
        } while (r--)
      } while (--o)
      o = 2
      do {
        let u = 1 / i[o + e * o]
        l = e
        do ((d = e - l), (i[d + e * o] = i[d + e * o] * u))
        while (--l)
      } while (o--)
      o = 2
      do {
        r = 2
        do {
          if (((d = i[n + r + e * o]), isNaN(d) || d === 1 / 0))
            throw `Could not reverse! A=[${this.toString()}]`
          t.e(o, r, d)
        } while (r--)
      } while (o--)
      return t
    }
    /** @param {C.Quaternion} position2 */
    setRotationFromQuaternion(position2) {
      let n = position2.x,
        e = position2.y,
        i = position2.z,
        o = position2.w,
        r = n + n,
        a = e + e,
        c = i + i,
        l = n * r,
        h = n * a,
        d = n * c,
        u = e * a,
        f = e * c,
        m = i * c,
        g = o * r,
        y = o * a,
        w = o * c,
        elements = this.elements
      return (
        (elements[0] = 1 - (u + m)),
        (elements[1] = h - w),
        (elements[2] = d + y),
        (elements[3] = h + w),
        (elements[4] = 1 - (l + m)),
        (elements[5] = f - g),
        (elements[6] = d - y),
        (elements[7] = f + g),
        (elements[8] = 1 - (l + u)),
        this
      )
    }
    /** @param {C.Mat3} [t] */
    transpose(t) {
      t === void 0 && (t = new s())
      let elements = this.elements,
        elements2 = t.elements,
        i
      return (
        (elements2[0] = elements[0]),
        (elements2[4] = elements[4]),
        (elements2[8] = elements[8]),
        (i = elements[1]),
        (elements2[1] = elements[3]),
        (elements2[3] = i),
        (i = elements[2]),
        (elements2[2] = elements[6]),
        (elements2[6] = i),
        (i = elements[5]),
        (elements2[5] = elements[7]),
        (elements2[7] = i),
        t
      )
    }
  },
  hr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  /** @type {typeof import('cannon-es').Vec3} */ p = class s {
    /** @param {number} [t] @param {number} [n] @param {number} [e] */
    constructor(t, n, e) {
      ;(t === void 0 && (t = 0),
        n === void 0 && (n = 0),
        e === void 0 && (e = 0),
        (this.x = t),
        (this.y = n),
        (this.z = e))
    }
    /** @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    cross(position2, position3) {
      position3 === void 0 && (position3 = new s())
      let e = position2.x,
        i = position2.y,
        o = position2.z,
        r = this.x,
        a = this.y,
        c = this.z
      return ((position3.x = a * o - c * i), (position3.y = c * e - r * o), (position3.z = r * i - a * e), position3)
    }
    /** @param {number} t @param {number} n @param {number} e */
    set(t, n, e) {
      return ((this.x = t), (this.y = n), (this.z = e), this)
    }
    setZero() {
      this.x = this.y = this.z = 0
    }
    /** @overload @param {C.Vec3} position2 @returns {C.Vec3} */
    /** @overload @param {C.Vec3} position2 @param {C.Vec3} position3 @returns {void} */
    /** @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    vadd(position2, position3) {
      if (position3) ((position3.x = position2.x + this.x), (position3.y = position2.y + this.y), (position3.z = position2.z + this.z))
      else return new s(this.x + position2.x, this.y + position2.y, this.z + position2.z)
    }
    /** @overload @param {C.Vec3} position2 @returns {C.Vec3} */
    /** @overload @param {C.Vec3} position2 @param {C.Vec3} position3 @returns {void} */
    /** @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    vsub(position2, position3) {
      if (position3) ((position3.x = this.x - position2.x), (position3.y = this.y - position2.y), (position3.z = this.z - position2.z))
      else return new s(this.x - position2.x, this.y - position2.y, this.z - position2.z)
    }
    crossmat() {
      return new PhysicsMatrix3([0, -this.z, this.y, this.z, 0, -this.x, -this.y, this.x, 0])
    }
    normalize() {
      let t = this.x,
        n = this.y,
        e = this.z,
        root = Math.sqrt(t * t + n * n + e * e)
      if (root > 0) {
        let o = 1 / root
        ;((this.x *= o), (this.y *= o), (this.z *= o))
      } else ((this.x = 0), (this.y = 0), (this.z = 0))
      return root
    }
    /** @param {C.Vec3} [position2] */
    unit(position2) {
      position2 === void 0 && (position2 = new s())
      let n = this.x,
        e = this.y,
        i = this.z,
        root = Math.sqrt(n * n + e * e + i * i)
      return (
        root > 0
          ? ((root = 1 / root), (position2.x = n * root), (position2.y = e * root), (position2.z = i * root))
          : ((position2.x = 1), (position2.y = 0), (position2.z = 0)),
        position2
      )
    }
    length() {
      let t = this.x,
        n = this.y,
        e = this.z
      return Math.sqrt(t * t + n * n + e * e)
    }
    lengthSquared() {
      return this.dot(this)
    }
    /** @param {C.Vec3} position2 */
    distanceTo(position2) {
      let n = this.x,
        e = this.y,
        i = this.z,
        o = position2.x,
        r = position2.y,
        a = position2.z
      return Math.sqrt((o - n) * (o - n) + (r - e) * (r - e) + (a - i) * (a - i))
    }
    /** @param {C.Vec3} position2 */
    distanceSquared(position2) {
      let n = this.x,
        e = this.y,
        i = this.z,
        o = position2.x,
        r = position2.y,
        a = position2.z
      return (o - n) * (o - n) + (r - e) * (r - e) + (a - i) * (a - i)
    }
    /** @param {number} t @param {C.Vec3} [position2] */
    scale(t, position2) {
      position2 === void 0 && (position2 = new s())
      let e = this.x,
        i = this.y,
        o = this.z
      return ((position2.x = t * e), (position2.y = t * i), (position2.z = t * o), position2)
    }
    /** @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    vmul(position2, position3) {
      return (
        position3 === void 0 && (position3 = new s()),
        (position3.x = position2.x * this.x),
        (position3.y = position2.y * this.y),
        (position3.z = position2.z * this.z),
        position3
      )
    }
    /** @param {number} t @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    addScaledVector(t, position2, position3) {
      return (
        position3 === void 0 && (position3 = new s()),
        (position3.x = this.x + t * position2.x),
        (position3.y = this.y + t * position2.y),
        (position3.z = this.z + t * position2.z),
        position3
      )
    }
    /** @param {C.Vec3} position2 */
    dot(position2) {
      return this.x * position2.x + this.y * position2.y + this.z * position2.z
    }
    isZero() {
      return this.x === 0 && this.y === 0 && this.z === 0
    }
    /** @param {C.Vec3} [position2] @returns {C.Vec3} */
    negate(position2) {
      return (position2 === void 0 && (position2 = new s()), (position2.x = -this.x), (position2.y = -this.y), (position2.z = -this.z), position2)
    }
    /** @param {C.Vec3} t @param {C.Vec3} n */
    tangents(t, n) {
      let e = this.length()
      if (e > 0) {
        let i = ur,
          o = 1 / e
        i.set(this.x * o, this.y * o, this.z * o)
        let r = dr
        ;(Math.abs(i.x) < 0.9 ? (r.set(1, 0, 0), i.cross(r, t)) : (r.set(0, 1, 0), i.cross(r, t)),
          i.cross(t, n))
      } else (t.set(1, 0, 0), n.set(0, 1, 0))
    }
    toString() {
      return `${this.x},${this.y},${this.z}`
    }
    /** @returns {[number,number,number]} */
    toArray() {
      return [this.x, this.y, this.z]
    }
    /** @param {C.Vec3} position2 */
    copy(position2) {
      return ((this.x = position2.x), (this.y = position2.y), (this.z = position2.z), this)
    }
    /** @param {C.Vec3} position2 @param {number} n @param {C.Vec3} position3 */
    lerp(position2, n, position3) {
      let i = this.x,
        o = this.y,
        r = this.z
      ;((position3.x = i + (position2.x - i) * n), (position3.y = o + (position2.y - o) * n), (position3.z = r + (position2.z - r) * n))
    }
    /** @param {C.Vec3} position2 @param {number} [n] */
    almostEquals(position2, n) {
      return (
        n === void 0 && (n = 1e-6),
        !(Math.abs(this.x - position2.x) > n || Math.abs(this.y - position2.y) > n || Math.abs(this.z - position2.z) > n)
      )
    }
    /** @param {number} [t] */
    almostZero(t) {
      return (
        t === void 0 && (t = 1e-6),
        !(Math.abs(this.x) > t || Math.abs(this.y) > t || Math.abs(this.z) > t)
      )
    }
    /** @param {C.Vec3} t @param {number} [n] @returns {boolean} */
    isAntiparallelTo(t, n) {
      return (this.negate(Pi), Pi.almostEquals(t, n))
    }
    clone() {
      return new s(this.x, this.y, this.z)
    }
  }
p.ZERO = new p(0, 0, 0)
p.UNIT_X = new p(1, 0, 0)
p.UNIT_Y = new p(0, 1, 0)
p.UNIT_Z = new p(0, 0, 1)
var ur = new p(),
  dr = new p(),
  Pi = new p(),
  /** @type {typeof import('cannon-es').AABB} */ ft = class s {
    /** @param {ConstructorParameters<typeof C.AABB>[0]} [t] */
    constructor(t) {
      ;(t === void 0 && (t = {}),
        (this.lowerBound = new p()),
        (this.upperBound = new p()),
        t.lowerBound && this.lowerBound.copy(t.lowerBound),
        t.upperBound && this.upperBound.copy(t.upperBound))
    }
    /** @param {C.Vec3[]} t @param {C.Vec3} [n] @param {C.Quaternion} [e] @param {number} [i] */
    setFromPoints(t, n, e, i) {
      let lowerBound = this.lowerBound,
        upperBound = this.upperBound,
        a = e
      ;(lowerBound.copy(t[0]), a && a.vmult(lowerBound, lowerBound), upperBound.copy(lowerBound))
      for (let index = 1; index < t.length; index++) {
        let position2 = t[index]
        ;(a && (a.vmult(position2, _i), (position2 = _i)),
          position2.x > upperBound.x && (upperBound.x = position2.x),
          position2.x < lowerBound.x && (lowerBound.x = position2.x),
          position2.y > upperBound.y && (upperBound.y = position2.y),
          position2.y < lowerBound.y && (lowerBound.y = position2.y),
          position2.z > upperBound.z && (upperBound.z = position2.z),
          position2.z < lowerBound.z && (lowerBound.z = position2.z))
      }
      return (
        n && (n.vadd(lowerBound, lowerBound), n.vadd(upperBound, upperBound)),
        i && ((lowerBound.x -= i), (lowerBound.y -= i), (lowerBound.z -= i), (upperBound.x += i), (upperBound.y += i), (upperBound.z += i)),
        this
      )
    }
    /** @param {C.AABB} t */
    copy(t) {
      return (this.lowerBound.copy(t.lowerBound), this.upperBound.copy(t.upperBound), this)
    }
    clone() {
      return new s().copy(this)
    }
    /** @param {C.AABB} t */
    extend(t) {
      ;((this.lowerBound.x = Math.min(this.lowerBound.x, t.lowerBound.x)),
        (this.upperBound.x = Math.max(this.upperBound.x, t.upperBound.x)),
        (this.lowerBound.y = Math.min(this.lowerBound.y, t.lowerBound.y)),
        (this.upperBound.y = Math.max(this.upperBound.y, t.upperBound.y)),
        (this.lowerBound.z = Math.min(this.lowerBound.z, t.lowerBound.z)),
        (this.upperBound.z = Math.max(this.upperBound.z, t.upperBound.z)))
    }
    /** @param {C.AABB} t */
    overlaps(t) {
      let lowerBound = this.lowerBound,
        upperBound = this.upperBound,
        lowerBound2 = t.lowerBound,
        upperBound2 = t.upperBound,
        r = (lowerBound2.x <= upperBound.x && upperBound.x <= upperBound2.x) || (lowerBound.x <= upperBound2.x && upperBound2.x <= upperBound.x),
        a = (lowerBound2.y <= upperBound.y && upperBound.y <= upperBound2.y) || (lowerBound.y <= upperBound2.y && upperBound2.y <= upperBound.y),
        c = (lowerBound2.z <= upperBound.z && upperBound.z <= upperBound2.z) || (lowerBound.z <= upperBound2.z && upperBound2.z <= upperBound.z)
      return r && a && c
    }
    volume() {
      let lowerBound = this.lowerBound,
        upperBound = this.upperBound
      return (upperBound.x - lowerBound.x) * (upperBound.y - lowerBound.y) * (upperBound.z - lowerBound.z)
    }
    /** @param {C.AABB} t */
    contains(t) {
      let lowerBound = this.lowerBound,
        upperBound = this.upperBound,
        lowerBound2 = t.lowerBound,
        upperBound2 = t.upperBound
      return lowerBound.x <= lowerBound2.x && upperBound.x >= upperBound2.x && lowerBound.y <= lowerBound2.y && upperBound.y >= upperBound2.y && lowerBound.z <= lowerBound2.z && upperBound.z >= upperBound2.z
    }
    /** @param {C.Vec3} t
     * @param {C.Vec3} n
     * @param {C.Vec3} e
     * @param {C.Vec3} i
     * @param {C.Vec3} o
     * @param {C.Vec3} r
     * @param {C.Vec3} a
     * @param {C.Vec3} c */
    getCorners(t, n, e, i, o, r, a, c) {
      let lowerBound = this.lowerBound,
        upperBound = this.upperBound
      ;(t.copy(lowerBound),
        n.set(upperBound.x, lowerBound.y, lowerBound.z),
        e.set(upperBound.x, upperBound.y, lowerBound.z),
        i.set(lowerBound.x, upperBound.y, upperBound.z),
        o.set(upperBound.x, lowerBound.y, upperBound.z),
        r.set(lowerBound.x, upperBound.y, lowerBound.z),
        a.set(lowerBound.x, lowerBound.y, upperBound.z),
        c.copy(upperBound))
    }
    /** @param {C.Transform} t @param {C.AABB} n */
    toLocalFrame(t, n) {
      let e = Ri,
        i = e[0],
        o = e[1],
        r = e[2],
        a = e[3],
        c = e[4],
        l = e[5],
        h = e[6],
        d = e[7]
      this.getCorners(i, o, r, a, c, l, h, d)
      for (let index = 0; index !== 8; index++) {
        let f = e[index]
        t.pointToLocal(f, f)
      }
      return n.setFromPoints(e)
    }
    /** @param {C.Transform} t @param {C.AABB} n */
    toWorldFrame(t, n) {
      let e = Ri,
        i = e[0],
        o = e[1],
        r = e[2],
        a = e[3],
        c = e[4],
        l = e[5],
        h = e[6],
        d = e[7]
      this.getCorners(i, o, r, a, c, l, h, d)
      for (let index = 0; index !== 8; index++) {
        let f = e[index]
        t.pointToWorld(f, f)
      }
      return n.setFromPoints(e)
    }
    /** @param {C.Ray} t */
    overlapsRay(t) {
      let { direction, from } = t,
        i = 1 / direction.x,
        o = 1 / direction.y,
        r = 1 / direction.z,
        a = (this.lowerBound.x - from.x) * i,
        c = (this.upperBound.x - from.x) * i,
        l = (this.lowerBound.y - from.y) * o,
        h = (this.upperBound.y - from.y) * o,
        d = (this.lowerBound.z - from.z) * r,
        u = (this.upperBound.z - from.z) * r,
        f = Math.max(Math.max(Math.min(a, c), Math.min(l, h)), Math.min(d, u)),
        m = Math.min(Math.min(Math.max(a, c), Math.max(l, h)), Math.max(d, u))
      return !(m < 0 || f > m)
    }
  },
  _i = new p(),
  Ri = [new p(), new p(), new p(), new p(), new p(), new p(), new p(), new p()],
  /** @type {typeof import('cannon-es').ArrayCollisionMatrix} */ ArrayCollisionMatrix = class {
    constructor() {
      this.matrix = /** @type {number[]} */ ([])
    }
    /** @param {C.Body} t @param {C.Body} n */
    get(t, n) {
      let { index } = t,
        { index: index2 } = n
      if (index2 > index) {
        let o = index2
        ;((index2 = index), (index = o))
      }
      return this.matrix[((index * (index + 1)) >> 1) + index2 - 1]
    }
    /** @param {C.Body} t @param {C.Body} n @param {boolean} e */
    set(t, n, e) {
      let { index } = t,
        { index: index2 } = n
      if (index2 > index) {
        let r = index2
        ;((index2 = index), (index = r))
      }
      this.matrix[((index * (index + 1)) >> 1) + index2 - 1] = e ? 1 : 0
    }
    reset() {
      for (let index = 0, n = this.matrix.length; index !== n; index++) this.matrix[index] = 0
    }
    /** @param {number} t */
    setNumObjects(t) {
      this.matrix.length = (t * (t - 1)) >> 1
    }
  },
  /** @type {LocalConstructor<typeof import('cannon-es').EventTarget>} */ Xe = class {
    /** @param {string} t @param {EventListener} n */
    addEventListener(t, n) {
      this._listeners === void 0 && (this._listeners = /** @type {Record<string,EventListener[]>} */ ({}))
      let _listeners = this._listeners
      return (_listeners[t] === void 0 && (_listeners[t] = []), _listeners[t].includes(n) || _listeners[t].push(n), this)
    }
    /** @param {string} t @param {EventListener} n */
    hasEventListener(t, n) {
      if (this._listeners === void 0) return !1
      let _listeners = this._listeners
      return !!(_listeners[t] !== void 0 && _listeners[t].includes(n))
    }
    /** @param {string} t */
    hasAnyEventListener(t) {
      return this._listeners === void 0 ? !1 : this._listeners[t] !== void 0
    }
    /** @param {string} t @param {EventListener} n */
    removeEventListener(t, n) {
      if (this._listeners === void 0) return this
      let _listeners = this._listeners
      if (_listeners[t] === void 0) return this
      let i = _listeners[t].indexOf(n)
      return (i !== -1 && _listeners[t].splice(i, 1), this)
    }
    /** @param {PhysicsEvent} t */
    dispatchEvent(t) {
      if (this._listeners === void 0) return this
      let _listener = this._listeners[t.type]
      if (_listener !== void 0) {
        t.target = this
        for (let index = 0, o = _listener.length; index < o; index++) _listener[index].call(this, t)
      }
      return this
    }
  },
  /** @type {typeof import('cannon-es').Quaternion} */ PhysicsQuaternion = class s {
    /** @param {number} [t] @param {number} [n] @param {number} [e] @param {number} [i] */
    constructor(t, n, e, i) {
      ;(t === void 0 && (t = 0),
        n === void 0 && (n = 0),
        e === void 0 && (e = 0),
        i === void 0 && (i = 1),
        (this.x = t),
        (this.y = n),
        (this.z = e),
        (this.w = i))
    }
    /** @param {number} t @param {number} n @param {number} e @param {number} i */
    set(t, n, e, i) {
      return ((this.x = t), (this.y = n), (this.z = e), (this.w = i), this)
    }
    toString() {
      return `${this.x},${this.y},${this.z},${this.w}`
    }
    /** @returns {[number,number,number,number]} */
    toArray() {
      return [this.x, this.y, this.z, this.w]
    }
    /** @param {C.Vec3} position2 @param {number} n */
    setFromAxisAngle(position2, n) {
      let sine = Math.sin(n * 0.5)
      return ((this.x = position2.x * sine), (this.y = position2.y * sine), (this.z = position2.z * sine), (this.w = Math.cos(n * 0.5)), this)
    }
    /** @param {C.Vec3} [position2] @returns {[C.Vec3,number]} */
    toAxisAngle(position2) {
      ;(position2 === void 0 && (position2 = new p()), this.normalize())
      let n = 2 * Math.acos(this.w),
        root = Math.sqrt(1 - this.w * this.w)
      return (
        root < 0.001
          ? ((position2.x = this.x), (position2.y = this.y), (position2.z = this.z))
          : ((position2.x = this.x / root), (position2.y = this.y / root), (position2.z = this.z / root)),
        [position2, n]
      )
    }
    /** @param {C.Vec3} vector @param {C.Vec3} n */
    setFromVectors(vector, n) {
      if (vector.isAntiparallelTo(n)) {
        let e = pr,
          i = fr
        ;(vector.tangents(e, i), this.setFromAxisAngle(e, Math.PI))
      } else {
        let position2 = vector.cross(n)
        ;((this.x = position2.x),
          (this.y = position2.y),
          (this.z = position2.z),
          (this.w = Math.sqrt(vector.length() ** 2 * n.length() ** 2) + vector.dot(n)),
          this.normalize())
      }
      return this
    }
    /** @param {C.Quaternion} position2 @param {C.Quaternion} [position3] */
    mult(position2, position3) {
      position3 === void 0 && (position3 = new s())
      let e = this.x,
        i = this.y,
        o = this.z,
        r = this.w,
        a = position2.x,
        c = position2.y,
        l = position2.z,
        h = position2.w
      return (
        (position3.x = e * h + r * a + i * l - o * c),
        (position3.y = i * h + r * c + o * a - e * l),
        (position3.z = o * h + r * l + e * c - i * a),
        (position3.w = r * h - e * a - i * c - o * l),
        position3
      )
    }
    /** @param {C.Quaternion} [position2] */
    inverse(position2) {
      position2 === void 0 && (position2 = new s())
      let n = this.x,
        e = this.y,
        i = this.z,
        o = this.w
      this.conjugate(position2)
      let r = 1 / (n * n + e * e + i * i + o * o)
      return ((position2.x *= r), (position2.y *= r), (position2.z *= r), (position2.w *= r), position2)
    }
    /** @param {C.Quaternion} [position2] */
    conjugate(position2) {
      return (
        position2 === void 0 && (position2 = new s()),
        (position2.x = -this.x),
        (position2.y = -this.y),
        (position2.z = -this.z),
        (position2.w = this.w),
        position2
      )
    }
    normalize() {
      let root = Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)
      return (
        root === 0
          ? ((this.x = 0), (this.y = 0), (this.z = 0), (this.w = 0))
          : ((root = 1 / root), (this.x *= root), (this.y *= root), (this.z *= root), (this.w *= root)),
        this
      )
    }
    normalizeFast() {
      let t = (3 - (this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)) / 2
      return (
        t === 0
          ? ((this.x = 0), (this.y = 0), (this.z = 0), (this.w = 0))
          : ((this.x *= t), (this.y *= t), (this.z *= t), (this.w *= t)),
        this
      )
    }
    /** @param {C.Vec3} position2 @param {C.Vec3} [position3] */
    vmult(position2, position3) {
      position3 === void 0 && (position3 = new p())
      let e = position2.x,
        i = position2.y,
        o = position2.z,
        r = this.x,
        a = this.y,
        c = this.z,
        l = this.w,
        h = l * e + a * o - c * i,
        d = l * i + c * e - r * o,
        u = l * o + r * i - a * e,
        f = -r * e - a * i - c * o
      return (
        (position3.x = h * l + f * -r + d * -c - u * -a),
        (position3.y = d * l + f * -a + u * -r - h * -c),
        (position3.z = u * l + f * -c + h * -a - d * -r),
        position3
      )
    }
    /** @param {C.Quaternion} position2 */
    copy(position2) {
      return ((this.x = position2.x), (this.y = position2.y), (this.z = position2.z), (this.w = position2.w), this)
    }
    /** @param {C.Vec3} position2 @param {string} [n] */
    toEuler(position2, n) {
      n === void 0 && (n = 'YZX')
      let e,
        i,
        o,
        r = this.x,
        a = this.y,
        c = this.z,
        l = this.w
      switch (n) {
        case 'YZX':
          let h = r * a + c * l
          if (
            (h > 0.499 && ((e = 2 * Math.atan2(r, l)), (i = Math.PI / 2), (o = 0)),
            h < -0.499 && ((e = -2 * Math.atan2(r, l)), (i = -Math.PI / 2), (o = 0)),
            e === void 0)
          ) {
            let d = r * r,
              u = a * a,
              f = c * c
            ;((e = Math.atan2(2 * a * l - 2 * r * c, 1 - 2 * u - 2 * f)),
              (i = Math.asin(2 * h)),
              (o = Math.atan2(2 * r * l - 2 * a * c, 1 - 2 * d - 2 * f)))
          }
          break
        default:
          throw new Error(`Euler order ${n} not supported yet.`)
      }
      ;((position2.y = e), (position2.z = /** @type {number} */ (i)), (position2.x = /** @type {number} */ (o)))
    }
    /** @param {number} t @param {number} n @param {number} e @param {string} [i] */
    setFromEuler(t, n, e, i) {
      i === void 0 && (i = 'XYZ')
      let cosine = Math.cos(t / 2),
        cosine2 = Math.cos(n / 2),
        cosine3 = Math.cos(e / 2),
        sine = Math.sin(t / 2),
        sine2 = Math.sin(n / 2),
        sine3 = Math.sin(e / 2)
      return (
        i === 'XYZ'
          ? ((this.x = sine * cosine2 * cosine3 + cosine * sine2 * sine3),
            (this.y = cosine * sine2 * cosine3 - sine * cosine2 * sine3),
            (this.z = cosine * cosine2 * sine3 + sine * sine2 * cosine3),
            (this.w = cosine * cosine2 * cosine3 - sine * sine2 * sine3))
          : i === 'YXZ'
            ? ((this.x = sine * cosine2 * cosine3 + cosine * sine2 * sine3),
              (this.y = cosine * sine2 * cosine3 - sine * cosine2 * sine3),
              (this.z = cosine * cosine2 * sine3 - sine * sine2 * cosine3),
              (this.w = cosine * cosine2 * cosine3 + sine * sine2 * sine3))
            : i === 'ZXY'
              ? ((this.x = sine * cosine2 * cosine3 - cosine * sine2 * sine3),
                (this.y = cosine * sine2 * cosine3 + sine * cosine2 * sine3),
                (this.z = cosine * cosine2 * sine3 + sine * sine2 * cosine3),
                (this.w = cosine * cosine2 * cosine3 - sine * sine2 * sine3))
              : i === 'ZYX'
                ? ((this.x = sine * cosine2 * cosine3 - cosine * sine2 * sine3),
                  (this.y = cosine * sine2 * cosine3 + sine * cosine2 * sine3),
                  (this.z = cosine * cosine2 * sine3 - sine * sine2 * cosine3),
                  (this.w = cosine * cosine2 * cosine3 + sine * sine2 * sine3))
                : i === 'YZX'
                  ? ((this.x = sine * cosine2 * cosine3 + cosine * sine2 * sine3),
                    (this.y = cosine * sine2 * cosine3 + sine * cosine2 * sine3),
                    (this.z = cosine * cosine2 * sine3 - sine * sine2 * cosine3),
                    (this.w = cosine * cosine2 * cosine3 - sine * sine2 * sine3))
                  : i === 'XZY' &&
                    ((this.x = sine * cosine2 * cosine3 - cosine * sine2 * sine3),
                    (this.y = cosine * sine2 * cosine3 - sine * cosine2 * sine3),
                    (this.z = cosine * cosine2 * sine3 + sine * sine2 * cosine3),
                    (this.w = cosine * cosine2 * cosine3 + sine * sine2 * sine3)),
        this
      )
    }
    clone() {
      return new s(this.x, this.y, this.z, this.w)
    }
    /** @param {C.Quaternion} position2 @param {number} n @param {C.Quaternion} [position3] */
    slerp(position2, n, position3) {
      position3 === void 0 && (position3 = new s())
      let i = this.x,
        o = this.y,
        r = this.z,
        a = this.w,
        c = position2.x,
        l = position2.y,
        h = position2.z,
        d = position2.w,
        angle,
        f,
        m,
        g,
        y
      return (
        (f = i * c + o * l + r * h + a * d),
        f < 0 && ((f = -f), (c = -c), (l = -l), (h = -h), (d = -d)),
        1 - f > 1e-6
          ? ((angle = Math.acos(f)),
            (m = Math.sin(angle)),
            (g = Math.sin((1 - n) * angle) / m),
            (y = Math.sin(n * angle) / m))
          : ((g = 1 - n), (y = n)),
        (position3.x = g * i + y * c),
        (position3.y = g * o + y * l),
        (position3.z = g * r + y * h),
        (position3.w = g * a + y * d),
        position3
      )
    }
    /** @param {C.Vec3} position2 @param {number} n @param {C.Vec3} position3 @param {C.Quaternion} [position4] */
    integrate(position2, n, position3, position4) {
      position4 === void 0 && (position4 = new s())
      let o = position2.x * position3.x,
        r = position2.y * position3.y,
        a = position2.z * position3.z,
        c = this.x,
        l = this.y,
        h = this.z,
        d = this.w,
        u = n * 0.5
      return (
        (position4.x += u * (o * d + r * h - a * l)),
        (position4.y += u * (r * d + a * c - o * h)),
        (position4.z += u * (a * d + o * l - r * c)),
        (position4.w += u * (-o * c - r * l - a * h)),
        position4
      )
    }
  },
  pr = new p(),
  fr = new p(),
  /** @type {typeof C.Shape.types} */
  types = {
    SPHERE: 1,
    PLANE: 2,
    BOX: 4,
    COMPOUND: 8,
    CONVEXPOLYHEDRON: 16,
    HEIGHTFIELD: 32,
    PARTICLE: 64,
    CYLINDER: 128,
    TRIMESH: 256,
  },
  /** @type {typeof import('cannon-es').Shape} */ PhysicsShape = class s {
    /** @param {ConstructorParameters<typeof C.Shape>[0]} [t] */
    constructor(t) {
      ;(t === void 0 && (t = {}),
        (this.id = s.idCounter++),
        (this.type = /** @type {C.ShapeType|0} */ (t.type || 0)),
        (this.boundingSphereRadius = 0),
        (this.collisionResponse = t.collisionResponse ? t.collisionResponse : !0),
        (this.collisionFilterGroup = t.collisionFilterGroup !== void 0 ? t.collisionFilterGroup : 1),
        (this.collisionFilterMask = t.collisionFilterMask !== void 0 ? t.collisionFilterMask : -1),
        (this.material = t.material ? t.material : null),
        (this.body = /** @type {C.Body|null} */ (null)))
    }
    updateBoundingSphereRadius() {
      throw `computeBoundingSphereRadius() not implemented for shape type ${this.type}`
    }
    /** @returns {never} */
    volume() {
      throw `volume() not implemented for shape type ${this.type}`
    }
    /** @param {number} t @param {C.Vec3} n */
    calculateLocalInertia(t, n) {
      throw `calculateLocalInertia() not implemented for shape type ${this.type}`
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Vec3} i */
    calculateWorldAABB(t, n, e, i) {
      throw `calculateWorldAABB() not implemented for shape type ${this.type}`
    }
  }
PhysicsShape.idCounter = 0
PhysicsShape.types = types

export { beginPredatorMove, stepPredatorMove, PhysicsMatrix3, p, ft, ArrayCollisionMatrix, Xe, PhysicsQuaternion, PhysicsShape }
