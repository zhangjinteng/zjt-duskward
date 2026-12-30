// 特效按角色和武器选择发射方式，更新时同步灯光与可见粒子。重置时清理旧角色留下的效果。
/** @import * as THREE from 'three' */
/** @import * as Fx from './contracts.ts' */
/** @typedef {InstanceType<typeof qt>} HazardBrush */
// 构造时 clear() 初始化计数及起止时钟。其他字段只在对应的发射或切换窗口内读取。
/** @typedef {InstanceType<typeof Ot> & {head:number; size:number; sweep:number}} TrailCursor */
/** @typedef {TrailCursor & {last:number; stopped:number; launch:number}} Trail */
/** @typedef {InstanceType<typeof Mt> & {count:number; serial:number}} ParticlePool */
/** @typedef {InstanceType<typeof At> & {start:number; tint:Fx.RGB}} Wings */
/** @typedef {InstanceType<typeof Rt> & {duration:number; strength:number; chain:number; seed:number; tint:Fx.RGB}} LiveBolt */
/** @typedef {{charge:number; guard:number; parry:number; split:number; dive:number; finish:number; roll:number; next:number; angle:number; radius:number; accent:Fx.RGB}} ShotClock */
/** @typedef {InstanceType<typeof Tt> & ShotClock} TwinState */
/** @typedef {InstanceType<typeof Tt> & Pick<ShotClock,"next"|"split">} TriggerState */
/** @typedef {InstanceType<typeof Bt> & {yaw:number}} Jump */
/** @typedef {InstanceType<typeof It> & {start:number; angle:number; first:Fx.RGB}} Swap */
/** @typedef {InstanceType<typeof Gt> & {start:number; end:number}} Split */
/** @import * as IdleTypes from '../animation/idle.ts' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
import { a as u, b as Jt } from './brush-strokes.js'
import { Ic as Vector3, ue as PointLight } from '../vendor/three-webgl.js'
import { isHero, isBoss, isRival, isAlly, isEcho } from '../animation/idle.ts'
import { k as parry, weaponRegistry, weaponLook } from '../config/rules.js'
var /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ P = [1, 0.45, 0.082],
  /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ E = [1, 0.775, 0.345],
  /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ G = [1, 0.081, 0.009],
  /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ L = [0.2, 0.72, 1],
  /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ qs = [0.49, 0.12, 1],
  /** @type {import("../skills/weapon-motions/contracts.ts").RGB} */ As = [0.08, 0.94, 0.95],
  H = 2 * Math.PI,
  S = () => new Vector3(),
  Wt = (/** @type {number} */ b) => Math.max(0, Math.min(1, b)),
  x = (/** @type {number} */ b, /** @type {number} */ t, /** @type {number} */ s) => {
    let r = Wt((s - b) / (t - b))
    return r * r * (3 - 2 * r)
  }
function V(/** @type {number} */ b) {
  let t = Math.imul(b ^ 2654435769, 2146121005),
    s = Math.imul(t ^ (t >>> 16), 2221713035)
  return ((s ^ (s >>> 16)) >>> 0) / 4294967296
}
var Nt = [
    [0.47, -0.32, 0.098, 0],
    [0.24, 0.34, 0.092, 1.6],
    [-0.19, -0.24, 0.08, 3.2],
    [-0.48, 0.28, 0.072, 4.7],
  ],
  bt = 32
function Qt(/** @type {THREE.Vector3} */ b, /** @type {THREE.Vector3Like} */ t, /** @type {THREE.Vector3Like} */ s, /** @type {THREE.Vector3Like} */ r, /** @type {THREE.Vector3Like} */ o, /** @type {number} */ e) {
  let n = e * e,
    i = n * e
  return b
    .copy(t)
    .multiplyScalar(n - 0.5 * (e + i))
    .addScaledVector(s, 1 + 1.5 * i - 2.5 * n)
    .addScaledVector(r, 0.5 * e + 2 * n - 1.5 * i)
    .addScaledVector(o, 0.5 * (i - n))
}
var Ot = class {
    constructor() {
      ;((this.frames = Array.from(
        {
          length: bt,
        },
        () => ({
          base: S(),
          tip: S(),
          mid: S(),
          time: 0,
        }),
      )),
        this.clear())
    }
    clear() {
      ;((this.owner = null),
        (this.size = 0),
        (this.head = 0),
        (this.last = -10),
        (this.launch = -10),
        (this.stopped = -10),
        (this.sweep = 0),
        (this.dashing = !1))
    }
    /** @this {TrailCursor} @returns {{base:THREE.Vector3;tip:THREE.Vector3;mid:THREE.Vector3;time:number}} */
    get(/** @type {number} */ t) {
      return this.frames[(this.head + bt - Math.min(this.size - 1, Math.max(t, 0))) % bt]
    }
    /** @this {TrailCursor} */ capture(/** @type {Fx.Frame} */ owner, /** @type {number} */ s, /** @type {number} */ r, base = owner.base, tip = owner.tip) {
      ;((owner !== this.owner ||
        this.weapon !== (owner.visualWeapon ?? owner.weapon) ||
        s - /** @type {number} */ (this.last) > 0.125 ||
        (this.size && this.get(0).mid.distanceToSquared(owner.hips) > 49)) &&
        this.clear(),
        (this.owner = owner),
        (this.weapon = owner.visualWeapon ?? owner.weapon))
      let dashing = !!owner.dashing
      ;(dashing && !this.dashing && (this.launch = this.size ? /** @type {number} */ (this.last) : s),
        !dashing && this.dashing && (this.stopped = s),
        (this.dashing = dashing),
        (this.last = s),
        (/** @type {number} */ (this.sweep) = Math.max(owner.trail || 0, /** @type {number} */ (this.sweep) - r * 7)),
        (this.size < 2 || s - this.get(1).time > 1 / 90) &&
          ((/** @type {number} */ (this.head) = (/** @type {number} */ (this.head) + 1) % bt), (/** @type {number} */ (this.size) = Math.min(/** @type {number} */ (this.size) + 1, bt))))
      let /** @type {{base:THREE.Vector3;tip:THREE.Vector3;mid:THREE.Vector3;time:number}} */ i = this.get(0)
      ;((i.time = s),
        i.base.copy(base),
        i.tip.copy(tip),
        i.mid
          .set(owner.x, owner.y + 0.95, owner.z)
          .lerp(owner.hips, 0.42)
          .lerp(owner.chest, 0.1))
    }
  },
  vt = class {
    constructor(blade = u.blade) {
      ;((this.bossBrush = blade),
        (this.motion = Array.from(
          {
            length: 104,
          },
          () => /** @type {Trail} */ (new Ot()),
        )),
        (this.points = Array.from(
          {
            length: 33,
          },
          S,
        )),
        (this.spine = Array.from(
          {
            length: 33,
          },
          S,
        )),
        (this.tmp = Array.from(
          {
            length: 10,
          },
          S,
        )),
        (this.until = -1))
    }
    clear() {
      for (let motionItem of this.motion) motionItem.clear()
      this.until = -1
    }
    track(/** @type {Fx.Brush} */ t, /** @type {Fx.Frame} */ actor, /** @type {number} */ r, /** @type {number} */ o, /** @type {boolean} */ e, /** @type {TwinState} */ n, /** @type {boolean} */ i) {
      if (actor.motionPreview) return
      let a = this.motion[actor.id]
      if (!a || !actor.hips || !actor.chest) return
      let d = isHero(actor),
        h = isBoss(actor),
        c = isRival(actor),
        l = isEcho(actor),
        p = weaponLook(actor.visualWeapon ?? actor.weapon)
      if ((d || l || c || actor.raid) && p.twinHands) {
        if (!actor.leftTip || !actor.rightTip) return
        ;(a.capture(actor, r, o, actor.leftTip, actor.rightTip),
          d && a.dashing && !n.storming(r) && (this.until = r + 0.15),
          n.track(t, a, r, i))
        return
      }
      if (!actor.tip || !actor.base) return
      let f = !d && !h && !c && !l,
        y = e && ((l && !c) || d) ? 0.61 : 1
      if (
        f &&
        ((y = 0.28 * x(19, 7, actor.hips.distanceTo(t.eye))),
        y < 0.02 || (!actor.trail && !a.sweep && !actor.dashing && !a.dashing))
      ) {
        a.clear()
        return
      }
      if ((a.capture(actor, r, o), (d || l || c) && p.bladeShine)) {
        let m = d ? 0.84 : c && !l ? 0.72 : 0.55
        ;(t.line(actor.base, actor.tip, 0.061, P, m, u.beam), t.flare(actor.tip, 0.085, 0.085, E, m))
      }
      if (!(a.size < 2))
        return (
          a.sweep > 0 && this.blade(t, a, h, f, y),
          (a.dashing || r - a.stopped < 0.28) &&
            (this.wake(t, a, r, f, h, y), d && !e && a.dashing && (this.until = r + 0.22)),
          a
        )
    }
    blade(/** @type {Fx.Brush} */ t, /** @type {Trail} */ s, /** @type {boolean} */ r, /** @type {boolean} */ o, /** @type {number} */ e) {
      let n = s.get(0),
        i = r ? 0.17 : 0.132,
        a = 1
      for (; a < s.size - 1 && n.time - s.get(a).time < i;) a++
      let d = s.sweep * e * x(0.1, 0.87, n.tip.distanceTo(s.get(a).tip))
      if (d < 0.005) return
      let [h, c, from, p, f, y] = this.tmp,
        m = r ? G : P,
        M = r ? this.bossBrush : u.blade,
        g = r ? 1.32 : 1.17
      ;(h.copy(n.base), c.lerpVectors(h, n.tip, g))
      let z = 0
      for (let index = 1; index <= a; index++) {
        let j = s.get(index - 2),
          B = s.get(index - 1),
          v = s.get(index),
          I = s.get(index + 1),
          F = o ? 1 : Math.max(1, Math.min(5, Math.ceil((B.time - v.time) * 160)))
        for (let index2 = 1; index2 <= F; index2++) {
          let X = index2 / F,
            O = (n.time - B.time + (B.time - v.time) * X) / i
          if (
            (Qt(from, j.base, B.base, v.base, I.base, X),
            Qt(p, j.tip, B.tip, v.tip, I.tip, X),
            p.lerp(from, 1 - g),
            t.quad(h, from, p, c, m, (r ? 2.7 : 3.05) * d, M, z, O),
            !o)
          ) {
            let _ = (1 - z) * d
            ;(f.lerpVectors(h, c, 0.876),
              y.lerpVectors(from, p, 0.876),
              t.line(f, y, 0.009 + 0.014 * _, r ? G : E, _ * 3, u.beam),
              t.line(c, p, 0.009, m, _ * 1.65, u.beam),
              index2 === 1 && t.flare(p, 0.044, 0.044, m, _ * 2.2))
          }
          if (O >= 1) return
          ;(h.copy(from), c.copy(p), (z = O))
        }
      }
    }
    wake(/** @type {Fx.Brush} */ t, /** @type {Trail} */ s, /** @type {number} */ r, /** @type {boolean} */ o, /** @type {boolean} */ e, /** @type {number} */ n) {
      let i = s.dashing ? r : s.stopped,
        a = Wt((r - i) / 0.28),
        d = Math.max(s.launch, s.get(s.size - 1).time, i - 0.305),
        h = d + (i - d) * a ** 1.38
      if (i - h < 0.004) return
      let [position, l, p, f, y, m, M, g] = this.tmp,
        z = o ? 4 : 24,
        w = 0
      for (let index = 0; index <= z; index++) {
        let I = i + ((h - i) * index) / z
        for (; w < s.size - 2 && s.get(w + 1).time > I;) w++
        let F = s.get(w),
          q = s.get(w + 1),
          X = Wt((F.time - I) / Math.max(1e-4, F.time - q.time))
        this.points[index].lerpVectors(F.mid, q.mid, X)
      }
      position.subVectors(this.points[0], this.points[z])
      let j = x(0.13, 1.7, position.length())
      if (j < 0.008) return
      let B = n * j * (1 - a) ** 1.45
      ;(p.set(-position.z, 0, position.x).normalize(), p.lengthSq() < 0.1 && p.set(1, 0, 0))
      for (let index2 = 0; index2 < (o ? 1 : n < 0.9 ? 2 : Nt.length); index2++) {
        let [I, F, q, X] = Nt[index2]
        for (let index3 = 0; index3 <= z; index3++) {
          let _ = index3 / z,
            angle = _ * 4.7 + X - (r - s.launch) * 4.2,
            pt = Math.sin(Math.PI * _) * j,
            rt = 0.71 + 0.57 * x(0, 0.66, _),
            Vt = this.spine[index3].copy(this.points[index3]).addScaledVector(p, F * rt + pt * Math.sin(angle) * 0.154)
          Vt.y += I * rt + pt * (0.082 + 0.153 * Math.cos(angle))
        }
        for (let index4 = 0; index4 <= z; index4++) {
          let _ = index4 / z,
            at = this.spine[index4]
          position.subVectors(this.spine[Math.min(z, index4 + 1)], this.spine[Math.max(0, index4 - 1)])
          let pt = Math.sin(Math.min(1, _ * 5) * Math.PI * 0.5) * (1 - _) ** 0.72
          ;(l.crossVectors(position, g.subVectors(t.eye, at)).setLength(q * 1.85 * pt),
            m.subVectors(at, l),
            M.addVectors(at, l),
            index4 && t.quad(f, m, M, y, e ? G : P, B * (1.1 - 0.78 * _), u.jet, _ - 1 / z, _),
            f.copy(m),
            y.copy(M))
        }
      }
      if (!o) {
        position.subVectors(this.points[0], this.points[z]).normalize()
        for (let v = 0; v < 53; v++) {
          let I = v * 37,
            F = (V(I) + r * 1.97) % 1,
            angle2 = V(I + 1) * H,
            X = (0.28 + 0.57 * V(I + 2)) * (0.68 + F * 0.77),
            O = Math.floor(F * z)
          ;(m.lerpVectors(this.points[O], this.points[O + 1], F * z - O).addScaledVector(p, Math.cos(angle2) * X),
            (m.y += Math.sin(angle2) * X),
            M.copy(m).addScaledVector(position, -0.08 - V(I + 3) ** 2 * 0.89),
            t.line(m, M, 0.011, e ? G : E, B * 3.5 * Math.sin(F * Math.PI)))
        }
      }
    }
    wind(/** @type {Fx.Brush} */ t, /** @type {number} */ s, /** @type {number} */ r, /** @type {boolean} */ o) {
      if (s >= this.until) return
      let [e, n, i, a] = this.tmp,
        d = x(0, 0.22, this.until - s)
      for (let index = 0; index < 94; index++) {
        let c = index * 17,
          angle = V(c) * H,
          p = (V(c + 1) + s * (1.87 + V(c + 2))) % 1,
          f = 0.68 + p * 0.51,
          y = f + 0.06 + V(c + 3) * 0.35,
          cosine = Math.cos(angle),
          sine = Math.sin(angle),
          g = 68e-5 + 0.00137 * V(c + 4)
        ;(e.set(f * cosine - (sine * g) / r, f * sine + cosine * g, 0),
          n.set(y * cosine - (sine * g) / r, y * sine + cosine * g, 0),
          i.set(y * cosine + (sine * g) / r, y * sine - cosine * g, 0),
          a.set(f * cosine + (sine * g) / r, f * sine - cosine * g, 0),
          t.quad(e, n, i, a, o ? L : index % 3 === 0 ? E : P, d * 0.93 * Math.sin(p * Math.PI), u.speed))
      }
    }
  }
