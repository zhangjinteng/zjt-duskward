import {
  a as X,
  b as ne,
  c as pe,
  d as fe,
  e as rt,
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
import { validateMove } from '../combat/actions.js'
import { g as Os } from '../audio/playback.js'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.js'
import '../rendering/viewport.js'
import '../config/outfits.js'
import { a as ei } from '../input/pointer.js'
import { disposeGraphics } from '../rendering/dispose.js'
import { orderedWeapons } from '../core/loadout.ts'
import '../config/roster.js'
import { b as _e } from '../config/evasion.js'
import '../skills/get-skills.js'
import '../core/next-frame.ts'
import '../skills/hammer.js'
import '../effects/hammer.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import { Fc as Ps, Hc as _s, Ic as bn, Mc as Rs } from '../vendor/three-webgl.js'
import {
  clampToRing,
  currentTarget,
  lockTarget,
  isImmune,
  setStun,
  damageAndFlash,
  _ as Es,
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
} from '../animation/idle.js'
import { assetRoot } from '../core/assets.ts'
import { resetMobility } from '../combat/mobility.ts'
import { difficultyRules, weaponRegistry, weaponLook } from '../config/rules.js'
import '../core/exports.js'
var Ti = (s) => s.battle.combat.unit('lion'),
  oe = (s, t, n) => Ys(s.battle.combat, Ti(s), t, n),
  Gt = (s, t) => Us(s.battle.combat, Ti(s), t)
var Nt = class s {
    constructor(t) {
      ;(t === void 0 && (t = [0, 0, 0, 0, 0, 0, 0, 0, 0]), (this.elements = t))
    }
    identity() {
      let t = this.elements
      ;((t[0] = 1),
        (t[1] = 0),
        (t[2] = 0),
        (t[3] = 0),
        (t[4] = 1),
        (t[5] = 0),
        (t[6] = 0),
        (t[7] = 0),
        (t[8] = 1))
    }
    setZero() {
      let t = this.elements
      ;((t[0] = 0),
        (t[1] = 0),
        (t[2] = 0),
        (t[3] = 0),
        (t[4] = 0),
        (t[5] = 0),
        (t[6] = 0),
        (t[7] = 0),
        (t[8] = 0))
    }
    setTrace(t) {
      let n = this.elements
      ;((n[0] = t.x), (n[4] = t.y), (n[8] = t.z))
    }
    getTrace(t) {
      t === void 0 && (t = new p())
      let n = this.elements
      return ((t.x = n[0]), (t.y = n[4]), (t.z = n[8]), t)
    }
    vmult(t, n) {
      n === void 0 && (n = new p())
      let e = this.elements,
        i = t.x,
        o = t.y,
        r = t.z
      return (
        (n.x = e[0] * i + e[1] * o + e[2] * r),
        (n.y = e[3] * i + e[4] * o + e[5] * r),
        (n.z = e[6] * i + e[7] * o + e[8] * r),
        n
      )
    }
    smult(t) {
      for (let n = 0; n < this.elements.length; n++) this.elements[n] *= t
    }
    mmult(t, n) {
      n === void 0 && (n = new s())
      let e = this.elements,
        i = t.elements,
        o = n.elements,
        r = e[0],
        a = e[1],
        c = e[2],
        l = e[3],
        h = e[4],
        d = e[5],
        u = e[6],
        f = e[7],
        m = e[8],
        g = i[0],
        y = i[1],
        w = i[2],
        v = i[3],
        b = i[4],
        M = i[5],
        z = i[6],
        A = i[7],
        x = i[8]
      return (
        (o[0] = r * g + a * v + c * z),
        (o[1] = r * y + a * b + c * A),
        (o[2] = r * w + a * M + c * x),
        (o[3] = l * g + h * v + d * z),
        (o[4] = l * y + h * b + d * A),
        (o[5] = l * w + h * M + d * x),
        (o[6] = u * g + f * v + m * z),
        (o[7] = u * y + f * b + m * A),
        (o[8] = u * w + f * M + m * x),
        n
      )
    }
    scale(t, n) {
      n === void 0 && (n = new s())
      let e = this.elements,
        i = n.elements
      for (let o = 0; o !== 3; o++)
        ((i[3 * o + 0] = t.x * e[3 * o + 0]),
          (i[3 * o + 1] = t.y * e[3 * o + 1]),
          (i[3 * o + 2] = t.z * e[3 * o + 2]))
      return n
    }
    solve(t, n) {
      n === void 0 && (n = new p())
      let e = 3,
        i = 4,
        o = [],
        r,
        a
      for (r = 0; r < e * i; r++) o.push(0)
      for (r = 0; r < 3; r++) for (a = 0; a < 3; a++) o[r + i * a] = this.elements[r + 3 * a]
      ;((o[3] = t.x), (o[7] = t.y), (o[11] = t.z))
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
        ((n.z = o[2 * i + 3] / o[2 * i + 2]),
        (n.y = (o[1 * i + 3] - o[1 * i + 2] * n.z) / o[1 * i + 1]),
        (n.x = (o[0 * i + 3] - o[0 * i + 2] * n.z - o[0 * i + 1] * n.y) / o[0 * i + 0]),
        isNaN(n.x) || isNaN(n.y) || isNaN(n.z) || n.x === 1 / 0 || n.y === 1 / 0 || n.z === 1 / 0)
      )
        throw `Could not solve equation! Got x=[${n.toString()}], b=[${t.toString()}], A=[${this.toString()}]`
      return n
    }
    e(t, n, e) {
      if (e === void 0) return this.elements[n + 3 * t]
      this.elements[n + 3 * t] = e
    }
    copy(t) {
      for (let n = 0; n < t.elements.length; n++) this.elements[n] = t.elements[n]
      return this
    }
    toString() {
      let t = ''
      for (let e = 0; e < 9; e++) t += this.elements[e] + ','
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
    setRotationFromQuaternion(t) {
      let n = t.x,
        e = t.y,
        i = t.z,
        o = t.w,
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
        v = this.elements
      return (
        (v[0] = 1 - (u + m)),
        (v[1] = h - w),
        (v[2] = d + y),
        (v[3] = h + w),
        (v[4] = 1 - (l + m)),
        (v[5] = f - g),
        (v[6] = d - y),
        (v[7] = f + g),
        (v[8] = 1 - (l + u)),
        this
      )
    }
    transpose(t) {
      t === void 0 && (t = new s())
      let n = this.elements,
        e = t.elements,
        i
      return (
        (e[0] = n[0]),
        (e[4] = n[4]),
        (e[8] = n[8]),
        (i = n[1]),
        (e[1] = n[3]),
        (e[3] = i),
        (i = n[2]),
        (e[2] = n[6]),
        (e[6] = i),
        (i = n[5]),
        (e[5] = n[7]),
        (e[7] = i),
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
    cross(t, n) {
      n === void 0 && (n = new s())
      let e = t.x,
        i = t.y,
        o = t.z,
        r = this.x,
        a = this.y,
        c = this.z
      return ((n.x = a * o - c * i), (n.y = c * e - r * o), (n.z = r * i - a * e), n)
    }
    set(t, n, e) {
      return ((this.x = t), (this.y = n), (this.z = e), this)
    }
    setZero() {
      this.x = this.y = this.z = 0
    }
    vadd(t, n) {
      if (n) ((n.x = t.x + this.x), (n.y = t.y + this.y), (n.z = t.z + this.z))
      else return new s(this.x + t.x, this.y + t.y, this.z + t.z)
    }
    vsub(t, n) {
      if (n) ((n.x = this.x - t.x), (n.y = this.y - t.y), (n.z = this.z - t.z))
      else return new s(this.x - t.x, this.y - t.y, this.z - t.z)
    }
    crossmat() {
      return new Nt([0, -this.z, this.y, this.z, 0, -this.x, -this.y, this.x, 0])
    }
    normalize() {
      let t = this.x,
        n = this.y,
        e = this.z,
        i = Math.sqrt(t * t + n * n + e * e)
      if (i > 0) {
        let o = 1 / i
        ;((this.x *= o), (this.y *= o), (this.z *= o))
      } else ((this.x = 0), (this.y = 0), (this.z = 0))
      return i
    }
    unit(t) {
      t === void 0 && (t = new s())
      let n = this.x,
        e = this.y,
        i = this.z,
        o = Math.sqrt(n * n + e * e + i * i)
      return (
        o > 0
          ? ((o = 1 / o), (t.x = n * o), (t.y = e * o), (t.z = i * o))
          : ((t.x = 1), (t.y = 0), (t.z = 0)),
        t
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
    distanceTo(t) {
      let n = this.x,
        e = this.y,
        i = this.z,
        o = t.x,
        r = t.y,
        a = t.z
      return Math.sqrt((o - n) * (o - n) + (r - e) * (r - e) + (a - i) * (a - i))
    }
    distanceSquared(t) {
      let n = this.x,
        e = this.y,
        i = this.z,
        o = t.x,
        r = t.y,
        a = t.z
      return (o - n) * (o - n) + (r - e) * (r - e) + (a - i) * (a - i)
    }
    scale(t, n) {
      n === void 0 && (n = new s())
      let e = this.x,
        i = this.y,
        o = this.z
      return ((n.x = t * e), (n.y = t * i), (n.z = t * o), n)
    }
    vmul(t, n) {
      return (
        n === void 0 && (n = new s()),
        (n.x = t.x * this.x),
        (n.y = t.y * this.y),
        (n.z = t.z * this.z),
        n
      )
    }
    addScaledVector(t, n, e) {
      return (
        e === void 0 && (e = new s()),
        (e.x = this.x + t * n.x),
        (e.y = this.y + t * n.y),
        (e.z = this.z + t * n.z),
        e
      )
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z
    }
    isZero() {
      return this.x === 0 && this.y === 0 && this.z === 0
    }
    negate(t) {
      return (t === void 0 && (t = new s()), (t.x = -this.x), (t.y = -this.y), (t.z = -this.z), t)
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
    copy(t) {
      return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this)
    }
    lerp(t, n, e) {
      let i = this.x,
        o = this.y,
        r = this.z
      ;((e.x = i + (t.x - i) * n), (e.y = o + (t.y - o) * n), (e.z = r + (t.z - r) * n))
    }
    almostEquals(t, n) {
      return (
        n === void 0 && (n = 1e-6),
        !(Math.abs(this.x - t.x) > n || Math.abs(this.y - t.y) > n || Math.abs(this.z - t.z) > n)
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
      let o = this.lowerBound,
        r = this.upperBound,
        a = e
      ;(o.copy(t[0]), a && a.vmult(o, o), r.copy(o))
      for (let c = 1; c < t.length; c++) {
        let l = t[c]
        ;(a && (a.vmult(l, _i), (l = _i)),
          l.x > r.x && (r.x = l.x),
          l.x < o.x && (o.x = l.x),
          l.y > r.y && (r.y = l.y),
          l.y < o.y && (o.y = l.y),
          l.z > r.z && (r.z = l.z),
          l.z < o.z && (o.z = l.z))
      }
      return (
        n && (n.vadd(o, o), n.vadd(r, r)),
        i && ((o.x -= i), (o.y -= i), (o.z -= i), (r.x += i), (r.y += i), (r.z += i)),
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
      let n = this.lowerBound,
        e = this.upperBound,
        i = t.lowerBound,
        o = t.upperBound,
        r = (i.x <= e.x && e.x <= o.x) || (n.x <= o.x && o.x <= e.x),
        a = (i.y <= e.y && e.y <= o.y) || (n.y <= o.y && o.y <= e.y),
        c = (i.z <= e.z && e.z <= o.z) || (n.z <= o.z && o.z <= e.z)
      return r && a && c
    }
    volume() {
      let t = this.lowerBound,
        n = this.upperBound
      return (n.x - t.x) * (n.y - t.y) * (n.z - t.z)
    }
    contains(t) {
      let n = this.lowerBound,
        e = this.upperBound,
        i = t.lowerBound,
        o = t.upperBound
      return n.x <= i.x && e.x >= o.x && n.y <= i.y && e.y >= o.y && n.z <= i.z && e.z >= o.z
    }
    getCorners(t, n, e, i, o, r, a, c) {
      let l = this.lowerBound,
        h = this.upperBound
      ;(t.copy(l),
        n.set(h.x, l.y, l.z),
        e.set(h.x, h.y, l.z),
        i.set(l.x, h.y, h.z),
        o.set(h.x, l.y, h.z),
        r.set(l.x, h.y, l.z),
        a.set(l.x, l.y, h.z),
        c.copy(h))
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
      for (let u = 0; u !== 8; u++) {
        let f = e[u]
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
      for (let u = 0; u !== 8; u++) {
        let f = e[u]
        t.pointToWorld(f, f)
      }
      return n.setFromPoints(e)
    }
    overlapsRay(t) {
      let { direction: n, from: e } = t,
        i = 1 / n.x,
        o = 1 / n.y,
        r = 1 / n.z,
        a = (this.lowerBound.x - e.x) * i,
        c = (this.upperBound.x - e.x) * i,
        l = (this.lowerBound.y - e.y) * o,
        h = (this.upperBound.y - e.y) * o,
        d = (this.lowerBound.z - e.z) * r,
        u = (this.upperBound.z - e.z) * r,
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
      let { index: e } = t,
        { index: i } = n
      if (i > e) {
        let o = i
        ;((i = e), (e = o))
      }
      return this.matrix[((e * (e + 1)) >> 1) + i - 1]
    }
    set(t, n, e) {
      let { index: i } = t,
        { index: o } = n
      if (o > i) {
        let r = o
        ;((o = i), (i = r))
      }
      this.matrix[((i * (i + 1)) >> 1) + o - 1] = e ? 1 : 0
    }
    reset() {
      for (let t = 0, n = this.matrix.length; t !== n; t++) this.matrix[t] = 0
    }
    setNumObjects(t) {
      this.matrix.length = (t * (t - 1)) >> 1
    }
  },
  Xe = class {
    addEventListener(t, n) {
      this._listeners === void 0 && (this._listeners = {})
      let e = this._listeners
      return (e[t] === void 0 && (e[t] = []), e[t].includes(n) || e[t].push(n), this)
    }
    hasEventListener(t, n) {
      if (this._listeners === void 0) return !1
      let e = this._listeners
      return !!(e[t] !== void 0 && e[t].includes(n))
    }
    hasAnyEventListener(t) {
      return this._listeners === void 0 ? !1 : this._listeners[t] !== void 0
    }
    removeEventListener(t, n) {
      if (this._listeners === void 0) return this
      let e = this._listeners
      if (e[t] === void 0) return this
      let i = e[t].indexOf(n)
      return (i !== -1 && e[t].splice(i, 1), this)
    }
    dispatchEvent(t) {
      if (this._listeners === void 0) return this
      let e = this._listeners[t.type]
      if (e !== void 0) {
        t.target = this
        for (let i = 0, o = e.length; i < o; i++) e[i].call(this, t)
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
    setFromAxisAngle(t, n) {
      let e = Math.sin(n * 0.5)
      return ((this.x = t.x * e), (this.y = t.y * e), (this.z = t.z * e), (this.w = Math.cos(n * 0.5)), this)
    }
    toAxisAngle(t) {
      ;(t === void 0 && (t = new p()), this.normalize())
      let n = 2 * Math.acos(this.w),
        e = Math.sqrt(1 - this.w * this.w)
      return (
        e < 0.001
          ? ((t.x = this.x), (t.y = this.y), (t.z = this.z))
          : ((t.x = this.x / e), (t.y = this.y / e), (t.z = this.z / e)),
        [t, n]
      )
    }
    setFromVectors(t, n) {
      if (t.isAntiparallelTo(n)) {
        let e = pr,
          i = fr
        ;(t.tangents(e, i), this.setFromAxisAngle(e, Math.PI))
      } else {
        let e = t.cross(n)
        ;((this.x = e.x),
          (this.y = e.y),
          (this.z = e.z),
          (this.w = Math.sqrt(t.length() ** 2 * n.length() ** 2) + t.dot(n)),
          this.normalize())
      }
      return this
    }
    mult(t, n) {
      n === void 0 && (n = new s())
      let e = this.x,
        i = this.y,
        o = this.z,
        r = this.w,
        a = t.x,
        c = t.y,
        l = t.z,
        h = t.w
      return (
        (n.x = e * h + r * a + i * l - o * c),
        (n.y = i * h + r * c + o * a - e * l),
        (n.z = o * h + r * l + e * c - i * a),
        (n.w = r * h - e * a - i * c - o * l),
        n
      )
    }
    inverse(t) {
      t === void 0 && (t = new s())
      let n = this.x,
        e = this.y,
        i = this.z,
        o = this.w
      this.conjugate(t)
      let r = 1 / (n * n + e * e + i * i + o * o)
      return ((t.x *= r), (t.y *= r), (t.z *= r), (t.w *= r), t)
    }
    conjugate(t) {
      return (
        t === void 0 && (t = new s()),
        (t.x = -this.x),
        (t.y = -this.y),
        (t.z = -this.z),
        (t.w = this.w),
        t
      )
    }
    normalize() {
      let t = Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)
      return (
        t === 0
          ? ((this.x = 0), (this.y = 0), (this.z = 0), (this.w = 0))
          : ((t = 1 / t), (this.x *= t), (this.y *= t), (this.z *= t), (this.w *= t)),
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
    vmult(t, n) {
      n === void 0 && (n = new p())
      let e = t.x,
        i = t.y,
        o = t.z,
        r = this.x,
        a = this.y,
        c = this.z,
        l = this.w,
        h = l * e + a * o - c * i,
        d = l * i + c * e - r * o,
        u = l * o + r * i - a * e,
        f = -r * e - a * i - c * o
      return (
        (n.x = h * l + f * -r + d * -c - u * -a),
        (n.y = d * l + f * -a + u * -r - h * -c),
        (n.z = u * l + f * -c + h * -a - d * -r),
        n
      )
    }
    copy(t) {
      return ((this.x = t.x), (this.y = t.y), (this.z = t.z), (this.w = t.w), this)
    }
    toEuler(t, n) {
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
      ;((t.y = e), (t.z = i), (t.x = o))
    }
    setFromEuler(t, n, e, i) {
      i === void 0 && (i = 'XYZ')
      let o = Math.cos(t / 2),
        r = Math.cos(n / 2),
        a = Math.cos(e / 2),
        c = Math.sin(t / 2),
        l = Math.sin(n / 2),
        h = Math.sin(e / 2)
      return (
        i === 'XYZ'
          ? ((this.x = c * r * a + o * l * h),
            (this.y = o * l * a - c * r * h),
            (this.z = o * r * h + c * l * a),
            (this.w = o * r * a - c * l * h))
          : i === 'YXZ'
            ? ((this.x = c * r * a + o * l * h),
              (this.y = o * l * a - c * r * h),
              (this.z = o * r * h - c * l * a),
              (this.w = o * r * a + c * l * h))
            : i === 'ZXY'
              ? ((this.x = c * r * a - o * l * h),
                (this.y = o * l * a + c * r * h),
                (this.z = o * r * h + c * l * a),
                (this.w = o * r * a - c * l * h))
              : i === 'ZYX'
                ? ((this.x = c * r * a - o * l * h),
                  (this.y = o * l * a + c * r * h),
                  (this.z = o * r * h - c * l * a),
                  (this.w = o * r * a + c * l * h))
                : i === 'YZX'
                  ? ((this.x = c * r * a + o * l * h),
                    (this.y = o * l * a + c * r * h),
                    (this.z = o * r * h - c * l * a),
                    (this.w = o * r * a - c * l * h))
                  : i === 'XZY' &&
                    ((this.x = c * r * a - o * l * h),
                    (this.y = o * l * a - c * r * h),
                    (this.z = o * r * h + c * l * a),
                    (this.w = o * r * a + c * l * h)),
        this
      )
    }
    clone() {
      return new s(this.x, this.y, this.z, this.w)
    }
    slerp(t, n, e) {
      e === void 0 && (e = new s())
      let i = this.x,
        o = this.y,
        r = this.z,
        a = this.w,
        c = t.x,
        l = t.y,
        h = t.z,
        d = t.w,
        u,
        f,
        m,
        g,
        y
      return (
        (f = i * c + o * l + r * h + a * d),
        f < 0 && ((f = -f), (c = -c), (l = -l), (h = -h), (d = -d)),
        1 - f > 1e-6
          ? ((u = Math.acos(f)),
            (m = Math.sin(u)),
            (g = Math.sin((1 - n) * u) / m),
            (y = Math.sin(n * u) / m))
          : ((g = 1 - n), (y = n)),
        (e.x = g * i + y * c),
        (e.y = g * o + y * l),
        (e.z = g * r + y * h),
        (e.w = g * a + y * d),
        e
      )
    }
    integrate(t, n, e, i) {
      i === void 0 && (i = new s())
      let o = t.x * e.x,
        r = t.y * e.y,
        a = t.z * e.z,
        c = this.x,
        l = this.y,
        h = this.z,
        d = this.w,
        u = n * 0.5
      return (
        (i.x += u * (o * d + r * h - a * l)),
        (i.y += u * (r * d + a * c - o * h)),
        (i.z += u * (a * d + o * l - r * c)),
        (i.w += u * (-o * c - r * l - a * h)),
        i
      )
    }
  },
  pr = new p(),
  fr = new p(),
  mr = {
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
R.types = mr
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
      let { vertices: n = [], faces: e = [], normals: i = [], axes: o, boundingSphereRadius: r } = t
      ;(super({
        type: R.types.CONVEXPOLYHEDRON,
      }),
        (this.vertices = n),
        (this.faces = e),
        (this.faceNormals = i),
        this.faceNormals.length === 0 && this.computeNormals(),
        r ? (this.boundingSphereRadius = r) : this.updateBoundingSphereRadius(),
        (this.worldVertices = []),
        (this.worldVerticesNeedsUpdate = !0),
        (this.worldFaceNormals = []),
        (this.worldFaceNormalsNeedsUpdate = !0),
        (this.uniqueAxes = o ? o.slice() : null),
        (this.uniqueEdges = []),
        this.computeEdges())
    }
    computeEdges() {
      let t = this.faces,
        n = this.vertices,
        e = this.uniqueEdges
      e.length = 0
      let i = new p()
      for (let o = 0; o !== t.length; o++) {
        let r = t[o],
          a = r.length
        for (let c = 0; c !== a; c++) {
          let l = (c + 1) % a
          ;(n[r[c]].vsub(n[r[l]], i), i.normalize())
          let h = !1
          for (let d = 0; d !== e.length; d++)
            if (e[d].almostEquals(i) || e[d].almostEquals(i)) {
              h = !0
              break
            }
          h || e.push(i.clone())
        }
      }
    }
    computeNormals() {
      this.faceNormals.length = this.faces.length
      for (let t = 0; t < this.faces.length; t++) {
        for (let i = 0; i < this.faces[t].length; i++)
          if (!this.vertices[this.faces[t][i]]) throw new Error(`Vertex ${this.faces[t][i]} not found!`)
        let n = this.faceNormals[t] || new p()
        ;(this.getFaceNormal(t, n), n.negate(n), (this.faceNormals[t] = n))
        let e = this.vertices[this.faces[t][0]]
        if (n.dot(e) < 0) {
          console.error(
            `.faceNormals[${t}] = Vec3(${n.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`,
          )
          for (let i = 0; i < this.faces[t].length; i++)
            console.warn(
              `.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`,
            )
        }
      }
    }
    getFaceNormal(t, n) {
      let e = this.faces[t],
        i = this.vertices[e[0]],
        o = this.vertices[e[1]],
        r = this.vertices[e[2]]
      s.computeNormal(i, o, r, n)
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
      for (let m = 0; m < e.faces.length; m++) {
        ;(h.copy(e.faceNormals[m]), o.vmult(h, h))
        let g = h.dot(r)
        g > u && ((u = g), (d = m))
      }
      let f = []
      for (let m = 0; m < e.faces[d].length; m++) {
        let g = e.vertices[e.faces[d][m]],
          y = new p()
        ;(y.copy(g), o.vmult(y, y), i.vadd(y, y), f.push(y))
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
        g = Number.MAX_VALUE,
        y = this
      if (y.uniqueAxes)
        for (let w = 0; w !== y.uniqueAxes.length; w++) {
          e.vmult(y.uniqueAxes[w], l)
          let v = y.testSepAxis(l, t, n, e, i, o)
          if (v === !1) return !1
          v < g && ((g = v), r.copy(l))
        }
      else {
        let w = a ? a.length : y.faces.length
        for (let v = 0; v < w; v++) {
          let b = a ? a[v] : v
          ;(l.copy(y.faceNormals[b]), e.vmult(l, l))
          let M = y.testSepAxis(l, t, n, e, i, o)
          if (M === !1) return !1
          M < g && ((g = M), r.copy(l))
        }
      }
      if (t.uniqueAxes)
        for (let w = 0; w !== t.uniqueAxes.length; w++) {
          o.vmult(t.uniqueAxes[w], h)
          let v = y.testSepAxis(h, t, n, e, i, o)
          if (v === !1) return !1
          v < g && ((g = v), r.copy(h))
        }
      else {
        let w = c ? c.length : t.faces.length
        for (let v = 0; v < w; v++) {
          let b = c ? c[v] : v
          ;(h.copy(t.faceNormals[b]), o.vmult(h, h))
          let M = y.testSepAxis(h, t, n, e, i, o)
          if (M === !1) return !1
          M < g && ((g = M), r.copy(h))
        }
      }
      for (let w = 0; w !== y.uniqueEdges.length; w++) {
        e.vmult(y.uniqueEdges[w], u)
        for (let v = 0; v !== t.uniqueEdges.length; v++)
          if ((o.vmult(t.uniqueEdges[v], f), u.cross(f, m), !m.almostZero())) {
            m.normalize()
            let b = y.testSepAxis(m, t, n, e, i, o)
            if (b === !1) return !1
            b < g && ((g = b), r.copy(m))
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
    calculateLocalInertia(t, n) {
      let e = new p(),
        i = new p()
      this.computeLocalAABB(i, e)
      let o = e.x - i.x,
        r = e.y - i.y,
        a = e.z - i.z
      ;((n.x = (1 / 12) * t * (2 * r * 2 * r + 2 * a * 2 * a)),
        (n.y = (1 / 12) * t * (2 * o * 2 * o + 2 * a * 2 * a)),
        (n.z = (1 / 12) * t * (2 * r * 2 * r + 2 * o * 2 * o)))
    }
    getPlaneConstantOfFace(t) {
      let n = this.faces[t],
        e = this.faceNormals[t],
        i = this.vertices[n[0]]
      return -e.dot(i)
    }
    clipFaceAgainstHull(t, n, e, i, o, r, a) {
      let c = new p(),
        l = new p(),
        h = new p(),
        d = new p(),
        u = new p(),
        f = new p(),
        m = new p(),
        g = new p(),
        y = this,
        w = [],
        v = i,
        b = w,
        M = -1,
        z = Number.MAX_VALUE
      for (let S = 0; S < y.faces.length; S++) {
        ;(c.copy(y.faceNormals[S]), e.vmult(c, c))
        let k = c.dot(t)
        k < z && ((z = k), (M = S))
      }
      if (M < 0) return
      let A = y.faces[M]
      A.connectedFaces = []
      for (let S = 0; S < y.faces.length; S++)
        for (let k = 0; k < y.faces[S].length; k++)
          A.indexOf(y.faces[S][k]) !== -1 &&
            S !== M &&
            A.connectedFaces.indexOf(S) === -1 &&
            A.connectedFaces.push(S)
      let x = A.length
      for (let S = 0; S < x; S++) {
        let k = y.vertices[A[S]],
          P = y.vertices[A[(S + 1) % x]]
        ;(k.vsub(P, l),
          h.copy(l),
          e.vmult(h, h),
          n.vadd(h, h),
          d.copy(this.faceNormals[M]),
          e.vmult(d, d),
          n.vadd(d, d),
          h.cross(d, u),
          u.negate(u),
          f.copy(k),
          e.vmult(f, f),
          n.vadd(f, f))
        let E = A.connectedFaces[S]
        m.copy(this.faceNormals[E])
        let F = this.getPlaneConstantOfFace(E)
        ;(g.copy(m), e.vmult(g, g))
        let T = F - g.dot(n)
        for (this.clipFaceAgainstPlane(v, b, g, T); v.length;) v.shift()
        for (; b.length;) v.push(b.shift())
      }
      m.copy(this.faceNormals[M])
      let C = this.getPlaneConstantOfFace(M)
      ;(g.copy(m), e.vmult(g, g))
      let B = C - g.dot(n)
      for (let S = 0; S < v.length; S++) {
        let k = g.dot(v[S]) + B
        if ((k <= o && (console.log(`clamped: depth=${k} to minDist=${o}`), (k = o)), k <= r)) {
          let P = v[S]
          if (k <= 1e-6) {
            let E = {
              point: P,
              normal: g,
              depth: k,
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
        l = t[0]
      o = e.dot(c) + i
      for (let h = 0; h < a; h++) {
        if (((l = t[h]), (r = e.dot(l) + i), o < 0)) {
          if (r < 0) {
            let d = new p()
            ;(d.copy(l), n.push(d))
          } else {
            let d = new p()
            ;(c.lerp(l, o / (o - r), d), n.push(d))
          }
        } else if (r < 0) {
          let d = new p()
          ;(c.lerp(l, o / (o - r), d), n.push(d), n.push(l))
        }
        ;((c = l), (o = r))
      }
      return n
    }
    computeWorldVertices(t, n) {
      for (; this.worldVertices.length < this.vertices.length;) this.worldVertices.push(new p())
      let e = this.vertices,
        i = this.worldVertices
      for (let o = 0; o !== this.vertices.length; o++) (n.vmult(e[o], i[o]), t.vadd(i[o], i[o]))
      this.worldVerticesNeedsUpdate = !1
    }
    computeLocalAABB(t, n) {
      let e = this.vertices
      ;(t.set(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        n.set(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE))
      for (let i = 0; i < this.vertices.length; i++) {
        let o = e[i]
        ;(o.x < t.x ? (t.x = o.x) : o.x > n.x && (n.x = o.x),
          o.y < t.y ? (t.y = o.y) : o.y > n.y && (n.y = o.y),
          o.z < t.z ? (t.z = o.z) : o.z > n.z && (n.z = o.z))
      }
    }
    computeWorldFaceNormals(t) {
      let n = this.faceNormals.length
      for (; this.worldFaceNormals.length < n;) this.worldFaceNormals.push(new p())
      let e = this.faceNormals,
        i = this.worldFaceNormals
      for (let o = 0; o !== n; o++) t.vmult(e[o], i[o])
      this.worldFaceNormalsNeedsUpdate = !1
    }
    updateBoundingSphereRadius() {
      let t = 0,
        n = this.vertices
      for (let e = 0; e !== n.length; e++) {
        let i = n[e].lengthSquared()
        i > t && (t = i)
      }
      this.boundingSphereRadius = Math.sqrt(t)
    }
    calculateWorldAABB(t, n, e, i) {
      let o = this.vertices,
        r,
        a,
        c,
        l,
        h,
        d,
        u = new p()
      for (let f = 0; f < o.length; f++) {
        ;(u.copy(o[f]), n.vmult(u, u), t.vadd(u, u))
        let m = u
        ;((r === void 0 || m.x < r) && (r = m.x),
          (l === void 0 || m.x > l) && (l = m.x),
          (a === void 0 || m.y < a) && (a = m.y),
          (h === void 0 || m.y > h) && (h = m.y),
          (c === void 0 || m.z < c) && (c = m.z),
          (d === void 0 || m.z > d) && (d = m.z))
      }
      ;(e.set(r, a, c), i.set(l, h, d))
    }
    volume() {
      return (4 * Math.PI * this.boundingSphereRadius) / 3
    }
    getAveragePointLocal(t) {
      t === void 0 && (t = new p())
      let n = this.vertices
      for (let e = 0; e < n.length; e++) t.vadd(n[e], t)
      return (t.scale(1 / n.length, t), t)
    }
    transformAllPoints(t, n) {
      let e = this.vertices.length,
        i = this.vertices
      if (n) {
        for (let o = 0; o < e; o++) {
          let r = i[o]
          n.vmult(r, r)
        }
        for (let o = 0; o < this.faceNormals.length; o++) {
          let r = this.faceNormals[o]
          n.vmult(r, r)
        }
      }
      if (t)
        for (let o = 0; o < e; o++) {
          let r = i[o]
          r.vadd(t, r)
        }
    }
    pointIsInside(t) {
      let n = this.vertices,
        e = this.faces,
        i = this.faceNormals,
        o = null,
        r = new p()
      this.getAveragePointLocal(r)
      for (let a = 0; a < this.faces.length; a++) {
        let c = i[a],
          l = n[e[a][0]],
          h = new p()
        t.vsub(l, h)
        let d = c.dot(h),
          u = new p()
        r.vsub(l, u)
        let f = c.dot(u)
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
        d = t.vertices
      ;(h.setZero(), U.vectorToLocalFrame(e, i, n, a), U.pointToLocalFrame(e, i, h, h))
      let u = h.dot(a)
      l = c = d[0].dot(a)
      for (let f = 1; f < r; f++) {
        let m = d[f].dot(a)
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
    constructor(t) {
      ;(super({
        type: R.types.BOX,
      }),
        (this.halfExtents = t),
        (this.convexPolyhedronRepresentation = null),
        this.updateConvexPolyhedronRepresentation(),
        this.updateBoundingSphereRadius())
    }
    updateConvexPolyhedronRepresentation() {
      let t = this.halfExtents.x,
        n = this.halfExtents.y,
        e = this.halfExtents.z,
        i = p,
        o = [
          new i(-t, -n, -e),
          new i(t, -n, -e),
          new i(t, n, -e),
          new i(-t, n, -e),
          new i(-t, -n, e),
          new i(t, -n, e),
          new i(t, n, e),
          new i(-t, n, e),
        ],
        r = [
          [3, 2, 1, 0],
          [4, 5, 6, 7],
          [5, 4, 0, 1],
          [2, 3, 7, 6],
          [0, 4, 7, 3],
          [1, 2, 6, 5],
        ],
        a = [new i(0, 0, 1), new i(0, 1, 0), new i(1, 0, 0)],
        c = new Nn({
          vertices: o,
          faces: r,
          axes: a,
        })
      ;((this.convexPolyhedronRepresentation = c), (c.material = this.material))
    }
    calculateLocalInertia(t, n) {
      return (n === void 0 && (n = new p()), s.calculateInertia(this.halfExtents, t, n), n)
    }
    static calculateInertia(t, n, e) {
      let i = t
      ;((e.x = (1 / 12) * n * (2 * i.y * 2 * i.y + 2 * i.z * 2 * i.z)),
        (e.y = (1 / 12) * n * (2 * i.x * 2 * i.x + 2 * i.z * 2 * i.z)),
        (e.z = (1 / 12) * n * (2 * i.y * 2 * i.y + 2 * i.x * 2 * i.x)))
    }
    getSideNormals(t, n) {
      let e = t,
        i = this.halfExtents
      if (
        (e[0].set(i.x, 0, 0),
        e[1].set(0, i.y, 0),
        e[2].set(0, 0, i.z),
        e[3].set(-i.x, 0, 0),
        e[4].set(0, -i.y, 0),
        e[5].set(0, 0, -i.z),
        n !== void 0)
      )
        for (let o = 0; o !== e.length; o++) n.vmult(e[o], e[o])
      return e
    }
    volume() {
      return 8 * this.halfExtents.x * this.halfExtents.y * this.halfExtents.z
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = this.halfExtents.length()
    }
    forEachWorldCorner(t, n, e) {
      let i = this.halfExtents,
        o = [
          [i.x, i.y, i.z],
          [-i.x, i.y, i.z],
          [-i.x, -i.y, i.z],
          [-i.x, -i.y, -i.z],
          [i.x, -i.y, -i.z],
          [i.x, i.y, -i.z],
          [-i.x, i.y, -i.z],
          [i.x, -i.y, i.z],
        ]
      for (let r = 0; r < o.length; r++)
        (Rt.set(o[r][0], o[r][1], o[r][2]), n.vmult(Rt, Rt), t.vadd(Rt, Rt), e(Rt.x, Rt.y, Rt.z))
    }
    calculateWorldAABB(t, n, e, i) {
      let o = this.halfExtents
      ;(Mt[0].set(o.x, o.y, o.z),
        Mt[1].set(-o.x, o.y, o.z),
        Mt[2].set(-o.x, -o.y, o.z),
        Mt[3].set(-o.x, -o.y, -o.z),
        Mt[4].set(o.x, -o.y, -o.z),
        Mt[5].set(o.x, o.y, -o.z),
        Mt[6].set(-o.x, o.y, -o.z),
        Mt[7].set(o.x, -o.y, o.z))
      let r = Mt[0]
      ;(n.vmult(r, r), t.vadd(r, r), i.copy(r), e.copy(r))
      for (let a = 1; a < 8; a++) {
        let c = Mt[a]
        ;(n.vmult(c, c), t.vadd(c, c))
        let l = c.x,
          h = c.y,
          d = c.z
        ;(l > i.x && (i.x = l),
          h > i.y && (i.y = h),
          d > i.z && (i.z = d),
          l < e.x && (e.x = l),
          h < e.y && (e.y = h),
          d < e.z && (e.z = d))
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
      let n = typeof t.mass == 'number' ? t.mass : 0
      ;((this.mass = n),
        (this.invMass = n > 0 ? 1 / n : 0),
        (this.material = t.material || null),
        (this.linearDamping = typeof t.linearDamping == 'number' ? t.linearDamping : 0.01),
        (this.type = n <= 0 ? s.STATIC : s.DYNAMIC),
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
      let t = this.sleepState
      ;((this.sleepState = s.AWAKE),
        (this.wakeUpAfterNarrowphase = !1),
        t === s.SLEEPING && this.dispatchEvent(s.wakeupEvent))
    }
    sleep() {
      ;((this.sleepState = s.SLEEPING),
        this.velocity.set(0, 0, 0),
        this.angularVelocity.set(0, 0, 0),
        (this.wakeUpAfterNarrowphase = !1))
    }
    sleepTick(t) {
      if (this.allowSleep) {
        let n = this.sleepState,
          e = this.velocity.lengthSquared() + this.angularVelocity.lengthSquared(),
          i = this.sleepSpeedLimit ** 2
        n === s.AWAKE && e < i
          ? ((this.sleepState = s.SLEEPY), (this.timeLastSleepy = t), this.dispatchEvent(s.sleepyEvent))
          : n === s.SLEEPY && e > i
            ? this.wakeUp()
            : n === s.SLEEPY &&
              t - this.timeLastSleepy > this.sleepTimeLimit &&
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
      let t = this.shapes,
        n = this.shapeOffsets,
        e = t.length,
        i = 0
      for (let o = 0; o !== e; o++) {
        let r = t[o]
        r.updateBoundingSphereRadius()
        let a = n[o].length(),
          c = r.boundingSphereRadius
        a + c > i && (i = a + c)
      }
      this.boundingRadius = i
    }
    updateAABB() {
      let t = this.shapes,
        n = this.shapeOffsets,
        e = this.shapeOrientations,
        i = t.length,
        o = wr,
        r = xr,
        a = this.quaternion,
        c = this.aabb,
        l = br
      for (let h = 0; h !== i; h++) {
        let d = t[h]
        ;(a.vmult(n[h], o),
          o.vadd(this.position, o),
          a.mult(e[h], r),
          d.calculateWorldAABB(o, r, l.lowerBound, l.upperBound),
          h === 0 ? c.copy(l) : c.extend(l))
      }
      this.aabbNeedsUpdate = !1
    }
    updateInertiaWorld(t) {
      let n = this.invInertia
      if (!(n.x === n.y && n.y === n.z && !t)) {
        let e = Mr,
          i = zr
        ;(e.setRotationFromQuaternion(this.quaternion),
          e.transpose(i),
          e.scale(n, e),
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
      let n = this.inertia,
        e = this.fixedRotation
      ;(this.updateAABB(),
        t.set(
          (this.aabb.upperBound.x - this.aabb.lowerBound.x) / 2,
          (this.aabb.upperBound.y - this.aabb.lowerBound.y) / 2,
          (this.aabb.upperBound.z - this.aabb.lowerBound.z) / 2,
        ),
        mt.calculateInertia(t, this.mass, n),
        this.invInertia.set(
          n.x > 0 && !e ? 1 / n.x : 0,
          n.y > 0 && !e ? 1 / n.y : 0,
          n.z > 0 && !e ? 1 / n.z : 0,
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
      let i = this.velocity,
        o = this.angularVelocity,
        r = this.position,
        a = this.force,
        c = this.torque,
        l = this.quaternion,
        h = this.invMass,
        d = this.invInertiaWorld,
        u = this.linearFactor,
        f = h * t
      ;((i.x += a.x * f * u.x), (i.y += a.y * f * u.y), (i.z += a.z * f * u.z))
      let m = d.elements,
        g = this.angularFactor,
        y = c.x * g.x,
        w = c.y * g.y,
        v = c.z * g.z
      ;((o.x += t * (m[0] * y + m[1] * w + m[2] * v)),
        (o.y += t * (m[3] * y + m[4] * w + m[5] * v)),
        (o.z += t * (m[6] * y + m[7] * w + m[8] * v)),
        (r.x += i.x * t),
        (r.y += i.y * t),
        (r.z += i.z * t),
        l.integrate(this.angularVelocity, t, this.angularFactor, l),
        n && (e ? l.normalizeFast() : l.normalize()),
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
      for (let a = 0; a !== r; a++) ((i[a] = t[a]), (o[a] = n[a]))
      ;((t.length = 0), (n.length = 0))
      for (let a = 0; a !== r; a++) {
        let c = i[a].id,
          l = o[a].id,
          h = c < l ? `${c},${l}` : `${l},${c}`
        ;((e[h] = a), e.keys.push(h))
      }
      for (let a = 0; a !== e.keys.length; a++) {
        let c = e.keys.pop(),
          l = e[c]
        ;(t.push(i[l]), n.push(o[l]), delete e[c])
      }
    }
    setWorld(t) {}
    static boundingSphereCheck(t, n) {
      let e = new p()
      t.position.vsub(n.position, e)
      let i = t.shapes[0],
        o = n.shapes[0]
      return Math.pow(i.boundingSphereRadius + o.boundingSphereRadius, 2) > e.lengthSquared()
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
      let i = t.bodies,
        o = i.length,
        r,
        a
      for (let c = 0; c !== o; c++)
        for (let l = 0; l !== c; l++)
          ((r = i[c]), (a = i[l]), this.needBroadphaseCollision(r, a) && this.intersectionTest(r, a, n, e))
    }
    aabbQuery(t, n, e) {
      e === void 0 && (e = [])
      for (let i = 0; i < t.bodies.length; i++) {
        let o = t.bodies[i]
        ;(o.aabbNeedsUpdate && o.updateAABB(), o.aabb.overlaps(n) && e.push(o))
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
    set(t, n, e, i, o, r, a) {
      ;(this.rayFromWorld.copy(t),
        this.rayToWorld.copy(n),
        this.hitNormalWorld.copy(e),
        this.hitPointWorld.copy(i),
        (this.shape = o),
        (this.body = r),
        (this.distance = a))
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
    let e = this.checkCollisionResponse
    if (
      (e && !t.collisionResponse) ||
      (this.collisionFilterGroup & t.collisionFilterMask) === 0 ||
      (t.collisionFilterGroup & this.collisionFilterMask) === 0
    )
      return
    let i = qr,
      o = Lr
    for (let r = 0, a = t.shapes.length; r < a; r++) {
      let c = t.shapes[r]
      if (
        !(e && !c.collisionResponse) &&
        (t.quaternion.mult(t.shapeOrientations[r], o),
        t.quaternion.vmult(t.shapeOffsets[r], i),
        i.vadd(t.position, i),
        this.intersectShape(c, o, i, t),
        this.result.shouldStop)
      )
        break
    }
  }
  intersectBodies(t, n) {
    n && ((this.result = n), this.updateDirection())
    for (let e = 0, i = t.length; !this.result.shouldStop && e < i; e++) this.intersectBody(t[e])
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
      c = this.direction,
      l = new p(0, 0, 1)
    n.vmult(l, l)
    let h = new p()
    r.vsub(e, h)
    let d = h.dot(l)
    a.vsub(e, h)
    let u = h.dot(l)
    if (d * u > 0 || r.distanceTo(a) < d) return
    let f = l.dot(c)
    if (Math.abs(f) < this.precision) return
    let m = new p(),
      g = new p(),
      y = new p()
    r.vsub(e, m)
    let w = -l.dot(m) / f
    ;(c.scale(w, g), r.vadd(g, y), this.reportIntersection(l, y, o, i, -1))
  }
  getAABB(t) {
    let { lowerBound: n, upperBound: e } = t,
      i = this.to,
      o = this.from
    ;((n.x = Math.min(i.x, o.x)),
      (n.y = Math.min(i.y, o.y)),
      (n.z = Math.min(i.z, o.z)),
      (e.x = Math.max(i.x, o.x)),
      (e.y = Math.max(i.y, o.y)),
      (e.z = Math.max(i.z, o.z)))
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
    for (let f = c; f < h; f++)
      for (let m = l; m < d; m++) {
        if (this.result.shouldStop) return
        if ((t.getAabbAtIndex(f, m, u), !!u.overlapsRay(r))) {
          if (
            (t.getConvexTrianglePillar(f, m, !1),
            U.pointToWorldFrame(e, n, t.pillarOffset, Oe),
            this._intersectConvex(t.pillarConvex, n, Oe, i, o, Li),
            this.result.shouldStop)
          )
            return
          ;(t.getConvexTrianglePillar(f, m, !0),
            U.pointToWorldFrame(e, n, t.pillarOffset, Oe),
            this._intersectConvex(t.pillarConvex, n, Oe, i, o, Li))
        }
      }
  }
  _intersectSphere(t, n, e, i, o) {
    let r = this.from,
      a = this.to,
      c = t.radius,
      l = (a.x - r.x) ** 2 + (a.y - r.y) ** 2 + (a.z - r.z) ** 2,
      h = 2 * ((a.x - r.x) * (r.x - e.x) + (a.y - r.y) * (r.y - e.y) + (a.z - r.z) * (r.z - e.z)),
      d = (r.x - e.x) ** 2 + (r.y - e.y) ** 2 + (r.z - e.z) ** 2 - c ** 2,
      u = h ** 2 - 4 * l * d,
      f = jr,
      m = Or
    if (!(u < 0))
      if (u === 0) (r.lerp(a, u, f), f.vsub(e, m), m.normalize(), this.reportIntersection(m, f, o, i, -1))
      else {
        let g = (-h - Math.sqrt(u)) / (2 * l),
          y = (-h + Math.sqrt(u)) / (2 * l)
        if (
          (g >= 0 &&
            g <= 1 &&
            (r.lerp(a, g, f), f.vsub(e, m), m.normalize(), this.reportIntersection(m, f, o, i, -1)),
          this.result.shouldStop)
        )
          return
        y >= 0 &&
          y <= 1 &&
          (r.lerp(a, y, f), f.vsub(e, m), m.normalize(), this.reportIntersection(m, f, o, i, -1))
      }
  }
  _intersectConvex(t, n, e, i, o, r) {
    let a = Hr,
      c = Wi,
      l = (r && r.faceList) || null,
      h = t.faces,
      d = t.vertices,
      u = t.faceNormals,
      f = this.direction,
      m = this.from,
      g = this.to,
      y = m.distanceTo(g),
      w = l ? l.length : h.length,
      v = this.result
    for (let b = 0; !v.shouldStop && b < w; b++) {
      let M = l ? l[b] : b,
        z = h[M],
        A = u[M],
        x = n,
        C = e
      ;(c.copy(d[z[0]]), x.vmult(c, c), c.vadd(C, c), c.vsub(m, c), x.vmult(A, a))
      let B = f.dot(a)
      if (Math.abs(B) < this.precision) continue
      let S = a.dot(c) / B
      if (!(S < 0)) {
        ;(f.scale(S, ht), ht.vadd(m, ht), gt.copy(d[z[0]]), x.vmult(gt, gt), C.vadd(gt, gt))
        for (let k = 1; !v.shouldStop && k < z.length - 1; k++) {
          ;(zt.copy(d[z[k]]),
            At.copy(d[z[k + 1]]),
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
      u = Xr,
      f = $r,
      m = Kr,
      g = Zr,
      y = t.indices
    t.vertices
    let w = this.from,
      v = this.to,
      b = this.direction
    ;(l.position.copy(e),
      l.quaternion.copy(n),
      U.vectorToLocalFrame(e, n, b, d),
      U.pointToLocalFrame(e, n, w, u),
      U.pointToLocalFrame(e, n, v, f),
      (f.x *= t.scale.x),
      (f.y *= t.scale.y),
      (f.z *= t.scale.z),
      (u.x *= t.scale.x),
      (u.y *= t.scale.y),
      (u.z *= t.scale.z),
      f.vsub(u, d),
      d.normalize())
    let M = u.distanceSquared(f)
    t.tree.rayQuery(this, l, c)
    for (let z = 0, A = c.length; !this.result.shouldStop && z !== A; z++) {
      let x = c[z]
      ;(t.getNormal(x, a), t.getVertex(y[x * 3], gt), gt.vsub(u, h))
      let C = d.dot(a),
        B = a.dot(h) / C
      if (B < 0) continue
      ;(d.scale(B, ht), ht.vadd(u, ht), t.getVertex(y[x * 3 + 1], zt), t.getVertex(y[x * 3 + 2], At))
      let S = ht.distanceSquared(u)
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
    constructor(t, n, e) {
      ;(e === void 0 && (e = {}),
        (e = $e.defaults(e, {
          collideConnected: !0,
          wakeUpBodies: !0,
        })),
        (this.equations = []),
        (this.bodyA = t),
        (this.bodyB = n),
        (this.id = s.idCounter++),
        (this.collideConnected = e.collideConnected),
        e.wakeUpBodies && (t && t.wakeUp(), n && n.wakeUp()))
    }
    update() {
      throw new Error('method update() not implmemented in this Constraint subclass!')
    }
    enable() {
      let t = this.equations
      for (let n = 0; n < t.length; n++) t[n].enabled = !0
    }
    disable() {
      let t = this.equations
      for (let n = 0; n < t.length; n++) t[n].enabled = !1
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
    constructor(t, n, e, i) {
      ;(e === void 0 && (e = -1e6),
        i === void 0 && (i = 1e6),
        (this.id = s.idCounter++),
        (this.minForce = e),
        (this.maxForce = i),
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
      let t = this.jacobianElementA,
        n = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        o = e.position,
        r = i.position
      return t.spatial.dot(o) + n.spatial.dot(r)
    }
    computeGW() {
      let t = this.jacobianElementA,
        n = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        o = e.velocity,
        r = i.velocity,
        a = e.angularVelocity,
        c = i.angularVelocity
      return t.multiplyVectors(o, a) + n.multiplyVectors(r, c)
    }
    computeGWlambda() {
      let t = this.jacobianElementA,
        n = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        o = e.vlambda,
        r = i.vlambda,
        a = e.wlambda,
        c = i.wlambda
      return t.multiplyVectors(o, a) + n.multiplyVectors(r, c)
    }
    computeGiMf() {
      let t = this.jacobianElementA,
        n = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        o = e.force,
        r = e.torque,
        a = i.force,
        c = i.torque,
        l = e.invMassSolve,
        h = i.invMassSolve
      return (
        o.scale(l, Vi),
        a.scale(h, ji),
        e.invInertiaWorldSolve.vmult(r, Oi),
        i.invInertiaWorldSolve.vmult(c, Hi),
        t.multiplyVectors(Vi, Oi) + n.multiplyVectors(ji, Hi)
      )
    }
    computeGiMGt() {
      let t = this.jacobianElementA,
        n = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        o = e.invMassSolve,
        r = i.invMassSolve,
        a = e.invInertiaWorldSolve,
        c = i.invInertiaWorldSolve,
        l = o + r
      return (
        a.vmult(t.rotational, Ge),
        (l += Ge.dot(t.rotational)),
        c.vmult(n.rotational, Ge),
        (l += Ge.dot(n.rotational)),
        l
      )
    }
    addToWlambda(t) {
      let n = this.jacobianElementA,
        e = this.jacobianElementB,
        i = this.bi,
        o = this.bj,
        r = ea
      ;(i.vlambda.addScaledVector(i.invMassSolve * t, n.spatial, i.vlambda),
        o.vlambda.addScaledVector(o.invMassSolve * t, e.spatial, o.vlambda),
        i.invInertiaWorldSolve.vmult(n.rotational, r),
        i.wlambda.addScaledVector(t, r, i.wlambda),
        o.invInertiaWorldSolve.vmult(e.rotational, r),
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
        h = i.velocity,
        d = i.angularVelocity
      ;(i.force, i.torque)
      let u = o.velocity,
        f = o.angularVelocity
      ;(o.force, o.torque)
      let m = ia,
        g = this.jacobianElementA,
        y = this.jacobianElementB,
        w = this.ni
      ;(r.cross(w, c),
        a.cross(w, l),
        w.negate(g.spatial),
        c.negate(g.rotational),
        y.spatial.copy(w),
        y.rotational.copy(l),
        m.copy(o.position),
        m.vadd(a, m),
        m.vsub(i.position, m),
        m.vsub(r, m))
      let v = w.dot(m),
        b = this.restitution + 1,
        M = b * u.dot(w) - b * h.dot(w) + f.dot(l) - d.dot(c),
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
    constructor(t, n, e, i, o) {
      ;(n === void 0 && (n = new p()),
        i === void 0 && (i = new p()),
        o === void 0 && (o = 1e6),
        super(t, e),
        (this.pivotA = n.clone()),
        (this.pivotB = i.clone()))
      let r = (this.equationX = new ce(t, e)),
        a = (this.equationY = new ce(t, e)),
        c = (this.equationZ = new ce(t, e))
      ;(this.equations.push(r, a, c),
        (r.minForce = a.minForce = c.minForce = -o),
        (r.maxForce = a.maxForce = c.maxForce = o),
        r.ni.set(1, 0, 0),
        a.ni.set(0, 1, 0),
        c.ni.set(0, 0, 1))
    }
    update() {
      let t = this.bodyA,
        n = this.bodyB,
        e = this.equationX,
        i = this.equationY,
        o = this.equationZ
      ;(t.quaternion.vmult(this.pivotA, e.ri),
        n.quaternion.vmult(this.pivotB, e.rj),
        i.ri.copy(e.ri),
        i.rj.copy(e.rj),
        o.ri.copy(e.ri),
        o.rj.copy(e.rj))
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
        i = this.axisA,
        o = this.axisB,
        r = ha,
        a = ua,
        c = this.jacobianElementA,
        l = this.jacobianElementB
      ;(i.cross(o, r), o.cross(i, a), c.rotational.copy(a), l.rotational.copy(r))
      let h = Math.cos(this.angle) - i.dot(o),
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
        i = this.axisA,
        o = this.axisB,
        r = da,
        a = pa,
        c = this.jacobianElementA,
        l = this.jacobianElementB
      ;(i.cross(o, r), o.cross(i, a), c.rotational.copy(a), l.rotational.copy(r))
      let h = Math.cos(this.maxAngle) - i.dot(o),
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
      let t = this.bodyA,
        n = this.bodyB,
        e = this.coneEquation,
        i = this.twistEquation
      ;(super.update(),
        t.vectorToWorldFrame(this.axisA, e.axisA),
        n.vectorToWorldFrame(this.axisB, e.axisB),
        this.axisA.tangents(i.axisA, i.axisA),
        t.vectorToWorldFrame(i.axisA, i.axisA),
        this.axisB.tangents(i.axisB, i.axisB),
        n.vectorToWorldFrame(i.axisB, i.axisB),
        (e.angle = this.angle),
        (i.maxAngle = this.twistAngle))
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
      let e = this.axisA,
        i = this.axisB,
        o = this.jacobianElementA,
        r = this.jacobianElementB
      ;(o.rotational.copy(e), i.negate(r.rotational))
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
    setMotorSpeed(t) {
      this.motorEquation.targetVelocity = t
    }
    setMotorMaxForce(t) {
      ;((this.motorEquation.maxForce = t), (this.motorEquation.minForce = -t))
    }
    update() {
      let t = this.bodyA,
        n = this.bodyB,
        e = this.motorEquation,
        i = this.rotationalEquation1,
        o = this.rotationalEquation2,
        r = fa,
        a = ma,
        c = this.axisA,
        l = this.axisB
      ;(super.update(),
        t.quaternion.vmult(c, r),
        n.quaternion.vmult(l, a),
        r.tangents(i.axisA, o.axisA),
        i.axisB.copy(a),
        o.axisB.copy(a),
        this.motorEquation.enabled &&
          (t.quaternion.vmult(this.axisA, e.axisA), n.quaternion.vmult(this.axisB, e.axisB)))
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
      let c = this.jacobianElementA,
        l = this.jacobianElementB
      ;(a.negate(c.spatial), o.negate(c.rotational), l.spatial.copy(a), l.rotational.copy(r))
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
  calculateLocalInertia(t, n) {
    n === void 0 && (n = new p())
    let e = (2 * t * this.radius * this.radius) / 5
    return ((n.x = e), (n.y = e), (n.z = e), n)
  }
  volume() {
    return (4 * Math.PI * Math.pow(this.radius, 3)) / 3
  }
  updateBoundingSphereRadius() {
    this.boundingSphereRadius = this.radius
  }
  calculateWorldAABB(t, n, e, i) {
    let o = this.radius,
      r = ['x', 'y', 'z']
    for (let a = 0; a < r.length; a++) {
      let c = r[a]
      ;((e[c] = t[c] - o), (i[c] = t[c] + o))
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
      let n = this.worldNormal
      ;(n.set(0, 0, 1), t.vmult(n, n), (this.worldNormalNeedsUpdate = !1))
    }
    calculateLocalInertia(t, n) {
      return (n === void 0 && (n = new p()), n)
    }
    volume() {
      return Number.MAX_VALUE
    }
    calculateWorldAABB(t, n, e, i) {
      ;(Bt.set(0, 0, 1), n.vmult(Bt, Bt))
      let o = Number.MAX_VALUE
      ;(e.set(-o, -o, -o),
        i.set(o, o, o),
        Bt.x === 1 ? (i.x = t.x) : Bt.x === -1 && (e.x = t.x),
        Bt.y === 1 ? (i.y = t.y) : Bt.y === -1 && (e.y = t.y),
        Bt.z === 1 ? (i.z = t.z) : Bt.z === -1 && (e.z = t.z))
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
      let n = this.equations,
        e = n.indexOf(t)
      e !== -1 && n.splice(e, 1)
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
        i = this.iterations,
        o = this.tolerance * this.tolerance,
        r = this.equations,
        a = r.length,
        c = n.bodies,
        l = c.length,
        h = t,
        d,
        u,
        f,
        m,
        g,
        y
      if (a !== 0) for (let M = 0; M !== l; M++) c[M].updateSolveMassProperties()
      let w = wa,
        v = xa,
        b = ga
      ;((w.length = a), (v.length = a), (b.length = a))
      for (let M = 0; M !== a; M++) {
        let z = r[M]
        ;((b[M] = 0), (v[M] = z.computeB(h)), (w[M] = 1 / z.computeC()))
      }
      if (a !== 0) {
        for (let A = 0; A !== l; A++) {
          let x = c[A],
            C = x.vlambda,
            B = x.wlambda
          ;(C.set(0, 0, 0), B.set(0, 0, 0))
        }
        for (e = 0; e !== i; e++) {
          m = 0
          for (let A = 0; A !== a; A++) {
            let x = r[A]
            ;((d = v[A]),
              (u = w[A]),
              (y = b[A]),
              (g = x.computeGWlambda()),
              (f = u * (d - g - x.eps * y)),
              y + f < x.minForce ? (f = x.minForce - y) : y + f > x.maxForce && (f = x.maxForce - y),
              (b[A] += f),
              (m += f > 0 ? f : -f),
              x.addToWlambda(f))
          }
          if (m * m < o) break
        }
        for (let A = 0; A !== l; A++) {
          let x = c[A],
            C = x.velocity,
            B = x.angularVelocity
          ;(x.vlambda.vmul(x.linearFactor, x.vlambda),
            C.vadd(x.vlambda, C),
            x.wlambda.vmul(x.angularFactor, x.wlambda),
            B.vadd(x.wlambda, B))
        }
        let M = r.length,
          z = 1 / h
        for (; M--;) r[M].multiplier = b[M] * z
      }
      return e
    }
  },
  ga = [],
  wa = [],
  xa = []
var eu = H.STATIC
var Hn = class {
    constructor() {
      ;((this.objects = []), (this.type = Object))
    }
    release() {
      let t = arguments.length
      for (let n = 0; n !== t; n++) this.objects.push(n < 0 || arguments.length <= n ? void 0 : arguments[n])
      return this
    }
    get() {
      return this.objects.length === 0 ? this.constructObject() : this.objects.pop()
    }
    constructObject() {
      throw new Error('constructObject() not implemented in this Pool subclass yet!')
    }
    resize(t) {
      let n = this.objects
      for (; n.length > t;) n.pop()
      for (; n.length < t;) n.push(this.constructObject())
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
    constructor(t) {
      ;((this.contactPointPool = []),
        (this.frictionEquationPool = []),
        (this.result = []),
        (this.frictionResult = []),
        (this.v3pool = new Gn()),
        (this.world = t),
        (this.currentContactMaterial = t.defaultContactMaterial),
        (this.enableFrictionReduction = !1))
    }
    createContactEquation(t, n, e, i, o, r) {
      let a
      ;(this.contactPointPool.length
        ? ((a = this.contactPointPool.pop()), (a.bi = t), (a.bj = n))
        : (a = new ce(t, n)),
        (a.enabled =
          t.collisionResponse && n.collisionResponse && e.collisionResponse && i.collisionResponse))
      let c = this.currentContactMaterial
      ;((a.restitution = c.restitution),
        a.setSpookParams(c.contactEquationStiffness, c.contactEquationRelaxation, this.world.dt))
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
        a = this.world,
        c = this.currentContactMaterial,
        l = c.friction,
        h = o.material || e.material,
        d = r.material || i.material
      if ((h && d && h.friction >= 0 && d.friction >= 0 && (l = h.friction * d.friction), l > 0)) {
        let u = l * (a.frictionGravity || a.gravity).length(),
          f = e.invMass + i.invMass
        f > 0 && (f = 1 / f)
        let m = this.frictionEquationPool,
          g = m.length ? m.pop() : new tn(e, i, u * f),
          y = m.length ? m.pop() : new tn(e, i, u * f)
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
          g.setSpookParams(c.frictionEquationStiffness, c.frictionEquationRelaxation, a.dt),
          y.setSpookParams(c.frictionEquationStiffness, c.frictionEquationRelaxation, a.dt),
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
      for (let a = 0; a !== t; a++)
        ((n = this.result[this.result.length - 1 - a]),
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
    getContacts(t, n, e, i, o, r, a) {
      ;((this.contactPointPool = o),
        (this.frictionEquationPool = a),
        (this.result = i),
        (this.frictionResult = r))
      let c = za,
        l = Aa,
        h = ba,
        d = Ma
      for (let u = 0, f = t.length; u !== f; u++) {
        let m = t[u],
          g = n[u],
          y = null
        m.material && g.material && (y = e.getContactMaterial(m.material, g.material) || null)
        let w =
          (m.type & H.KINEMATIC && g.type & H.STATIC) ||
          (m.type & H.STATIC && g.type & H.KINEMATIC) ||
          (m.type & H.KINEMATIC && g.type & H.KINEMATIC)
        for (let v = 0; v < m.shapes.length; v++) {
          ;(m.quaternion.mult(m.shapeOrientations[v], c),
            m.quaternion.vmult(m.shapeOffsets[v], h),
            h.vadd(m.position, h))
          let b = m.shapes[v]
          for (let M = 0; M < g.shapes.length; M++) {
            ;(g.quaternion.mult(g.shapeOrientations[M], l),
              g.quaternion.vmult(g.shapeOffsets[M], d),
              d.vadd(g.position, d))
            let z = g.shapes[M]
            if (
              !(
                b.collisionFilterMask & z.collisionFilterGroup &&
                z.collisionFilterMask & b.collisionFilterGroup
              ) ||
              h.distanceTo(d) > b.boundingSphereRadius + z.boundingSphereRadius
            )
              continue
            let A = null
            ;(b.material && z.material && (A = e.getContactMaterial(b.material, z.material) || null),
              (this.currentContactMaterial = A || y || e.defaultContactMaterial))
            let x = b.type | z.type,
              C = this[x]
            if (C) {
              let B = !1
              ;(b.type < z.type
                ? (B = C.call(this, b, z, h, d, c, l, m, g, b, z, w))
                : (B = C.call(this, z, b, d, h, l, c, g, m, b, z, w)),
                B && w && (e.shapeOverlapKeeper.set(b.id, z.id), e.bodyOverlapKeeper.set(m.id, g.id)))
            }
          }
        }
      }
    }
    sphereSphere(t, n, e, i, o, r, a, c, l, h, d) {
      if (d) return e.distanceSquared(i) < (t.radius + n.radius) ** 2
      let u = this.createContactEquation(a, c, t, n, l, h)
      ;(i.vsub(e, u.ni),
        u.ni.normalize(),
        u.ri.copy(u.ni),
        u.rj.copy(u.ni),
        u.ri.scale(t.radius, u.ri),
        u.rj.scale(-n.radius, u.rj),
        u.ri.vadd(e, u.ri),
        u.ri.vsub(a.position, u.ri),
        u.rj.vadd(i, u.rj),
        u.rj.vsub(c.position, u.rj),
        this.result.push(u),
        this.createFrictionEquationsFromContact(u, this.frictionResult))
    }
    spherePlane(t, n, e, i, o, r, a, c, l, h, d) {
      let u = this.createContactEquation(a, c, t, n, l, h)
      if (
        (u.ni.set(0, 0, 1),
        r.vmult(u.ni, u.ni),
        u.ni.negate(u.ni),
        u.ni.normalize(),
        u.ni.scale(t.radius, u.ri),
        e.vsub(i, De),
        u.ni.scale(u.ni.dot(De), Gi),
        De.vsub(Gi, u.rj),
        -De.dot(u.ni) <= t.radius)
      ) {
        if (d) return !0
        let f = u.ri,
          m = u.rj
        ;(f.vadd(e, f),
          f.vsub(a.position, f),
          m.vadd(i, m),
          m.vsub(c.position, m),
          this.result.push(u),
          this.createFrictionEquationsFromContact(u, this.frictionResult))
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
      let u = this.v3pool,
        f = Za
      ;(e.vsub(i, Ye), n.getSideNormals(f, r))
      let m = t.radius,
        g = !1,
        y = Qa,
        w = Ja,
        v = tc,
        b = null,
        M = 0,
        z = 0,
        A = 0,
        x = null
      for (let I = 0, W = f.length; I !== W && g === !1; I++) {
        let q = Ua
        q.copy(f[I])
        let N = q.length()
        q.normalize()
        let G = Ye.dot(q)
        if (G < N + m && G > 0) {
          let Y = Xa,
            L = $a
          ;(Y.copy(f[(I + 1) % 3]), L.copy(f[(I + 2) % 3]))
          let ut = Y.length(),
            vt = L.length()
          ;(Y.normalize(), L.normalize())
          let Kt = Ye.dot(Y),
            Ee = Ye.dot(L)
          if (Kt < ut && Kt > -ut && Ee < vt && Ee > -vt) {
            let dt = Math.abs(G - N - m)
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
        let I = this.createContactEquation(a, c, t, n, l, h)
        ;(y.scale(-m, I.ri),
          I.ni.copy(y),
          I.ni.negate(I.ni),
          y.scale(b, y),
          w.scale(z, w),
          y.vadd(w, y),
          v.scale(A, v),
          y.vadd(v, I.rj),
          I.ri.vadd(e, I.ri),
          I.ri.vsub(a.position, I.ri),
          I.rj.vadd(i, I.rj),
          I.rj.vsub(c.position, I.rj),
          this.result.push(I),
          this.createFrictionEquationsFromContact(I, this.frictionResult))
      }
      let C = u.get(),
        B = Ka
      for (let I = 0; I !== 2 && !g; I++)
        for (let W = 0; W !== 2 && !g; W++)
          for (let q = 0; q !== 2 && !g; q++)
            if (
              (C.set(0, 0, 0),
              I ? C.vadd(f[0], C) : C.vsub(f[0], C),
              W ? C.vadd(f[1], C) : C.vsub(f[1], C),
              q ? C.vadd(f[2], C) : C.vsub(f[2], C),
              i.vadd(C, B),
              B.vsub(e, B),
              B.lengthSquared() < m * m)
            ) {
              if (d) return !0
              g = !0
              let N = this.createContactEquation(a, c, t, n, l, h)
              ;(N.ri.copy(B),
                N.ri.normalize(),
                N.ni.copy(N.ri),
                N.ri.scale(m, N.ri),
                N.rj.copy(C),
                N.ri.vadd(e, N.ri),
                N.ri.vsub(a.position, N.ri),
                N.rj.vadd(i, N.rj),
                N.rj.vsub(c.position, N.rj),
                this.result.push(N),
                this.createFrictionEquationsFromContact(N, this.frictionResult))
            }
      ;(u.release(C), (C = null))
      let S = u.get(),
        k = u.get(),
        P = u.get(),
        E = u.get(),
        F = u.get(),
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
            if (G < f[N].length() && Y < m) {
              if (d) return !0
              g = !0
              let L = this.createContactEquation(a, c, t, n, l, h)
              ;(k.vadd(E, L.rj),
                L.rj.copy(L.rj),
                F.negate(L.ni),
                L.ni.normalize(),
                L.ri.copy(L.rj),
                L.ri.vadd(i, L.ri),
                L.ri.vsub(e, L.ri),
                L.ri.normalize(),
                L.ri.scale(m, L.ri),
                L.ri.vadd(e, L.ri),
                L.ri.vsub(a.position, L.ri),
                L.rj.vadd(i, L.rj),
                L.rj.vsub(c.position, L.rj),
                this.result.push(L),
                this.createFrictionEquationsFromContact(L, this.frictionResult))
            }
          }
      u.release(S, k, P, E, F)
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
        for (let v = 0; v !== g.length; v++) {
          if (d) return !0
          let b = this.createContactEquation(a, c, t, n, l, h),
            M = b.ri,
            z = b.rj
          ;(m.negate(b.ni),
            g[v].normal.negate(y),
            y.scale(g[v].depth, y),
            g[v].point.vadd(y, M),
            z.copy(g[v].point),
            M.vsub(e, M),
            z.vsub(i, z),
            M.vadd(e, M),
            M.vsub(a.position, M),
            z.vadd(i, z),
            z.vsub(c.position, z),
            this.result.push(b),
            w++,
            this.enableFrictionReduction || this.createFrictionEquationsFromContact(b, this.frictionResult))
        }
        this.enableFrictionReduction && w && this.createFrictionFromAverage(w)
      }
    }
    sphereConvex(t, n, e, i, o, r, a, c, l, h, d) {
      let u = this.v3pool
      e.vsub(i, ec)
      let f = n.faceNormals,
        m = n.faces,
        g = n.vertices,
        y = t.radius,
        w = !1
      for (let v = 0; v !== g.length; v++) {
        let b = g[v],
          M = oc
        ;(r.vmult(b, M), i.vadd(M, M))
        let z = ic
        if ((M.vsub(e, z), z.lengthSquared() < y * y)) {
          if (d) return !0
          w = !0
          let A = this.createContactEquation(a, c, t, n, l, h)
          ;(A.ri.copy(z),
            A.ri.normalize(),
            A.ni.copy(A.ri),
            A.ri.scale(y, A.ri),
            M.vsub(i, A.rj),
            A.ri.vadd(e, A.ri),
            A.ri.vsub(a.position, A.ri),
            A.rj.vadd(i, A.rj),
            A.rj.vsub(c.position, A.rj),
            this.result.push(A),
            this.createFrictionEquationsFromContact(A, this.frictionResult))
          return
        }
      }
      for (let v = 0, b = m.length; v !== b && w === !1; v++) {
        let M = f[v],
          z = m[v],
          A = rc
        r.vmult(M, A)
        let x = ac
        ;(r.vmult(g[z[0]], x), x.vadd(i, x))
        let C = cc
        ;(A.scale(-y, C), e.vadd(C, C))
        let B = lc
        C.vsub(x, B)
        let S = B.dot(A),
          k = hc
        if ((e.vsub(x, k), S < 0 && k.dot(A) > 0)) {
          let P = []
          for (let E = 0, F = z.length; E !== F; E++) {
            let T = u.get()
            ;(r.vmult(g[z[E]], T), i.vadd(T, T), P.push(T))
          }
          if (Ya(P, A, e)) {
            if (d) return !0
            w = !0
            let E = this.createContactEquation(a, c, t, n, l, h)
            ;(A.scale(-y, E.ri), A.negate(E.ni))
            let F = u.get()
            A.scale(-S, F)
            let T = u.get()
            ;(A.scale(-y, T),
              e.vsub(i, E.rj),
              E.rj.vadd(T, E.rj),
              E.rj.vadd(F, E.rj),
              E.rj.vadd(i, E.rj),
              E.rj.vsub(c.position, E.rj),
              E.ri.vadd(e, E.ri),
              E.ri.vsub(a.position, E.ri),
              u.release(F),
              u.release(T),
              this.result.push(E),
              this.createFrictionEquationsFromContact(E, this.frictionResult))
            for (let I = 0, W = P.length; I !== W; I++) u.release(P[I])
            return
          } else
            for (let E = 0; E !== z.length; E++) {
              let F = u.get(),
                T = u.get()
              ;(r.vmult(g[z[(E + 1) % z.length]], F),
                r.vmult(g[z[(E + 2) % z.length]], T),
                i.vadd(F, F),
                i.vadd(T, T))
              let I = nc
              T.vsub(F, I)
              let W = sc
              I.unit(W)
              let q = u.get(),
                N = u.get()
              e.vsub(F, N)
              let G = N.dot(W)
              ;(W.scale(G, q), q.vadd(F, q))
              let Y = u.get()
              if ((q.vsub(e, Y), G > 0 && G * G < I.lengthSquared() && Y.lengthSquared() < y * y)) {
                if (d) return !0
                let L = this.createContactEquation(a, c, t, n, l, h)
                ;(q.vsub(i, L.rj),
                  q.vsub(e, L.ni),
                  L.ni.normalize(),
                  L.ni.scale(y, L.ri),
                  L.rj.vadd(i, L.rj),
                  L.rj.vsub(c.position, L.rj),
                  L.ri.vadd(e, L.ri),
                  L.ri.vsub(a.position, L.ri),
                  this.result.push(L),
                  this.createFrictionEquationsFromContact(L, this.frictionResult))
                for (let ut = 0, vt = P.length; ut !== vt; ut++) u.release(P[ut])
                ;(u.release(F), u.release(T), u.release(q), u.release(Y), u.release(N))
                return
              }
              ;(u.release(F), u.release(T), u.release(q), u.release(Y), u.release(N))
            }
          for (let E = 0, F = P.length; E !== F; E++) u.release(P[E])
        }
      }
    }
    planeConvex(t, n, e, i, o, r, a, c, l, h, d) {
      let u = uc,
        f = dc
      ;(f.set(0, 0, 1), o.vmult(f, f))
      let m = 0,
        g = pc
      for (let y = 0; y !== n.vertices.length; y++)
        if ((u.copy(n.vertices[y]), r.vmult(u, u), i.vadd(u, u), u.vsub(e, g), f.dot(g) <= 0)) {
          if (d) return !0
          let v = this.createContactEquation(a, c, t, n, l, h),
            b = fc
          ;(f.scale(f.dot(g), b),
            u.vsub(b, b),
            b.vsub(e, v.ri),
            v.ni.copy(f),
            u.vsub(i, v.rj),
            v.ri.vadd(e, v.ri),
            v.ri.vsub(a.position, v.ri),
            v.rj.vadd(i, v.rj),
            v.rj.vsub(c.position, v.rj),
            this.result.push(v),
            m++,
            this.enableFrictionReduction || this.createFrictionEquationsFromContact(v, this.frictionResult))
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
      let u = n.data,
        f = t.radius,
        m = n.elementSize,
        g = Sc,
        y = Ec
      U.pointToLocalFrame(i, r, e, y)
      let w = Math.floor((y.x - f) / m) - 1,
        v = Math.ceil((y.x + f) / m) + 1,
        b = Math.floor((y.y - f) / m) - 1,
        M = Math.ceil((y.y + f) / m) + 1
      if (v < 0 || M < 0 || w > u.length || b > u[0].length) return
      ;(w < 0 && (w = 0),
        v < 0 && (v = 0),
        b < 0 && (b = 0),
        M < 0 && (M = 0),
        w >= u.length && (w = u.length - 1),
        v >= u.length && (v = u.length - 1),
        M >= u[0].length && (M = u[0].length - 1),
        b >= u[0].length && (b = u[0].length - 1))
      let z = []
      n.getRectMinMax(w, b, v, M, z)
      let A = z[0],
        x = z[1]
      if (y.z - f > x || y.z + f < A) return
      let C = this.result
      for (let B = w; B < v; B++)
        for (let S = b; S < M; S++) {
          let k = C.length,
            P = !1
          if (
            (n.getConvexTrianglePillar(B, S, !1),
            U.pointToWorldFrame(i, r, n.pillarOffset, g),
            e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
              (P = this.sphereConvex(t, n.pillarConvex, e, g, o, r, a, c, t, n, d)),
            (d && P) ||
              (n.getConvexTrianglePillar(B, S, !0),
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
      let u = n.data,
        f = n.elementSize,
        m = t.boundingSphereRadius,
        g = kc,
        y = Bc,
        w = Ac
      U.pointToLocalFrame(i, r, e, w)
      let v = Math.floor((w.x - m) / f) - 1,
        b = Math.ceil((w.x + m) / f) + 1,
        M = Math.floor((w.y - m) / f) - 1,
        z = Math.ceil((w.y + m) / f) + 1
      if (b < 0 || z < 0 || v > u.length || M > u[0].length) return
      ;(v < 0 && (v = 0),
        b < 0 && (b = 0),
        M < 0 && (M = 0),
        z < 0 && (z = 0),
        v >= u.length && (v = u.length - 1),
        b >= u.length && (b = u.length - 1),
        z >= u[0].length && (z = u[0].length - 1),
        M >= u[0].length && (M = u[0].length - 1))
      let A = []
      n.getRectMinMax(v, M, b, z, A)
      let x = A[0],
        C = A[1]
      if (!(w.z - m > C || w.z + m < x))
        for (let B = v; B < b; B++)
          for (let S = M; S < z; S++) {
            let k = !1
            if (
              (n.getConvexTrianglePillar(B, S, !1),
              U.pointToWorldFrame(i, r, n.pillarOffset, g),
              e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
                (k = this.convexConvex(t, n.pillarConvex, e, g, o, r, a, c, null, null, d, y, null)),
              (d && k) ||
                (n.getConvexTrianglePillar(B, S, !0),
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
        let m = this.createContactEquation(c, a, n, t, l, h)
        ;(u.normalize(),
          m.rj.copy(u),
          m.rj.scale(t.radius, m.rj),
          m.ni.copy(u),
          m.ni.negate(m.ni),
          m.ri.set(0, 0, 0),
          this.result.push(m),
          this.createFrictionEquationsFromContact(m, this.frictionResult))
      }
    }
    planeParticle(t, n, e, i, o, r, a, c, l, h, d) {
      let u = vc
      ;(u.set(0, 0, 1), a.quaternion.vmult(u, u))
      let f = gc
      if ((i.vsub(a.position, f), u.dot(f) <= 0)) {
        if (d) return !0
        let g = this.createContactEquation(c, a, n, t, l, h)
        ;(g.ni.copy(u), g.ni.negate(g.ni), g.ri.set(0, 0, 0))
        let y = wc
        ;(u.scale(u.dot(i), y),
          i.vsub(y, y),
          g.rj.copy(y),
          this.result.push(g),
          this.createFrictionEquationsFromContact(g, this.frictionResult))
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
        for (let w = 0, v = t.faces.length; w !== v; w++) {
          let b = [t.worldVertices[t.faces[w][0]]],
            M = t.worldFaceNormals[w]
          i.vsub(b[0], Yi)
          let z = -M.dot(Yi)
          if (g === null || Math.abs(z) < Math.abs(g)) {
            if (d) return !0
            ;((g = z), (u = w), f.copy(M))
          }
        }
        if (u !== -1) {
          let w = this.createContactEquation(c, a, n, t, l, h)
          ;(f.scale(g, m), m.vadd(i, m), m.vsub(e, m), w.rj.copy(m), f.negate(w.ni), w.ri.set(0, 0, 0))
          let v = w.ri,
            b = w.rj
          ;(v.vadd(i, v),
            v.vsub(c.position, v),
            b.vadd(e, b),
            b.vsub(a.position, b),
            this.result.push(w),
            this.createFrictionEquationsFromContact(w, this.frictionResult))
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
        y = Na,
        w = qa,
        v = ja,
        b = Fa,
        M = Ca,
        z = Oa
      U.pointToLocalFrame(i, r, e, y)
      let A = t.radius
      ;(v.lowerBound.set(y.x - A, y.y - A, y.z - A),
        v.upperBound.set(y.x + A, y.y + A, y.z + A),
        n.getTrianglesInAABB(v, z))
      let x = Ia,
        C = t.radius * t.radius
      for (let E = 0; E < z.length; E++)
        for (let F = 0; F < 3; F++)
          if ((n.getVertex(n.indices[z[E] * 3 + F], x), x.vsub(y, M), M.lengthSquared() <= C)) {
            if ((b.copy(x), U.pointToWorldFrame(i, r, b, x), x.vsub(e, M), d)) return !0
            let T = this.createContactEquation(a, c, t, n, l, h)
            ;(T.ni.copy(M),
              T.ni.normalize(),
              T.ri.copy(T.ni),
              T.ri.scale(t.radius, T.ri),
              T.ri.vadd(e, T.ri),
              T.ri.vsub(a.position, T.ri),
              T.rj.copy(x),
              T.rj.vsub(c.position, T.rj),
              this.result.push(T),
              this.createFrictionEquationsFromContact(T, this.frictionResult))
          }
      for (let E = 0; E < z.length; E++)
        for (let F = 0; F < 3; F++) {
          ;(n.getVertex(n.indices[z[E] * 3 + F], u),
            n.getVertex(n.indices[z[E] * 3 + ((F + 1) % 3)], f),
            f.vsub(u, m),
            y.vsub(f, w))
          let T = w.dot(m)
          y.vsub(u, w)
          let I = w.dot(m)
          if (
            I > 0 &&
            T < 0 &&
            (y.vsub(u, w),
            g.copy(m),
            g.normalize(),
            (I = w.dot(g)),
            g.scale(I, w),
            w.vadd(u, w),
            w.distanceTo(y) < t.radius)
          ) {
            if (d) return !0
            let q = this.createContactEquation(a, c, t, n, l, h)
            ;(w.vsub(y, q.ni),
              q.ni.normalize(),
              q.ni.scale(t.radius, q.ri),
              q.ri.vadd(e, q.ri),
              q.ri.vsub(a.position, q.ri),
              U.pointToWorldFrame(i, r, w, w),
              w.vsub(c.position, q.rj),
              U.vectorToWorldFrame(r, q.ni, q.ni),
              U.vectorToWorldFrame(r, q.ri, q.ri),
              this.result.push(q),
              this.createFrictionEquationsFromContact(q, this.frictionResult))
          }
        }
      let B = La,
        S = Wa,
        k = Va,
        P = Sa
      for (let E = 0, F = z.length; E !== F; E++) {
        ;(n.getTriangleVertices(z[E], B, S, k), n.getNormal(z[E], P), y.vsub(B, w))
        let T = w.dot(P)
        if (
          (P.scale(T, w), y.vsub(w, w), (T = w.distanceTo(y)), yt.pointInTriangle(w, B, S, k) && T < t.radius)
        ) {
          if (d) return !0
          let I = this.createContactEquation(a, c, t, n, l, h)
          ;(w.vsub(y, I.ni),
            I.ni.normalize(),
            I.ni.scale(t.radius, I.ri),
            I.ri.vadd(e, I.ri),
            I.ri.vsub(a.position, I.ri),
            U.pointToWorldFrame(i, r, w, w),
            w.vsub(c.position, I.rj),
            U.vectorToWorldFrame(r, I.ni, I.ni),
            U.vectorToWorldFrame(r, I.ri, I.ri),
            this.result.push(I),
            this.createFrictionEquationsFromContact(I, this.frictionResult))
        }
      }
      z.length = 0
    }
    planeTrimesh(t, n, e, i, o, r, a, c, l, h, d) {
      let u = new p(),
        f = ka
      ;(f.set(0, 0, 1), o.vmult(f, f))
      for (let m = 0; m < n.vertices.length / 3; m++) {
        n.getVertex(m, u)
        let g = new p()
        ;(g.copy(u), U.pointToWorldFrame(i, r, g, u))
        let y = Ba
        if ((u.vsub(e, y), f.dot(y) <= 0)) {
          if (d) return !0
          let v = this.createContactEquation(a, c, t, n, l, h)
          v.ni.copy(f)
          let b = Ea
          ;(f.scale(y.dot(f), b),
            u.vsub(b, b),
            v.ri.copy(b),
            v.ri.vsub(a.position, v.ri),
            v.rj.copy(u),
            v.rj.vsub(c.position, v.rj),
            this.result.push(v),
            this.createFrictionEquationsFromContact(v, this.frictionResult))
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
  for (let o = 0; o !== i; o++) {
    let r = s[o],
      a = Ha
    s[(o + 1) % i].vsub(r, a)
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
      let e = this.getKey(t, n),
        i = this.current,
        o = 0
      for (; e > i[o];) o++
      if (e !== i[o]) {
        for (let r = i.length - 1; r >= o; r--) i[r + 1] = i[r]
        i[o] = e
      }
    }
    tick() {
      let t = this.current
      ;((this.current = this.previous), (this.previous = t), (this.current.length = 0))
    }
    getDiff(t, n) {
      let e = this.current,
        i = this.previous,
        o = e.length,
        r = i.length,
        a = 0
      for (let c = 0; c < o; c++) {
        let l = !1,
          h = e[c]
        for (; h > i[a];) a++
        ;((l = h === i[a]), l || Ui(t, h))
      }
      a = 0
      for (let c = 0; c < r; c++) {
        let l = !1,
          h = i[c]
        for (; h > e[a];) a++
        ;((l = e[a] === h), l || Ui(n, h))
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
      let t = this.data,
        n = t.keys
      for (; n.length > 0;) {
        let e = n.pop()
        delete t[e]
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
      let t = this.collisionMatrixPrevious
      ;((this.collisionMatrixPrevious = this.collisionMatrix),
        (this.collisionMatrix = t),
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
    raycastAll(t, n, e, i) {
      return (
        e === void 0 && (e = {}),
        (e.mode = yt.ALL),
        (e.from = t),
        (e.to = n),
        (e.callback = i),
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
    addBody(t) {
      this.bodies.includes(t) ||
        ((t.index = this.bodies.length),
        this.bodies.push(t),
        (t.world = this),
        t.initPosition.copy(t.position),
        t.initVelocity.copy(t.velocity),
        (t.timeLastSleepy = this.time),
        t instanceof H &&
          (t.initAngularVelocity.copy(t.angularVelocity), t.initQuaternion.copy(t.quaternion)),
        this.collisionMatrix.setNumObjects(this.bodies.length),
        (this.addBodyEvent.body = t),
        (this.idToBodyMap[t.id] = t),
        this.dispatchEvent(this.addBodyEvent))
    }
    removeBody(t) {
      t.world = null
      let n = this.bodies.length - 1,
        e = this.bodies,
        i = e.indexOf(t)
      if (i !== -1) {
        e.splice(i, 1)
        for (let o = 0; o !== e.length; o++) e[o].index = o
        ;(this.collisionMatrix.setNumObjects(n),
          (this.removeBodyEvent.body = t),
          delete this.idToBodyMap[t.id],
          this.dispatchEvent(this.removeBodyEvent))
      }
    }
    getBodyById(t) {
      return this.idToBodyMap[t]
    }
    getShapeById(t) {
      let n = this.bodies
      for (let e = 0; e < n.length; e++) {
        let i = n[e].shapes
        for (let o = 0; o < i.length; o++) {
          let r = i[o]
          if (r.id === t) return r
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
      let e = nt.now() / 1e3
      if (!this.lastCallTime) this.step(t, void 0, n)
      else {
        let i = e - this.lastCallTime
        this.step(t, i, n)
      }
      this.lastCallTime = e
    }
    step(t, n, e) {
      if ((e === void 0 && (e = 10), n === void 0)) (this.internalStep(t), (this.time += t))
      else {
        this.accumulator += n
        let i = nt.now(),
          o = 0
        for (
          ;
          this.accumulator >= t &&
          o < e &&
          (this.internalStep(t), (this.accumulator -= t), o++, !(nt.now() - i > t * 1e3));
        );
        this.accumulator = this.accumulator % t
        let r = this.accumulator / t
        for (let a = 0; a !== this.bodies.length; a++) {
          let c = this.bodies[a]
          ;(c.previousPosition.lerp(c.position, r, c.interpolatedPosition),
            c.previousQuaternion.slerp(c.quaternion, r, c.interpolatedQuaternion),
            c.previousQuaternion.normalize())
        }
        this.time += n
      }
    }
    internalStep(t) {
      this.dt = t
      let n = this.contacts,
        e = Pc,
        i = _c,
        o = this.bodies.length,
        r = this.bodies,
        a = this.solver,
        c = this.gravity,
        l = this.doProfiling,
        h = this.profile,
        d = H.DYNAMIC,
        u = -1 / 0,
        f = this.constraints,
        m = Tc
      c.length()
      let g = c.x,
        y = c.y,
        w = c.z,
        v = 0
      for (l && (u = nt.now()), v = 0; v !== o; v++) {
        let E = r[v]
        if (E.type === d) {
          let F = E.force,
            T = E.mass
          ;((F.x += T * g), (F.y += T * y), (F.z += T * w))
        }
      }
      for (let E = 0, F = this.subsystems.length; E !== F; E++) this.subsystems[E].update()
      ;(l && (u = nt.now()),
        (e.length = 0),
        (i.length = 0),
        this.broadphase.collisionPairs(this, e, i),
        l && (h.broadphase = nt.now() - u))
      let b = f.length
      for (v = 0; v !== b; v++) {
        let E = f[v]
        if (!E.collideConnected)
          for (let F = e.length - 1; F >= 0; F -= 1)
            ((E.bodyA === e[F] && E.bodyB === i[F]) || (E.bodyB === e[F] && E.bodyA === i[F])) &&
              (e.splice(F, 1), i.splice(F, 1))
      }
      ;(this.collisionMatrixTick(), l && (u = nt.now()))
      let M = Fc,
        z = n.length
      for (v = 0; v !== z; v++) M.push(n[v])
      n.length = 0
      let A = this.frictionEquations.length
      for (v = 0; v !== A; v++) m.push(this.frictionEquations[v])
      for (
        this.frictionEquations.length = 0,
          this.narrowphase.getContacts(e, i, this, n, M, this.frictionEquations, m),
          l && (h.narrowphase = nt.now() - u),
          l && (u = nt.now()),
          v = 0;
        v < this.frictionEquations.length;
        v++
      )
        a.addEquation(this.frictionEquations[v])
      let x = n.length
      for (let E = 0; E !== x; E++) {
        let F = n[E],
          T = F.bi,
          I = F.bj,
          W = F.si,
          q = F.sj,
          N
        if (
          (T.material && I.material
            ? (N = this.getContactMaterial(T.material, I.material) || this.defaultContactMaterial)
            : (N = this.defaultContactMaterial),
          N.friction,
          T.material &&
            I.material &&
            (T.material.friction >= 0 &&
              I.material.friction >= 0 &&
              T.material.friction * I.material.friction,
            T.material.restitution >= 0 &&
              I.material.restitution >= 0 &&
              (F.restitution = T.material.restitution * I.material.restitution)),
          a.addEquation(F),
          T.allowSleep &&
            T.type === H.DYNAMIC &&
            T.sleepState === H.SLEEPING &&
            I.sleepState === H.AWAKE &&
            I.type !== H.STATIC)
        ) {
          let G = I.velocity.lengthSquared() + I.angularVelocity.lengthSquared(),
            Y = I.sleepSpeedLimit ** 2
          G >= Y * 2 && (T.wakeUpAfterNarrowphase = !0)
        }
        if (
          I.allowSleep &&
          I.type === H.DYNAMIC &&
          I.sleepState === H.SLEEPING &&
          T.sleepState === H.AWAKE &&
          T.type !== H.STATIC
        ) {
          let G = T.velocity.lengthSquared() + T.angularVelocity.lengthSquared(),
            Y = T.sleepSpeedLimit ** 2
          G >= Y * 2 && (I.wakeUpAfterNarrowphase = !0)
        }
        ;(this.collisionMatrix.set(T, I, !0),
          this.collisionMatrixPrevious.get(T, I) ||
            ((we.body = I), (we.contact = F), T.dispatchEvent(we), (we.body = T), I.dispatchEvent(we)),
          this.bodyOverlapKeeper.set(T.id, I.id),
          this.shapeOverlapKeeper.set(W.id, q.id))
      }
      for (
        this.emitContactEvents(), l && ((h.makeContactConstraints = nt.now() - u), (u = nt.now())), v = 0;
        v !== o;
        v++
      ) {
        let E = r[v]
        E.wakeUpAfterNarrowphase && (E.wakeUp(), (E.wakeUpAfterNarrowphase = !1))
      }
      for (b = f.length, v = 0; v !== b; v++) {
        let E = f[v]
        E.update()
        for (let F = 0, T = E.equations.length; F !== T; F++) {
          let I = E.equations[F]
          a.addEquation(I)
        }
      }
      ;(a.solve(t, this), l && (h.solve = nt.now() - u), a.removeAllEquations())
      let C = Math.pow
      for (v = 0; v !== o; v++) {
        let E = r[v]
        if (E.type & d) {
          let F = C(1 - E.linearDamping, t),
            T = E.velocity
          T.scale(F, T)
          let I = E.angularVelocity
          if (I) {
            let W = C(1 - E.angularDamping, t)
            I.scale(W, I)
          }
        }
      }
      ;(this.dispatchEvent(Ic), l && (u = nt.now()))
      let S = this.stepnumber % (this.quatNormalizeSkip + 1) === 0,
        k = this.quatNormalizeFast
      for (v = 0; v !== o; v++) r[v].integrate(t, S, k)
      ;(this.clearForces(),
        (this.broadphase.dirty = !0),
        l && (h.integrate = nt.now() - u),
        (this.stepnumber += 1),
        this.dispatchEvent(Cc))
      let P = !0
      if (this.allowSleep)
        for (P = !1, v = 0; v !== o; v++) {
          let E = r[v]
          ;(E.sleepTick(this.time), E.sleepState !== H.SLEEPING && (P = !0))
        }
      this.hasActiveBodies = P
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
          let a = this.getShapeById(Et[o]),
            c = this.getShapeById(Et[o + 1])
          ;((Ct.shapeA = a),
            (Ct.shapeB = c),
            a && (Ct.bodyA = a.body),
            c && (Ct.bodyB = c.body),
            this.dispatchEvent(Ct))
        }
        Ct.bodyA = Ct.bodyB = Ct.shapeA = Ct.shapeB = null
      }
      if (i) {
        for (let o = 0, r = St.length; o < r; o += 2) {
          let a = this.getShapeById(St[o]),
            c = this.getShapeById(St[o + 1])
          ;((It.shapeA = a),
            (It.shapeB = c),
            a && (It.bodyA = a.body),
            c && (It.bodyB = c.body),
            this.dispatchEvent(It))
        }
        It.bodyA = It.bodyB = It.shapeA = It.shapeB = null
      }
    }
    clearForces() {
      let t = this.bodies,
        n = t.length
      for (let e = 0; e !== n; e++) {
        let i = t[e]
        ;(i.force, i.torque, i.force.set(0, 0, 0), i.torque.set(0, 0, 0))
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
  no = 1,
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
  function i(c, l, h, d, u, f, m, g, y, w) {
    let v = l ? l.pointToWorldFrame(h.vsub(l.center)) : t,
      b = l ? l.quaternion.mult(g) : g,
      M = new H({
        mass: u,
        quaternion: b,
        shape: f,
        position: v.vadd(b.vmult(d)),
        angularDamping: 0.995,
        linearDamping: 0.022,
        collisionFilterGroup: m,
        collisionFilterMask: no | (m === Lt ? Xt | he : m === Xt ? Lt | he : Lt | Xt),
      })
    if (((M.center = d), (M.part = c), (e[c] = M), s.addBody(M), l)) {
      let z = {
          pivotA: h.vsub(l.center),
          pivotB: d.negate(),
          collideConnected: !1,
        },
        A =
          w === void 0
            ? new Kn(l, M, z, y)
            : new Me(l, M, {
                ...z,
                axisA: Ft,
                axisB: Ft,
                angle: y,
                twistAngle: w,
              })
      for (let x of A.equations) x.setSpookParams(2e6, 3, Zn)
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
function eo(s, t, n) {
  let e = new H({
    shape: new on(),
    collisionFilterGroup: no,
    collisionFilterMask: Lt | Xt | he,
    position: n,
    quaternion: new Q().setFromVectors(cn, t),
  })
  return (s.addBody(e), e)
}
function so(s, { radius: t }) {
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
    i = Rc(n, j(s.point.x, s.point.y, s.point.z), s.initialYaw + Math.PI),
    o = Object.values(i),
    r = new H({
      type: H.KINEMATIC,
      position: i.waist.position,
      quaternion: i.waist.quaternion,
      collisionFilterMask: 0,
    })
  n.addBody(r)
  let a = new Me(r, i.waist, {
    axisA: Ft,
    axisB: Ft,
    angle: 0.54,
    twistAngle: 0.57,
    maxForce: 21e3,
  })
  for (let x of a.equations) x.setSpookParams(3e6, 2, Zn)
  n.addConstraint(a)
  let c = !0,
    l = eo(n, j(0, 0, -1), j(0, 0, t)),
    h = j(),
    d = j(),
    u = j(),
    f = j(),
    m = j(),
    g = j(),
    y = new Q(),
    w = new Q(),
    v = o.reduce((x, C) => x + C.mass, 0),
    b,
    M = !1
  e.addEventListener('collide', ({ body: x, contact: C }) => {
    if (c) return
    let B = Math.abs(C.getImpactVelocityAlongNormal()),
      S = B * Math.sqrt(x.mass),
      k = x.mass >= 5.1
    if (B < 0.85 || S < 1.95 || (b && (!M && b.major !== k ? !k : b.force >= S))) return
    let P = C.bi === x ? C.ri : C.rj
    b = {
      speed: B,
      force: S,
      major: k,
      part: x.part,
      x: x.position.x + P.x,
      y: 0,
      z: x.position.z + P.z,
    }
  })
  function z() {
    ;((c = !1), n.removeConstraint(a), n.removeBody(r), f.setZero(), m.setZero())
    for (let B of o)
      (f.addScaledVector(B.mass / v, B.velocity, f), m.addScaledVector(B.mass / v, B.position, m))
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
      ;(y.setFromAxisAngle(Ft, S),
        w.setFromAxisAngle(cn, 0.79 * s.shake),
        y.mult(w, r.quaternion),
        d.copy(C),
        d.vsub(r.position, r.velocity),
        r.velocity.scale(1 / x, r.velocity))
    }
    let B = Math.ceil(x / Zn)
    for (let S = 0; S < B; S++) {
      let { x: k, z: P } = i.waist.position,
        E = lengthXZ(k, P)
      E > t - 2 &&
        (h.set(-k / E, 0, -P / E),
        h.scale(-t, l.position),
        l.quaternion.setFromVectors(cn, h),
        (l.aabbNeedsUpdate = !0))
      for (let F of o) {
        let T = F.angularVelocity,
          I = T.length(),
          W = F.mass > 4 ? 15 : 23
        I > W && T.scale(W / I, T)
      }
      n.step(x / B)
    }
    if (!c && !M && !b?.major && i.waist.position.y < 0.44) {
      let S = n.contacts.find((k) => (k.bi === e && k.bj.mass >= 5.1) || (k.bj === e && k.bi.mass >= 5.1))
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
    parts: i,
    mass: v,
    step: A,
  }
}
var io = 9.81,
  ts = 1.84,
  Nc = 0.33,
  es = 0.61,
  ns = 2.56,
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
  for (let o of [n, -n])
    for (let r = 0; r <= 14; r++) {
      let a = o * (0.12 + r * 0.11),
        c = t.yaw + a + o * e,
        l = pt(t, t.yaw + a, ns, o * es)
      if (lengthXZ(l.x, l.z) > s.radius - 0.08) continue
      let h = hi(s, l, c) - 0.85,
        d = Math.min(9.8, h) - r * 0.173 - (o === n ? 0 : 1.06)
      ;(!i || d > i.value) &&
        (i = {
          yaw: c,
          spin: a,
          start: l,
          space: h,
          side: o,
          value: d,
        })
    }
  return i
}
function Lc(s, t) {
  let { radius: n } = s.arena,
    { boss: e, player: i } = s,
    o = s.grabs
      ? (s.lastGrab + 1 + Math.floor(s.random() * (Qn.length - 1))) % Qn.length
      : t.retaliation
        ? 1
        : lengthXZ(e.x, e.z) > n * 0.58
          ? 2
          : 0
  ;((s.lastGrab = o), s.grabs++)
  let { beats: r, angle: a, speed: c, lift: l } = Qn[o],
    h = t.side || s.predator?.side || 1,
    d = t.hunting
      ? pt(e, e.yaw, square(e.speed) / (2 * huntSpeedLimits.brake))
      : {
          x: e.x,
          z: e.z,
        }
  t.hunting && clampToRing(d, huntRadius(s.arena))
  let {
      spin: u,
      start: f,
      space: m,
      yaw: g,
      side: y,
    } = qc(
      s.arena,
      {
        ...d,
        yaw: e.yaw,
      },
      h,
      a,
    ),
    w = (l + Math.sqrt(square(l) + 2 * io * (ts - Nc))) / io,
    v = r.at(-1)[0] + (y === h ? 0.213 : 0.335),
    b = v + w,
    M = Math.min(c, Math.max(0, m) / (w + 0.19)),
    z = pt(f, g, M * w)
  return {
    age: 0,
    grip: 0,
    phase: 'hold',
    shake: 0,
    side: y,
    yaw: g,
    spin: u,
    variant: o,
    beats: r,
    first: h,
    release: v,
    land: b,
    duration: b + oo + is,
    riseAt: 1 / 0,
    getUp: 0,
    lastImpact: -1 / 0,
    lift: l,
    velocity: M,
    landing: z,
    start: f,
    initialYaw: e.yaw,
    initial: {
      x: i.x,
      y: i.y,
      z: i.z,
    },
    local: {
      x: 0,
      y: 1.2,
      z: 2.7,
    },
    point: {
      x: i.x,
      y: i.y + 1.18,
      z: i.z,
    },
    strength: clamp((M + l) / 11, 0.81, 1.17),
  }
}
function ro(s, t, n) {
  if (t.hunting) return t.kind === 'bite'
  if (t.seizes !== 'any' && !(t.seizes === 'gold' && n === 'gold')) return !1
  let { boss: e, player: i } = s
  return i.y < Le.height && distanceXZ(pt(e, e.yaw, Le.reach), i) < Le.grab
}
function ao(s, t, n) {
  let { boss: e, battle: i, player: o } = s,
    r = Lc(s, t),
    a = o.hp * i.heroHealth
  ;((r.fatal = n >= a),
    (r.ragdoll = so(r, s.arena)),
    (s.grab = r),
    i.hurt(r.fatal ? a * 0.83 : n, 0),
    (i.attack.length = r.duration),
    (i.queue = null),
    (i.airSpent = !1),
    (o.dashing = !1),
    (o.stride = null),
    (o.trail = 0),
    t.hunting || (e.speed = 0),
    (e.pendingBrace = e.reaction = null),
    s.predator && ((s.predator.provoked = null), (s.predator.accel = 0)),
    (t.caught = !0),
    t.hunting ||
      ((t.kind = 'bite'),
      (t.live = !1),
      t.zones && (t.zones.length = 0),
      t.objects && (t.objects.length = 0)),
    (s.integrated || !e.speed) && (i.freeze = 0.071),
    s.emit('clamp', r.point, r.strength))
}
function Jn(s, t, n, e, i) {
  return lerp(s, t, smoothStep01(i)) + e * n * i * i * (i - 1)
}
function Wc(s, t) {
  let { age: n, beats: e, release: i, side: o, local: r } = s,
    a = e.at(-1)[0],
    c = n - a
  if (
    ((s.grip = smoothStep01(n / 0.087) * (1 - smoothStep01((n - i - 0.055) / (ss - 0.055)))),
    (t.yaw = s.initialYaw + s.spin * smoothStep01((n - 0.096) / (i - 0.19))),
    c <= 0)
  ) {
    let l = 0,
      h = 0,
      d = 1.2
    for (let [u, f, m] of e) {
      if (n <= u) {
        let g = clamp((n - l) / (u - l))
        ;((r.x = lerp(h, f * s.first, smoothStep01(g))),
          (r.y = lerp(d, m, smoothStep01(g)) + 0.13 * square(sinAngle(Math.PI * g))),
          (r.z =
            2.58 + 0.12 * (1 - smoothStep01(n / 0.16)) - 0.395 * r.x * r.x - 0.12 * smoothStep01(n / 0.15)))
        break
      }
      ;((l = u), (h = f * s.first), (d = m))
    }
  } else if (n <= i) {
    let [, l, h] = e.at(-1),
      d = i - a,
      u = c / d,
      f = s.yaw - t.yaw,
      m = s.first !== o ? 1.08 * square(sinAngle(Math.PI * u)) : 0
    ;((r.x = Jn(l * s.first, es * o, sinAngle(f) * s.velocity, d, u) - o * m),
      (r.y = Jn(h, ts, s.lift, d, u) - 0.115 * square(sinAngle(Math.PI * u))),
      (r.z = Jn(2.46 - 0.395 * l * l, ns, cosAngle(f) * s.velocity, d, u)))
  } else {
    let l = clamp((n - i) / ss),
      h = 4.5 * l * expScalar(-6.5 * l)
    ;((r.x = o * (es * (1 - smoothStep01(l)) + 0.81 * h)),
      (r.y = lerp(ts, 1.23, smoothStep01(l)) + 0.31 * h),
      (r.z = lerp(ns, 2.5, smoothStep01(l)) + 0.29 * h))
  }
  s.shake = r.x
}
function Vc({ radius: s }, t, n, e) {
  let { age: i, release: o, point: r, local: a } = t
  if (i >= t.riseAt) {
    t.getUp = t.fatal ? 0 : clamp((i - t.riseAt) / is)
    return
  }
  if (i < o) {
    let h = pt(n, n.yaw, a.z, a.x)
    if (
      ((r.x = lerp(t.initial.x, h.x, t.grip)),
      (r.y = lerp(t.initial.y + 1.18, a.y, t.grip)),
      (r.z = lerp(t.initial.z, h.z, t.grip)),
      lengthXZ(r.x, r.z) > s)
    ) {
      clampToRing(r, s)
      let d = r.x - n.x,
        u = r.z - n.z
      ;((a.x = d * cosAngle(n.yaw) - u * sinAngle(n.yaw)), (a.z = d * sinAngle(n.yaw) + u * cosAngle(n.yaw)))
    }
    t.ragdoll.step(e, r)
    return
  }
  t.phase === 'hold' && (t.phase = 'flight')
  let c = t.ragdoll.step(e),
    l = t.ragdoll.parts.waist.position
  return ((r.x = l.x), (r.y = l.y), (r.z = l.z), clampToRing(r, s), c)
}
function jc(s, t, n, e) {
  let { point: i, age: o, release: r, strength: a } = t
  for (let c = 1; c < t.beats.length; c++) {
    let l = t.beats[c][0] - 0.026
    n < l && o >= l && s.emit('wrench', i, c % 2 ? 0.95 : 1.1)
  }
  if ((n < r && o >= r && s.emit('fling', i, a), !!e)) {
    if (t.phase === 'flight' && !e.major) {
      ;(o - t.lastImpact > 0.08 && s.emit('body', e, e.weight * 0.63), (t.lastImpact = o))
      return
    }
    t.phase === 'flight'
      ? ((t.phase = 'ground'),
        (t.land = o),
        (t.lastImpact = o),
        (t.landing = e),
        (t.riseAt = o + (t.fatal ? 2.25 : oo)),
        (t.duration = t.riseAt + (t.fatal ? 0 : is)),
        (s.battle.attack.length = t.duration),
        s.emit('slam', e, clamp(0.69 * a + 0.46 * e.weight, 0.82, 1.29)),
        (s.integrated || !s.boss.speed) && (s.battle.freeze = 0.076),
        t.fatal && ((s.player.hp = 0), s.battle.end(!1)))
      : e.speed > 1.35 && o - t.lastImpact > 0.073 && (s.emit('body', e, e.weight), (t.lastImpact = o))
  }
}
function ln(s, t, n) {
  let { boss: e, grab: i, player: o, battle: r } = s,
    a = i.age
  if (((i.age = Math.min(i.duration, i.age + t)), s.attack)) {
    let l = s.attack
    ;((l.elapsed = l.wind + i.age),
      (l.progress = clamp(i.age / l.active)),
      (l.live = i.age < l.active),
      (e.motionTime = l.frame / 24 + Math.min(i.age, 0.18)),
      e.speed > 0 && steerLion(s, e.yaw, 0, t),
      Wc(i, e),
      i.age >= i.release + ss && n(s, l))
  }
  let c = Vc(s.arena, i, e, t)
  ;((o.x = i.point.x),
    (o.y = Math.max(0, i.point.y - 1.18)),
    (o.z = i.point.z),
    r.result || (o.yaw += shortestAngleDelta(o.yaw, yawTo(o, e)) * Math.min(1, t * 13)),
    !s.attack && s.hunt && !r.result && ((s.hunt.sinceStrike += t), Ht(s, predictIntercept(s), t)),
    i.age >= i.duration - 0.48 && !i.fatal
      ? setClip(o, r.kit.idle, 0.48 + i.age - i.duration, !0)
      : r.result || setClip(o, r.kit.hit, Math.min(0.26, i.age)),
    jc(s, i, a, c),
    i.age >= i.duration &&
      !i.fatal &&
      ((s.grab = null),
      (r.attack = r.queue = null),
      (r.invulnerable = r.clock + 0.17),
      s.hunt &&
        ((s.hunt.mode = 'chase'),
        (s.hunt.rest = s.profile?.cadence?.rise ?? 0),
        (s.hunt.linked = !1),
        (s.hunt.deadline = s.time + s.hunt.rest + 0.27),
        (s.cool = 0.04))))
}
function kt(s, t) {
  s.mode !== t && ((s.mode = t), (s.age = 0))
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
  let { boss: n, hunt: e } = s,
    i = (r) => li(s.arena, pt(n, t, -4.8, r * 6.5), 2.1),
    o = i(e.side)
  ;((e.exit = distanceXZ(n, o) >= 6 ? o : i(-e.side)),
    (e.until = 2.12 + s.random() * 0.72),
    (e.outflanked = e.closeStreak = 0),
    kt(e, 'circle'))
}
function Hc(s, t, n) {
  let { hunt: e, random: i, boss: o, hard: r } = s,
    { crossing: a, radial: c, gap: l, line: h } = t,
    d = distanceToArenaEdge(s.arena, o, h + 1.14),
    u = distanceToArenaEdge(s.arena, o, h - 1.14),
    f = r && Math.abs(a) > 1.1
  ;((e.side = f ? Math.sign(a) : Math.min(d, u) < 4 ? Math.sign(d - u) || 1 : i() < 0.5 ? 1 : -1),
    (e.spring = Bi(s, 'pounce', 'rush', Math.abs(a) > 2 ? 0.35 : 0.65)))
  let m = !s.integrated && (e.closeStreak >= 2 || (e.closeStreak && i() < 0.22))
  if (
    ((e.brakeEarly = e.pursuitStreak >= 2 || (r && !!e.last?.moving && Math.abs(a) > 2.1)),
    m && l < 5.2 && c < 1.8)
  )
    return Oc(s, h)
  let g = r && c > 1.4,
    y = i(),
    w = n || (!g && c < -1.8 && l > 6 && y < 0.64),
    v = l < 6.1,
    b = !g && !w && l < 10 && (y < 0.47 || e.effort > 0.66)
  ;(kt(e, w ? 'watch' : b ? 'circle' : l > 9 || g ? 'chase' : 'stalk'),
    (e.until =
      (w ? 0.4 + 0.54 * i() : b ? 0.75 + 0.89 * i() : v ? 0.2 + 0.54 * i() : 0.65 + i()) * (r ? 0.82 : 1)))
}
function os(s, t, n) {
  let { hunt: e, hard: i, random: o } = s
  if ((Hc(s, t, n), !s.integrated)) return
  let { gap: r, radial: a, crossing: c } = t,
    l = r > 6.35,
    h = a > 1.1 || s.read.volley > 0.36 || Math.abs(s.read.orbit) > 0.44,
    d = s.decisions.at(-1),
    u = r > 4.25 && r < 12.5,
    f = h ? 0.82 : u ? 0.65 : 0.48
  ;((e.available = availableHuntMoves(s)),
    (e.ambush = !d?.kind && !d?.retaliation && e.available.size > 0 && s.remaining.length >= 3 && o() < f),
    (e.range = l ? 3.6 + o() * 1.9 : 3.25 + o() * 1.27))
  let g = ((l ? (h ? 0.46 : 0.58) : 0.18) + o() * (l ? 0.32 : 0.17)) * (i ? 0.86 : 1.05)
  ;((e.deadline = s.time + g + (e.ambush && u ? 0.54 : 0.12)),
    (e.until = Math.min(0.29, g)),
    (e.brakeEarly = !1),
    Math.abs(c) > 1.3 && (e.side = Math.sign(c)),
    kt(e, h || r > 4.4 || n || e.ambush ? 'chase' : 'stalk'),
    (s.cool = g))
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
  let n = s.profile?.cadence
  if (!n) return
  let e = s.predator,
    i = !t.damaged && (t.seizes || t.moving || t.roles?.includes('displacement'))
  ;((e.linked = !e.linked && !i && !t.retaliation && !t.floodsArena),
    (e.rest = i ? n.miss : e.linked ? n.link : n.reset),
    (e.provoked = null))
}
function hn(s, t = 0) {
  let { boss: n, hunt: e, attack: i } = s
  if (((e.exit = null), (e.outflanked = 0), i)) {
    ;((e.closeStreak = i.moving ? 0 : e.closeStreak + 1),
      (e.pursuitStreak = i.moving ? e.pursuitStreak + 1 : 0))
    let r = i.damaged ? 'hit' : i.evaded ? 'evaded' : t ? 'interrupt' : 'miss'
    ;((s.decisions.at(-1).result = r), (e.last = i), (e.sinceStrike = 0), (s.attack = null))
  }
  let o = i && !i.damaged && !t
  if (s.integrated && !t && i) {
    ;((e.opening = o ? 0.29 : 0),
      (e.accel = 0),
      (e.age = 0),
      os(s, predictIntercept(s), !1),
      (s.cool = Math.min(s.cool, s.hard ? 0.14 : 0.23)),
      updateLionGait(n, !0))
    return
  }
  ;((e.opening = o ? (i.moving ? 1.45 : 0.73) : 0),
    (e.until = t || (o ? 0.68 : 0.31) + 0.38 * e.effort + s.random() * 0.29),
    (e.brakeTime = n.speed / 7),
    (s.cool = e.until + (t ? 0 : e.brakeTime)),
    kt(e, !t && n.speed > 0.46 ? 'brake' : 'recover'),
    (e.age = 0),
    t ? ((n.speed = 0), (e.accel = 0)) : updateLionGait(n))
}
function Gc(s, t, n) {
  let { hunt: e, boss: i } = s,
    o = i.recovery?.interrupted
  if (e.mode === 'brake') {
    let r = e.age < Math.min(0.36, e.brakeTime * 0.65)
    ;(moveLion(s, r ? i.yaw : i.yaw + clamp(t.angle, -0.38, 0.38), 0, n), i.speed < 0.16 && kt(e, 'recover'))
    return
  }
  if (!o) {
    let r = e.age < e.until * 0.48 ? i.yaw : t.line
    moveLion(s, r, 0, n)
  }
  e.age >= e.until && (o && updateLionGait(i), (i.recovery = null), (s.cool = 0), os(s, t, !1))
}
function Dc(s, t, n, e) {
  let { boss: i, hunt: o } = s
  if (s.cool > 0 || s.time < s.thinkAt) return !1
  let { gap: r, angle: a, line: c } = t,
    l = (i.speed * i.speed) / (2 * huntSpeedLimits.brake),
    h = s.remaining.length < 8 && !s.remaining.some((f) => attackWeight(s, f) > 0),
    d = r - l > o.range && s.time < o.deadline && Math.abs(a) < 1.1,
    u = o.outflanked > 0.36 || s.time >= o.deadline + 0.19
  if (h || d || (!u && Math.abs(a) > 0.59)) return !1
  if (i.speed > 1.95 && s.time < o.deadline + 0.13) {
    let f = Math.abs(a) > 0.42 ? t.intercept : c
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
  let { hunt: e, boss: i } = s
  ;((e.age += t),
    (e.sinceStrike += t),
    (e.opening = Math.max(0, e.opening - t)),
    (s.cool = Math.max(0, s.cool - t)))
  let o = i.speed > 4 ? i.speed / 45 : e.mode === 'strike' ? 0.13 : -0.18
  if (((e.effort = clamp(e.effort + o * t)), s.attack)) return Gt(s, t)
  let r = predictIntercept(s)
  if (e.mode === 'brake' || e.mode === 'recover') return Gc(s, r, t)
  let { gap: a, line: c, radial: l } = r
  if (e.rest > 0) return a > 4.35 ? Ht(s, r, t) : moveLion(s, e.opening > 0 ? i.yaw : c, 0, t)
  if ((e.mode === 'watch' && s.integrated && s.cool <= 0 && kt(e, 'chase'), e.mode === 'watch')) {
    if (e.age < e.until && a > 4.5 && l < 1.25) return moveLion(s, c, 0, t)
    ;(kt(e, l > 0.85 ? 'chase' : 'stalk'), (e.until = 0.55 + s.random() * 0.81))
  }
  if (e.exit) {
    if (a < 8.16 && e.age < e.until && distanceXZ(i, e.exit) > 2.3) return Cn(s, r, t)
    ;((e.exit = null), kt(e, 'chase'))
  }
  let h = l > 1.68 || (a > 13 && e.age > 0.61)
  e.mode !== 'chase' && (h || e.age >= e.until) && kt(e, 'chase')
  let d = e.mode === 'chase' && a < 4.35 && Math.abs(r.angle) > 0.86 && i.speed < 1.6
  if (
    ((e.outflanked = d ? e.outflanked + t : 0),
    (e.mode === 'chase' || (a < 3.7 && e.mode === 'stalk' && e.age > 0.15)) && (!s.integrated || e.ambush))
  ) {
    let f = chooseHuntAttack(s, r)
    if (f && Yc(s, f))
      return (
        kt(e, 'strike'),
        oe(s, huntMoveKey(f.kind), {
          plan: f,
          view: r,
        }),
        Gt(s, t)
      )
  }
  ;(s.integrated && Dc(s, r, t, n)) ||
    (s.integrated &&
      Math.abs(r.angle) > 1.25 &&
      a < 5.1 &&
      e.age > 0.35 &&
      s.cool <= 0 &&
      s.time >= s.thinkAt &&
      n(s)) ||
    (e.mode === 'chase' ? Ht(s, r, t) : Cn(s, r, t))
}
function as(s, t = s.player) {
  let { boss: n, hunt: e } = s
  return !e || e.opening <= 0 ? 1 : Math.abs(shortestAngleDelta(n.yaw, yawTo(n, t))) > 1.12 ? 1.4 : 1
}
function un(s, t) {
  let n = s.predator
  if (
    !n ||
    s.grab ||
    s.phase !== 'fight' ||
    (s.integrated && !s.remaining.length) ||
    s.attack?.retaliation ||
    n.rest > 0 ||
    (s.profile && s.battle.clock < n.retaliateAt) ||
    (s.profile?.cadence && s.attack && (n.linked || s.attack.seizes))
  )
    return
  let e = Math.max(t.power, t.targetPower ?? 0) >= 0.62
  if (!t.broken && !t.barrage) {
    if (n.provoked) {
      e && (n.provoked.heavy = !0)
      return
    }
    if (!e && s.battle.clock < n.retaliateAt) return
  }
  n.provoked = {
    reaction: t,
    heavy: e,
    pursuit: 0,
  }
}
function Uc(s, t) {
  let { angle: n, crossing: e, radial: i, gap: o } = t,
    r = s.decisions.at(-1),
    a = r?.kind ?? r?.retaliation,
    c = Math.abs(e) > 1.35 || Math.abs(n) > 0.39,
    l = a === 'bite' || (a !== 'swipe' && (c || (o > 3 && i > 0.8) || s.random() < 0.24)),
    h = Math.abs(n) > 0.24 ? Math.sign(n) : Math.abs(e) > 0.52 ? Math.sign(e) : -s.predator.side,
    d = Math.max(0, Math.abs(n) - 0.31) / 2.6,
    u = (l ? 0.404 : 0.353) + (s.hard ? 0 : 0.097) + d,
    f = Math.max(u + (s.profile?.answer ?? 0), s.battle.stun + 0.065)
  return {
    kind: l ? 'swipe' : 'bite',
    side: h,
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
  let { predator: e, boss: i, battle: o } = s,
    r = e?.provoked
  if (!r) return !1
  let { reaction: a } = r,
    c = a.duration - a.age,
    l = s.plate && s.remaining.every((y) => y.floodsArena)
  if ((s.integrated && !s.remaining.length) || l || o.result) return ((e.provoked = null), !1)
  if (!(a.broken ? c < 0.39 : a.age >= (s.hard ? 0.083 : 0.11)) || o.charging || o.stun > 0.39 || i.y > 0.08)
    return !1
  let d = predictIntercept(s)
  if (s.attack) {
    if (!r.heavy || !Xc(s.attack, d)) return (!r.heavy && a !== i.reaction && (e.provoked = null), !1)
    n(s, 0, 'interrupt')
  }
  let u = 3.91 + clamp((i.speed - 1) * 0.14, 0, 0.52),
    f = d.gap + clamp(d.radial * 0.19, -0.3, 0.55) <= u,
    m = Math.abs(d.angle) < (f ? 0.98 : 0.54) && i.speed < 4.3
  if (
    (s.hunt || ((s.hunt = e), (e.last = null), (e.sinceStrike = 10), (e.accel = i.speed = 0)),
    (i.recovery = null),
    (e.exit = null),
    (e.age = e.opening = e.outflanked = s.cool = 0),
    !f || !m)
  )
    return (
      (e.mode = 'chase'),
      (e.sinceStrike += t),
      (r.pursuit += t),
      Ht(s, d, t),
      r.pursuit > (s.hard ? 1.43 : 1.21) && ((e.provoked = null), (e.deadline = s.time), (e.ambush = !1)),
      !0
    )
  let g = Uc(s, d)
  return (
    (e.provoked = null),
    (e.retaliateAt = o.clock + (s.profile?.respite ?? (s.hard ? 1.96 : 2.42))),
    (e.mode = 'strike'),
    (e.side = g.side),
    oe(s, huntMoveKey(g.kind), {
      plan: g,
      view: d,
    }),
    Gt(s, t),
    !0
  )
}
var ls = (s) => s.battle.combat.encounter
function pn(s, t, n) {
  let { radius: e } = s.arena,
    i = s.boss,
    o = s.attack
  ;(s.hunt
    ? hn(s, t)
    : o &&
      (o.floodsArena && (s.plate = null),
      s.emit('spent', i, o.id),
      (s.decisions.at(-1).result = n ?? (o.damaged ? 'hit' : o.evaded ? 'evaded' : 'miss'))),
    (i.recovery =
      t > 0
        ? {
            duration: t,
            time: 0,
            clipTime: n === 'interrupt' ? 0 : i.motionTime,
            move: o?.key,
            interrupted: n === 'interrupt',
          }
        : null),
    (s.attack = null),
    (s.cool = t),
    (i.y = 0),
    clampToRing(i, e - 1),
    n === 'interrupt' &&
      t > 0 &&
      (setLionMotion(
        i,
        o?.soars && t === 2.6
          ? 'tumble'
          : o?.countered && t >= 1.23
            ? 'countered'
            : t === 0.87
              ? 'break'
              : 'stagger',
        i.yaw,
      ),
      (i.motionTime = 0)))
}
function $c(s, t) {
  ;(t && (s.grab = null),
    s.integrated && (s.hunt = null),
    (s.phase = t ? 'victory' : 'defeat'),
    (s.shade = s.plate = null),
    (s.boss.y = 0),
    (s.endAge = 0),
    (s.boss.reaction = s.boss.pendingBrace = null),
    s.predator && (s.predator.provoked = null),
    (s.boss.speed = 0),
    s.boss.motion !== 'defeat' && (s.boss.motionTime = 0),
    setLionMotion(s.boss, t ? 'defeat' : 'roar', s.boss.yaw),
    s.emit(t ? 'win' : 'down', t ? (s.sun ?? s.boss) : s.player))
}
function Zc(s, t) {
  return s.profile
    ? Math.min(s.profile.cap, Math.round(t * s.profile.force))
    : s.hard
      ? Math.min(119, Math.round(t * 1.42))
      : t
}
function uo(s, t) {
  let { battle: n, player: e, boss: i } = s
  if (t.disarmed || t.stagger) {
    ;(n.cancelBoss(t.stagger || 1.23), s.emit('counter', i))
    return
  }
  let o = t.hunting ? checkHuntContact(s) : checkLionContact(t, e)
  if (
    (!t.resolved &&
      t.elapsed >= t.wind &&
      ((t.resolved = !0), s.emit(t.floodsArena ? 'flood' : (t.landing ?? 'land'), i)),
    o && !t.damaged && !t.evaded)
  ) {
    let r = Zc(s, t.hit),
      a = o === 'flood',
      c = n.verdict({
        power: r,
        parry: o === 'gold',
        unavoidable: a,
      })
    if (c === 'parried') {
      let l = t.alwaysPerfect || n.clock - n.attack.start < di,
        h = l && !t.hunting && !s.plate && s.remaining.some((d) => d.floodsArena)
      ;(h &&
        (s.plate = {
          x: e.x,
          z: e.z,
        }),
        n.parry(l),
        s.emit('counter', e),
        l && !h && n.damageBoss(164))
      return
    }
    if (c === 'hurt') {
      if (((t.damaged = !0), ro(s, t, o))) return ao(s, t, r)
      if ((n.takeHit(r, !!t.launches), n.result)) return
    } else !a && (c === 'immune' || c === 'evaded') && ((t.evaded = !0), n.evade(c))
  }
  if (t.elapsed >= t.wind + t.active)
    if ((lo(s, t), t.hunting)) hn(s)
    else {
      let r = t.floodsArena,
        a = s.integrated && s.remaining.length > 0,
        c = r ? 1 : s.hard ? 0.78 : 1,
        l = s.profile?.recovery ?? 0
      if (
        (pn(s, a ? l : t.recovery * c),
        a && !s.profile && s.nightmare && !r && s.spent.length % 3 === 1 && dn(s))
      )
        return
      a && !l && hs(s, t.coursing)
    }
}
function Kc(s, t, n, e) {
  ;((s.hunt = null),
    (s.remaining = s.remaining.filter((i) => i !== t)),
    (s.boss.recovery = null),
    (s.boss.speed = 0),
    (s.attack = n),
    (n.escape = e),
    s.spent.push(n.id),
    s.history.unshift(t),
    (s.history.length = Math.min(3, s.history.length)),
    s.decisions.push({
      time: s.time,
      id: n.id,
      motion: n.motion,
      shape: n.shape,
      response: n.response,
      origin: n.origin,
      target: n.target,
      gate: n.gate?.yaw,
      remaining: s.remaining.length,
    }),
    setLionMotion(s.boss, n.motion, s.boss.yaw),
    (s.boss.motionTime = 0),
    n.gate && s.emit('charge', n.gate),
    s.emit('tell', n.origin, n.id))
}
function po(s, t, n, e) {
  return (
    oe(s, t.key, {
      attack: n,
      escape: e,
    }),
    !0
  )
}
function dn(s) {
  let t = s.integrated && Math.abs(shortestAngleDelta(s.boss.yaw, yawTo(s.boss, s.player))) > 1.28,
    n = [...s.remaining],
    e
  for (; n.length;) {
    let o =
      (t &&
        chooseLionAttack(
          s,
          n.filter((d) => d.punishesRear),
        )) ||
      chooseLionAttack(s, n)
    if (!o) break
    n.splice(n.indexOf(o), 1)
    let r = beginLionAttack(s, o),
      a = ls(s).escape(s, r)
    if (
      (!a &&
        s.remaining.length === 1 &&
        ((r.wind += Math.min(3.5, s.reposition * 0.25)), s.nightmare && ui(s, r), (a = ls(s).escape(s, r))),
      !a)
    )
      continue
    let c = a.stop || Number.isFinite(a.jump) || Number.isFinite(a.roll),
      l = s.decisions.at(-1),
      h = l && (l.id === r.id || (l.response === r.response && l.shape === r.shape))
    if (s.integrated && s.remaining.length > 2 && (h || !c)) {
      ;(!e || c) &&
        (e = {
          spec: o,
          m: r,
          route: a,
        })
      continue
    }
    return ((s.reposition = 0), po(s, o, r, a))
  }
  return e
    ? ((s.reposition = 0), po(s, e.spec, e.m, e.route))
    : (s.reposition++, (s.thinkAt = s.time + (s.integrated ? 0.13 : 0.12)), !1)
}
function Qc(s, t) {
  let { radius: n } = s.arena,
    { boss: e, player: i } = s
  if (s.time >= s.thinkAt && dn(s)) return
  let o = distanceXZ(i, e),
    r = yawTo(e, i),
    a = o > 2.45 ? r : r + (s.reposition % 60 < 30 ? 1 : -1) * 1.9,
    c = shortestAngleDelta(e.yaw, a),
    l = e.yaw + clamp(c, -4.25 * t, 4.25 * t),
    h = Math.min(s.hard ? 10.65 : 9.3, 2.5 + 0.92 * o),
    d = h * Math.max(0.12, cosAngle(c))
  ;((e.speed += clamp(d - e.speed, -t * 31, t * 17)),
    (e.recovery = null),
    setLionMotion(e, h < 5 ? 'walk' : 'run', l),
    moveWithinRadius(e, l, e.speed * t, n - 1.2))
}
function hs(s, t = !1) {
  let n = (s.hunt = s.predator),
    { boss: e } = s
  ;((n.last = null),
    (n.sinceStrike = 10),
    (n.age = n.accel = n.opening = n.outflanked = 0),
    (n.effort *= 0.52),
    (e.recovery = null),
    t || (e.speed = 0),
    ze(s, !1),
    t && (n.mode = 'chase'),
    (s.cool = Math.min(s.hard ? 0.17 : 0.27, s.cool)))
}
function us(s, t) {
  ;(t.hunting ? hn(s) : (pn(s, 0), s.integrated && s.remaining.length && hs(s)),
    s.hunt && ((s.hunt.sinceStrike = s.grab.age), (s.hunt.mode = 'chase'), (s.boss.recovery = null)))
}
function Jc(s, t) {
  let { radius: n } = s.arena,
    { boss: e, player: i, attack: o } = s
  if (s.phase === 'entry') {
    ;(ls(s).entrance(s, t), s.hunt && s.phase === 'fight' && ze(s))
    return
  }
  if (s.phase === 'fight') {
    if (s.grab) return ln(s, t, us)
    if ((s.predator?.rest > 0 && (s.predator.rest = Math.max(0, s.predator.rest - t)), ho(s, t, pn))) {
      ;(separateLionAndPlayer(s), clampToRing(i, n))
      return
    }
    if (s.hunt) {
      ;(rs(s, t, dn),
        o && uo(s, o),
        s.hunt && !s.grab && !s.battle.result && separateLionAndPlayer(s),
        clampToRing(i, n))
      return
    }
    if (o) (Gt(s, t), uo(s, o))
    else if ((s.cool -= t) <= 0)
      s.remaining.length && s.integrated
        ? (hs(s), rs(s, t, dn))
        : s.remaining.length
          ? Qc(s, t)
          : ((s.phase = 'exposed'),
            (s.exposedAt = s.battle.clock),
            (s.sun = {
              x: e.x + sinAngle(e.yaw) * 2.7,
              z: e.z + cosAngle(e.yaw) * 2.7,
            }),
            clampToRing(s.sun, n - 0.5),
            setLionMotion(e, 'countered', e.yaw),
            s.emit('land', s.sun))
    else if (s.integrated && e.recovery && !e.recovery.interrupted && e.recovery.time > 0.16) {
      let r = shortestAngleDelta(e.yaw, yawTo(e, i))
      e.yaw += clamp(r * 4.3, -2.45, 2.45) * t
    }
    ;(!s.grab &&
      !i.dashing &&
      e.y < 0.6 &&
      i.y < 0.6 &&
      distanceXZ(e, i) < 1.47 &&
      s.phase === 'fight' &&
      !o?.extra &&
      moveWithinRadius(i, yawTo(e, i), 1.47 - distanceXZ(e, i), n),
      clampToRing(i, n))
  }
}
var tl = lionAttacks.map((s) =>
    validateMove({
      id: s.key,
      name: s.name,
      begin: (t, n, { attack: e, escape: i }) => Kc(t.encounter.state, s, e, i),
      step(t, n, e, i) {
        let o = t.encounter.state,
          r = o.boss.yaw
        ;(advanceLionAttack(o, e, i), zi(o, e, i, r))
      },
    }),
  ),
  el = huntMoves.map(({ key: s, name: t }) =>
    validateMove({
      id: s,
      name: t,
      begin: (n, e, { plan: i, view: o }) => beginHuntAttack(n.encounter.state, i, o),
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
  let t = yawTo(s.boss, s.player) - s.boss.yaw
  return {
    side: sinAngle(t),
    front: cosAngle(t),
  }
}
function mo(s, t) {
  let { boss: n } = s,
    e = t.power
  ;((n.reaction = {
    ...t,
    age: 0,
    support: ms(n),
    duration: 0.34 + 0.28 * e,
    broken: !1,
  }),
    (n.pendingBrace = null),
    un(s, n.reaction))
}
function ps(s, t, n, e, i) {
  Object.assign(t, fo(s), {
    age: n,
    duration: e,
    barrage: i,
    power: i ? 0.65 : 1,
    support: ms(s.boss),
    serial: s.boss.impact?.serial ?? 0,
    broken: !i,
  })
}
function fs(s, t, n, e = !1) {
  let { boss: i } = s,
    o = qe(n)
  ;((i.pendingBrace = null),
    (i.strain = 0),
    (i.reaction = {}),
    ps(s, i.reaction, -o, Math.max(0.66, t - o), e),
    un(s, i.reaction))
}
function ms(s) {
  let t = Math.max(s.speed, lengthXZ(s.gait.forward, s.gait.side), Math.abs(s.gait.turning) * 1.6)
  return 1 - smoothStep01((t - 0.95) / 3.4)
}
function ds({ boss: s, attack: t }) {
  return s.y < 0.07 && !t?.flight && !s.recovery?.drop
}
function yo(s, t) {
  let { boss: n, battle: e } = s,
    i = clamp(0.31 + t * 0.011, 0.37, 1)
  if (
    ((n.impact = {
      ...fo(s),
      age: 0,
      serial: (n.impact?.serial ?? 0) + 1,
      strength: i,
      damage: t,
      overhead: !!e.trinity?.overhead,
    }),
    s.phase !== 'fight' || n.reaction?.broken)
  )
    return
  if (e.charging) {
    let c = e.trinity.finishing,
      l = n.reaction
    l?.barrage ? c && ps(s, l, 0, l.duration - l.age, !1) : fs(s, 1, n.recovery?.drop ?? 0, !c)
    return
  }
  if (((n.strain = (n.strain ?? 0) + t), t < 32 && n.strain < 53)) return
  let o = clamp(Math.max(t / 92, n.strain / 145), 0.38, 1)
  n.strain = 0
  let r = n.reaction
  if (r && r.age < r.duration - 0.09) {
    ;((r.targetPower = Math.max(r.targetPower ?? r.power, o)), o >= 0.62 && un(s, r))
    return
  }
  let a = {
    ...n.impact,
    power: o,
  }
  ds(s) ? mo(s, a) : (n.pendingBrace = a)
}
function vo(s, t) {
  let { boss: n, battle: e } = s
  ;(n.impact && (n.impact.age += t), n.strain && (n.strain *= expScalar(-t * 2.35)))
  let i = n.reaction
  if (i) {
    if (((i.age += t), !i.broken)) {
      let r = 1 - expScalar(-t * 32)
      ;((i.support = lerp(i.support, ds(s) ? ms(n) : 0, r)),
        i.targetPower && (i.power = lerp(i.power, i.targetPower, r)))
    }
    ;(e.charging &&
      (i.broken && !e.trinity.finishing && i.age >= i.duration && ps(s, i, 0, 0.48, !0),
      (i.barrage || (i.broken && e.trinity.finishing)) && (i.duration = Math.max(i.duration, i.age + 0.48))),
      i.age >= i.duration && (n.reaction = null))
  }
  let o = n.pendingBrace
  o && ((o.age += t), o.age > 0.72 ? (n.pendingBrace = null) : ds(s) && mo(s, o))
}
function go(s, t) {
  let { player: n, boss: e } = s,
    i = rt.near + 2,
    o = rt.end + 2
  ;((n.x = clamp(n.x, -5.3 / 2 + 0.47, 5.3 / 2 - 0.47)), (n.z = clamp(n.z, 12 - 0.2, Ot + 2)))
  let r = e.z,
    a = (s.nearest = Math.min(s.nearest, n.z))
  if (((s.shade = null), s.path === 0)) {
    let c = a - 9
    ;((e.z = Math.max(i, e.z - Math.min(t * 8.6, Math.max(0, e.z - c)))),
      setLionMotion(e, r > e.z ? 'run' : 'idle', Math.PI),
      e.z <= i && (s.path = 1))
  }
  if (s.path === 1 || s.path === 3) {
    let c = s.path === 3
    e.motion !== 'leap' && (setLionMotion(e, 'leap', Math.PI), s.emit('roar', e))
    let l = clamp((e.motionTime - 0.57) / (c ? 1.27 : 0.95))
    ;((e.x = lerp(rt.x, c ? 0 : rt.x, l)),
      (e.z = lerp(c ? o : i, c ? 9 : rt.far - 2, l)),
      (e.y = rt.y * (c ? 1 - l : 1) + (c ? 2.1 : 1.54) * 4 * l * (1 - l)))
    let h = c
      ? smoothStep01((e.motionTime - 0.05) / 0.4) * (1 - smoothStep01((e.motionTime - 1.62) / 0.5))
      : 0
    ;((e.yaw = Math.PI - atan2Angle(-rt.x, o - 12 + 3) * h),
      l === 1 && !e.landed && ((e.landed = !0), s.emit('land', e)),
      e.motionTime >= (c ? 2.12 : 1.77) && ((e.landed = !1), s.path++, setLionMotion(e, 'run', Math.PI)))
  } else if (s.path === 2 || s.path === 4) {
    let c = s.path === 4,
      l = c ? 3.25 : Math.min(e.z, Math.max(o, a - 13)),
      h = c ? Math.min(8.9, Math.sqrt(14 * (e.z - l))) : 6.1
    ;((e.z = Math.max(l, e.z - t * h)),
      setLionMotion(e, r === e.z ? 'idle' : h < 3.15 ? 'walk' : 'run', Math.PI),
      e.z === (c ? 3.25 : o) && s.path++)
  } else
    s.path === 5 &&
      setLionMotion(e, 'idle', e.yaw + clamp(shortestAngleDelta(e.yaw, yawTo(e, n)), -t * 3.1, t * 3.1))
  ;(s.path < 4 &&
    e.z < Ot - 5 &&
    e.z > rt.end &&
    (s.shade = {
      z: e.z + 8.7,
      x: 0.46 * sinAngle(e.z * 0.106),
      radius: 1.13,
      strength: clamp((Ot - 5 - e.z) * 0.4),
    }),
    n.z <= 12 - 0.16 &&
      s.path === 5 &&
      (clampToRing(n, 12 - 0.002),
      (n.movementRadius = 12),
      (n.hp = 1),
      s.battle.restore(),
      (s.phase = 'fight'),
      (s.cool = 1.86),
      s.hunt ? setLionMotion(e, 'idle', e.yaw) : (setLionMotion(e, 'roar', yawTo(e, n)), s.emit('roar', e))))
}
var nl = 120,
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
function ko(s, t) {
  let n = s.action
  if (!n || !(n.reach > 0) || n.id === 'roll' || n.id === 'dash' || cosAngle(n.dir - yawTo(s, t)) < 0.89)
    return
  let i = 1.55 + 1.34 * Math.max(0, cosAngle(yawTo(t, s) - t.yaw))
  n.reach = Math.min(n.reach, Math.max(0, distanceXZ(s, t) - i))
}
function Bo(s, t) {
  let { state: n } = s.encounter,
    e = t.action
  e?.id !== 'attack' || e.start < n.exposedAt || s.slay(s.unit('lion'))
}
function ol(s, t, n) {
  let { state: e } = s.encounter
  if (
    !e.profile ||
    !e.nightmare ||
    !(e.hunt?.opening > 0) ||
    t.action?.id !== n ||
    n === 'attack' ||
    equippedWeapon(s, t).moves.get(n).shared
  )
    return
  let i = as(e, t)
  i !== 1 &&
    ((s.unit('lion').flank = {
      start: t.action.start,
      multiplier: i,
    }),
    (e.hunt.opening = 0))
}
function rl(s, t) {
  let { state: n } = s.encounter,
    e = s.unit('lion'),
    i = s.unit('lion-weak-point'),
    o = n.phase === 'exposed' ? n.sun : n.attack?.focus,
    r = !t.ultimate && (t.queue?.id ?? t.action?.id ?? 'attack') === 'attack',
    a = !!o && r && (!!n.sun || distanceXZ(t, o) <= Ao(t))
  ;((i.present = a),
    a &&
      Object.assign(i, {
        x: o.x,
        z: o.z,
        yaw: e.yaw,
      }),
    lockTarget(t, a ? i : e))
}
var al = Object.freeze({
    ...fighterDriver,
    command(s, t, n) {
      ;((t.held = !!s.encounter.state.grab), fighterDriver.command(s, t, n), rl(s, t))
    },
    permits(s, t, n) {
      let { state: e } = s.encounter
      return !e.grab && (n !== 'ult' || e.phase === 'fight')
    },
    began(s, t, n) {
      let { state: e } = s.encounter
      e.integrated && (ko(t, currentTarget(s, t)), ol(s, t, n))
      let i = t.ultimate
      n === 'ult' &&
        e.film &&
        e.showcase &&
        i.fusion &&
        i.echoes.length === 2 &&
        (i.staging = {
          echoSweep: 1.06,
          bladeWindup: -1.24,
        })
    },
  }),
  ys = (s, t) => s.content.bosses.get(t.boss),
  Eo = Object.freeze({
    enter(s, t, { boss: n }) {
      ;((t.boss = n), (t.cast = null), (t.mind = ys(s, t).brains.default.create(s, t)))
    },
    step(s, t) {
      ;(s.flashes.fade(t, s.tick * 7.6),
        !(s.result || s.unit('p1').ultimate) && ((t.stun = Math.max(0, t.stun - s.tick)), Xs(s, t, s.tick)))
    },
    reach(s, t, n, e) {
      let { state: i } = s.encounter
      if (i.phase === 'entry') return zo
      if (Mo(i, t, n)) return Math.max(e, 5.65)
      let o = yawTo(t, n) - t.yaw,
        r = 0.74 + 1.04 * Math.max(0, cosAngle(o))
      return e + r
    },
    absorb(s, t, n, e) {
      let { state: i } = s.encounter
      if (i.phase === 'entry' || s.result) return null
      if (i.phase === 'exposed') return (Bo(s, n), null)
      if (
        (Mo(i, t, n) && (s.interrupt(t, 2.6), i.emit('counter', i.boss)),
        t.flank && t.flank.start === (n.action ?? n).start)
      ) {
        let { multiplier: o } = t.flank
        return ((t.flank = null), e * o)
      }
      return e * as(i, n)
    },
    impact(s, t, n) {
      n > 0 && yo(s.encounter.state, n)
    },
    harmed(s, t, n) {
      let { state: e } = s.encounter
      if (n <= 0) return
      let { strength: i, serial: o } = e.boss.impact
      ;(n >= 32 || o % 4 === 1 || e.boss.reaction?.serial === o) && e.emit('wound', e.boss, i)
    },
    interrupt(s, t, n) {
      let { state: e } = s.encounter,
        i = t.y
      ;(setStun(t, n),
        (t.recoil = null),
        (t.trail = 0),
        (t.y = 0),
        $s(s, t, n),
        n >= 0.87 && fs(e, n, i),
        n > 0 && i > 0.05 && (e.boss.recovery.drop = i))
    },
    restrain(s, t, n) {
      ;((t.x = n.x), (t.z = n.z), (t.y = 0), (t.trail = 0))
    },
    finish(s, t) {
      let { state: n } = s.encounter,
        e = s.result === '胜利'
      ;(e && (n.collapseAt = 0.81 + qe(t.y)), Eo.interrupt(s, t, 0), ys(s, t).ended(n, e))
    },
  }),
  cl = Object.freeze({
    step() {},
    reach: (s, t, n, e) => (s.encounter.state.phase === 'entry' ? zo : e + 0.5),
    absorb(s, t, n) {
      let { state: e } = s.encounter,
        i = s.unit('lion')
      return (
        e.phase === 'entry' ||
          s.result ||
          (e.phase === 'exposed'
            ? Bo(s, n)
            : ys(s, i).disarm(e, Ao(n)) && (s.interrupt(i, 1.23), e.emit('counter', e.player))),
        null
      )
    },
  }),
  mn = class extends FighterPresentation {
    #t
    #n = !1
    #e = 0
    constructor(t, n, e, i, o) {
      ;(super(), (this.state = t))
      let r = t.profile?.rules ?? (t.nightmare ? difficultyRules.nightmare : difficultyRules.hard)
      ;((this.difficulty = r.tier),
        (this.visualTime = 0),
        (this.emit = (l, h, d, u, f, m) =>
          this.events.push({
            kind: l,
            actor: h,
            x: d,
            y: u,
            z: f,
            ...m,
          })))
      let a = new CombatSimulation({
        rate: nl,
        seed: t.seed,
        rules: {
          ...r,
          ring: 12,
          victimHitstop: !1,
        },
        content: i,
        engaged: !0,
        encounter: {
          state: t,
          ...o,
        },
        arena: (l, h) => clampToRing(h, h === this.#t ? 11 : this.hero.movementRadius),
      })
      a.drive('fighter', al).drive('lion', Eo).drive('weak-point', cl)
      let c = a.add('p1', {
        driver: 'fighter',
        seat: 0,
        x: 0,
        z: 5.4,
        yaw: Math.PI,
        health: 246,
        loadout: [n, e],
      })
      ;((this.#t = a.add('lion', {
        driver: 'lion',
        boss: 'lion',
        team: 'foe',
        kind: 'enemy',
        x: 0,
        z: -4.2,
        health: t.maxHealth,
        poiseLimit: 435,
      })),
        (a.add('lion-weak-point', {
          driver: 'weak-point',
          team: 'foe',
          kind: 'part',
          vital: !1,
        }).present = !1),
        this.attach(a, c),
        (bo(c, this.hero, sl).movementRadius = 1 / 0),
        (this.boss = bo(this.#t, createActor(1, 'boss', 0, 0, 0), il)),
        Object.defineProperty(this.boss, 'flash', {
          enumerable: !0,
          get: () => a.flashes.of(this.#t),
        }),
        lockTarget(c, this.#t),
        (this.actors = []),
        this.#i())
    }
    get result() {
      return this.combat.result
    }
    get party() {
      let t = this.unit.ultimate
      return t ? [this.hero, ...(t.echoes ?? [])] : null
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
    set stagger(t) {
      this.#t.poise = t
    }
    get freeze() {
      return this.unit.hitstop
    }
    set freeze(t) {
      this.unit.hitstop = t
    }
    get clock() {
      return this.unit.clock
    }
    set clock(t) {
      this.unit.clock = t
    }
    get attack() {
      return this.unit.action
    }
    set attack(t) {
      this.unit.action = t
    }
    get queue() {
      return this.unit.queue
    }
    set queue(t) {
      this.unit.queue = t
    }
    get energy() {
      return this.unit.energy
    }
    set energy(t) {
      this.unit.energy = t
    }
    get marks() {
      return this.unit.marks
    }
    set marks(t) {
      this.unit.marks = t
    }
    get air() {
      return this.unit.air
    }
    set air(t) {
      this.unit.air = t
    }
    get airSpent() {
      return this.unit.airSpent
    }
    set airSpent(t) {
      this.unit.airSpent = t
    }
    get invulnerable() {
      return this.unit.immune
    }
    set invulnerable(t) {
      this.unit.immune = t
    }
    get heroHealth() {
      return this.unit.maxHealth
    }
    set heroHealth(t) {
      let { unit: n } = this
      ;((n.health = (n.health / n.maxHealth) * t), (n.maxHealth = t))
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
    step(t, n = zeroDirection) {
      let { combat: e } = this
      ;((this.visualTime += t),
        (this.#e += t),
        this.state.profile && n.target === 'lock' && (this.#n = !this.#n))
      let i = this.owing(n)
      for (; this.#e + xo >= e.tick;)
        ((this.#e = Math.max(0, this.#e - e.tick)),
          (this.#t.hitstop = this.unit.hitstop),
          e.step([i]),
          this.state.profile && this.#e + xo >= e.tick && this.collect(),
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
    act(t, n, e = this.weapon) {
      let i = tryStartSkill(this.combat, this.unit, t, n, e)
      return (this.collect(), i)
    }
    verdict(t) {
      return classifyIncomingHit(this.combat, this.unit, t)
    }
    parry(t = !1) {
      let { combat: n, unit: e } = this
      ;(lockTarget(e, this.#t),
        executeParry(n, e, this.#t, t),
        this.state.integrated && ko(e, this.#t),
        this.collect())
    }
    strike(t, n, e, i) {
      let o = landedStrike(this.combat, this.unit, t, n, e, i)
      return (this.collect(), o)
    }
    damageBoss(t) {
      ;(Es(this.combat, this.unit, t, this.#t), this.collect())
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
      let { unit: e, state: i } = this,
        o = i.integrated ? clamp(t / 110, 0.39, 1) : 0
      ;(this.hurt(t, o ? 5.5 + 6.5 * o : void 0, n ? 0.86 : 0),
        o && (e.hitstop = Math.max(e.hitstop, 0.038 + 0.039 * o)),
        i.emit('hurt', this.hero))
    }
    evade(t) {
      let { unit: n, cooldown: e } = this,
        i = n.action?.id
      if (!(i !== 'roll' && i !== 'dash')) {
        if (this.combat.rules.evade) {
          if (t !== 'evaded') return
          rewardEvade(this.combat, n)
        } else ((e[i] = Math.max(n.clock, e[i] - 0.38)), (n.energy = clamp(n.energy + 0.05)))
        this.state.emit('evade', this.hero)
      }
    }
    restore() {
      let { unit: t } = this
      ;((t.energy = 0), resetMobility(t, this.combat.rules), (this.#t.poise = 0))
      for (let n of Object.values(t.decks)) ((n.cooldown = {}), (n.lastUse = {}))
    }
  }
function So(s) {
  let { unit: t } = s,
    n = new CombatSimulation({
      rate: 60,
      rules: s.combat.rules,
      content: de,
      engaged: !0,
      judge: () => null,
      arena: (i, o) => clampToRing(o, 12),
    })
  n.drive('fighter', fighterDriver)
  let e = n.add('p1', {
    driver: 'fighter',
    seat: 0,
    x: t.x,
    z: t.z,
    yaw: t.yaw,
    loadout: [t.weapon],
  })
  return (
    (e.y = t.y),
    {
      combat: n,
      double: e,
    }
  )
}
function ll(s, t) {
  let { player: n, battle: e, boss: i } = s,
    o = !!e.reserve?.ranged
  if (o && e.kit.motion.squaresUp && e.attack?.id === 'roll') {
    let r = e.attack.length - (e.clock - e.attack.start),
      a = smoothStep01((0.28 - r) / 0.28),
      c = n.displayYaw ?? n.yaw,
      l = shortestAngleDelta(c, yawTo(n, i)),
      h = clamp(l * t * 15 * a, -12 * t, 12 * t)
    return c + h
  }
  if (n.displayYaw != null && !e.attack && !e.charging && !s.grab && !e.result && o && !n.y) {
    let r = shortestAngleDelta(n.displayYaw, n.yaw)
    if (Math.abs(r) > 0.09) return n.displayYaw + clamp(r, -8.4 * t, 8.4 * t)
  }
}
function Co(s, t, n, e, i) {
  let { player: o, battle: r } = s,
    a = !!s.grab || !!r.result || r.charging || r.attack?.id === 'hurt',
    c = !s.attack?.focus && !s.sun ? yawTo(o, s.boss) : null,
    l = s.phase === 'entry'
  r.plant(
    {
      x: t,
      z: n,
      yaw: e,
    },
    a,
    {
      dt: i,
      aim: c,
      sprint: l,
    },
  ) || (o.displayYaw = ll(s, i))
}
function hl(s, t) {
  let n = clamp(kn(t, t.yaw, s), 2.15, 12)
  return pt(t, t.yaw, n)
}
function ue(s, t, n, e, i, o = 1 / 0, r = null) {
  let a = {
      ...t,
      cover: null,
    },
    c = {
      ...s.player,
    },
    l = {
      arena: s.arena,
      player: c,
      boss: {
        ...s.boss,
      },
      attack: a,
      emit: () => {},
    },
    h = a.wind + a.active,
    d,
    u = 0
  for (; a.elapsed < h - 1e-7;) {
    let f =
      a.elapsed < a.wind
        ? Math.min(0.027777777777777776, a.wind - a.elapsed)
        : Math.min(0.016666666666666666, h - a.elapsed)
    if (a.elapsed >= e && u < i) {
      let y = a.flood && hl(c, a.shade),
        w = Math.min(y ? distanceXZ(c, y) : i - u, 4.15 * f),
        v = y ? yawTo(c, y) : n
      ;(moveWithinRadius(c, v, w, 12), (u += w))
    }
    let m = clamp((a.elapsed - o) / 0.86)
    ;((c.y = 6.8 * m * (1 - m)),
      advanceLionAttack(l, a, f),
      !a.extra &&
        c.y < 0.6 &&
        l.boss.y < 0.6 &&
        distanceXZ(l.boss, c) < 1.47 &&
        moveWithinRadius(c, yawTo(l.boss, c), 1.47 - distanceXZ(l.boss, c), 12),
      clampToRing(c, 12))
    let g = checkLionContact(a, c, i ? 0.21 : 0)
    if ((g && r && (r.time ??= a.elapsed), g === 'low' && !Number.isFinite(o))) d ??= a.elapsed
    else if (g) return
    a.resolved = a.elapsed >= a.wind
  }
  return d !== void 0
    ? d < e + 0.11
      ? void 0
      : ue(s, t, n, e, i, Math.max(e, d - 0.25))
    : {
        yaw: n,
        stop: a.flood ? u : i,
        jump: o,
        reaction: e,
        x: c.x,
        z: c.z,
      }
}
var ul = {
  axis: (s) => s.axis + Math.PI,
  gate: (s) => s.gate.yaw,
  orbit: (s, t) => atan2Angle(t.x, t.z) - (s.side * Math.PI) / 2,
}
function Io(s, t, n, e) {
  let i = {
      ...t,
      cover: null,
    },
    { combat: o, double: r } = So(s.battle),
    a = {
      arena: s.arena,
      boss: {
        ...s.boss,
      },
      player: r,
      attack: i,
    },
    c = {
      x: sinAngle(n),
      z: cosAngle(n),
      skills: [],
    },
    l = {
      ...zeroDirection,
      skills: [],
    },
    h = i.wind + i.active
  for (; i.elapsed < h;) {
    if (i.elapsed >= e && !isImmune(r) && !tryStartSkill(o, r, 'roll', c)) return !1
    if ((o.step([isImmune(r) && r.action ? c : l]), advanceLionAttack(a, i, o.tick), checkLionContact(i, r)))
      return r.clock + 0.033 < r.immune
  }
  return !0
}
function dl(s, t, n) {
  let { player: e, battle: i } = s,
    o = i.attack,
    r = o && o.id !== 'attack' ? Math.min(0.52, o.length - (i.clock - o.start)) : 0,
    a = Math.max((t.lockAt ?? 0) + (s.touch ? 0.4 : 0.27), r, Math.min(0.78, i.air - i.clock)),
    c = yawTo(t.origin, e),
    l = ue(s, t, c, a, 0, 1 / 0, n)
  if (l) return l
  if (t.flood) return ue(s, t, c, a, 1 / 0)
  let h = (i.cooldown.roll ?? 0) - i.clock,
    d = e.x * cosAngle(c) - e.z * sinAngle(c) > 0 ? -1 : 1,
    u = ul[t.rollToward]?.(t, e) ?? t.direction + (d * Math.PI) / 2,
    f = n.time - (t.rollLead ?? 0.12),
    m =
      !t.shade && !t.focus && !t.soars && Math.max(h, a) < f
        ? {
            yaw: u,
            stop: 0,
            roll: f,
            reaction: a,
          }
        : null
  if (m && (t.roll === 'always' || (t.roll === 'tested' && Io(s, t, u, f)))) return m
  if (t.channel) {
    let y = kn(t.origin, t.facing + Math.PI / 2, e),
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
    g.unshift(shortestAngleDelta(c, y + Math.PI / 2), shortestAngleDelta(c, y - Math.PI / 2))
  }
  if (t.shade) {
    let y = t.shade.yaw,
      w = Math.max(2.1, distanceXZ(e, t.shade)),
      v = {
        x: t.shade.x + w * sinAngle(y),
        z: t.shade.z + w * cosAngle(y),
      }
    g.unshift(shortestAngleDelta(c, yawTo(e, v)))
  }
  for (let y of g) {
    let w = ue(s, t, c + y, a, Math.max(2.2, 4.15 * (t.wind - a + 0.18)))
    if (w) return w
  }
  if (t.active > 0.35 && t.lateEscape !== !1)
    for (let y of g) {
      let w = ue(s, t, c + y, a, 4.15 * (t.wind + t.active - a))
      if (w) return w
    }
  if (m) {
    for (let y of [0, Math.PI, Math.PI / 2, -Math.PI / 2])
      if (Io(s, t, u + y, f))
        return {
          ...m,
          yaw: u + y,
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
  hard: s = !1,
  nightmare: t = !1,
  solo: n = !1,
  bridge: e = !1,
  primary: i = 'nodachi',
  secondary: o = null,
  seed: r = Math.floor(Math.random() * 4294967296),
  random: a = null,
  emit: c = () => {},
  practice: l = 0,
  hunt: h = !1,
  showcase: d = !1,
  direct: u = !1,
  touch: f = !1,
  arena: m = ri,
} = {}) {
  s ||= t
  let g = lionAttacks.filter((k) => (s || !k.hard) && meetsAttackNeeds(m, k)),
    y = g.find((k) => k.id === l),
    w = !y && !h,
    v = y ? null : co(),
    b = n && w ? To(s, t) : null,
    M = {
      arena: m,
      hard: s,
      nightmare: t,
      integrated: w,
      showcase: w && d,
      predator: v,
      hunt: v,
      profile: b,
      maxHealth: b?.health ?? vl(s, t, w),
      random: a,
      seed: r,
      emit: c,
      touch: f,
      practice: y?.id,
      phase: y ? 'fight' : 'entry',
      time: 0,
      path: e && !y ? 0 : 5,
      remaining: y ? [y] : h ? [] : g,
      spent: [],
      decisions: [],
      grab: null,
      grabs: 0,
      history: [],
      velocity: {
        x: 0,
        z: 0,
      },
      read: w ? createPlayerRead() : null,
      endAge: 0,
      cool: y ? 1.15 : 0,
      thinkAt: 0,
      reposition: 0,
    },
    z = (M.battle = new mn(M, i, o, yl, {
      entrance: go,
      escape: Fo,
    })),
    A = z.combat.unit(fn.id)
  M.mind = A.mind
  let x = Zs(r, fn.id)
  ;((M.random = a ?? (() => x(A.mind.rolls++))),
    Object.defineProperty(M, 'attack', {
      enumerable: !0,
      get: () => A.cast,
      set(k) {
        A.cast = k
      },
    }))
  let C = (M.player = z.hero)
  ;((C.z = y ? 3.55 : e ? Ot : 17.5 + 2.3), y && (C.movementRadius = 12), (M.nearest = C.z))
  let B = (M.boss = z.boss)
  ;((B.gait = ai()), (B.speed = 0))
  let S = M.path === 0
  return (
    Object.assign(B, {
      x: S ? rt.x : 0,
      y: S ? rt.y : 0,
      z: S ? Ot + 3 : y ? 0 : 3.25,
      yaw: S ? Math.PI : 0,
      motion: 'idle',
      motionTime: 0,
    }),
    M.hunt &&
      u &&
      !e &&
      ((M.phase = 'fight'),
      (C.movementRadius = 12),
      (B.z = h ? -12 + 1.33 : -4.25),
      (C.z = h ? B.z + 16 : -B.z),
      (M.nearest = C.z),
      ze(M)),
    M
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
function Ro(s, t, n) {
  let { battle: e, player: i, boss: o } = s,
    r = s.grab,
    a = i.x,
    c = i.z,
    l = i.yaw,
    h = e.freeze > 0
  if (((s.time += n), e.result)) {
    let y = s.endAge
    ;((s.endAge += n),
      s.phase === 'victory' && y < s.collapseAt && s.endAge >= s.collapseAt && s.emit('collapse', o))
  }
  e.freeze <= 0 &&
    ((o.motionTime += n),
    vo(s, n),
    s.integrated && !r && s.phase === 'fight' && updatePlayerRead(s, n),
    e.result && r?.fatal && r.age < r.duration && ln(s, n, us))
  let d = o.x,
    u = o.z,
    f = o.yaw,
    m = o.recovery
  if (
    (e.step(
      n,
      r
        ? {
            x: t.x,
            z: t.z,
          }
        : t,
    ),
    m && o.recovery === m && e.freeze <= 0 && (m.time += n),
    ci(s, d, u, f, n),
    h || Co(s, a, c, l, n),
    s.grab || r)
  ) {
    s.velocity.x = s.velocity.z = 0
    return
  }
  let g = 1 - expScalar(-n * 4)
  ;((s.velocity.x += (clamp((i.x - a) / n, -7, 7) - s.velocity.x) * g),
    (s.velocity.z += (clamp((i.z - c) / n, -7, 7) - s.velocity.z) * g))
}
function No(s, t, n, e, i) {
  let { camera: o, chase: r } = s,
    { boss: a, player: c, attack: l, battle: h } = t,
    d = Math.sin(n),
    u = Math.cos(n),
    f = Math.sin(e),
    m = Math.cos(e),
    g = Math.tan((o.fov * Math.PI) / 360),
    y = g * o.aspect
  function w(x, C, B, S, k) {
    let P = x - r.x,
      E = C - r.z,
      F = P * d + E * u,
      T = Math.abs(P * u - E * d) + B,
      I = S - r.y,
      W = k - r.y
    return (
      F * m +
      Math.max(
        W * f + T / (y * 0.88),
        W * f + (W * m - F * f) / (g * 0.74),
        I * f + (F * f - I * m) / (g * 0.64),
      )
    )
  }
  let v = Math.sin(a.yaw),
    b = Math.cos(a.yaw),
    M = Math.max(
      w(a.x + v * 2.31, a.z + b * 2.31, 1, a.y, a.y + 3.65),
      w(a.x - v * 2.2, a.z - b * 2.2, 1.15, a.y, a.y + 2.48),
      i ? 0 : w(c.x, c.z, 0.88, c.y, c.y + 2.05),
    )
  if (i) return M
  let { party: z } = h
  if (z) for (let x of z) x !== c && x.opacity > 0.01 && (M = Math.max(M, w(x.x, x.z, 0.76, x.y, x.y + 1.99)))
  let A = l?.focus ?? t.sun
  return (A && (M = Math.max(M, w(A.x, A.z, 0.92, 0, 2.1))), M)
}
function qo(s, t, n, e) {
  let { camera: i, chase: o } = s,
    { boss: r, player: a } = t,
    c = distanceBetween(r, a),
    l = smoothStep((c - 7) / 22),
    h = e ? r.yaw - 1.43 : yawTowards(r, a) - lerpRef(1.14, 0.159, l),
    d = s.yaw === null
  if (d) {
    let z = yawTowards(r, s.from)
    s.yaw = h + (e && s.blend < 1 && Math.abs(angleDelta(z, h)) > Math.PI / 2 ? Math.PI : 0)
  }
  let u = angleDelta(s.yaw, h),
    f = Math.abs(u) > Math.PI / 2 ? u - Math.sign(u) * Math.PI : u,
    m = e ? 1.86 : lerpRef(0.38, 1.33, smoothStep((c - 2) / 4)),
    g = clampRef(f * 4.8, -m, m)
  ;((s.pan = d ? 0 : lerpRef(s.pan, g, 1 - Math.exp(-n * 13))), (s.yaw += s.pan * n))
  let y = e ? Math.min(0.31, 1.14 / Math.max(1, c)) : lerpRef(0.46, 0.87, l),
    w = Math.min(0.87, r.speed * 0.082),
    v = d ? 1 : 1 - Math.exp(-n * 14)
  ;((o.x = lerpRef(o.x, lerpRef(r.x, a.x, y) + Math.sin(r.yaw) * w, v)),
    (o.z = lerpRef(o.z, lerpRef(r.z, a.z, y) + Math.cos(r.yaw) * w, v)),
    (o.y = lerpRef(o.y, 1.51 + r.y * 0.54 + a.y * (e ? 0 : 0.21), v)))
  let b = e ? 0.096 : lerpRef(0.32, 0.14, l),
    M = Math.tan(((e ? 32 : 43) * Math.PI) / 360)
  ;((i.fov = Math.min(92, (Math.atan(M * Math.max(1, 1.35 / i.aspect)) * 360) / Math.PI)),
    Lo(s, t, n, d, b, e ? 10.45 : 8.17, e))
}
function Lo(s, t, n, e, i, o, r = !1) {
  let { camera: a, chase: c } = s,
    l = t.integrated && !r,
    h = Math.max(o, No(s, t, s.yaw, i, r)),
    d = 1 - Math.exp(-n * (h > s.boom ? 19 : 5))
  s.boom = e ? h : Math.max(l ? h * 0.95 : 0, lerpRef(s.boom, h, d))
  let u = Math.cos(i) * s.boom,
    f = a.position.set(c.x + Math.sin(s.yaw) * u, c.y + Math.sin(i) * s.boom, c.z + Math.cos(s.yaw) * u),
    m = Math.hypot(f.x, f.z),
    g = smoothStep(1 + (f.z - 12) / 11) * smoothStep((2.5 - Math.abs(f.x) / 5.3) / 1.5),
    y = (t.integrated ? s.arenaLimit : 13) + 12 * g,
    w = 0
  if (m > y - 2) {
    let b = (y - Math.max(0, y + 2 - m) ** 2 / 8) / m
    ;((f.x *= b), (f.z *= b))
    let M = distanceBetween(f, c),
      z = Math.acos(clampRef(M / s.boom)),
      A = No(s, t, yawTowards(c, f), z, r),
      x = clampRef(A, s.boom, l ? s.boom * 1.21 : 1 / 0),
      C = Math.sqrt(Math.max(0, x ** 2 - M ** 2))
    w = Math.max(0, c.y + C - f.y)
  }
  ;((s.lift = e ? w : lerpRef(s.lift, w, 1 - Math.exp(-n * 9))), (f.y += s.lift))
  let v = s.eye.copy(c)
  ;(l && s.lift > 0.001 && gl(s, t, v),
    (s.look.yaw = -yawTowards(v, f)),
    (s.moveYaw = Math.PI - s.look.yaw),
    a.lookAt(v))
}
function gl(s, { player: t, boss: n }, e) {
  let { camera: i } = s,
    o = i.position,
    r = smoothStep((s.lift / s.boom) * 3),
    a = Math.hypot(t.x - o.x, t.y + 1 - o.y, t.z - o.z),
    c = Math.hypot(n.x - o.x, n.y + 1.5 - o.y, n.z - o.z),
    l = c / (a + c)
  ;((e.x = lerpRef(e.x, lerpRef(n.x, t.x, l), r)),
    (e.y = lerpRef(e.y, lerpRef(n.y + 1.5, t.y + 1, l), r)),
    (e.z = lerpRef(e.z, lerpRef(n.z, t.z, l), r)))
  let h = Math.hypot(n.x - t.x, n.y - t.y + 0.5, n.z - t.z),
    d = Math.acos(clampRef((a * a + c * c - h * h) / (2 * a * c), -1, 1))
  i.fov = Math.min(107, lerpRef(i.fov, Math.max(i.fov + 11, (d * 180) / Math.PI + 19), r))
}
var wl = new Set(['flood', 'scatter', 'cage', 'ring', 'rays', 'wall', 'pincer', 'burst', 'spiral'])
function Ae(s) {
  return !s || s.hunting || s.ascent || s.shape === 'rush'
    ? 0
    : wl.has(s.shape)
      ? 1
      : s.family === 'paws'
        ? 0.24
        : 0.58
}
function vs(s, t, n, e) {
  let { battle: i, time: o, showcase: r } = t
  ;(e && ((s.cross = 0), (s.ramp = -1)), (s.cross *= Math.exp(-n * 3.65)))
  for (let d of i.events)
    (d.kind === 'link' && d.cross && (s.cross = 1),
      (d.kind === 'parry' || d.kind === 'dive' || d.kind === 'death' || (d.kind === 'mark' && d.airborne)) &&
        (s.ramp = o))
  let a = o - s.ramp,
    c = i.result ? 0.31 : i.charging ? 0.24 : 0.13,
    l = smoothStep(a / 0.054) * (1 - smoothStep((a - c) / 0.17)),
    h = t.boss.motion === 'run' || t.attack?.running || t.boss.gait.forward > 3.15
  return (
    (s.playbackRate = r && !s.reduced && (!h || i.charging || i.result) ? 1 - 0.53 * l : 1),
    (s.trinity = lerpRef(s.trinity, +i.charging, 1 - Math.exp(-n * (i.charging ? 15 : 5)))),
    (s.pull = lerpRef(s.pull, +(t.player.dashing && !i.charging), 1 - Math.exp(-n * 12))),
    s.impact(i.events, n)
  )
}
function xl({ boss: s, player: t }, n) {
  let e = Math.sign(s.impact?.side) || 1,
    i = Math.sin(s.yaw),
    o = Math.cos(s.yaw),
    r = t.x - s.x,
    a = t.z - s.z,
    c = r * o - a * i,
    l = r * i + a * o,
    h = -1 / 0,
    d = s.yaw
  for (let u = -8; u <= 8; u++) {
    let f = u * 0.15,
      m = Math.cos(f),
      g = Math.sin(f),
      y = c * m - l * g,
      w = y + 0.71 * e * m + 1.82 * g,
      v = clampRef(Math.abs(y) / 2.6) + 1.6 * clampRef(Math.abs(w) / 1.95),
      b = Math.abs(angleDelta(n, s.yaw + f)),
      M = v + 0.64 * m + 0.37 * Math.abs(g) - 0.32 * b
    M > h && ((h = M), (d = s.yaw + f))
  }
  return d
}
function bl(s, t, n, e, i, o) {
  let { battle: r, endAge: a } = t
  ;(e && ((s.sweep = null), (s.shoulder = -1), (s.pan = 0), (s.yaw = i - lerpRef(1.22, 0.31, o))),
    (e || !r.result) && (s.finale = null))
  let c = Math.sin(s.yaw - i)
  Math.abs(c) > 0.24 && (s.shoulder = Math.sign(c))
  let l = lerpRef(1.22 + 0.27 * s.cross, r.kit.ranged ? 0.31 : 0.45, o),
    h = i + s.shoulder * l
  if (r.charging) {
    let f = smoothStep(r.trinity.t / 1.77)
    ;(s.sweep ||
      (s.sweep = {
        yaw: s.yaw,
        side: s.shoulder,
      }),
      (h = s.sweep.yaw - s.sweep.side * f * (s.reduced ? 0 : 1.14)))
  } else
    ((s.sweep = null),
      t.phase === 'victory' && !s.reduced
        ? ((s.finale ??= xl(t, s.yaw)), (h = s.finale))
        : r.result && !s.reduced && (h += s.shoulder * 0.58 * smoothStep(a / 3.2)))
  let d = s.reduced ? 0.59 : r.charging ? 1.17 : lerpRef(1.03, 1.63, o),
    u = clampRef(angleDelta(s.yaw, h) * 4.65, -d, d)
  ;((s.pan = lerpRef(s.pan, u, 1 - Math.exp(-n * 9))), (s.yaw += s.pan * n))
}
function Wo(s, t, n) {
  let { boss: e, player: i, attack: o, battle: r } = t,
    { camera: a, chase: c } = s,
    l = s.yaw === null,
    h = distanceBetween(e, i),
    d = smoothStep((h - 4.3) / 15.7),
    u = yawTowards(e, i),
    f = vs(s, t, n, l)
  bl(s, t, n, l, u, d)
  let m = smoothStep((-Math.cos(s.yaw - u) - 0.19) / 0.76),
    g = (0.48 + 0.41 * d * (1 - 2 * m)) * (1 - s.trinity),
    y = clampRef(e.gait.forward * 0.056, -0.15, 0.74) * (1 - s.trinity),
    w = r.result ? smoothStep(t.endAge / 1.39) : 0,
    v = l ? 1 : 1 - Math.exp(-n * 15)
  ;((c.x = lerpRef(c.x, lerpRef(e.x, i.x, g) + Math.sin(e.yaw) * y, v)),
    (c.z = lerpRef(c.z, lerpRef(e.z, i.z, g) + Math.cos(e.yaw) * y, v)))
  let b = 1.49 + e.y * (0.55 - 0.45 * d) + i.y * (0.29 + 0.36 * d) - w * 0.46
  c.y = lerpRef(c.y, lerpRef(b, 2.33, s.trinity), v)
  let M = Ae(o),
    z = smoothStep((3.52 - h) / 2.03),
    A = smoothStep((0.76 - Math.abs(Math.sin(s.yaw - u))) / 0.61),
    x = Math.max(M * 0.41, z * (0.31 + 0.16 * A)),
    C = Math.min(1.08, lerpRef(0.265 - 0.11 * s.cross, 0.084 - 0.018 * e.y, d) + x + m * 0.43),
    B = lerpRef(lerpRef(C, 0.354, s.trinity), t.phase === 'victory' ? 0.194 : 0.105, w)
  s.elevation = l
    ? B
    : s.elevation + clampRef((B - s.elevation) * (1 - Math.exp(-n * 6)), -1.21 * n, 1.42 * n)
  let S = s.reduced ? 46 : 44 + 5 * s.pull + 4 * s.trinity + 3 * M - 3.6 * s.cross,
    k = Math.tan((S * Math.PI) / 360) * Math.max(1, 1.35 / a.aspect),
    P = Math.min(95, (Math.atan(k) * 360) / Math.PI)
  a.fov = s.lens = l ? P : lerpRef(s.lens, P, 1 - Math.exp(-n * 10))
  let E = lerpRef(7.11 + 3.69 * M - s.cross * 0.84, 11.41, s.trinity)
  ;(Lo(s, t, n, l, s.elevation, E),
    s.reduced || (a.rotateZ(-s.pan * 0.012 + 0.014 * f * Math.sin(t.time * 91)), (a.fov -= f * 1.96)))
}
var Ml = 180 / Math.PI,
  yn = 0.14,
  ke = 1.54,
  Vo = 1.8
function zl(s, t, n, e, i) {
  let { camera: o, yaw: r } = s,
    { t: a, center: c } = n,
    { boss: l } = t,
    { party: h } = t.battle,
    d = s.wraith?.shot !== n,
    u = d
      ? (s.wraith = {
          shot: n,
          pan: 0,
        })
      : s.wraith,
    f = o.position,
    m = Math.sin(r),
    g = Math.cos(r),
    y = 1 / 0,
    w = -1 / 0,
    v = 1 / 0,
    b = -1 / 0
  function M(I, W, q, N, G) {
    let Y = I - c.x,
      L = W - c.z,
      ut = Y * g - L * m,
      vt = Math.max(0.1, s.boom - Y * m - L * g)
    ;((y = Math.min(y, Math.atan2(ut - q, vt))),
      (w = Math.max(w, Math.atan2(ut + q, vt))),
      (v = Math.min(v, Math.atan2(f.y - G, vt))),
      (b = Math.max(b, Math.atan2(f.y - N, vt))))
  }
  for (let I of h) M(I.x, I.z, 0.74, I.y, I.y + weaponLook(I.weapon).crest)
  let z = Math.sin(l.yaw),
    A = Math.cos(l.yaw)
  ;(M(l.x + 2.5 * z, l.z + 2.5 * A, 1.1, l.y, l.y + 3.55),
    M(l.x - 2.4 * z, l.z - 2.4 * A, 1.1, l.y, l.y + 2.45))
  let x = smoothStep((a - Vo) / 0.13),
    C = angleDelta(yawTowards(t.player, f), r) * 0.32,
    B = lerpRef((w + y) * 0.39, C, x)
  u.pan = lerpRef(u.pan, B, d ? 1 : 1 - Math.exp(-e * 7))
  let S = lerpRef(v, b, 0.5)
  s.elevation = d ? S : lerpRef(s.elevation, S, 1 - Math.exp(-e * 18))
  let k = Math.max(w - u.pan, u.pan - y),
    P = Math.max(s.elevation - v, b - s.elevation),
    E = Math.max(0.56 / o.aspect, Math.tan(k) / (o.aspect * 0.88), Math.tan(P) / 0.8),
    F = Math.max(42 + 6 * smoothStep((a - ke) / 0.29), 2 * Ml * Math.atan(E))
  ;((s.lens = d ? F : Math.max(F * 0.95, lerpRef(s.lens, F, 1 - Math.exp(-e * (F > s.lens ? 20 : 6))))),
    (o.fov = s.lens))
  let T = r - u.pan
  ;((s.look.yaw = -T), (s.moveYaw = Math.PI + T), o.rotation.set(-s.elevation, T, i, 'YXZ'))
}
function jo(s, t, n, e) {
  let i = t.battle.trinity,
    { party: o } = t.battle
  if (!t.showcase || !i?.fusion || o.length !== 3 || !weaponRegistry.get(o[0].weapon)?.ranged)
    return ((s.wraith = null), !1)
  let { t: r, center: a } = i,
    c = smoothStep(r / 0.08) * (1 - smoothStep((r - 0.2) / 0.15)),
    l = smoothStep((r - 0.46) / 0.13) * (1 - smoothStep((r - 0.68) / 0.14)),
    h = smoothStep((r - 1.22) / 0.16) * (1 - smoothStep((r - ke) / 0.12))
  if (((s.playbackRate = Math.min(s.playbackRate, 1 - Math.max(0.59 * c, 0.64 * l, 0.68 * h))), r < yn))
    return !1
  let d = smoothStep((r - yn) / (ke - yn)),
    u = smoothStep((r - ke) / (Vo - ke)),
    f =
      Math.PI / 2 - i.angle + 1.13 + 0.77 * smoothStep((r - yn) / 0.4) - 0.66 * smoothStep((r - 0.68) / 0.84),
    m = Math.sin(f),
    g = Math.cos(f),
    y = Math.sin(Math.PI * d),
    w = 9.75 + 0.69 * y - 1.23 * u,
    v = a.x * g - a.z * m,
    b = Math.sqrt(s.arenaLimit ** 2 - v ** 2) - a.x * m - a.z * g,
    M = Math.max(0, w - b) + Math.max(0, 1 - Math.abs(b - w)) ** 2 / 4
  ;((s.yaw = f), (s.pan = 0), (s.shoulder = 1), (s.boom = w - M))
  let z = 3.62 + 1.28 * y - 1.43 * u + 0.75 * M
  ;(s.chase.set(a.x, z, a.z), s.camera.position.set(a.x + m * s.boom, z, a.z + g * s.boom))
  let A = -0.035 * y + 0.009 * e * Math.sin(t.time * 91)
  return (zl(s, t, i, n, A), !0)
}
var vn = 180 / Math.PI
function Oo(s, { intro: t, boss: n }) {
  let { camera: e } = s,
    i = smoothStep((t - 0.48) / 0.45),
    o = smoothStep(t / 1.62),
    r = n.yaw + 0.43 - 0.26 * o,
    a = 6.55 - 1.1 * o
  ;(e.position.set(n.x + a * Math.sin(r), 1.34 + 0.54 * i, n.z + a * Math.cos(r)),
    e.lookAt(
      n.x + 1.91 * Math.sin(n.yaw),
      1.7 - 0.22 * smoothStep(t / 0.35) + 1.15 * i,
      n.z + 1.91 * Math.cos(n.yaw),
    ),
    (e.fov = 2 * vn * Math.atan(0.361 * Math.max(1, 1.24 / e.aspect))))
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
  let { camera: e, chase: i } = s,
    { boss: o, player: r, attack: a } = t,
    c = s.yaw === null,
    l = vs(s, t, n, c)
  if (jo(s, t, n, l)) return
  let h = distanceBetween(o, r),
    d = yawTowards(o, r)
  Al(s, d, h, n, c)
  let u = Math.sin(s.yaw),
    f = Math.cos(s.yaw),
    m = smoothStep((0.4 - Math.cos(s.yaw - d)) / 0.93),
    g = smoothStep((4.1 - h) / 2.9),
    y = smoothStep((r.y + o.y) / 2.8),
    w = Math.max(Ae(a), m, g * 0.6),
    v = s.trinity,
    b = c ? 1 : 1 - Math.exp(-n * 17),
    M = c ? 1 : 1 - Math.exp(-n * 7),
    z = lerpRef(0.63 * m, 0.84, v)
  ;((i.x = lerpRef(i.x, lerpRef(r.x, o.x, z), b)),
    (i.z = lerpRef(i.z, lerpRef(r.z, o.z, z), b)),
    (i.y = lerpRef(i.y, 2.24 + 0.72 * r.y + 0.31 * o.y + 1.86 * w + 0.54 * y + 1.47 * v, M)))
  let A = 4.48 + 1.24 * w + 0.49 * s.pull + 0.57 * y + m * h * 0.57 + 4.91 * v
  s.boom = lerpRef(s.boom, A, M)
  let x = e.position.set(i.x + u * s.boom, i.y, i.z + f * s.boom),
    C = Math.hypot(x.x, x.z)
  if (C > s.arenaLimit - 1) {
    let L = s.arenaLimit - Math.max(0, s.arenaLimit + 1 - C) ** 2 / 4
    ;((x.x *= L / C), (x.z *= L / C), (x.y += (C - L) * 0.69))
  }
  let B = yawTowards(r, x),
    S = angleDelta(B, yawTowards(o, x)),
    k = B + S * lerpRef(0.46, 0.68, v),
    P = Math.max(0.1, distanceBetween(x, r) * Math.cos(angleDelta(k, B))),
    E = Math.max(0.1, distanceBetween(x, o) * Math.cos(angleDelta(k, B + S))),
    F = Math.max(Math.atan2(x.y - r.y, P), Math.atan2(x.y - o.y - 0.31, E)),
    T = Math.min(Math.atan2(x.y - r.y - 2.04, P), Math.atan2(x.y - o.y - 3.11, E)),
    I = (51 + 3.7 * s.pull + 2 * w - 3 * s.cross - 1.6 * l) / (2 * vn),
    W = Math.abs(S) * 0.59 + Math.atan2(0.99, Math.min(P, E)),
    q = Math.atan(Math.max(Math.tan(I) * 1.35, Math.tan(Math.min(1.35, W))) / e.aspect),
    N = Math.min(99, 2 * vn * Math.max(I, q, (F - T) * 0.685))
  ;((s.lens = c ? N : lerpRef(s.lens, N, 1 - Math.exp(-n * (N > s.lens ? 17 : 6)))), (e.fov = s.lens))
  let G = Math.tan(e.fov / (2 * vn)),
    Y = lerpRef(F - Math.atan(0.61 * G), T + Math.atan(0.78 * G), 0.34)
  ;((s.elevation = c ? Y : lerpRef(s.elevation, Y, b)),
    (s.look.yaw = -k),
    (s.moveYaw = Math.PI + k),
    e.rotation.set(-s.elevation, k, -s.pan * 0.008 + 0.011 * l * Math.sin(t.time * 91), 'YXZ'))
}
function kl(s, t) {
  let n = yawTowards(t.point, s),
    e
  for (let i of [-1, 1]) {
    let o = t.initialYaw + i * 0.79,
      r = pt(t.point, o, 4.8),
      a = Math.max(0, Math.hypot(r.x, r.z) - 12)
    for (let c of [-1, 1]) {
      let l = t.yaw + c * 1.54,
        h = pt(t.landing, l, 6.2),
        d = Math.max(0, Math.hypot(h.x, h.z) - 12),
        u = 1.45 * Math.abs(angleDelta(n, o)) + Math.abs(angleDelta(o + t.spin, l)) + 0.82 * a + 0.77 * d
      ;(!e || u < e.cost) &&
        (e = {
          angle: o,
          yaw: l,
          cost: u,
          entry: 0.38 + 0.29 * smoothStep(Math.abs(angleDelta(n, o)) / 2.05),
        })
    }
  }
  return e
}
function Bl(s, t, n, e, i, o) {
  let { camera: r, eye: a, capture: c } = s,
    { focus: l } = c,
    h = r.position,
    d = l.distanceTo(h)
  r.getWorldDirection(a)
  let u = Math.atan2(-a.x, -a.z),
    f = angleDelta(u, t),
    m = c.arc == null || i === 1 ? f : c.arc + angleDelta(c.arc, f)
  c.arc = m
  let g = u + m * i,
    y = lerpRef(Math.asin(clampRef(-a.y, -1, 1)), n, i)
  a.multiplyScalar(d).add(h).lerp(l, i)
  let w = lerpRef(d, e, i),
    v = w * Math.cos(y),
    b = a.x + v * Math.sin(g),
    M = a.z + v * Math.cos(g),
    z = Math.hypot(b, M),
    A = lerpRef(Math.max(s.arenaLimit, Math.hypot(h.x, h.z)), 12 + 0.94, i),
    x = Math.max(0, z - A),
    C = Math.atan2(x * 2.25, w)
  c.rise = lerpRef(c.rise ?? 0, C, 1 - Math.exp(-o * 13))
  let B = Math.min(1.33, y + c.rise * i),
    S = Math.max(0.4, Math.min(w * Math.cos(B), v - x))
  ;(h.set(a.x + S * Math.sin(g), a.y + w * Math.sin(B), a.z + S * Math.cos(g)), r.lookAt(a))
}
function Go(s, t, n) {
  let { camera: e, eye: i } = s,
    { grab: o, boss: r } = t
  if (!o || s.high || s.reduced || s.shot === 'hunt-profile') {
    s.capture = null
    return
  }
  let { age: a, point: c, land: l, release: h, duration: d } = o
  s.capture?.grab !== o &&
    (s.capture = {
      ...kl(e.position, o),
      grab: o,
      focus: i.clone().copy(c),
    })
  let u = smoothStep(a / s.capture.entry),
    f = smoothStep((a - d + 0.9) / 0.9),
    m = u * (1 - f),
    g = a - h,
    y = a - l,
    w = smoothStep((g + 0.38) / 0.88),
    v = smoothStep((g + 0.12) / 0.46),
    b = smoothStep((y + 0.43) / 0.5),
    M = o.phase === 'ground' ? Math.exp(-y * 10) : 0,
    z = smoothStep(a / 0.76) * (1 - w),
    { focus: A, angle: x, yaw: C } = s.capture,
    S = x + (g < 0 ? angleDelta(o.initialYaw, r.yaw) : o.spin) + angleDelta(x + o.spin, C) * w,
    k = 1 - Math.exp(-n * lerpRef(8, 21, v)),
    P = lerpRef(0.68, 0.89, v),
    E = 0.076 * o.velocity * v * (1 - b)
  ;((A.x = lerpRef(A.x, lerpRef(r.x, c.x, P) + Math.sin(o.yaw) * E, k)),
    (A.z = lerpRef(A.z, lerpRef(r.z, c.z, P) + Math.cos(o.yaw) * E, k)))
  let F = lerpRef(1.43 + 0.37 * (c.y - 1.25), 0.78 + 0.48 * c.y + 0.39 * o.getUp, v)
  A.y = lerpRef(A.y, F, k)
  let T = 44 - 2.5 * z + 5 * v - 3 * b + 4.1 * M,
    I = (6.05 - 1.03 * z + 1.45 * v - 1.38 * b) * Math.max(1, (0.67 - 0.1 * b) / e.aspect),
    W = 0.19 - 0.085 * z + 0.029 * v - 0.127 * b
  ;(Bl(s, S, W, I, m, n),
    (e.position.y += 0.092 * m * M * Math.sin(y * 49)),
    e.rotateZ(m * (0.023 * o.shake * (1 - v) - 0.043 * o.side * v * (1 - b) + 0.031 * M * Math.sin(y * 44))))
  let q = Math.tan((T * Math.PI) / 360) * Math.max(1, 1.14 / e.aspect)
  if (((e.fov = lerpRef(e.fov, (Math.atan(q) * 360) / Math.PI, m)), e.view?.enabled)) {
    let { offsetX: N, offsetY: G } = e.view
    e.setViewOffset(e.aspect, 1, N * (1 - m), G * (1 - m), e.aspect, 1)
  }
  if (t.showcase) {
    let N = 1 - smoothStep(a / 0.26),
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
    let { camera: f } = s,
      m = f.matrixWorld.elements,
      { player: g, boss: y } = l,
      w = g.x - y.x,
      v = g.z - y.z,
      b = (w * m[0] + v * m[2]) / Math.max(1, Math.hypot(w, v))
    for (let k of d)
      if (k.kind === 'parry') a(0.7, -0.42 * b, -0.83, 0.12)
      else if (k.kind === 'hurt') {
        let P = u.slash(),
          E = l.attack?.kind === 'swipe' || l.attack?.key === 'gold-claw',
          F = E && P ? clampRef(P.velocity.x * m[0] + P.velocity.z * m[2], -1, 1) : b
        a(0.71, F * 0.84, E ? 0.43 : 0.82, 0.145)
      } else if (k.impact?.kick > 0 && k.joint) {
        let { kick: P, side: E = 1, overhead: F, travel: T } = k.impact,
          I = k.actor.displayYaw ?? k.actor.yaw ?? 0,
          W = Math.cos(I) * m[0] - Math.sin(I) * m[2],
          q = F ? 0 : W * (T?.x ?? 0.63 * E),
          N = F ? 1 : T ? -T.y : 0.61,
          G = clampRef(P)
        a(0.92 * G, q, N, 0.083 + 0.102 * G)
      } else k.kind === 'dash' && a(0.11, 0, -0.69, 0.095)
    if ((u.ground > 0.015 && a(clampRef(u.ground / 0.094), 0.29 * b, 0.97, 0.19), !e)) return
    let M = i / o,
      z = Math.cos(2.45 * Math.PI * M) * (1 - M) ** 2,
      A = 0.013 * e * z * (1 - 0.68 * s.lift),
      { view: x, aspect: C } = f,
      B = x?.enabled ? x.offsetX : 0,
      S = x?.enabled ? x.offsetY : 0
    f.setViewOffset(C, 1, B + t * A, S + n * A, C, 1)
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
  constructor(t, n) {
    ;(super({
      camera: t,
      arenaLimit: 12 + 3.8,
      actionMode: ei(),
    }),
      n && (this.recoil = Do(this)),
      (this.from = new bn()),
      (this.rotation = new _s()),
      (this.chase = new bn()))
  }
  impact(t, n) {
    return this.recoil ? 0 : super.impact(t, n)
  }
  reset(t = !1) {
    ;(this.recoil?.reset(),
      super.reset(),
      (this.high = t),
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
    let { camera: e } = this,
      i = Math.max(1, 1.59 / e.aspect)
    ;(n
      ? (e.position.set(-7, 9.2 * i, t.player.z + 13 * i), e.lookAt(-2.8, 1, t.player.z - 9))
      : (e.position.set(0, 17.5 * 0.63 * i, 17.5 * 1.97 * i), e.lookAt(0, 0, 17.5 * 0.14)),
      (e.fov = 44))
  }
  track(t, n, e, i) {
    let { camera: o, look: r } = this,
      { player: a, boss: c } = t,
      l = t.phase === 'exposed' ? t.sun : c,
      h = distanceBetween(a, l)
    if (!e) {
      let M = -yawTowards(l, a)
      r.yaw += angleDelta(r.yaw, M) * (1 - Math.exp(-4.1 * n))
    }
    this.moveYaw = Math.PI - r.yaw
    let d = i ? clampRef((a.z - rt.end) / 6) : 0,
      u = 1.8 * d * clampRef(1 - Math.abs(r.yaw) * 2.5),
      f = e ? (this.actionMode ? r.distance : 6.1 * this.zoom) : 7.65 + clampRef(h / 12) * 3,
      m = e ? Math.max(0.075, r.pitch + 0.12 * d) : lerpRef(0.52, 0.26, clampRef(h / 20)),
      g = Math.cos(m),
      y = -Math.sin(r.yaw),
      w = Math.cos(r.yaw),
      v = 1.35 + a.y * 0.43
    if ((o.position.set(a.x + y * g * f, v + Math.sin(m) * f, a.z + w * g * f), !e)) {
      let M = Math.hypot(o.position.x, o.position.z)
      if (M > this.arenaLimit) {
        let z = this.arenaLimit / M
        ;((o.position.x *= z), (o.position.z *= z), (o.position.y += 0.72 * (M - this.arenaLimit)))
      }
    }
    let b = e ? 2.75 : Math.min(h * 0.55, 4.1)
    ;(o.lookAt(a.x - y * b - u, v, a.z - w * b), (o.fov = o.aspect < 1 ? 67 : 54))
  }
  profile(t) {
    let { camera: n } = this,
      { boss: e } = t,
      i = Math.max(11, 14.2 / n.aspect),
      o = t.path < 3 ? rt.y : t.path === 3 ? rt.y * (1 - clampRef((e.motionTime - 0.57) / 1.27)) : 0,
      r = Math.max(0, e.y - o),
      a = o + 1.37 + r * 0.72,
      c = (this.profileSide ??= t.path < 5 ? 1 : -1)
    ;(n.position.set(e.x + c * i, a + 0.69, e.z - c * i * 0.22), n.lookAt(e.x, a, e.z), (n.fov = 32))
  }
  clearPass(t, n) {
    let { player: e, boss: i } = t,
      { camera: o, look: r } = this,
      a = Math.sin(r.yaw),
      c = Math.cos(r.yaw),
      l = i.x - e.x + Math.sin(i.yaw) * i.speed * 0.19,
      h = i.z - e.z + Math.cos(i.yaw) * i.speed * 0.19,
      d = h * c - l * a,
      u = Math.abs(l * c + h * a),
      f = clampRef((3.6 - u) / 2) * clampRef((d + 2.7) / 3.1) * clampRef((this.boom + 3 - d) / 2),
      m = t.integrated ? 0.69 * Ae(t.attack) : 0,
      g = Math.max(f, m) * (1 - this.trinity)
    if (((this.lift = lerpRef(this.lift, g, 1 - Math.exp(-n * (g > this.lift ? 13 : 3)))), this.lift < 0.002))
      return
    let y = o.position
    o.getWorldDirection(this.eye).multiplyScalar(this.boom).add(y)
    let w = Math.max(0, this.arenaLimit - Math.hypot(y.x, y.z)),
      v = Math.min(w, 2.9 * this.lift)
    ;((y.x -= a * v), (y.z += c * v), (y.y += 4.8 * this.lift), o.lookAt(this.eye), (o.fov += 6 * this.lift))
    let { offsetX: b, offsetY: M } = o.view
    o.setViewOffset(o.aspect, 1, b, M + this.lift * 0.14, o.aspect, 1)
  }
  shotFor(t, n, e, { hunt: i, integrated: o, film: r, intro: a, phase: c }) {
    return this.high
      ? n
        ? 'span'
        : 'arena'
      : r && e && o && !t && !this.side && !this.reduced && c !== 'victory'
        ? a != null
          ? 'opening'
          : 'player'
        : e && o && !t
          ? this.side
            ? 'hunt-profile'
            : 'fight'
          : e && i && !t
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
    let { camera: r } = this,
      a = t.phase === 'entry',
      c = a && t.player.z > rt.end,
      l = this.shotFor(a, c, i, t),
      h = this.shot !== l
    if (h) {
      ;(this.from.copy(r.position),
        this.rotation.copy(r.quaternion),
        (this.fromZoom = r.fov),
        (this.fromOffset = r.view?.enabled ? r.view.offsetY : 0),
        (this.fromSky = this.flare),
        (this.duration = this.high || this.shot === 'arena' || this.shot === 'span' ? 0.82 : 0.35))
      let u = this.shot === 'opening' || (this.shot === 'player' && l === 'fight')
      ;((this.blend = !this.shot || this.reduced || u ? 1 : 0),
        (this.shot = l),
        (this.yaw = null),
        (this.boom = this.look.distance),
        (this.lift = 0),
        (this.playbackRate = 1))
    }
    ;(r.view?.enabled && r.clearViewOffset(),
      l === 'opening'
        ? Oo(this, t)
        : l === 'player'
          ? Ho(this, t, n)
          : l === 'fight'
            ? Wo(this, t, n)
            : l === 'hunt' || l === 'hunt-profile'
              ? qo(this, t, n, this.side)
              : l === 'profile'
                ? this.profile(t)
                : this.high
                  ? this.overview(t, c)
                  : a || i
                    ? this.track(t, n, a, c)
                    : this.actionMode
                      ? (this.follow(t.battle, n), (t.integrated || t.hunt) && this.clearPass(t, n))
                      : (h || r.position.copy(this.chase),
                        super.update(t.battle, n, o),
                        this.chase.copy(r.position)),
      (this.blend = Math.min(1, this.blend + n / this.duration)))
    let d = Ps.smootherstep(this.blend, 0, 1)
    if (((this.flare = t.overview = lerpRef(this.fromSky, +(l === 'arena'), d)), d < 1)) {
      ;(r.position.lerp(this.from, 1 - d),
        r.quaternion.slerp(this.rotation, 1 - d),
        (r.fov = lerpRef(this.fromZoom, r.fov, d)))
      let u = r.view?.enabled ? r.view.offsetY : 0
      r.setViewOffset(r.aspect, 1, 0, lerpRef(this.fromOffset, u, d), r.aspect, 1)
    }
    if ((Go(this, t, n), !this.recoil && !this.reduced && !this.high)) {
      let u = t.battle.attack
      if (t.integrated && u?.id === 'hurt') {
        let f = clampRef(1 - (t.battle.clock - u.start) / 0.25)
        r.fov += u.knockback * 0.265 * f * f
      }
      ;((r.position.y += Math.sin(t.time * 135) * e), (r.position.x += Math.sin(t.time * 192) * e))
    }
    ;(r.updateProjectionMatrix(), r.updateMatrixWorld())
  }
}
function Yo(s, { solo: t = !1 } = {}) {
  return new gs(s, t)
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
  Wt = (s, t, n, e = !1, i = !1) => ({
    layers: [['lion-' + s, t, 1, 0.052]],
    gap: n,
    priority: e,
    resonant: i,
  })
function Uo(s, t, n, e, i) {
  let o = 'lion-' + s
  return {
    layers: [[o, t, 1, 0.04]],
    gap: n,
    call: {
      bank: o,
      priority: e,
      hold: i,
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
  Sl = new Set(['stone-skip', 'fault-line', 'furrows', 'fracture']),
  Cl = (s) => s.family === 'paws' || s.family === 'tail' || s.kind === 'swipe' || s.kind === 'bite'
function Zo(s) {
  let t, n, e, i, o
  function r(c, l) {
    let { boss: h, attack: d } = l
    return !d || (c !== 'land' && c !== 'swipe')
      ? !1
      : (me.has(d.key) || Sl.has(d.key)
          ? s('marble', h, l)
          : Ne(d) || s('halo', h, l, 1, d.family === 'tail' ? 1.24 : 0.95),
        !0)
  }
  function a(c) {
    let { time: l, boss: h, attack: d, grab: u, battle: f } = c,
      { impact: m, reaction: g } = h
    if ((t !== h && ((t = h), (o = -1 / 0), (i = e = n = null)), u)) {
      e = m
      return
    }
    if (m && m !== e) {
      e = m
      let b = m.strength
      s('hide', h, c, 0.35 + 0.65 * b, 1.28 - 0.44 * b)
      let M = f.trinity?.finishing,
        z = g?.broken && g !== i,
        A = !g?.broken && b >= 0.94 && l - o >= 0.57
      M || (!f.charging && (z || A))
        ? (z && (i = g), s('buckle', h, c, 1, z ? 0.91 : 1.04), (o = l))
        : !f.charging &&
          !d?.retaliation &&
          !g?.broken &&
          b >= 0.5 &&
          l - o >= 1.23 &&
          (s('wound', h, c, 0.7 + 0.3 * b, 1.18 - 0.24 * b), (o = l))
    }
    if (!d || n === d || f.charging) return
    let y = Cl(d)
    if (!y && !Ne(d) && !me.has(d.key)) return
    let w = d.wind - d.elapsed,
      v = d.seizes ? 1.17 : 1
    w > (y ? 0.25 : 0.37) / v ||
      w < 0.04 ||
      ((n = d),
      s(y ? 'claw' : 'bound', h, c, 1, v),
      !d.hunting && Ne(d) && s(d.seizes ? 'bite' : 'snarl', h, c, 0.74, d.seizes ? 0.96 : 1.03))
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
  let { takes: t } = Object.values($t).find((n) => n.bank === s)
  return Array.from(
    {
      length: t,
    },
    (n, e) => '/app/bosses/lion/voice/' + s + '-' + String.fromCharCode(97 + e) + '.mp3',
  )
}
function Qo(s, t = Math.random) {
  let n = new Set(),
    e,
    i
  function o() {
    return s.length > 1 || (s.length === 1 && e !== s[0])
  }
  function r() {
    if (!o()) return
    n.size === s.length && n.clear()
    let a = s.filter((c) => c !== e && !n.has(c) && (s.length < 4 || c !== i))
    return ((i = e), (e = a[Math.floor(t() * a.length)]), n.add(e), e)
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
  function o(c, l, h, d) {
    let u = s.currentTime
    if (t) {
      let f = t.gain.gain
      ;(f.cancelScheduledValues(u),
        f.setValueAtTime(f.value, u),
        f.linearRampToValueAtTime(0, u + 0.046),
        t.source.stop(u + 0.05))
    }
    t = {
      source: l,
      gain: h,
      panner: d,
      level: h.gain.value,
      hold: u + c.hold,
      priority: c.priority,
    }
  }
  function r(c, l) {
    if (!t) return
    let h = s.currentTime
    ;(t.panner?.pan.setTargetAtTime(c, h, 0.046), t.gain.gain.setTargetAtTime(t.level * l, h, 0.064))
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
    r = 0,
    a = 0
  for (let c = 0; c < s.length; c++) {
    let l = c / Tt,
      h = t() * 2 - 1,
      d = Math.exp(-l * 42),
      u = (46 + 124 * d + 43 * Math.exp(-l * 10)) * n
    r += (TAU * u) / Tt
    let f = Math.sin(r) + 0.37 * Math.sin(r * 2.18) + 0.23 * Math.sin(r * 3.7)
    ;((a *= 0.994), t() < 0.0017 && (a += t()))
    let m = i(h) * d * 2.7 + o(h) * (d + a * 0.29),
      g = (f * 0.73 + 4.2 * e(h)) * Math.exp(-l * 10.8),
      y = clampRef(l / 0.002) * clampRef((s.length - c - 1) / 810)
    s[c] = 0.92 * y * Math.tanh(g + m)
  }
}
function Tl(s, t, n) {
  let e = er[t],
    i = seededRandom(11719 + 301 * n + 83 * Math.round(e * Tt)),
    o = s.createBuffer(1, Math.ceil(Tt * e), Tt),
    r = o.getChannelData(0)
  if (t === 'body') return (Fl(r, i), o)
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
  for (let A = 0; A < r.length; A++) {
    let x = A / Tt,
      C = A / (r.length - 1),
      B = i() * 2 - 1
    w += 0.026 * (B - w)
    let S = Math.sin(Math.PI * C ** 0.81)
    b += (B - b) * 0.0019
    let k = (22 + 42 * S + 9 * Math.sin(x * 34) + 140 * b) * h * y
    ;((g += k / Tt), g >= 1 && ((g -= 1), (y = 0.73 + 0.65 * i()), (z = 0.75 + 0.79 * i())))
    let P = B * (0.9 + 0.5 * Math.sin(TAU * g))
    M += (Math.exp(-g * 14) * z - M) * 0.24
    let E = c || a ? B : (M * S + 0.28) * P * 3.5 + (M - 0.07) * 0.42,
      F = d(E),
      T = u(E),
      I = f(E),
      W = m(P),
      q = a
        ? (0.71 * W + I + 0.58 * T + 0.42 * F) * (0.4 + 3.8 * Math.abs(w))
        : c
          ? 2.8 * F + 0.77 * T + 0.28 * I + 0.075 * W
          : 2.6 * F + 1.6 * T + I * 0.37 * S + 0.05 * W,
      G =
        clampRef(x / (a ? 0.006 : l ? 0.062 : c ? 0.145 : 0.23)) *
        (1 - C) *
        (0.31 + 1.36 * S) *
        (0.72 + 0.39 * w + (c ? 4.4 : 2.4) * b)
    ;((r[A] = G * Math.tanh(q * 1.72)), (v = Math.max(v, Math.abs(r[A]))))
  }
  for (let A = 0; A < r.length; A++) r[A] *= 0.9 / v
  return o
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
  function b(x, C, B, S = 1, k = 1) {
    let P = C.x - B.player.x,
      E = C.z - B.player.z,
      F = Math.hypot(P, E),
      T = (0.81 * (P * i + E * o)) / Math.max(5.7, F),
      I = 1 / (1 + (F / 12.5) ** 2)
    s(x, T, S * I, k)
  }
  function M(x, C, B, S) {
    if (B.phase === 'fight' && !(e && x === 'wound')) {
      if (e && x === 'landing') return b('marble', C, B, S)
      if (x === 'pad' || x === 'landing' || x === 'skid' || x === 'scuff' || x === 'brace')
        b(x, C, B, S, 1.08 - 0.14 * S)
      else if (x === 'wound') {
        let { reaction: k } = B.boss
        if (
          S < 0.64 ||
          B.grab ||
          B.attack?.retaliation ||
          (k?.broken && (k === u || k.duration - k.age < 0.4)) ||
          (!k?.broken && B.predator?.provoked && Math.hypot(C.x - B.player.x, C.z - B.player.z) < 4.2)
        )
          return
        ;((u = k), b('wound', C, B, 0.54 + 0.65 * S, 1.21 - 0.29 * S))
      } else if (x === 'ambush' || (x === 'tell' && B.hunt))
        B.attack?.kind === 'pounce'
          ? b('lunge', C, B, 1.04)
          : B.attack?.kind === 'rush' && b('draw', C, B, 0.76, 1.13)
      else if (x === 'tell') {
        let k = B.attack?.flood || B.attack?.gate || B.attack?.wind > 1.46
        ;(b(k ? 'roar' : 'growl', C, B, k ? 1.24 : 1.02),
          me.has(B.attack?.key) ? b('lunge', C, B, 1.1, 0.89) : k || b('draw', C, B, 0.86))
      } else x === 'roar' ? b('roar', C, B, 1.18) : x === 'evade' && s(x)
    }
  }
  function z(x, C, B, S = 1) {
    let { player: k, grab: P, boss: E } = B,
      F = (C.x - k.x) * i + (C.z - k.z) * o,
      T = x === 'wrench' ? (P?.shake ?? 0) : 0,
      I = x === 'fling' ? (P?.yaw ?? E.yaw) : 0,
      W = T * (i * Math.cos(E.yaw) - o * Math.sin(E.yaw)),
      q = x === 'fling' ? i * Math.sin(I) + o * Math.cos(I) : 0,
      N = clampRef(0.31 * F + 0.36 * W + 0.32 * q, -0.66, 0.66),
      G = x === 'body' ? 1.31 - 0.41 * S : 1.13 - 0.13 * S,
      Y = x === 'body' ? S ** 0.72 : S
    s(x, N, Y, G)
  }
  function A(x, C, B) {
    let { boss: S, attack: k, hunt: P } = x
    if (x.phase !== 'fight' || !C) return
    ;(B && ((i = B.matrixWorld.elements[0]), (o = B.matrixWorld.elements[2])), e?.update(x))
    let E = S.reaction
    if (k?.retaliation && f !== k) {
      f = k
      let N = E?.broken || E?.power > 0.7
      m !== S || (N && x.time - g > 4.1)
        ? ((m = S), (g = x.time), b('rage', S, x, 1, k.kind === 'bite' ? 0.94 : 1.035))
        : k.kind === 'bite'
          ? ((y = k), b('bite', S, x, 1.11, N ? 0.89 : 1.03))
          : b('snarl', S, x, 1.09, N ? 0.91 : 1.04)
    }
    let { grab: F } = x
    if (F) {
      if (
        (F.age >= F.release - 0.09 && v !== F
          ? ((v = F), b('roar', S, x, 1.02, 1.1))
          : F.age >= 0.43 &&
            F.age < F.release - 0.44 &&
            w !== F &&
            y !== k &&
            ((w = F), b('bite', S, x, 1.05, 0.91)),
        t && F.age >= F.release)
      ) {
        let N = S.x - x.player.x,
          G = S.z - x.player.z,
          Y = Math.hypot(N, G),
          L = (0.71 * (N * i + G * o)) / Math.max(5.7, Y),
          ut = 1 / (1 + (Y / 10.2) ** 2)
        t(L, ut)
      }
      return
    }
    if (
      ((!E?.broken || E.age < 0) && (h = null),
      !k?.retaliation &&
        !x.predator?.provoked &&
        E?.broken &&
        E.age >= E.duration - 0.2 &&
        E.age < E.duration &&
        (h !== S || d !== E.serial) &&
        ((h = S), (d = E.serial), b('snarl', S, x, 0.73 + 0.39 * E.power, 0.91 + 0.08 * E.power)),
      !P)
    )
      return
    let T = clampRef(P.effort),
      I = Math.cos(S.gait.breath ?? 0) < 0
    if ((r !== P && ((r = P), (c = I), (l = !1), (a = null)), E && !k?.retaliation)) {
      c = I
      return
    }
    if (
      (P.mode === 'chase' && !l && S.speed > 3.6 && (b('growl', S, x, 0.87 + 0.36 * T), (l = !0)),
      P.mode !== 'chase' && (l = !1),
      !k && !c && I && !S.recovery?.interrupted && b('breath', S, x, 0.32 + 0.79 * T, 0.86 + 0.36 * T),
      (c = I),
      !k || a === k)
    )
      return
    let W = k.wind - k.elapsed,
      q = k.kind === 'pounce' ? k.airTime : k.kind === 'swipe' ? 0.09 : 0.17
    W > q ||
      ((a = k),
      k.retaliation ||
        (k.kind === 'bite'
          ? ((y = k), b('bite', S, x, 1, 1.06))
          : b('snarl', S, x, 1, k.kind === 'pounce' ? 0.91 : k.kind === 'rush' ? 0.98 : 1.07)),
      !e && (k.kind === 'swipe' ? b('swat', S, x) : k.kind === 'rush' && b('rush', S, x)))
  }
  return {
    hunt: M,
    update: A,
    contact: z,
    resolve: e?.resolve,
  }
}
function Pl(s) {
  let t = s.sampleRate,
    n = seededRandom(203111),
    e = s.createBuffer(2, Math.ceil(0.93 * t), t)
  for (let i = 0; i < 2; i++) {
    let o = e.getChannelData(i),
      r = i ? [0.049, 0.072, 0.119] : [0.038, 0.085, 0.106],
      a = 0
    for (let c = Math.ceil(0.054 * t); c < o.length; c++) {
      let l = c / t - 0.054
      ;((a += (n() * 2 - 1 - a) * 0.33), (o[c] = a * 0.0056 * Math.sqrt(48e3 / t) * Math.exp(-l * 7.4)))
    }
    for (let [c, l] of r.entries()) o[Math.floor(l * t)] += 0.124 * (-0.73) ** c
  }
  return e
}
function _l(s, t) {
  if (!s.createWaveShaper || !s.createBiquadFilter) return
  let n = s.createWaveShaper()
  n.curve = Float32Array.from(
    {
      length: 1025,
    },
    (i, o) => 0.24 * Math.tanh((o / 512 - 1) * 4.8),
  )
  let e = s.createBiquadFilter()
  return ((e.type = 'highpass'), (e.frequency.value = 255), (e.Q.value = 0.68), n.connect(e).connect(t), n)
}
function ir(s, t) {
  let n = _l(s, t),
    e = s.createConvolver ? Pl(s) : null,
    i
  function o(a, c, l) {
    ;(a.connect(t),
      c && n && a.connect(n),
      !(!e || !(c || l)) &&
        (i || ((i = s.createConvolver()), (i.normalize = !1), (i.buffer = e), i.connect(t)), a.connect(i)))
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
  let n = new Map(),
    e = (a) => (a === 'voices' && !s.speech ? 0 : s.levels[a])
  function i(a, c, l, h) {
    let d = c ? 'call' : l ? 'impact' : h,
      u = n.get(d)
    if (!u) {
      let f = s.ctx.createGain()
      ;((f.gain.value = e(h)),
        t.route(f, c, l),
        (u = {
          node: f,
          channel: h,
          vocal: c,
          resonant: l,
        }),
        n.set(d, u))
    }
    a.connect(u.node)
  }
  function o() {
    let a = !1
    for (let [c, l] of n) {
      let h = e(l.channel)
      ;(s.setGain(l.node, h, !1), !h && (n.delete(c), (l.vocal || l.resonant) && (a = !0)))
    }
    if ((s.ducking && !e(s.ducking) && s.duck(null), !!a)) {
      t.reset()
      for (let { node: c, vocal: l, resonant: h } of n.values())
        (!l && !h) || (c.disconnect(), t.route(c, l, h))
    }
  }
  function r() {
    for (let { node: a } of n.values()) a.disconnect()
    ;(n.clear(), t.reset())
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
      let n = this.output.gain,
        e = this.ctx.currentTime
      n.cancelScheduledValues(e)
      let i = t?.duck ?? 1
      ;(n.setTargetAtTime(0.78 * i, e, t ? 0.017 : 0.072), t && n.setTargetAtTime(0.78, e + t.hold, 0.14))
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
function cr(s, { solo: t = !1 } = {}) {
  let n = t
      ? {
          ...rr,
          ...$o,
        }
      : rr,
    e,
    i,
    o,
    r,
    a = s instanceof Be,
    c = !1,
    l = new Set(),
    h = new Map(),
    d = new Map(),
    u = new Map(),
    f = sr(v, (z, A) => o?.follow(z, A), t)
  function m() {
    ;(u.clear(), o?.reset(), r?.reset(), s?.duck(null), d.clear())
    for (let z of l) z.stop()
    l.clear()
  }
  function g() {
    if (e.state === 'running')
      for (let [z, { pan: A, until: x, volume: C, pitch: B }] of u)
        performance.now() > x ? u.delete(z) : h.get(n[z].layers[0][0]).count && (u.delete(z), v(z, A, C, B))
  }
  async function y(z, A, x) {
    let C = x ? Math.floor(Math.random() * A.length) : 0
    for (let B = 0; B < A.length; B++) {
      let S = A[(C + B) % A.length]
      try {
        if (a) {
          let k = await s.sampleFile(S)
          if (!k) continue
          z.push(k)
        } else {
          let k = await fetch(S)
          if (!k.ok) continue
          z.push(await e.decodeAudioData(await k.arrayBuffer()))
        }
      } catch {
        continue
      }
      u.size && g()
    }
  }
  function w() {
    if (!(c || globalThis.document?.hidden || !globalThis.AudioContext)) {
      if (!e) {
        if (a) {
          if ((s.ctx || s.unlock(), !s.master)) return
          e = s.ctx
        } else
          try {
            e = new AudioContext()
          } catch {
            return
          }
        if (((o = Jo(e)), (i = e.createGain()), (i.gain.value = 0.78), s?.master)) i.connect(s.master)
        else {
          let z = e.createDynamicsCompressor()
          ;((z.threshold.value = -10), i.connect(z).connect(e.destination))
        }
        ;((r = ir(e, i)),
          a && ((r = Rl(s, r)), (s.arena = r)),
          globalThis.document?.addEventListener('visibilitychange', () => {
            document.hidden && m()
          }))
        for (let z of Object.values(n))
          for (let [A] of z.layers) {
            if (h.has(A)) continue
            let x = Object.hasOwn(ar, A) ? ql(e, A, s?.clips ?? new Map()) : nr(e, A)
            if (x) {
              h.set(A, x)
              continue
            }
            let C = s?.clips?.get(A),
              B = C ?? []
            ;(h.set(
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
              C || y(B, Xo[A] ?? (z.call ? Ko(A) : Nl(A)), z.call))
          }
      }
      ;(e.state === 'suspended' || e.state === 'interrupted') &&
        e
          .resume()
          .then(g)
          .catch(() => {})
    }
  }
  function v(z, A = 0, x = 1, C = 1) {
    if (!e || c || globalThis.document?.hidden || !Object.hasOwn(n, z)) return
    let { gap: B, layers: S, call: k, priority: P, duck: E, resonant: F, yields: T } = n[z],
      I = k ?? T,
      W = I ? 'voices' : 'effects',
      q = s?.levels?.[W]
    if ((I && (s?.speech === !1 || q === 0)) || (I && !o.accepts(I))) return
    let N = performance.now()
    if (!(N < (d.get(z) ?? 0) || (!k && !P && l.size >= 16))) {
      if (e.state !== 'running' || !h.get(S[0][0]).count) {
        u.set(z, {
          pan: A,
          until: N + (k ? 350 : 150),
          volume: x,
          pitch: C,
        })
        return
      }
      ;(d.set(z, N + B), E && q !== 0 && s?.duck(E))
      for (let [G, Y, L = 1, ut = 0.025, vt = 0] of S) {
        if (G === 'hero_hurt' && s?.fighter) {
          s.play(G, Y * x, 1, !1, A)
          continue
        }
        if (q === 0 || (G === 'hero_hurt' && s?.speech === !1)) continue
        let Kt = h.get(G)
        if (!Kt.count) continue
        let dt = e.createBufferSource()
        ;((dt.buffer = Ll(Kt)), (dt.playbackRate.value = C * L * (1 + (Math.random() * 2 - 1) * ut)))
        let Qt = e.createGain()
        ;((Qt.gain.value = x * Y * (a ? 1 : (q ?? 1))), dt.connect(Qt))
        let Jt = (A || k) && e.createStereoPanner ? e.createStereoPanner() : null
        ;(Jt && ((Jt.pan.value = clampRef(A, -1, 1)), Qt.connect(Jt)),
          r.route(Jt ?? Qt, !!k, !!F, W),
          k && (o.start(k, dt, Qt, Jt), s?.duck(k)),
          l.add(dt),
          (dt.onended = () => {
            ;(k && o.free(dt), l.delete(dt), dt.disconnect(), Qt.disconnect(), Jt?.disconnect())
          }),
          dt.start(0, vt))
      }
    }
  }
  function b(z) {
    ;((c = !!z), c && m())
  }
  function M(z, A, x) {
    ;(u.size && g(), s?.score?.(z), f.update(z, A, x))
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
var Wl = new Set(['clamp', 'wrench', 'fling', 'slam', 'bounce', 'body'])
function lr(s, t, n, e, i, o) {
  if (e === 'spent') return s.lion.spend(o)
  if (e === 'land' && n.profile && i === n.sun) return s.fx.burst(e, i, n.attack)
  let r = (i.x - n.player.x) * 0.077
  if (Wl.has(e)) {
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
function createLionReadout(s) {
  let t = {
    label: 'Strike the sun',
    binding: 'attack',
    position: new Rs(),
  }
  return (n) => {
    let e = _o(n)
    if (n.battle.result) return e
    if (n.phase === 'exposed')
      (t.position.set(n.sun.x, 0.75, n.sun.z, 1).applyMatrix4(s.matrixWorldInverse),
        (t.position.y += 0.98),
        t.position.applyMatrix4(s.projectionMatrix),
        (e.prompt = t),
        (e.tag = 'Eclipse'))
    else {
      e.tag = 'Locks ' + e.locks.left + ' / ' + e.locks.total
      let i = n.attack
      i && !n.grab && i.elapsed < i.wind && !i.damaged && !i.evaded && (e.progress = 1 - i.elapsed / i.wind)
    }
    return e
  }
}
async function createEncounter(s, { tier: t, loadout: n }, e, i, o, r) {
  let [a, c = null] = orderedWeapons(n),
    l = createTrinityEffects(a, c),
    h = matchMedia('(pointer: coarse)').matches,
    d = createResolutionController('lion'),
    u = new Qs(n.sets, i?.cast).preloadCombat(),
    f = Js(a, i),
    m = r
      ? await r(s, {
          graphics: d,
          params: e,
          body: f,
          library: u,
          weaponFX: l?.weaponFX,
          primary: a,
          alternate: c,
        })
      : await pi(s, !0, !0, f, u, l?.weaponFX, d.tier)
  ;((d.readTargets = m.readTargets), (d.disposeTargets = m.dispose))
  try {
    ;(d.connect(m.renderer, void 0, m.backend), m.applyTier(d.tier))
  } catch (x) {
    throw (disposeGraphics(d), x)
  }
  let g = Yo(m.camera, {
      solo: !0,
    }),
    y = createLionReadout(m.camera),
    w = new Be(Hs(a, Ws, Os)),
    v = Vs(w),
    b = cr(w, {
      solo: !0,
    }),
    M = t !== 'easy',
    z
  function A(x, C, B) {
    lr(m, b, z, x, C, B)
  }
  return {
    rig: g,
    graphics: d,
    audio: w,
    get battle() {
      return z.battle
    },
    prepare: m.prepare,
    redraw: m.render,
    sync() {
      let x = d.sample(),
        C = x ? m.applyTier(x) : m.syncViewport()
      return (C && d.reset(), C || !!x)
    },
    reset() {
      ;(m.fx.reset(), m.lion.reset(), b.reset(), v.reset())
      let x = z?.spent[0]
      if (
        ((z = Po({
          solo: !0,
          hard: M,
          nightmare: t === 'nightmare',
          primary: a,
          secondary: c,
          touch: h,
          direct: !0,
          emit: A,
          seed: randomSeed(),
        })),
        o?.repeatOpener || (z.previousOpener = x),
        !M)
      )
        for (let C of lionAttacks) C.hard && m.lion.spend(C.id)
      g.reset(!1)
    },
    audible(x) {
      ;(b.setMuted(!x), x && b.unlock())
    },
    step: (x, C) => Ro(z, C, x),
    draw(x, C) {
      return (
        v.update(z),
        l?.update(z.battle),
        g.update(z, x, m.fx.shake, !1, C),
        m.draw(z, x, g.recoil),
        b.update(z, x, m.camera),
        y(z)
      )
    },
  }
}
export { createEncounter, createLionReadout }
