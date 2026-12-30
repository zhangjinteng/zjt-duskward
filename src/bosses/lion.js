// 战斗入口把模拟、首领读数、画面与音效接到同一场战斗。画质切换后需同步视口再绘制。
import {
  a as X,
  b as ne,
  c as pe,
  d as fe,
  e as position,
  f as Ot,
  h as ri,
  j as Ne,
  m as me,
  p as pi,
} from '../scenes/environment.js'
import {
  A as Bi,
  chooseHuntAttack,
  beginHuntAttack,
  advanceHuntAttack,
  checkHuntContact,
  tryDisarmFocus,
  createPlayerRead,
  updatePlayerRead,
  lionAttacks,
  meetsAttackNeeds,
  attackWeight,
  lionBrain,
  chooseLionAttack,
  setLionMotion,
  beginLionAttack,
  advanceLionAttack,
  checkLionContact,
  huntSpeedLimits,
  huntRadius,
  distanceToArenaEdge,
  predictIntercept,
  steerLion,
  moveLion,
  updateLionGait,
  t as zi,
  separateLionAndPlayer,
  v as Ht,
  w as Cn,
  huntMoves,
  huntMoveKey,
  availableHuntMoves,
} from '../combat/ai.js'
import {
  E as ui,
  H as Le,
  I as di,
  g as ai,
  h as ci,
  l as qe,
  q as pt,
  r as li,
  s as kn,
  t as hi,
} from '../animation/lion.js'
import { b as Ws, d as Vs, e as Hs } from '../audio/warden.js'
import '../effects/impact.js'
import '../rendering/visibility.js'
import { seededRandom } from '../core/random.ts'
import { randomSeed, CameraRig } from '../rendering/camera.js'
import {
  createTrinityEffects,
  CombatSimulation,
  tryStartSkill,
  fighterDriver,
  FighterPresentation,
} from '../combat/damage.js'
import { c as Qs, e as Js } from '../characters/wardrobe.js'
import '../effects/beam.js'
import '../animation/motion-rig.js'
import '../effects/particles.js'
import '../animation/skeleton.js'
import '../skills/target.js'
import '../animation/moves.js'
import '../animation/clips.js'
import '../effects/weapon-trails.js'
import { d as de } from '../animation/locomotion.js'
import '../skills/projectiles.js'
import '../skills/techniques.js'
import '../config/paired-combos.js'
import { a as Gs, b as Ds, c as Ys, d as Us, e as Xs, f as $s, l as Zs } from '../combat/moves.js'
import { validateMove } from '../combat/actions.ts'
import { g as Os } from '../audio/playback.js'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.ts'
import '../rendering/viewport.js'
import '../config/outfits.js'
import { a as ei } from '../input/pointer.js'
import { disposeGraphics } from '../rendering/dispose.js'
import { orderedWeapons } from '../core/loadout.ts'
import '../config/roster.js'
import { b as _e } from '../config/evasion.ts'
import '../skills/get-skills.js'
import '../core/next-frame.ts'
import '../skills/hammer.js'
import '../effects/hammer.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import { Fc as Ps, Hc as Quaternion, Ic as Vector3, Mc as Vector4 } from '../vendor/three-webgl.js'
import {
  clampToRing,
  currentTarget,
  lockTarget,
  isImmune,
  setStun,
  damageAndFlash,
  _ as strikePower,
  aa as landedStrike,
  sinAngle,
  ca as executeParry,
  cosAngle,
  da as hurtFighter,
  atan2Angle,
  ea as rewardEvade,
  ga as classifyIncomingHit,
  expScalar,
  square,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  zeroDirection,
  equippedWeapon,
  distanceXZ,
  yawTo,
  moveWithinRadius,
} from '../combat/unit.js'
import { e as si, foleyUrl, stoneSamples, AudioMixer } from '../audio/mixer.js'
import '../config/clip-names.js'
import { cueFiles } from '../skills/labels.js'
import {
  createActor,
  setClip,
  clamp as clampRef,
  lerp as lerpRef,
  distanceBetween,
  yawTowards,
  angleDelta,
  smoothStep,
  q as TAU,
} from '../animation/idle.ts'
import { assetRoot } from '../core/assets.ts'
import { resetMobility } from '../combat/mobility.ts'
import { difficultyRules, weaponRegistry, weaponLook } from '../config/rules.js'
import '../core/exports.ts'
var Ti = (s) => s.battle.combat.unit('lion'),
  oe = (s, t, n) => Ys(s.battle.combat, Ti(s), t, n),
  Gt = (s, t) => Us(s.battle.combat, Ti(s), t)
var Nt = class s {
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
    setTrace(position2) {
      let elements = this.elements
      ;((elements[0] = position2.x), (elements[4] = position2.y), (elements[8] = position2.z))
    }
    getTrace(position2) {
      position2 === void 0 && (position2 = new p())
      let elements = this.elements
      return ((position2.x = elements[0]), (position2.y = elements[4]), (position2.z = elements[8]), position2)
    }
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
    smult(t) {
      for (let index = 0; index < this.elements.length; index++) this.elements[index] *= t
    }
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
    e(t, n, e) {
      if (e === void 0) return this.elements[n + 3 * t]
      this.elements[n + 3 * t] = e
    }
    copy(t) {
      for (let index = 0; index < t.elements.length; index++) this.elements[index] = t.elements[index]
      return this
    }
    toString() {
      let t = ''
      for (let index = 0; index < 9; index++) t += this.elements[index] + ','
      return t
    }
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
  p = class s {
    constructor(t, n, e) {
      ;(t === void 0 && (t = 0),
        n === void 0 && (n = 0),
        e === void 0 && (e = 0),
        (this.x = t),
        (this.y = n),
        (this.z = e))
    }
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
    set(t, n, e) {
      return ((this.x = t), (this.y = n), (this.z = e), this)
    }
    setZero() {
      this.x = this.y = this.z = 0
    }
    vadd(position2, position3) {
      if (position3) ((position3.x = position2.x + this.x), (position3.y = position2.y + this.y), (position3.z = position2.z + this.z))
      else return new s(this.x + position2.x, this.y + position2.y, this.z + position2.z)
    }
    vsub(position2, position3) {
      if (position3) ((position3.x = this.x - position2.x), (position3.y = this.y - position2.y), (position3.z = this.z - position2.z))
      else return new s(this.x - position2.x, this.y - position2.y, this.z - position2.z)
    }
    crossmat() {
      return new Nt([0, -this.z, this.y, this.z, 0, -this.x, -this.y, this.x, 0])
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
    distanceTo(position2) {
      let n = this.x,
        e = this.y,
        i = this.z,
        o = position2.x,
        r = position2.y,
        a = position2.z
      return Math.sqrt((o - n) * (o - n) + (r - e) * (r - e) + (a - i) * (a - i))
    }
    distanceSquared(position2) {
      let n = this.x,
        e = this.y,
        i = this.z,
        o = position2.x,
        r = position2.y,
        a = position2.z
      return (o - n) * (o - n) + (r - e) * (r - e) + (a - i) * (a - i)
    }
    scale(t, position2) {
      position2 === void 0 && (position2 = new s())
      let e = this.x,
        i = this.y,
        o = this.z
      return ((position2.x = t * e), (position2.y = t * i), (position2.z = t * o), position2)
    }
    vmul(position2, position3) {
      return (
        position3 === void 0 && (position3 = new s()),
        (position3.x = position2.x * this.x),
        (position3.y = position2.y * this.y),
        (position3.z = position2.z * this.z),
        position3
      )
    }
    addScaledVector(t, position2, position3) {
      return (
        position3 === void 0 && (position3 = new s()),
        (position3.x = this.x + t * position2.x),
        (position3.y = this.y + t * position2.y),
        (position3.z = this.z + t * position2.z),
        position3
      )
    }
    dot(position2) {
      return this.x * position2.x + this.y * position2.y + this.z * position2.z
    }
    isZero() {
      return this.x === 0 && this.y === 0 && this.z === 0
    }
    negate(position2) {
      return (position2 === void 0 && (position2 = new s()), (position2.x = -this.x), (position2.y = -this.y), (position2.z = -this.z), position2)
    }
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
    toArray() {
      return [this.x, this.y, this.z]
    }
    copy(position2) {
      return ((this.x = position2.x), (this.y = position2.y), (this.z = position2.z), this)
    }
    lerp(position2, n, position3) {
      let i = this.x,
        o = this.y,
        r = this.z
      ;((position3.x = i + (position2.x - i) * n), (position3.y = o + (position2.y - o) * n), (position3.z = r + (position2.z - r) * n))
    }
    almostEquals(position2, n) {
      return (
        n === void 0 && (n = 1e-6),
        !(Math.abs(this.x - position2.x) > n || Math.abs(this.y - position2.y) > n || Math.abs(this.z - position2.z) > n)
      )
    }
    almostZero(t) {
      return (
        t === void 0 && (t = 1e-6),
        !(Math.abs(this.x) > t || Math.abs(this.y) > t || Math.abs(this.z) > t)
      )
    }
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
  ft = class s {
    constructor(t) {
      ;(t === void 0 && (t = {}),
        (this.lowerBound = new p()),
        (this.upperBound = new p()),
        t.lowerBound && this.lowerBound.copy(t.lowerBound),
        t.upperBound && this.upperBound.copy(t.upperBound))
    }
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
    copy(t) {
      return (this.lowerBound.copy(t.lowerBound), this.upperBound.copy(t.upperBound), this)
    }
    clone() {
      return new s().copy(this)
    }
    extend(t) {
      ;((this.lowerBound.x = Math.min(this.lowerBound.x, t.lowerBound.x)),
        (this.upperBound.x = Math.max(this.upperBound.x, t.upperBound.x)),
        (this.lowerBound.y = Math.min(this.lowerBound.y, t.lowerBound.y)),
        (this.upperBound.y = Math.max(this.upperBound.y, t.upperBound.y)),
        (this.lowerBound.z = Math.min(this.lowerBound.z, t.lowerBound.z)),
        (this.upperBound.z = Math.max(this.upperBound.z, t.upperBound.z)))
    }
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
    contains(t) {
      let lowerBound = this.lowerBound,
        upperBound = this.upperBound,
        lowerBound2 = t.lowerBound,
        upperBound2 = t.upperBound
      return lowerBound.x <= lowerBound2.x && upperBound.x >= upperBound2.x && lowerBound.y <= lowerBound2.y && upperBound.y >= upperBound2.y && lowerBound.z <= lowerBound2.z && upperBound.z >= upperBound2.z
    }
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
  Ue = class {
    constructor() {
      this.matrix = []
    }
    get(t, n) {
      let { index } = t,
        { index: index2 } = n
      if (index2 > index) {
        let o = index2
        ;((index2 = index), (index = o))
      }
      return this.matrix[((index * (index + 1)) >> 1) + index2 - 1]
    }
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
    setNumObjects(t) {
      this.matrix.length = (t * (t - 1)) >> 1
    }
  },
  Xe = class {
    addEventListener(t, n) {
      this._listeners === void 0 && (this._listeners = {})
      let _listeners = this._listeners
      return (_listeners[t] === void 0 && (_listeners[t] = []), _listeners[t].includes(n) || _listeners[t].push(n), this)
    }
    hasEventListener(t, n) {
      if (this._listeners === void 0) return !1
      let _listeners = this._listeners
      return !!(_listeners[t] !== void 0 && _listeners[t].includes(n))
    }
    hasAnyEventListener(t) {
      return this._listeners === void 0 ? !1 : this._listeners[t] !== void 0
    }
    removeEventListener(t, n) {
      if (this._listeners === void 0) return this
      let _listeners = this._listeners
      if (_listeners[t] === void 0) return this
      let i = _listeners[t].indexOf(n)
      return (i !== -1 && _listeners[t].splice(i, 1), this)
    }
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
  Q = class s {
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
    set(t, n, e, i) {
      return ((this.x = t), (this.y = n), (this.z = e), (this.w = i), this)
    }
    toString() {
      return `${this.x},${this.y},${this.z},${this.w}`
    }
    toArray() {
      return [this.x, this.y, this.z, this.w]
    }
    setFromAxisAngle(position2, n) {
      let sine = Math.sin(n * 0.5)
      return ((this.x = position2.x * sine), (this.y = position2.y * sine), (this.z = position2.z * sine), (this.w = Math.cos(n * 0.5)), this)
    }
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
    copy(position2) {
      return ((this.x = position2.x), (this.y = position2.y), (this.z = position2.z), (this.w = position2.w), this)
    }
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
      ;((position2.y = e), (position2.z = i), (position2.x = o))
    }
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
  R = class s {
    constructor(t) {
      ;(t === void 0 && (t = {}),
        (this.id = s.idCounter++),
        (this.type = t.type || 0),
        (this.boundingSphereRadius = 0),
        (this.collisionResponse = t.collisionResponse ? t.collisionResponse : !0),
        (this.collisionFilterGroup = t.collisionFilterGroup !== void 0 ? t.collisionFilterGroup : 1),
        (this.collisionFilterMask = t.collisionFilterMask !== void 0 ? t.collisionFilterMask : -1),
        (this.material = t.material ? t.material : null),
        (this.body = null))
    }
    updateBoundingSphereRadius() {
      throw `computeBoundingSphereRadius() not implemented for shape type ${this.type}`
    }
    volume() {
      throw `volume() not implemented for shape type ${this.type}`
    }
    calculateLocalInertia(t, n) {
      throw `calculateLocalInertia() not implemented for shape type ${this.type}`
    }
    calculateWorldAABB(t, n, e, i) {
      throw `calculateWorldAABB() not implemented for shape type ${this.type}`
    }
  }
R.idCounter = 0
R.types = types
var U = class s {
    constructor(t) {
      ;(t === void 0 && (t = {}),
        (this.position = new p()),
        (this.quaternion = new Q()),
        t.position && this.position.copy(t.position),
        t.quaternion && this.quaternion.copy(t.quaternion))
    }
    pointToLocal(t, n) {
      return s.pointToLocalFrame(this.position, this.quaternion, t, n)
    }
    pointToWorld(t, n) {
      return s.pointToWorldFrame(this.position, this.quaternion, t, n)
    }
    vectorToWorldFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.vmult(t, n), n)
    }
    static pointToLocalFrame(t, n, e, i) {
      return (i === void 0 && (i = new p()), e.vsub(t, i), n.conjugate(Ni), Ni.vmult(i, i), i)
    }
    static pointToWorldFrame(t, n, e, i) {
      return (i === void 0 && (i = new p()), n.vmult(e, i), i.vadd(t, i), i)
    }
    static vectorToWorldFrame(t, n, e) {
      return (e === void 0 && (e = new p()), t.vmult(n, e), e)
    }
    static vectorToLocalFrame(t, n, e, i) {
      return (i === void 0 && (i = new p()), (n.w *= -1), n.vmult(e, i), (n.w *= -1), i)
    }
  },
  Ni = new Q(),
  Nn = class s extends R {
    constructor(t) {
      t === void 0 && (t = {})
      let { vertices = [], faces = [], normals = [], axes, boundingSphereRadius } = t
      ;(super({
        type: R.types.CONVEXPOLYHEDRON,
      }),
        (this.vertices = vertices),
        (this.faces = faces),
        (this.faceNormals = normals),
        this.faceNormals.length === 0 && this.computeNormals(),
        boundingSphereRadius ? (this.boundingSphereRadius = boundingSphereRadius) : this.updateBoundingSphereRadius(),
        (this.worldVertices = []),
        (this.worldVerticesNeedsUpdate = !0),
        (this.worldFaceNormals = []),
        (this.worldFaceNormalsNeedsUpdate = !0),
        (this.uniqueAxes = axes ? axes.slice() : null),
        (this.uniqueEdges = []),
        this.computeEdges())
    }
    computeEdges() {
      let faces = this.faces,
        vertices = this.vertices,
        uniqueEdges = this.uniqueEdges
      uniqueEdges.length = 0
      let i = new p()
      for (let index = 0; index !== faces.length; index++) {
        let face = faces[index],
          a = face.length
        for (let index2 = 0; index2 !== a; index2++) {
          let l = (index2 + 1) % a
          ;(vertices[face[index2]].vsub(vertices[face[l]], i), i.normalize())
          let h = !1
          for (let index3 = 0; index3 !== uniqueEdges.length; index3++)
            if (uniqueEdges[index3].almostEquals(i) || uniqueEdges[index3].almostEquals(i)) {
              h = !0
              break
            }
          h || uniqueEdges.push(i.clone())
        }
      }
    }
    computeNormals() {
      this.faceNormals.length = this.faces.length
      for (let index = 0; index < this.faces.length; index++) {
        for (let index2 = 0; index2 < this.faces[index].length; index2++)
          if (!this.vertices[this.faces[index][index2]]) throw new Error(`Vertex ${this.faces[index][index2]} not found!`)
        let n = this.faceNormals[index] || new p()
        ;(this.getFaceNormal(index, n), n.negate(n), (this.faceNormals[index] = n))
        let vertice = this.vertices[this.faces[index][0]]
        if (n.dot(vertice) < 0) {
          console.error(
            `.faceNormals[${index}] = Vec3(${n.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`,
          )
          for (let index3 = 0; index3 < this.faces[index].length; index3++)
            console.warn(
              `.vertices[${this.faces[index][index3]}] = Vec3(${this.vertices[this.faces[index][index3]].toString()})`,
            )
        }
      }
    }
    getFaceNormal(t, n) {
      let face = this.faces[t],
        vertice = this.vertices[face[0]],
        vertice2 = this.vertices[face[1]],
        vertice3 = this.vertices[face[2]]
      s.computeNormal(vertice, vertice2, vertice3, n)
    }
    static computeNormal(t, n, e, i) {
      let o = new p(),
        r = new p()
      ;(n.vsub(t, r), e.vsub(n, o), o.cross(r, i), i.isZero() || i.normalize())
    }
    clipAgainstHull(t, n, e, i, o, r, a, c, l) {
      let h = new p(),
        d = -1,
        u = -Number.MAX_VALUE
      for (let index = 0; index < e.faces.length; index++) {
        ;(h.copy(e.faceNormals[index]), o.vmult(h, h))
        let g = h.dot(r)
        g > u && ((u = g), (d = index))
      }
      let f = []
      for (let index2 = 0; index2 < e.faces[d].length; index2++) {
        let vertice = e.vertices[e.faces[d][index2]],
          y = new p()
        ;(y.copy(vertice), o.vmult(y, y), i.vadd(y, y), f.push(y))
      }
      d >= 0 && this.clipFaceAgainstHull(r, t, n, f, a, c, l)
    }
    findSeparatingAxis(t, n, e, i, o, r, a, c) {
      let l = new p(),
        h = new p(),
        d = new p(),
        u = new p(),
        f = new p(),
        m = new p(),
        MAX_VALUE = Number.MAX_VALUE,
        y = this
      if (y.uniqueAxes)
        for (let index = 0; index !== y.uniqueAxes.length; index++) {
          e.vmult(y.uniqueAxes[index], l)
          let v = y.testSepAxis(l, t, n, e, i, o)
          if (v === !1) return !1
          v < MAX_VALUE && ((MAX_VALUE = v), r.copy(l))
        }
      else {
        let w = a ? a.length : y.faces.length
        for (let index2 = 0; index2 < w; index2++) {
          let b = a ? a[index2] : index2
          ;(l.copy(y.faceNormals[b]), e.vmult(l, l))
          let M = y.testSepAxis(l, t, n, e, i, o)
          if (M === !1) return !1
          M < MAX_VALUE && ((MAX_VALUE = M), r.copy(l))
        }
      }
      if (t.uniqueAxes)
        for (let index3 = 0; index3 !== t.uniqueAxes.length; index3++) {
          o.vmult(t.uniqueAxes[index3], h)
          let v = y.testSepAxis(h, t, n, e, i, o)
          if (v === !1) return !1
          v < MAX_VALUE && ((MAX_VALUE = v), r.copy(h))
        }
      else {
        let w = c ? c.length : t.faces.length
        for (let index4 = 0; index4 < w; index4++) {
          let b = c ? c[index4] : index4
          ;(h.copy(t.faceNormals[b]), o.vmult(h, h))
          let M = y.testSepAxis(h, t, n, e, i, o)
          if (M === !1) return !1
          M < MAX_VALUE && ((MAX_VALUE = M), r.copy(h))
        }
      }
      for (let w = 0; w !== y.uniqueEdges.length; w++) {
        e.vmult(y.uniqueEdges[w], u)
        for (let v = 0; v !== t.uniqueEdges.length; v++)
          if ((o.vmult(t.uniqueEdges[v], f), u.cross(f, m), !m.almostZero())) {
            m.normalize()
            let b = y.testSepAxis(m, t, n, e, i, o)
            if (b === !1) return !1
            b < MAX_VALUE && ((MAX_VALUE = b), r.copy(m))
          }
      }
      return (i.vsub(n, d), d.dot(r) > 0 && r.negate(r), !0)
    }
    testSepAxis(t, n, e, i, o, r) {
      let a = this
      ;(s.project(a, t, e, i, In), s.project(n, t, o, r, Fn))
      let c = In[0],
        l = In[1],
        h = Fn[0],
        d = Fn[1]
      if (c < d || h < l) return !1
      let u = c - d,
        f = h - l
      return u < f ? u : f
    }
    calculateLocalInertia(t, position2) {
      let position3 = new p(),
        position4 = new p()
      this.computeLocalAABB(position4, position3)
      let o = position3.x - position4.x,
        r = position3.y - position4.y,
        a = position3.z - position4.z
      ;((position2.x = (1 / 12) * t * (2 * r * 2 * r + 2 * a * 2 * a)),
        (position2.y = (1 / 12) * t * (2 * o * 2 * o + 2 * a * 2 * a)),
        (position2.z = (1 / 12) * t * (2 * r * 2 * r + 2 * o * 2 * o)))
    }
    getPlaneConstantOfFace(t) {
      let face = this.faces[t],
        faceNormal = this.faceNormals[t],
        vertice = this.vertices[face[0]]
      return -faceNormal.dot(vertice)
    }
    clipFaceAgainstHull(t, n, e, i, o, r, a) {
      let c = new p(),
        l = new p(),
        h = new p(),
        d = new p(),
        u = new p(),
        f = new p(),
        m = new p(),
        normal = new p(),
        y = this,
        w = [],
        v = i,
        b = w,
        M = -1,
        MAX_VALUE = Number.MAX_VALUE
      for (let index = 0; index < y.faces.length; index++) {
        ;(c.copy(y.faceNormals[index]), e.vmult(c, c))
        let k = c.dot(t)
        k < MAX_VALUE && ((MAX_VALUE = k), (M = index))
      }
      if (M < 0) return
      let face = y.faces[M]
      face.connectedFaces = []
      for (let index2 = 0; index2 < y.faces.length; index2++)
        for (let index3 = 0; index3 < y.faces[index2].length; index3++)
          face.indexOf(y.faces[index2][index3]) !== -1 &&
            index2 !== M &&
            face.connectedFaces.indexOf(index2) === -1 &&
            face.connectedFaces.push(index2)
      let x = face.length
      for (let index4 = 0; index4 < x; index4++) {
        let vertice = y.vertices[face[index4]],
          vertice2 = y.vertices[face[(index4 + 1) % x]]
        ;(vertice.vsub(vertice2, l),
          h.copy(l),
          e.vmult(h, h),
          n.vadd(h, h),
          d.copy(this.faceNormals[M]),
          e.vmult(d, d),
          n.vadd(d, d),
          h.cross(d, u),
          u.negate(u),
          f.copy(vertice),
          e.vmult(f, f),
          n.vadd(f, f))
        let connectedFace = face.connectedFaces[index4]
        m.copy(this.faceNormals[connectedFace])
        let planeConstantOfFace = this.getPlaneConstantOfFace(connectedFace)
        ;(normal.copy(m), e.vmult(normal, normal))
        let T = planeConstantOfFace - normal.dot(n)
        for (this.clipFaceAgainstPlane(v, b, normal, T); v.length;) v.shift()
        for (; b.length;) v.push(b.shift())
      }
      m.copy(this.faceNormals[M])
      let planeConstantOfFace2 = this.getPlaneConstantOfFace(M)
      ;(normal.copy(m), e.vmult(normal, normal))
      let B = planeConstantOfFace2 - normal.dot(n)
      for (let S = 0; S < v.length; S++) {
        let depth = normal.dot(v[S]) + B
        if ((depth <= o && (console.log(`clamped: depth=${depth} to minDist=${o}`), (depth = o)), depth <= r)) {
          let point = v[S]
          if (depth <= 1e-6) {
            let E = {
              point,
              normal,
              depth,
            }
            a.push(E)
          }
        }
      }
    }
    clipFaceAgainstPlane(t, n, e, i) {
      let o,
        r,
        a = t.length
      if (a < 2) return n
      let c = t[t.length - 1],
        from = t[0]
      o = e.dot(c) + i
      for (let index = 0; index < a; index++) {
        if (((from = t[index]), (r = e.dot(from) + i), o < 0)) {
          if (r < 0) {
            let d = new p()
            ;(d.copy(from), n.push(d))
          } else {
            let fraction = new p()
            ;(c.lerp(from, o / (o - r), fraction), n.push(fraction))
          }
        } else if (r < 0) {
          let fraction2 = new p()
          ;(c.lerp(from, o / (o - r), fraction2), n.push(fraction2), n.push(from))
        }
        ;((c = from), (o = r))
      }
      return n
    }
    computeWorldVertices(t, n) {
      for (; this.worldVertices.length < this.vertices.length;) this.worldVertices.push(new p())
      let vertices = this.vertices,
        worldVertices = this.worldVertices
      for (let index = 0; index !== this.vertices.length; index++) (n.vmult(vertices[index], worldVertices[index]), t.vadd(worldVertices[index], worldVertices[index]))
      this.worldVerticesNeedsUpdate = !1
    }
    computeLocalAABB(position2, position3) {
      let vertices = this.vertices
      ;(position2.set(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        position3.set(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE))
      for (let index = 0; index < this.vertices.length; index++) {
        let vertice = vertices[index]
        ;(vertice.x < position2.x ? (position2.x = vertice.x) : vertice.x > position3.x && (position3.x = vertice.x),
          vertice.y < position2.y ? (position2.y = vertice.y) : vertice.y > position3.y && (position3.y = vertice.y),
          vertice.z < position2.z ? (position2.z = vertice.z) : vertice.z > position3.z && (position3.z = vertice.z))
      }
    }
    computeWorldFaceNormals(t) {
      let n = this.faceNormals.length
      for (; this.worldFaceNormals.length < n;) this.worldFaceNormals.push(new p())
      let faceNormals = this.faceNormals,
        worldFaceNormals = this.worldFaceNormals
      for (let index = 0; index !== n; index++) t.vmult(faceNormals[index], worldFaceNormals[index])
      this.worldFaceNormalsNeedsUpdate = !1
    }
    updateBoundingSphereRadius() {
      let t = 0,
        vertices = this.vertices
      for (let index = 0; index !== vertices.length; index++) {
        let i = vertices[index].lengthSquared()
        i > t && (t = i)
      }
      this.boundingSphereRadius = Math.sqrt(t)
    }
    calculateWorldAABB(t, n, e, i) {
      let vertices = this.vertices,
        r,
        a,
        c,
        l,
        h,
        d,
        u = new p()
      for (let index = 0; index < vertices.length; index++) {
        ;(u.copy(vertices[index]), n.vmult(u, u), t.vadd(u, u))
        let position2 = u
        ;((r === void 0 || position2.x < r) && (r = position2.x),
          (l === void 0 || position2.x > l) && (l = position2.x),
          (a === void 0 || position2.y < a) && (a = position2.y),
          (h === void 0 || position2.y > h) && (h = position2.y),
          (c === void 0 || position2.z < c) && (c = position2.z),
          (d === void 0 || position2.z > d) && (d = position2.z))
      }
      ;(e.set(r, a, c), i.set(l, h, d))
    }
    volume() {
      return (4 * Math.PI * this.boundingSphereRadius) / 3
    }
    getAveragePointLocal(t) {
      t === void 0 && (t = new p())
      let vertices = this.vertices
      for (let index = 0; index < vertices.length; index++) t.vadd(vertices[index], t)
      return (t.scale(1 / vertices.length, t), t)
    }
    transformAllPoints(t, n) {
      let e = this.vertices.length,
        vertices = this.vertices
      if (n) {
        for (let index = 0; index < e; index++) {
          let vertice = vertices[index]
          n.vmult(vertice, vertice)
        }
        for (let index2 = 0; index2 < this.faceNormals.length; index2++) {
          let faceNormal = this.faceNormals[index2]
          n.vmult(faceNormal, faceNormal)
        }
      }
      if (t)
        for (let index3 = 0; index3 < e; index3++) {
          let vertice2 = vertices[index3]
          vertice2.vadd(t, vertice2)
        }
    }
    pointIsInside(t) {
      let vertices = this.vertices,
        faces = this.faces,
        faceNormals = this.faceNormals,
        o = null,
        r = new p()
      this.getAveragePointLocal(r)
      for (let index = 0; index < this.faces.length; index++) {
        let faceNormal = faceNormals[index],
          vertice = vertices[faces[index][0]],
          h = new p()
        t.vsub(vertice, h)
        let d = faceNormal.dot(h),
          u = new p()
        r.vsub(vertice, u)
        let f = faceNormal.dot(u)
        if ((d < 0 && f > 0) || (d > 0 && f < 0)) return !1
      }
      return o ? 1 : -1
    }
    static project(t, n, e, i, o) {
      let r = t.vertices.length,
        a = vr,
        c = 0,
        l = 0,
        h = gr,
        vertices = t.vertices
      ;(h.setZero(), U.vectorToLocalFrame(e, i, n, a), U.pointToLocalFrame(e, i, h, h))
      let u = h.dot(a)
      l = c = vertices[0].dot(a)
      for (let index = 1; index < r; index++) {
        let m = vertices[index].dot(a)
        ;(m > c && (c = m), m < l && (l = m))
      }
      if (((l -= u), (c -= u), l > c)) {
        let f = l
        ;((l = c), (c = f))
      }
      ;((o[0] = c), (o[1] = l))
    }
  },
  In = [],
  Fn = [],
  yr = new p(),
  vr = new p(),
  gr = new p(),
  mt = class s extends R {
    constructor(halfExtents) {
      ;(super({
        type: R.types.BOX,
      }),
        (this.halfExtents = halfExtents),
        (this.convexPolyhedronRepresentation = null),
        this.updateConvexPolyhedronRepresentation(),
        this.updateBoundingSphereRadius())
    }
    updateConvexPolyhedronRepresentation() {
      let t = this.halfExtents.x,
        n = this.halfExtents.y,
        e = this.halfExtents.z,
        i = p,
        vertices = [
          new i(-t, -n, -e),
          new i(t, -n, -e),
          new i(t, n, -e),
          new i(-t, n, -e),
          new i(-t, -n, e),
          new i(t, -n, e),
          new i(t, n, e),
          new i(-t, n, e),
        ],
        faces = [
          [3, 2, 1, 0],
          [4, 5, 6, 7],
          [5, 4, 0, 1],
          [2, 3, 7, 6],
          [0, 4, 7, 3],
          [1, 2, 6, 5],
        ],
        axes = [new i(0, 0, 1), new i(0, 1, 0), new i(1, 0, 0)],
        convexPolyhedronRepresentation = new Nn({
          vertices,
          faces,
          axes,
        })
      ;((this.convexPolyhedronRepresentation = convexPolyhedronRepresentation), (convexPolyhedronRepresentation.material = this.material))
    }
    calculateLocalInertia(t, n) {
      return (n === void 0 && (n = new p()), s.calculateInertia(this.halfExtents, t, n), n)
    }
    static calculateInertia(t, n, position2) {
      let position3 = t
      ;((position2.x = (1 / 12) * n * (2 * position3.y * 2 * position3.y + 2 * position3.z * 2 * position3.z)),
        (position2.y = (1 / 12) * n * (2 * position3.x * 2 * position3.x + 2 * position3.z * 2 * position3.z)),
        (position2.z = (1 / 12) * n * (2 * position3.y * 2 * position3.y + 2 * position3.x * 2 * position3.x)))
    }
    getSideNormals(t, n) {
      let e = t,
        halfExtents = this.halfExtents
      if (
        (e[0].set(halfExtents.x, 0, 0),
        e[1].set(0, halfExtents.y, 0),
        e[2].set(0, 0, halfExtents.z),
        e[3].set(-halfExtents.x, 0, 0),
        e[4].set(0, -halfExtents.y, 0),
        e[5].set(0, 0, -halfExtents.z),
        n !== void 0)
      )
        for (let index = 0; index !== e.length; index++) n.vmult(e[index], e[index])
      return e
    }
    volume() {
      return 8 * this.halfExtents.x * this.halfExtents.y * this.halfExtents.z
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = this.halfExtents.length()
    }
    forEachWorldCorner(t, n, e) {
      let halfExtents = this.halfExtents,
        o = [
          [halfExtents.x, halfExtents.y, halfExtents.z],
          [-halfExtents.x, halfExtents.y, halfExtents.z],
          [-halfExtents.x, -halfExtents.y, halfExtents.z],
          [-halfExtents.x, -halfExtents.y, -halfExtents.z],
          [halfExtents.x, -halfExtents.y, -halfExtents.z],
          [halfExtents.x, halfExtents.y, -halfExtents.z],
          [-halfExtents.x, halfExtents.y, -halfExtents.z],
          [halfExtents.x, -halfExtents.y, halfExtents.z],
        ]
      for (let index = 0; index < o.length; index++)
        (Rt.set(o[index][0], o[index][1], o[index][2]), n.vmult(Rt, Rt), t.vadd(Rt, Rt), e(Rt.x, Rt.y, Rt.z))
    }
    calculateWorldAABB(t, n, position2, position3) {
      let halfExtents = this.halfExtents
      ;(Mt[0].set(halfExtents.x, halfExtents.y, halfExtents.z),
        Mt[1].set(-halfExtents.x, halfExtents.y, halfExtents.z),
        Mt[2].set(-halfExtents.x, -halfExtents.y, halfExtents.z),
        Mt[3].set(-halfExtents.x, -halfExtents.y, -halfExtents.z),
        Mt[4].set(halfExtents.x, -halfExtents.y, -halfExtents.z),
        Mt[5].set(halfExtents.x, halfExtents.y, -halfExtents.z),
        Mt[6].set(-halfExtents.x, halfExtents.y, -halfExtents.z),
        Mt[7].set(halfExtents.x, -halfExtents.y, halfExtents.z))
      let r = Mt[0]
      ;(n.vmult(r, r), t.vadd(r, r), position3.copy(r), position2.copy(r))
      for (let index = 1; index < 8; index++) {
        let position4 = Mt[index]
        ;(n.vmult(position4, position4), t.vadd(position4, position4))
        let l = position4.x,
          h = position4.y,
          d = position4.z
        ;(l > position3.x && (position3.x = l),
          h > position3.y && (position3.y = h),
          d > position3.z && (position3.z = d),
          l < position2.x && (position2.x = l),
          h < position2.y && (position2.y = h),
          d < position2.z && (position2.z = d))
      }
    }
  },
  Rt = new p(),
  Mt = [new p(), new p(), new p(), new p(), new p(), new p(), new p(), new p()],
  Un = {
    DYNAMIC: 1,
    STATIC: 2,
    KINEMATIC: 4,
  },
  Xn = {
    AWAKE: 0,
    SLEEPY: 1,
    SLEEPING: 2,
  },
  H = class s extends Xe {
    constructor(t) {
      ;(t === void 0 && (t = {}),
        super(),
        (this.id = s.idCounter++),
        (this.index = -1),
        (this.world = null),
        (this.vlambda = new p()),
        (this.collisionFilterGroup = typeof t.collisionFilterGroup == 'number' ? t.collisionFilterGroup : 1),
        (this.collisionFilterMask = typeof t.collisionFilterMask == 'number' ? t.collisionFilterMask : -1),
        (this.collisionResponse = typeof t.collisionResponse == 'boolean' ? t.collisionResponse : !0),
        (this.position = new p()),
        (this.previousPosition = new p()),
        (this.interpolatedPosition = new p()),
        (this.initPosition = new p()),
        t.position &&
          (this.position.copy(t.position),
          this.previousPosition.copy(t.position),
          this.interpolatedPosition.copy(t.position),
          this.initPosition.copy(t.position)),
        (this.velocity = new p()),
        t.velocity && this.velocity.copy(t.velocity),
        (this.initVelocity = new p()),
        (this.force = new p()))
      let mass = typeof t.mass == 'number' ? t.mass : 0
      ;((this.mass = mass),
        (this.invMass = mass > 0 ? 1 / mass : 0),
        (this.material = t.material || null),
        (this.linearDamping = typeof t.linearDamping == 'number' ? t.linearDamping : 0.01),
        (this.type = mass <= 0 ? s.STATIC : s.DYNAMIC),
        typeof t.type == typeof s.STATIC && (this.type = t.type),
        (this.allowSleep = typeof t.allowSleep < 'u' ? t.allowSleep : !0),
        (this.sleepState = s.AWAKE),
        (this.sleepSpeedLimit = typeof t.sleepSpeedLimit < 'u' ? t.sleepSpeedLimit : 0.1),
        (this.sleepTimeLimit = typeof t.sleepTimeLimit < 'u' ? t.sleepTimeLimit : 1),
        (this.timeLastSleepy = 0),
        (this.wakeUpAfterNarrowphase = !1),
        (this.torque = new p()),
        (this.quaternion = new Q()),
        (this.initQuaternion = new Q()),
        (this.previousQuaternion = new Q()),
        (this.interpolatedQuaternion = new Q()),
        t.quaternion &&
          (this.quaternion.copy(t.quaternion),
          this.initQuaternion.copy(t.quaternion),
          this.previousQuaternion.copy(t.quaternion),
          this.interpolatedQuaternion.copy(t.quaternion)),
        (this.angularVelocity = new p()),
        t.angularVelocity && this.angularVelocity.copy(t.angularVelocity),
        (this.initAngularVelocity = new p()),
        (this.shapes = []),
        (this.shapeOffsets = []),
        (this.shapeOrientations = []),
        (this.inertia = new p()),
        (this.invInertia = new p()),
        (this.invInertiaWorld = new Nt()),
        (this.invMassSolve = 0),
        (this.invInertiaSolve = new p()),
        (this.invInertiaWorldSolve = new Nt()),
        (this.fixedRotation = typeof t.fixedRotation < 'u' ? t.fixedRotation : !1),
        (this.angularDamping = typeof t.angularDamping < 'u' ? t.angularDamping : 0.01),
        (this.linearFactor = new p(1, 1, 1)),
        t.linearFactor && this.linearFactor.copy(t.linearFactor),
        (this.angularFactor = new p(1, 1, 1)),
        t.angularFactor && this.angularFactor.copy(t.angularFactor),
        (this.aabb = new ft()),
        (this.aabbNeedsUpdate = !0),
        (this.boundingRadius = 0),
        (this.wlambda = new p()),
        (this.isTrigger = !!t.isTrigger),
        t.shape && this.addShape(t.shape),
        this.updateMassProperties())
    }
    wakeUp() {
      let sleepState = this.sleepState
      ;((this.sleepState = s.AWAKE),
        (this.wakeUpAfterNarrowphase = !1),
        sleepState === s.SLEEPING && this.dispatchEvent(s.wakeupEvent))
    }
    sleep() {
      ;((this.sleepState = s.SLEEPING),
        this.velocity.set(0, 0, 0),
        this.angularVelocity.set(0, 0, 0),
        (this.wakeUpAfterNarrowphase = !1))
    }
    sleepTick(timeLastSleepy) {
      if (this.allowSleep) {
        let sleepState = this.sleepState,
          e = this.velocity.lengthSquared() + this.angularVelocity.lengthSquared(),
          i = this.sleepSpeedLimit ** 2
        sleepState === s.AWAKE && e < i
          ? ((this.sleepState = s.SLEEPY), (this.timeLastSleepy = timeLastSleepy), this.dispatchEvent(s.sleepyEvent))
          : sleepState === s.SLEEPY && e > i
            ? this.wakeUp()
            : sleepState === s.SLEEPY &&
              timeLastSleepy - this.timeLastSleepy > this.sleepTimeLimit &&
              (this.sleep(), this.dispatchEvent(s.sleepEvent))
      }
    }
    updateSolveMassProperties() {
      this.sleepState === s.SLEEPING || this.type === s.KINEMATIC
        ? ((this.invMassSolve = 0), this.invInertiaSolve.setZero(), this.invInertiaWorldSolve.setZero())
        : ((this.invMassSolve = this.invMass),
          this.invInertiaSolve.copy(this.invInertia),
          this.invInertiaWorldSolve.copy(this.invInertiaWorld))
    }
    pointToLocalFrame(t, n) {
      return (
        n === void 0 && (n = new p()),
        t.vsub(this.position, n),
        this.quaternion.conjugate().vmult(n, n),
        n
      )
    }
    vectorToLocalFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.conjugate().vmult(t, n), n)
    }
    pointToWorldFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.vmult(t, n), n.vadd(this.position, n), n)
    }
    vectorToWorldFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.vmult(t, n), n)
    }
    addShape(t, n, e) {
      let i = new p(),
        o = new Q()
      return (
        n && i.copy(n),
        e && o.copy(e),
        this.shapes.push(t),
        this.shapeOffsets.push(i),
        this.shapeOrientations.push(o),
        this.updateMassProperties(),
        this.updateBoundingRadius(),
        (this.aabbNeedsUpdate = !0),
        (t.body = this),
        this
      )
    }
    removeShape(t) {
      let n = this.shapes.indexOf(t)
      return n === -1
        ? (console.warn('Shape does not belong to the body'), this)
        : (this.shapes.splice(n, 1),
          this.shapeOffsets.splice(n, 1),
          this.shapeOrientations.splice(n, 1),
          this.updateMassProperties(),
          this.updateBoundingRadius(),
          (this.aabbNeedsUpdate = !0),
          (t.body = null),
          this)
    }
    updateBoundingRadius() {
      let shapes = this.shapes,
        shapeOffsets = this.shapeOffsets,
        e = shapes.length,
        boundingRadius = 0
      for (let index = 0; index !== e; index++) {
        let shape = shapes[index]
        shape.updateBoundingSphereRadius()
        let a = shapeOffsets[index].length(),
          boundingSphereRadius = shape.boundingSphereRadius
        a + boundingSphereRadius > boundingRadius && (boundingRadius = a + boundingSphereRadius)
      }
      this.boundingRadius = boundingRadius
    }
    updateAABB() {
      let shapes = this.shapes,
        shapeOffsets = this.shapeOffsets,
        shapeOrientations = this.shapeOrientations,
        i = shapes.length,
        o = wr,
        r = xr,
        quaternion = this.quaternion,
        aabb = this.aabb,
        l = br
      for (let index = 0; index !== i; index++) {
        let shape = shapes[index]
        ;(quaternion.vmult(shapeOffsets[index], o),
          o.vadd(this.position, o),
          quaternion.mult(shapeOrientations[index], r),
          shape.calculateWorldAABB(o, r, l.lowerBound, l.upperBound),
          index === 0 ? aabb.copy(l) : aabb.extend(l))
      }
      this.aabbNeedsUpdate = !1
    }
    updateInertiaWorld(t) {
      let invInertia = this.invInertia
      if (!(invInertia.x === invInertia.y && invInertia.y === invInertia.z && !t)) {
        let e = Mr,
          i = zr
        ;(e.setRotationFromQuaternion(this.quaternion),
          e.transpose(i),
          e.scale(invInertia, e),
          e.mmult(i, this.invInertiaWorld))
      }
    }
    applyForce(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      this.sleepState === s.SLEEPING && this.wakeUp()
      let e = kr
      ;(n.cross(t, e), this.force.vadd(t, this.force), this.torque.vadd(e, this.torque))
    }
    applyLocalForce(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      let e = Br,
        i = Er
      ;(this.vectorToWorldFrame(t, e), this.vectorToWorldFrame(n, i), this.applyForce(e, i))
    }
    applyTorque(t) {
      this.type === s.DYNAMIC &&
        (this.sleepState === s.SLEEPING && this.wakeUp(), this.torque.vadd(t, this.torque))
    }
    applyImpulse(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      this.sleepState === s.SLEEPING && this.wakeUp()
      let e = n,
        i = Sr
      ;(i.copy(t), i.scale(this.invMass, i), this.velocity.vadd(i, this.velocity))
      let o = Cr
      ;(e.cross(t, o), this.invInertiaWorld.vmult(o, o), this.angularVelocity.vadd(o, this.angularVelocity))
    }
    applyLocalImpulse(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      let e = Ir,
        i = Fr
      ;(this.vectorToWorldFrame(t, e), this.vectorToWorldFrame(n, i), this.applyImpulse(e, i))
    }
    updateMassProperties() {
      let t = Tr
      this.invMass = this.mass > 0 ? 1 / this.mass : 0
      let inertia = this.inertia,
        fixedRotation = this.fixedRotation
      ;(this.updateAABB(),
        t.set(
          (this.aabb.upperBound.x - this.aabb.lowerBound.x) / 2,
          (this.aabb.upperBound.y - this.aabb.lowerBound.y) / 2,
          (this.aabb.upperBound.z - this.aabb.lowerBound.z) / 2,
        ),
        mt.calculateInertia(t, this.mass, inertia),
        this.invInertia.set(
          inertia.x > 0 && !fixedRotation ? 1 / inertia.x : 0,
          inertia.y > 0 && !fixedRotation ? 1 / inertia.y : 0,
          inertia.z > 0 && !fixedRotation ? 1 / inertia.z : 0,
        ),
        this.updateInertiaWorld(!0))
    }
    getVelocityAtWorldPoint(t, n) {
      let e = new p()
      return (t.vsub(this.position, e), this.angularVelocity.cross(e, n), this.velocity.vadd(n, n), n)
    }
    integrate(t, n, e) {
      if (
        (this.previousPosition.copy(this.position),
        this.previousQuaternion.copy(this.quaternion),
        !(this.type === s.DYNAMIC || this.type === s.KINEMATIC) || this.sleepState === s.SLEEPING)
      )
        return
      let velocity = this.velocity,
        angularVelocity = this.angularVelocity,
        position2 = this.position,
        force = this.force,
        torque = this.torque,
        quaternion = this.quaternion,
        invMass = this.invMass,
        invInertiaWorld = this.invInertiaWorld,
        linearFactor = this.linearFactor,
        f = invMass * t
      ;((velocity.x += force.x * f * linearFactor.x), (velocity.y += force.y * f * linearFactor.y), (velocity.z += force.z * f * linearFactor.z))
      let elements = invInertiaWorld.elements,
        angularFactor = this.angularFactor,
        y = torque.x * angularFactor.x,
        w = torque.y * angularFactor.y,
        v = torque.z * angularFactor.z
      ;((angularVelocity.x += t * (elements[0] * y + elements[1] * w + elements[2] * v)),
        (angularVelocity.y += t * (elements[3] * y + elements[4] * w + elements[5] * v)),
        (angularVelocity.z += t * (elements[6] * y + elements[7] * w + elements[8] * v)),
        (position2.x += velocity.x * t),
        (position2.y += velocity.y * t),
        (position2.z += velocity.z * t),
        quaternion.integrate(this.angularVelocity, t, this.angularFactor, quaternion),
        n && (e ? quaternion.normalizeFast() : quaternion.normalize()),
        (this.aabbNeedsUpdate = !0),
        this.updateInertiaWorld())
    }
  }
H.idCounter = 0
H.COLLIDE_EVENT_NAME = 'collide'
H.DYNAMIC = Un.DYNAMIC
H.STATIC = Un.STATIC
H.KINEMATIC = Un.KINEMATIC
H.AWAKE = Xn.AWAKE
H.SLEEPY = Xn.SLEEPY
H.SLEEPING = Xn.SLEEPING
H.wakeupEvent = {
  type: 'wakeup',
}
H.sleepyEvent = {
  type: 'sleepy',
}
H.sleepEvent = {
  type: 'sleep',
}
var wr = new p(),
  xr = new Q(),
  br = new ft(),
  Mr = new Nt(),
  zr = new Nt(),
  Ar = new Nt(),
  kr = new p(),
  Br = new p(),
  Er = new p(),
  Sr = new p(),
  Cr = new p(),
  Ir = new p(),
  Fr = new p(),
  Tr = new p(),
  qn = class {
    constructor() {
      ;((this.world = null), (this.useBoundingBoxes = !1), (this.dirty = !0))
    }
    collisionPairs(t, n, e) {
      throw new Error('collisionPairs not implemented for this BroadPhase class!')
    }
    needBroadphaseCollision(t, n) {
      return !(
        (t.collisionFilterGroup & n.collisionFilterMask) === 0 ||
        (n.collisionFilterGroup & t.collisionFilterMask) === 0 ||
        (((t.type & H.STATIC) !== 0 || t.sleepState === H.SLEEPING) &&
          ((n.type & H.STATIC) !== 0 || n.sleepState === H.SLEEPING))
      )
    }
    intersectionTest(t, n, e, i) {
      this.useBoundingBoxes
        ? this.doBoundingBoxBroadphase(t, n, e, i)
        : this.doBoundingSphereBroadphase(t, n, e, i)
    }
    doBoundingSphereBroadphase(t, n, e, i) {
      let o = Pr
      n.position.vsub(t.position, o)
      let r = (t.boundingRadius + n.boundingRadius) ** 2
      o.lengthSquared() < r && (e.push(t), i.push(n))
    }
    doBoundingBoxBroadphase(t, n, e, i) {
      ;(t.aabbNeedsUpdate && t.updateAABB(),
        n.aabbNeedsUpdate && n.updateAABB(),
        t.aabb.overlaps(n.aabb) && (e.push(t), i.push(n)))
    }
    makePairsUnique(t, n) {
      let e = _r,
        i = Rr,
        o = Nr,
        r = t.length
      for (let index = 0; index !== r; index++) ((i[index] = t[index]), (o[index] = n[index]))
      ;((t.length = 0), (n.length = 0))
      for (let index2 = 0; index2 !== r; index2++) {
        let c = i[index2].id,
          l = o[index2].id,
          h = c < l ? `${c},${l}` : `${l},${c}`
        ;((e[h] = index2), e.keys.push(h))
      }
      for (let index3 = 0; index3 !== e.keys.length; index3++) {
        let c = e.keys.pop(),
          l = e[c]
        ;(t.push(i[l]), n.push(o[l]), delete e[c])
      }
    }
    setWorld(t) {}
    static boundingSphereCheck(t, n) {
      let e = new p()
      t.position.vsub(n.position, e)
      let shape = t.shapes[0],
        shape2 = n.shapes[0]
      return Math.pow(shape.boundingSphereRadius + shape2.boundingSphereRadius, 2) > e.lengthSquared()
    }
    aabbQuery(t, n, e) {
      return (console.warn('.aabbQuery is not implemented in this Broadphase subclass.'), [])
    }
  },
  Pr = new p()
new p()
new Q()
new p()
var _r = {
    keys: [],
  },
  Rr = [],
  Nr = []
new p()
var Hl = new p()
new p()
var Ln = class extends qn {
    constructor() {
      super()
    }
    collisionPairs(t, n, e) {
      let bodies = t.bodies,
        o = bodies.length,
        r,
        a
      for (let index = 0; index !== o; index++)
        for (let index2 = 0; index2 !== index; index2++)
          ((r = bodies[index]), (a = bodies[index2]), this.needBroadphaseCollision(r, a) && this.intersectionTest(r, a, n, e))
    }
    aabbQuery(t, n, e) {
      e === void 0 && (e = [])
      for (let index = 0; index < t.bodies.length; index++) {
        let body = t.bodies[index]
        ;(body.aabbNeedsUpdate && body.updateAABB(), body.aabb.overlaps(n) && e.push(body))
      }
      return e
    }
  },
  le = class {
    constructor() {
      ;((this.rayFromWorld = new p()),
        (this.rayToWorld = new p()),
        (this.hitNormalWorld = new p()),
        (this.hitPointWorld = new p()),
        (this.hasHit = !1),
        (this.shape = null),
        (this.body = null),
        (this.hitFaceIndex = -1),
        (this.distance = -1),
        (this.shouldStop = !1))
    }
    reset() {
      ;(this.rayFromWorld.setZero(),
        this.rayToWorld.setZero(),
        this.hitNormalWorld.setZero(),
        this.hitPointWorld.setZero(),
        (this.hasHit = !1),
        (this.shape = null),
        (this.body = null),
        (this.hitFaceIndex = -1),
        (this.distance = -1),
        (this.shouldStop = !1))
    }
    abort() {
      this.shouldStop = !0
    }
    set(t, n, e, i, shape, body, distance) {
      ;(this.rayFromWorld.copy(t),
        this.rayToWorld.copy(n),
        this.hitNormalWorld.copy(e),
        this.hitPointWorld.copy(i),
        (this.shape = shape),
        (this.body = body),
        (this.distance = distance))
    }
  },
  Xi,
  $i,
  Zi,
  Ki,
  Qi,
  Ji,
  to,
  $n = {
    CLOSEST: 1,
    ANY: 2,
    ALL: 4,
  }
Xi = R.types.SPHERE
$i = R.types.PLANE
Zi = R.types.BOX
Ki = R.types.CYLINDER
Qi = R.types.CONVEXPOLYHEDRON
Ji = R.types.HEIGHTFIELD
to = R.types.TRIMESH
var yt = class s {
  get [Xi]() {
    return this._intersectSphere
  }
  get [$i]() {
    return this._intersectPlane
  }
  get [Zi]() {
    return this._intersectBox
  }
  get [Ki]() {
    return this._intersectConvex
  }
  get [Qi]() {
    return this._intersectConvex
  }
  get [Ji]() {
    return this._intersectHeightfield
  }
  get [to]() {
    return this._intersectTrimesh
  }
  constructor(t, n) {
    ;(t === void 0 && (t = new p()),
      n === void 0 && (n = new p()),
      (this.from = t.clone()),
      (this.to = n.clone()),
      (this.direction = new p()),
      (this.precision = 1e-4),
      (this.checkCollisionResponse = !0),
      (this.skipBackfaces = !1),
      (this.collisionFilterMask = -1),
      (this.collisionFilterGroup = -1),
      (this.mode = s.ANY),
      (this.result = new le()),
      (this.hasHit = !1),
      (this.callback = (e) => {}))
  }
  intersectWorld(t, n) {
    return (
      (this.mode = n.mode || s.ANY),
      (this.result = n.result || new le()),
      (this.skipBackfaces = !!n.skipBackfaces),
      (this.collisionFilterMask = typeof n.collisionFilterMask < 'u' ? n.collisionFilterMask : -1),
      (this.collisionFilterGroup = typeof n.collisionFilterGroup < 'u' ? n.collisionFilterGroup : -1),
      (this.checkCollisionResponse = typeof n.checkCollisionResponse < 'u' ? n.checkCollisionResponse : !0),
      n.from && this.from.copy(n.from),
      n.to && this.to.copy(n.to),
      (this.callback = n.callback || (() => {})),
      (this.hasHit = !1),
      this.result.reset(),
      this.updateDirection(),
      this.getAABB(qi),
      (Tn.length = 0),
      t.broadphase.aabbQuery(t, qi, Tn),
      this.intersectBodies(Tn),
      this.hasHit
    )
  }
  intersectBody(t, n) {
    n && ((this.result = n), this.updateDirection())
    let checkCollisionResponse = this.checkCollisionResponse
    if (
      (checkCollisionResponse && !t.collisionResponse) ||
      (this.collisionFilterGroup & t.collisionFilterMask) === 0 ||
      (t.collisionFilterGroup & this.collisionFilterMask) === 0
    )
      return
    let i = qr,
      o = Lr
    for (let index = 0, a = t.shapes.length; index < a; index++) {
      let shape = t.shapes[index]
      if (
        !(checkCollisionResponse && !shape.collisionResponse) &&
        (t.quaternion.mult(t.shapeOrientations[index], o),
        t.quaternion.vmult(t.shapeOffsets[index], i),
        i.vadd(t.position, i),
        this.intersectShape(shape, o, i, t),
        this.result.shouldStop)
      )
        break
    }
  }
  intersectBodies(t, n) {
    n && ((this.result = n), this.updateDirection())
    for (let index = 0, i = t.length; !this.result.shouldStop && index < i; index++) this.intersectBody(t[index])
  }
  updateDirection() {
    ;(this.to.vsub(this.from, this.direction), this.direction.normalize())
  }
  intersectShape(t, n, e, i) {
    let o = this.from
    if (ta(o, this.direction, e) > t.boundingSphereRadius) return
    let a = this[t.type]
    a && a.call(this, t, n, e, i, t)
  }
  _intersectBox(t, n, e, i, o) {
    return this._intersectConvex(t.convexPolyhedronRepresentation, n, e, i, o)
  }
  _intersectPlane(t, n, e, i, o) {
    let r = this.from,
      a = this.to,
      direction = this.direction,
      l = new p(0, 0, 1)
    n.vmult(l, l)
    let h = new p()
    r.vsub(e, h)
    let d = h.dot(l)
    a.vsub(e, h)
    let u = h.dot(l)
    if (d * u > 0 || r.distanceTo(a) < d) return
    let f = l.dot(direction)
    if (Math.abs(f) < this.precision) return
    let m = new p(),
      g = new p(),
      y = new p()
    r.vsub(e, m)
    let w = -l.dot(m) / f
    ;(direction.scale(w, g), r.vadd(g, y), this.reportIntersection(l, y, o, i, -1))
  }
  getAABB(t) {
    let { lowerBound, upperBound } = t,
      position2 = this.to,
      position3 = this.from
    ;((lowerBound.x = Math.min(position2.x, position3.x)),
      (lowerBound.y = Math.min(position2.y, position3.y)),
      (lowerBound.z = Math.min(position2.z, position3.z)),
      (upperBound.x = Math.max(position2.x, position3.x)),
      (upperBound.y = Math.max(position2.y, position3.y)),
      (upperBound.z = Math.max(position2.z, position3.z)))
  }
  _intersectHeightfield(t, n, e, i, o) {
    ;(t.data, t.elementSize)
    let r = Wr
    ;(r.from.copy(this.from),
      r.to.copy(this.to),
      U.pointToLocalFrame(e, n, r.from, r.from),
      U.pointToLocalFrame(e, n, r.to, r.to),
      r.updateDirection())
    let a = Vr,
      c,
      l,
      h,
      d
    ;((c = l = 0), (h = d = t.data.length - 1))
    let u = new ft()
    ;(r.getAABB(u),
      t.getIndexOfPosition(u.lowerBound.x, u.lowerBound.y, a, !0),
      (c = Math.max(c, a[0])),
      (l = Math.max(l, a[1])),
      t.getIndexOfPosition(u.upperBound.x, u.upperBound.y, a, !0),
      (h = Math.min(h, a[0] + 1)),
      (d = Math.min(d, a[1] + 1)))
    for (let index = c; index < h; index++)
      for (let index2 = l; index2 < d; index2++) {
        if (this.result.shouldStop) return
        if ((t.getAabbAtIndex(index, index2, u), !!u.overlapsRay(r))) {
          if (
            (t.getConvexTrianglePillar(index, index2, !1),
            U.pointToWorldFrame(e, n, t.pillarOffset, Oe),
            this._intersectConvex(t.pillarConvex, n, Oe, i, o, Li),
            this.result.shouldStop)
          )
            return
          ;(t.getConvexTrianglePillar(index, index2, !0),
            U.pointToWorldFrame(e, n, t.pillarOffset, Oe),
            this._intersectConvex(t.pillarConvex, n, Oe, i, o, Li))
        }
      }
  }
  _intersectSphere(t, n, position2, i, o) {
    let position3 = this.from,
      from = this.to,
      radius = t.radius,
      l = (from.x - position3.x) ** 2 + (from.y - position3.y) ** 2 + (from.z - position3.z) ** 2,
      h = 2 * ((from.x - position3.x) * (position3.x - position2.x) + (from.y - position3.y) * (position3.y - position2.y) + (from.z - position3.z) * (position3.z - position2.z)),
      d = (position3.x - position2.x) ** 2 + (position3.y - position2.y) ** 2 + (position3.z - position2.z) ** 2 - radius ** 2,
      to2 = h ** 2 - 4 * l * d,
      fraction = jr,
      m = Or
    if (!(to2 < 0))
      if (to2 === 0) (position3.lerp(from, to2, fraction), fraction.vsub(position2, m), m.normalize(), this.reportIntersection(m, fraction, o, i, -1))
      else {
        let to3 = (-h - Math.sqrt(to2)) / (2 * l),
          to4 = (-h + Math.sqrt(to2)) / (2 * l)
        if (
          (to3 >= 0 &&
            to3 <= 1 &&
            (position3.lerp(from, to3, fraction), fraction.vsub(position2, m), m.normalize(), this.reportIntersection(m, fraction, o, i, -1)),
          this.result.shouldStop)
        )
          return
        to4 >= 0 &&
          to4 <= 1 &&
          (position3.lerp(from, to4, fraction), fraction.vsub(position2, m), m.normalize(), this.reportIntersection(m, fraction, o, i, -1))
      }
  }
  _intersectConvex(t, n, e, i, o, r) {
    let a = Hr,
      c = Wi,
      l = (r && r.faceList) || null,
      faces = t.faces,
      vertices = t.vertices,
      faceNormals = t.faceNormals,
      direction = this.direction,
      m = this.from,
      g = this.to,
      y = m.distanceTo(g),
      w = l ? l.length : faces.length,
      v = this.result
    for (let index = 0; !v.shouldStop && index < w; index++) {
      let M = l ? l[index] : index,
        face = faces[M],
        faceNormal = faceNormals[M],
        x = n,
        C = e
      ;(c.copy(vertices[face[0]]), x.vmult(c, c), c.vadd(C, c), c.vsub(m, c), x.vmult(faceNormal, a))
      let B = direction.dot(a)
      if (Math.abs(B) < this.precision) continue
      let S = a.dot(c) / B
      if (!(S < 0)) {
        ;(direction.scale(S, ht), ht.vadd(m, ht), gt.copy(vertices[face[0]]), x.vmult(gt, gt), C.vadd(gt, gt))
        for (let index2 = 1; !v.shouldStop && index2 < face.length - 1; index2++) {
          ;(zt.copy(vertices[face[index2]]),
            At.copy(vertices[face[index2 + 1]]),
            x.vmult(zt, zt),
            x.vmult(At, At),
            C.vadd(zt, zt),
            C.vadd(At, At))
          let P = ht.distanceTo(m)
          !(s.pointInTriangle(ht, gt, zt, At) || s.pointInTriangle(ht, zt, gt, At)) ||
            P > y ||
            this.reportIntersection(a, ht, o, i, M)
        }
      }
    }
  }
  _intersectTrimesh(t, n, e, i, o, r) {
    let a = Yr,
      c = Qr,
      l = Jr,
      h = Wi,
      d = Ur,
      position2 = Xr,
      position3 = $r,
      m = Kr,
      g = Zr,
      indices = t.indices
    t.vertices
    let w = this.from,
      v = this.to,
      direction = this.direction
    ;(l.position.copy(e),
      l.quaternion.copy(n),
      U.vectorToLocalFrame(e, n, direction, d),
      U.pointToLocalFrame(e, n, w, position2),
      U.pointToLocalFrame(e, n, v, position3),
      (position3.x *= t.scale.x),
      (position3.y *= t.scale.y),
      (position3.z *= t.scale.z),
      (position2.x *= t.scale.x),
      (position2.y *= t.scale.y),
      (position2.z *= t.scale.z),
      position3.vsub(position2, d),
      d.normalize())
    let M = position2.distanceSquared(position3)
    t.tree.rayQuery(this, l, c)
    for (let index = 0, A = c.length; !this.result.shouldStop && index !== A; index++) {
      let x = c[index]
      ;(t.getNormal(x, a), t.getVertex(indices[x * 3], gt), gt.vsub(position2, h))
      let C = d.dot(a),
        B = a.dot(h) / C
      if (B < 0) continue
      ;(d.scale(B, ht), ht.vadd(position2, ht), t.getVertex(indices[x * 3 + 1], zt), t.getVertex(indices[x * 3 + 2], At))
      let S = ht.distanceSquared(position2)
      !(s.pointInTriangle(ht, zt, gt, At) || s.pointInTriangle(ht, gt, zt, At)) ||
        S > M ||
        (U.vectorToWorldFrame(n, a, g),
        U.pointToWorldFrame(e, n, ht, m),
        this.reportIntersection(g, m, o, i, x))
    }
    c.length = 0
  }
  reportIntersection(t, n, e, i, o) {
    let r = this.from,
      a = this.to,
      c = r.distanceTo(n),
      l = this.result
    if (!(this.skipBackfaces && t.dot(this.direction) > 0))
      switch (((l.hitFaceIndex = typeof o < 'u' ? o : -1), this.mode)) {
        case s.ALL:
          ;((this.hasHit = !0), l.set(r, a, t, n, e, i, c), (l.hasHit = !0), this.callback(l))
          break
        case s.CLOSEST:
          ;(c < l.distance || !l.hasHit) && ((this.hasHit = !0), (l.hasHit = !0), l.set(r, a, t, n, e, i, c))
          break
        case s.ANY:
          ;((this.hasHit = !0), (l.hasHit = !0), l.set(r, a, t, n, e, i, c), (l.shouldStop = !0))
          break
      }
  }
  static pointInTriangle(t, n, e, i) {
    ;(i.vsub(n, Yt), e.vsub(n, ge), t.vsub(n, Pn))
    let o = Yt.dot(Yt),
      r = Yt.dot(ge),
      a = Yt.dot(Pn),
      c = ge.dot(ge),
      l = ge.dot(Pn),
      h,
      d
    return (h = c * a - r * l) >= 0 && (d = o * l - r * a) >= 0 && h + d < o * c - r * r
  }
}
yt.CLOSEST = $n.CLOSEST
yt.ANY = $n.ANY
yt.ALL = $n.ALL
var qi = new ft(),
  Tn = [],
  ge = new p(),
  Pn = new p(),
  qr = new p(),
  Lr = new Q(),
  ht = new p(),
  gt = new p(),
  zt = new p(),
  At = new p()
new p()
new le()
var Li = {
    faceList: [0],
  },
  Oe = new p(),
  Wr = new yt(),
  Vr = [],
  jr = new p(),
  Or = new p(),
  Hr = new p(),
  Gr = new p(),
  Dr = new p(),
  Wi = new p(),
  Yr = new p(),
  Ur = new p(),
  Xr = new p(),
  $r = new p(),
  Zr = new p(),
  Kr = new p()
new ft()
var Qr = [],
  Jr = new U(),
  Yt = new p(),
  He = new p()
function ta(s, t, n) {
  n.vsub(s, Yt)
  let e = Yt.dot(t)
  return (t.scale(e, He), He.vadd(s, He), n.distanceTo(He))
}
var $e = class {
    static defaults(t, n) {
      t === void 0 && (t = {})
      for (let e in n) e in t || (t[e] = n[e])
      return t
    }
  },
  Ze = class s {
    constructor(bodyA, bodyB, e) {
      ;(e === void 0 && (e = {}),
        (e = $e.defaults(e, {
          collideConnected: !0,
          wakeUpBodies: !0,
        })),
        (this.equations = []),
        (this.bodyA = bodyA),
        (this.bodyB = bodyB),
        (this.id = s.idCounter++),
        (this.collideConnected = e.collideConnected),
        e.wakeUpBodies && (bodyA && bodyA.wakeUp(), bodyB && bodyB.wakeUp()))
    }
    update() {
      throw new Error('method update() not implmemented in this Constraint subclass!')
    }
    enable() {
      let equations = this.equations
      for (let index = 0; index < equations.length; index++) equations[index].enabled = !0
    }
    disable() {
      let equations = this.equations
      for (let index = 0; index < equations.length; index++) equations[index].enabled = !1
    }
  }
Ze.idCounter = 0
var Ke = class {
    constructor() {
      ;((this.spatial = new p()), (this.rotational = new p()))
    }
    multiplyElement(t) {
      return t.spatial.dot(this.spatial) + t.rotational.dot(this.rotational)
    }
    multiplyVectors(t, n) {
      return t.dot(this.spatial) + n.dot(this.rotational)
    }
  },
  qt = class s {
    constructor(t, n, minForce, maxForce) {
      ;(minForce === void 0 && (minForce = -1e6),
        maxForce === void 0 && (maxForce = 1e6),
        (this.id = s.idCounter++),
        (this.minForce = minForce),
        (this.maxForce = maxForce),
        (this.bi = t),
        (this.bj = n),
        (this.a = 0),
        (this.b = 0),
        (this.eps = 0),
        (this.jacobianElementA = new Ke()),
        (this.jacobianElementB = new Ke()),
        (this.enabled = !0),
        (this.multiplier = 0),
        this.setSpookParams(1e7, 4, 1 / 60))
    }
    setSpookParams(t, n, e) {
      let i = n,
        o = t,
        r = e
      ;((this.a = 4 / (r * (1 + 4 * i))),
        (this.b = (4 * i) / (1 + 4 * i)),
        (this.eps = 4 / (r * r * o * (1 + 4 * i))))
    }
    computeB(t, n, e) {
      let i = this.computeGW(),
        o = this.computeGq(),
        r = this.computeGiMf()
      return -o * t - i * n - r * e
    }
    computeGq() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        position2 = e.position,
        position3 = i.position
      return jacobianElementA.spatial.dot(position2) + jacobianElementB.spatial.dot(position3)
    }
    computeGW() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        velocity = e.velocity,
        velocity2 = i.velocity,
        angularVelocity = e.angularVelocity,
        angularVelocity2 = i.angularVelocity
      return jacobianElementA.multiplyVectors(velocity, angularVelocity) + jacobianElementB.multiplyVectors(velocity2, angularVelocity2)
    }
    computeGWlambda() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        vlambda = e.vlambda,
        vlambda2 = i.vlambda,
        wlambda = e.wlambda,
        wlambda2 = i.wlambda
      return jacobianElementA.multiplyVectors(vlambda, wlambda) + jacobianElementB.multiplyVectors(vlambda2, wlambda2)
    }
    computeGiMf() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        force = e.force,
        torque = e.torque,
        force2 = i.force,
        torque2 = i.torque,
        invMassSolve = e.invMassSolve,
        invMassSolve2 = i.invMassSolve
      return (
        force.scale(invMassSolve, Vi),
        force2.scale(invMassSolve2, ji),
        e.invInertiaWorldSolve.vmult(torque, Oi),
        i.invInertiaWorldSolve.vmult(torque2, Hi),
        jacobianElementA.multiplyVectors(Vi, Oi) + jacobianElementB.multiplyVectors(ji, Hi)
      )
    }
    computeGiMGt() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        invMassSolve = e.invMassSolve,
        invMassSolve2 = i.invMassSolve,
        invInertiaWorldSolve = e.invInertiaWorldSolve,
        invInertiaWorldSolve2 = i.invInertiaWorldSolve,
        l = invMassSolve + invMassSolve2
      return (
        invInertiaWorldSolve.vmult(jacobianElementA.rotational, Ge),
        (l += Ge.dot(jacobianElementA.rotational)),
        invInertiaWorldSolve2.vmult(jacobianElementB.rotational, Ge),
        (l += Ge.dot(jacobianElementB.rotational)),
        l
      )
    }
    addToWlambda(t) {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        i = this.bi,
        o = this.bj,
        r = ea
      ;(i.vlambda.addScaledVector(i.invMassSolve * t, jacobianElementA.spatial, i.vlambda),
        o.vlambda.addScaledVector(o.invMassSolve * t, jacobianElementB.spatial, o.vlambda),
        i.invInertiaWorldSolve.vmult(jacobianElementA.rotational, r),
        i.wlambda.addScaledVector(t, r, i.wlambda),
        o.invInertiaWorldSolve.vmult(jacobianElementB.rotational, r),
        o.wlambda.addScaledVector(t, r, o.wlambda))
    }
    computeC() {
      return this.computeGiMGt() + this.eps
    }
  }
qt.idCounter = 0
var Vi = new p(),
  ji = new p(),
  Oi = new p(),
  Hi = new p(),
  Ge = new p(),
  ea = new p(),
  ce = class extends qt {
    constructor(t, n, e) {
      ;(e === void 0 && (e = 1e6),
        super(t, n, 0, e),
        (this.restitution = 0),
        (this.ri = new p()),
        (this.rj = new p()),
        (this.ni = new p()))
    }
    computeB(t) {
      let n = this.a,
        e = this.b,
        i = this.bi,
        o = this.bj,
        r = this.ri,
        a = this.rj,
        c = na,
        l = sa,
        velocity = i.velocity,
        angularVelocity = i.angularVelocity
      ;(i.force, i.torque)
      let velocity2 = o.velocity,
        angularVelocity2 = o.angularVelocity
      ;(o.force, o.torque)
      let m = ia,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        w = this.ni
      ;(r.cross(w, c),
        a.cross(w, l),
        w.negate(jacobianElementA.spatial),
        c.negate(jacobianElementA.rotational),
        jacobianElementB.spatial.copy(w),
        jacobianElementB.rotational.copy(l),
        m.copy(o.position),
        m.vadd(a, m),
        m.vsub(i.position, m),
        m.vsub(r, m))
      let v = w.dot(m),
        b = this.restitution + 1,
        M = b * velocity2.dot(w) - b * velocity.dot(w) + angularVelocity2.dot(l) - angularVelocity.dot(c),
        z = this.computeGiMf()
      return -v * n - M * e - t * z
    }
    getImpactVelocityAlongNormal() {
      let t = oa,
        n = ra,
        e = aa,
        i = ca,
        o = la
      return (
        this.bi.position.vadd(this.ri, e),
        this.bj.position.vadd(this.rj, i),
        this.bi.getVelocityAtWorldPoint(e, t),
        this.bj.getVelocityAtWorldPoint(i, n),
        t.vsub(n, o),
        this.ni.dot(o)
      )
    }
  },
  na = new p(),
  sa = new p(),
  ia = new p(),
  oa = new p(),
  ra = new p(),
  aa = new p(),
  ca = new p(),
  la = new p(),
  Qe = class extends Ze {
    constructor(t, n, e, i, maxForce) {
      ;(n === void 0 && (n = new p()),
        i === void 0 && (i = new p()),
        maxForce === void 0 && (maxForce = 1e6),
        super(t, e),
        (this.pivotA = n.clone()),
        (this.pivotB = i.clone()))
      let r = (this.equationX = new ce(t, e)),
        a = (this.equationY = new ce(t, e)),
        c = (this.equationZ = new ce(t, e))
      ;(this.equations.push(r, a, c),
        (r.minForce = a.minForce = c.minForce = -maxForce),
        (r.maxForce = a.maxForce = c.maxForce = maxForce),
        r.ni.set(1, 0, 0),
        a.ni.set(0, 1, 0),
        c.ni.set(0, 0, 1))
    }
    update() {
      let bodyA = this.bodyA,
        bodyB = this.bodyB,
        equationX = this.equationX,
        equationY = this.equationY,
        equationZ = this.equationZ
      ;(bodyA.quaternion.vmult(this.pivotA, equationX.ri),
        bodyB.quaternion.vmult(this.pivotB, equationX.rj),
        equationY.ri.copy(equationX.ri),
        equationY.rj.copy(equationX.rj),
        equationZ.ri.copy(equationX.ri),
        equationZ.rj.copy(equationX.rj))
    }
  },
  Wn = class extends qt {
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? e.maxForce : 1e6
      ;(super(t, n, -i, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p(1, 0, 0)),
        (this.axisB = e.axisB ? e.axisB.clone() : new p(0, 1, 0)),
        (this.angle = typeof e.angle < 'u' ? e.angle : 0))
    }
    computeB(t) {
      let n = this.a,
        e = this.b,
        axisA = this.axisA,
        axisB = this.axisB,
        r = ha,
        a = ua,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(axisA.cross(axisB, r), axisB.cross(axisA, a), jacobianElementA.rotational.copy(a), jacobianElementB.rotational.copy(r))
      let h = Math.cos(this.angle) - axisA.dot(axisB),
        d = this.computeGW(),
        u = this.computeGiMf()
      return -h * n - d * e - t * u
    }
  },
  ha = new p(),
  ua = new p(),
  Ut = class extends qt {
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? e.maxForce : 1e6
      ;(super(t, n, -i, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p(1, 0, 0)),
        (this.axisB = e.axisB ? e.axisB.clone() : new p(0, 1, 0)),
        (this.maxAngle = Math.PI / 2))
    }
    computeB(t) {
      let n = this.a,
        e = this.b,
        axisA = this.axisA,
        axisB = this.axisB,
        r = da,
        a = pa,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(axisA.cross(axisB, r), axisB.cross(axisA, a), jacobianElementA.rotational.copy(a), jacobianElementB.rotational.copy(r))
      let h = Math.cos(this.maxAngle) - axisA.dot(axisB),
        d = this.computeGW(),
        u = this.computeGiMf()
      return -h * n - d * e - t * u
    }
  },
  da = new p(),
  pa = new p(),
  Me = class extends Qe {
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? e.maxForce : 1e6,
        o = e.pivotA ? e.pivotA.clone() : new p(),
        r = e.pivotB ? e.pivotB.clone() : new p()
      ;(super(t, o, n, r, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p()),
        (this.axisB = e.axisB ? e.axisB.clone() : new p()),
        (this.collideConnected = !!e.collideConnected),
        (this.angle = typeof e.angle < 'u' ? e.angle : 0))
      let a = (this.coneEquation = new Wn(t, n, e)),
        c = (this.twistEquation = new Ut(t, n, e))
      ;((this.twistAngle = typeof e.twistAngle < 'u' ? e.twistAngle : 0),
        (a.maxForce = 0),
        (a.minForce = -i),
        (c.maxForce = 0),
        (c.minForce = -i),
        this.equations.push(a, c))
    }
    update() {
      let bodyA = this.bodyA,
        bodyB = this.bodyB,
        coneEquation = this.coneEquation,
        twistEquation = this.twistEquation
      ;(super.update(),
        bodyA.vectorToWorldFrame(this.axisA, coneEquation.axisA),
        bodyB.vectorToWorldFrame(this.axisB, coneEquation.axisB),
        this.axisA.tangents(twistEquation.axisA, twistEquation.axisA),
        bodyA.vectorToWorldFrame(twistEquation.axisA, twistEquation.axisA),
        this.axisB.tangents(twistEquation.axisB, twistEquation.axisB),
        bodyB.vectorToWorldFrame(twistEquation.axisB, twistEquation.axisB),
        (coneEquation.angle = this.angle),
        (twistEquation.maxAngle = this.twistAngle))
    }
  }
new p()
new p()
var Gl = new p(),
  Dl = new p(),
  Vn = class extends qt {
    constructor(t, n, e) {
      ;(e === void 0 && (e = 1e6),
        super(t, n, -e, e),
        (this.axisA = new p()),
        (this.axisB = new p()),
        (this.targetVelocity = 0))
    }
    computeB(t) {
      this.a
      let n = this.b
      ;(this.bi, this.bj)
      let axisA = this.axisA,
        axisB = this.axisB,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(jacobianElementA.rotational.copy(axisA), axisB.negate(jacobianElementB.rotational))
      let a = this.computeGW() - this.targetVelocity,
        c = this.computeGiMf()
      return -a * n - t * c
    }
  },
  Je = class extends Qe {
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? e.maxForce : 1e6,
        o = e.pivotA ? e.pivotA.clone() : new p(),
        r = e.pivotB ? e.pivotB.clone() : new p()
      ;(super(t, o, n, r, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p(1, 0, 0)).normalize(),
        (this.axisB = e.axisB ? e.axisB.clone() : new p(1, 0, 0)).normalize(),
        (this.collideConnected = !!e.collideConnected))
      let l = (this.rotationalEquation1 = new Ut(t, n, e)),
        h = (this.rotationalEquation2 = new Ut(t, n, e)),
        d = (this.motorEquation = new Vn(t, n, i))
      ;((d.enabled = !1), this.equations.push(l, h, d))
    }
    enableMotor() {
      this.motorEquation.enabled = !0
    }
    disableMotor() {
      this.motorEquation.enabled = !1
    }
    setMotorSpeed(targetVelocity) {
      this.motorEquation.targetVelocity = targetVelocity
    }
    setMotorMaxForce(maxForce) {
      ;((this.motorEquation.maxForce = maxForce), (this.motorEquation.minForce = -maxForce))
    }
    update() {
      let bodyA = this.bodyA,
        bodyB = this.bodyB,
        motorEquation = this.motorEquation,
        rotationalEquation1 = this.rotationalEquation1,
        rotationalEquation2 = this.rotationalEquation2,
        r = fa,
        a = ma,
        axisA = this.axisA,
        axisB = this.axisB
      ;(super.update(),
        bodyA.quaternion.vmult(axisA, r),
        bodyB.quaternion.vmult(axisB, a),
        r.tangents(rotationalEquation1.axisA, rotationalEquation2.axisA),
        rotationalEquation1.axisB.copy(a),
        rotationalEquation2.axisB.copy(a),
        this.motorEquation.enabled &&
          (bodyA.quaternion.vmult(this.axisA, motorEquation.axisA), bodyB.quaternion.vmult(this.axisB, motorEquation.axisB)))
    }
  },
  fa = new p(),
  ma = new p(),
  tn = class extends qt {
    constructor(t, n, e) {
      ;(super(t, n, -e, e), (this.ri = new p()), (this.rj = new p()), (this.t = new p()))
    }
    computeB(t) {
      this.a
      let n = this.b
      ;(this.bi, this.bj)
      let e = this.ri,
        i = this.rj,
        o = ya,
        r = va,
        a = this.t
      ;(e.cross(a, o), i.cross(a, r))
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(a.negate(jacobianElementA.spatial), o.negate(jacobianElementA.rotational), jacobianElementB.spatial.copy(a), jacobianElementB.rotational.copy(r))
      let h = this.computeGW(),
        d = this.computeGiMf()
      return -h * n - t * d
    }
  },
  ya = new p(),
  va = new p(),
  en = class s {
    constructor(t, n, e) {
      ;((e = $e.defaults(e, {
        friction: 0.3,
        restitution: 0.3,
        contactEquationStiffness: 1e7,
        contactEquationRelaxation: 3,
        frictionEquationStiffness: 1e7,
        frictionEquationRelaxation: 3,
      })),
        (this.id = s.idCounter++),
        (this.materials = [t, n]),
        (this.friction = e.friction),
        (this.restitution = e.restitution),
        (this.contactEquationStiffness = e.contactEquationStiffness),
        (this.contactEquationRelaxation = e.contactEquationRelaxation),
        (this.frictionEquationStiffness = e.frictionEquationStiffness),
        (this.frictionEquationRelaxation = e.frictionEquationRelaxation))
    }
  }
en.idCounter = 0
var nn = class s {
  constructor(t) {
    t === void 0 && (t = {})
    let n = ''
    ;(typeof t == 'string' && ((n = t), (t = {})),
      (this.name = n),
      (this.id = s.idCounter++),
      (this.friction = typeof t.friction < 'u' ? t.friction : -1),
      (this.restitution = typeof t.restitution < 'u' ? t.restitution : -1))
  }
}
nn.idCounter = 0
var Yl = new p(),
  Ul = new p(),
  Xl = new p(),
  $l = new p(),
  Zl = new p(),
  Kl = new p(),
  Ql = new p(),
  Jl = new p(),
  th = new p(),
  eh = new p(),
  nh = new p()
var sh = new p(),
  ih = new p()
new p()
new p()
new p()
var oh = new p(),
  rh = new p(),
  ah = new p()
new yt()
new p()
var ch = new p(),
  lh = new p(),
  hh = [new p(1, 0, 0), new p(0, 1, 0), new p(0, 0, 1)],
  uh = new p()
var dh = new p(),
  ph = new p(),
  fh = new p()
var mh = new p(),
  yh = new p(),
  vh = new p(),
  gh = new p()
var wh = new p(),
  xh = new p(),
  bh = new p()
var sn = class extends R {
  constructor(t) {
    if (
      (super({
        type: R.types.SPHERE,
      }),
      (this.radius = t !== void 0 ? t : 1),
      this.radius < 0)
    )
      throw new Error('The sphere radius cannot be negative.')
    this.updateBoundingSphereRadius()
  }
  calculateLocalInertia(t, position2) {
    position2 === void 0 && (position2 = new p())
    let e = (2 * t * this.radius * this.radius) / 5
    return ((position2.x = e), (position2.y = e), (position2.z = e), position2)
  }
  volume() {
    return (4 * Math.PI * Math.pow(this.radius, 3)) / 3
  }
  updateBoundingSphereRadius() {
    this.boundingSphereRadius = this.radius
  }
  calculateWorldAABB(t, n, e, i) {
    let radius = this.radius,
      r = ['x', 'y', 'z']
    for (let index = 0; index < r.length; index++) {
      let c = r[index]
      ;((e[c] = t[c] - radius), (i[c] = t[c] + radius))
    }
  }
}
var Mh = new p(),
  zh = new p()
var Ah = new p(),
  kh = new p(),
  Bh = new p(),
  Eh = new p(),
  Sh = new p(),
  Ch = new p(),
  Ih = new p()
var on = class extends R {
    constructor() {
      ;(super({
        type: R.types.PLANE,
      }),
        (this.worldNormal = new p()),
        (this.worldNormalNeedsUpdate = !0),
        (this.boundingSphereRadius = Number.MAX_VALUE))
    }
    computeWorldNormal(t) {
      let worldNormal = this.worldNormal
      ;(worldNormal.set(0, 0, 1), t.vmult(worldNormal, worldNormal), (this.worldNormalNeedsUpdate = !1))
    }
    calculateLocalInertia(t, n) {
      return (n === void 0 && (n = new p()), n)
    }
    volume() {
      return Number.MAX_VALUE
    }
    calculateWorldAABB(position2, n, position3, position4) {
      ;(Bt.set(0, 0, 1), n.vmult(Bt, Bt))
      let MAX_VALUE = Number.MAX_VALUE
      ;(position3.set(-MAX_VALUE, -MAX_VALUE, -MAX_VALUE),
        position4.set(MAX_VALUE, MAX_VALUE, MAX_VALUE),
        Bt.x === 1 ? (position4.x = position2.x) : Bt.x === -1 && (position3.x = position2.x),
        Bt.y === 1 ? (position4.y = position2.y) : Bt.y === -1 && (position3.y = position2.y),
        Bt.z === 1 ? (position4.z = position2.z) : Bt.z === -1 && (position3.z = position2.z))
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = Number.MAX_VALUE
    }
  },
  Bt = new p()
var Fh = new p(),
  Th = new p(),
  Ph = new p(),
  _h = new p(),
  Rh = new p(),
  Nh = new p(),
  qh = new p(),
  Lh = new p(),
  Wh = new p()
var Vh = new p(),
  jh = new ft()
var Oh = new p(),
  Hh = new ft(),
  Gh = new p(),
  Dh = new p(),
  Yh = new p(),
  Uh = new p(),
  Xh = new p(),
  $h = new p(),
  Zh = new p(),
  Kh = new ft(),
  Qh = new p(),
  Jh = new U(),
  tu = new ft(),
  jn = class {
    constructor() {
      this.equations = []
    }
    solve(t, n) {
      return 0
    }
    addEquation(t) {
      t.enabled && !t.bi.isTrigger && !t.bj.isTrigger && this.equations.push(t)
    }
    removeEquation(t) {
      let equations = this.equations,
        e = equations.indexOf(t)
      e !== -1 && equations.splice(e, 1)
    }
    removeAllEquations() {
      this.equations.length = 0
    }
  },
  On = class extends jn {
    constructor() {
      ;(super(), (this.iterations = 10), (this.tolerance = 1e-7))
    }
    solve(t, n) {
      let e = 0,
        iterations = this.iterations,
        o = this.tolerance * this.tolerance,
        equations = this.equations,
        a = equations.length,
        bodies = n.bodies,
        l = bodies.length,
        h = t,
        d,
        u,
        f,
        m,
        g,
        y
      if (a !== 0) for (let index = 0; index !== l; index++) bodies[index].updateSolveMassProperties()
      let w = wa,
        v = xa,
        b = ga
      ;((w.length = a), (v.length = a), (b.length = a))
      for (let index2 = 0; index2 !== a; index2++) {
        let equation = equations[index2]
        ;((b[index2] = 0), (v[index2] = equation.computeB(h)), (w[index2] = 1 / equation.computeC()))
      }
      if (a !== 0) {
        for (let index3 = 0; index3 !== l; index3++) {
          let body = bodies[index3],
            vlambda = body.vlambda,
            wlambda = body.wlambda
          ;(vlambda.set(0, 0, 0), wlambda.set(0, 0, 0))
        }
        for (e = 0; e !== iterations; e++) {
          m = 0
          for (let index4 = 0; index4 !== a; index4++) {
            let equation2 = equations[index4]
            ;((d = v[index4]),
              (u = w[index4]),
              (y = b[index4]),
              (g = equation2.computeGWlambda()),
              (f = u * (d - g - equation2.eps * y)),
              y + f < equation2.minForce ? (f = equation2.minForce - y) : y + f > equation2.maxForce && (f = equation2.maxForce - y),
              (b[index4] += f),
              (m += f > 0 ? f : -f),
              equation2.addToWlambda(f))
          }
          if (m * m < o) break
        }
        for (let A = 0; A !== l; A++) {
          let body2 = bodies[A],
            velocity = body2.velocity,
            angularVelocity = body2.angularVelocity
          ;(body2.vlambda.vmul(body2.linearFactor, body2.vlambda),
            velocity.vadd(body2.vlambda, velocity),
            body2.wlambda.vmul(body2.angularFactor, body2.wlambda),
            angularVelocity.vadd(body2.wlambda, angularVelocity))
        }
        let M = equations.length,
          z = 1 / h
        for (; M--;) equations[M].multiplier = b[M] * z
      }
      return e
    }
  },
  ga = [],
  wa = [],
  xa = []
var STATIC = H.STATIC
var Hn = class {
    constructor() {
      ;((this.objects = []), (this.type = Object))
    }
    release() {
      let t = arguments.length
      for (let index = 0; index !== t; index++) this.objects.push(index < 0 || arguments.length <= index ? void 0 : arguments[index])
      return this
    }
    get() {
      return this.objects.length === 0 ? this.constructObject() : this.objects.pop()
    }
    constructObject() {
      throw new Error('constructObject() not implemented in this Pool subclass yet!')
    }
    resize(t) {
      let objects = this.objects
      for (; objects.length > t;) objects.pop()
      for (; objects.length < t;) objects.push(this.constructObject())
      return this
    }
  },
  Gn = class extends Hn {
    constructor() {
      ;(super(...arguments), (this.type = p))
    }
    constructObject() {
      return new p()
    }
  },
  Z = {
    sphereSphere: R.types.SPHERE,
    spherePlane: R.types.SPHERE | R.types.PLANE,
    boxBox: R.types.BOX | R.types.BOX,
    sphereBox: R.types.SPHERE | R.types.BOX,
    planeBox: R.types.PLANE | R.types.BOX,
    convexConvex: R.types.CONVEXPOLYHEDRON,
    sphereConvex: R.types.SPHERE | R.types.CONVEXPOLYHEDRON,
    planeConvex: R.types.PLANE | R.types.CONVEXPOLYHEDRON,
    boxConvex: R.types.BOX | R.types.CONVEXPOLYHEDRON,
    sphereHeightfield: R.types.SPHERE | R.types.HEIGHTFIELD,
    boxHeightfield: R.types.BOX | R.types.HEIGHTFIELD,
    convexHeightfield: R.types.CONVEXPOLYHEDRON | R.types.HEIGHTFIELD,
    sphereParticle: R.types.PARTICLE | R.types.SPHERE,
    planeParticle: R.types.PLANE | R.types.PARTICLE,
    boxParticle: R.types.BOX | R.types.PARTICLE,
    convexParticle: R.types.PARTICLE | R.types.CONVEXPOLYHEDRON,
    cylinderCylinder: R.types.CYLINDER,
    sphereCylinder: R.types.SPHERE | R.types.CYLINDER,
    planeCylinder: R.types.PLANE | R.types.CYLINDER,
    boxCylinder: R.types.BOX | R.types.CYLINDER,
    convexCylinder: R.types.CONVEXPOLYHEDRON | R.types.CYLINDER,
    heightfieldCylinder: R.types.HEIGHTFIELD | R.types.CYLINDER,
    particleCylinder: R.types.PARTICLE | R.types.CYLINDER,
    sphereTrimesh: R.types.SPHERE | R.types.TRIMESH,
    planeTrimesh: R.types.PLANE | R.types.TRIMESH,
  },
  Dn = class {
    get [Z.sphereSphere]() {
      return this.sphereSphere
    }
    get [Z.spherePlane]() {
      return this.spherePlane
    }
    get [Z.boxBox]() {
      return this.boxBox
    }
    get [Z.sphereBox]() {
      return this.sphereBox
    }
    get [Z.planeBox]() {
      return this.planeBox
    }
    get [Z.convexConvex]() {
      return this.convexConvex
    }
    get [Z.sphereConvex]() {
      return this.sphereConvex
    }
    get [Z.planeConvex]() {
      return this.planeConvex
    }
    get [Z.boxConvex]() {
      return this.boxConvex
    }
    get [Z.sphereHeightfield]() {
      return this.sphereHeightfield
    }
    get [Z.boxHeightfield]() {
      return this.boxHeightfield
    }
    get [Z.convexHeightfield]() {
      return this.convexHeightfield
    }
    get [Z.sphereParticle]() {
      return this.sphereParticle
    }
    get [Z.planeParticle]() {
      return this.planeParticle
    }
    get [Z.boxParticle]() {
      return this.boxParticle
    }
    get [Z.convexParticle]() {
      return this.convexParticle
    }
    get [Z.cylinderCylinder]() {
      return this.convexConvex
    }
    get [Z.sphereCylinder]() {
      return this.sphereConvex
    }
    get [Z.planeCylinder]() {
      return this.planeConvex
    }
    get [Z.boxCylinder]() {
      return this.boxConvex
    }
    get [Z.convexCylinder]() {
      return this.convexConvex
    }
    get [Z.heightfieldCylinder]() {
      return this.heightfieldCylinder
    }
    get [Z.particleCylinder]() {
      return this.particleCylinder
    }
    get [Z.sphereTrimesh]() {
      return this.sphereTrimesh
    }
    get [Z.planeTrimesh]() {
      return this.planeTrimesh
    }
    constructor(world) {
      ;((this.contactPointPool = []),
        (this.frictionEquationPool = []),
        (this.result = []),
        (this.frictionResult = []),
        (this.v3pool = new Gn()),
        (this.world = world),
        (this.currentContactMaterial = world.defaultContactMaterial),
        (this.enableFrictionReduction = !1))
    }
    createContactEquation(t, n, e, i, o, r) {
      let a
      ;(this.contactPointPool.length
        ? ((a = this.contactPointPool.pop()), (a.bi = t), (a.bj = n))
        : (a = new ce(t, n)),
        (a.enabled =
          t.collisionResponse && n.collisionResponse && e.collisionResponse && i.collisionResponse))
      let currentContactMaterial = this.currentContactMaterial
      ;((a.restitution = currentContactMaterial.restitution),
        a.setSpookParams(currentContactMaterial.contactEquationStiffness, currentContactMaterial.contactEquationRelaxation, this.world.dt))
      let l = e.material || t.material,
        h = i.material || n.material
      return (
        l && h && l.restitution >= 0 && h.restitution >= 0 && (a.restitution = l.restitution * h.restitution),
        (a.si = o || e),
        (a.sj = r || i),
        a
      )
    }
    createFrictionEquationsFromContact(t, n) {
      let e = t.bi,
        i = t.bj,
        o = t.si,
        r = t.sj,
        world = this.world,
        currentContactMaterial = this.currentContactMaterial,
        friction = currentContactMaterial.friction,
        h = o.material || e.material,
        d = r.material || i.material
      if ((h && d && h.friction >= 0 && d.friction >= 0 && (friction = h.friction * d.friction), friction > 0)) {
        let u = friction * (world.frictionGravity || world.gravity).length(),
          f = e.invMass + i.invMass
        f > 0 && (f = 1 / f)
        let frictionEquationPool = this.frictionEquationPool,
          g = frictionEquationPool.length ? frictionEquationPool.pop() : new tn(e, i, u * f),
          y = frictionEquationPool.length ? frictionEquationPool.pop() : new tn(e, i, u * f)
        return (
          (g.bi = y.bi = e),
          (g.bj = y.bj = i),
          (g.minForce = y.minForce = -u * f),
          (g.maxForce = y.maxForce = u * f),
          g.ri.copy(t.ri),
          g.rj.copy(t.rj),
          y.ri.copy(t.ri),
          y.rj.copy(t.rj),
          t.ni.tangents(g.t, y.t),
          g.setSpookParams(currentContactMaterial.frictionEquationStiffness, currentContactMaterial.frictionEquationRelaxation, world.dt),
          y.setSpookParams(currentContactMaterial.frictionEquationStiffness, currentContactMaterial.frictionEquationRelaxation, world.dt),
          (g.enabled = y.enabled = t.enabled),
          n.push(g, y),
          !0
        )
      }
      return !1
    }
    createFrictionFromAverage(t) {
      let n = this.result[this.result.length - 1]
      if (!this.createFrictionEquationsFromContact(n, this.frictionResult) || t === 1) return
      let e = this.frictionResult[this.frictionResult.length - 2],
        i = this.frictionResult[this.frictionResult.length - 1]
      ;(Dt.setZero(), re.setZero(), ae.setZero())
      let o = n.bi
      n.bj
      for (let index = 0; index !== t; index++)
        ((n = this.result[this.result.length - 1 - index]),
          n.bi !== o
            ? (Dt.vadd(n.ni, Dt), re.vadd(n.ri, re), ae.vadd(n.rj, ae))
            : (Dt.vsub(n.ni, Dt), re.vadd(n.rj, re), ae.vadd(n.ri, ae)))
      let r = 1 / t
      ;(re.scale(r, e.ri),
        ae.scale(r, e.rj),
        i.ri.copy(e.ri),
        i.rj.copy(e.rj),
        Dt.normalize(),
        Dt.tangents(e.t, i.t))
    }
    getContacts(t, n, e, i, contactPointPool, frictionResult, frictionEquationPool) {
      ;((this.contactPointPool = contactPointPool),
        (this.frictionEquationPool = frictionEquationPool),
        (this.result = i),
        (this.frictionResult = frictionResult))
      let c = za,
        l = Aa,
        h = ba,
        d = Ma
      for (let index = 0, f = t.length; index !== f; index++) {
        let m = t[index],
          g = n[index],
          y = null
        m.material && g.material && (y = e.getContactMaterial(m.material, g.material) || null)
        let w =
          (m.type & H.KINEMATIC && g.type & H.STATIC) ||
          (m.type & H.STATIC && g.type & H.KINEMATIC) ||
          (m.type & H.KINEMATIC && g.type & H.KINEMATIC)
        for (let index2 = 0; index2 < m.shapes.length; index2++) {
          ;(m.quaternion.mult(m.shapeOrientations[index2], c),
            m.quaternion.vmult(m.shapeOffsets[index2], h),
            h.vadd(m.position, h))
          let shape = m.shapes[index2]
          for (let index3 = 0; index3 < g.shapes.length; index3++) {
            ;(g.quaternion.mult(g.shapeOrientations[index3], l),
              g.quaternion.vmult(g.shapeOffsets[index3], d),
              d.vadd(g.position, d))
            let shape2 = g.shapes[index3]
            if (
              !(
                shape.collisionFilterMask & shape2.collisionFilterGroup &&
                shape2.collisionFilterMask & shape.collisionFilterGroup
              ) ||
              h.distanceTo(d) > shape.boundingSphereRadius + shape2.boundingSphereRadius
            )
              continue
            let A = null
            ;(shape.material && shape2.material && (A = e.getContactMaterial(shape.material, shape2.material) || null),
              (this.currentContactMaterial = A || y || e.defaultContactMaterial))
            let x = shape.type | shape2.type,
              C = this[x]
            if (C) {
              let B = !1
              ;(shape.type < shape2.type
                ? (B = C.call(this, shape, shape2, h, d, c, l, m, g, shape, shape2, w))
                : (B = C.call(this, shape2, shape, d, h, l, c, g, m, shape, shape2, w)),
                B && w && (e.shapeOverlapKeeper.set(shape.id, shape2.id), e.bodyOverlapKeeper.set(m.id, g.id)))
            }
          }
        }
      }
    }
    sphereSphere(t, n, e, i, o, r, a, c, l, h, d) {
      if (d) return e.distanceSquared(i) < (t.radius + n.radius) ** 2
      let contactEquation = this.createContactEquation(a, c, t, n, l, h)
      ;(i.vsub(e, contactEquation.ni),
        contactEquation.ni.normalize(),
        contactEquation.ri.copy(contactEquation.ni),
        contactEquation.rj.copy(contactEquation.ni),
        contactEquation.ri.scale(t.radius, contactEquation.ri),
        contactEquation.rj.scale(-n.radius, contactEquation.rj),
        contactEquation.ri.vadd(e, contactEquation.ri),
        contactEquation.ri.vsub(a.position, contactEquation.ri),
        contactEquation.rj.vadd(i, contactEquation.rj),
        contactEquation.rj.vsub(c.position, contactEquation.rj),
        this.result.push(contactEquation),
        this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
    }
    spherePlane(t, n, e, i, o, r, a, c, l, h, d) {
      let contactEquation = this.createContactEquation(a, c, t, n, l, h)
      if (
        (contactEquation.ni.set(0, 0, 1),
        r.vmult(contactEquation.ni, contactEquation.ni),
        contactEquation.ni.negate(contactEquation.ni),
        contactEquation.ni.normalize(),
        contactEquation.ni.scale(t.radius, contactEquation.ri),
        e.vsub(i, De),
        contactEquation.ni.scale(contactEquation.ni.dot(De), Gi),
        De.vsub(Gi, contactEquation.rj),
        -De.dot(contactEquation.ni) <= t.radius)
      ) {
        if (d) return !0
        let f = contactEquation.ri,
          m = contactEquation.rj
        ;(f.vadd(e, f),
          f.vsub(a.position, f),
          m.vadd(i, m),
          m.vsub(c.position, m),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
    }
    boxBox(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (n.convexPolyhedronRepresentation.material = n.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        (n.convexPolyhedronRepresentation.collisionResponse = n.collisionResponse),
        this.convexConvex(
          t.convexPolyhedronRepresentation,
          n.convexPolyhedronRepresentation,
          e,
          i,
          o,
          r,
          a,
          c,
          t,
          n,
          d,
        )
      )
    }
    sphereBox(t, n, e, i, o, r, a, c, l, h, d) {
      let v3pool = this.v3pool,
        f = Za
      ;(e.vsub(i, Ye), n.getSideNormals(f, r))
      let radius = t.radius,
        g = !1,
        y = Qa,
        w = Ja,
        v = tc,
        b = null,
        M = 0,
        z = 0,
        A = 0,
        x = null
      for (let index = 0, W = f.length; index !== W && g === !1; index++) {
        let q = Ua
        q.copy(f[index])
        let N = q.length()
        q.normalize()
        let G = Ye.dot(q)
        if (G < N + radius && G > 0) {
          let Y = Xa,
            L = $a
          ;(Y.copy(f[(index + 1) % 3]), L.copy(f[(index + 2) % 3]))
          let ut = Y.length(),
            vt = L.length()
          ;(Y.normalize(), L.normalize())
          let Kt = Ye.dot(Y),
            Ee = Ye.dot(L)
          if (Kt < ut && Kt > -ut && Ee < vt && Ee > -vt) {
            let dt = Math.abs(G - N - radius)
            if (
              (x === null || dt < x) &&
              ((x = dt), (z = Kt), (A = Ee), (b = N), y.copy(q), w.copy(Y), v.copy(L), M++, d)
            )
              return !0
          }
        }
      }
      if (M) {
        g = !0
        let contactEquation = this.createContactEquation(a, c, t, n, l, h)
        ;(y.scale(-radius, contactEquation.ri),
          contactEquation.ni.copy(y),
          contactEquation.ni.negate(contactEquation.ni),
          y.scale(b, y),
          w.scale(z, w),
          y.vadd(w, y),
          v.scale(A, v),
          y.vadd(v, contactEquation.rj),
          contactEquation.ri.vadd(e, contactEquation.ri),
          contactEquation.ri.vsub(a.position, contactEquation.ri),
          contactEquation.rj.vadd(i, contactEquation.rj),
          contactEquation.rj.vsub(c.position, contactEquation.rj),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
      let C = v3pool.get(),
        B = Ka
      for (let index2 = 0; index2 !== 2 && !g; index2++)
        for (let index3 = 0; index3 !== 2 && !g; index3++)
          for (let index4 = 0; index4 !== 2 && !g; index4++)
            if (
              (C.set(0, 0, 0),
              index2 ? C.vadd(f[0], C) : C.vsub(f[0], C),
              index3 ? C.vadd(f[1], C) : C.vsub(f[1], C),
              index4 ? C.vadd(f[2], C) : C.vsub(f[2], C),
              i.vadd(C, B),
              B.vsub(e, B),
              B.lengthSquared() < radius * radius)
            ) {
              if (d) return !0
              g = !0
              let contactEquation2 = this.createContactEquation(a, c, t, n, l, h)
              ;(contactEquation2.ri.copy(B),
                contactEquation2.ri.normalize(),
                contactEquation2.ni.copy(contactEquation2.ri),
                contactEquation2.ri.scale(radius, contactEquation2.ri),
                contactEquation2.rj.copy(C),
                contactEquation2.ri.vadd(e, contactEquation2.ri),
                contactEquation2.ri.vsub(a.position, contactEquation2.ri),
                contactEquation2.rj.vadd(i, contactEquation2.rj),
                contactEquation2.rj.vsub(c.position, contactEquation2.rj),
                this.result.push(contactEquation2),
                this.createFrictionEquationsFromContact(contactEquation2, this.frictionResult))
            }
      ;(v3pool.release(C), (C = null))
      let S = v3pool.get(),
        k = v3pool.get(),
        P = v3pool.get(),
        E = v3pool.get(),
        F = v3pool.get(),
        T = f.length
      for (let I = 0; I !== T && !g; I++)
        for (let W = 0; W !== T && !g; W++)
          if (I % 3 !== W % 3) {
            ;(f[W].cross(f[I], S), S.normalize(), f[I].vadd(f[W], k), P.copy(e), P.vsub(k, P), P.vsub(i, P))
            let q = P.dot(S)
            S.scale(q, E)
            let N = 0
            for (; N === I % 3 || N === W % 3;) N++
            ;(F.copy(e), F.vsub(E, F), F.vsub(k, F), F.vsub(i, F))
            let G = Math.abs(q),
              Y = F.length()
            if (G < f[N].length() && Y < radius) {
              if (d) return !0
              g = !0
              let contactEquation3 = this.createContactEquation(a, c, t, n, l, h)
              ;(k.vadd(E, contactEquation3.rj),
                contactEquation3.rj.copy(contactEquation3.rj),
                F.negate(contactEquation3.ni),
                contactEquation3.ni.normalize(),
                contactEquation3.ri.copy(contactEquation3.rj),
                contactEquation3.ri.vadd(i, contactEquation3.ri),
                contactEquation3.ri.vsub(e, contactEquation3.ri),
                contactEquation3.ri.normalize(),
                contactEquation3.ri.scale(radius, contactEquation3.ri),
                contactEquation3.ri.vadd(e, contactEquation3.ri),
                contactEquation3.ri.vsub(a.position, contactEquation3.ri),
                contactEquation3.rj.vadd(i, contactEquation3.rj),
                contactEquation3.rj.vsub(c.position, contactEquation3.rj),
                this.result.push(contactEquation3),
                this.createFrictionEquationsFromContact(contactEquation3, this.frictionResult))
            }
          }
      v3pool.release(S, k, P, E, F)
    }
    planeBox(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (n.convexPolyhedronRepresentation.material = n.material),
        (n.convexPolyhedronRepresentation.collisionResponse = n.collisionResponse),
        (n.convexPolyhedronRepresentation.id = n.id),
        this.planeConvex(t, n.convexPolyhedronRepresentation, e, i, o, r, a, c, t, n, d)
      )
    }
    convexConvex(t, n, e, i, o, r, a, c, l, h, d, u, f) {
      let m = mc
      if (
        !(e.distanceTo(i) > t.boundingSphereRadius + n.boundingSphereRadius) &&
        t.findSeparatingAxis(n, e, o, i, r, m, u, f)
      ) {
        let g = [],
          y = yc
        t.clipAgainstHull(e, o, n, i, r, m, -100, 100, g)
        let w = 0
        for (let index = 0; index !== g.length; index++) {
          if (d) return !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h),
            M = contactEquation.ri,
            z = contactEquation.rj
          ;(m.negate(contactEquation.ni),
            g[index].normal.negate(y),
            y.scale(g[index].depth, y),
            g[index].point.vadd(y, M),
            z.copy(g[index].point),
            M.vsub(e, M),
            z.vsub(i, z),
            M.vadd(e, M),
            M.vsub(a.position, M),
            z.vadd(i, z),
            z.vsub(c.position, z),
            this.result.push(contactEquation),
            w++,
            this.enableFrictionReduction || this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        }
        this.enableFrictionReduction && w && this.createFrictionFromAverage(w)
      }
    }
    sphereConvex(t, n, e, i, o, r, a, c, l, h, d) {
      let v3pool = this.v3pool
      e.vsub(i, ec)
      let faceNormals = n.faceNormals,
        faces = n.faces,
        vertices = n.vertices,
        radius = t.radius,
        w = !1
      for (let index = 0; index !== vertices.length; index++) {
        let vertice = vertices[index],
          M = oc
        ;(r.vmult(vertice, M), i.vadd(M, M))
        let z = ic
        if ((M.vsub(e, z), z.lengthSquared() < radius * radius)) {
          if (d) return !0
          w = !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h)
          ;(contactEquation.ri.copy(z),
            contactEquation.ri.normalize(),
            contactEquation.ni.copy(contactEquation.ri),
            contactEquation.ri.scale(radius, contactEquation.ri),
            M.vsub(i, contactEquation.rj),
            contactEquation.ri.vadd(e, contactEquation.ri),
            contactEquation.ri.vsub(a.position, contactEquation.ri),
            contactEquation.rj.vadd(i, contactEquation.rj),
            contactEquation.rj.vsub(c.position, contactEquation.rj),
            this.result.push(contactEquation),
            this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
          return
        }
      }
      for (let index2 = 0, b = faces.length; index2 !== b && w === !1; index2++) {
        let faceNormal = faceNormals[index2],
          face = faces[index2],
          A = rc
        r.vmult(faceNormal, A)
        let x = ac
        ;(r.vmult(vertices[face[0]], x), x.vadd(i, x))
        let C = cc
        ;(A.scale(-radius, C), e.vadd(C, C))
        let B = lc
        C.vsub(x, B)
        let S = B.dot(A),
          k = hc
        if ((e.vsub(x, k), S < 0 && k.dot(A) > 0)) {
          let P = []
          for (let index3 = 0, F = face.length; index3 !== F; index3++) {
            let T = v3pool.get()
            ;(r.vmult(vertices[face[index3]], T), i.vadd(T, T), P.push(T))
          }
          if (Ya(P, A, e)) {
            if (d) return !0
            w = !0
            let contactEquation2 = this.createContactEquation(a, c, t, n, l, h)
            ;(A.scale(-radius, contactEquation2.ri), A.negate(contactEquation2.ni))
            let F = v3pool.get()
            A.scale(-S, F)
            let T = v3pool.get()
            ;(A.scale(-radius, T),
              e.vsub(i, contactEquation2.rj),
              contactEquation2.rj.vadd(T, contactEquation2.rj),
              contactEquation2.rj.vadd(F, contactEquation2.rj),
              contactEquation2.rj.vadd(i, contactEquation2.rj),
              contactEquation2.rj.vsub(c.position, contactEquation2.rj),
              contactEquation2.ri.vadd(e, contactEquation2.ri),
              contactEquation2.ri.vsub(a.position, contactEquation2.ri),
              v3pool.release(F),
              v3pool.release(T),
              this.result.push(contactEquation2),
              this.createFrictionEquationsFromContact(contactEquation2, this.frictionResult))
            for (let index4 = 0, W = P.length; index4 !== W; index4++) v3pool.release(P[index4])
            return
          } else
            for (let E = 0; E !== face.length; E++) {
              let F = v3pool.get(),
                T = v3pool.get()
              ;(r.vmult(vertices[face[(E + 1) % face.length]], F),
                r.vmult(vertices[face[(E + 2) % face.length]], T),
                i.vadd(F, F),
                i.vadd(T, T))
              let I = nc
              T.vsub(F, I)
              let W = sc
              I.unit(W)
              let q = v3pool.get(),
                N = v3pool.get()
              e.vsub(F, N)
              let G = N.dot(W)
              ;(W.scale(G, q), q.vadd(F, q))
              let Y = v3pool.get()
              if ((q.vsub(e, Y), G > 0 && G * G < I.lengthSquared() && Y.lengthSquared() < radius * radius)) {
                if (d) return !0
                let contactEquation3 = this.createContactEquation(a, c, t, n, l, h)
                ;(q.vsub(i, contactEquation3.rj),
                  q.vsub(e, contactEquation3.ni),
                  contactEquation3.ni.normalize(),
                  contactEquation3.ni.scale(radius, contactEquation3.ri),
                  contactEquation3.rj.vadd(i, contactEquation3.rj),
                  contactEquation3.rj.vsub(c.position, contactEquation3.rj),
                  contactEquation3.ri.vadd(e, contactEquation3.ri),
                  contactEquation3.ri.vsub(a.position, contactEquation3.ri),
                  this.result.push(contactEquation3),
                  this.createFrictionEquationsFromContact(contactEquation3, this.frictionResult))
                for (let ut = 0, vt = P.length; ut !== vt; ut++) v3pool.release(P[ut])
                ;(v3pool.release(F), v3pool.release(T), v3pool.release(q), v3pool.release(Y), v3pool.release(N))
                return
              }
              ;(v3pool.release(F), v3pool.release(T), v3pool.release(q), v3pool.release(Y), v3pool.release(N))
            }
          for (let E = 0, F = P.length; E !== F; E++) v3pool.release(P[E])
        }
      }
    }
    planeConvex(t, n, e, i, o, r, a, c, l, h, d) {
      let u = uc,
        f = dc
      ;(f.set(0, 0, 1), o.vmult(f, f))
      let m = 0,
        g = pc
      for (let index = 0; index !== n.vertices.length; index++)
        if ((u.copy(n.vertices[index]), r.vmult(u, u), i.vadd(u, u), u.vsub(e, g), f.dot(g) <= 0)) {
          if (d) return !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h),
            b = fc
          ;(f.scale(f.dot(g), b),
            u.vsub(b, b),
            b.vsub(e, contactEquation.ri),
            contactEquation.ni.copy(f),
            u.vsub(i, contactEquation.rj),
            contactEquation.ri.vadd(e, contactEquation.ri),
            contactEquation.ri.vsub(a.position, contactEquation.ri),
            contactEquation.rj.vadd(i, contactEquation.rj),
            contactEquation.rj.vsub(c.position, contactEquation.rj),
            this.result.push(contactEquation),
            m++,
            this.enableFrictionReduction || this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        }
      this.enableFrictionReduction && m && this.createFrictionFromAverage(m)
    }
    boxConvex(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        this.convexConvex(t.convexPolyhedronRepresentation, n, e, i, o, r, a, c, t, n, d)
      )
    }
    sphereHeightfield(t, n, e, i, o, r, a, c, l, h, d) {
      let data = n.data,
        radius = t.radius,
        elementSize = n.elementSize,
        g = Sc,
        position2 = Ec
      U.pointToLocalFrame(i, r, e, position2)
      let w = Math.floor((position2.x - radius) / elementSize) - 1,
        v = Math.ceil((position2.x + radius) / elementSize) + 1,
        b = Math.floor((position2.y - radius) / elementSize) - 1,
        M = Math.ceil((position2.y + radius) / elementSize) + 1
      if (v < 0 || M < 0 || w > data.length || b > data[0].length) return
      ;(w < 0 && (w = 0),
        v < 0 && (v = 0),
        b < 0 && (b = 0),
        M < 0 && (M = 0),
        w >= data.length && (w = data.length - 1),
        v >= data.length && (v = data.length - 1),
        M >= data[0].length && (M = data[0].length - 1),
        b >= data[0].length && (b = data[0].length - 1))
      let z = []
      n.getRectMinMax(w, b, v, M, z)
      let A = z[0],
        x = z[1]
      if (position2.z - radius > x || position2.z + radius < A) return
      let C = this.result
      for (let index = w; index < v; index++)
        for (let index2 = b; index2 < M; index2++) {
          let k = C.length,
            P = !1
          if (
            (n.getConvexTrianglePillar(index, index2, !1),
            U.pointToWorldFrame(i, r, n.pillarOffset, g),
            e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
              (P = this.sphereConvex(t, n.pillarConvex, e, g, o, r, a, c, t, n, d)),
            (d && P) ||
              (n.getConvexTrianglePillar(index, index2, !0),
              U.pointToWorldFrame(i, r, n.pillarOffset, g),
              e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
                (P = this.sphereConvex(t, n.pillarConvex, e, g, o, r, a, c, t, n, d)),
              d && P))
          )
            return !0
          if (C.length - k > 2) return
        }
    }
    boxHeightfield(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        this.convexHeightfield(t.convexPolyhedronRepresentation, n, e, i, o, r, a, c, t, n, d)
      )
    }
    convexHeightfield(t, n, e, i, o, r, a, c, l, h, d) {
      let data = n.data,
        elementSize = n.elementSize,
        boundingSphereRadius = t.boundingSphereRadius,
        g = kc,
        y = Bc,
        position2 = Ac
      U.pointToLocalFrame(i, r, e, position2)
      let v = Math.floor((position2.x - boundingSphereRadius) / elementSize) - 1,
        b = Math.ceil((position2.x + boundingSphereRadius) / elementSize) + 1,
        M = Math.floor((position2.y - boundingSphereRadius) / elementSize) - 1,
        z = Math.ceil((position2.y + boundingSphereRadius) / elementSize) + 1
      if (b < 0 || z < 0 || v > data.length || M > data[0].length) return
      ;(v < 0 && (v = 0),
        b < 0 && (b = 0),
        M < 0 && (M = 0),
        z < 0 && (z = 0),
        v >= data.length && (v = data.length - 1),
        b >= data.length && (b = data.length - 1),
        z >= data[0].length && (z = data[0].length - 1),
        M >= data[0].length && (M = data[0].length - 1))
      let A = []
      n.getRectMinMax(v, M, b, z, A)
      let x = A[0],
        C = A[1]
      if (!(position2.z - boundingSphereRadius > C || position2.z + boundingSphereRadius < x))
        for (let index = v; index < b; index++)
          for (let index2 = M; index2 < z; index2++) {
            let k = !1
            if (
              (n.getConvexTrianglePillar(index, index2, !1),
              U.pointToWorldFrame(i, r, n.pillarOffset, g),
              e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
                (k = this.convexConvex(t, n.pillarConvex, e, g, o, r, a, c, null, null, d, y, null)),
              (d && k) ||
                (n.getConvexTrianglePillar(index, index2, !0),
                U.pointToWorldFrame(i, r, n.pillarOffset, g),
                e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
                  (k = this.convexConvex(t, n.pillarConvex, e, g, o, r, a, c, null, null, d, y, null)),
                d && k))
            )
              return !0
          }
    }
    sphereParticle(t, n, e, i, o, r, a, c, l, h, d) {
      let u = xc
      if ((u.set(0, 0, 1), i.vsub(e, u), u.lengthSquared() <= t.radius * t.radius)) {
        if (d) return !0
        let contactEquation = this.createContactEquation(c, a, n, t, l, h)
        ;(u.normalize(),
          contactEquation.rj.copy(u),
          contactEquation.rj.scale(t.radius, contactEquation.rj),
          contactEquation.ni.copy(u),
          contactEquation.ni.negate(contactEquation.ni),
          contactEquation.ri.set(0, 0, 0),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
    }
    planeParticle(t, n, e, i, o, r, a, c, l, h, d) {
      let u = vc
      ;(u.set(0, 0, 1), a.quaternion.vmult(u, u))
      let f = gc
      if ((i.vsub(a.position, f), u.dot(f) <= 0)) {
        if (d) return !0
        let contactEquation = this.createContactEquation(c, a, n, t, l, h)
        ;(contactEquation.ni.copy(u), contactEquation.ni.negate(contactEquation.ni), contactEquation.ri.set(0, 0, 0))
        let y = wc
        ;(u.scale(u.dot(i), y),
          i.vsub(y, y),
          contactEquation.rj.copy(y),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
    }
    boxParticle(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        this.convexParticle(t.convexPolyhedronRepresentation, n, e, i, o, r, a, c, t, n, d)
      )
    }
    convexParticle(t, n, e, i, o, r, a, c, l, h, d) {
      let u = -1,
        f = Mc,
        m = zc,
        g = null,
        y = bc
      if ((y.copy(i), y.vsub(e, y), o.conjugate(Di), Di.vmult(y, y), t.pointIsInside(y))) {
        ;(t.worldVerticesNeedsUpdate && t.computeWorldVertices(e, o),
          t.worldFaceNormalsNeedsUpdate && t.computeWorldFaceNormals(o))
        for (let index = 0, v = t.faces.length; index !== v; index++) {
          let b = [t.worldVertices[t.faces[index][0]]],
            worldFaceNormal = t.worldFaceNormals[index]
          i.vsub(b[0], Yi)
          let z = -worldFaceNormal.dot(Yi)
          if (g === null || Math.abs(z) < Math.abs(g)) {
            if (d) return !0
            ;((g = z), (u = index), f.copy(worldFaceNormal))
          }
        }
        if (u !== -1) {
          let contactEquation = this.createContactEquation(c, a, n, t, l, h)
          ;(f.scale(g, m), m.vadd(i, m), m.vsub(e, m), contactEquation.rj.copy(m), f.negate(contactEquation.ni), contactEquation.ri.set(0, 0, 0))
          let v = contactEquation.ri,
            b = contactEquation.rj
          ;(v.vadd(i, v),
            v.vsub(c.position, v),
            b.vadd(e, b),
            b.vsub(a.position, b),
            this.result.push(contactEquation),
            this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        } else console.warn('Point found inside convex, but did not find penetrating face!')
      }
    }
    heightfieldCylinder(t, n, e, i, o, r, a, c, l, h, d) {
      return this.convexHeightfield(n, t, i, e, r, o, c, a, l, h, d)
    }
    particleCylinder(t, n, e, i, o, r, a, c, l, h, d) {
      return this.convexParticle(n, t, i, e, r, o, c, a, l, h, d)
    }
    sphereTrimesh(t, n, e, i, o, r, a, c, l, h, d) {
      let u = Ta,
        f = Pa,
        m = _a,
        g = Ra,
        position2 = Na,
        vector = qa,
        v = ja,
        b = Fa,
        M = Ca,
        z = Oa
      U.pointToLocalFrame(i, r, e, position2)
      let radius = t.radius
      ;(v.lowerBound.set(position2.x - radius, position2.y - radius, position2.z - radius),
        v.upperBound.set(position2.x + radius, position2.y + radius, position2.z + radius),
        n.getTrianglesInAABB(v, z))
      let x = Ia,
        C = t.radius * t.radius
      for (let index = 0; index < z.length; index++)
        for (let index2 = 0; index2 < 3; index2++)
          if ((n.getVertex(n.indices[z[index] * 3 + index2], x), x.vsub(position2, M), M.lengthSquared() <= C)) {
            if ((b.copy(x), U.pointToWorldFrame(i, r, b, x), x.vsub(e, M), d)) return !0
            let contactEquation = this.createContactEquation(a, c, t, n, l, h)
            ;(contactEquation.ni.copy(M),
              contactEquation.ni.normalize(),
              contactEquation.ri.copy(contactEquation.ni),
              contactEquation.ri.scale(t.radius, contactEquation.ri),
              contactEquation.ri.vadd(e, contactEquation.ri),
              contactEquation.ri.vsub(a.position, contactEquation.ri),
              contactEquation.rj.copy(x),
              contactEquation.rj.vsub(c.position, contactEquation.rj),
              this.result.push(contactEquation),
              this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
          }
      for (let index3 = 0; index3 < z.length; index3++)
        for (let index4 = 0; index4 < 3; index4++) {
          ;(n.getVertex(n.indices[z[index3] * 3 + index4], u),
            n.getVertex(n.indices[z[index3] * 3 + ((index4 + 1) % 3)], f),
            f.vsub(u, m),
            position2.vsub(f, vector))
          let T = vector.dot(m)
          position2.vsub(u, vector)
          let I = vector.dot(m)
          if (
            I > 0 &&
            T < 0 &&
            (position2.vsub(u, vector),
            g.copy(m),
            g.normalize(),
            (I = vector.dot(g)),
            g.scale(I, vector),
            vector.vadd(u, vector),
            vector.distanceTo(position2) < t.radius)
          ) {
            if (d) return !0
            let contactEquation2 = this.createContactEquation(a, c, t, n, l, h)
            ;(vector.vsub(position2, contactEquation2.ni),
              contactEquation2.ni.normalize(),
              contactEquation2.ni.scale(t.radius, contactEquation2.ri),
              contactEquation2.ri.vadd(e, contactEquation2.ri),
              contactEquation2.ri.vsub(a.position, contactEquation2.ri),
              U.pointToWorldFrame(i, r, vector, vector),
              vector.vsub(c.position, contactEquation2.rj),
              U.vectorToWorldFrame(r, contactEquation2.ni, contactEquation2.ni),
              U.vectorToWorldFrame(r, contactEquation2.ri, contactEquation2.ri),
              this.result.push(contactEquation2),
              this.createFrictionEquationsFromContact(contactEquation2, this.frictionResult))
          }
        }
      let B = La,
        S = Wa,
        k = Va,
        P = Sa
      for (let E = 0, F = z.length; E !== F; E++) {
        ;(n.getTriangleVertices(z[E], B, S, k), n.getNormal(z[E], P), position2.vsub(B, vector))
        let T = vector.dot(P)
        if (
          (P.scale(T, vector), position2.vsub(vector, vector), (T = vector.distanceTo(position2)), yt.pointInTriangle(vector, B, S, k) && T < t.radius)
        ) {
          if (d) return !0
          let contactEquation3 = this.createContactEquation(a, c, t, n, l, h)
          ;(vector.vsub(position2, contactEquation3.ni),
            contactEquation3.ni.normalize(),
            contactEquation3.ni.scale(t.radius, contactEquation3.ri),
            contactEquation3.ri.vadd(e, contactEquation3.ri),
            contactEquation3.ri.vsub(a.position, contactEquation3.ri),
            U.pointToWorldFrame(i, r, vector, vector),
            vector.vsub(c.position, contactEquation3.rj),
            U.vectorToWorldFrame(r, contactEquation3.ni, contactEquation3.ni),
            U.vectorToWorldFrame(r, contactEquation3.ri, contactEquation3.ri),
            this.result.push(contactEquation3),
            this.createFrictionEquationsFromContact(contactEquation3, this.frictionResult))
        }
      }
      z.length = 0
    }
    planeTrimesh(t, n, e, i, o, r, a, c, l, h, d) {
      let u = new p(),
        f = ka
      ;(f.set(0, 0, 1), o.vmult(f, f))
      for (let index = 0; index < n.vertices.length / 3; index++) {
        n.getVertex(index, u)
        let g = new p()
        ;(g.copy(u), U.pointToWorldFrame(i, r, g, u))
        let y = Ba
        if ((u.vsub(e, y), f.dot(y) <= 0)) {
          if (d) return !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h)
          contactEquation.ni.copy(f)
          let b = Ea
          ;(f.scale(y.dot(f), b),
            u.vsub(b, b),
            contactEquation.ri.copy(b),
            contactEquation.ri.vsub(a.position, contactEquation.ri),
            contactEquation.rj.copy(u),
            contactEquation.rj.vsub(c.position, contactEquation.rj),
            this.result.push(contactEquation),
            this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        }
      }
    }
  },
  Dt = new p(),
  re = new p(),
  ae = new p(),
  ba = new p(),
  Ma = new p(),
  za = new Q(),
  Aa = new Q(),
  ka = new p(),
  Ba = new p(),
  Ea = new p(),
  Sa = new p(),
  Ca = new p()
new p()
var Ia = new p(),
  Fa = new p(),
  Ta = new p(),
  Pa = new p(),
  _a = new p(),
  Ra = new p(),
  Na = new p(),
  qa = new p(),
  La = new p(),
  Wa = new p(),
  Va = new p(),
  ja = new ft(),
  Oa = [],
  De = new p(),
  Gi = new p(),
  Ha = new p(),
  Ga = new p(),
  Da = new p()
function Ya(s, t, n) {
  let e = null,
    i = s.length
  for (let index = 0; index !== i; index++) {
    let r = s[index],
      a = Ha
    s[(index + 1) % i].vsub(r, a)
    let c = Ga
    a.cross(t, c)
    let l = Da
    n.vsub(r, l)
    let h = c.dot(l)
    if (e === null || (h > 0 && e === !0) || (h <= 0 && e === !1)) {
      e === null && (e = h > 0)
      continue
    } else return !1
  }
  return !0
}
var Ye = new p(),
  Ua = new p(),
  Xa = new p(),
  $a = new p(),
  Za = [new p(), new p(), new p(), new p(), new p(), new p()],
  Ka = new p(),
  Qa = new p(),
  Ja = new p(),
  tc = new p(),
  ec = new p(),
  nc = new p(),
  sc = new p(),
  ic = new p(),
  oc = new p(),
  rc = new p(),
  ac = new p(),
  cc = new p(),
  lc = new p(),
  hc = new p()
new p()
new p()
var uc = new p(),
  dc = new p(),
  pc = new p(),
  fc = new p(),
  mc = new p(),
  yc = new p(),
  vc = new p(),
  gc = new p(),
  wc = new p(),
  xc = new p(),
  Di = new Q(),
  bc = new p()
new p()
var Mc = new p(),
  Yi = new p(),
  zc = new p(),
  Ac = new p(),
  kc = new p(),
  Bc = [0],
  Ec = new p(),
  Sc = new p(),
  rn = class {
    constructor() {
      ;((this.current = []), (this.previous = []))
    }
    getKey(t, n) {
      if (n < t) {
        let e = n
        ;((n = t), (t = e))
      }
      return (t << 16) | n
    }
    set(t, n) {
      let key = this.getKey(t, n),
        i = this.current,
        o = 0
      for (; key > i[o];) o++
      if (key !== i[o]) {
        for (let index = i.length - 1; index >= o; index--) i[index + 1] = i[index]
        i[o] = key
      }
    }
    tick() {
      let previous = this.current
      ;((this.current = this.previous), (this.previous = previous), (this.current.length = 0))
    }
    getDiff(t, n) {
      let e = this.current,
        previous = this.previous,
        o = e.length,
        r = previous.length,
        a = 0
      for (let index = 0; index < o; index++) {
        let l = !1,
          h = e[index]
        for (; h > previous[a];) a++
        ;((l = h === previous[a]), l || Ui(t, h))
      }
      a = 0
      for (let index2 = 0; index2 < r; index2++) {
        let l = !1,
          previou = previous[index2]
        for (; previou > e[a];) a++
        ;((l = e[a] === previou), l || Ui(n, previou))
      }
    }
  }
function Ui(s, t) {
  s.push((t & 4294901760) >> 16, t & 65535)
}
var _n = (s, t) => (s < t ? `${s}-${t}` : `${t}-${s}`),
  Yn = class {
    constructor() {
      this.data = {
        keys: [],
      }
    }
    get(t, n) {
      let e = _n(t, n)
      return this.data[e]
    }
    set(t, n, e) {
      let i = _n(t, n)
      ;(this.get(t, n) || this.data.keys.push(i), (this.data[i] = e))
    }
    delete(t, n) {
      let e = _n(t, n),
        i = this.data.keys.indexOf(e)
      ;(i !== -1 && this.data.keys.splice(i, 1), delete this.data[e])
    }
    reset() {
      let data = this.data,
        n = data.keys
      for (; n.length > 0;) {
        let e = n.pop()
        delete data[e]
      }
    }
  },
  an = class extends Xe {
    constructor(t) {
      ;(t === void 0 && (t = {}),
        super(),
        (this.dt = -1),
        (this.allowSleep = !!t.allowSleep),
        (this.contacts = []),
        (this.frictionEquations = []),
        (this.quatNormalizeSkip = t.quatNormalizeSkip !== void 0 ? t.quatNormalizeSkip : 0),
        (this.quatNormalizeFast = t.quatNormalizeFast !== void 0 ? t.quatNormalizeFast : !1),
        (this.time = 0),
        (this.stepnumber = 0),
        (this.default_dt = 1 / 60),
        (this.nextId = 0),
        (this.gravity = new p()),
        t.gravity && this.gravity.copy(t.gravity),
        t.frictionGravity && ((this.frictionGravity = new p()), this.frictionGravity.copy(t.frictionGravity)),
        (this.broadphase = t.broadphase !== void 0 ? t.broadphase : new Ln()),
        (this.bodies = []),
        (this.hasActiveBodies = !1),
        (this.solver = t.solver !== void 0 ? t.solver : new On()),
        (this.constraints = []),
        (this.narrowphase = new Dn(this)),
        (this.collisionMatrix = new Ue()),
        (this.collisionMatrixPrevious = new Ue()),
        (this.bodyOverlapKeeper = new rn()),
        (this.shapeOverlapKeeper = new rn()),
        (this.contactmaterials = []),
        (this.contactMaterialTable = new Yn()),
        (this.defaultMaterial = new nn('default')),
        (this.defaultContactMaterial = new en(this.defaultMaterial, this.defaultMaterial, {
          friction: 0.3,
          restitution: 0,
        })),
        (this.doProfiling = !1),
        (this.profile = {
          solve: 0,
          makeContactConstraints: 0,
          broadphase: 0,
          integrate: 0,
          narrowphase: 0,
        }),
        (this.accumulator = 0),
        (this.subsystems = []),
        (this.addBodyEvent = {
          type: 'addBody',
          body: null,
        }),
        (this.removeBodyEvent = {
          type: 'removeBody',
          body: null,
        }),
        (this.idToBodyMap = {}),
        this.broadphase.setWorld(this))
    }
    getContactMaterial(t, n) {
      return this.contactMaterialTable.get(t.id, n.id)
    }
    collisionMatrixTick() {
      let collisionMatrixPrevious = this.collisionMatrixPrevious
      ;((this.collisionMatrixPrevious = this.collisionMatrix),
        (this.collisionMatrix = collisionMatrixPrevious),
        this.collisionMatrix.reset(),
        this.bodyOverlapKeeper.tick(),
        this.shapeOverlapKeeper.tick())
    }
    addConstraint(t) {
      this.constraints.push(t)
    }
    removeConstraint(t) {
      let n = this.constraints.indexOf(t)
      n !== -1 && this.constraints.splice(n, 1)
    }
    rayTest(t, n, e) {
      e instanceof le
        ? this.raycastClosest(
            t,
            n,
            {
              skipBackfaces: !0,
            },
            e,
          )
        : this.raycastAll(
            t,
            n,
            {
              skipBackfaces: !0,
            },
            e,
          )
    }
    raycastAll(t, n, e, callback) {
      return (
        e === void 0 && (e = {}),
        (e.mode = yt.ALL),
        (e.from = t),
        (e.to = n),
        (e.callback = callback),
        Rn.intersectWorld(this, e)
      )
    }
    raycastAny(t, n, e, i) {
      return (
        e === void 0 && (e = {}),
        (e.mode = yt.ANY),
        (e.from = t),
        (e.to = n),
        (e.result = i),
        Rn.intersectWorld(this, e)
      )
    }
    raycastClosest(t, n, e, i) {
      return (
        e === void 0 && (e = {}),
        (e.mode = yt.CLOSEST),
        (e.from = t),
        (e.to = n),
        (e.result = i),
        Rn.intersectWorld(this, e)
      )
    }
    addBody(body) {
      this.bodies.includes(body) ||
        ((body.index = this.bodies.length),
        this.bodies.push(body),
        (body.world = this),
        body.initPosition.copy(body.position),
        body.initVelocity.copy(body.velocity),
        (body.timeLastSleepy = this.time),
        body instanceof H &&
          (body.initAngularVelocity.copy(body.angularVelocity), body.initQuaternion.copy(body.quaternion)),
        this.collisionMatrix.setNumObjects(this.bodies.length),
        (this.addBodyEvent.body = body),
        (this.idToBodyMap[body.id] = body),
        this.dispatchEvent(this.addBodyEvent))
    }
    removeBody(body) {
      body.world = null
      let n = this.bodies.length - 1,
        bodies = this.bodies,
        i = bodies.indexOf(body)
      if (i !== -1) {
        bodies.splice(i, 1)
        for (let index = 0; index !== bodies.length; index++) bodies[index].index = index
        ;(this.collisionMatrix.setNumObjects(n),
          (this.removeBodyEvent.body = body),
          delete this.idToBodyMap[body.id],
          this.dispatchEvent(this.removeBodyEvent))
      }
    }
    getBodyById(t) {
      return this.idToBodyMap[t]
    }
    getShapeById(t) {
      let bodies = this.bodies
      for (let index = 0; index < bodies.length; index++) {
        let shapes = bodies[index].shapes
        for (let index2 = 0; index2 < shapes.length; index2++) {
          let shape = shapes[index2]
          if (shape.id === t) return shape
        }
      }
      return null
    }
    addContactMaterial(t) {
      ;(this.contactmaterials.push(t), this.contactMaterialTable.set(t.materials[0].id, t.materials[1].id, t))
    }
    removeContactMaterial(t) {
      let n = this.contactmaterials.indexOf(t)
      n !== -1 &&
        (this.contactmaterials.splice(n, 1),
        this.contactMaterialTable.delete(t.materials[0].id, t.materials[1].id))
    }
    fixedStep(t, n) {
      ;(t === void 0 && (t = 1 / 60), n === void 0 && (n = 10))
      let lastCallTime = nt.now() / 1e3
      if (!this.lastCallTime) this.step(t, void 0, n)
      else {
        let i = lastCallTime - this.lastCallTime
        this.step(t, i, n)
      }
      this.lastCallTime = lastCallTime
    }
    step(delta, n, e) {
      if ((e === void 0 && (e = 10), n === void 0)) (this.internalStep(delta), (this.time += delta))
      else {
        this.accumulator += n
        let i = nt.now(),
          o = 0
        for (
          ;
          this.accumulator >= delta &&
          o < e &&
          (this.internalStep(delta), (this.accumulator -= delta), o++, !(nt.now() - i > delta * 1e3));
        );
        this.accumulator = this.accumulator % delta
        let to2 = this.accumulator / delta
        for (let index = 0; index !== this.bodies.length; index++) {
          let body = this.bodies[index]
          ;(body.previousPosition.lerp(body.position, to2, body.interpolatedPosition),
            body.previousQuaternion.slerp(body.quaternion, to2, body.interpolatedQuaternion),
            body.previousQuaternion.normalize())
        }
        this.time += n
      }
    }
    internalStep(t) {
      this.dt = t
      let contacts = this.contacts,
        e = Pc,
        i = _c,
        o = this.bodies.length,
        bodies = this.bodies,
        solver = this.solver,
        gravity = this.gravity,
        doProfiling = this.doProfiling,
        profile = this.profile,
        DYNAMIC = H.DYNAMIC,
        u = -1 / 0,
        constraints = this.constraints,
        m = Tc
      gravity.length()
      let g = gravity.x,
        y = gravity.y,
        w = gravity.z,
        v = 0
      for (doProfiling && (u = nt.now()), v = 0; v !== o; v++) {
        let body = bodies[v]
        if (body.type === DYNAMIC) {
          let force = body.force,
            mass = body.mass
          ;((force.x += mass * g), (force.y += mass * y), (force.z += mass * w))
        }
      }
      for (let index = 0, F = this.subsystems.length; index !== F; index++) this.subsystems[index].update()
      ;(doProfiling && (u = nt.now()),
        (e.length = 0),
        (i.length = 0),
        this.broadphase.collisionPairs(this, e, i),
        doProfiling && (profile.broadphase = nt.now() - u))
      let b = constraints.length
      for (v = 0; v !== b; v++) {
        let constraint = constraints[v]
        if (!constraint.collideConnected)
          for (let F = e.length - 1; F >= 0; F -= 1)
            ((constraint.bodyA === e[F] && constraint.bodyB === i[F]) || (constraint.bodyB === e[F] && constraint.bodyA === i[F])) &&
              (e.splice(F, 1), i.splice(F, 1))
      }
      ;(this.collisionMatrixTick(), doProfiling && (u = nt.now()))
      let M = Fc,
        z = contacts.length
      for (v = 0; v !== z; v++) M.push(contacts[v])
      contacts.length = 0
      let A = this.frictionEquations.length
      for (v = 0; v !== A; v++) m.push(this.frictionEquations[v])
      for (
        this.frictionEquations.length = 0,
          this.narrowphase.getContacts(e, i, this, contacts, M, this.frictionEquations, m),
          doProfiling && (profile.narrowphase = nt.now() - u),
          doProfiling && (u = nt.now()),
          v = 0;
        v < this.frictionEquations.length;
        v++
      )
        solver.addEquation(this.frictionEquations[v])
      let x = contacts.length
      for (let index2 = 0; index2 !== x; index2++) {
        let contact = contacts[index2],
          body2 = contact.bi,
          body3 = contact.bj,
          W = contact.si,
          q = contact.sj,
          N
        if (
          (body2.material && body3.material
            ? (N = this.getContactMaterial(body2.material, body3.material) || this.defaultContactMaterial)
            : (N = this.defaultContactMaterial),
          N.friction,
          body2.material &&
            body3.material &&
            (body2.material.friction >= 0 &&
              body3.material.friction >= 0 &&
              body2.material.friction * body3.material.friction,
            body2.material.restitution >= 0 &&
              body3.material.restitution >= 0 &&
              (contact.restitution = body2.material.restitution * body3.material.restitution)),
          solver.addEquation(contact),
          body2.allowSleep &&
            body2.type === H.DYNAMIC &&
            body2.sleepState === H.SLEEPING &&
            body3.sleepState === H.AWAKE &&
            body3.type !== H.STATIC)
        ) {
          let G = body3.velocity.lengthSquared() + body3.angularVelocity.lengthSquared(),
            Y = body3.sleepSpeedLimit ** 2
          G >= Y * 2 && (body2.wakeUpAfterNarrowphase = !0)
        }
        if (
          body3.allowSleep &&
          body3.type === H.DYNAMIC &&
          body3.sleepState === H.SLEEPING &&
          body2.sleepState === H.AWAKE &&
          body2.type !== H.STATIC
        ) {
          let G = body2.velocity.lengthSquared() + body2.angularVelocity.lengthSquared(),
            Y = body2.sleepSpeedLimit ** 2
          G >= Y * 2 && (body3.wakeUpAfterNarrowphase = !0)
        }
        ;(this.collisionMatrix.set(body2, body3, !0),
          this.collisionMatrixPrevious.get(body2, body3) ||
            ((we.body = body3), (we.contact = contact), body2.dispatchEvent(we), (we.body = body2), body3.dispatchEvent(we)),
          this.bodyOverlapKeeper.set(body2.id, body3.id),
          this.shapeOverlapKeeper.set(W.id, q.id))
      }
      for (
        this.emitContactEvents(), doProfiling && ((profile.makeContactConstraints = nt.now() - u), (u = nt.now())), v = 0;
        v !== o;
        v++
      ) {
        let body4 = bodies[v]
        body4.wakeUpAfterNarrowphase && (body4.wakeUp(), (body4.wakeUpAfterNarrowphase = !1))
      }
      for (b = constraints.length, v = 0; v !== b; v++) {
        let constraint2 = constraints[v]
        constraint2.update()
        for (let index3 = 0, T = constraint2.equations.length; index3 !== T; index3++) {
          let equation = constraint2.equations[index3]
          solver.addEquation(equation)
        }
      }
      ;(solver.solve(t, this), doProfiling && (profile.solve = nt.now() - u), solver.removeAllEquations())
      let pow = Math.pow
      for (v = 0; v !== o; v++) {
        let E = bodies[v]
        if (E.type & DYNAMIC) {
          let F = pow(1 - E.linearDamping, t),
            velocity = E.velocity
          velocity.scale(F, velocity)
          let angularVelocity = E.angularVelocity
          if (angularVelocity) {
            let W = pow(1 - E.angularDamping, t)
            angularVelocity.scale(W, angularVelocity)
          }
        }
      }
      ;(this.dispatchEvent(Ic), doProfiling && (u = nt.now()))
      let S = this.stepnumber % (this.quatNormalizeSkip + 1) === 0,
        quatNormalizeFast = this.quatNormalizeFast
      for (v = 0; v !== o; v++) bodies[v].integrate(t, S, quatNormalizeFast)
      ;(this.clearForces(),
        (this.broadphase.dirty = !0),
        doProfiling && (profile.integrate = nt.now() - u),
        (this.stepnumber += 1),
        this.dispatchEvent(Cc))
      let hasActiveBodies = !0
      if (this.allowSleep)
        for (hasActiveBodies = !1, v = 0; v !== o; v++) {
          let E = bodies[v]
          ;(E.sleepTick(this.time), E.sleepState !== H.SLEEPING && (hasActiveBodies = !0))
        }
      this.hasActiveBodies = hasActiveBodies
    }
    emitContactEvents() {
      let t = this.hasAnyEventListener('beginContact'),
        n = this.hasAnyEventListener('endContact')
      if (((t || n) && this.bodyOverlapKeeper.getDiff(Et, St), t)) {
        for (let o = 0, r = Et.length; o < r; o += 2)
          ((xe.bodyA = this.getBodyById(Et[o])),
            (xe.bodyB = this.getBodyById(Et[o + 1])),
            this.dispatchEvent(xe))
        xe.bodyA = xe.bodyB = null
      }
      if (n) {
        for (let o = 0, r = St.length; o < r; o += 2)
          ((be.bodyA = this.getBodyById(St[o])),
            (be.bodyB = this.getBodyById(St[o + 1])),
            this.dispatchEvent(be))
        be.bodyA = be.bodyB = null
      }
      Et.length = St.length = 0
      let e = this.hasAnyEventListener('beginShapeContact'),
        i = this.hasAnyEventListener('endShapeContact')
      if (((e || i) && this.shapeOverlapKeeper.getDiff(Et, St), e)) {
        for (let o = 0, r = Et.length; o < r; o += 2) {
          let shapeById = this.getShapeById(Et[o]),
            shapeById2 = this.getShapeById(Et[o + 1])
          ;((Ct.shapeA = shapeById),
            (Ct.shapeB = shapeById2),
            shapeById && (Ct.bodyA = shapeById.body),
            shapeById2 && (Ct.bodyB = shapeById2.body),
            this.dispatchEvent(Ct))
        }
        Ct.bodyA = Ct.bodyB = Ct.shapeA = Ct.shapeB = null
      }
      if (i) {
        for (let o = 0, r = St.length; o < r; o += 2) {
          let shapeById3 = this.getShapeById(St[o]),
            shapeById4 = this.getShapeById(St[o + 1])
          ;((It.shapeA = shapeById3),
            (It.shapeB = shapeById4),
            shapeById3 && (It.bodyA = shapeById3.body),
            shapeById4 && (It.bodyB = shapeById4.body),
            this.dispatchEvent(It))
        }
        It.bodyA = It.bodyB = It.shapeA = It.shapeB = null
      }
    }
    clearForces() {
      let bodies = this.bodies,
        n = bodies.length
      for (let index = 0; index !== n; index++) {
        let body = bodies[index]
        ;(body.force, body.torque, body.force.set(0, 0, 0), body.torque.set(0, 0, 0))
      }
    }
  }
new ft()
var Rn = new yt(),
  nt = globalThis.performance || {}
if (!nt.now) {
  let s = Date.now()
  ;(nt.timing && nt.timing.navigationStart && (s = nt.timing.navigationStart),
    (nt.now = () => Date.now() - s))
}
new p()
var Cc = {
    type: 'postStep',
  },
  Ic = {
    type: 'preStep',
  },
  we = {
    type: H.COLLIDE_EVENT_NAME,
    body: null,
    contact: null,
  },
  Fc = [],
  Tc = [],
  Pc = [],
  _c = [],
  Et = [],
  St = [],
  xe = {
    type: 'beginContact',
    bodyA: null,
    bodyB: null,
  },
  be = {
    type: 'endContact',
    bodyA: null,
    bodyB: null,
  },
  Ct = {
    type: 'beginShapeContact',
    bodyA: null,
    bodyB: null,
    shapeA: null,
    shapeB: null,
  },
  It = {
    type: 'endShapeContact',
    bodyA: null,
    bodyB: null,
    shapeA: null,
    shapeB: null,
  }
var j = (s = 0, t = 0, n = 0) => new p(s, t, n),
  xt = j(1),
  Ft = j(0, 1),
  cn = j(0, 0, 1),
  wt = (s, t) => new Q().setFromAxisAngle(s, t),
  collisionFilterGroup = 1,
  Lt = 2,
  Xt = 4,
  he = 8,
  Zn = 1 / 240,
  Kn = class extends Je {
    constructor(t, n, e, i) {
      ;(super(t, n, {
        ...e,
        axisA: xt,
        axisB: xt,
      }),
        (this.stop = new Ut(t, n, {
          maxAngle: Math.abs(i),
        })),
        (this.stop.maxForce = 0),
        (this.center = wt(xt, i).vmult(Ft)),
        this.equations.push(this.stop))
    }
    update() {
      ;(super.update(),
        this.bodyA.vectorToWorldFrame(this.center, this.stop.axisA),
        this.bodyB.vectorToWorldFrame(Ft, this.stop.axisB))
    }
  }
function Rc(s, t, n) {
  let e = {}
  function i(part, l, h, center, mass, shape, collisionFilterGroup2, g, angle, twistAngle) {
    let v = l ? l.pointToWorldFrame(h.vsub(l.center)) : t,
      quaternion = l ? l.quaternion.mult(g) : g,
      M = new H({
        mass,
        quaternion,
        shape,
        position: v.vadd(quaternion.vmult(center)),
        angularDamping: 0.995,
        linearDamping: 0.022,
        collisionFilterGroup: collisionFilterGroup2,
        collisionFilterMask: collisionFilterGroup | (collisionFilterGroup2 === Lt ? Xt | he : collisionFilterGroup2 === Xt ? Lt | he : Lt | Xt),
      })
    if (((M.center = center), (M.part = part), (e[part] = M), s.addBody(M), l)) {
      let z = {
          pivotA: h.vsub(l.center),
          pivotB: center.negate(),
          collideConnected: !1,
        },
        A =
          twistAngle === void 0
            ? new Kn(l, M, z, angle)
            : new Me(l, M, {
                ...z,
                axisA: Ft,
                axisB: Ft,
                angle,
                twistAngle,
              })
      for (let equation of A.equations) equation.setSpookParams(2e6, 3, Zn)
      s.addConstraint(A)
    }
    return M
  }
  let o = i('waist', null, null, j(), 9, new mt(j(0.147, 0.093, 0.115)), Lt, wt(Ft, n)),
    r = i(
      'pelvis',
      o,
      j(0, -0.189, 0.014),
      j(0, 0.027, 0),
      12,
      new mt(j(0.162, 0.104, 0.124)),
      Lt,
      wt(xt, 0.1),
      0.4,
      0.47,
    ),
    a = i(
      'chest',
      o,
      j(0, 0.036, -0.004),
      j(0, 0.112, 0),
      18,
      new mt(j(0.181, 0.135, 0.131)),
      Lt,
      wt(xt, -0.12),
      0.39,
      0.41,
    )
  i('neck', a, j(0, 0.23, -0.024), j(0, 0.168, 0.04), 5.1, new sn(0.143), Lt, wt(xt, 0.15), 0.63, 0.74)
  for (let c of [1, -1]) {
    let l = c === 1 ? 'left' : 'right',
      h = i(
        l + 'Thigh',
        r,
        j(0.099 * c, -0.049, 0),
        j(0.016 * c, -0.214, -0.003),
        7.7,
        new mt(j(0.083, 0.212, 0.087)),
        he,
        wt(xt, -0.46 + 0.22 * c),
        1.24,
        0.68,
      ),
      d = i(
        l + 'Shin',
        h,
        j(0.032 * c, -0.434, -0.007),
        j(0.019 * c, -0.213, -0.018),
        3.6,
        new mt(j(0.064, 0.211, 0.072)),
        he,
        wt(xt, 0.87 - 0.24 * c),
        1.21,
      )
    i(
      l + 'Foot',
      d,
      j(0.038 * c, -0.427, -0.035),
      j(0.01 * c, -0.055, 0.078),
      1.42,
      new mt(j(0.081, 0.074, 0.142)),
      he,
      wt(xt, 0.12),
      0.56,
      0.32,
    )
    let u = i(
        l + 'Arm',
        a,
        j(0.175 * c, 0.167, -0.031),
        j(0.077 * c, -0.105, -0.011),
        2.54,
        new mt(j(0.073, 0.144, 0.067)),
        Xt,
        wt(cn, 0.14 * c),
        1.7,
        1.2,
      ),
      f = i(
        l + 'Forearm',
        u,
        j(0.154 * c, -0.21, -0.021),
        j(0.075 * c, -0.092, 0.031),
        1.65,
        new mt(j(0.069, 0.121, 0.062)),
        Xt,
        wt(xt, -0.78 + 0.31 * c),
        -1.23,
      )
    i(
      l + 'Hand',
      f,
      j(0.15 * c, -0.185, 0.061),
      j(0.064 * c, -0.084, 0.05),
      0.98,
      new mt(j(0.09, 0.1, 0.08)),
      Xt,
      wt(xt, 0.1),
      0.69,
      0.43,
    )
  }
  return e
}
function eo(s, t, position2) {
  let e = new H({
    shape: new on(),
    collisionFilterGroup,
    collisionFilterMask: Lt | Xt | he,
    position: position2,
    quaternion: new Q().setFromVectors(cn, t),
  })
  return (s.addBody(e), e)
}
function so(s, { radius }) {
  let n = new an({
    gravity: j(0, -9.81, 0),
  })
  ;((n.solver.iterations = 20),
    (n.solver.tolerance = 1e-4),
    Object.assign(n.defaultContactMaterial, {
      friction: 0.43,
      restitution: 0.068,
      contactEquationRelaxation: 3,
      contactEquationStiffness: 5e6,
    }))
  let e = eo(n, Ft, j()),
    parts = Rc(n, j(s.point.x, s.point.y, s.point.z), s.initialYaw + Math.PI),
    o = Object.values(parts),
    r = new H({
      type: H.KINEMATIC,
      position: parts.waist.position,
      quaternion: parts.waist.quaternion,
      collisionFilterMask: 0,
    })
  n.addBody(r)
  let a = new Me(r, parts.waist, {
    axisA: Ft,
    axisB: Ft,
    angle: 0.54,
    twistAngle: 0.57,
    maxForce: 21e3,
  })
  for (let equation of a.equations) equation.setSpookParams(3e6, 2, Zn)
  n.addConstraint(a)
  let c = !0,
    l = eo(n, j(0, 0, -1), j(0, 0, radius)),
    h = j(),
    d = j(),
    u = j(),
    f = j(),
    m = j(),
    g = j(),
    rotation = new Q(),
    rotation2 = new Q(),
    mass = o.reduce((x, C) => x + C.mass, 0),
    b,
    M = !1
  e.addEventListener('collide', ({ body, contact }) => {
    if (c) return
    let B = Math.abs(contact.getImpactVelocityAlongNormal()),
      force = B * Math.sqrt(body.mass),
      major = body.mass >= 5.1
    if (B < 0.85 || force < 1.95 || (b && (!M && b.major !== major ? !major : b.force >= force))) return
    let position2 = contact.bi === body ? contact.ri : contact.rj
    b = {
      speed: B,
      force,
      major,
      part: body.part,
      x: body.position.x + position2.x,
      y: 0,
      z: body.position.z + position2.z,
    }
  })
  function z() {
    ;((c = !1), n.removeConstraint(a), n.removeBody(r), f.setZero(), m.setZero())
    for (let B of o)
      (f.addScaledVector(B.mass / mass, B.velocity, f), m.addScaledVector(B.mass / mass, B.position, m))
    let x = sinAngle(s.yaw),
      C = cosAngle(s.yaw)
    ;(d.set(s.velocity * x, s.lift, s.velocity * C), g.set(C * 3.25, s.side * 1.17, -x * 3.25))
    for (let B of o)
      (B.velocity.vsub(f, B.velocity),
        B.velocity.scale(0.5, B.velocity),
        B.position.vsub(m, u),
        g.cross(u, u),
        B.velocity.vadd(u, B.velocity),
        B.velocity.vadd(d, B.velocity),
        B.angularVelocity.scale(0.54, B.angularVelocity),
        B.angularVelocity.vadd(g, B.angularVelocity))
  }
  function A(x, C) {
    if (((b = null), !C && c && z(), c)) {
      let S = s.initialYaw + s.spin * clamp(s.age / s.release) + Math.PI + 0.32 * s.shake
      ;(rotation.setFromAxisAngle(Ft, S),
        rotation2.setFromAxisAngle(cn, 0.79 * s.shake),
        rotation.mult(rotation2, r.quaternion),
        d.copy(C),
        d.vsub(r.position, r.velocity),
        r.velocity.scale(1 / x, r.velocity))
    }
    let B = Math.ceil(x / Zn)
    for (let index = 0; index < B; index++) {
      let { x: k, z: P } = parts.waist.position,
        distance = lengthXZ(k, P)
      distance > radius - 2 &&
        (h.set(-k / distance, 0, -P / distance),
        h.scale(-radius, l.position),
        l.quaternion.setFromVectors(cn, h),
        (l.aabbNeedsUpdate = !0))
      for (let F of o) {
        let angularVelocity = F.angularVelocity,
          I = angularVelocity.length(),
          W = F.mass > 4 ? 15 : 23
        I > W && angularVelocity.scale(W / I, angularVelocity)
      }
      n.step(x / B)
    }
    if (!c && !M && !b?.major && parts.waist.position.y < 0.44) {
      let S = n.contacts.find((contact) => (contact.bi === e && contact.bj.mass >= 5.1) || (contact.bj === e && contact.bi.mass >= 5.1))
      if (S) {
        let k = S.bi === e ? S.bj : S.bi
        b = {
          speed: 0,
          force: 0,
          major: !0,
          part: k.part,
          x: k.position.x,
          y: 0,
          z: k.position.z,
        }
      }
    }
    return (b?.major && (M = !0), b && (b.weight = clamp(b.force / 18, 0.18, 1.25)), b)
  }
  return {
    parts,
    mass,
    step: A,
  }
}
var io = 9.81,
  from2 = 1.84,
  Nc = 0.33,
  es = 0.61,
  from3 = 2.56,
  is = 0.74,
  oo = 0.83,
  ss = 0.34,
  Qn = [
    {
      angle: 1.13,
      speed: 8.74,
      lift: 2.86,
      beats: [
        [0.165, -0.67, 1.05],
        [0.36, 0.97, 1.63],
        [0.535, -1.04, 1.4],
        [0.737, 0.82, 1.73],
        [0.935, -0.88, 1.19],
      ],
    },
    {
      angle: 1.26,
      speed: 9.38,
      lift: 3.36,
      beats: [
        [0.153, -0.61, 1.03],
        [0.344, 0.88, 1.58],
        [0.606, -1.07, 1.27],
        [0.79, 0.89, 1.72],
        [0.959, -0.85, 1.5],
        [1.188, 0.95, 1.48],
        [1.37, -0.87, 1.14],
      ],
    },
    {
      angle: 0.98,
      speed: 8.15,
      lift: 2.28,
      beats: [
        [0.172, -0.74, 1.23],
        [0.412, 1.04, 1.72],
        [0.646, -0.94, 1.12],
      ],
    },
  ]
function qc(s, t, n, e) {
  let i
  for (let side of [n, -n])
    for (let index = 0; index <= 14; index++) {
      let spin = side * (0.12 + index * 0.11),
        yaw = t.yaw + spin + side * e,
        position2 = pt(t, t.yaw + spin, from3, side * es)
      if (lengthXZ(position2.x, position2.z) > s.radius - 0.08) continue
      let space = hi(s, position2, yaw) - 0.85,
        d = Math.min(9.8, space) - index * 0.173 - (side === n ? 0 : 1.06)
      ;(!i || d > i.value) &&
        (i = {
          yaw,
          spin,
          start: position2,
          space,
          side,
          value: d,
        })
    }
  return i
}
function Lc(s, t) {
  let { radius } = s.arena,
    { boss, player } = s,
    o = s.grabs
      ? (s.lastGrab + 1 + Math.floor(s.random() * (Qn.length - 1))) % Qn.length
      : t.retaliation
        ? 1
        : lengthXZ(boss.x, boss.z) > radius * 0.58
          ? 2
          : 0
  ;((s.lastGrab = o), s.grabs++)
  let { beats, angle, speed, lift } = Qn[o],
    h = t.side || s.predator?.side || 1,
    unit = t.hunting
      ? pt(boss, boss.yaw, square(boss.speed) / (2 * huntSpeedLimits.brake))
      : {
          x: boss.x,
          z: boss.z,
        }
  t.hunting && clampToRing(unit, huntRadius(s.arena))
  let {
      spin,
      start,
      space,
      yaw,
      side,
    } = qc(
      s.arena,
      {
        ...unit,
        yaw: boss.yaw,
      },
      h,
      angle,
    ),
    w = (lift + Math.sqrt(square(lift) + 2 * io * (from2 - Nc))) / io,
    release = beats.at(-1)[0] + (side === h ? 0.213 : 0.335),
    land = release + w,
    M = Math.min(speed, Math.max(0, space) / (w + 0.19)),
    landing = pt(start, yaw, M * w)
  return {
    age: 0,
    grip: 0,
    phase: 'hold',
    shake: 0,
    side,
    yaw,
    spin,
    variant: o,
    beats,
    first: h,
    release,
    land,
    duration: land + oo + is,
    riseAt: 1 / 0,
    getUp: 0,
    lastImpact: -1 / 0,
    lift,
    velocity: M,
    landing,
    start,
    initialYaw: boss.yaw,
    initial: {
      x: player.x,
      y: player.y,
      z: player.z,
    },
    local: {
      x: 0,
      y: 1.2,
      z: 2.7,
    },
    point: {
      x: player.x,
      y: player.y + 1.18,
      z: player.z,
    },
    strength: clamp((M + lift) / 11, 0.81, 1.17),
  }
}
function ro(s, t, n) {
  if (t.hunting) return t.kind === 'bite'
  if (t.seizes !== 'any' && !(t.seizes === 'gold' && n === 'gold')) return !1
  let { boss, player } = s
  return player.y < Le.height && distanceXZ(pt(boss, boss.yaw, Le.reach), player) < Le.grab
}
function ao(battle2, t, n) {
  let { boss, battle: battle3, player } = battle2,
    grab = Lc(battle2, t),
    a = player.hp * battle3.heroHealth
  ;((grab.fatal = n >= a),
    (grab.ragdoll = so(grab, battle2.arena)),
    (battle2.grab = grab),
    battle3.hurt(grab.fatal ? a * 0.83 : n, 0),
    (battle3.attack.length = grab.duration),
    (battle3.queue = null),
    (battle3.airSpent = !1),
    (player.dashing = !1),
    (player.stride = null),
    (player.trail = 0),
    t.hunting || (boss.speed = 0),
    (boss.pendingBrace = boss.reaction = null),
    battle2.predator && ((battle2.predator.provoked = null), (battle2.predator.accel = 0)),
    (t.caught = !0),
    t.hunting ||
      ((t.kind = 'bite'),
      (t.live = !1),
      t.zones && (t.zones.length = 0),
      t.objects && (t.objects.length = 0)),
    (battle2.integrated || !boss.speed) && (battle3.freeze = 0.071),
    battle2.emit('clamp', grab.point, grab.strength))
}
function Jn(from, to2, n, e, progress) {
  return lerp(from, to2, smoothStep01(progress)) + e * n * progress * progress * (progress - 1)
}
function Wc(s, t) {
  let { age, beats, release, side, local } = s,
    a = beats.at(-1)[0],
    c = age - a
  if (
    ((s.grip = smoothStep01(age / 0.087) * (1 - smoothStep01((age - release - 0.055) / (ss - 0.055)))),
    (t.yaw = s.initialYaw + s.spin * smoothStep01((age - 0.096) / (release - 0.19))),
    c <= 0)
  ) {
    let l = 0,
      from = 0,
      from4 = 1.2
    for (let [u, f, to2] of beats) {
      if (age <= u) {
        let fraction = clamp((age - l) / (u - l))
        ;((local.x = lerp(from, f * s.first, smoothStep01(fraction))),
          (local.y = lerp(from4, to2, smoothStep01(fraction)) + 0.13 * square(sinAngle(Math.PI * fraction))),
          (local.z =
            2.58 + 0.12 * (1 - smoothStep01(age / 0.16)) - 0.395 * local.x * local.x - 0.12 * smoothStep01(age / 0.15)))
        break
      }
      ;((l = u), (from = f * s.first), (from4 = to2))
    }
  } else if (age <= release) {
    let [, l, h] = beats.at(-1),
      d = release - a,
      u = c / d,
      angle = s.yaw - t.yaw,
      m = s.first !== side ? 1.08 * square(sinAngle(Math.PI * u)) : 0
    ;((local.x = Jn(l * s.first, es * side, sinAngle(angle) * s.velocity, d, u) - side * m),
      (local.y = Jn(h, from2, s.lift, d, u) - 0.115 * square(sinAngle(Math.PI * u))),
      (local.z = Jn(2.46 - 0.395 * l * l, from3, cosAngle(angle) * s.velocity, d, u)))
  } else {
    let fraction2 = clamp((age - release) / ss),
      h = 4.5 * fraction2 * expScalar(-6.5 * fraction2)
    ;((local.x = side * (es * (1 - smoothStep01(fraction2)) + 0.81 * h)),
      (local.y = lerp(from2, 1.23, smoothStep01(fraction2)) + 0.31 * h),
      (local.z = lerp(from3, 2.5, smoothStep01(fraction2)) + 0.29 * h))
  }
  s.shake = local.x
}
function Vc({ radius }, t, position2, e) {
  let { age, release, point, local } = t
  if (age >= t.riseAt) {
    t.getUp = t.fatal ? 0 : clamp((age - t.riseAt) / is)
    return
  }
  if (age < release) {
    let position3 = pt(position2, position2.yaw, local.z, local.x)
    if (
      ((point.x = lerp(t.initial.x, position3.x, t.grip)),
      (point.y = lerp(t.initial.y + 1.18, local.y, t.grip)),
      (point.z = lerp(t.initial.z, position3.z, t.grip)),
      lengthXZ(point.x, point.z) > radius)
    ) {
      clampToRing(point, radius)
      let d = point.x - position2.x,
        u = point.z - position2.z
      ;((local.x = d * cosAngle(position2.yaw) - u * sinAngle(position2.yaw)), (local.z = d * sinAngle(position2.yaw) + u * cosAngle(position2.yaw)))
    }
    t.ragdoll.step(e, point)
    return
  }
  t.phase === 'hold' && (t.phase = 'flight')
  let c = t.ragdoll.step(e),
    position4 = t.ragdoll.parts.waist.position
  return ((point.x = position4.x), (point.y = position4.y), (point.z = position4.z), clampToRing(point, radius), c)
}
function jc(battle2, t, n, landing) {
  let { point, age, release, strength } = t
  for (let index = 1; index < t.beats.length; index++) {
    let l = t.beats[index][0] - 0.026
    n < l && age >= l && battle2.emit('wrench', point, index % 2 ? 0.95 : 1.1)
  }
  if ((n < release && age >= release && battle2.emit('fling', point, strength), !!landing)) {
    if (t.phase === 'flight' && !landing.major) {
      ;(age - t.lastImpact > 0.08 && battle2.emit('body', landing, landing.weight * 0.63), (t.lastImpact = age))
      return
    }
    t.phase === 'flight'
      ? ((t.phase = 'ground'),
        (t.land = age),
        (t.lastImpact = age),
        (t.landing = landing),
        (t.riseAt = age + (t.fatal ? 2.25 : oo)),
        (t.duration = t.riseAt + (t.fatal ? 0 : is)),
        (battle2.battle.attack.length = t.duration),
        battle2.emit('slam', landing, clamp(0.69 * strength + 0.46 * landing.weight, 0.82, 1.29)),
        (battle2.integrated || !battle2.boss.speed) && (battle2.battle.freeze = 0.076),
        t.fatal && ((battle2.player.hp = 0), battle2.battle.end(!1)))
      : landing.speed > 1.35 && age - t.lastImpact > 0.073 && (battle2.emit('body', landing, landing.weight), (t.lastImpact = age))
  }
}
function ln(s, t, n) {
  let { boss, grab, player, battle: battle2 } = s,
    age = grab.age
  if (((grab.age = Math.min(grab.duration, grab.age + t)), s.attack)) {
    let attack2 = s.attack
    ;((attack2.elapsed = attack2.wind + grab.age),
      (attack2.progress = clamp(grab.age / attack2.active)),
      (attack2.live = grab.age < attack2.active),
      (boss.motionTime = attack2.frame / 24 + Math.min(grab.age, 0.18)),
      boss.speed > 0 && steerLion(s, boss.yaw, 0, t),
      Wc(grab, boss),
      grab.age >= grab.release + ss && n(s, attack2))
  }
  let c = Vc(s.arena, grab, boss, t)
  ;((player.x = grab.point.x),
    (player.y = Math.max(0, grab.point.y - 1.18)),
    (player.z = grab.point.z),
    battle2.result || (player.yaw += shortestAngleDelta(player.yaw, yawTo(player, boss)) * Math.min(1, t * 13)),
    !s.attack && s.hunt && !battle2.result && ((s.hunt.sinceStrike += t), Ht(s, predictIntercept(s), t)),
    grab.age >= grab.duration - 0.48 && !grab.fatal
      ? setClip(player, battle2.kit.idle, 0.48 + grab.age - grab.duration, !0)
      : battle2.result || setClip(player, battle2.kit.hit, Math.min(0.26, grab.age)),
    jc(s, grab, age, c),
    grab.age >= grab.duration &&
      !grab.fatal &&
      ((s.grab = null),
      (battle2.attack = battle2.queue = null),
      (battle2.invulnerable = battle2.clock + 0.17),
      s.hunt &&
        ((s.hunt.mode = 'chase'),
        (s.hunt.rest = s.profile?.cadence?.rise ?? 0),
        (s.hunt.linked = !1),
        (s.hunt.deadline = s.time + s.hunt.rest + 0.27),
        (s.cool = 0.04))))
}
function kt(s, mode) {
  s.mode !== mode && ((s.mode = mode), (s.age = 0))
}
function co() {
  return {
    mode: 'watch',
    side: 1,
    age: 0,
    effort: 0,
    accel: 0,
    last: null,
    sinceStrike: 10,
    until: 0,
    opening: 0,
    rest: 0,
    linked: !1,
    brakeTime: 0,
    spring: !1,
    closeStreak: 0,
    pursuitStreak: 0,
    outflanked: 0,
    brakeEarly: !1,
    exit: null,
    provoked: null,
    retaliateAt: 0,
  }
}
function Oc(s, t) {
  let { boss, hunt } = s,
    i = (r) => li(s.arena, pt(boss, t, -4.8, r * 6.5), 2.1),
    target = i(hunt.side)
  ;((hunt.exit = distanceXZ(boss, target) >= 6 ? target : i(-hunt.side)),
    (hunt.until = 2.12 + s.random() * 0.72),
    (hunt.outflanked = hunt.closeStreak = 0),
    kt(hunt, 'circle'))
}
function Hc(s, t, n) {
  let { hunt, random, boss, hard } = s,
    { crossing, radial, gap, line } = t,
    d = distanceToArenaEdge(s.arena, boss, line + 1.14),
    u = distanceToArenaEdge(s.arena, boss, line - 1.14),
    f = hard && Math.abs(crossing) > 1.1
  ;((hunt.side = f ? Math.sign(crossing) : Math.min(d, u) < 4 ? Math.sign(d - u) || 1 : random() < 0.5 ? 1 : -1),
    (hunt.spring = Bi(s, 'pounce', 'rush', Math.abs(crossing) > 2 ? 0.35 : 0.65)))
  let m = !s.integrated && (hunt.closeStreak >= 2 || (hunt.closeStreak && random() < 0.22))
  if (
    ((hunt.brakeEarly = hunt.pursuitStreak >= 2 || (hard && !!hunt.last?.moving && Math.abs(crossing) > 2.1)),
    m && gap < 5.2 && radial < 1.8)
  )
    return Oc(s, line)
  let g = hard && radial > 1.4,
    y = random(),
    w = n || (!g && radial < -1.8 && gap > 6 && y < 0.64),
    v = gap < 6.1,
    b = !g && !w && gap < 10 && (y < 0.47 || hunt.effort > 0.66)
  ;(kt(hunt, w ? 'watch' : b ? 'circle' : gap > 9 || g ? 'chase' : 'stalk'),
    (hunt.until =
      (w ? 0.4 + 0.54 * random() : b ? 0.75 + 0.89 * random() : v ? 0.2 + 0.54 * random() : 0.65 + random()) * (hard ? 0.82 : 1)))
}
function os(s, t, n) {
  let { hunt, hard, random } = s
  if ((Hc(s, t, n), !s.integrated)) return
  let { gap, radial, crossing } = t,
    l = gap > 6.35,
    h = radial > 1.1 || s.read.volley > 0.36 || Math.abs(s.read.orbit) > 0.44,
    d = s.decisions.at(-1),
    u = gap > 4.25 && gap < 12.5,
    f = h ? 0.82 : u ? 0.65 : 0.48
  ;((hunt.available = availableHuntMoves(s)),
    (hunt.ambush = !d?.kind && !d?.retaliation && hunt.available.size > 0 && s.remaining.length >= 3 && random() < f),
    (hunt.range = l ? 3.6 + random() * 1.9 : 3.25 + random() * 1.27))
  let cool = ((l ? (h ? 0.46 : 0.58) : 0.18) + random() * (l ? 0.32 : 0.17)) * (hard ? 0.86 : 1.05)
  ;((hunt.deadline = s.time + cool + (hunt.ambush && u ? 0.54 : 0.12)),
    (hunt.until = Math.min(0.29, cool)),
    (hunt.brakeEarly = !1),
    Math.abs(crossing) > 1.3 && (hunt.side = Math.sign(crossing)),
    kt(hunt, h || gap > 4.4 || n || hunt.ambush ? 'chase' : 'stalk'),
    (s.cool = cool))
}
function ze(s, t = !0) {
  ;((s.cool = 0),
    os(s, predictIntercept(s), t),
    t &&
      s.profile &&
      (s.hard || (s.hunt.ambush = !1),
      (s.cool += s.profile.lead),
      (s.hunt.deadline += s.profile.lead),
      (s.hunt.retaliateAt = s.battle.clock + s.profile.respite)))
}
function lo(s, t) {
  let cadence = s.profile?.cadence
  if (!cadence) return
  let predator = s.predator,
    i = !t.damaged && (t.seizes || t.moving || t.roles?.includes('displacement'))
  ;((predator.linked = !predator.linked && !i && !t.retaliation && !t.floodsArena),
    (predator.rest = i ? cadence.miss : predator.linked ? cadence.link : cadence.reset),
    (predator.provoked = null))
}
function hn(s, t = 0) {
  let { boss, hunt, attack: attack2 } = s
  if (((hunt.exit = null), (hunt.outflanked = 0), attack2)) {
    ;((hunt.closeStreak = attack2.moving ? 0 : hunt.closeStreak + 1),
      (hunt.pursuitStreak = attack2.moving ? hunt.pursuitStreak + 1 : 0))
    let r = attack2.damaged ? 'hit' : attack2.evaded ? 'evaded' : t ? 'interrupt' : 'miss'
    ;((s.decisions.at(-1).result = r), (hunt.last = attack2), (hunt.sinceStrike = 0), (s.attack = null))
  }
  let o = attack2 && !attack2.damaged && !t
  if (s.integrated && !t && attack2) {
    ;((hunt.opening = o ? 0.29 : 0),
      (hunt.accel = 0),
      (hunt.age = 0),
      os(s, predictIntercept(s), !1),
      (s.cool = Math.min(s.cool, s.hard ? 0.14 : 0.23)),
      updateLionGait(boss, !0))
    return
  }
  ;((hunt.opening = o ? (attack2.moving ? 1.45 : 0.73) : 0),
    (hunt.until = t || (o ? 0.68 : 0.31) + 0.38 * hunt.effort + s.random() * 0.29),
    (hunt.brakeTime = boss.speed / 7),
    (s.cool = hunt.until + (t ? 0 : hunt.brakeTime)),
    kt(hunt, !t && boss.speed > 0.46 ? 'brake' : 'recover'),
    (hunt.age = 0),
    t ? ((boss.speed = 0), (hunt.accel = 0)) : updateLionGait(boss))
}
function Gc(s, t, n) {
  let { hunt, boss } = s,
    interrupted = boss.recovery?.interrupted
  if (hunt.mode === 'brake') {
    let r = hunt.age < Math.min(0.36, hunt.brakeTime * 0.65)
    ;(moveLion(s, r ? boss.yaw : boss.yaw + clamp(t.angle, -0.38, 0.38), 0, n), boss.speed < 0.16 && kt(hunt, 'recover'))
    return
  }
  if (!interrupted) {
    let r = hunt.age < hunt.until * 0.48 ? boss.yaw : t.line
    moveLion(s, r, 0, n)
  }
  hunt.age >= hunt.until && (interrupted && updateLionGait(boss), (boss.recovery = null), (s.cool = 0), os(s, t, !1))
}
function Dc(s, t, n, e) {
  let { boss, hunt } = s
  if (s.cool > 0 || s.time < s.thinkAt) return !1
  let { gap, angle, line } = t,
    l = (boss.speed * boss.speed) / (2 * huntSpeedLimits.brake),
    h = s.remaining.length < 8 && !s.remaining.some((f) => attackWeight(s, f) > 0),
    d = gap - l > hunt.range && s.time < hunt.deadline && Math.abs(angle) < 1.1,
    u = hunt.outflanked > 0.36 || s.time >= hunt.deadline + 0.19
  if (h || d || (!u && Math.abs(angle) > 0.59)) return !1
  if (boss.speed > 1.95 && s.time < hunt.deadline + 0.13) {
    let f = Math.abs(angle) > 0.42 ? t.intercept : line
    return (moveLion(s, f, 0, n), !0)
  }
  return e(s)
}
function Yc(s, t) {
  return s.integrated
    ? s.remaining.length >= 3 && s.time <= s.hunt.deadline && (t.speed > 0 || s.cool <= 0.135)
    : !0
}
function rs(s, t, n) {
  let { hunt, boss } = s
  ;((hunt.age += t),
    (hunt.sinceStrike += t),
    (hunt.opening = Math.max(0, hunt.opening - t)),
    (s.cool = Math.max(0, s.cool - t)))
  let o = boss.speed > 4 ? boss.speed / 45 : hunt.mode === 'strike' ? 0.13 : -0.18
  if (((hunt.effort = clamp(hunt.effort + o * t)), s.attack)) return Gt(s, t)
  let view = predictIntercept(s)
  if (hunt.mode === 'brake' || hunt.mode === 'recover') return Gc(s, view, t)
  let { gap, line, radial } = view
  if (hunt.rest > 0) return gap > 4.35 ? Ht(s, view, t) : moveLion(s, hunt.opening > 0 ? boss.yaw : line, 0, t)
  if ((hunt.mode === 'watch' && s.integrated && s.cool <= 0 && kt(hunt, 'chase'), hunt.mode === 'watch')) {
    if (hunt.age < hunt.until && gap > 4.5 && radial < 1.25) return moveLion(s, line, 0, t)
    ;(kt(hunt, radial > 0.85 ? 'chase' : 'stalk'), (hunt.until = 0.55 + s.random() * 0.81))
  }
  if (hunt.exit) {
    if (gap < 8.16 && hunt.age < hunt.until && distanceXZ(boss, hunt.exit) > 2.3) return Cn(s, view, t)
    ;((hunt.exit = null), kt(hunt, 'chase'))
  }
  let h = radial > 1.68 || (gap > 13 && hunt.age > 0.61)
  hunt.mode !== 'chase' && (h || hunt.age >= hunt.until) && kt(hunt, 'chase')
  let d = hunt.mode === 'chase' && gap < 4.35 && Math.abs(view.angle) > 0.86 && boss.speed < 1.6
  if (
    ((hunt.outflanked = d ? hunt.outflanked + t : 0),
    (hunt.mode === 'chase' || (gap < 3.7 && hunt.mode === 'stalk' && hunt.age > 0.15)) && (!s.integrated || hunt.ambush))
  ) {
    let plan = chooseHuntAttack(s, view)
    if (plan && Yc(s, plan))
      return (
        kt(hunt, 'strike'),
        oe(s, huntMoveKey(plan.kind), {
          plan,
          view,
        }),
        Gt(s, t)
      )
  }
  ;(s.integrated && Dc(s, view, t, n)) ||
    (s.integrated &&
      Math.abs(view.angle) > 1.25 &&
      gap < 5.1 &&
      hunt.age > 0.35 &&
      s.cool <= 0 &&
      s.time >= s.thinkAt &&
      n(s)) ||
    (hunt.mode === 'chase' ? Ht(s, view, t) : Cn(s, view, t))
}
function as(s, player = s.player) {
  let { boss, hunt } = s
  return !hunt || hunt.opening <= 0 ? 1 : Math.abs(shortestAngleDelta(boss.yaw, yawTo(boss, player))) > 1.12 ? 1.4 : 1
}
function un(s, reaction) {
  let predator = s.predator
  if (
    !predator ||
    s.grab ||
    s.phase !== 'fight' ||
    (s.integrated && !s.remaining.length) ||
    s.attack?.retaliation ||
    predator.rest > 0 ||
    (s.profile && s.battle.clock < predator.retaliateAt) ||
    (s.profile?.cadence && s.attack && (predator.linked || s.attack.seizes))
  )
    return
  let heavy = Math.max(reaction.power, reaction.targetPower ?? 0) >= 0.62
  if (!reaction.broken && !reaction.barrage) {
    if (predator.provoked) {
      heavy && (predator.provoked.heavy = !0)
      return
    }
    if (!heavy && s.battle.clock < predator.retaliateAt) return
  }
  predator.provoked = {
    reaction,
    heavy,
    pursuit: 0,
  }
}
function Uc(s, t) {
  let { angle, crossing, radial, gap } = t,
    r = s.decisions.at(-1),
    a = r?.kind ?? r?.retaliation,
    c = Math.abs(crossing) > 1.35 || Math.abs(angle) > 0.39,
    l = a === 'bite' || (a !== 'swipe' && (c || (gap > 3 && radial > 0.8) || s.random() < 0.24)),
    side = Math.abs(angle) > 0.24 ? Math.sign(angle) : Math.abs(crossing) > 0.52 ? Math.sign(crossing) : -s.predator.side,
    d = Math.max(0, Math.abs(angle) - 0.31) / 2.6,
    u = (l ? 0.404 : 0.353) + (s.hard ? 0 : 0.097) + d,
    f = Math.max(u + (s.profile?.answer ?? 0), s.battle.stun + 0.065)
  return {
    kind: l ? 'swipe' : 'bite',
    side,
    predicted: {
      x: s.player.x,
      z: s.player.z,
    },
    wind: f,
    airTime: 0,
    retaliation: !0,
  }
}
function Xc(s, t) {
  return (
    !s.hunting &&
    !s.gate &&
    !s.focus &&
    !s.flood &&
    !s.shade &&
    !s.flight &&
    !s.coursing &&
    !s.resolved &&
    s.wind - s.elapsed > 0.18 &&
    t.gap < 5.4
  )
}
function ho(s, t, n) {
  let { predator, boss, battle: battle2 } = s,
    provoked = predator?.provoked
  if (!provoked) return !1
  let { reaction } = provoked,
    c = reaction.duration - reaction.age,
    l = s.plate && s.remaining.every((y) => y.floodsArena)
  if ((s.integrated && !s.remaining.length) || l || battle2.result) return ((predator.provoked = null), !1)
  if (!(reaction.broken ? c < 0.39 : reaction.age >= (s.hard ? 0.083 : 0.11)) || battle2.charging || battle2.stun > 0.39 || boss.y > 0.08)
    return !1
  let view = predictIntercept(s)
  if (s.attack) {
    if (!provoked.heavy || !Xc(s.attack, view)) return (!provoked.heavy && reaction !== boss.reaction && (predator.provoked = null), !1)
    n(s, 0, 'interrupt')
  }
  let u = 3.91 + clamp((boss.speed - 1) * 0.14, 0, 0.52),
    f = view.gap + clamp(view.radial * 0.19, -0.3, 0.55) <= u,
    m = Math.abs(view.angle) < (f ? 0.98 : 0.54) && boss.speed < 4.3
  if (
    (s.hunt || ((s.hunt = predator), (predator.last = null), (predator.sinceStrike = 10), (predator.accel = boss.speed = 0)),
    (boss.recovery = null),
    (predator.exit = null),
    (predator.age = predator.opening = predator.outflanked = s.cool = 0),
    !f || !m)
  )
    return (
      (predator.mode = 'chase'),
      (predator.sinceStrike += t),
      (provoked.pursuit += t),
      Ht(s, view, t),
      provoked.pursuit > (s.hard ? 1.43 : 1.21) && ((predator.provoked = null), (predator.deadline = s.time), (predator.ambush = !1)),
      !0
    )
  let plan = Uc(s, view)
  return (
    (predator.provoked = null),
    (predator.retaliateAt = battle2.clock + (s.profile?.respite ?? (s.hard ? 1.96 : 2.42))),
    (predator.mode = 'strike'),
    (predator.side = plan.side),
    oe(s, huntMoveKey(plan.kind), {
      plan,
      view,
    }),
    Gt(s, t),
    !0
  )
}
var ls = (s) => s.battle.combat.encounter
function pn(battle2, t, n) {
  let { radius } = battle2.arena,
    boss = battle2.boss,
    attack2 = battle2.attack
  ;(battle2.hunt
    ? hn(battle2, t)
    : attack2 &&
      (attack2.floodsArena && (battle2.plate = null),
      battle2.emit('spent', boss, attack2.id),
      (battle2.decisions.at(-1).result = n ?? (attack2.damaged ? 'hit' : attack2.evaded ? 'evaded' : 'miss'))),
    (boss.recovery =
      t > 0
        ? {
            duration: t,
            time: 0,
            clipTime: n === 'interrupt' ? 0 : boss.motionTime,
            move: attack2?.key,
            interrupted: n === 'interrupt',
          }
        : null),
    (battle2.attack = null),
    (battle2.cool = t),
    (boss.y = 0),
    clampToRing(boss, radius - 1),
    n === 'interrupt' &&
      t > 0 &&
      (setLionMotion(
        boss,
        attack2?.soars && t === 2.6
          ? 'tumble'
          : attack2?.countered && t >= 1.23
            ? 'countered'
            : t === 0.87
              ? 'break'
              : 'stagger',
        boss.yaw,
      ),
      (boss.motionTime = 0)))
}
function $c(battle2, t) {
  ;(t && (battle2.grab = null),
    battle2.integrated && (battle2.hunt = null),
    (battle2.phase = t ? 'victory' : 'defeat'),
    (battle2.shade = battle2.plate = null),
    (battle2.boss.y = 0),
    (battle2.endAge = 0),
    (battle2.boss.reaction = battle2.boss.pendingBrace = null),
    battle2.predator && (battle2.predator.provoked = null),
    (battle2.boss.speed = 0),
    battle2.boss.motion !== 'defeat' && (battle2.boss.motionTime = 0),
    setLionMotion(battle2.boss, t ? 'defeat' : 'roar', battle2.boss.yaw),
    battle2.emit(t ? 'win' : 'down', t ? (battle2.sun ?? battle2.boss) : battle2.player))
}
function Zc(s, t) {
  return s.profile
    ? Math.min(s.profile.cap, Math.round(t * s.profile.force))
    : s.hard
      ? Math.min(119, Math.round(t * 1.42))
      : t
}
function uo(battle2, battle3) {
  let { battle: battle4, player, boss } = battle2
  if (battle3.disarmed || battle3.stagger) {
    ;(battle4.cancelBoss(battle3.stagger || 1.23), battle2.emit('counter', boss))
    return
  }
  let o = battle3.hunting ? checkHuntContact(battle2) : checkLionContact(battle3, player)
  if (
    (!battle3.resolved &&
      battle3.elapsed >= battle3.wind &&
      ((battle3.resolved = !0), battle2.emit(battle3.floodsArena ? 'flood' : (battle3.landing ?? 'land'), boss)),
    o && !battle3.damaged && !battle3.evaded)
  ) {
    let power = Zc(battle2, battle3.hit),
      unavoidable = o === 'flood',
      c = battle4.verdict({
        power,
        parry: o === 'gold',
        unavoidable,
      })
    if (c === 'parried') {
      let l = battle3.alwaysPerfect || battle4.clock - battle4.attack.start < di,
        h = l && !battle3.hunting && !battle2.plate && battle2.remaining.some((d) => d.floodsArena)
      ;(h &&
        (battle2.plate = {
          x: player.x,
          z: player.z,
        }),
        battle4.parry(l),
        battle2.emit('counter', player),
        l && !h && battle4.damageBoss(164))
      return
    }
    if (c === 'hurt') {
      if (((battle3.damaged = !0), ro(battle2, battle3, o))) return ao(battle2, battle3, power)
      if ((battle4.takeHit(power, !!battle3.launches), battle4.result)) return
    } else !unavoidable && (c === 'immune' || c === 'evaded') && ((battle3.evaded = !0), battle4.evade(c))
  }
  if (battle3.elapsed >= battle3.wind + battle3.active)
    if ((lo(battle2, battle3), battle3.hunting)) hn(battle2)
    else {
      let floodsArena = battle3.floodsArena,
        a = battle2.integrated && battle2.remaining.length > 0,
        c = floodsArena ? 1 : battle2.hard ? 0.78 : 1,
        l = battle2.profile?.recovery ?? 0
      if (
        (pn(battle2, a ? l : battle3.recovery * c),
        a && !battle2.profile && battle2.nightmare && !floodsArena && battle2.spent.length % 3 === 1 && dn(battle2))
      )
        return
      a && !l && hs(battle2, battle3.coursing)
    }
}
function Kc(battle2, t, attack2, escape) {
  ;((battle2.hunt = null),
    (battle2.remaining = battle2.remaining.filter((i) => i !== t)),
    (battle2.boss.recovery = null),
    (battle2.boss.speed = 0),
    (battle2.attack = attack2),
    (attack2.escape = escape),
    battle2.spent.push(attack2.id),
    battle2.history.unshift(t),
    (battle2.history.length = Math.min(3, battle2.history.length)),
    battle2.decisions.push({
      time: battle2.time,
      id: attack2.id,
      motion: attack2.motion,
      shape: attack2.shape,
      response: attack2.response,
      origin: attack2.origin,
      target: attack2.target,
      gate: attack2.gate?.yaw,
      remaining: battle2.remaining.length,
    }),
    setLionMotion(battle2.boss, attack2.motion, battle2.boss.yaw),
    (battle2.boss.motionTime = 0),
    attack2.gate && battle2.emit('charge', attack2.gate),
    battle2.emit('tell', attack2.origin, attack2.id))
}
function po(s, t, attack2, escape) {
  return (
    oe(s, t.key, {
      attack: attack2,
      escape,
    }),
    !0
  )
}
function dn(s) {
  let t = s.integrated && Math.abs(shortestAngleDelta(s.boss.yaw, yawTo(s.boss, s.player))) > 1.28,
    n = [...s.remaining],
    e
  for (; n.length;) {
    let spec =
      (t &&
        chooseLionAttack(
          s,
          n.filter((d) => d.punishesRear),
        )) ||
      chooseLionAttack(s, n)
    if (!spec) break
    n.splice(n.indexOf(spec), 1)
    let r = beginLionAttack(s, spec),
      route = ls(s).escape(s, r)
    if (
      (!route &&
        s.remaining.length === 1 &&
        ((r.wind += Math.min(3.5, s.reposition * 0.25)), s.nightmare && ui(s, r), (route = ls(s).escape(s, r))),
      !route)
    )
      continue
    let c = route.stop || Number.isFinite(route.jump) || Number.isFinite(route.roll),
      l = s.decisions.at(-1),
      h = l && (l.id === r.id || (l.response === r.response && l.shape === r.shape))
    if (s.integrated && s.remaining.length > 2 && (h || !c)) {
      ;(!e || c) &&
        (e = {
          spec,
          m: r,
          route,
        })
      continue
    }
    return ((s.reposition = 0), po(s, spec, r, route))
  }
  return e
    ? ((s.reposition = 0), po(s, e.spec, e.m, e.route))
    : (s.reposition++, (s.thinkAt = s.time + (s.integrated ? 0.13 : 0.12)), !1)
}
function Qc(s, t) {
  let { radius } = s.arena,
    { boss, player } = s
  if (s.time >= s.thinkAt && dn(s)) return
  let distance = distanceXZ(player, boss),
    yaw = yawTo(boss, player),
    a = distance > 2.45 ? yaw : yaw + (s.reposition % 60 < 30 ? 1 : -1) * 1.9,
    angle = shortestAngleDelta(boss.yaw, a),
    l = boss.yaw + clamp(angle, -4.25 * t, 4.25 * t),
    h = Math.min(s.hard ? 10.65 : 9.3, 2.5 + 0.92 * distance),
    d = h * Math.max(0.12, cosAngle(angle))
  ;((boss.speed += clamp(d - boss.speed, -t * 31, t * 17)),
    (boss.recovery = null),
    setLionMotion(boss, h < 5 ? 'walk' : 'run', l),
    moveWithinRadius(boss, l, boss.speed * t, radius - 1.2))
}
function hs(s, t = !1) {
  let n = (s.hunt = s.predator),
    { boss } = s
  ;((n.last = null),
    (n.sinceStrike = 10),
    (n.age = n.accel = n.opening = n.outflanked = 0),
    (n.effort *= 0.52),
    (boss.recovery = null),
    t || (boss.speed = 0),
    ze(s, !1),
    t && (n.mode = 'chase'),
    (s.cool = Math.min(s.hard ? 0.17 : 0.27, s.cool)))
}
function us(s, t) {
  ;(t.hunting ? hn(s) : (pn(s, 0), s.integrated && s.remaining.length && hs(s)),
    s.hunt && ((s.hunt.sinceStrike = s.grab.age), (s.hunt.mode = 'chase'), (s.boss.recovery = null)))
}
function Jc(battle2, t) {
  let { radius } = battle2.arena,
    { boss, player, attack: attack2 } = battle2
  if (battle2.phase === 'entry') {
    ;(ls(battle2).entrance(battle2, t), battle2.hunt && battle2.phase === 'fight' && ze(battle2))
    return
  }
  if (battle2.phase === 'fight') {
    if (battle2.grab) return ln(battle2, t, us)
    if ((battle2.predator?.rest > 0 && (battle2.predator.rest = Math.max(0, battle2.predator.rest - t)), ho(battle2, t, pn))) {
      ;(separateLionAndPlayer(battle2), clampToRing(player, radius))
      return
    }
    if (battle2.hunt) {
      ;(rs(battle2, t, dn),
        attack2 && uo(battle2, attack2),
        battle2.hunt && !battle2.grab && !battle2.battle.result && separateLionAndPlayer(battle2),
        clampToRing(player, radius))
      return
    }
    if (attack2) (Gt(battle2, t), uo(battle2, attack2))
    else if ((battle2.cool -= t) <= 0)
      battle2.remaining.length && battle2.integrated
        ? (hs(battle2), rs(battle2, t, dn))
        : battle2.remaining.length
          ? Qc(battle2, t)
          : ((battle2.phase = 'exposed'),
            (battle2.exposedAt = battle2.battle.clock),
            (battle2.sun = {
              x: boss.x + sinAngle(boss.yaw) * 2.7,
              z: boss.z + cosAngle(boss.yaw) * 2.7,
            }),
            clampToRing(battle2.sun, radius - 0.5),
            setLionMotion(boss, 'countered', boss.yaw),
            battle2.emit('land', battle2.sun))
    else if (battle2.integrated && boss.recovery && !boss.recovery.interrupted && boss.recovery.time > 0.16) {
      let r = shortestAngleDelta(boss.yaw, yawTo(boss, player))
      boss.yaw += clamp(r * 4.3, -2.45, 2.45) * t
    }
    ;(!battle2.grab &&
      !player.dashing &&
      boss.y < 0.6 &&
      player.y < 0.6 &&
      distanceXZ(boss, player) < 1.47 &&
      battle2.phase === 'fight' &&
      !attack2?.extra &&
      moveWithinRadius(player, yawTo(boss, player), 1.47 - distanceXZ(boss, player), radius),
      clampToRing(player, radius))
  }
}
var tl = lionAttacks.map((lionAttack) =>
    validateMove({
      id: lionAttack.key,
      name: lionAttack.name,
      begin: (t, n, { attack: attack2, escape }) => Kc(t.encounter.state, lionAttack, attack2, escape),
      step(t, n, e, i) {
        let state = t.encounter.state,
          yaw = state.boss.yaw
        ;(advanceLionAttack(state, e, i), zi(state, e, i, yaw))
      },
    }),
  ),
  el = huntMoves.map(({ key, name }) =>
    validateMove({
      id: key,
      name,
      begin: (n, e, { plan, view }) => beginHuntAttack(n.encounter.state, plan, view),
      step: (n, e, i, o) => advanceHuntAttack(n.encounter.state, o),
    }),
  ),
  cs = () => {},
  fn = Gs({
    id: 'lion',
    name: 'Lion',
    idle: 'idle',
    delay: 0,
    stunned: cs,
    caught: cs,
    rest: cs,
    moves: [...tl, ...el],
    brains: {
      default: {
        create: () => ({
          ...lionBrain.create(),
          rolls: 0,
        }),
        step: (s, t, n) => Jc(s.encounter.state, n),
        cancel: (s, t, n) => pn(s.encounter.state, n, 'interrupt'),
      },
    },
    disarm: (s, t) => tryDisarmFocus(s, s.attack, t),
    ended: $c,
  })
function fo(s) {
  let angle = yawTo(s.boss, s.player) - s.boss.yaw
  return {
    side: sinAngle(angle),
    front: cosAngle(angle),
  }
}
function mo(s, t) {
  let { boss } = s,
    power = t.power
  ;((boss.reaction = {
    ...t,
    age: 0,
    support: ms(boss),
    duration: 0.34 + 0.28 * power,
    broken: !1,
  }),
    (boss.pendingBrace = null),
    un(s, boss.reaction))
}
function ps(s, t, age, duration, barrage) {
  Object.assign(t, fo(s), {
    age,
    duration,
    barrage,
    power: barrage ? 0.65 : 1,
    support: ms(s.boss),
    serial: s.boss.impact?.serial ?? 0,
    broken: !barrage,
  })
}
function fs(s, t, n, e = !1) {
  let { boss } = s,
    o = qe(n)
  ;((boss.pendingBrace = null),
    (boss.strain = 0),
    (boss.reaction = {}),
    ps(s, boss.reaction, -o, Math.max(0.66, t - o), e),
    un(s, boss.reaction))
}
function ms(s) {
  let t = Math.max(s.speed, lengthXZ(s.gait.forward, s.gait.side), Math.abs(s.gait.turning) * 1.6)
  return 1 - smoothStep01((t - 0.95) / 3.4)
}
function ds({ boss, attack: attack2 }) {
  return boss.y < 0.07 && !attack2?.flight && !boss.recovery?.drop
}
function yo(s, damage) {
  let { boss, battle: battle2 } = s,
    fraction = clamp(0.31 + damage * 0.011, 0.37, 1)
  if (
    ((boss.impact = {
      ...fo(s),
      age: 0,
      serial: (boss.impact?.serial ?? 0) + 1,
      strength: fraction,
      damage,
      overhead: !!battle2.trinity?.overhead,
    }),
    s.phase !== 'fight' || boss.reaction?.broken)
  )
    return
  if (battle2.charging) {
    let finishing = battle2.trinity.finishing,
      reaction = boss.reaction
    reaction?.barrage ? finishing && ps(s, reaction, 0, reaction.duration - reaction.age, !1) : fs(s, 1, boss.recovery?.drop ?? 0, !finishing)
    return
  }
  if (((boss.strain = (boss.strain ?? 0) + damage), damage < 32 && boss.strain < 53)) return
  let fraction2 = clamp(Math.max(damage / 92, boss.strain / 145), 0.38, 1)
  boss.strain = 0
  let reaction2 = boss.reaction
  if (reaction2 && reaction2.age < reaction2.duration - 0.09) {
    ;((reaction2.targetPower = Math.max(reaction2.targetPower ?? reaction2.power, fraction2)), fraction2 >= 0.62 && un(s, reaction2))
    return
  }
  let pendingBrace = {
    ...boss.impact,
    power: fraction2,
  }
  ds(s) ? mo(s, pendingBrace) : (boss.pendingBrace = pendingBrace)
}
function vo(s, t) {
  let { boss, battle: battle2 } = s
  ;(boss.impact && (boss.impact.age += t), boss.strain && (boss.strain *= expScalar(-t * 2.35)))
  let reaction = boss.reaction
  if (reaction) {
    if (((reaction.age += t), !reaction.broken)) {
      let fraction = 1 - expScalar(-t * 32)
      ;((reaction.support = lerp(reaction.support, ds(s) ? ms(boss) : 0, fraction)),
        reaction.targetPower && (reaction.power = lerp(reaction.power, reaction.targetPower, fraction)))
    }
    ;(battle2.charging &&
      (reaction.broken && !battle2.trinity.finishing && reaction.age >= reaction.duration && ps(s, reaction, 0, 0.48, !0),
      (reaction.barrage || (reaction.broken && battle2.trinity.finishing)) && (reaction.duration = Math.max(reaction.duration, reaction.age + 0.48))),
      reaction.age >= reaction.duration && (boss.reaction = null))
  }
  let pendingBrace = boss.pendingBrace
  pendingBrace && ((pendingBrace.age += t), pendingBrace.age > 0.72 ? (boss.pendingBrace = null) : ds(s) && mo(s, pendingBrace))
}
function go(battle2, t) {
  let { player, boss } = battle2,
    i = position.near + 2,
    o = position.end + 2
  ;((player.x = clamp(player.x, -5.3 / 2 + 0.47, 5.3 / 2 - 0.47)), (player.z = clamp(player.z, 12 - 0.2, Ot + 2)))
  let r = boss.z,
    a = (battle2.nearest = Math.min(battle2.nearest, player.z))
  if (((battle2.shade = null), battle2.path === 0)) {
    let c = a - 9
    ;((boss.z = Math.max(i, boss.z - Math.min(t * 8.6, Math.max(0, boss.z - c)))),
      setLionMotion(boss, r > boss.z ? 'run' : 'idle', Math.PI),
      boss.z <= i && (battle2.path = 1))
  }
  if (battle2.path === 1 || battle2.path === 3) {
    let c = battle2.path === 3
    boss.motion !== 'leap' && (setLionMotion(boss, 'leap', Math.PI), battle2.emit('roar', boss))
    let fraction = clamp((boss.motionTime - 0.57) / (c ? 1.27 : 0.95))
    ;((boss.x = lerp(position.x, c ? 0 : position.x, fraction)),
      (boss.z = lerp(c ? o : i, c ? 9 : position.far - 2, fraction)),
      (boss.y = position.y * (c ? 1 - fraction : 1) + (c ? 2.1 : 1.54) * 4 * fraction * (1 - fraction)))
    let h = c
      ? smoothStep01((boss.motionTime - 0.05) / 0.4) * (1 - smoothStep01((boss.motionTime - 1.62) / 0.5))
      : 0
    ;((boss.yaw = Math.PI - atan2Angle(-position.x, o - 12 + 3) * h),
      fraction === 1 && !boss.landed && ((boss.landed = !0), battle2.emit('land', boss)),
      boss.motionTime >= (c ? 2.12 : 1.77) && ((boss.landed = !1), battle2.path++, setLionMotion(boss, 'run', Math.PI)))
  } else if (battle2.path === 2 || battle2.path === 4) {
    let c = battle2.path === 4,
      l = c ? 3.25 : Math.min(boss.z, Math.max(o, a - 13)),
      h = c ? Math.min(8.9, Math.sqrt(14 * (boss.z - l))) : 6.1
    ;((boss.z = Math.max(l, boss.z - t * h)),
      setLionMotion(boss, r === boss.z ? 'idle' : h < 3.15 ? 'walk' : 'run', Math.PI),
      boss.z === (c ? 3.25 : o) && battle2.path++)
  } else
    battle2.path === 5 &&
      setLionMotion(boss, 'idle', boss.yaw + clamp(shortestAngleDelta(boss.yaw, yawTo(boss, player)), -t * 3.1, t * 3.1))
  ;(battle2.path < 4 &&
    boss.z < Ot - 5 &&
    boss.z > position.end &&
    (battle2.shade = {
      z: boss.z + 8.7,
      x: 0.46 * sinAngle(boss.z * 0.106),
      radius: 1.13,
      strength: clamp((Ot - 5 - boss.z) * 0.4),
    }),
    player.z <= 12 - 0.16 &&
      battle2.path === 5 &&
      (clampToRing(player, 12 - 0.002),
      (player.movementRadius = 12),
      (player.hp = 1),
      battle2.battle.restore(),
      (battle2.phase = 'fight'),
      (battle2.cool = 1.86),
      battle2.hunt ? setLionMotion(boss, 'idle', boss.yaw) : (setLionMotion(boss, 'roar', yawTo(boss, player)), battle2.emit('roar', boss))))
}
var rate = 120,
  xo = 1e-9,
  zo = -1 / 0,
  sl = [
    'x',
    'y',
    'z',
    'yaw',
    'clip',
    'time',
    'loop',
    'pitch',
    'trail',
    'dashing',
    'opacity',
    'weapon',
    'secondary',
    'stride',
  ],
  il = ['x', 'y', 'z', 'yaw', 'recoil', 'trail']
function bo(s, t, n) {
  for (let e of n)
    Object.defineProperty(t, e, {
      enumerable: !0,
      get: () => s[e],
      set: (i) => {
        s[e] = i
      },
    })
  return (
    Object.defineProperty(t, 'hp', {
      enumerable: !0,
      get: () => s.health / s.maxHealth,
      set: (e) => {
        e !== s.health / s.maxHealth && (s.health = e * s.maxHealth)
      },
    }),
    t
  )
}
var Ao = (s) => (s.ranged ? 22 : 4.1),
  Mo = (s, t, n) => s.attack?.soars && n.y > 0.46 && t.y > 0.45
function ko(origin, target) {
  let action = origin.action
  if (!action || !(action.reach > 0) || action.id === 'roll' || action.id === 'dash' || cosAngle(action.dir - yawTo(origin, target)) < 0.89)
    return
  let i = 1.55 + 1.34 * Math.max(0, cosAngle(yawTo(target, origin) - target.yaw))
  action.reach = Math.min(action.reach, Math.max(0, distanceXZ(origin, target) - i))
}
function Bo(s, fighter) {
  let { state } = s.encounter,
    action = fighter.action
  action?.id !== 'attack' || action.start < state.exposedAt || s.slay(s.unit('lion'))
}
function ol(battle2, unit, n) {
  let { state } = battle2.encounter
  if (
    !state.profile ||
    !state.nightmare ||
    !(state.hunt?.opening > 0) ||
    unit.action?.id !== n ||
    n === 'attack' ||
    equippedWeapon(battle2, unit).moves.get(n).shared
  )
    return
  let multiplier = as(state, unit)
  multiplier !== 1 &&
    ((battle2.unit('lion').flank = {
      start: unit.action.start,
      multiplier,
    }),
    (state.hunt.opening = 0))
}
function rl(s, origin) {
  let { state } = s.encounter,
    e = s.unit('lion'),
    i = s.unit('lion-weak-point'),
    target = state.phase === 'exposed' ? state.sun : state.attack?.focus,
    r = !origin.ultimate && (origin.queue?.id ?? origin.action?.id ?? 'attack') === 'attack',
    present = !!target && r && (!!state.sun || distanceXZ(origin, target) <= Ao(origin))
  ;((i.present = present),
    present &&
      Object.assign(i, {
        x: target.x,
        z: target.z,
        yaw: e.yaw,
      }),
    lockTarget(origin, present ? i : e))
}
var al = Object.freeze({
    ...fighterDriver,
    command(s, t, n) {
      ;((t.held = !!s.encounter.state.grab), fighterDriver.command(s, t, n), rl(s, t))
    },
    permits(s, t, n) {
      let { state } = s.encounter
      return !state.grab && (n !== 'ult' || state.phase === 'fight')
    },
    began(battle2, unit, n) {
      let { state } = battle2.encounter
      state.integrated && (ko(unit, currentTarget(battle2, unit)), ol(battle2, unit, n))
      let ultimate = unit.ultimate
      n === 'ult' &&
        state.film &&
        state.showcase &&
        ultimate.fusion &&
        ultimate.echoes.length === 2 &&
        (ultimate.staging = {
          echoSweep: 1.06,
          bladeWindup: -1.24,
        })
    },
  }),
  ys = (s, t) => s.content.bosses.get(t.boss),
  Eo = Object.freeze({
    enter(s, enemy, { boss }) {
      ;((enemy.boss = boss), (enemy.cast = null), (enemy.mind = ys(s, enemy).brains.default.create(s, enemy)))
    },
    step(s, fighter) {
      ;(s.flashes.fade(fighter, s.tick * 7.6),
        !(s.result || s.unit('p1').ultimate) && ((fighter.stun = Math.max(0, fighter.stun - s.tick)), Xs(s, fighter, s.tick)))
    },
    reach(s, origin, target, e) {
      let { state } = s.encounter
      if (state.phase === 'entry') return zo
      if (Mo(state, origin, target)) return Math.max(e, 5.65)
      let angle = yawTo(origin, target) - origin.yaw,
        r = 0.74 + 1.04 * Math.max(0, cosAngle(angle))
      return e + r
    },
    absorb(battle2, t, fighter, e) {
      let { state } = battle2.encounter
      if (state.phase === 'entry' || battle2.result) return null
      if (state.phase === 'exposed') return (Bo(battle2, fighter), null)
      if (
        (Mo(state, t, fighter) && (battle2.interrupt(t, 2.6), state.emit('counter', state.boss)),
        t.flank && t.flank.start === (fighter.action ?? fighter).start)
      ) {
        let { multiplier } = t.flank
        return ((t.flank = null), e * multiplier)
      }
      return e * as(state, fighter)
    },
    impact(s, t, n) {
      n > 0 && yo(s.encounter.state, n)
    },
    harmed(s, t, n) {
      let { state } = s.encounter
      if (n <= 0) return
      let { strength, serial } = state.boss.impact
      ;(n >= 32 || serial % 4 === 1 || state.boss.reaction?.serial === serial) && state.emit('wound', state.boss, strength)
    },
    interrupt(s, t, n) {
      let { state } = s.encounter,
        drop = t.y
      ;(setStun(t, n),
        (t.recoil = null),
        (t.trail = 0),
        (t.y = 0),
        $s(s, t, n),
        n >= 0.87 && fs(state, n, drop),
        n > 0 && drop > 0.05 && (state.boss.recovery.drop = drop))
    },
    restrain(s, position2, position3) {
      ;((position2.x = position3.x), (position2.z = position3.z), (position2.y = 0), (position2.trail = 0))
    },
    finish(s, t) {
      let { state } = s.encounter,
        e = s.result === '胜利'
      ;(e && (state.collapseAt = 0.81 + qe(t.y)), Eo.interrupt(s, t, 0), ys(s, t).ended(state, e))
    },
  }),
  cl = Object.freeze({
    step() {},
    reach: (s, t, n, e) => (s.encounter.state.phase === 'entry' ? zo : e + 0.5),
    absorb(battle2, t, n) {
      let { state } = battle2.encounter,
        i = battle2.unit('lion')
      return (
        state.phase === 'entry' ||
          battle2.result ||
          (state.phase === 'exposed'
            ? Bo(battle2, n)
            : ys(battle2, i).disarm(state, Ao(n)) && (battle2.interrupt(i, 1.23), state.emit('counter', state.player))),
        null
      )
    },
  }),
  mn = class extends FighterPresentation {
    #t
    #n = !1
    #e = 0
    constructor(state, n, e, content, o) {
      ;(super(), (this.state = state))
      let r = state.profile?.rules ?? (state.nightmare ? difficultyRules.nightmare : difficultyRules.hard)
      ;((this.difficulty = r.tier),
        (this.visualTime = 0),
        (this.emit = (kind, actor, d, u, f, m) =>
          this.events.push({
            kind,
            actor,
            x: d,
            y: u,
            z: f,
            ...m,
          })))
      let combatSimulation = new CombatSimulation({
        rate,
        seed: state.seed,
        rules: {
          ...r,
          ring: 12,
          victimHitstop: !1,
        },
        content,
        engaged: !0,
        encounter: {
          state,
          ...o,
        },
        arena: (l, unit) => clampToRing(unit, unit === this.#t ? 11 : this.hero.movementRadius),
      })
      combatSimulation.drive('fighter', al).drive('lion', Eo).drive('weak-point', cl)
      let c = combatSimulation.add('p1', {
        driver: 'fighter',
        seat: 0,
        x: 0,
        z: 5.4,
        yaw: Math.PI,
        health: 246,
        loadout: [n, e],
      })
      ;((this.#t = combatSimulation.add('lion', {
        driver: 'lion',
        boss: 'lion',
        team: 'foe',
        kind: 'enemy',
        x: 0,
        z: -4.2,
        health: state.maxHealth,
        poiseLimit: 435,
      })),
        (combatSimulation.add('lion-weak-point', {
          driver: 'weak-point',
          team: 'foe',
          kind: 'part',
          vital: !1,
        }).present = !1),
        this.attach(combatSimulation, c),
        (bo(c, this.hero, sl).movementRadius = 1 / 0),
        (this.boss = bo(this.#t, createActor(1, 'boss', 0, 0, 0), il)),
        Object.defineProperty(this.boss, 'flash', {
          enumerable: !0,
          get: () => combatSimulation.flashes.of(this.#t),
        }),
        lockTarget(c, this.#t),
        (this.actors = []),
        this.#i())
    }
    get result() {
      return this.combat.result
    }
    get party() {
      let ultimate = this.unit.ultimate
      return ultimate ? [this.hero, ...(ultimate.echoes ?? [])] : null
    }
    get bossHealth() {
      return this.#t.maxHealth
    }
    get staggerLimit() {
      return this.#t.poiseLimit
    }
    get stun() {
      return this.#t.stun
    }
    get stunDuration() {
      return this.#t.stunLength
    }
    get lock() {
      return this.#n ? currentTarget(this.combat, this.unit) : null
    }
    get stagger() {
      return this.#t.poise
    }
    set stagger(poise) {
      this.#t.poise = poise
    }
    get freeze() {
      return this.unit.hitstop
    }
    set freeze(hitstop) {
      this.unit.hitstop = hitstop
    }
    get clock() {
      return this.unit.clock
    }
    set clock(clock2) {
      this.unit.clock = clock2
    }
    get attack() {
      return this.unit.action
    }
    set attack(action) {
      this.unit.action = action
    }
    get queue() {
      return this.unit.queue
    }
    set queue(queue2) {
      this.unit.queue = queue2
    }
    get energy() {
      return this.unit.energy
    }
    set energy(energy2) {
      this.unit.energy = energy2
    }
    get marks() {
      return this.unit.marks
    }
    set marks(marks2) {
      this.unit.marks = marks2
    }
    get air() {
      return this.unit.air
    }
    set air(air2) {
      this.unit.air = air2
    }
    get airSpent() {
      return this.unit.airSpent
    }
    set airSpent(airSpent2) {
      this.unit.airSpent = airSpent2
    }
    get invulnerable() {
      return this.unit.immune
    }
    set invulnerable(immune) {
      this.unit.immune = immune
    }
    get heroHealth() {
      return this.unit.maxHealth
    }
    set heroHealth(maxHealth) {
      let { unit } = this
      ;((unit.health = (unit.health / unit.maxHealth) * maxHealth), (unit.maxHealth = maxHealth))
    }
    #s() {
      this.unit.held = !!this.state.grab
    }
    #i() {
      let t = this.reflect({
        unit: this.#t,
        actor: this.boss,
      })
      ;((this.actors.length = 0), this.actors.push(this.hero, this.boss, ...t))
    }
    step(delta, n = zeroDirection) {
      let { combat } = this
      ;((this.visualTime += delta),
        (this.#e += delta),
        this.state.profile && n.target === 'lock' && (this.#n = !this.#n))
      let i = this.owing(n)
      for (; this.#e + xo >= combat.tick;)
        ((this.#e = Math.max(0, this.#e - combat.tick)),
          (this.#t.hitstop = this.unit.hitstop),
          combat.step([i]),
          this.state.profile && this.#e + xo >= combat.tick && this.collect(),
          (i = this.spent(i)))
      this.#i()
    }
    linkFor(t, n) {
      return (this.#s(), super.linkFor(t, n))
    }
    command(t, n) {
      ;(this.#s(), super.command(t, n))
    }
    press(t, n, e) {
      return (this.#s(), super.press(t, n, e))
    }
    act(t, n, weapon = this.weapon) {
      let i = tryStartSkill(this.combat, this.unit, t, n, weapon)
      return (this.collect(), i)
    }
    verdict(t) {
      return classifyIncomingHit(this.combat, this.unit, t)
    }
    parry(t = !1) {
      let { combat, unit } = this
      ;(lockTarget(unit, this.#t),
        executeParry(combat, unit, this.#t, t),
        this.state.integrated && ko(unit, this.#t),
        this.collect())
    }
    strike(t, n, e, i) {
      let o = landedStrike(this.combat, this.unit, t, n, e, i)
      return (this.collect(), o)
    }
    damageBoss(t) {
      ;(strikePower(this.combat, this.unit, t, this.#t), this.collect())
    }
    harmBoss(t, n = !1) {
      ;(damageAndFlash(this.combat, this.#t, t, n), this.collect())
    }
    cancelBoss(t) {
      this.combat.interrupt(this.#t, t)
    }
    end(t) {
      ;(this.combat.slay(t ? this.#t : this.unit), this.collect())
    }
    hurt(t, n, e) {
      ;(hurtFighter(this.combat, this.unit, t, this.#t, n, e), this.collect())
    }
    takeHit(t, n) {
      let { unit, state } = this,
        o = state.integrated ? clamp(t / 110, 0.39, 1) : 0
      ;(this.hurt(t, o ? 5.5 + 6.5 * o : void 0, n ? 0.86 : 0),
        o && (unit.hitstop = Math.max(unit.hitstop, 0.038 + 0.039 * o)),
        state.emit('hurt', this.hero))
    }
    evade(t) {
      let { unit, cooldown } = this,
        i = unit.action?.id
      if (!(i !== 'roll' && i !== 'dash')) {
        if (this.combat.rules.evade) {
          if (t !== 'evaded') return
          rewardEvade(this.combat, unit)
        } else ((cooldown[i] = Math.max(unit.clock, cooldown[i] - 0.38)), (unit.energy = clamp(unit.energy + 0.05)))
        this.state.emit('evade', this.hero)
      }
    }
    restore() {
      let { unit } = this
      ;((unit.energy = 0), resetMobility(unit, this.combat.rules), (this.#t.poise = 0))
      for (let fighter of Object.values(unit.decks)) ((fighter.cooldown = {}), (fighter.lastUse = {}))
    }
  }
function So(s) {
  let { unit } = s,
    combatSimulation = new CombatSimulation({
      rate: 60,
      rules: s.combat.rules,
      content: de,
      engaged: !0,
      judge: () => null,
      arena: (i, unit2) => clampToRing(unit2, 12),
    })
  combatSimulation.drive('fighter', fighterDriver)
  let double = combatSimulation.add('p1', {
    driver: 'fighter',
    seat: 0,
    x: unit.x,
    z: unit.z,
    yaw: unit.yaw,
    loadout: [unit.weapon],
  })
  return (
    (double.y = unit.y),
    {
      combat: combatSimulation,
      double,
    }
  )
}
function ll(s, t) {
  let { player, battle: battle2, boss } = s,
    o = !!battle2.reserve?.ranged
  if (o && battle2.kit.motion.squaresUp && battle2.attack?.id === 'roll') {
    let r = battle2.attack.length - (battle2.clock - battle2.attack.start),
      fraction = smoothStep01((0.28 - r) / 0.28),
      c = player.displayYaw ?? player.yaw,
      l = shortestAngleDelta(c, yawTo(player, boss)),
      fraction2 = clamp(l * t * 15 * fraction, -12 * t, 12 * t)
    return c + fraction2
  }
  if (player.displayYaw != null && !battle2.attack && !battle2.charging && !s.grab && !battle2.result && o && !player.y) {
    let r = shortestAngleDelta(player.displayYaw, player.yaw)
    if (Math.abs(r) > 0.09) return player.displayYaw + clamp(r, -8.4 * t, 8.4 * t)
  }
}
function Co(s, t, n, yaw, i) {
  let { player, battle: battle2 } = s,
    a = !!s.grab || !!battle2.result || battle2.charging || battle2.attack?.id === 'hurt',
    aim = !s.attack?.focus && !s.sun ? yawTo(player, s.boss) : null,
    sprint = s.phase === 'entry'
  battle2.plant(
    {
      x: t,
      z: n,
      yaw,
    },
    a,
    {
      dt: i,
      aim,
      sprint,
    },
  ) || (player.displayYaw = ll(s, i))
}
function hl(s, t) {
  let fraction = clamp(kn(t, t.yaw, s), 2.15, 12)
  return pt(t, t.yaw, fraction)
}
function ue(s, t, yaw, reaction, i, jump = 1 / 0, r = null) {
  let attack2 = {
      ...t,
      cover: null,
    },
    player = {
      ...s.player,
    },
    l = {
      arena: s.arena,
      player,
      boss: {
        ...s.boss,
      },
      attack: attack2,
      emit: () => {},
    },
    h = attack2.wind + attack2.active,
    d,
    u = 0
  for (; attack2.elapsed < h - 1e-7;) {
    let f =
      attack2.elapsed < attack2.wind
        ? Math.min(0.027777777777777776, attack2.wind - attack2.elapsed)
        : Math.min(0.016666666666666666, h - attack2.elapsed)
    if (attack2.elapsed >= reaction && u < i) {
      let target = attack2.flood && hl(player, attack2.shade),
        w = Math.min(target ? distanceXZ(player, target) : i - u, 4.15 * f),
        v = target ? yawTo(player, target) : yaw
      ;(moveWithinRadius(player, v, w, 12), (u += w))
    }
    let fraction = clamp((attack2.elapsed - jump) / 0.86)
    ;((player.y = 6.8 * fraction * (1 - fraction)),
      advanceLionAttack(l, attack2, f),
      !attack2.extra &&
        player.y < 0.6 &&
        l.boss.y < 0.6 &&
        distanceXZ(l.boss, player) < 1.47 &&
        moveWithinRadius(player, yawTo(l.boss, player), 1.47 - distanceXZ(l.boss, player), 12),
      clampToRing(player, 12))
    let g = checkLionContact(attack2, player, i ? 0.21 : 0)
    if ((g && r && (r.time ??= attack2.elapsed), g === 'low' && !Number.isFinite(jump))) d ??= attack2.elapsed
    else if (g) return
    attack2.resolved = attack2.elapsed >= attack2.wind
  }
  return d !== void 0
    ? d < reaction + 0.11
      ? void 0
      : ue(s, t, yaw, reaction, i, Math.max(reaction, d - 0.25))
    : {
        yaw,
        stop: attack2.flood ? u : i,
        jump,
        reaction,
        x: player.x,
        z: player.z,
      }
}
var ul = {
  axis: (s) => s.axis + Math.PI,
  gate: (s) => s.gate.yaw,
  orbit: (s, position2) => atan2Angle(position2.x, position2.z) - (s.side * Math.PI) / 2,
}
function Io(s, t, angle, e) {
  let attack2 = {
      ...t,
      cover: null,
    },
    { combat, double } = So(s.battle),
    a = {
      arena: s.arena,
      boss: {
        ...s.boss,
      },
      player: double,
      attack: attack2,
    },
    c = {
      x: sinAngle(angle),
      z: cosAngle(angle),
      skills: [],
    },
    l = {
      ...zeroDirection,
      skills: [],
    },
    h = attack2.wind + attack2.active
  for (; attack2.elapsed < h;) {
    if (attack2.elapsed >= e && !isImmune(double) && !tryStartSkill(combat, double, 'roll', c)) return !1
    if ((combat.step([isImmune(double) && double.action ? c : l]), advanceLionAttack(a, attack2, combat.tick), checkLionContact(attack2, double)))
      return double.clock + 0.033 < double.immune
  }
  return !0
}
function dl(s, t, n) {
  let { player, battle: battle2 } = s,
    attack2 = battle2.attack,
    r = attack2 && attack2.id !== 'attack' ? Math.min(0.52, attack2.length - (battle2.clock - attack2.start)) : 0,
    a = Math.max((t.lockAt ?? 0) + (s.touch ? 0.4 : 0.27), r, Math.min(0.78, battle2.air - battle2.clock)),
    yaw = yawTo(t.origin, player),
    l = ue(s, t, yaw, a, 0, 1 / 0, n)
  if (l) return l
  if (t.flood) return ue(s, t, yaw, a, 1 / 0)
  let h = (battle2.cooldown.roll ?? 0) - battle2.clock,
    d = player.x * cosAngle(yaw) - player.z * sinAngle(yaw) > 0 ? -1 : 1,
    yaw2 = ul[t.rollToward]?.(t, player) ?? t.direction + (d * Math.PI) / 2,
    roll = n.time - (t.rollLead ?? 0.12),
    m =
      !t.shade && !t.focus && !t.soars && Math.max(h, a) < roll
        ? {
            yaw: yaw2,
            stop: 0,
            roll,
            reaction: a,
          }
        : null
  if (m && (t.roll === 'always' || (t.roll === 'tested' && Io(s, t, yaw2, roll)))) return m
  if (t.channel) {
    let y = kn(t.origin, t.facing + Math.PI / 2, player),
      w = t.facing - (Math.sign(y) * Math.PI) / 2,
      v = ue(s, t, w, a, Math.abs(y))
    if (v) return v
  }
  let g = [
    Math.PI / 2,
    -Math.PI / 2,
    0,
    Math.PI,
    Math.PI / 4,
    -Math.PI / 4,
    (3 * Math.PI) / 4,
    (-3 * Math.PI) / 4,
  ]
  if (t.lockAt) {
    let y = t.line ?? t.track.yaw
    g.unshift(shortestAngleDelta(yaw, y + Math.PI / 2), shortestAngleDelta(yaw, y - Math.PI / 2))
  }
  if (t.shade) {
    let yaw3 = t.shade.yaw,
      w = Math.max(2.1, distanceXZ(player, t.shade)),
      target = {
        x: t.shade.x + w * sinAngle(yaw3),
        z: t.shade.z + w * cosAngle(yaw3),
      }
    g.unshift(shortestAngleDelta(yaw, yawTo(player, target)))
  }
  for (let y of g) {
    let w = ue(s, t, yaw + y, a, Math.max(2.2, 4.15 * (t.wind - a + 0.18)))
    if (w) return w
  }
  if (t.active > 0.35 && t.lateEscape !== !1)
    for (let y of g) {
      let w = ue(s, t, yaw + y, a, 4.15 * (t.wind + t.active - a))
      if (w) return w
    }
  if (m) {
    for (let y of [0, Math.PI, Math.PI / 2, -Math.PI / 2])
      if (Io(s, t, yaw2 + y, roll))
        return {
          ...m,
          yaw: yaw2 + y,
        }
  }
}
function Fo(s, t) {
  let n = {},
    e = dl(s, t, n)
  return (
    e &&
      ((e.from = {
        x: s.player.x,
        z: s.player.z,
      }),
      (e.contact = n.time)),
    e
  )
}
var pl = {
    health: 2080,
    force: 0.57,
    cap: 48,
    lead: 0.54,
    recovery: 0.48,
    answer: 0.17,
    respite: 3.1,
    rules: {
      ..._e(difficultyRules.easy),
      jumpCancel: !0,
      startEnergy: 0.4,
      energyPerFill: 420,
      ultimateStun: 0.72,
      strainWhileStunned: !1,
      hurtImmunity: 1,
    },
  },
  fl = {
    health: 3300,
    force: 1,
    cap: 80,
    lead: 0.28,
    recovery: 0.22,
    cadence: {
      link: 0.32,
      reset: 0.72,
      miss: 1.12,
      rise: 0.8,
      bite: 0.68,
      commit: 0.33,
    },
    answer: 0.07,
    respite: 2.2,
    rules: _e(difficultyRules.hard),
  },
  ml = {
    health: 4150,
    force: 1.29,
    cap: 100,
    lead: 0.12,
    recovery: 0.14,
    cadence: {
      link: 0.2,
      reset: 0.55,
      miss: 0.94,
      rise: 0.65,
      bite: 0.59,
      commit: 0.28,
    },
    answer: 0,
    respite: 1.4,
    rules: _e(difficultyRules.nightmare),
  }
function To(s, t) {
  return t ? ml : s ? fl : pl
}
var yl = Object.freeze({
  ...de,
  bosses: Ds([...de.bosses.values(), fn]),
})
function vl(s, t, n) {
  return s ? (n ? (t ? 4150 : 3800) : 2750) : 2300
}
function Po({
  hard = !1,
  nightmare = !1,
  solo = !1,
  bridge = !1,
  primary = 'nodachi',
  secondary = null,
  seed = Math.floor(Math.random() * 4294967296),
  random = null,
  emit = () => {},
  practice = 0,
  hunt = !1,
  showcase = !1,
  direct = !1,
  touch = !1,
  arena = ri,
} = {}) {
  hard ||= nightmare
  let g = lionAttacks.filter((lionAttack) => (hard || !lionAttack.hard) && meetsAttackNeeds(arena, lionAttack)),
    y = g.find((k) => k.id === practice),
    integrated = !y && !hunt,
    v = y ? null : co(),
    profile = solo && integrated ? To(hard, nightmare) : null,
    battle2 = {
      arena,
      hard,
      nightmare,
      integrated,
      showcase: integrated && showcase,
      predator: v,
      hunt: v,
      profile,
      maxHealth: profile?.health ?? vl(hard, nightmare, integrated),
      random,
      seed,
      emit,
      touch,
      practice: y?.id,
      phase: y ? 'fight' : 'entry',
      time: 0,
      path: bridge && !y ? 0 : 5,
      remaining: y ? [y] : hunt ? [] : g,
      spent: [],
      decisions: [],
      grab: null,
      grabs: 0,
      history: [],
      velocity: {
        x: 0,
        z: 0,
      },
      read: integrated ? createPlayerRead() : null,
      endAge: 0,
      cool: y ? 1.15 : 0,
      thinkAt: 0,
      reposition: 0,
    },
    z = (battle2.battle = new mn(battle2, primary, secondary, yl, {
      entrance: go,
      escape: Fo,
    })),
    enemy = z.combat.unit(fn.id)
  battle2.mind = enemy.mind
  let x = Zs(seed, fn.id)
  ;((battle2.random = random ?? (() => x(enemy.mind.rolls++))),
    Object.defineProperty(battle2, 'attack', {
      enumerable: !0,
      get: () => enemy.cast,
      set(cast) {
        enemy.cast = cast
      },
    }))
  let C = (battle2.player = z.hero)
  ;((C.z = y ? 3.55 : bridge ? Ot : 17.5 + 2.3), y && (C.movementRadius = 12), (battle2.nearest = C.z))
  let B = (battle2.boss = z.boss)
  ;((B.gait = ai()), (B.speed = 0))
  let S = battle2.path === 0
  return (
    Object.assign(B, {
      x: S ? position.x : 0,
      y: S ? position.y : 0,
      z: S ? Ot + 3 : y ? 0 : 3.25,
      yaw: S ? Math.PI : 0,
      motion: 'idle',
      motionTime: 0,
    }),
    battle2.hunt &&
      direct &&
      !bridge &&
      ((battle2.phase = 'fight'),
      (C.movementRadius = 12),
      (B.z = hunt ? -12 + 1.33 : -4.25),
      (C.z = hunt ? B.z + 16 : -B.z),
      (battle2.nearest = C.z),
      ze(battle2)),
    battle2
  )
}
function _o(s) {
  let t = !s.hunt || s.integrated
  return {
    health: s.boss.hp,
    stagger: s.battle.stagger,
    locks: t
      ? {
          left: s.remaining.length,
          total: s.practice ? 1 : s.hard ? 48 : 36,
        }
      : null,
    cast: s.attack?.name ?? '',
  }
}
function Ro(battle2, position2, n) {
  let { battle: battle3, player, boss } = battle2,
    grab = battle2.grab,
    a = player.x,
    c = player.z,
    yaw = player.yaw,
    h = battle3.freeze > 0
  if (((battle2.time += n), battle3.result)) {
    let endAge = battle2.endAge
    ;((battle2.endAge += n),
      battle2.phase === 'victory' && endAge < battle2.collapseAt && battle2.endAge >= battle2.collapseAt && battle2.emit('collapse', boss))
  }
  battle3.freeze <= 0 &&
    ((boss.motionTime += n),
    vo(battle2, n),
    battle2.integrated && !grab && battle2.phase === 'fight' && updatePlayerRead(battle2, n),
    battle3.result && grab?.fatal && grab.age < grab.duration && ln(battle2, n, us))
  let d = boss.x,
    u = boss.z,
    yaw2 = boss.yaw,
    recovery = boss.recovery
  if (
    (battle3.step(
      n,
      grab
        ? {
            x: position2.x,
            z: position2.z,
          }
        : position2,
    ),
    recovery && boss.recovery === recovery && battle3.freeze <= 0 && (recovery.time += n),
    ci(battle2, d, u, yaw2, n),
    h || Co(battle2, a, c, yaw, n),
    battle2.grab || grab)
  ) {
    battle2.velocity.x = battle2.velocity.z = 0
    return
  }
  let g = 1 - expScalar(-n * 4)
  ;((battle2.velocity.x += (clamp((player.x - a) / n, -7, 7) - battle2.velocity.x) * g),
    (battle2.velocity.z += (clamp((player.z - c) / n, -7, 7) - battle2.velocity.z) * g))
}
function No(s, t, angle, angle2, i) {
  let { camera, chase } = s,
    { boss, player, attack: attack2, battle: battle2 } = t,
    sine = Math.sin(angle),
    cosine = Math.cos(angle),
    sine2 = Math.sin(angle2),
    cosine2 = Math.cos(angle2),
    g = Math.tan((camera.fov * Math.PI) / 360),
    y = g * camera.aspect
  function w(x, C, B, S, k) {
    let P = x - chase.x,
      E = C - chase.z,
      F = P * sine + E * cosine,
      T = Math.abs(P * cosine - E * sine) + B,
      I = S - chase.y,
      W = k - chase.y
    return (
      F * cosine2 +
      Math.max(
        W * sine2 + T / (y * 0.88),
        W * sine2 + (W * cosine2 - F * sine2) / (g * 0.74),
        I * sine2 + (F * sine2 - I * cosine2) / (g * 0.64),
      )
    )
  }
  let sine3 = Math.sin(boss.yaw),
    cosine3 = Math.cos(boss.yaw),
    M = Math.max(
      w(boss.x + sine3 * 2.31, boss.z + cosine3 * 2.31, 1, boss.y, boss.y + 3.65),
      w(boss.x - sine3 * 2.2, boss.z - cosine3 * 2.2, 1.15, boss.y, boss.y + 2.48),
      i ? 0 : w(player.x, player.z, 0.88, player.y, player.y + 2.05),
    )
  if (i) return M
  let { party: party2 } = battle2
  if (party2) for (let party2Item of party2) party2Item !== player && party2Item.opacity > 0.01 && (M = Math.max(M, w(party2Item.x, party2Item.z, 0.76, party2Item.y, party2Item.y + 1.99)))
  let position2 = attack2?.focus ?? t.sun
  return (position2 && (M = Math.max(M, w(position2.x, position2.z, 0.92, 0, 2.1))), M)
}
function qo(s, t, n, e) {
  let { camera, chase } = s,
    { boss, player } = t,
    distance = distanceBetween(boss, player),
    fraction = smoothStep((distance - 7) / 22),
    h = e ? boss.yaw - 1.43 : yawTowards(boss, player) - lerpRef(1.14, 0.159, fraction),
    d = s.yaw === null
  if (d) {
    let yaw = yawTowards(boss, s.from)
    s.yaw = h + (e && s.blend < 1 && Math.abs(angleDelta(yaw, h)) > Math.PI / 2 ? Math.PI : 0)
  }
  let u = angleDelta(s.yaw, h),
    f = Math.abs(u) > Math.PI / 2 ? u - Math.sign(u) * Math.PI : u,
    m = e ? 1.86 : lerpRef(0.38, 1.33, smoothStep((distance - 2) / 4)),
    g = clampRef(f * 4.8, -m, m)
  ;((s.pan = d ? 0 : lerpRef(s.pan, g, 1 - Math.exp(-n * 13))), (s.yaw += s.pan * n))
  let y = e ? Math.min(0.31, 1.14 / Math.max(1, distance)) : lerpRef(0.46, 0.87, fraction),
    w = Math.min(0.87, boss.speed * 0.082),
    v = d ? 1 : 1 - Math.exp(-n * 14)
  ;((chase.x = lerpRef(chase.x, lerpRef(boss.x, player.x, y) + Math.sin(boss.yaw) * w, v)),
    (chase.z = lerpRef(chase.z, lerpRef(boss.z, player.z, y) + Math.cos(boss.yaw) * w, v)),
    (chase.y = lerpRef(chase.y, 1.51 + boss.y * 0.54 + player.y * (e ? 0 : 0.21), v)))
  let b = e ? 0.096 : lerpRef(0.32, 0.14, fraction),
    M = Math.tan(((e ? 32 : 43) * Math.PI) / 360)
  ;((camera.fov = Math.min(92, (Math.atan(M * Math.max(1, 1.35 / camera.aspect)) * 360) / Math.PI)),
    Lo(s, t, n, d, b, e ? 10.45 : 8.17, e))
}
function Lo(s, t, n, e, angle, o, r = !1) {
  let { camera, chase } = s,
    l = t.integrated && !r,
    h = Math.max(o, No(s, t, s.yaw, angle, r)),
    d = 1 - Math.exp(-n * (h > s.boom ? 19 : 5))
  s.boom = e ? h : Math.max(l ? h * 0.95 : 0, lerpRef(s.boom, h, d))
  let u = Math.cos(angle) * s.boom,
    target = camera.position.set(chase.x + Math.sin(s.yaw) * u, chase.y + Math.sin(angle) * s.boom, chase.z + Math.cos(s.yaw) * u),
    magnitude = Math.hypot(target.x, target.z),
    g = smoothStep(1 + (target.z - 12) / 11) * smoothStep((2.5 - Math.abs(target.x) / 5.3) / 1.5),
    y = (t.integrated ? s.arenaLimit : 13) + 12 * g,
    w = 0
  if (magnitude > y - 2) {
    let b = (y - Math.max(0, y + 2 - magnitude) ** 2 / 8) / magnitude
    ;((target.x *= b), (target.z *= b))
    let distance = distanceBetween(target, chase),
      z = Math.acos(clampRef(distance / s.boom)),
      A = No(s, t, yawTowards(chase, target), z, r),
      x = clampRef(A, s.boom, l ? s.boom * 1.21 : 1 / 0),
      root = Math.sqrt(Math.max(0, x ** 2 - distance ** 2))
    w = Math.max(0, chase.y + root - target.y)
  }
  ;((s.lift = e ? w : lerpRef(s.lift, w, 1 - Math.exp(-n * 9))), (target.y += s.lift))
  let origin = s.eye.copy(chase)
  ;(l && s.lift > 0.001 && gl(s, t, origin),
    (s.look.yaw = -yawTowards(origin, target)),
    (s.moveYaw = Math.PI - s.look.yaw),
    camera.lookAt(origin))
}
function gl(s, { player, boss }, position2) {
  let { camera } = s,
    position3 = camera.position,
    fraction = smoothStep((s.lift / s.boom) * 3),
    magnitude = Math.hypot(player.x - position3.x, player.y + 1 - position3.y, player.z - position3.z),
    magnitude2 = Math.hypot(boss.x - position3.x, boss.y + 1.5 - position3.y, boss.z - position3.z),
    l = magnitude2 / (magnitude + magnitude2)
  ;((position2.x = lerpRef(position2.x, lerpRef(boss.x, player.x, l), fraction)),
    (position2.y = lerpRef(position2.y, lerpRef(boss.y + 1.5, player.y + 1, l), fraction)),
    (position2.z = lerpRef(position2.z, lerpRef(boss.z, player.z, l), fraction)))
  let magnitude3 = Math.hypot(boss.x - player.x, boss.y - player.y + 0.5, boss.z - player.z),
    d = Math.acos(clampRef((magnitude * magnitude + magnitude2 * magnitude2 - magnitude3 * magnitude3) / (2 * magnitude * magnitude2), -1, 1))
  camera.fov = Math.min(107, lerpRef(camera.fov, Math.max(camera.fov + 11, (d * 180) / Math.PI + 19), fraction))
}
var set = new Set(['flood', 'scatter', 'cage', 'ring', 'rays', 'wall', 'pincer', 'burst', 'spiral'])
function Ae(s) {
  return !s || s.hunting || s.ascent || s.shape === 'rush'
    ? 0
    : set.has(s.shape)
      ? 1
      : s.family === 'paws'
        ? 0.24
        : 0.58
}
function vs(s, t, n, e) {
  let { battle: battle2, time, showcase } = t
  ;(e && ((s.cross = 0), (s.ramp = -1)), (s.cross *= Math.exp(-n * 3.65)))
  for (let event of battle2.events)
    (event.kind === 'link' && event.cross && (s.cross = 1),
      (event.kind === 'parry' || event.kind === 'dive' || event.kind === 'death' || (event.kind === 'mark' && event.airborne)) &&
        (s.ramp = time))
  let a = time - s.ramp,
    c = battle2.result ? 0.31 : battle2.charging ? 0.24 : 0.13,
    l = smoothStep(a / 0.054) * (1 - smoothStep((a - c) / 0.17)),
    h = t.boss.motion === 'run' || t.attack?.running || t.boss.gait.forward > 3.15
  return (
    (s.playbackRate = showcase && !s.reduced && (!h || battle2.charging || battle2.result) ? 1 - 0.53 * l : 1),
    (s.trinity = lerpRef(s.trinity, +battle2.charging, 1 - Math.exp(-n * (battle2.charging ? 15 : 5)))),
    (s.pull = lerpRef(s.pull, +(t.player.dashing && !battle2.charging), 1 - Math.exp(-n * 12))),
    s.impact(battle2.events, n)
  )
}
function xl({ boss, player }, n) {
  let e = Math.sign(boss.impact?.side) || 1,
    sine = Math.sin(boss.yaw),
    cosine = Math.cos(boss.yaw),
    r = player.x - boss.x,
    a = player.z - boss.z,
    c = r * cosine - a * sine,
    l = r * sine + a * cosine,
    h = -1 / 0,
    yaw = boss.yaw
  for (let index = -8; index <= 8; index++) {
    let angle = index * 0.15,
      cosine2 = Math.cos(angle),
      sine2 = Math.sin(angle),
      y = c * cosine2 - l * sine2,
      w = y + 0.71 * e * cosine2 + 1.82 * sine2,
      v = clampRef(Math.abs(y) / 2.6) + 1.6 * clampRef(Math.abs(w) / 1.95),
      b = Math.abs(angleDelta(n, boss.yaw + angle)),
      M = v + 0.64 * cosine2 + 0.37 * Math.abs(sine2) - 0.32 * b
    M > h && ((h = M), (yaw = boss.yaw + angle))
  }
  return yaw
}
function bl(s, t, n, e, i, o) {
  let { battle: battle2, endAge } = t
  ;(e && ((s.sweep = null), (s.shoulder = -1), (s.pan = 0), (s.yaw = i - lerpRef(1.22, 0.31, o))),
    (e || !battle2.result) && (s.finale = null))
  let sine = Math.sin(s.yaw - i)
  Math.abs(sine) > 0.24 && (s.shoulder = Math.sign(sine))
  let l = lerpRef(1.22 + 0.27 * s.cross, battle2.kit.ranged ? 0.31 : 0.45, o),
    h = i + s.shoulder * l
  if (battle2.charging) {
    let fraction = smoothStep(battle2.trinity.t / 1.77)
    ;(s.sweep ||
      (s.sweep = {
        yaw: s.yaw,
        side: s.shoulder,
      }),
      (h = s.sweep.yaw - s.sweep.side * fraction * (s.reduced ? 0 : 1.14)))
  } else
    ((s.sweep = null),
      t.phase === 'victory' && !s.reduced
        ? ((s.finale ??= xl(t, s.yaw)), (h = s.finale))
        : battle2.result && !s.reduced && (h += s.shoulder * 0.58 * smoothStep(endAge / 3.2)))
  let d = s.reduced ? 0.59 : battle2.charging ? 1.17 : lerpRef(1.03, 1.63, o),
    u = clampRef(angleDelta(s.yaw, h) * 4.65, -d, d)
  ;((s.pan = lerpRef(s.pan, u, 1 - Math.exp(-n * 9))), (s.yaw += s.pan * n))
}
function Wo(s, t, n) {
  let { boss, player, attack: attack2, battle: battle2 } = t,
    { camera, chase } = s,
    l = s.yaw === null,
    distance = distanceBetween(boss, player),
    fraction = smoothStep((distance - 4.3) / 15.7),
    yaw = yawTowards(boss, player),
    f = vs(s, t, n, l)
  bl(s, t, n, l, yaw, fraction)
  let fraction2 = smoothStep((-Math.cos(s.yaw - yaw) - 0.19) / 0.76),
    g = (0.48 + 0.41 * fraction * (1 - 2 * fraction2)) * (1 - s.trinity),
    y = clampRef(boss.gait.forward * 0.056, -0.15, 0.74) * (1 - s.trinity),
    w = battle2.result ? smoothStep(t.endAge / 1.39) : 0,
    v = l ? 1 : 1 - Math.exp(-n * 15)
  ;((chase.x = lerpRef(chase.x, lerpRef(boss.x, player.x, g) + Math.sin(boss.yaw) * y, v)),
    (chase.z = lerpRef(chase.z, lerpRef(boss.z, player.z, g) + Math.cos(boss.yaw) * y, v)))
  let b = 1.49 + boss.y * (0.55 - 0.45 * fraction) + player.y * (0.29 + 0.36 * fraction) - w * 0.46
  chase.y = lerpRef(chase.y, lerpRef(b, 2.33, s.trinity), v)
  let M = Ae(attack2),
    fraction3 = smoothStep((3.52 - distance) / 2.03),
    fraction4 = smoothStep((0.76 - Math.abs(Math.sin(s.yaw - yaw))) / 0.61),
    x = Math.max(M * 0.41, fraction3 * (0.31 + 0.16 * fraction4)),
    C = Math.min(1.08, lerpRef(0.265 - 0.11 * s.cross, 0.084 - 0.018 * boss.y, fraction) + x + fraction2 * 0.43),
    B = lerpRef(lerpRef(C, 0.354, s.trinity), t.phase === 'victory' ? 0.194 : 0.105, w)
  s.elevation = l
    ? B
    : s.elevation + clampRef((B - s.elevation) * (1 - Math.exp(-n * 6)), -1.21 * n, 1.42 * n)
  let S = s.reduced ? 46 : 44 + 5 * s.pull + 4 * s.trinity + 3 * M - 3.6 * s.cross,
    k = Math.tan((S * Math.PI) / 360) * Math.max(1, 1.35 / camera.aspect),
    P = Math.min(95, (Math.atan(k) * 360) / Math.PI)
  camera.fov = s.lens = l ? P : lerpRef(s.lens, P, 1 - Math.exp(-n * 10))
  let E = lerpRef(7.11 + 3.69 * M - s.cross * 0.84, 11.41, s.trinity)
  ;(Lo(s, t, n, l, s.elevation, E),
    s.reduced || (camera.rotateZ(-s.pan * 0.012 + 0.014 * f * Math.sin(t.time * 91)), (camera.fov -= f * 1.96)))
}
var Ml = 180 / Math.PI,
  yn = 0.14,
  ke = 1.54,
  Vo = 1.8
function zl(s, t, shot, e, i) {
  let { camera, yaw } = s,
    { t: a, center } = shot,
    { boss } = t,
    { party: party2 } = t.battle,
    d = s.wraith?.shot !== shot,
    u = d
      ? (s.wraith = {
          shot,
          pan: 0,
        })
      : s.wraith,
    position2 = camera.position,
    sine = Math.sin(yaw),
    cosine = Math.cos(yaw),
    y = 1 / 0,
    w = -1 / 0,
    v = 1 / 0,
    b = -1 / 0
  function M(I, W, q, N, G) {
    let Y = I - center.x,
      L = W - center.z,
      ut = Y * cosine - L * sine,
      vt = Math.max(0.1, s.boom - Y * sine - L * cosine)
    ;((y = Math.min(y, Math.atan2(ut - q, vt))),
      (w = Math.max(w, Math.atan2(ut + q, vt))),
      (v = Math.min(v, Math.atan2(position2.y - G, vt))),
      (b = Math.max(b, Math.atan2(position2.y - N, vt))))
  }
  for (let party2Item of party2) M(party2Item.x, party2Item.z, 0.74, party2Item.y, party2Item.y + weaponLook(party2Item.weapon).crest)
  let sine2 = Math.sin(boss.yaw),
    cosine2 = Math.cos(boss.yaw)
  ;(M(boss.x + 2.5 * sine2, boss.z + 2.5 * cosine2, 1.1, boss.y, boss.y + 3.55),
    M(boss.x - 2.4 * sine2, boss.z - 2.4 * cosine2, 1.1, boss.y, boss.y + 2.45))
  let fraction = smoothStep((a - Vo) / 0.13),
    C = angleDelta(yawTowards(t.player, position2), yaw) * 0.32,
    B = lerpRef((w + y) * 0.39, C, fraction)
  u.pan = lerpRef(u.pan, B, d ? 1 : 1 - Math.exp(-e * 7))
  let S = lerpRef(v, b, 0.5)
  s.elevation = d ? S : lerpRef(s.elevation, S, 1 - Math.exp(-e * 18))
  let k = Math.max(w - u.pan, u.pan - y),
    P = Math.max(s.elevation - v, b - s.elevation),
    E = Math.max(0.56 / camera.aspect, Math.tan(k) / (camera.aspect * 0.88), Math.tan(P) / 0.8),
    F = Math.max(42 + 6 * smoothStep((a - ke) / 0.29), 2 * Ml * Math.atan(E))
  ;((s.lens = d ? F : Math.max(F * 0.95, lerpRef(s.lens, F, 1 - Math.exp(-e * (F > s.lens ? 20 : 6))))),
    (camera.fov = s.lens))
  let T = yaw - u.pan
  ;((s.look.yaw = -T), (s.moveYaw = Math.PI + T), camera.rotation.set(-s.elevation, T, i, 'YXZ'))
}
function jo(s, t, n, e) {
  let trinity = t.battle.trinity,
    { party: party2 } = t.battle
  if (!t.showcase || !trinity?.fusion || party2.length !== 3 || !weaponRegistry.get(party2[0].weapon)?.ranged)
    return ((s.wraith = null), !1)
  let { t: r, center } = trinity,
    c = smoothStep(r / 0.08) * (1 - smoothStep((r - 0.2) / 0.15)),
    l = smoothStep((r - 0.46) / 0.13) * (1 - smoothStep((r - 0.68) / 0.14)),
    h = smoothStep((r - 1.22) / 0.16) * (1 - smoothStep((r - ke) / 0.12))
  if (((s.playbackRate = Math.min(s.playbackRate, 1 - Math.max(0.59 * c, 0.64 * l, 0.68 * h))), r < yn))
    return !1
  let fraction = smoothStep((r - yn) / (ke - yn)),
    fraction2 = smoothStep((r - ke) / (Vo - ke)),
    yaw =
      Math.PI / 2 - trinity.angle + 1.13 + 0.77 * smoothStep((r - yn) / 0.4) - 0.66 * smoothStep((r - 0.68) / 0.84),
    sine = Math.sin(yaw),
    cosine = Math.cos(yaw),
    sine2 = Math.sin(Math.PI * fraction),
    w = 9.75 + 0.69 * sine2 - 1.23 * fraction2,
    v = center.x * cosine - center.z * sine,
    b = Math.sqrt(s.arenaLimit ** 2 - v ** 2) - center.x * sine - center.z * cosine,
    M = Math.max(0, w - b) + Math.max(0, 1 - Math.abs(b - w)) ** 2 / 4
  ;((s.yaw = yaw), (s.pan = 0), (s.shoulder = 1), (s.boom = w - M))
  let z = 3.62 + 1.28 * sine2 - 1.43 * fraction2 + 0.75 * M
  ;(s.chase.set(center.x, z, center.z), s.camera.position.set(center.x + sine * s.boom, z, center.z + cosine * s.boom))
  let A = -0.035 * sine2 + 0.009 * e * Math.sin(t.time * 91)
  return (zl(s, t, trinity, n, A), !0)
}
var vn = 180 / Math.PI
function Oo(s, { intro, boss }) {
  let { camera } = s,
    fraction = smoothStep((intro - 0.48) / 0.45),
    fraction2 = smoothStep(intro / 1.62),
    angle = boss.yaw + 0.43 - 0.26 * fraction2,
    a = 6.55 - 1.1 * fraction2
  ;(camera.position.set(boss.x + a * Math.sin(angle), 1.34 + 0.54 * fraction, boss.z + a * Math.cos(angle)),
    camera.lookAt(
      boss.x + 1.91 * Math.sin(boss.yaw),
      1.7 - 0.22 * smoothStep(intro / 0.35) + 1.15 * fraction,
      boss.z + 1.91 * Math.cos(boss.yaw),
    ),
    (camera.fov = 2 * vn * Math.atan(0.361 * Math.max(1, 1.24 / camera.aspect))))
}
function Al(s, t, n, e, i) {
  let o = lerpRef(0.82, 0.35, smoothStep((n - 2.2) / 6)) + 0.2 * s.cross
  i && ((s.yaw = t + o), (s.pan = 0), (s.shoulder = 1))
  let r = angleDelta(t, s.yaw)
  Math.abs(r) > 0.36 && (s.shoulder = Math.sign(r))
  let a = angleDelta(s.yaw, t + s.shoulder * o),
    c = lerpRef(1.68, 2.85, smoothStep((n - 1) / 5)),
    l = clampRef(4.9 * a, -c, c)
  ;((s.pan = lerpRef(s.pan, l, 1 - Math.exp(-e * 10))), (s.yaw += s.pan * e))
}
function Ho(s, t, n) {
  let { camera, chase } = s,
    { boss, player, attack: attack2 } = t,
    c = s.yaw === null,
    l = vs(s, t, n, c)
  if (jo(s, t, n, l)) return
  let distance = distanceBetween(boss, player),
    yaw = yawTowards(boss, player)
  Al(s, yaw, distance, n, c)
  let sine = Math.sin(s.yaw),
    cosine = Math.cos(s.yaw),
    fraction = smoothStep((0.4 - Math.cos(s.yaw - yaw)) / 0.93),
    fraction2 = smoothStep((4.1 - distance) / 2.9),
    fraction3 = smoothStep((player.y + boss.y) / 2.8),
    w = Math.max(Ae(attack2), fraction, fraction2 * 0.6),
    trinity = s.trinity,
    b = c ? 1 : 1 - Math.exp(-n * 17),
    M = c ? 1 : 1 - Math.exp(-n * 7),
    z = lerpRef(0.63 * fraction, 0.84, trinity)
  ;((chase.x = lerpRef(chase.x, lerpRef(player.x, boss.x, z), b)),
    (chase.z = lerpRef(chase.z, lerpRef(player.z, boss.z, z), b)),
    (chase.y = lerpRef(chase.y, 2.24 + 0.72 * player.y + 0.31 * boss.y + 1.86 * w + 0.54 * fraction3 + 1.47 * trinity, M)))
  let A = 4.48 + 1.24 * w + 0.49 * s.pull + 0.57 * fraction3 + fraction * distance * 0.57 + 4.91 * trinity
  s.boom = lerpRef(s.boom, A, M)
  let target = camera.position.set(chase.x + sine * s.boom, chase.y, chase.z + cosine * s.boom),
    magnitude = Math.hypot(target.x, target.z)
  if (magnitude > s.arenaLimit - 1) {
    let L = s.arenaLimit - Math.max(0, s.arenaLimit + 1 - magnitude) ** 2 / 4
    ;((target.x *= L / magnitude), (target.z *= L / magnitude), (target.y += (magnitude - L) * 0.69))
  }
  let yaw2 = yawTowards(player, target),
    S = angleDelta(yaw2, yawTowards(boss, target)),
    k = yaw2 + S * lerpRef(0.46, 0.68, trinity),
    P = Math.max(0.1, distanceBetween(target, player) * Math.cos(angleDelta(k, yaw2))),
    E = Math.max(0.1, distanceBetween(target, boss) * Math.cos(angleDelta(k, yaw2 + S))),
    F = Math.max(Math.atan2(target.y - player.y, P), Math.atan2(target.y - boss.y - 0.31, E)),
    T = Math.min(Math.atan2(target.y - player.y - 2.04, P), Math.atan2(target.y - boss.y - 3.11, E)),
    angle = (51 + 3.7 * s.pull + 2 * w - 3 * s.cross - 1.6 * l) / (2 * vn),
    W = Math.abs(S) * 0.59 + Math.atan2(0.99, Math.min(P, E)),
    q = Math.atan(Math.max(Math.tan(angle) * 1.35, Math.tan(Math.min(1.35, W))) / camera.aspect),
    N = Math.min(99, 2 * vn * Math.max(angle, q, (F - T) * 0.685))
  ;((s.lens = c ? N : lerpRef(s.lens, N, 1 - Math.exp(-n * (N > s.lens ? 17 : 6)))), (camera.fov = s.lens))
  let G = Math.tan(camera.fov / (2 * vn)),
    Y = lerpRef(F - Math.atan(0.61 * G), T + Math.atan(0.78 * G), 0.34)
  ;((s.elevation = c ? Y : lerpRef(s.elevation, Y, b)),
    (s.look.yaw = -k),
    (s.moveYaw = Math.PI + k),
    camera.rotation.set(-s.elevation, k, -s.pan * 0.008 + 0.011 * l * Math.sin(t.time * 91), 'YXZ'))
}
function kl(target, t) {
  let yaw = yawTowards(t.point, target),
    e
  for (let i of [-1, 1]) {
    let angle = t.initialYaw + i * 0.79,
      position2 = pt(t.point, angle, 4.8),
      a = Math.max(0, Math.hypot(position2.x, position2.z) - 12)
    for (let c of [-1, 1]) {
      let yaw2 = t.yaw + c * 1.54,
        position3 = pt(t.landing, yaw2, 6.2),
        d = Math.max(0, Math.hypot(position3.x, position3.z) - 12),
        cost = 1.45 * Math.abs(angleDelta(yaw, angle)) + Math.abs(angleDelta(angle + t.spin, yaw2)) + 0.82 * a + 0.77 * d
      ;(!e || cost < e.cost) &&
        (e = {
          angle,
          yaw: yaw2,
          cost,
          entry: 0.38 + 0.29 * smoothStep(Math.abs(angleDelta(yaw, angle)) / 2.05),
        })
    }
  }
  return e
}
function Bl(s, t, n, e, to2, o) {
  let { camera, eye, capture } = s,
    { focus } = capture,
    position2 = camera.position,
    d = focus.distanceTo(position2)
  camera.getWorldDirection(eye)
  let angle = Math.atan2(-eye.x, -eye.z),
    f = angleDelta(angle, t),
    arc = capture.arc == null || to2 === 1 ? f : capture.arc + angleDelta(capture.arc, f)
  capture.arc = arc
  let angle2 = angle + arc * to2,
    angle3 = lerpRef(Math.asin(clampRef(-eye.y, -1, 1)), n, to2)
  eye.multiplyScalar(d).add(position2).lerp(focus, to2)
  let w = lerpRef(d, e, to2),
    v = w * Math.cos(angle3),
    b = eye.x + v * Math.sin(angle2),
    M = eye.z + v * Math.cos(angle2),
    magnitude = Math.hypot(b, M),
    A = lerpRef(Math.max(s.arenaLimit, Math.hypot(position2.x, position2.z)), 12 + 0.94, to2),
    x = Math.max(0, magnitude - A),
    angle4 = Math.atan2(x * 2.25, w)
  capture.rise = lerpRef(capture.rise ?? 0, angle4, 1 - Math.exp(-o * 13))
  let B = Math.min(1.33, angle3 + capture.rise * to2),
    S = Math.max(0.4, Math.min(w * Math.cos(B), v - x))
  ;(position2.set(eye.x + S * Math.sin(angle2), eye.y + w * Math.sin(B), eye.z + S * Math.cos(angle2)), camera.lookAt(eye))
}
function Go(s, t, n) {
  let { camera, eye } = s,
    { grab, boss } = t
  if (!grab || s.high || s.reduced || s.shot === 'hunt-profile') {
    s.capture = null
    return
  }
  let { age, point, land, release, duration } = grab
  s.capture?.grab !== grab &&
    (s.capture = {
      ...kl(camera.position, grab),
      grab,
      focus: eye.clone().copy(point),
    })
  let fraction = smoothStep(age / s.capture.entry),
    fraction2 = smoothStep((age - duration + 0.9) / 0.9),
    m = fraction * (1 - fraction2),
    g = age - release,
    y = age - land,
    fraction3 = smoothStep((g + 0.38) / 0.88),
    fraction4 = smoothStep((g + 0.12) / 0.46),
    b = smoothStep((y + 0.43) / 0.5),
    M = grab.phase === 'ground' ? Math.exp(-y * 10) : 0,
    z = smoothStep(age / 0.76) * (1 - fraction3),
    { focus, angle, yaw } = s.capture,
    S = angle + (g < 0 ? angleDelta(grab.initialYaw, boss.yaw) : grab.spin) + angleDelta(angle + grab.spin, yaw) * fraction3,
    k = 1 - Math.exp(-n * lerpRef(8, 21, fraction4)),
    P = lerpRef(0.68, 0.89, fraction4),
    E = 0.076 * grab.velocity * fraction4 * (1 - b)
  ;((focus.x = lerpRef(focus.x, lerpRef(boss.x, point.x, P) + Math.sin(grab.yaw) * E, k)),
    (focus.z = lerpRef(focus.z, lerpRef(boss.z, point.z, P) + Math.cos(grab.yaw) * E, k)))
  let F = lerpRef(1.43 + 0.37 * (point.y - 1.25), 0.78 + 0.48 * point.y + 0.39 * grab.getUp, fraction4)
  focus.y = lerpRef(focus.y, F, k)
  let T = 44 - 2.5 * z + 5 * fraction4 - 3 * b + 4.1 * M,
    I = (6.05 - 1.03 * z + 1.45 * fraction4 - 1.38 * b) * Math.max(1, (0.67 - 0.1 * b) / camera.aspect),
    W = 0.19 - 0.085 * z + 0.029 * fraction4 - 0.127 * b
  ;(Bl(s, S, W, I, m, n),
    (camera.position.y += 0.092 * m * M * Math.sin(y * 49)),
    camera.rotateZ(m * (0.023 * grab.shake * (1 - fraction4) - 0.043 * grab.side * fraction4 * (1 - b) + 0.031 * M * Math.sin(y * 44))))
  let q = Math.tan((T * Math.PI) / 360) * Math.max(1, 1.14 / camera.aspect)
  if (((camera.fov = lerpRef(camera.fov, (Math.atan(q) * 360) / Math.PI, m)), camera.view?.enabled)) {
    let { offsetX, offsetY } = camera.view
    camera.setViewOffset(camera.aspect, 1, offsetX * (1 - m), offsetY * (1 - m), camera.aspect, 1)
  }
  if (t.showcase) {
    let N = 1 - smoothStep(age / 0.26),
      G = 1 - smoothStep(Math.abs(g) / 0.23),
      Y = 1 - smoothStep(Math.abs(y) / 0.21)
    s.playbackRate = 1 - 0.58 * Math.max(0.86 * N, G, Y)
  }
}
function Do(s) {
  let t, n, e, i, o
  function r() {
    ;((t = n = e = i = 0), (o = 1))
  }
  function a(l, h, d, u) {
    l <= e * (1 - i / o) ** 2 || ((t = h), (n = d), (e = l), (i = 0), (o = u))
  }
  function c(l, h, d, u) {
    if (s.reduced || s.high || l.grab) return r()
    ;((i += h), i >= o && (e = 0))
    let { camera } = s,
      elements = camera.matrixWorld.elements,
      { player, boss } = l,
      w = player.x - boss.x,
      v = player.z - boss.z,
      b = (w * elements[0] + v * elements[2]) / Math.max(1, Math.hypot(w, v))
    for (let k of d)
      if (k.kind === 'parry') a(0.7, -0.42 * b, -0.83, 0.12)
      else if (k.kind === 'hurt') {
        let P = u.slash(),
          E = l.attack?.kind === 'swipe' || l.attack?.key === 'gold-claw',
          F = E && P ? clampRef(P.velocity.x * elements[0] + P.velocity.z * elements[2], -1, 1) : b
        a(0.71, F * 0.84, E ? 0.43 : 0.82, 0.145)
      } else if (k.impact?.kick > 0 && k.joint) {
        let { kick, side = 1, overhead, travel } = k.impact,
          angle = k.actor.displayYaw ?? k.actor.yaw ?? 0,
          W = Math.cos(angle) * elements[0] - Math.sin(angle) * elements[2],
          q = overhead ? 0 : W * (travel?.x ?? 0.63 * side),
          N = overhead ? 1 : travel ? -travel.y : 0.61,
          G = clampRef(kick)
        a(0.92 * G, q, N, 0.083 + 0.102 * G)
      } else k.kind === 'dash' && a(0.11, 0, -0.69, 0.095)
    if ((u.ground > 0.015 && a(clampRef(u.ground / 0.094), 0.29 * b, 0.97, 0.19), !e)) return
    let M = i / o,
      z = Math.cos(2.45 * Math.PI * M) * (1 - M) ** 2,
      A = 0.013 * e * z * (1 - 0.68 * s.lift),
      { view, aspect } = camera,
      B = view?.enabled ? view.offsetX : 0,
      S = view?.enabled ? view.offsetY : 0
    camera.setViewOffset(aspect, 1, B + t * A, S + n * A, aspect, 1)
  }
  return (
    r(),
    {
      project: c,
      reset: r,
    }
  )
}
var gs = class extends CameraRig {
  constructor(camera, n) {
    ;(super({
      camera,
      arenaLimit: 12 + 3.8,
      actionMode: ei(),
    }),
      n && (this.recoil = Do(this)),
      (this.from = new Vector3()),
      (this.rotation = new Quaternion()),
      (this.chase = new Vector3()))
  }
  impact(t, n) {
    return this.recoil ? 0 : super.impact(t, n)
  }
  reset(high = !1) {
    ;(this.recoil?.reset(),
      super.reset(),
      (this.high = high),
      (this.shot = null),
      (this.profileSide = null),
      (this.capture = null),
      (this.blend = 1),
      (this.flare = 0),
      (this.playbackRate = 1))
  }
  get wide() {
    return this.high
  }
  focusPlayer() {
    this.high = !1
  }
  toggle() {
    this.high = !this.high
  }
  overview(t, n) {
    let { camera } = this,
      i = Math.max(1, 1.59 / camera.aspect)
    ;(n
      ? (camera.position.set(-7, 9.2 * i, t.player.z + 13 * i), camera.lookAt(-2.8, 1, t.player.z - 9))
      : (camera.position.set(0, 17.5 * 0.63 * i, 17.5 * 1.97 * i), camera.lookAt(0, 0, 17.5 * 0.14)),
      (camera.fov = 44))
  }
  track(t, n, e, i) {
    let { camera, look } = this,
      { player, boss } = t,
      origin = t.phase === 'exposed' ? t.sun : boss,
      distance = distanceBetween(player, origin)
    if (!e) {
      let M = -yawTowards(origin, player)
      look.yaw += angleDelta(look.yaw, M) * (1 - Math.exp(-4.1 * n))
    }
    this.moveYaw = Math.PI - look.yaw
    let d = i ? clampRef((player.z - position.end) / 6) : 0,
      u = 1.8 * d * clampRef(1 - Math.abs(look.yaw) * 2.5),
      f = e ? (this.actionMode ? look.distance : 6.1 * this.zoom) : 7.65 + clampRef(distance / 12) * 3,
      angle = e ? Math.max(0.075, look.pitch + 0.12 * d) : lerpRef(0.52, 0.26, clampRef(distance / 20)),
      cosine = Math.cos(angle),
      y = -Math.sin(look.yaw),
      cosine2 = Math.cos(look.yaw),
      v = 1.35 + player.y * 0.43
    if ((camera.position.set(player.x + y * cosine * f, v + Math.sin(angle) * f, player.z + cosine2 * cosine * f), !e)) {
      let magnitude = Math.hypot(camera.position.x, camera.position.z)
      if (magnitude > this.arenaLimit) {
        let z = this.arenaLimit / magnitude
        ;((camera.position.x *= z), (camera.position.z *= z), (camera.position.y += 0.72 * (magnitude - this.arenaLimit)))
      }
    }
    let b = e ? 2.75 : Math.min(distance * 0.55, 4.1)
    ;(camera.lookAt(player.x - y * b - u, v, player.z - cosine2 * b), (camera.fov = camera.aspect < 1 ? 67 : 54))
  }
  profile(t) {
    let { camera } = this,
      { boss } = t,
      i = Math.max(11, 14.2 / camera.aspect),
      o = t.path < 3 ? position.y : t.path === 3 ? position.y * (1 - clampRef((boss.motionTime - 0.57) / 1.27)) : 0,
      r = Math.max(0, boss.y - o),
      a = o + 1.37 + r * 0.72,
      c = (this.profileSide ??= t.path < 5 ? 1 : -1)
    ;(camera.position.set(boss.x + c * i, a + 0.69, boss.z - c * i * 0.22), camera.lookAt(boss.x, a, boss.z), (camera.fov = 32))
  }
  clearPass(t, n) {
    let { player, boss } = t,
      { camera, look } = this,
      sine = Math.sin(look.yaw),
      cosine = Math.cos(look.yaw),
      l = boss.x - player.x + Math.sin(boss.yaw) * boss.speed * 0.19,
      h = boss.z - player.z + Math.cos(boss.yaw) * boss.speed * 0.19,
      d = h * cosine - l * sine,
      u = Math.abs(l * cosine + h * sine),
      f = clampRef((3.6 - u) / 2) * clampRef((d + 2.7) / 3.1) * clampRef((this.boom + 3 - d) / 2),
      m = t.integrated ? 0.69 * Ae(t.attack) : 0,
      g = Math.max(f, m) * (1 - this.trinity)
    if (((this.lift = lerpRef(this.lift, g, 1 - Math.exp(-n * (g > this.lift ? 13 : 3)))), this.lift < 0.002))
      return
    let position2 = camera.position
    camera.getWorldDirection(this.eye).multiplyScalar(this.boom).add(position2)
    let w = Math.max(0, this.arenaLimit - Math.hypot(position2.x, position2.z)),
      v = Math.min(w, 2.9 * this.lift)
    ;((position2.x -= sine * v), (position2.z += cosine * v), (position2.y += 4.8 * this.lift), camera.lookAt(this.eye), (camera.fov += 6 * this.lift))
    let { offsetX, offsetY } = camera.view
    camera.setViewOffset(camera.aspect, 1, offsetX, offsetY + this.lift * 0.14, camera.aspect, 1)
  }
  shotFor(t, n, e, { hunt, integrated, film, intro, phase }) {
    return this.high
      ? n
        ? 'span'
        : 'arena'
      : film && e && integrated && !t && !this.side && !this.reduced && phase !== 'victory'
        ? intro != null
          ? 'opening'
          : 'player'
        : e && integrated && !t
          ? this.side
            ? 'hunt-profile'
            : 'fight'
          : e && hunt && !t
            ? this.side
              ? 'hunt-profile'
              : 'hunt'
            : e && this.side
              ? 'profile'
              : t
                ? 'entry'
                : e
                  ? 'watch'
                  : this.actionMode
                    ? 'follow'
                    : 'duel'
  }
  update(t, n, e = 0, i = !1, o = !1) {
    let { camera } = this,
      a = t.phase === 'entry',
      c = a && t.player.z > position.end,
      shot = this.shotFor(a, c, i, t),
      h = this.shot !== shot
    if (h) {
      ;(this.from.copy(camera.position),
        this.rotation.copy(camera.quaternion),
        (this.fromZoom = camera.fov),
        (this.fromOffset = camera.view?.enabled ? camera.view.offsetY : 0),
        (this.fromSky = this.flare),
        (this.duration = this.high || this.shot === 'arena' || this.shot === 'span' ? 0.82 : 0.35))
      let u = this.shot === 'opening' || (this.shot === 'player' && shot === 'fight')
      ;((this.blend = !this.shot || this.reduced || u ? 1 : 0),
        (this.shot = shot),
        (this.yaw = null),
        (this.boom = this.look.distance),
        (this.lift = 0),
        (this.playbackRate = 1))
    }
    ;(camera.view?.enabled && camera.clearViewOffset(),
      shot === 'opening'
        ? Oo(this, t)
        : shot === 'player'
          ? Ho(this, t, n)
          : shot === 'fight'
            ? Wo(this, t, n)
            : shot === 'hunt' || shot === 'hunt-profile'
              ? qo(this, t, n, this.side)
              : shot === 'profile'
                ? this.profile(t)
                : this.high
                  ? this.overview(t, c)
                  : a || i
                    ? this.track(t, n, a, c)
                    : this.actionMode
                      ? (this.follow(t.battle, n), (t.integrated || t.hunt) && this.clearPass(t, n))
                      : (h || camera.position.copy(this.chase),
                        super.update(t.battle, n, o),
                        this.chase.copy(camera.position)),
      (this.blend = Math.min(1, this.blend + n / this.duration)))
    let d = Ps.smootherstep(this.blend, 0, 1)
    if (((this.flare = t.overview = lerpRef(this.fromSky, +(shot === 'arena'), d)), d < 1)) {
      ;(camera.position.lerp(this.from, 1 - d),
        camera.quaternion.slerp(this.rotation, 1 - d),
        (camera.fov = lerpRef(this.fromZoom, camera.fov, d)))
      let u = camera.view?.enabled ? camera.view.offsetY : 0
      camera.setViewOffset(camera.aspect, 1, 0, lerpRef(this.fromOffset, u, d), camera.aspect, 1)
    }
    if ((Go(this, t, n), !this.recoil && !this.reduced && !this.high)) {
      let attack2 = t.battle.attack
      if (t.integrated && attack2?.id === 'hurt') {
        let f = clampRef(1 - (t.battle.clock - attack2.start) / 0.25)
        camera.fov += attack2.knockback * 0.265 * f * f
      }
      ;((camera.position.y += Math.sin(t.time * 135) * e), (camera.position.x += Math.sin(t.time * 192) * e))
    }
    ;(camera.updateProjectionMatrix(), camera.updateMatrixWorld())
  }
}
function Yo(s, { solo = !1 } = {}) {
  return new gs(s, solo)
}
var El = {
    hide: 2,
    marble: 2,
    flinch: 3,
    break: 2,
    maul: 1,
    snap: 1,
    claw: 1,
    rush: 1,
    halo: 1,
  },
  Xo = Object.fromEntries(
    Object.entries(El).map(([s, t]) => [
      'lion-' + s,
      Array.from(
        {
          length: t,
        },
        (n, e) => '/app/bosses/lion/foley/' + s + (t > 1 ? '-' + (e + 1) : '') + '.mp3',
      ),
    ]),
  ),
  Wt = (s, t, gap, priority = !1, resonant = !1) => ({
    layers: [['lion-' + s, t, 1, 0.052]],
    gap,
    priority,
    resonant,
  })
function Uo(s, t, gap, priority, hold) {
  let bank = 'lion-' + s
  return {
    layers: [[bank, t, 1, 0.04]],
    gap,
    call: {
      bank,
      priority,
      hold,
      duck: 0.9,
    },
  }
}
var $o = {
    hide: Wt('hide', 0.42, 95),
    marble: Wt('marble', 0.87, 180, !0, !0),
    crush: Wt('maul', 0.69, 175, !0),
    clamp: Wt('snap', 0.73, 240, !0),
    claw: Wt('claw', 0.53, 105),
    bound: Wt('rush', 0.59, 220),
    halo: Wt('halo', 0.61, 220, !0, !0),
    collapse: Wt('marble', 0.93, 640, !0, !0),
    wound: Uo('flinch', 0.81, 1230, 2, 0.25),
    buckle: Uo('break', 1.02, 940, 3.5, 0.49),
  },
  set2 = new Set(['stone-skip', 'fault-line', 'furrows', 'fracture']),
  Cl = (s) => s.family === 'paws' || s.family === 'tail' || s.kind === 'swipe' || s.kind === 'bite'
function Zo(s) {
  let t, n, e, i, o
  function r(c, l) {
    let { boss, attack: attack2 } = l
    return !attack2 || (c !== 'land' && c !== 'swipe')
      ? !1
      : (me.has(attack2.key) || set2.has(attack2.key)
          ? s('marble', boss, l)
          : Ne(attack2) || s('halo', boss, l, 1, attack2.family === 'tail' ? 1.24 : 0.95),
        !0)
  }
  function a(c) {
    let { time, boss, attack: attack2, grab, battle: battle2 } = c,
      { impact, reaction } = boss
    if ((t !== boss && ((t = boss), (o = -1 / 0), (i = e = n = null)), grab)) {
      e = impact
      return
    }
    if (impact && impact !== e) {
      e = impact
      let strength = impact.strength
      s('hide', boss, c, 0.35 + 0.65 * strength, 1.28 - 0.44 * strength)
      let finishing = battle2.trinity?.finishing,
        z = reaction?.broken && reaction !== i,
        A = !reaction?.broken && strength >= 0.94 && time - o >= 0.57
      finishing || (!battle2.charging && (z || A))
        ? (z && (i = reaction), s('buckle', boss, c, 1, z ? 0.91 : 1.04), (o = time))
        : !battle2.charging &&
          !attack2?.retaliation &&
          !reaction?.broken &&
          strength >= 0.5 &&
          time - o >= 1.23 &&
          (s('wound', boss, c, 0.7 + 0.3 * strength, 1.18 - 0.24 * strength), (o = time))
    }
    if (!attack2 || n === attack2 || battle2.charging) return
    let y = Cl(attack2)
    if (!y && !Ne(attack2) && !me.has(attack2.key)) return
    let w = attack2.wind - attack2.elapsed,
      v = attack2.seizes ? 1.17 : 1
    w > (y ? 0.25 : 0.37) / v ||
      w < 0.04 ||
      ((n = attack2),
      s(y ? 'claw' : 'bound', boss, c, 1, v),
      !attack2.hunting && Ne(attack2) && s(attack2.seizes ? 'bite' : 'snarl', boss, c, 0.74, attack2.seizes ? 0.96 : 1.03))
  }
  return {
    resolve: r,
    update: a,
  }
}
var $t = {
  roar: {
    bank: 'roar',
    takes: 3,
    gain: 1.21,
    gap: 4700,
    priority: 3,
    hold: 0.91,
    duck: 0.55,
  },
  growl: {
    bank: 'stalk',
    takes: 5,
    gain: 0.79,
    gap: 5250,
    priority: 1,
    hold: 0.44,
    duck: 0.86,
  },
  snarl: {
    bank: 'strike',
    takes: 7,
    gain: 1.26,
    gap: 1120,
    priority: 3,
    hold: 0.52,
    duck: 0.59,
  },
  bite: {
    bank: 'bite',
    takes: 4,
    gain: 1.19,
    gap: 1150,
    priority: 3,
    hold: 0.48,
    duck: 0.61,
  },
  wound: {
    bank: 'grunt',
    takes: 7,
    gain: 0.8,
    gap: 1830,
    priority: 2,
    hold: 0.26,
    duck: 0.8,
  },
  rage: {
    bank: 'rage',
    takes: 5,
    gain: 1.42,
    gap: 1200,
    priority: 4,
    hold: 0.75,
    duck: 0.46,
  },
  death: {
    bank: 'death',
    takes: 2,
    gain: 1.2,
    gap: 3e3,
    priority: 5,
    hold: 3.5,
    duck: 0.53,
  },
}
function Ko(s) {
  let { takes } = Object.values($t).find((n) => n.bank === s)
  return Array.from(
    {
      length: takes,
    },
    (n, e) => '/app/bosses/lion/voice/' + s + '-' + String.fromCharCode(97 + e) + '.mp3',
  )
}
function Qo(s, random = Math.random) {
  let set3 = new Set(),
    e,
    i
  function o() {
    return s.length > 1 || (s.length === 1 && e !== s[0])
  }
  function r() {
    if (!o()) return
    set3.size === s.length && set3.clear()
    let a = s.filter((c) => c !== e && !set3.has(c) && (s.length < 4 || c !== i))
    return ((i = e), (e = a[Math.floor(random() * a.length)]), set3.add(e), e)
  }
  return {
    get count() {
      return o() ? s.length : 0
    },
    next: r,
  }
}
function Jo(s) {
  let t,
    n = 0
  function e(c) {
    t?.source === c && ((n = s.currentTime + 0.33), (t = null))
  }
  function i(c) {
    return c.priority === $t.growl.priority
      ? !t && s.currentTime >= n
      : t
        ? c.priority === $t.wound.priority
          ? s.currentTime >= t.hold + (t.priority === $t.rage.priority ? 0.43 : 0)
          : c.priority > t.priority || s.currentTime >= t.hold
        : !0
  }
  function o(c, source, gain, panner) {
    let currentTime = s.currentTime
    if (t) {
      let gain2 = t.gain.gain
      ;(gain2.cancelScheduledValues(currentTime),
        gain2.setValueAtTime(gain2.value, currentTime),
        gain2.linearRampToValueAtTime(0, currentTime + 0.046),
        t.source.stop(currentTime + 0.05))
    }
    t = {
      source,
      gain,
      panner,
      level: gain.gain.value,
      hold: currentTime + c.hold,
      priority: c.priority,
    }
  }
  function r(c, l) {
    if (!t) return
    let currentTime = s.currentTime
    ;(t.panner?.pan.setTargetAtTime(c, currentTime, 0.046), t.gain.gain.setTargetAtTime(t.level * l, currentTime, 0.064))
  }
  function a() {
    ;((t = null), (n = 0))
  }
  return {
    accepts: i,
    start: o,
    free: e,
    follow: r,
    reset: a,
  }
}
var Il = Object.fromEntries(
    Object.entries($t).map(([s, t]) => [
      s,
      {
        gap: t.gap,
        layers: [[t.bank, t.gain, 1, 0.034]],
        call: t,
      },
    ]),
  ),
  tr = {
    ...Il,
    pad: {
      gap: 44,
      layers: [
        ['stone', 0.29, 0.71, 0.1],
        ['body', 0.16, 1.87, 0.1],
      ],
    },
    landing: {
      gap: 95,
      layers: [
        ['stone', 0.59, 0.58, 0.08],
        ['body', 0.48, 1.03, 0.09],
        ['land', 0.98, 0.58, 0.07, 0.1],
        ['dash', 0.32, 0.72, 0.07],
      ],
    },
    skid: {
      gap: 139,
      layers: [['grit', 0.2, 0.92, 0.13]],
    },
    scuff: {
      gap: 290,
      layers: [
        ['grit', 0.29, 1.09, 0.11],
        ['stone', 0.18, 0.75, 0.08],
      ],
    },
    brace: {
      gap: 370,
      layers: [
        ['grit', 0.34, 0.77, 0.1],
        ['stone', 0.29, 0.61, 0.08],
        ['land', 0.55, 0.66, 0.06, 0.09],
      ],
    },
    breath: {
      gap: 940,
      yields: $t.growl,
      layers: [['breath', 0.16, 1, 0.06]],
    },
    swat: {
      gap: 155,
      layers: [
        ['wind', 0.49, 1.26, 0.1],
        ['dash', 0.42, 1.29, 0.08, 0.06],
      ],
    },
    rush: {
      gap: 350,
      layers: [
        ['wind', 0.54, 0.76, 0.04],
        ['dash', 0.48, 0.76, 0.05],
      ],
    },
    lunge: {
      gap: 500,
      layers: [
        ['bk_leap', 0.46, 0.92, 0.11],
        ['wind', 0.39, 0.97, 0.07],
      ],
    },
    draw: {
      gap: 440,
      layers: [
        ['boss_swing', 0.36, 1.01, 0.09],
        ['prism', 0.21, 0.84, 0.06],
      ],
    },
    paw: {
      gap: 100,
      layers: [
        ['land', 0.56, 0.71, 0.055],
        ['stone', 0.095, 0.64, 0.05],
      ],
    },
    clamp: {
      gap: 350,
      priority: !0,
      layers: [
        ['body', 0.54, 1.39, 0.09],
        ['armor_ring', 0.19, 0.84, 0.11],
        ['grit', 0.31, 1.12, 0.07],
      ],
    },
    wrench: {
      gap: 115,
      priority: !0,
      layers: [
        ['wind', 0.45, 1.47, 0.13],
        ['grit', 0.29, 0.9, 0.21],
        ['body', 0.18, 1.81, 0.11],
      ],
    },
    fling: {
      gap: 450,
      resonant: !0,
      priority: !0,
      layers: [
        ['wind', 0.83, 0.66, 0.04],
        ['dash', 0.72, 0.71, 0.05, 0.09],
        ['armor_ring', 0.1, 1.14, 0.08],
      ],
    },
    slam: {
      gap: 450,
      resonant: !0,
      priority: !0,
      duck: {
        hold: 0.37,
        duck: 0.44,
      },
      layers: [
        ['body', 0.82, 0.96, 0.04],
        ['bk_slam', 0.48, 0.86, 0.07, 0.013],
        ['land', 0.93, 0.64, 0.07, 0.11],
        ['stone', 0.46, 0.71, 0.09],
        ['hero_hurt', 0.36, 0.94, 0.06],
      ],
    },
    body: {
      gap: 54,
      priority: !0,
      layers: [
        ['body', 0.46, 1.34, 0.088],
        ['grit', 0.32, 0.87, 0.18],
        ['stone', 0.41, 0.94, 0.16],
      ],
    },
    bounce: {
      gap: 260,
      priority: !0,
      layers: [
        ['body', 0.31, 1.58, 0.08],
        ['grit', 0.44, 0.65, 0.06],
        ['stone', 0.36, 0.86, 0.1],
      ],
    },
    crush: {
      gap: 230,
      resonant: !0,
      layers: [
        ['body', 0.41, 1.13, 0.06],
        ['bk_slam', 0.3, 0.87, 0.07, 0.02],
        ['land', 0.68, 0.62, 0.11, 0.079],
        ['armor_ring', 0.11, 0.71, 0.09],
      ],
    },
    collapse: {
      gap: 800,
      resonant: !0,
      layers: [
        ['body', 0.73, 0.79, 0.04],
        ['land', 0.91, 0.54, 0.04, 0.08],
        ['stone', 0.47, 0.62, 0.11],
        ['grit', 0.28, 0.73, 0.05],
      ],
    },
    land: {
      gap: 240,
      resonant: !0,
      layers: [
        ['body', 0.52, 1.02, 0.04],
        ['bk_slam', 0.46, 1.01],
        ['land', 0.8, 0.83, 0.06, 0.1],
      ],
    },
    charge: {
      gap: 770,
      resonant: !0,
      layers: [['sk_trinity_charge', 0.27, 0.93, 0]],
    },
    flood: {
      gap: 590,
      resonant: !0,
      layers: [
        ['nova', 0.65, 0.92, 0.04],
        ['sk_trinity_slam', 0.53, 1.06],
        ['armor_ring', 0.15, 0.73],
      ],
    },
  }
var Tt = 22050,
  er = {
    growl: 1.43,
    snarl: 0.72,
    breath: 0.77,
    grit: 0.21,
    body: 0.48,
  }
function Zt(s, t) {
  let n = Math.exp((-Math.PI * t) / Tt),
    e = 1 - n,
    i = 2 * n * Math.cos((TAU * s) / Tt),
    o = 0,
    r = 0,
    a = 0
  return (c) => {
    let l = e * (c - a) + i * o - n ** 2 * r
    return ((a = c), (r = o), (o = l), o)
  }
}
function Fl(s, t) {
  let n = 0.95 + t() * 0.1,
    e = Zt(83 * n, 109),
    i = Zt(728 * n, 831),
    o = Zt(2193 * n, 1252),
    angle = 0,
    a = 0
  for (let index = 0; index < s.length; index++) {
    let l = index / Tt,
      h = t() * 2 - 1,
      d = Math.exp(-l * 42),
      u = (46 + 124 * d + 43 * Math.exp(-l * 10)) * n
    angle += (TAU * u) / Tt
    let f = Math.sin(angle) + 0.37 * Math.sin(angle * 2.18) + 0.23 * Math.sin(angle * 3.7)
    ;((a *= 0.994), t() < 0.0017 && (a += t()))
    let m = i(h) * d * 2.7 + o(h) * (d + a * 0.29),
      g = (f * 0.73 + 4.2 * e(h)) * Math.exp(-l * 10.8),
      y = clampRef(l / 0.002) * clampRef((s.length - index - 1) / 810)
    s[index] = 0.92 * y * Math.tanh(g + m)
  }
}
function Tl(s, t, n) {
  let e = er[t],
    i = seededRandom(11719 + 301 * n + 83 * Math.round(e * Tt)),
    buffer = s.createBuffer(1, Math.ceil(Tt * e), Tt),
    channelData = buffer.getChannelData(0)
  if (t === 'body') return (Fl(channelData, i), buffer)
  let a = t === 'grit',
    c = t === 'breath',
    l = t === 'snarl',
    h = (0.83 + i() * 0.12) * (l ? 1.17 : 1),
    d = Zt(154 * h, 126),
    u = Zt(443 * h, 207),
    f = Zt(938 * h, 381),
    m = Zt(2310 * h, 1310),
    g = 0,
    y = 1,
    w = 0,
    v = 0,
    b = 0,
    M = 0,
    z = 0
  for (let index = 0; index < channelData.length; index++) {
    let x = index / Tt,
      C = index / (channelData.length - 1),
      B = i() * 2 - 1
    w += 0.026 * (B - w)
    let sine = Math.sin(Math.PI * C ** 0.81)
    b += (B - b) * 0.0019
    let k = (22 + 42 * sine + 9 * Math.sin(x * 34) + 140 * b) * h * y
    ;((g += k / Tt), g >= 1 && ((g -= 1), (y = 0.73 + 0.65 * i()), (z = 0.75 + 0.79 * i())))
    let P = B * (0.9 + 0.5 * Math.sin(TAU * g))
    M += (Math.exp(-g * 14) * z - M) * 0.24
    let E = c || a ? B : (M * sine + 0.28) * P * 3.5 + (M - 0.07) * 0.42,
      F = d(E),
      T = u(E),
      I = f(E),
      W = m(P),
      q = a
        ? (0.71 * W + I + 0.58 * T + 0.42 * F) * (0.4 + 3.8 * Math.abs(w))
        : c
          ? 2.8 * F + 0.77 * T + 0.28 * I + 0.075 * W
          : 2.6 * F + 1.6 * T + I * 0.37 * sine + 0.05 * W,
      G =
        clampRef(x / (a ? 0.006 : l ? 0.062 : c ? 0.145 : 0.23)) *
        (1 - C) *
        (0.31 + 1.36 * sine) *
        (0.72 + 0.39 * w + (c ? 4.4 : 2.4) * b)
    ;((channelData[index] = G * Math.tanh(q * 1.72)), (v = Math.max(v, Math.abs(channelData[index]))))
  }
  for (let index2 = 0; index2 < channelData.length; index2++) channelData[index2] *= 0.9 / v
  return buffer
}
function nr(s, t) {
  if (!Object.hasOwn(er, t)) return
  let n = []
  return {
    count: 3,
    previous: -1,
    take: (e) => (n[e] ??= Tl(s, t, e)),
  }
}
function sr(s, t, n = !1) {
  let e = n ? Zo(b) : null,
    i = 1,
    o = 0,
    r,
    a,
    c,
    l,
    h,
    d,
    u,
    f,
    m,
    g,
    y,
    w,
    v
  function b(x, position2, B, S = 1, k = 1) {
    let P = position2.x - B.player.x,
      E = position2.z - B.player.z,
      magnitude = Math.hypot(P, E),
      T = (0.81 * (P * i + E * o)) / Math.max(5.7, magnitude),
      I = 1 / (1 + (magnitude / 12.5) ** 2)
    s(x, T, S * I, k)
  }
  function M(x, position2, B, S) {
    if (B.phase === 'fight' && !(e && x === 'wound')) {
      if (e && x === 'landing') return b('marble', position2, B, S)
      if (x === 'pad' || x === 'landing' || x === 'skid' || x === 'scuff' || x === 'brace')
        b(x, position2, B, S, 1.08 - 0.14 * S)
      else if (x === 'wound') {
        let { reaction } = B.boss
        if (
          S < 0.64 ||
          B.grab ||
          B.attack?.retaliation ||
          (reaction?.broken && (reaction === u || reaction.duration - reaction.age < 0.4)) ||
          (!reaction?.broken && B.predator?.provoked && Math.hypot(position2.x - B.player.x, position2.z - B.player.z) < 4.2)
        )
          return
        ;((u = reaction), b('wound', position2, B, 0.54 + 0.65 * S, 1.21 - 0.29 * S))
      } else if (x === 'ambush' || (x === 'tell' && B.hunt))
        B.attack?.kind === 'pounce'
          ? b('lunge', position2, B, 1.04)
          : B.attack?.kind === 'rush' && b('draw', position2, B, 0.76, 1.13)
      else if (x === 'tell') {
        let k = B.attack?.flood || B.attack?.gate || B.attack?.wind > 1.46
        ;(b(k ? 'roar' : 'growl', position2, B, k ? 1.24 : 1.02),
          me.has(B.attack?.key) ? b('lunge', position2, B, 1.1, 0.89) : k || b('draw', position2, B, 0.86))
      } else x === 'roar' ? b('roar', position2, B, 1.18) : x === 'evade' && s(x)
    }
  }
  function z(x, position2, B, S = 1) {
    let { player, grab, boss } = B,
      F = (position2.x - player.x) * i + (position2.z - player.z) * o,
      T = x === 'wrench' ? (grab?.shake ?? 0) : 0,
      angle = x === 'fling' ? (grab?.yaw ?? boss.yaw) : 0,
      W = T * (i * Math.cos(boss.yaw) - o * Math.sin(boss.yaw)),
      q = x === 'fling' ? i * Math.sin(angle) + o * Math.cos(angle) : 0,
      N = clampRef(0.31 * F + 0.36 * W + 0.32 * q, -0.66, 0.66),
      G = x === 'body' ? 1.31 - 0.41 * S : 1.13 - 0.13 * S,
      Y = x === 'body' ? S ** 0.72 : S
    s(x, N, Y, G)
  }
  function A(x, C, B) {
    let { boss, attack: attack2, hunt } = x
    if (x.phase !== 'fight' || !C) return
    ;(B && ((i = B.matrixWorld.elements[0]), (o = B.matrixWorld.elements[2])), e?.update(x))
    let reaction = boss.reaction
    if (attack2?.retaliation && f !== attack2) {
      f = attack2
      let N = reaction?.broken || reaction?.power > 0.7
      m !== boss || (N && x.time - g > 4.1)
        ? ((m = boss), (g = x.time), b('rage', boss, x, 1, attack2.kind === 'bite' ? 0.94 : 1.035))
        : attack2.kind === 'bite'
          ? ((y = attack2), b('bite', boss, x, 1.11, N ? 0.89 : 1.03))
          : b('snarl', boss, x, 1.09, N ? 0.91 : 1.04)
    }
    let { grab } = x
    if (grab) {
      if (
        (grab.age >= grab.release - 0.09 && v !== grab
          ? ((v = grab), b('roar', boss, x, 1.02, 1.1))
          : grab.age >= 0.43 &&
            grab.age < grab.release - 0.44 &&
            w !== grab &&
            y !== attack2 &&
            ((w = grab), b('bite', boss, x, 1.05, 0.91)),
        t && grab.age >= grab.release)
      ) {
        let N = boss.x - x.player.x,
          G = boss.z - x.player.z,
          magnitude = Math.hypot(N, G),
          L = (0.71 * (N * i + G * o)) / Math.max(5.7, magnitude),
          ut = 1 / (1 + (magnitude / 10.2) ** 2)
        t(L, ut)
      }
      return
    }
    if (
      ((!reaction?.broken || reaction.age < 0) && (h = null),
      !attack2?.retaliation &&
        !x.predator?.provoked &&
        reaction?.broken &&
        reaction.age >= reaction.duration - 0.2 &&
        reaction.age < reaction.duration &&
        (h !== boss || d !== reaction.serial) &&
        ((h = boss), (d = reaction.serial), b('snarl', boss, x, 0.73 + 0.39 * reaction.power, 0.91 + 0.08 * reaction.power)),
      !hunt)
    )
      return
    let T = clampRef(hunt.effort),
      I = Math.cos(boss.gait.breath ?? 0) < 0
    if ((r !== hunt && ((r = hunt), (c = I), (l = !1), (a = null)), reaction && !attack2?.retaliation)) {
      c = I
      return
    }
    if (
      (hunt.mode === 'chase' && !l && boss.speed > 3.6 && (b('growl', boss, x, 0.87 + 0.36 * T), (l = !0)),
      hunt.mode !== 'chase' && (l = !1),
      !attack2 && !c && I && !boss.recovery?.interrupted && b('breath', boss, x, 0.32 + 0.79 * T, 0.86 + 0.36 * T),
      (c = I),
      !attack2 || a === attack2)
    )
      return
    let W = attack2.wind - attack2.elapsed,
      q = attack2.kind === 'pounce' ? attack2.airTime : attack2.kind === 'swipe' ? 0.09 : 0.17
    W > q ||
      ((a = attack2),
      attack2.retaliation ||
        (attack2.kind === 'bite'
          ? ((y = attack2), b('bite', boss, x, 1, 1.06))
          : b('snarl', boss, x, 1, attack2.kind === 'pounce' ? 0.91 : attack2.kind === 'rush' ? 0.98 : 1.07)),
      !e && (attack2.kind === 'swipe' ? b('swat', boss, x) : attack2.kind === 'rush' && b('rush', boss, x)))
  }
  return {
    hunt: M,
    update: A,
    contact: z,
    resolve: e?.resolve,
  }
}
function Pl(s) {
  let sampleRate = s.sampleRate,
    n = seededRandom(203111),
    buffer = s.createBuffer(2, Math.ceil(0.93 * sampleRate), sampleRate)
  for (let index = 0; index < 2; index++) {
    let channelData = buffer.getChannelData(index),
      r = index ? [0.049, 0.072, 0.119] : [0.038, 0.085, 0.106],
      a = 0
    for (let c = Math.ceil(0.054 * sampleRate); c < channelData.length; c++) {
      let l = c / sampleRate - 0.054
      ;((a += (n() * 2 - 1 - a) * 0.33), (channelData[c] = a * 0.0056 * Math.sqrt(48e3 / sampleRate) * Math.exp(-l * 7.4)))
    }
    for (let [c, l] of r.entries()) channelData[Math.floor(l * sampleRate)] += 0.124 * (-0.73) ** c
  }
  return buffer
}
function _l(s, t) {
  if (!s.createWaveShaper || !s.createBiquadFilter) return
  let waveShaper = s.createWaveShaper()
  waveShaper.curve = Float32Array.from(
    {
      length: 1025,
    },
    (i, o) => 0.24 * Math.tanh((o / 512 - 1) * 4.8),
  )
  let biquadFilter = s.createBiquadFilter()
  return ((biquadFilter.type = 'highpass'), (biquadFilter.frequency.value = 255), (biquadFilter.Q.value = 0.68), waveShaper.connect(biquadFilter).connect(t), waveShaper)
}
function ir(s, t) {
  let n = _l(s, t),
    buffer = s.createConvolver ? Pl(s) : null,
    i
  function o(a, c, l) {
    ;(a.connect(t),
      c && n && a.connect(n),
      !(!buffer || !(c || l)) &&
        (i || ((i = s.createConvolver()), (i.normalize = !1), (i.buffer = buffer), i.connect(t)), a.connect(i)))
  }
  function r() {
    ;(i?.disconnect(), (i = null))
  }
  return {
    route: o,
    reset: r,
  }
}
var or = {
  stone: stoneSamples,
  bell: [foleyUrl('bell')],
  arrival: [foleyUrl('arrival')],
}
var ar = {
  wind: 2,
  prism: 1,
  nova: 1,
}
function Rl(s, t) {
  let map = new Map(),
    e = (a) => (a === 'voices' && !s.speech ? 0 : s.levels[a])
  function i(a, vocal, resonant, channel) {
    let d = vocal ? 'call' : resonant ? 'impact' : channel,
      u = map.get(d)
    if (!u) {
      let gain = s.ctx.createGain()
      ;((gain.gain.value = e(channel)),
        t.route(gain, vocal, resonant),
        (u = {
          node: gain,
          channel,
          vocal,
          resonant,
        }),
        map.set(d, u))
    }
    a.connect(u.node)
  }
  function o() {
    let a = !1
    for (let [c, l] of map) {
      let h = e(l.channel)
      ;(s.setGain(l.node, h, !1), !h && (map.delete(c), (l.vocal || l.resonant) && (a = !0)))
    }
    if ((s.ducking && !e(s.ducking) && s.duck(null), !!a)) {
      t.reset()
      for (let { node, vocal, resonant } of map.values())
        (!vocal && !resonant) || (node.disconnect(), t.route(node, vocal, resonant))
    }
  }
  function r() {
    for (let { node } of map.values()) node.disconnect()
    ;(map.clear(), t.reset())
  }
  return {
    route: i,
    applyLevels: o,
    reset: r,
  }
}
var Be = class extends AudioMixer {
    connectOutput(t) {
      ;((this.master = this.ctx.createGain()),
        this.master.connect(t),
        this.applyVolume(!0),
        (this.output = this.ctx.createGain()),
        (this.output.gain.value = 0.78),
        this.output.connect(this.master))
    }
    applyVolume(t = !1) {
      this.setGain(this.master, this.volume, t)
    }
    applyLevels(t = !1) {
      ;(super.applyLevels(t), this.arena?.applyLevels())
    }
    score(t) {
      t.phase !== 'fight' ||
        !t.integrated ||
        t.boss.hp > 0.5 ||
        this.theme !== 'music_combat' ||
        ((this.theme = 'music_rage'), this.mix())
    }
    duck(t) {
      if (!this.output) return
      this.ducking = t && (t.bank ? 'voices' : 'effects')
      let gain = this.output.gain,
        currentTime = this.ctx.currentTime
      gain.cancelScheduledValues(currentTime)
      let i = t?.duck ?? 1
      ;(gain.setTargetAtTime(0.78 * i, currentTime, t ? 0.017 : 0.072), t && gain.setTargetAtTime(0.78, currentTime + t.hold, 0.14))
    }
    load(t) {
      if (t !== 'boss_death_3' && t !== 'boss_roar_5') return super.load(t)
    }
  },
  rr = {
    ...tr,
    jump: {
      gap: 150,
      layers: [
        ['dash', 0.18, 1.23],
        ['stone', 0.09, 0.92],
      ],
    },
    evade: {
      gap: 180,
      layers: [['evade', 0.26, 1.15]],
    },
    swing: {
      gap: 105,
      layers: [
        ['wind', 0.61, 1.05, 0.08],
        ['hero_swing_heavy', 0.38, 1.11, 0.08],
      ],
    },
    hit: {
      gap: 80,
      layers: [['hit_boss', 0.37, 1.03, 0.055]],
    },
    hurt: {
      gap: 240,
      layers: [
        ['hit_hero', 0.38],
        ['hero_hurt', 0.26],
      ],
    },
    counter: {
      gap: 180,
      resonant: !0,
      layers: [
        ['parry', 0.68],
        ['armor_ring', 0.21, 1.19],
      ],
    },
    win: {
      gap: 1800,
      layers: [
        ['bell', 0.2],
        ['arrival', 0.29, 1, 0],
      ],
    },
    down: {
      gap: 1500,
      layers: [
        ['land', 0.78, 0.67],
        ['hero_hurt', 0.35, 0.83],
      ],
    },
  }
function Nl(s) {
  return or[s] ?? cueFiles(s).map((t) => assetRoot + 'audio/' + t)
}
function ql(s, t, n) {
  let e = ar[t]
  return {
    previous: -1,
    count: e,
    take(i) {
      return (
        n.has(t) ||
          n.set(
            t,
            Array.from(
              {
                length: e,
              },
              (o, r) => si(s, t, r),
            ),
          ),
        n.get(t)[i]
      )
    },
  }
}
function Ll(s) {
  if (s.next) return s.next()
  let t = Math.floor(Math.random() * s.count)
  return ((s.previous = t === s.previous ? (t + 1) % s.count : t), s.take(s.previous))
}
function cr(s, { solo = !1 } = {}) {
  let n = solo
      ? {
          ...rr,
          ...$o,
        }
      : rr,
    battle2,
    i,
    o,
    arena,
    a = s instanceof Be,
    c = !1,
    set3 = new Set(),
    map = new Map(),
    map2 = new Map(),
    map3 = new Map(),
    f = sr(v, (z, A) => o?.follow(z, A), solo)
  function m() {
    ;(map3.clear(), o?.reset(), arena?.reset(), s?.duck(null), map2.clear())
    for (let set3Item of set3) set3Item.stop()
    set3.clear()
  }
  function g() {
    if (battle2.state === 'running')
      for (let [z, { pan, until, volume, pitch }] of map3)
        performance.now() > until ? map3.delete(z) : map.get(n[z].layers[0][0]).count && (map3.delete(z), v(z, pan, volume, pitch))
  }
  async function y(z, A, x) {
    let C = x ? Math.floor(Math.random() * A.length) : 0
    for (let index = 0; index < A.length; index++) {
      let S = A[(C + index) % A.length]
      try {
        if (a) {
          let k = await s.sampleFile(S)
          if (!k) continue
          z.push(k)
        } else {
          let k = await fetch(S)
          if (!k.ok) continue
          z.push(await battle2.decodeAudioData(await k.arrayBuffer()))
        }
      } catch {
        continue
      }
      map3.size && g()
    }
  }
  function w() {
    if (!(c || globalThis.document?.hidden || !globalThis.AudioContext)) {
      if (!battle2) {
        if (a) {
          if ((s.ctx || s.unlock(), !s.master)) return
          battle2 = s.ctx
        } else
          try {
            battle2 = new AudioContext()
          } catch {
            return
          }
        if (((o = Jo(battle2)), (i = battle2.createGain()), (i.gain.value = 0.78), s?.master)) i.connect(s.master)
        else {
          let dynamicsCompressor = battle2.createDynamicsCompressor()
          ;((dynamicsCompressor.threshold.value = -10), i.connect(dynamicsCompressor).connect(battle2.destination))
        }
        ;((arena = ir(battle2, i)),
          a && ((arena = Rl(s, arena)), (s.arena = arena)),
          globalThis.document?.addEventListener('visibilitychange', () => {
            document.hidden && m()
          }))
        for (let z of Object.values(n))
          for (let [A] of z.layers) {
            if (map.has(A)) continue
            let x = Object.hasOwn(ar, A) ? ql(battle2, A, s?.clips ?? new Map()) : nr(battle2, A)
            if (x) {
              map.set(A, x)
              continue
            }
            let clip = s?.clips?.get(A),
              B = clip ?? []
            ;(map.set(
              A,
              z.call
                ? Qo(B)
                : {
                    previous: -1,
                    get count() {
                      return B.length
                    },
                    take: (S) => B[S],
                  },
            ),
              clip || y(B, Xo[A] ?? (z.call ? Ko(A) : Nl(A)), z.call))
          }
      }
      ;(battle2.state === 'suspended' || battle2.state === 'interrupted') &&
        battle2
          .resume()
          .then(g)
          .catch(() => {})
    }
  }
  function v(z, pan = 0, volume = 1, pitch = 1) {
    if (!battle2 || c || globalThis.document?.hidden || !Object.hasOwn(n, z)) return
    let { gap, layers, call, priority, duck, resonant, yields } = n[z],
      I = call ?? yields,
      W = I ? 'voices' : 'effects',
      level = s?.levels?.[W]
    if ((I && (s?.speech === !1 || level === 0)) || (I && !o.accepts(I))) return
    let N = performance.now()
    if (!(N < (map2.get(z) ?? 0) || (!call && !priority && set3.size >= 16))) {
      if (battle2.state !== 'running' || !map.get(layers[0][0]).count) {
        map3.set(z, {
          pan,
          until: N + (call ? 350 : 150),
          volume,
          pitch,
        })
        return
      }
      ;(map2.set(z, N + gap), duck && level !== 0 && s?.duck(duck))
      for (let [G, Y, L = 1, ut = 0.025, vt = 0] of layers) {
        if (G === 'hero_hurt' && s?.fighter) {
          s.play(G, Y * volume, 1, !1, pan)
          continue
        }
        if (level === 0 || (G === 'hero_hurt' && s?.speech === !1)) continue
        let Kt = map.get(G)
        if (!Kt.count) continue
        let bufferSource = battle2.createBufferSource()
        ;((bufferSource.buffer = Ll(Kt)), (bufferSource.playbackRate.value = pitch * L * (1 + (Math.random() * 2 - 1) * ut)))
        let gain = battle2.createGain()
        ;((gain.gain.value = volume * Y * (a ? 1 : (level ?? 1))), bufferSource.connect(gain))
        let Jt = (pan || call) && battle2.createStereoPanner ? battle2.createStereoPanner() : null
        ;(Jt && ((Jt.pan.value = clampRef(pan, -1, 1)), gain.connect(Jt)),
          arena.route(Jt ?? gain, !!call, !!resonant, W),
          call && (o.start(call, bufferSource, gain, Jt), s?.duck(call)),
          set3.add(bufferSource),
          (bufferSource.onended = () => {
            ;(call && o.free(bufferSource), set3.delete(bufferSource), bufferSource.disconnect(), gain.disconnect(), Jt?.disconnect())
          }),
          bufferSource.start(0, vt))
      }
    }
  }
  function b(z) {
    ;((c = !!z), c && m())
  }
  function M(z, A, x) {
    ;(map3.size && g(), s?.score?.(z), f.update(z, A, x))
  }
  return {
    unlock: w,
    play: v,
    setMuted: b,
    reset: m,
    hunt: f.hunt,
    contact: f.contact,
    resolve: f.resolve,
    update: M,
  }
}
var set4 = new Set(['clamp', 'wrench', 'fling', 'slam', 'bounce', 'body'])
function lr(s, t, n, e, i, o) {
  if (e === 'spent') return s.lion.spend(o)
  if (e === 'land' && n.profile && i === n.sun) return s.fx.burst(e, i, n.attack)
  let r = (i.x - n.player.x) * 0.077
  if (set4.has(e)) {
    ;(t.contact(e, i, n, o), s.fx.burst(e === 'body' ? 'bounce' : e, i, n.attack, o))
    return
  }
  if (t.resolve?.(e, n)) return s.fx.burst(e, i, n.attack)
  if (e === 'wound') return t.hunt(e, i, n, o)
  ;(e === 'win' && t.play('death', r),
    e === 'down' && t.play('roar', (n.boss.x - n.player.x) * 0.077),
    e === 'tell' && !n.hunt && t.hunt(e, i, n, o),
    e === 'hurt' && n.integrated && t.play('crush', r),
    n.hunt && n.phase === 'fight' && (!n.integrated || !['counter', 'swipe'].includes(e))
      ? t.hunt(e, i, n, o)
      : e === 'swipe'
        ? t.play('swing', r)
        : ['hit', 'hurt', 'tell'].includes(e) || t.play(e, r),
    s.fx.burst(e, i, n.attack))
}
function createLionReadout(camera) {
  let prompt = {
    label: 'Strike the sun',
    binding: 'attack',
    position: new Vector4(),
  }
  return (n) => {
    let e = _o(n)
    if (n.battle.result) return e
    if (n.phase === 'exposed')
      (prompt.position.set(n.sun.x, 0.75, n.sun.z, 1).applyMatrix4(camera.matrixWorldInverse),
        (prompt.position.y += 0.98),
        prompt.position.applyMatrix4(camera.projectionMatrix),
        (e.prompt = prompt),
        (e.tag = 'Eclipse'))
    else {
      e.tag = 'Locks ' + e.locks.left + ' / ' + e.locks.total
      let attack2 = n.attack
      attack2 && !n.grab && attack2.elapsed < attack2.wind && !attack2.damaged && !attack2.evaded && (e.progress = 1 - attack2.elapsed / attack2.wind)
    }
    return e
  }
}
async function createEncounter(s, { tier, loadout }, params, i, o, r) {
  let [primary, c = null] = orderedWeapons(loadout),
    trinityEffects = createTrinityEffects(primary, c),
    matches = matchMedia('(pointer: coarse)').matches,
    resolutionController = createResolutionController('lion'),
    library = new Qs(loadout.sets, i?.cast).preloadCombat(),
    body = Js(primary, i),
    graphics = r
      ? await r(s, {
          graphics: resolutionController,
          params,
          body,
          library,
          weaponFX: trinityEffects?.weaponFX,
          primary,
          alternate: c,
        })
      : await pi(s, !0, !0, body, library, trinityEffects?.weaponFX, resolutionController.tier)
  ;((resolutionController.readTargets = graphics.readTargets), (resolutionController.disposeTargets = graphics.dispose))
  try {
    ;(resolutionController.connect(graphics.renderer, void 0, graphics.backend), graphics.applyTier(resolutionController.tier))
  } catch (x) {
    throw (disposeGraphics(resolutionController), x)
  }
  let rig = Yo(graphics.camera, {
      solo: !0,
    }),
    lionReadout = createLionReadout(graphics.camera),
    audio = new Be(Hs(primary, Ws, Os)),
    v = Vs(audio),
    b = cr(audio, {
      solo: !0,
    }),
    hard = tier !== 'easy',
    z
  function A(x, C, B) {
    lr(graphics, b, z, x, C, B)
  }
  return {
    rig,
    graphics: resolutionController,
    audio,
    get battle() {
      return z.battle
    },
    prepare: graphics.prepare,
    redraw: graphics.render,
    sync() {
      let x = resolutionController.sample(),
        C = x ? graphics.applyTier(x) : graphics.syncViewport()
      return (C && resolutionController.reset(), C || !!x)
    },
    reset() {
      ;(graphics.fx.reset(), graphics.lion.reset(), b.reset(), v.reset())
      let previousOpener = z?.spent[0]
      if (
        ((z = Po({
          solo: !0,
          hard,
          nightmare: tier === 'nightmare',
          primary,
          secondary: c,
          touch: matches,
          direct: !0,
          emit: A,
          seed: randomSeed(),
        })),
        o?.repeatOpener || (z.previousOpener = previousOpener),
        !hard)
      )
        for (let lionAttack of lionAttacks) lionAttack.hard && graphics.lion.spend(lionAttack.id)
      rig.reset(!1)
    },
    audible(x) {
      ;(b.setMuted(!x), x && b.unlock())
    },
    step: (x, C) => Ro(z, C, x),
    draw(x, C) {
      return (
        v.update(z),
        trinityEffects?.update(z.battle),
        rig.update(z, x, graphics.fx.shake, !1, C),
        graphics.draw(z, x, rig.recoil),
        b.update(z, x, graphics.camera),
        lionReadout(z)
      )
    },
  }
}
export { createEncounter, createLionReadout }