var /** @type {Fx.RGB} */ hs = [0.39, 0.171, 0.08],
  /** @type {Fx.RGB} */ ls = [0.4, 0.31, 0.2],
  /** @type {Record<string,{radius:number;lifetime:number}>} */ Et = {
    finish: {
      radius: 6,
      lifetime: 1.12,
    },
    dash: {
      radius: 1.3,
      lifetime: 0.3,
    },
    land: {
      radius: 2.45,
      lifetime: 0.45,
    },
    slam: {
      radius: 4.2,
      lifetime: 0.71,
    },
    rage: {
      radius: 4.4,
      lifetime: 0.79,
    },
    jump: {
      radius: 0.91,
      lifetime: 0.26,
    },
    leap: {
      radius: 1.75,
      lifetime: 0.4,
    },
    death: {
      radius: 1.72,
      lifetime: 0.71,
    },
  },
  Mt = class {
    constructor(/** @type {number} */ t) {
      ;((this.pool = Array.from(
        {
          length: t,
        },
        () => ({
          p: S(),
          v: S(),
        }),
      )),
        (this.tail = S()),
        this.clear())
    }
    clear() {
      ;((this.count = 0), (this.serial = 0))
    }
    /** @this {ParticlePool} */
    spawn(/** @type {THREE.Vector3Like} */ t, /** @type {string} */ s, /** @type {Fx.RGB} */ r, /** @type {number} */ o, /** @type {number} */ e, /** @type {Fx.Frame|undefined} */ n) {
      let i = s === 'dash',
        a = Object.hasOwn(Et, s),
        angle = n?.yaw || 0,
        sine = Math.sin(angle),
        cosine = Math.cos(angle)
      for (let index = 0; index < e && this.count < this.pool.length; index++) {
        let p = /** @type {Fx.Spark} */ (this.pool[this.count++]),
          f = ++this.serial * 31,
          angle2 = H * V(f)
        p.dust = a && index % 8 === 0
        let m = (2.5 + V(f + 2) ** 2 * 13) * Math.sqrt(o),
          M = a ? V(f + 3) * 0.81 : V(f + 3) * 1.55 - 0.62,
          g = m * (1 - Math.abs(M) * 0.55)
        if ((p.p.copy(t), i && index % 2 === 1)) {
          let sine2 = Math.sin(angle2),
            cosine2 = Math.cos(angle2),
            j = 1.4 + V(f + 4) * 3.8
          ;((p.p.x += 0.27 * sine2 * cosine),
            (p.p.z -= 0.27 * sine2 * sine),
            (p.p.y += 0.88 + cosine2 * 0.23),
            p.v.set(-m * sine + sine2 * j * cosine, cosine2 * j, -m * cosine - sine2 * j * sine))
        } else p.v.set(g * Math.cos(angle2), M * m, g * Math.sin(angle2))
        ;((p.age = 0),
          (p.life = (0.25 + 0.75 * V(f + 1)) * (i ? 0.47 : a ? 1.02 : 0.64) * Math.min(1.3, Math.sqrt(o))),
          (p.heat = (0.3 + V(f + 5)) * Math.min(o * 1.8, 1)),
          (p.tint = r === P ? (index % 4 === 0 ? E : P) : r === G ? (index % 5 === 0 ? P : G) : r),
          (p.radius = (0.005 + 0.019 * V(f + 7) ** 3) * Math.min(1, Math.sqrt(o))),
          (p.smear = 0.005 + 0.019 * V(f + 8)),
          p.dust &&
            ((p.v.y *= 0.18),
            (p.v.x *= 0.73),
            (p.v.z *= 0.73),
            (p.p.y += 0.11),
            (p.radius = (0.19 + V(f + 9) * 0.47) * Math.sqrt(o)),
            (p.tint = r === G ? hs : ls)))
      }
    }
    /** @this {ParticlePool} */
    draw(/** @type {Fx.Brush} */ t, /** @type {number} */ s) {
      let r = Math.exp(-s * 2.22)
      for (let index = 0; index < this.count; index++) {
        let e = /** @type {Fx.Spark} */ (this.pool[index]),
          { p: n, v: position, tint, radius, dust, heat } = e
        e.age += s
        let l = 1 - e.age / e.life
        if (l <= 0) {
          ;((this.pool[index--] = this.pool[--this.count]), (this.pool[this.count] = e))
          continue
        }
        if ((n.addScaledVector(position, (1 - r) / 2.22), position.multiplyScalar(r), dust)) {
          let f = radius * (1 + 2 * (1 - l))
          t.flare(n, f, f * 0.54, tint, 0.44 * l * heat, u.dust)
          continue
        }
        ;((position.y -= s * 11),
          n.y < 0.019 && ((n.y = 0.019), (position.y = Math.abs(position.y) * 0.29), (position.x *= 0.77), (position.z *= 0.77)))
        let p = (2 + 7 * l) * heat * l
        ;(this.tail.copy(n).addScaledVector(position, e.smear),
          t.line(n, this.tail, radius * (0.5 + 0.82 * l), tint, p),
          radius > 0.012 && t.flare(n, 0.047, 0.042, tint, p * 0.17))
      }
    }
  },
  ut = class {
    constructor() {
      ;((this.p = S()), (this.ground = S()), (this.duration = 0), (this.age = 0))
    }
    start(/** @type {Fx.Impact} */ position, /** @type {string} */ kind, /** @type {Fx.RGB} */ tint, /** @type {number} */ power, /** @type {boolean} */ e) {
      ;(this.p.set(position.x, position.y, position.z), this.ground.set(position.x, 0.035, position.z))
      let n = Et[kind]
      return (
        (this.radius = position.radius ?? n?.radius ?? 0),
        (this.duration = e ? 0.12 : Math.max(0.04, position.duration ?? n?.lifetime ?? 0.25)),
        (this.tint = tint),
        (this.power = power),
        (this.kind = kind),
        (this.age = 0),
        this
      )
    }
    draw(/** @type {Fx.Brush} */ t, /** @type {number} */ s) {
      let { p: r, tint, ground, power, kind, age, radius } = /** @type {this & {tint:Fx.RGB;power:number;kind:string;radius:number}} */ (this)
      if (age >= this.duration) return
      let h = age / this.duration
      if (((this.age += s), kind === 'warn')) {
        t.disc(ground, radius / 0.988, tint, 0.81 + h * 0.52, u.warning, h)
        return
      }
      let c = 1 - h,
        l = power * Math.exp(-age * 16) * x(0, 0.2, c),
        p = Math.min(1.7, power)
      if (
        (kind !== 'dash' &&
          l > 0.004 &&
          (t.flare(r, 1.55 * p, 0.92 * p, tint, l * 0.86),
          t.flare(r, 0.65 * p, 0.49 * p, tint, l * 6),
          t.flare(r, 2.25 * p, 0.033 + 0.017 * l, tint, l * 4),
          kind === 'parry' && t.flare(r, 0.03, 1.7, tint, l * 2.86)),
        radius > 0 && Et[kind])
      ) {
        let f = 0.08 + radius * (1 - c ** 2.25)
        ;(t.disc(ground, f, tint, 1.35 * c ** 1.8 * power),
          kind !== 'dash' &&
            (t.disc(ground, f * 0.68, tint, 0.56 * c ** 2 * power), t.flare(r, f * 0.65, 0.072, tint, c ** 3 * power * 0.7)))
      }
    }
  }
var /** @type {Fx.RGB} */ mt = [1, 0.038, 0.006],
  /** @type {Fx.RGB} */ jt = [1, 0.32, 0.035],
  /** @type {Fx.RGB} */ wt = [0.052, 1.25, 0.39],
  /** @type {Fx.RGB} */ Ft = [0.55, 1, 0.86]
function Ut(/** @type {Fx.Field} */ b, /** @type {IdleTypes.PlanarPoint} */ position) {
  let { x: s, z: r, radius } = b,
    e = s * position.x + r * position.z
  return Math.sqrt(e * e + radius * radius - s * s - r * r) - e
}
function ds(/** @type {HazardBrush} */ { a: position, b: t, center: center2, fx: r }, /** @type {Fx.Field} */ { heroX, heroZ, inner }, /** @type {number} */ i, /** @type {number} */ a, /** @type {boolean} */ d) {
  let h = (center2.x - heroX) / i,
    c = (center2.z - heroZ) / i
  for (let l = 0.98; l < i - inner; l += 1.06) {
    let p = d ? 1 : 0.78 + 0.27 * Math.cos(3 * l - a * 22)
    position.set(heroX + h * l, 0.105, heroZ + c * l)
    for (let f of [-1, 1])
      (t.set(position.x - 0.34 * h + f * 0.28 * c, position.y, position.z - 0.34 * c - f * 0.28 * h),
        r.line(position, t, 0.106, wt, p * 2.5, u.beam),
        r.line(position, t, 0.035, Ft, p * 1.5, u.beam))
  }
}
function Zt(/** @type {HazardBrush} */ b, /** @type {Fx.Field} */ t, /** @type {number} */ s, /** @type {number} */ r, /** @type {boolean} */ o) {
  let { fx: e, a: n, b: i, c: from, d: from2, center: center2, rim } = b,
    { inner, heroX, heroZ } = t,
    magnitude = Math.hypot(heroX - center2.x, heroZ - center2.z),
    m = magnitude <= inner,
    M = /** @type {THREE.Vector3} */ (rim.at(-1))
  ;(n.copy(center2).addScaledVector(M, inner), from2.copy(center2).addScaledVector(M, Ut(t, M)))
  for (let rimItem of rim)
    (i.copy(center2).addScaledVector(rimItem, inner),
      from.copy(center2).addScaledVector(rimItem, Ut(t, rimItem)),
      e.quad(n, i, from, from2, mt, 0.67 * r, u.beam),
      n.lerp(from2, 1 - s),
      i.lerp(from, 1 - s),
      e.line(n, i, 0.086, jt, 2.4 * r, u.beam),
      n.copy(center2).addScaledVector(rimItem, inner),
      from2.copy(from))
  if (!(s >= 1)) {
    ;(b.band(inner - 0.12, inner, wt, 3.8),
      b.band(inner - 0.32, inner - 0.28, Ft, 2.3),
      e.disc(center2, inner, wt, m ? 1.22 : 0.74, u.seal))
    for (let index = 0; index < 12; index++) {
      let z = rim[Math.floor((index * rim.length) / 12)]
      ;(n.copy(center2).addScaledVector(z, inner - 0.08),
        i.copy(n),
        (i.y = m ? 0.56 : 1.45 + (o ? 0 : 0.34 * Math.sin(10 * s + index))),
        e.line(n, i, 0.14, wt, 1.5, u.shaft, 0, 1))
    }
    m ||
      (i.copy(center2),
      (i.y = 4),
      e.line(center2, i, 0.5, wt, 1, u.shaft, 0, 1),
      e.line(center2, i, 0.05, Ft, 1.55, u.shaft, 0, 1),
      ds(b, t, magnitude, s, o))
  }
}
function Ht(/** @type {HazardBrush} */ { fx: b, a: t, b: s }, /** @type {number} */ r, /** @type {number} */ o, /** @type {Fx.RGB} */ e) {
  ;(s.copy(t), (s.y = 1.08 + 0.4 * r), b.line(t, s, 0.065, e, o * 1.5, u.shaft, 0, 1))
}
function ps(/** @type {HazardBrush} */ b, /** @type {Fx.Field} */ t, /** @type {number} */ s, /** @type {number} */ r, /** @type {number} */ o, /** @type {boolean} */ e) {
  let { fx: n, a: position, b: a, c: d, center: center2 } = b,
    { radius, yaw, length, id: f } = t,
    sine = Math.sin(yaw),
    cosine = Math.cos(yaw),
    M = Math.ceil(length * 1.4),
    g = s === 1,
    z = o * (g ? 1 : 0.18 + 0.4 * s)
  if (!g)
    for (let w = 1; w < length; w += 2.7)
      (position.set(center2.x + sine * w + cosine * radius, center2.y, center2.z + cosine * w - sine * radius),
        Ht(b, s, o, mt),
        (position.x -= 2 * cosine * radius),
        (position.z += 2 * sine * radius),
        Ht(b, s, o, mt))
  position.copy(center2)
  for (let index = 1; index <= M; index++) {
    let j = f * 101 + index,
      B = (V(j) - 0.5) * radius * 0.77,
      v = (length * index) / M
    ;(a.set(center2.x + sine * v + cosine * B, center2.y + 0.01, center2.z + cosine * v - sine * B),
      n.line(position, a, 0.14, mt, z * 1.25, u.beam),
      n.line(position, a, 0.031, jt, z * 2.4, u.beam),
      g &&
        !e &&
        (d.copy(a),
        (d.y += (0.95 + 1.64 * V(j + 42)) * (0.82 + r)),
        n.line(a, d, 0.38, G, z * 0.85, u.shaft, 0, 1),
        n.line(a, d, 0.073, P, z * 1.55, u.shaft, 0, 1)),
      position.copy(a))
  }
}
function fs(/** @type {HazardBrush} */ b, /** @type {Fx.Field} */ t, /** @type {number} */ s, /** @type {number} */ r, /** @type {number} */ o, /** @type {boolean} */ e) {
  let { fx: n, a: i, b: a, center: center2, rim } = b,
    c = t.lock === void 0 || t.clock >= t.lock,
    l = t.baited ? E : mt,
    p = c ? o * 1.1 : o * 0.55
  if ((n.disc(center2, t.radius * 0.83, l, p, u.seal, e || c ? 0 : s * 1.8), t.type === 'vent' && s < 1)) {
    let f = t.baited ? 0.48 : 0.32
    ;(i.copy(center2),
      (i.y = 0.33 + 5.1 * (1 - s * s)),
      a.copy(i),
      (a.y += 1.2),
      n.flare(i, f, f, l, p * 2.25, u.star),
      n.line(i, a, 0.29, jt, p * 1.15, u.shaft, 0, 1),
      n.line(center2, i, 0.026, l, p, u.beam))
  }
  for (let index = 0; index < 16; index++) {
    let y = rim[index * 4]
    ;(i.copy(center2).addScaledVector(y, t.radius * (c ? 0.82 : 0.91)),
      a.copy(center2).addScaledVector(y, t.radius * 0.99),
      n.line(i, a, 0.042, l, p * 2.15, u.beam),
      !(s < 1 || e) &&
        ((a.y += (1 + 2.7 * V(index + t.id)) * (0.85 + r)), n.line(i, a, 0.32, jt, o * 0.86, u.shaft, 0, 1)))
  }
}
function us(/** @type {HazardBrush} */ b, /** @type {Fx.Field} */ t, /** @type {number} */ s, /** @type {number} */ r, /** @type {boolean} */ o) {
  let { fx: e, a: n, b: i, center: center2, rim } = b
  for (let index = 0; index < 32; index++) {
    let c = rim[index * 2],
      l = 0.8 + V(index) * (t.radius - t.inner - 1)
    ;(n.copy(center2).addScaledVector(c, t.inner + l),
      i.copy(n),
      (i.y += (0.25 + 1.04 * s) * (0.63 + V(index + 91))),
      e.line(n, i, o ? 0.24 : 0.46, G, r * 0.6, u.shaft, 0, 1))
  }
}
function $t(/** @type {HazardBrush} */ b, /** @type {Fx.Field} */ t, /** @type {number} */ s, /** @type {number} */ r, /** @type {number} */ o, /** @type {boolean} */ e) {
  if (s < 1 && t.type !== 'wave' && t.type !== 'lane') {
    let n = t.type === 'nova' ? t.inner + 0.16 : t.radius,
      i = t.type === 'counter' ? P : mt
    for (let a = 0; a < b.rim.length; a += 8)
      (b.a.copy(b.center).addScaledVector(b.rim[a], n), Ht(b, s, o, i))
  }
  if (
    (t.type === 'lane' && ps(b, t, s, r, o, e),
    (t.type === 'brand' || t.type === 'vent') && fs(b, t, s, r, o, e),
    t.type === 'nova' && us(b, t, s, o, e),
    t.type === 'strike' && s < 1)
  ) {
    let n = t.radius * (1 - s)
    b.band(Math.max(0, n - 0.045), n + 0.045, P, 1.5 * o * x(0, 0.2, s))
  }
}
var /** @type {Fx.RGB} */ yt = [0.035, 0.69, 1],
  /** @type {Fx.RGB} */ dt = [0.53, 0.084, 1],
  /** @type {Fx.RGB} */ ms = [0.052, 1.25, 0.39],
  /** @type {Fx.RGB} */ et = [1, 0.022, 0.016],
  /** @type {Fx.RGB} */ Lt = [1, 0.045, 0.16],
  /** @type {Fx.RGB} */ ys = [1, 0.18, 0.018],
  /** @type {Fx.RGB} */ ht = [1, 0.72, 0.058],
  lt = 0.047,
  qt = class {
    constructor(/** @type {Fx.Brush} */ t) {
      ;((this.fx = t),
        (this.center = S()),
        (this.a = S()),
        (this.b = S()),
        (this.c = S()),
        (this.d = S()),
        (this.rim = Array.from(
          {
            length: 64,
          },
          (s, r) => {
            let angle = (r * H) / 64
            return S().set(Math.sin(angle), 0, Math.cos(angle))
          },
        )))
    }
    draw(/** @type {Fx.Field} */ t, /** @type {number} */ s, /** @type {boolean} */ r) {
      let { start: start2, impact, end, type, x: a, z: d } = t
      if (((s = t.clock ?? s), s < start2 || s >= end)) return
      this.center.set(a, lt, d)
      let h = s < impact ? (s - start2) / (impact - start2) : 1,
        c = s < impact ? 0 : (s - impact) / (end - impact),
        l = (0.72 + 0.66 * h ** 2) * (1 - c) ** 2
      if (t.key === 'refuge') return Zt(this, t, h, l, r)
      if (type === 'wave') this.wave(t, h, c, r)
      else if (type === 'nova') this.nova(t, h, c, l, r)
      else if (type === 'lane') this.lane(t, h, l)
      else {
        this.circle(t, h, c, l, r)
        let p = t.parry ?? parry.hard
        type === 'counter' && s >= impact - p && s < impact && this.parryFlare((impact - s) / p, r)
      }
      t.volcanic && $t(this, t, h, c, l, r)
    }
    band(/** @type {number} */ t, /** @type {number} */ s, /** @type {Fx.RGB} */ r, /** @type {number} */ o) {
      let { fx: e, center: center2, rim, a, b: d, c: h, d: c } = this
      ;(a.copy(center2).addScaledVector(/** @type {THREE.Vector3} */ (rim.at(-1)), t), c.copy(center2).addScaledVector(/** @type {THREE.Vector3} */ (rim.at(-1)), s))
      for (let rimItem of rim)
        (d.copy(center2).addScaledVector(rimItem, t),
          h.copy(center2).addScaledVector(rimItem, s),
          e.quad(a, d, h, c, r, o, u.beam),
          a.copy(d),
          c.copy(h))
    }
    wave(/** @type {Fx.Field} */ { radius }, /** @type {number} */ s, /** @type {number} */ r, /** @type {boolean} */ o) {
      let { fx: e, center: center2, a: i, b: a } = this,
        d = s < 1,
        h = d ? 1.8 : radius * r
      if (d) e.disc(center2, h / 0.988, yt, 0.51 + 0.3 * s, u.warning, s)
      else if (
        (this.band(Math.max(0, h - 0.19), h + 0.19, yt, 3.3),
        this.band(Math.max(0, h - 0.93), h + 0.03, yt, 0.88),
        e.flare(center2, 1.32, 0.73, yt, 1.95 * x(0.16, 0, r)),
        h < 0.84)
      )
        return
      let c = o ? 0 : (d ? s : r) * 0.52
      for (let index = 0; index < 32; index++) {
        let p = index % 4 === 0 ? 1 : index % 2 === 0 ? x(2.8, 3.8, h) : x(6, 8, h)
        if (p) {
          ;(i.copy(center2).addScaledVector(this.rim[index * 2], h), (i.y = 0.31 + c))
          for (let index2 = 0; index2 < 2; index2++)
            (a.copy(i).addScaledVector(e.right, -0.165),
              (a.y -= 0.143),
              e.line(i, a, 0.047, yt, 2.9 * p, u.beam),
              a.addScaledVector(e.right, 0.33),
              e.line(i, a, 0.047, yt, 2.9 * p, u.beam),
              (i.y += 0.194))
        }
      }
    }
    nova(/** @type {Fx.Field} */ { inner, radius, volcanic }, /** @type {number} */ o, /** @type {number} */ e, /** @type {number} */ n, /** @type {boolean} */ i) {
      let { fx: a, center: center2, a: h, b: position } = this,
        l = inner + (radius - inner) * (1 - o),
        p = volcanic && o < 1,
        f = p ? ms : dt
      ;(this.band(inner, radius, dt, 0.42 * n),
        this.band(inner, Math.min(radius, inner + 6), dt, 0.35 * n),
        p ? this.band(inner - 0.16, inner, f, 2.6 * n) : this.band(inner - 0.08, inner + 0.08, dt, 3.2 * n),
        this.band(radius - 0.12, radius + 0.12, dt, 2.4 * n),
        this.band(l - 0.17, l + 0.17, dt, 1.64 * n))
      for (let index = 0; index < 16; index++) {
        let position2 = this.rim[index * 4]
        ;(h.copy(center2).addScaledVector(position2, p ? inner - 0.68 : inner + 0.15),
          o < 1
            ? (position.copy(h).addScaledVector(position2, 0.5),
              (position.x += position2.z * 0.29),
              (position.z -= position2.x * 0.29),
              a.line(h, position, 0.048, f, 1.82 * n, u.beam),
              (position.x -= position2.z * 0.58),
              (position.z += position2.x * 0.58),
              a.line(h, position, 0.048, f, 1.82 * n, u.beam))
            : i ||
              (position.copy(h).addScaledVector(position2, 0.64),
              (position.y += (0.45 + 2.25 * e) * (1 + V(index))),
              a.line(h, position, 0.26, dt, n, u.shaft, 0, 1)))
      }
    }
    lane(/** @type {Fx.Field} */ { radius, length, yaw }, /** @type {number} */ to, /** @type {number} */ e) {
      let { fx: n, center: center2, a: position, b: from, c: from2, d: position2 } = this,
        sine = Math.sin(yaw),
        cosine = Math.cos(yaw)
      if (
        (position.set(center2.x - cosine * radius, lt, center2.z + sine * radius),
        from.set(position.x + sine * length, lt, position.z + cosine * length),
        position2.set(center2.x + cosine * radius, lt, center2.z - sine * radius),
        from2.set(position2.x + sine * length, lt, position2.z + cosine * length),
        n.quad(position, from, from2, position2, et, 0.51 * e, u.beam),
        n.line(position, from, 0.078, et, 2.5 * e, u.beam),
        n.line(position2, from2, 0.078, et, 2.5 * e, u.beam),
        n.line(position, position2, 0.065, et, 1.5 * e, u.beam),
        n.line(from, from2, 0.065, et, 1.5 * e, u.beam),
        to === 1)
      ) {
        ;(position.set(center2.x + sine * length, lt, center2.z + cosine * length), n.line(center2, position, radius * 0.55, et, e, u.jet))
        return
      }
      ;(position.lerp(from, to), position2.lerp(from2, to), n.line(position, position2, 0.09, et, 2.1 * e, u.beam))
      for (let f = 1; f < length; f += 1.65)
        (position.set(center2.x + sine * f, lt, center2.z + cosine * f),
          from.set(position.x - sine * 0.52 - cosine * radius * 0.6, lt, position.z - cosine * 0.52 + sine * radius * 0.6),
          n.line(position, from, 0.065, et, e * 1.48, u.beam),
          (from.x += cosine * radius * 1.2),
          (from.z -= sine * radius * 1.2),
          n.line(position, from, 0.065, et, e * 1.48, u.beam))
    }
    parryFlare(/** @type {number} */ t, /** @type {boolean} */ s) {
      let { fx: r, center: center2, a: e, b: n, c: i, d: a } = this,
        d = s ? 0 : t ** 4
      ;(e.subVectors(r.eye, center2),
        (e.y = 0),
        e.setLength(1.04).add(center2),
        (e.y = 1.95),
        r.flare(e, 0.48, 0.48, ht, 0.47 + d),
        r.flare(e, 0.61 + d * 0.58, 0.031, ht, 2.9),
        r.flare(e, 0.041, 0.26, ht, 3.2),
        n.copy(e).addScaledVector(r.up, 0.24),
        i.copy(e).addScaledVector(r.right, 0.18),
        a.copy(e).addScaledVector(r.up, -0.24))
      for (let index = 0; index < 2; index++)
        (r.line(n, i, 0.036, ht, 3.6, u.beam),
          r.line(i, a, 0.036, ht, 3.6, u.beam),
          i.addScaledVector(r.right, -0.36))
    }
    circle(/** @type {Fx.Field} */ { type, radius, volcanic }, /** @type {number} */ o, /** @type {number} */ e, /** @type {number} */ n, /** @type {boolean} */ i) {
      let { fx: a, center: center2, a: h, b: c } = this,
        l = type === 'brand' || type === 'vent',
        p = type === 'counter',
        f = p ? ht : l ? Lt : ys
      if ((a.disc(center2, radius / 0.988, f, n, u.warning, p ? 1 - o : o), p)) {
        let y = radius * (1 - o)
        for (let index = 0; index < 4; index++) {
          let M = this.rim[index * 16]
          ;(h.copy(center2).addScaledVector(M, y),
            c.copy(h).addScaledVector(M, 0.32),
            a.line(h, c, 0.05, ht, n * 2.7, u.beam),
            a.flare(h, 0.105, 0.105, ht, n * 1.82))
        }
      }
      if (l && !volcanic) {
        for (let index2 = 0; index2 < 4; index2++)
          (h.copy(center2).addScaledVector(this.rim[index2 * 16], radius * 0.76),
            c.copy(center2).addScaledVector(this.rim[(index2 * 16 + 16) % 64], radius * 0.76),
            a.line(h, c, 0.041, Lt, 1.48 * n, u.beam))
        ;(h.copy(center2),
          (h.y += o < 1 ? 0.18 + 0.68 * o : 3.54 + (i ? 0 : e * 2)),
          a.line(center2, h, o < 1 ? 0.15 : 0.81, Lt, n * 1.36, u.shaft, 0, 1))
      }
      o === 1 && (a.flare(center2, radius * 0.75, 0.42, f, 1.26 * n), a.disc(center2, radius / 0.94, f, n))
    }
  }
var /** @type {Fx.RGB} */ gs = [0.62, 0.19, 1],
  /** @type {Fx.RGB} */ bs = [1, 0.08, 0.54],
  /** @type {Fx.RGB} */ Ms = [1, 0.52, 0.07],
  /** @type {Fx.RGB} */ ws = [1, 0.87, 0.79]
function zt(/** @type {number} */ b) {
  return b >= 4 ? Ms : b === 3 ? bs : gs
}
var At = class {
  constructor() {
    ;((this.side = S()),
      (this.lean = S()),
      (this.root = S()),
      (this.edge = S()),
      (this.a = S()),
      (this.b = S()),
      (this.c = S()),
      (this.d = S()),
      this.clear())
  }
  clear() {
    ;((this.start = -10), (this.count = 0))
  }
  open(/** @type {number} */ t, /** @type {number} */ s) {
    ;((this.start = s), (this.count = t), (this.tint = zt(t)))
  }
  /** @this {Wings} */
  draw(/** @type {Fx.Brush} */ t, /** @type {Fx.Frame} */ s, /** @type {number} */ r, /** @type {boolean} */ o) {
    let e = r - this.start
    if (e >= 0.54 || !this.count) return
    let n = o ? 1 : x(-0.035, 0.118, e),
      i = x(0.16, 0.54, e),
      a = (1 - i) * n * (o ? 0.37 : 1),
      { side, lean, root, edge, a: p, b: f, c: y, d: m, tint } = this,
      g = this.count + 3,
      z = (1.38 + this.count * 0.13) * n,
      cosine = Math.cos(s.yaw),
      j = -Math.sin(s.yaw)
    lean.set(j, 0, -cosine)
    for (let B = -1; B <= 1; B += 2) {
      ;(side.set(B * cosine, 0, B * j), root.copy(s.chest).addScaledVector(side, 0.18).addScaledVector(lean, 0.12))
      for (let index = 0; index < g; index++) {
        let I = index / (g - 1),
          F = 0.9 - I * 1.33 + 0.28 * i,
          q = z * (1.04 - I * I * 0.45)
        ;(edge
          .copy(root)
          .addScaledVector(side, q)
          .addScaledVector(lean, 0.38 + I * 0.44),
          (edge.y += F * z))
        let X = (0.075 + 0.067 * (1 - I)) * n
        ;(p.lerpVectors(root, edge, 0.15 + i * 0.48),
          f.lerpVectors(root, edge, 0.58 + i * 0.25),
          (f.y -= 0.26 * n * (1 - i)),
          y.copy(f),
          m.copy(f),
          (y.y += X),
          (m.y -= X),
          t.quad(p, y, m, p, tint, a * 0.4, u.jet, 0, 0.5),
          t.quad(y, edge, edge, m, tint, a * 0.62, u.jet, 0.5, 1),
          t.line(f, edge, 0.014, ws, a * 1.45, u.beam),
          t.flare(edge, 0.14, 0.17, tint, a * 1.42, u.star))
      }
    }
  }
}
function ts(/** @type {Fx.Brush} */ b, /** @type {THREE.Vector3} */ t, /** @type {number} */ s, /** @type {number} */ r, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ e) {
  let n = zt(s),
    i = 6 + s * 3,
    a = (1 - r ** 3) * (1.55 + s * 0.19),
    d = 1.75 * r
  ;(b.flare(t, 0.8 + a, 0.08, n, d), b.flare(t, 0.66 * a, 0.66 * a, n, d, u.seal, r))
  for (let index = 0; index < i; index++) {
    let angle = (index * H) / i,
      l = a * (0.46 + V(index + 41) * 0.71)
    ;(o
      .copy(t)
      .addScaledVector(b.right, Math.cos(angle) * l)
      .addScaledVector(b.up, Math.sin(angle) * l),
      (o.z += (V(index) - 0.5) * l),
      e.lerpVectors(t, o, 0.1 + 0.76 * (1 - r)),
      b.line(e, o, 0.042, n, d * 2.2),
      b.flare(o, 0.145, 0.135, n, d * 0.77, u.star))
  }
}
var /** @type {Fx.RGB} */ C = [0.025, 0.86, 1],
  /** @type {Fx.RGB} */ nt = [0.023, 0.22, 1],
  /** @type {Fx.RGB} */ st = [0.43, 0.082, 1],
  /** @type {Fx.RGB} */ Pt = [0.69, 0.95, 1],
  /** @type {Partial<Record<string,Fx.Burst>>} */ zs = {
    dash: [C, 0.72, 48],
    roll: [st, 0.42, 27],
    parry: [st, 1.1, 90],
    sky: [nt, 0.63, 54],
    jump: [C, 0.32, 25],
    land: [nt, 0.68, 84],
    charge: [st, 0.79, 62],
    split: [C, 0.73, 53],
    finish: [L, 1.64, 250],
  },
  /** @type {Record<string,Fx.Burst>} */ ss = {
    attack: [C, 0.37, 15],
    arc: [nt, 0.46, 21],
    sky: [C, 0.5, 25],
    counter: [st, 0.66, 32],
    ult: [L, 0.5, 21],
    finisher: [L, 0.72, 39],
  },
  /** @type {Fx.Burst[]} */ Vs = [2, 3, 4].map((b) => [zt(b), 0.8, 54]),
  is = 5.55,
  ns = (/** @type {number} */ b) => 1.55 * (1 + x(0.76, 1.39, b)) * x(-0.03, 0.19, b),
  Rt = class {
    constructor() {
      ;((this.start = S()), (this.end = S()), (this.bend = S()), (this.until = -1))
    }
    launch(/** @type {Fx.Impact} */ position, /** @type {number} */ s, /** @type {THREE.Vector3|undefined} */ r) {
      let { actor, skill, hand, finisher, index } = /** @type {Fx.Impact & {actor: Fx.Frame}} */ (position),
        d = r ?? (hand === 'left' ? actor.leftTip : actor.rightTip)
      ;(d ? this.start.copy(d) : this.start.set(actor.x, actor.y + 1.35, actor.z),
        this.end.set(position.x, position.y, position.z),
        (this.impact = position.impactScale !== 0),
        (this.duration = finisher ? 0.22 : skill === 'attack' ? 0.123 : 0.163),
        (this.until = s + this.duration),
        (this.strength = finisher ? 1.43 : 1),
        (this.chain = position.count ?? 1),
        (this.linkedFinish = this.chain > 1 && finisher && (skill !== 'ult' || index === 17)),
        (this.sky = skill === 'sky'),
        (this.seed = index ?? 0))
      let h = hand === 'left' || /** @type {number} */ (position.crown) >= 6 ? -1 : 1,
        c = skill === 'arc' || skill === 'ult'
      this.tint = this.chain > 1 ? zt(this.chain) : skill === 'counter' ? st : h < 0 ? C : nt
      let l = c ? 0.48 + V(this.seed) * 0.82 : this.sky ? 0.54 : 0,
        p = Math.min(1, this.start.distanceTo(this.end) * 0.25)
      ;(this.bend.set(this.end.z - this.start.z, 0, this.start.x - this.end.x).setLength(h * p * l),
        (this.bend.y = p * (this.sky ? 1.55 : c ? V(this.seed + 32) - 0.16 : 0)))
    }
    point(/** @type {THREE.Vector3} */ t, /** @type {number} */ s) {
      return t.lerpVectors(this.start, this.end, s).addScaledVector(this.bend, 4 * s * (1 - s))
    }
    /** @this {LiveBolt} */
    draw(/** @type {Fx.Brush} */ t, /** @type {number} */ s, /** @type {THREE.Vector3} */ r, /** @type {THREE.Vector3} */ o, /** @type {boolean} */ e) {
      if (s >= this.until) return
      let n = (this.until - s) / this.duration,
        { tint, start: start2, end, strength } = this,
        c = strength * (e ? 0.57 : 1),
        l = n ** 4 * c
      ;(t.flare(start2, 0.55, 0.41, tint, l * 2.6, u.star),
        t.flare(start2, 0.35, 0.33, C, l * 0.85),
        this.impact && t.flare(end, 0.6 * c, 0.74 * c, L, 1.9 * n ** 2, u.star))
      let p = c * n * n,
        f = this.bend.lengthSq() > 0 ? 9 : 1,
        y = (1 - n) ** 2
      this.point(r, y)
      for (let index = 1; index <= f; index++) {
        let M = y + (1 - y) * (index / f)
        this.point(o, M)
        let g = (0.74 + M * 0.46) * strength
        ;(t.line(r, o, g * 0.11, tint, p * 1.85, u.beam),
          t.line(r, o, g * 0.021, Pt, p * 4.6, u.beam),
          r.copy(o))
      }
      if (!e) {
        this.impact && this.linkedFinish && ts(t, end, this.chain, n, r, o)
        for (let index2 = 0; index2 < 8; index2++) {
          let M = V(this.seed * 47 + index2) * (1 - y) + y,
            g = Math.sin(index2 * 28 + n * 3) * (0.18 - 0.105 * n)
          ;(this.point(r, M).addScaledVector(t.right, g),
            this.point(o, Math.max(0, M - 0.05)).addScaledVector(t.right, g),
            (r.y += Math.cos(index2 * 17) * 0.12),
            (o.y += Math.cos(index2 * 17) * 0.12),
            t.line(r, o, 0.015, C, p * 4))
        }
        if (!(!this.sky || !this.impact))
          for (let index3 = 0; index3 < 4; index3++) {
            let M = this.seed * 4 + index3,
              angle = M * 2.4,
              z = 0.49 + V(M) * 0.88,
              w = Math.max(0, n - 0.6 - index3 * 0.105)
            ;(r.set(end.x + z * Math.cos(angle), 0.07 + w * 8, end.z + z * Math.sin(angle)),
              o.copy(r),
              (o.y += (2.9 + 2 * V(M + 5)) * n),
              t.line(r, o, 0.13, nt, p * 1.74, u.shaft, 0, 1),
              t.line(r, o, 0.027, C, p * 3.3, u.beam),
              t.flare(r, 0.35, 0.36, C, 2.3 * n, u.star))
          }
      }
    }
  },
  Tt = class {
    constructor() {
      ;((this.shots = Array.from(
        {
          length: 8,
        },
        () => /** @type {LiveBolt} */ (new Rt()),
      )),
        (this.wings = /** @type {Wings} */ (new At())),
        (this.center = S()),
        (this.mirror = S()),
        (this.a = S()),
        (this.b = S()),
        this.clear())
    }
    clear() {
      ;((this.next = 0), this.wings.clear())
      for (let shot of this.shots) shot.until = -1
      ;((/** @type {number} */ this.guard = this.parry = this.roll = this.charge = this.split = this.dive = this.finish = -10),
        (this.accent = /** @type {Fx.RGB} */ (C)))
    }
    /** @this {TwinState} */
    storming(/** @type {number} */ t) {
      return t - this.charge < 1.9
    }
    /** @this {TriggerState} */
    trigger(/** @type {Fx.Impact} */ position, /** @type {number} */ s) {
      if (position.kind === 'bolt') {
        let r
        if (position.crown != null) {
          let angle = /** @type {number} */ (this.angle) + ((position.crown + 0.5) * H) / 12,
            e = ns(s - this.split)
          r = this.a.set(this.center.x + Math.cos(angle) * e, is, this.center.z + Math.sin(angle) * e)
        }
        return (
          this.shots[this.next++ % this.shots.length].launch(position, s, r),
          /** @type {number} */ (position.count) > 1 && position.finisher
            ? Vs[Math.min(4, /** @type {number} */ (position.count)) - 2]
            : (ss[position.finisher ? 'finisher' : /** @type {string} */ (position.skill)] ?? ss.attack)
        )
      }
      return (
        position.kind === 'link' && this.wings.open(/** @type {number} */ (position.count), s),
        position.kind === 'charge' &&
          ((this.charge = s), (this.accent = this.wings.start === s ? this.wings.tint : C)),
        position.kind === 'guard' && ((this.guard = s), this.mirror.set(position.x, 1.08, position.z)),
        position.kind === 'parry' && (this.parry = s),
        position.kind === 'roll' && (this.roll = s),
        position.kind === 'dash' && (this.roll = -10),
        (position.kind === 'hurt' || position.kind === 'death') && this.wings.clear(),
        (position.kind === 'hurt' || position.kind === 'charge' || position.kind === 'death') && (this.guard = this.parry = -10),
        position.kind === 'split' &&
          ((this.split = s),
          this.center.set(position.x, 0.038, position.z),
          (this.angle = /** @type {number} */ (position.angle ?? 0)),
          (this.radius = /** @type {number} */ (position.radius ?? 4.4))),
        position.kind === 'dive' && (this.dive = s),
        position.kind === 'finish' && (this.finish = s),
        zs[position.kind]
      )
    }
    /** @this {TwinState} */
    draw(/** @type {Fx.Brush} */ t, /** @type {number} */ s, /** @type {boolean} */ r, o = (s - /** @type {number} */ (this.guard)) / parry.easy) {
      for (let shot of this.shots) shot.draw(t, s, this.a, this.b, r)
      ;(s - this.split < 2.36 && this.storm(t, s, r),
        (o < 1 || s - this.parry < 0.55) && this.decoy(t, s, r, o))
    }
    /** @this {TwinState} */
    track(/** @type {Fx.Brush} */ t, /** @type {Trail} */ s, /** @type {number} */ r, /** @type {boolean} */ o) {
      let owner = /** @type {Fx.Frame} */ (s.owner)
      if (owner.hp <= 0) return
      isHero(owner) && this.wings.draw(t, owner, r, o)
      let n = isHero(owner) ? 1 : 0.67 * (owner.opacity ?? 1),
        i = s.get(0)
      if (
        (this.glint(t, i.base, C, r, n, o),
        this.glint(t, i.tip, nt, r + 0.58, n, o),
        !s.dashing && r - s.stopped >= 0.24)
      )
        return
      let a = r - this.roll < 0.64,
        d = !o && !a && isHero(owner) && !this.storming(r),
        h = Math.max(s.launch, r - 0.24),
        c = n * (o ? 0.44 : 1) * (s.dashing ? 1 : x(0.24, 0, r - s.stopped))
      for (let index = 1; index < s.size; index++) {
        let p = s.get(index)
        if (p.time < h) break
        let f = s.get(index - 1),
          y = c * x(0.24, 0, r - p.time),
          m = 0.04 + 0.075 * y
        ;(t.line(p.base, f.base, m, a ? st : C, y * 1.48, u.beam),
          t.line(p.tip, f.tip, m, a ? L : nt, y * 1.48, u.beam),
          t.line(p.base, f.base, 0.016, Pt, y * 1.65, u.beam),
          t.line(p.tip, f.tip, 0.016, Pt, y * 1.65, u.beam),
          d && this.skid(t, p.mid, f.mid, y))
      }
    }
    glint(/** @type {Fx.Brush} */ t, /** @type {BoundariesTypes.Position} */ position, /** @type {Fx.RGB} */ r, /** @type {number} */ o, /** @type {number} */ e, /** @type {boolean} */ n) {
      let i = e * (n ? 0.45 : 0.58 + 0.14 * Math.sin(o * 4.5))
      if ((t.flare(position, 0.16, 0.16, r, i), t.flare(position, 0.108, 0.113, L, i * 1.28, u.star), !n))
        for (let index = 0; index < 5; index++) {
          let d = (V(index) + o * 1.53) % 1,
            angle = index * 14 + o * 3.15,
            c = d * 0.13 + 0.07
          ;(this.a.set(position.x + c * Math.sin(angle), position.y + d * 0.34, position.z + c * Math.cos(angle)),
            t.flare(this.a, 0.019, 0.029, r, Math.sin(d * Math.PI) * i * 1.74))
        }
    }
    skid(/** @type {Fx.Brush} */ t, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ o) {
      let e = position2.x - position.x,
        n = position2.z - position.z,
        magnitude = Math.hypot(e, n)
      if (magnitude < 0.01) return
      let { a, b: position3 } = this
      for (let h = -1; h <= 1; h += 2) {
        let c = (h * (0.41 - o * 0.18)) / magnitude
        ;(a.set(position.x + n * c, 0.04, position.z - e * c),
          position3.set(position2.x + n * c, 0.04, position2.z - e * c),
          t.line(a, position3, 0.12, nt, o * 1.25, u.beam),
          t.line(a, position3, 0.025, C, o * 2.12, u.beam),
          (position3.x += n * c * 0.62),
          (position3.z -= e * c * 0.62),
          (position3.y += 0.16 + 0.14 * Math.sin(position.x * 41 + position.z * 13)),
          t.line(a, position3, 0.016, C, o * 2.5))
      }
    }
    /** @this {TwinState} */
    decoy(/** @type {Fx.Brush} */ t, /** @type {number} */ s, /** @type {boolean} */ r, /** @type {number} */ o) {
      let { mirror, a: n, b: i } = this,
        a = s - this.guard,
        d = this.parry >= this.guard,
        h = d ? (s - this.parry) / 0.55 : o,
        c = x(0, 0.045, a) * x(1, 0.6, h),
        l = 1.06 * c + (d ? h * 0.75 : 0.06),
        p = r ? 0 : a * 1.8
      if ((d || t.flare(mirror, l, l, st, c * 1.2, u.seal, p), t.flare(mirror, 1, 1.2, st, c * 0.32), !r))
        for (let index = 0; index < 18; index++) {
          let angle = (index * H) / 18 + p,
            m = d ? 1.9 * h * V(index) : 0.08 * Math.sin(index * 3 + p)
          ;(n.set(mirror.x + Math.cos(angle) * l, 0.03 + m, mirror.z + Math.sin(angle) * l),
            i.copy(n),
            (i.y += 0.4 + 1.18 * V(index + 31)),
            t.line(n, i, 0.084, st, 0.76 * c, u.shaft, 0, 1),
            t.flare(i, 0.1, 0.18, L, c, u.star))
        }
    }
    /** @this {TwinState} */
    storm(/** @type {Fx.Brush} */ t, /** @type {number} */ s, /** @type {boolean} */ r) {
      let { center: center2, a: e, b: n, accent } = this,
        a = s - this.split,
        d = this.finish >= this.split ? s - this.finish : -1,
        h = this.dive >= this.split ? x(0, 0.22, s - this.dive) : 0,
        c = x(0.76, 1.39, a),
        l = x(-0.03, 0.19, a),
        p = l * x(0.58, 0, d) * (r ? 0.5 : 1),
        f = this.angle + (r ? 0 : a * 0.67 + 0.51 * c),
        y = this.radius * l
      t.disc(center2, y * 1.14, nt, p * 1.48, u.seal, f)
      let m = ns(a) * (1 - h)
      if (
        (m > 0.1 &&
          (e.copy(center2),
          (e.y = is - 4.3 * h),
          t.disc(e, m, accent, p * (0.75 + c), u.seal, -f),
          t.flare(e, m * 0.86, 0.12, st, p * 1.15)),
        !r && d < 0)
      )
        for (let index = 0; index < 48; index++) {
          let z = (V(index + 18) + a * (0.92 + V(index) * 0.85)) % 1,
            angle = f + (index * H) / 48 + 0.29 * z,
            j = (1.86 + V(index + 19) * 1.45) * l * (1 - h * 0.83)
          ;(e.set(center2.x + j * Math.cos(angle), 0.15 + 4.68 * (1 - z), center2.z + j * Math.sin(angle)),
            n.copy(e),
            (n.y += 0.15 + 1.04 * V(index + 66) * (0.48 + c)))
          let B = p * Math.sin(z * Math.PI)
          ;(t.line(e, n, 0.019, index % 3 ? accent : st, B * 3.2, u.beam), t.flare(e, 0.082, 0.165, L, B, u.star))
        }
      if (d < 0) return
      let M = x(0.42, 0.015, d) * p
      if (
        (e.copy(center2),
        (e.y = 9),
        t.line(center2, e, 1.35, nt, M * 2.15, u.shaft, 0, 1),
        t.line(center2, e, 0.28, Pt, M * 3.6, u.beam),
        t.flare(center2, 5.3, 0.19, accent, 4 * M),
        !r)
      )
        for (let index2 = 0; index2 < 36; index2++) {
          let angle2 = this.angle + (index2 * H) / 36,
            w = (1 - Math.exp(-d * 6)) * (3.4 + 3.4 * V(index2 + 26))
          ;(e.set(center2.x + Math.cos(angle2) * w, 0.2 + V(index2) * w * 0.58, center2.z + Math.sin(angle2) * w),
            n.lerpVectors(center2, e, 0.48 + d * 0.5),
            t.line(e, n, 0.035, index2 % 2 ? L : accent, p * 3.6),
            t.flare(e, 0.17, 0.19, accent, p, u.star))
        }
    }
  }
var /** @type {Fx.RGB} */ Ss = [0.08, 0.33, 1],
  /** @type {Fx.RGB} */ os = [0.76, 0.92, 1],
  Bt = class {
    center = S()
    a = S()
    b = S()
    start = -10
    begin(/** @type {Fx.Impact} */ position, /** @type {number} */ s) {
      ;((this.start = s), this.center.set(position.x, position.y + 0.065, position.z), (this.yaw = /** @type {number} */ (position.yaw)), (this.style = position.style))
    }
    /** @this {Jump} */
    draw(/** @type {Fx.Brush} */ t, /** @type {number} */ s, /** @type {Fx.Frame} */ r, /** @type {boolean} */ o) {
      let e = (s - this.start) / 0.56
      if (e >= 1) return
      let { a: n, b: position, center: center2, yaw, style } = this,
        c = x(0.98, 0.1, e) * (o ? 0.32 : 1),
        l = 0.2 + 1.18 * x(0, 0.57, e),
        p = style === 'paired',
        cold = weaponLook(/** @type {import("../../types/index.ts").Weapon} */ (style)).cold,
        y = cold ? L : P
      if (
        (t.disc(center2, l, y, 1.32 * c),
        t.flare(center2, 1.55, 0.18, os, c * 1.8, u.star),
        p && t.disc(center2, l * 0.8, L, 1.8 * c, u.seal, -e * 2),
        !(o || !r?.hips))
      )
        for (let m = -1; m <= 1; m += 2) {
          let M = p && m < 0 ? L : y,
            g = cold ? 5 : p ? 3 : 2
          for (let index = 0; index < g; index++) {
            let w = (index + 1) / g
            for (let index2 = 0; index2 <= 14; index2++) {
              let B = index2 / 14,
                v = e + (1 - e) * B,
                sine = Math.sin(Math.PI * v),
                F = p ? v * H * 0.78 : cold ? 0.15 : 0.65 * v,
                q = (0.12 + sine * (cold ? w * 0.86 : w * 1.19)) * m,
                X = cold ? 0.6 * sine : 0
              ;(position.lerpVectors(center2, r.hips, v),
                (position.x += Math.cos(yaw + F) * q - Math.sin(yaw) * X),
                (position.z -= Math.sin(yaw + F) * q + Math.cos(yaw) * X),
                (position.y += sine * (cold ? -0.48 * w : w * 0.42)),
                index2 &&
                  (t.line(n, position, (0.036 + 0.082 * sine) * w, cold ? Ss : M, 1.76 * c, u.beam),
                  t.line(n, position, 0.018, m === 1 && !cold ? E : os, 2.24 * c * sine, u.beam)),
                n.copy(position))
            }
          }
        }
    }
  }
var It = class {
  constructor() {
    ;((this.a = S()), (this.b = S()), (this.origin = S()), this.clear())
  }
  clear() {
    this.start = -10
  }
  trigger(/** @type {Fx.Impact} */ position, /** @type {number} */ s) {
    ;((this.start = s),
      this.origin.set(position.x, position.y, position.z),
      (this.angle = /** @type {Fx.Frame} */ (position.actor).yaw),
      (this.first = weaponLook(position.weapon).warm ? P : L))
  }
  /** @this {Swap} */
  draw(/** @type {Fx.Brush} */ t, /** @type {number} */ s, /** @type {Fx.Frame} */ r) {
    let o = (s - this.start) / 0.32
    if (o >= 1 || !r?.chest) return
    let { a: e, b: position, origin, angle, first } = this,
      h = x(0, 0.54, o),
      c = 1 - x(0.45, 1, o)
    for (let index = 0; index < 2; index++) {
      let p = index ? (first === P ? L : P) : first
      for (let index2 = 0; index2 <= 18; index2++) {
        let y = index2 / 18,
          m = o * o + (1 - o * o) * y,
          angle2 = angle + H * (0.5 * index + 0.7 * m + o * 0.42),
          g = (0.79 + 0.26 * Math.sin(m * Math.PI)) * h
        ;(position.lerpVectors(origin, r.chest, m),
          (position.x += Math.sin(angle2) * g),
          (position.z += Math.cos(angle2) * g),
          (position.y += (m - 0.5) * g * 1.55),
          index2 && (t.line(e, position, 0.11 * y, p, c * y * 2.1, u.beam), t.line(e, position, 0.02, E, y * c * 3.1, u.beam)),
          e.copy(position))
      }
      t.flare(position, 0.32, 0.22, p, c * 2, u.star)
    }
  }
}
var /** @type {Record<string,Fx.Burst>} */ es = {
    airjump: [E, 0.53, 38],
    swap: [L, 0.44, 23],
    mark: [E, 0.53, 21],
    hit: [P, 0.59, 69],
    heavy: [P, 1.05, 118],
    hurt: [G, 0.87, 89],
    parry: [L, 1.14, 125],
    rage: [G, 1.29, 139],
    charge: [E, 0.8, 76],
    jump: [P, 0.32, 24],
    leap: [G, 0.66, 58],
    slam: [G, 1.41, 182],
    split: [E, 0.68, 58],
    cut: [P, 0.54, 46],
    finish: [P, 1.78, 290],
    dash: [P, 0.82, 74],
    land: [P, 0.66, 94],
    death: [G, 1.15, 136],
  },
  Gt = class {
    constructor() {
      ;((this.nodes = Array.from(
        {
          length: 3,
        },
        S,
      )),
        (this.center = S()),
        (this.a = S()),
        (this.b = S()),
        (this.c = S()),
        this.clear())
    }
    clear() {
      ;((this.start = -10), (this.end = -10))
    }
    split(/** @type {Fx.Impact} */ position, /** @type {number} */ s) {
      ;((this.start = s), (this.end = s + 1.83), this.center.set(position.x, 5.95, position.z))
      for (let index = 0; index < 3; index++) {
        let angle = (position.angle ?? 0) + (index * H) / 3,
          e = position.radius ?? 3.3
        this.nodes[index].set(position.x + e * Math.cos(angle), 0.043, position.z + e * Math.sin(angle))
      }
    }
    /** @this {Split} */
    draw(/** @type {Fx.Brush} */ t, /** @type {number} */ s) {
      let r = s - this.start,
        o = s - this.end
      if (o > 0.9) return
      let e = x(0, 0.17, r),
        n = x(0.9, 0.02, o),
        i = x(-0.04, 0.08, o) * x(0.64, 0.14, o),
        { a, b: position, c: h, center: center2, nodes } = this
      for (let index = 0; index < 3; index++) {
        let node = nodes[index]
        if (
          (a.lerpVectors(node, nodes[(index + 1) % 3], e),
          t.line(node, a, 0.027, E, 4.7 * n, u.beam),
          t.line(node, a, 0.16, P, 1.45 * n, u.beam),
          t.flare(node, 0.42, 0.38, E, 3.4 * e * n),
          t.disc(node, 0.52 * e, P, n * 1.26),
          !!i)
        ) {
          ;(a.copy(node),
            (a.y += 0.13 + 7.6 * i),
            t.line(node, a, 0.087, E, 5 * i, u.beam),
            t.line(node, a, 0.73, P, 4.8 * i, u.shaft, 0, 1))
          for (let index2 = 0; index2 < 43; index2++) {
            let M = index2 + index * 59,
              g = (V(M) + r * 1.03) % 1,
              z = 0.07 + V(M + 5) * 0.49,
              angle = M * 157 + 5 * g
            ;(position.lerpVectors(node, a, g),
              (position.x += Math.cos(angle) * z),
              (position.z += Math.sin(angle) * z),
              h.copy(position),
              (h.y += 0.072 + V(M + 83) * 0.35),
              t.line(position, h, 0.011, E, (1 - g) * i * 4.5))
          }
        }
      }
      let p = x(-0.5, -0.23, o) * x(0.045, -0.222, o)
      if (p > 0) {
        t.disc(center2, 2.84 * p, P, 1.58 * p)
        for (let index3 = 0; index3 < 36; index3++) {
          let angle2 = (H * index3) / 36 + r * 0.59,
            m = p * Math.cos(angle2),
            M = p * Math.sin(angle2),
            g = index3 % 3 === 0 ? 3.19 : 2.82
          ;(a.set(center2.x + m * 2.64, center2.y, center2.z + M * 2.64),
            position.set(center2.x + m * g, center2.y, center2.z + M * g),
            t.line(a, position, 0.019, E, 3.4 * p, u.beam))
        }
      }
    }
  }
function yi(
  /** @type {THREE.Scene} */ b,
  /** @type {BoundariesTypes.WardenRenderOptions['accents']|undefined} */ t,
  /** @type {Fx.Options} */ { impactScale = {}, weaponFX, bossFX, targetChest, transparentStage = !1 } = {},
) {
  let i = new Jt(b),
    a = bossFX?.(b),
    d = new vt(a?.trailBrush),
    h = new qt(i),
    c = /** @type {Split} */ (new Gt()),
    l = /** @type {TwinState} */ (new Tt()),
    p = /** @type {Jump} */ (new Bt()),
    f = /** @type {Swap} */ (new It()),
    y = /** @type {ParticlePool} */ (new Mt(1632)),
    m = /** @type {ParticlePool} */ (new Mt(210)),
    M = Array.from(
      {
        length: 30,
      },
      () => new ut(),
    ),
    g = Array.from(
      {
        length: 24,
      },
      () => new ut(),
    ),
    z = new ut(),
    pointLight = new PointLight(16758626, 0, 6.25, 2)
  ;((pointLight.name = 'Impact'), transparentStage ? (i.mesh.material.premultipliedAlpha = !0) : b.add(pointLight))
  let position = S(),
    B = S(),
    v = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    I = -10,
    F = 0,
    q = 0,
    X = 0,
    O = 0
  function _(/** @type {Fx.Impact} */ position2, /** @type {number} */ Y, /** @type {THREE.Vector3|boolean|undefined} */ W) {
    let { kind, actor } = position2,
      N = weaponLook(actor?.visualWeapon ?? actor?.weapon)
    if (
      (kind === 'guard' && (I = q),
      (kind === 'parry' || kind === 'hurt' || kind === 'charge' || kind === 'death') && (I = -10),
      position2.technique)
    ) {
      if (W || !position2.impact || v?.matches) return
      let { kick, armored } = position2.impact,
        Z = armored ? E : N.cold ? L : P,
        Yt = 0.13 + 0.28 * kick
      ;(position.set(position2.x, Math.max(0.09, position2.y), position2.z),
        i.flare(position, Yt, Yt, Z, 0.7 + kick),
        y.spawn(position, kind, Z, 0.32 + 0.67 * kick, 3 + Math.round(26 * kick), actor))
      return
    }
    if (
      ((kind === 'cancel' || kind === 'slam' || kind === 'death') && (z.duration = 0), a?.trigger(position2, q, pointLight, v?.matches))
    )
      return
    if (kind === 'warn') {
      ;((F = Y), z.start(position2, kind, G, 1, !1))
      return
    }
    if (
      (kind === 'airjump' && p.begin(position2, q),
      kind === 'swap' && f.trigger(position2, q),
      kind === 'bolt' && position2.weapon === 'gunner' && position2.impact === null)
    ) {
      l.trigger(
        {
          ...position2,
          impactScale: 0,
        },
        q,
      )
      return
    }
    let D = (N.bolts || (position2.fusion && !position2.hybrid) || kind === 'bolt') && l.trigger(position2, q)
    if (!D && !Object.hasOwn(es, kind)) return
    if (actor && isAlly(actor)) {
      position.set(position2.x, position2.y, position2.z)
      let T = position.distanceTo(i.eye)
      if (T > 16 || T < 1.1) return
      let K = 0.25 * x(16, 6, T) * x(1.1, 2.4, T),
        Z = g[O++ % g.length].start(position2, kind, P, K, !0)
      m.spawn(Z.p, kind, P, K, 5, actor)
      return
    }
    if (
      (kind === 'split' && (!N.bolts || position2.fusion) && c.split(position2, q),
      kind === 'finish' && !position2.hybrid && (!N.bolts || position2.fusion) && (c.end = q),
      W)
    )
      return
    let [J, Q, $] = D || es[kind],
      U = (N.dense || actor?.secondary || position2.fusion) && v?.matches,
      ct = position2.impactScale ?? impactScale[kind] ?? 1,
      it = Q * ct * (U ? 0.52 : 1),
      gt = M[X++ % M.length].start(position2, kind, J, it, !1)
    ;(y.spawn(gt.p, kind, J, it, Math.floor($ * ct * (U ? 0.16 : 1)), actor),
      kind !== 'dash' &&
        (pointLight.position.copy(gt.p),
        (pointLight.position.y = Math.max(0.67, pointLight.position.y)),
        pointLight.color.setRGB(J[0], J[1], J[2]),
        (pointLight.intensity = Math.min(58, it ** 2 * 24))))
  }
  function at(/** @type {Fx.Frame} */ actor) {
    if (!actor.tip || !actor.chest || actor.hp <= 0) return
    let Y = 0.55 + 0.5 * (actor.trail || 0)
    i.flare(actor.tip, 0.89, 0.79, G, 0.157 * Y)
    for (let index = 0; index < 86; index++) {
      let A = (V(index * 37) + q * 0.82) % 1,
        R = (index % 3 === 0 ? 0.29 : 0.58) + A * 0.36
      ;(position.copy(index % 3 === 0 ? actor.tip : actor.chest),
        (position.x += Math.cos(index * 73 + A) * R - 0.21 * A),
        (position.z += Math.sin(index * 73 + A) * R),
        (position.y += A * 1.56 - 0.16),
        B.copy(position),
        (B.y += 0.016 + V(index * 19) * 0.033),
        i.line(position, B, 0.006 + V(index * 42) * 0.01, G, (1 - A) * Y * 3.7))
    }
  }
  function pt(/** @type {Fx.Frame} */ k, /** @type {number} */ Y, /** @type {number} */ W) {
    if (W >= 1 || !k.chest) return
    let A = x(-0.03, 0.074, Y) * x(1, 0.74, W),
      R = 0.55 + 0.19 * A,
      chest = k.chest,
      sine = Math.sin(k.yaw),
      cosine = Math.cos(k.yaw)
    function Q(/** @type {THREE.Vector3} */ $, /** @type {number} */ angle, /** @type {number} */ ct) {
      let it = Math.cos(angle) * ct
      $.set(chest.x + sine * 0.68 + cosine * it, chest.y - 0.22 + Math.sin(angle) * ct, chest.z + cosine * 0.68 - sine * it)
    }
    ;(Q(position, 0, 0), i.flare(position, 0.79, 0.76, P, 0.23 * A))
    for (let index = 0; index < 48; index++) {
      let U = Y * 2 + (index * H) / 48
      ;(Q(position, U, R),
        Q(B, U + H / 48, R),
        i.line(position, B, 0.015, E, 1.47 * A, u.beam),
        index % 3 === 0 && (Q(B, U, R - (index % 12 === 0 ? 0.18 : 0.065)), i.line(position, B, 0.019, P, 2.23 * A, u.beam)))
    }
  }
  let /** @type {ReturnType<NonNullable<Fx.Options['weaponFX']>> | undefined} */ rt,
    /** @type {Fx.Options['weaponFX']} */ Vt
  function Xt(/** @type {import("../../types/index.ts").Weapon|undefined} */ k) {
    let Y = weaponFX ?? /** @type {{effects?:Fx.Options['weaponFX']}|undefined} */ (weaponRegistry.get(k))?.effects
    return (Y !== Vt && (rt?.dispose(), (Vt = Y), (rt = Y?.(b))), rt)
  }
  function as(/** @type {readonly Fx.Frame[]} */ k, /** @type {readonly Fx.Impact[]} */ Y, /** @type {number} */ W, /** @type {THREE.PerspectiveCamera} */ A, R = q + W, /** @type {readonly Fx.Field[]} */ N = []) {
    let D = k[0]
    ;((q += W), i.begin(A, q))
    for (let T of N) a?.replaces(T) || h.draw(T, R, v?.matches)
    ;((pointLight.intensity *= Math.exp(-W * 14)), y.draw(i, W), m.draw(i, W))
    let /** @type {readonly Fx.Impact[]|Fx.Impact[]} */ J = Y
    for (let index = 0; index < Y.length; index++) {
      let K = Y[index],
        position2 = a?.contact?.(K, q, pointLight, v?.matches)
      ;(position2 &&
        (K.technique || (K.weapon === 'gunner' && K.kind === 'bolt')) &&
        (J === Y && (J = Y.slice()),
        (/** @type {Fx.Impact[]} */ (J)[index] = {
          ...K,
          x: position2.x,
          y: position2.y,
          z: position2.z,
        })),
        _(J[index], R, position2))
    }
    ;((z.age = Math.max(0, R - F)), z.draw(i, 0))
    for (let T of M) T.draw(i, W)
    for (let T of g) T.draw(i, W)
    ;(c.draw(i, q), p.draw(i, q, D, v?.matches), v?.matches || f.draw(i, q, D))
    let motionState = D?.motionState,
      $ = !motionState || (motionState.action === 'guard' && !motionState.locked),
      U = motionState?.elapsed ?? q - I,
      ct = $ ? U / (motionState?.parryWindow ?? parry.easy) : 1
    l.draw(i, q, v?.matches, weaponLook(D?.weapon).bolts ? ct : 1)
    let it = Xt(D?.weapon)?.draw(D, A, v?.matches, pointLight, targetChest, J, W)
    it || t?.(i, D, R, v?.matches)
    let gt
    for (let actor of k) {
      if (it && (isHero(actor) || (isEcho(actor) && !isRival(actor)))) continue
      isHero(actor) && weaponLook(actor.weapon).shield && pt(actor, U, ct)
      let K = isBoss(actor)
      K && at(actor)
      let Z = d.track(i, actor, q, W, q < c.end, l, v?.matches)
      K && (gt = Z)
    }
    ;(a?.draw(i, q, N, v?.matches, gt),
      !it && !v?.matches && d.wind(i, q, A.aspect, weaponLook(D?.weapon).cold),
      i.end())
  }
  function rs() {
    for (let k of M) k.duration = 0
    for (let k of g) k.duration = 0
    ;((z.duration = 0),
      (F = 0),
      (I = -10),
      (pointLight.intensity = 0),
      (q = X = O = 0),
      a?.clear(),
      rt?.clear(),
      y.clear(),
      m.clear(),
      d.clear(),
      c.clear(),
      f.clear(),
      (p.start = -10),
      l.clear(),
      (i.count = 0),
      i.end())
  }
  function cs() {
    ;(a?.dispose(),
      rt?.dispose(),
      pointLight.removeFromParent(),
      pointLight.dispose(),
      i.mesh.removeFromParent(),
      i.mesh.geometry.dispose(),
      i.mesh.material.dispose())
  }
  return {
    update: as,
    reset: rs,
    dispose: cs,
    light: pointLight,
    resolveWeapon: Xt,
    prepare: a?.prepare,
  }
}
export { P as a, E as b, G as c, L as d, qs as e, As as f, H as g, S as h, x as i, V as j, yi as k }
