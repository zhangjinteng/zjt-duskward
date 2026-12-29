import { a as u, b as Jt } from './brush-strokes.js'
import { Ic as Ct, ue as Dt } from '../vendor/three-webgl.js'
import { isHero, isBoss, isRival, isAlly, isEcho } from '../animation/idle.js'
import { k as ft, weaponRegistry, weaponLook } from '../config/rules.js'
var P = [1, 0.45, 0.082],
  E = [1, 0.775, 0.345],
  G = [1, 0.081, 0.009],
  L = [0.2, 0.72, 1],
  qs = [0.49, 0.12, 1],
  As = [0.08, 0.94, 0.95],
  H = 2 * Math.PI,
  S = () => new Ct(),
  Wt = (b) => Math.max(0, Math.min(1, b)),
  x = (b, t, s) => {
    let r = Wt((s - b) / (t - b))
    return r * r * (3 - 2 * r)
  }
function V(b) {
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
function Qt(b, t, s, r, o, e) {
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
    get(t) {
      return this.frames[(this.head + bt - Math.min(this.size - 1, Math.max(t, 0))) % bt]
    }
    capture(t, s, r, o = t.base, e = t.tip) {
      ;((t !== this.owner ||
        this.weapon !== (t.visualWeapon ?? t.weapon) ||
        s - this.last > 0.125 ||
        (this.size && this.get(0).mid.distanceToSquared(t.hips) > 49)) &&
        this.clear(),
        (this.owner = t),
        (this.weapon = t.visualWeapon ?? t.weapon))
      let n = !!t.dashing
      ;(n && !this.dashing && (this.launch = this.size ? this.last : s),
        !n && this.dashing && (this.stopped = s),
        (this.dashing = n),
        (this.last = s),
        (this.sweep = Math.max(t.trail || 0, this.sweep - r * 7)),
        (this.size < 2 || s - this.get(1).time > 1 / 90) &&
          ((this.head = (this.head + 1) % bt), (this.size = Math.min(this.size + 1, bt))))
      let i = this.get(0)
      ;((i.time = s),
        i.base.copy(o),
        i.tip.copy(e),
        i.mid
          .set(t.x, t.y + 0.95, t.z)
          .lerp(t.hips, 0.42)
          .lerp(t.chest, 0.1))
    }
  },
  vt = class {
    constructor(t = u.blade) {
      ;((this.bossBrush = t),
        (this.motion = Array.from(
          {
            length: 104,
          },
          () => new Ot(),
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
      for (let t of this.motion) t.clear()
      this.until = -1
    }
    track(t, s, r, o, e, n, i) {
      if (s.motionPreview) return
      let a = this.motion[s.id]
      if (!a || !s.hips || !s.chest) return
      let d = isHero(s),
        h = isBoss(s),
        c = isRival(s),
        l = isEcho(s),
        p = weaponLook(s.visualWeapon ?? s.weapon)
      if ((d || l || c || s.raid) && p.twinHands) {
        if (!s.leftTip || !s.rightTip) return
        ;(a.capture(s, r, o, s.leftTip, s.rightTip),
          d && a.dashing && !n.storming(r) && (this.until = r + 0.15),
          n.track(t, a, r, i))
        return
      }
      if (!s.tip || !s.base) return
      let f = !d && !h && !c && !l,
        y = e && ((l && !c) || d) ? 0.61 : 1
      if (
        f &&
        ((y = 0.28 * x(19, 7, s.hips.distanceTo(t.eye))),
        y < 0.02 || (!s.trail && !a.sweep && !s.dashing && !a.dashing))
      ) {
        a.clear()
        return
      }
      if ((a.capture(s, r, o), (d || l || c) && p.bladeShine)) {
        let m = d ? 0.84 : c && !l ? 0.72 : 0.55
        ;(t.line(s.base, s.tip, 0.061, P, m, u.beam), t.flare(s.tip, 0.085, 0.085, E, m))
      }
      if (!(a.size < 2))
        return (
          a.sweep > 0 && this.blade(t, a, h, f, y),
          (a.dashing || r - a.stopped < 0.28) &&
            (this.wake(t, a, r, f, h, y), d && !e && a.dashing && (this.until = r + 0.22)),
          a
        )
    }
    blade(t, s, r, o, e) {
      let n = s.get(0),
        i = r ? 0.17 : 0.132,
        a = 1
      for (; a < s.size - 1 && n.time - s.get(a).time < i;) a++
      let d = s.sweep * e * x(0.1, 0.87, n.tip.distanceTo(s.get(a).tip))
      if (d < 0.005) return
      let [h, c, l, p, f, y] = this.tmp,
        m = r ? G : P,
        M = r ? this.bossBrush : u.blade,
        g = r ? 1.32 : 1.17
      ;(h.copy(n.base), c.lerpVectors(h, n.tip, g))
      let z = 0
      for (let w = 1; w <= a; w++) {
        let j = s.get(w - 2),
          B = s.get(w - 1),
          v = s.get(w),
          I = s.get(w + 1),
          F = o ? 1 : Math.max(1, Math.min(5, Math.ceil((B.time - v.time) * 160)))
        for (let q = 1; q <= F; q++) {
          let X = q / F,
            O = (n.time - B.time + (B.time - v.time) * X) / i
          if (
            (Qt(l, j.base, B.base, v.base, I.base, X),
            Qt(p, j.tip, B.tip, v.tip, I.tip, X),
            p.lerp(l, 1 - g),
            t.quad(h, l, p, c, m, (r ? 2.7 : 3.05) * d, M, z, O),
            !o)
          ) {
            let _ = (1 - z) * d
            ;(f.lerpVectors(h, c, 0.876),
              y.lerpVectors(l, p, 0.876),
              t.line(f, y, 0.009 + 0.014 * _, r ? G : E, _ * 3, u.beam),
              t.line(c, p, 0.009, m, _ * 1.65, u.beam),
              q === 1 && t.flare(p, 0.044, 0.044, m, _ * 2.2))
          }
          if (O >= 1) return
          ;(h.copy(l), c.copy(p), (z = O))
        }
      }
    }
    wake(t, s, r, o, e, n) {
      let i = s.dashing ? r : s.stopped,
        a = Wt((r - i) / 0.28),
        d = Math.max(s.launch, s.get(s.size - 1).time, i - 0.305),
        h = d + (i - d) * a ** 1.38
      if (i - h < 0.004) return
      let [c, l, p, f, y, m, M, g] = this.tmp,
        z = o ? 4 : 24,
        w = 0
      for (let v = 0; v <= z; v++) {
        let I = i + ((h - i) * v) / z
        for (; w < s.size - 2 && s.get(w + 1).time > I;) w++
        let F = s.get(w),
          q = s.get(w + 1),
          X = Wt((F.time - I) / Math.max(1e-4, F.time - q.time))
        this.points[v].lerpVectors(F.mid, q.mid, X)
      }
      c.subVectors(this.points[0], this.points[z])
      let j = x(0.13, 1.7, c.length())
      if (j < 0.008) return
      let B = n * j * (1 - a) ** 1.45
      ;(p.set(-c.z, 0, c.x).normalize(), p.lengthSq() < 0.1 && p.set(1, 0, 0))
      for (let v = 0; v < (o ? 1 : n < 0.9 ? 2 : Nt.length); v++) {
        let [I, F, q, X] = Nt[v]
        for (let O = 0; O <= z; O++) {
          let _ = O / z,
            at = _ * 4.7 + X - (r - s.launch) * 4.2,
            pt = Math.sin(Math.PI * _) * j,
            rt = 0.71 + 0.57 * x(0, 0.66, _),
            Vt = this.spine[O].copy(this.points[O]).addScaledVector(p, F * rt + pt * Math.sin(at) * 0.154)
          Vt.y += I * rt + pt * (0.082 + 0.153 * Math.cos(at))
        }
        for (let O = 0; O <= z; O++) {
          let _ = O / z,
            at = this.spine[O]
          c.subVectors(this.spine[Math.min(z, O + 1)], this.spine[Math.max(0, O - 1)])
          let pt = Math.sin(Math.min(1, _ * 5) * Math.PI * 0.5) * (1 - _) ** 0.72
          ;(l.crossVectors(c, g.subVectors(t.eye, at)).setLength(q * 1.85 * pt),
            m.subVectors(at, l),
            M.addVectors(at, l),
            O && t.quad(f, m, M, y, e ? G : P, B * (1.1 - 0.78 * _), u.jet, _ - 1 / z, _),
            f.copy(m),
            y.copy(M))
        }
      }
      if (!o) {
        c.subVectors(this.points[0], this.points[z]).normalize()
        for (let v = 0; v < 53; v++) {
          let I = v * 37,
            F = (V(I) + r * 1.97) % 1,
            q = V(I + 1) * H,
            X = (0.28 + 0.57 * V(I + 2)) * (0.68 + F * 0.77),
            O = Math.floor(F * z)
          ;(m.lerpVectors(this.points[O], this.points[O + 1], F * z - O).addScaledVector(p, Math.cos(q) * X),
            (m.y += Math.sin(q) * X),
            M.copy(m).addScaledVector(c, -0.08 - V(I + 3) ** 2 * 0.89),
            t.line(m, M, 0.011, e ? G : E, B * 3.5 * Math.sin(F * Math.PI)))
        }
      }
    }
    wind(t, s, r, o) {
      if (s >= this.until) return
      let [e, n, i, a] = this.tmp,
        d = x(0, 0.22, this.until - s)
      for (let h = 0; h < 94; h++) {
        let c = h * 17,
          l = V(c) * H,
          p = (V(c + 1) + s * (1.87 + V(c + 2))) % 1,
          f = 0.68 + p * 0.51,
          y = f + 0.06 + V(c + 3) * 0.35,
          m = Math.cos(l),
          M = Math.sin(l),
          g = 68e-5 + 0.00137 * V(c + 4)
        ;(e.set(f * m - (M * g) / r, f * M + m * g, 0),
          n.set(y * m - (M * g) / r, y * M + m * g, 0),
          i.set(y * m + (M * g) / r, y * M - m * g, 0),
          a.set(f * m + (M * g) / r, f * M - m * g, 0),
          t.quad(e, n, i, a, o ? L : h % 3 === 0 ? E : P, d * 0.93 * Math.sin(p * Math.PI), u.speed))
      }
    }
  }
var hs = [0.39, 0.171, 0.08],
  ls = [0.4, 0.31, 0.2],
  Et = {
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
    constructor(t) {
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
    spawn(t, s, r, o, e, n) {
      let i = s === 'dash',
        a = Object.hasOwn(Et, s),
        d = n?.yaw || 0,
        h = Math.sin(d),
        c = Math.cos(d)
      for (let l = 0; l < e && this.count < this.pool.length; l++) {
        let p = this.pool[this.count++],
          f = ++this.serial * 31,
          y = H * V(f)
        p.dust = a && l % 8 === 0
        let m = (2.5 + V(f + 2) ** 2 * 13) * Math.sqrt(o),
          M = a ? V(f + 3) * 0.81 : V(f + 3) * 1.55 - 0.62,
          g = m * (1 - Math.abs(M) * 0.55)
        if ((p.p.copy(t), i && l % 2 === 1)) {
          let z = Math.sin(y),
            w = Math.cos(y),
            j = 1.4 + V(f + 4) * 3.8
          ;((p.p.x += 0.27 * z * c),
            (p.p.z -= 0.27 * z * h),
            (p.p.y += 0.88 + w * 0.23),
            p.v.set(-m * h + z * j * c, w * j, -m * c - z * j * h))
        } else p.v.set(g * Math.cos(y), M * m, g * Math.sin(y))
        ;((p.age = 0),
          (p.life = (0.25 + 0.75 * V(f + 1)) * (i ? 0.47 : a ? 1.02 : 0.64) * Math.min(1.3, Math.sqrt(o))),
          (p.heat = (0.3 + V(f + 5)) * Math.min(o * 1.8, 1)),
          (p.tint = r === P ? (l % 4 === 0 ? E : P) : r === G ? (l % 5 === 0 ? P : G) : r),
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
    draw(t, s) {
      let r = Math.exp(-s * 2.22)
      for (let o = 0; o < this.count; o++) {
        let e = this.pool[o],
          { p: n, v: i, tint: a, radius: d, dust: h, heat: c } = e
        e.age += s
        let l = 1 - e.age / e.life
        if (l <= 0) {
          ;((this.pool[o--] = this.pool[--this.count]), (this.pool[this.count] = e))
          continue
        }
        if ((n.addScaledVector(i, (1 - r) / 2.22), i.multiplyScalar(r), h)) {
          let f = d * (1 + 2 * (1 - l))
          t.flare(n, f, f * 0.54, a, 0.44 * l * c, u.dust)
          continue
        }
        ;((i.y -= s * 11),
          n.y < 0.019 && ((n.y = 0.019), (i.y = Math.abs(i.y) * 0.29), (i.x *= 0.77), (i.z *= 0.77)))
        let p = (2 + 7 * l) * c * l
        ;(this.tail.copy(n).addScaledVector(i, e.smear),
          t.line(n, this.tail, d * (0.5 + 0.82 * l), a, p),
          d > 0.012 && t.flare(n, 0.047, 0.042, a, p * 0.17))
      }
    }
  },
  ut = class {
    constructor() {
      ;((this.p = S()), (this.ground = S()), (this.duration = 0), (this.age = 0))
    }
    start(t, s, r, o, e) {
      ;(this.p.set(t.x, t.y, t.z), this.ground.set(t.x, 0.035, t.z))
      let n = Et[s]
      return (
        (this.radius = t.radius ?? n?.radius ?? 0),
        (this.duration = e ? 0.12 : Math.max(0.04, t.duration ?? n?.lifetime ?? 0.25)),
        (this.tint = r),
        (this.power = o),
        (this.kind = s),
        (this.age = 0),
        this
      )
    }
    draw(t, s) {
      let { p: r, tint: o, ground: e, power: n, kind: i, age: a, radius: d } = this
      if (a >= this.duration) return
      let h = a / this.duration
      if (((this.age += s), i === 'warn')) {
        t.disc(e, d / 0.988, o, 0.81 + h * 0.52, u.warning, h)
        return
      }
      let c = 1 - h,
        l = n * Math.exp(-a * 16) * x(0, 0.2, c),
        p = Math.min(1.7, n)
      if (
        (i !== 'dash' &&
          l > 0.004 &&
          (t.flare(r, 1.55 * p, 0.92 * p, o, l * 0.86),
          t.flare(r, 0.65 * p, 0.49 * p, o, l * 6),
          t.flare(r, 2.25 * p, 0.033 + 0.017 * l, o, l * 4),
          i === 'parry' && t.flare(r, 0.03, 1.7, o, l * 2.86)),
        d > 0 && Et[i])
      ) {
        let f = 0.08 + d * (1 - c ** 2.25)
        ;(t.disc(e, f, o, 1.35 * c ** 1.8 * n),
          i !== 'dash' &&
            (t.disc(e, f * 0.68, o, 0.56 * c ** 2 * n), t.flare(r, f * 0.65, 0.072, o, c ** 3 * n * 0.7)))
      }
    }
  }
var mt = [1, 0.038, 0.006],
  jt = [1, 0.32, 0.035],
  wt = [0.052, 1.25, 0.39],
  Ft = [0.55, 1, 0.86]
function Ut(b, t) {
  let { x: s, z: r, radius: o } = b,
    e = s * t.x + r * t.z
  return Math.sqrt(e * e + o * o - s * s - r * r) - e
}
function ds({ a: b, b: t, center: s, fx: r }, { heroX: o, heroZ: e, inner: n }, i, a, d) {
  let h = (s.x - o) / i,
    c = (s.z - e) / i
  for (let l = 0.98; l < i - n; l += 1.06) {
    let p = d ? 1 : 0.78 + 0.27 * Math.cos(3 * l - a * 22)
    b.set(o + h * l, 0.105, e + c * l)
    for (let f of [-1, 1])
      (t.set(b.x - 0.34 * h + f * 0.28 * c, b.y, b.z - 0.34 * c - f * 0.28 * h),
        r.line(b, t, 0.106, wt, p * 2.5, u.beam),
        r.line(b, t, 0.035, Ft, p * 1.5, u.beam))
  }
}
function Zt(b, t, s, r, o) {
  let { fx: e, a: n, b: i, c: a, d, center: h, rim: c } = b,
    { inner: l, heroX: p, heroZ: f } = t,
    y = Math.hypot(p - h.x, f - h.z),
    m = y <= l,
    M = c.at(-1)
  ;(n.copy(h).addScaledVector(M, l), d.copy(h).addScaledVector(M, Ut(t, M)))
  for (let g of c)
    (i.copy(h).addScaledVector(g, l),
      a.copy(h).addScaledVector(g, Ut(t, g)),
      e.quad(n, i, a, d, mt, 0.67 * r, u.beam),
      n.lerp(d, 1 - s),
      i.lerp(a, 1 - s),
      e.line(n, i, 0.086, jt, 2.4 * r, u.beam),
      n.copy(h).addScaledVector(g, l),
      d.copy(a))
  if (!(s >= 1)) {
    ;(b.band(l - 0.12, l, wt, 3.8),
      b.band(l - 0.32, l - 0.28, Ft, 2.3),
      e.disc(h, l, wt, m ? 1.22 : 0.74, u.seal))
    for (let g = 0; g < 12; g++) {
      let z = c[Math.floor((g * c.length) / 12)]
      ;(n.copy(h).addScaledVector(z, l - 0.08),
        i.copy(n),
        (i.y = m ? 0.56 : 1.45 + (o ? 0 : 0.34 * Math.sin(10 * s + g))),
        e.line(n, i, 0.14, wt, 1.5, u.shaft, 0, 1))
    }
    m ||
      (i.copy(h),
      (i.y = 4),
      e.line(h, i, 0.5, wt, 1, u.shaft, 0, 1),
      e.line(h, i, 0.05, Ft, 1.55, u.shaft, 0, 1),
      ds(b, t, y, s, o))
  }
}
function Ht({ fx: b, a: t, b: s }, r, o, e) {
  ;(s.copy(t), (s.y = 1.08 + 0.4 * r), b.line(t, s, 0.065, e, o * 1.5, u.shaft, 0, 1))
}
function ps(b, t, s, r, o, e) {
  let { fx: n, a: i, b: a, c: d, center: h } = b,
    { radius: c, yaw: l, length: p, id: f } = t,
    y = Math.sin(l),
    m = Math.cos(l),
    M = Math.ceil(p * 1.4),
    g = s === 1,
    z = o * (g ? 1 : 0.18 + 0.4 * s)
  if (!g)
    for (let w = 1; w < p; w += 2.7)
      (i.set(h.x + y * w + m * c, h.y, h.z + m * w - y * c),
        Ht(b, s, o, mt),
        (i.x -= 2 * m * c),
        (i.z += 2 * y * c),
        Ht(b, s, o, mt))
  i.copy(h)
  for (let w = 1; w <= M; w++) {
    let j = f * 101 + w,
      B = (V(j) - 0.5) * c * 0.77,
      v = (p * w) / M
    ;(a.set(h.x + y * v + m * B, h.y + 0.01, h.z + m * v - y * B),
      n.line(i, a, 0.14, mt, z * 1.25, u.beam),
      n.line(i, a, 0.031, jt, z * 2.4, u.beam),
      g &&
        !e &&
        (d.copy(a),
        (d.y += (0.95 + 1.64 * V(j + 42)) * (0.82 + r)),
        n.line(a, d, 0.38, G, z * 0.85, u.shaft, 0, 1),
        n.line(a, d, 0.073, P, z * 1.55, u.shaft, 0, 1)),
      i.copy(a))
  }
}
function fs(b, t, s, r, o, e) {
  let { fx: n, a: i, b: a, center: d, rim: h } = b,
    c = t.lock === void 0 || t.clock >= t.lock,
    l = t.baited ? E : mt,
    p = c ? o * 1.1 : o * 0.55
  if ((n.disc(d, t.radius * 0.83, l, p, u.seal, e || c ? 0 : s * 1.8), t.type === 'vent' && s < 1)) {
    let f = t.baited ? 0.48 : 0.32
    ;(i.copy(d),
      (i.y = 0.33 + 5.1 * (1 - s * s)),
      a.copy(i),
      (a.y += 1.2),
      n.flare(i, f, f, l, p * 2.25, u.star),
      n.line(i, a, 0.29, jt, p * 1.15, u.shaft, 0, 1),
      n.line(d, i, 0.026, l, p, u.beam))
  }
  for (let f = 0; f < 16; f++) {
    let y = h[f * 4]
    ;(i.copy(d).addScaledVector(y, t.radius * (c ? 0.82 : 0.91)),
      a.copy(d).addScaledVector(y, t.radius * 0.99),
      n.line(i, a, 0.042, l, p * 2.15, u.beam),
      !(s < 1 || e) &&
        ((a.y += (1 + 2.7 * V(f + t.id)) * (0.85 + r)), n.line(i, a, 0.32, jt, o * 0.86, u.shaft, 0, 1)))
  }
}
function us(b, t, s, r, o) {
  let { fx: e, a: n, b: i, center: a, rim: d } = b
  for (let h = 0; h < 32; h++) {
    let c = d[h * 2],
      l = 0.8 + V(h) * (t.radius - t.inner - 1)
    ;(n.copy(a).addScaledVector(c, t.inner + l),
      i.copy(n),
      (i.y += (0.25 + 1.04 * s) * (0.63 + V(h + 91))),
      e.line(n, i, o ? 0.24 : 0.46, G, r * 0.6, u.shaft, 0, 1))
  }
}
function $t(b, t, s, r, o, e) {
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
var yt = [0.035, 0.69, 1],
  dt = [0.53, 0.084, 1],
  ms = [0.052, 1.25, 0.39],
  et = [1, 0.022, 0.016],
  Lt = [1, 0.045, 0.16],
  ys = [1, 0.18, 0.018],
  ht = [1, 0.72, 0.058],
  lt = 0.047,
  qt = class {
    constructor(t) {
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
            let o = (r * H) / 64
            return S().set(Math.sin(o), 0, Math.cos(o))
          },
        )))
    }
    draw(t, s, r) {
      let { start: o, impact: e, end: n, type: i, x: a, z: d } = t
      if (((s = t.clock ?? s), s < o || s >= n)) return
      this.center.set(a, lt, d)
      let h = s < e ? (s - o) / (e - o) : 1,
        c = s < e ? 0 : (s - e) / (n - e),
        l = (0.72 + 0.66 * h ** 2) * (1 - c) ** 2
      if (t.key === 'refuge') return Zt(this, t, h, l, r)
      if (i === 'wave') this.wave(t, h, c, r)
      else if (i === 'nova') this.nova(t, h, c, l, r)
      else if (i === 'lane') this.lane(t, h, l)
      else {
        this.circle(t, h, c, l, r)
        let p = t.parry ?? ft.hard
        i === 'counter' && s >= e - p && s < e && this.parryFlare((e - s) / p, r)
      }
      t.volcanic && $t(this, t, h, c, l, r)
    }
    band(t, s, r, o) {
      let { fx: e, center: n, rim: i, a, b: d, c: h, d: c } = this
      ;(a.copy(n).addScaledVector(i.at(-1), t), c.copy(n).addScaledVector(i.at(-1), s))
      for (let l of i)
        (d.copy(n).addScaledVector(l, t),
          h.copy(n).addScaledVector(l, s),
          e.quad(a, d, h, c, r, o, u.beam),
          a.copy(d),
          c.copy(h))
    }
    wave({ radius: t }, s, r, o) {
      let { fx: e, center: n, a: i, b: a } = this,
        d = s < 1,
        h = d ? 1.8 : t * r
      if (d) e.disc(n, h / 0.988, yt, 0.51 + 0.3 * s, u.warning, s)
      else if (
        (this.band(Math.max(0, h - 0.19), h + 0.19, yt, 3.3),
        this.band(Math.max(0, h - 0.93), h + 0.03, yt, 0.88),
        e.flare(n, 1.32, 0.73, yt, 1.95 * x(0.16, 0, r)),
        h < 0.84)
      )
        return
      let c = o ? 0 : (d ? s : r) * 0.52
      for (let l = 0; l < 32; l++) {
        let p = l % 4 === 0 ? 1 : l % 2 === 0 ? x(2.8, 3.8, h) : x(6, 8, h)
        if (p) {
          ;(i.copy(n).addScaledVector(this.rim[l * 2], h), (i.y = 0.31 + c))
          for (let f = 0; f < 2; f++)
            (a.copy(i).addScaledVector(e.right, -0.165),
              (a.y -= 0.143),
              e.line(i, a, 0.047, yt, 2.9 * p, u.beam),
              a.addScaledVector(e.right, 0.33),
              e.line(i, a, 0.047, yt, 2.9 * p, u.beam),
              (i.y += 0.194))
        }
      }
    }
    nova({ inner: t, radius: s, volcanic: r }, o, e, n, i) {
      let { fx: a, center: d, a: h, b: c } = this,
        l = t + (s - t) * (1 - o),
        p = r && o < 1,
        f = p ? ms : dt
      ;(this.band(t, s, dt, 0.42 * n),
        this.band(t, Math.min(s, t + 6), dt, 0.35 * n),
        p ? this.band(t - 0.16, t, f, 2.6 * n) : this.band(t - 0.08, t + 0.08, dt, 3.2 * n),
        this.band(s - 0.12, s + 0.12, dt, 2.4 * n),
        this.band(l - 0.17, l + 0.17, dt, 1.64 * n))
      for (let y = 0; y < 16; y++) {
        let m = this.rim[y * 4]
        ;(h.copy(d).addScaledVector(m, p ? t - 0.68 : t + 0.15),
          o < 1
            ? (c.copy(h).addScaledVector(m, 0.5),
              (c.x += m.z * 0.29),
              (c.z -= m.x * 0.29),
              a.line(h, c, 0.048, f, 1.82 * n, u.beam),
              (c.x -= m.z * 0.58),
              (c.z += m.x * 0.58),
              a.line(h, c, 0.048, f, 1.82 * n, u.beam))
            : i ||
              (c.copy(h).addScaledVector(m, 0.64),
              (c.y += (0.45 + 2.25 * e) * (1 + V(y))),
              a.line(h, c, 0.26, dt, n, u.shaft, 0, 1)))
      }
    }
    lane({ radius: t, length: s, yaw: r }, o, e) {
      let { fx: n, center: i, a, b: d, c: h, d: c } = this,
        l = Math.sin(r),
        p = Math.cos(r)
      if (
        (a.set(i.x - p * t, lt, i.z + l * t),
        d.set(a.x + l * s, lt, a.z + p * s),
        c.set(i.x + p * t, lt, i.z - l * t),
        h.set(c.x + l * s, lt, c.z + p * s),
        n.quad(a, d, h, c, et, 0.51 * e, u.beam),
        n.line(a, d, 0.078, et, 2.5 * e, u.beam),
        n.line(c, h, 0.078, et, 2.5 * e, u.beam),
        n.line(a, c, 0.065, et, 1.5 * e, u.beam),
        n.line(d, h, 0.065, et, 1.5 * e, u.beam),
        o === 1)
      ) {
        ;(a.set(i.x + l * s, lt, i.z + p * s), n.line(i, a, t * 0.55, et, e, u.jet))
        return
      }
      ;(a.lerp(d, o), c.lerp(h, o), n.line(a, c, 0.09, et, 2.1 * e, u.beam))
      for (let f = 1; f < s; f += 1.65)
        (a.set(i.x + l * f, lt, i.z + p * f),
          d.set(a.x - l * 0.52 - p * t * 0.6, lt, a.z - p * 0.52 + l * t * 0.6),
          n.line(a, d, 0.065, et, e * 1.48, u.beam),
          (d.x += p * t * 1.2),
          (d.z -= l * t * 1.2),
          n.line(a, d, 0.065, et, e * 1.48, u.beam))
    }
    parryFlare(t, s) {
      let { fx: r, center: o, a: e, b: n, c: i, d: a } = this,
        d = s ? 0 : t ** 4
      ;(e.subVectors(r.eye, o),
        (e.y = 0),
        e.setLength(1.04).add(o),
        (e.y = 1.95),
        r.flare(e, 0.48, 0.48, ht, 0.47 + d),
        r.flare(e, 0.61 + d * 0.58, 0.031, ht, 2.9),
        r.flare(e, 0.041, 0.26, ht, 3.2),
        n.copy(e).addScaledVector(r.up, 0.24),
        i.copy(e).addScaledVector(r.right, 0.18),
        a.copy(e).addScaledVector(r.up, -0.24))
      for (let h = 0; h < 2; h++)
        (r.line(n, i, 0.036, ht, 3.6, u.beam),
          r.line(i, a, 0.036, ht, 3.6, u.beam),
          i.addScaledVector(r.right, -0.36))
    }
    circle({ type: t, radius: s, volcanic: r }, o, e, n, i) {
      let { fx: a, center: d, a: h, b: c } = this,
        l = t === 'brand' || t === 'vent',
        p = t === 'counter',
        f = p ? ht : l ? Lt : ys
      if ((a.disc(d, s / 0.988, f, n, u.warning, p ? 1 - o : o), p)) {
        let y = s * (1 - o)
        for (let m = 0; m < 4; m++) {
          let M = this.rim[m * 16]
          ;(h.copy(d).addScaledVector(M, y),
            c.copy(h).addScaledVector(M, 0.32),
            a.line(h, c, 0.05, ht, n * 2.7, u.beam),
            a.flare(h, 0.105, 0.105, ht, n * 1.82))
        }
      }
      if (l && !r) {
        for (let y = 0; y < 4; y++)
          (h.copy(d).addScaledVector(this.rim[y * 16], s * 0.76),
            c.copy(d).addScaledVector(this.rim[(y * 16 + 16) % 64], s * 0.76),
            a.line(h, c, 0.041, Lt, 1.48 * n, u.beam))
        ;(h.copy(d),
          (h.y += o < 1 ? 0.18 + 0.68 * o : 3.54 + (i ? 0 : e * 2)),
          a.line(d, h, o < 1 ? 0.15 : 0.81, Lt, n * 1.36, u.shaft, 0, 1))
      }
      o === 1 && (a.flare(d, s * 0.75, 0.42, f, 1.26 * n), a.disc(d, s / 0.94, f, n))
    }
  }
var gs = [0.62, 0.19, 1],
  bs = [1, 0.08, 0.54],
  Ms = [1, 0.52, 0.07],
  ws = [1, 0.87, 0.79]
function zt(b) {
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
  open(t, s) {
    ;((this.start = s), (this.count = t), (this.tint = zt(t)))
  }
  draw(t, s, r, o) {
    let e = r - this.start
    if (e >= 0.54 || !this.count) return
    let n = o ? 1 : x(-0.035, 0.118, e),
      i = x(0.16, 0.54, e),
      a = (1 - i) * n * (o ? 0.37 : 1),
      { side: d, lean: h, root: c, edge: l, a: p, b: f, c: y, d: m, tint: M } = this,
      g = this.count + 3,
      z = (1.38 + this.count * 0.13) * n,
      w = Math.cos(s.yaw),
      j = -Math.sin(s.yaw)
    h.set(j, 0, -w)
    for (let B = -1; B <= 1; B += 2) {
      ;(d.set(B * w, 0, B * j), c.copy(s.chest).addScaledVector(d, 0.18).addScaledVector(h, 0.12))
      for (let v = 0; v < g; v++) {
        let I = v / (g - 1),
          F = 0.9 - I * 1.33 + 0.28 * i,
          q = z * (1.04 - I * I * 0.45)
        ;(l
          .copy(c)
          .addScaledVector(d, q)
          .addScaledVector(h, 0.38 + I * 0.44),
          (l.y += F * z))
        let X = (0.075 + 0.067 * (1 - I)) * n
        ;(p.lerpVectors(c, l, 0.15 + i * 0.48),
          f.lerpVectors(c, l, 0.58 + i * 0.25),
          (f.y -= 0.26 * n * (1 - i)),
          y.copy(f),
          m.copy(f),
          (y.y += X),
          (m.y -= X),
          t.quad(p, y, m, p, M, a * 0.4, u.jet, 0, 0.5),
          t.quad(y, l, l, m, M, a * 0.62, u.jet, 0.5, 1),
          t.line(f, l, 0.014, ws, a * 1.45, u.beam),
          t.flare(l, 0.14, 0.17, M, a * 1.42, u.star))
      }
    }
  }
}
function ts(b, t, s, r, o, e) {
  let n = zt(s),
    i = 6 + s * 3,
    a = (1 - r ** 3) * (1.55 + s * 0.19),
    d = 1.75 * r
  ;(b.flare(t, 0.8 + a, 0.08, n, d), b.flare(t, 0.66 * a, 0.66 * a, n, d, u.seal, r))
  for (let h = 0; h < i; h++) {
    let c = (h * H) / i,
      l = a * (0.46 + V(h + 41) * 0.71)
    ;(o
      .copy(t)
      .addScaledVector(b.right, Math.cos(c) * l)
      .addScaledVector(b.up, Math.sin(c) * l),
      (o.z += (V(h) - 0.5) * l),
      e.lerpVectors(t, o, 0.1 + 0.76 * (1 - r)),
      b.line(e, o, 0.042, n, d * 2.2),
      b.flare(o, 0.145, 0.135, n, d * 0.77, u.star))
  }
}
var C = [0.025, 0.86, 1],
  nt = [0.023, 0.22, 1],
  st = [0.43, 0.082, 1],
  Pt = [0.69, 0.95, 1],
  zs = {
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
  ss = {
    attack: [C, 0.37, 15],
    arc: [nt, 0.46, 21],
    sky: [C, 0.5, 25],
    counter: [st, 0.66, 32],
    ult: [L, 0.5, 21],
    finisher: [L, 0.72, 39],
  },
  Vs = [2, 3, 4].map((b) => [zt(b), 0.8, 54]),
  is = 5.55,
  ns = (b) => 1.55 * (1 + x(0.76, 1.39, b)) * x(-0.03, 0.19, b),
  Rt = class {
    constructor() {
      ;((this.start = S()), (this.end = S()), (this.bend = S()), (this.until = -1))
    }
    launch(t, s, r) {
      let { actor: o, skill: e, hand: n, finisher: i, index: a } = t,
        d = r ?? (n === 'left' ? o.leftTip : o.rightTip)
      ;(d ? this.start.copy(d) : this.start.set(o.x, o.y + 1.35, o.z),
        this.end.set(t.x, t.y, t.z),
        (this.impact = t.impactScale !== 0),
        (this.duration = i ? 0.22 : e === 'attack' ? 0.123 : 0.163),
        (this.until = s + this.duration),
        (this.strength = i ? 1.43 : 1),
        (this.chain = t.count ?? 1),
        (this.linkedFinish = this.chain > 1 && i && (e !== 'ult' || a === 17)),
        (this.sky = e === 'sky'),
        (this.seed = a ?? 0))
      let h = n === 'left' || t.crown >= 6 ? -1 : 1,
        c = e === 'arc' || e === 'ult'
      this.tint = this.chain > 1 ? zt(this.chain) : e === 'counter' ? st : h < 0 ? C : nt
      let l = c ? 0.48 + V(this.seed) * 0.82 : this.sky ? 0.54 : 0,
        p = Math.min(1, this.start.distanceTo(this.end) * 0.25)
      ;(this.bend.set(this.end.z - this.start.z, 0, this.start.x - this.end.x).setLength(h * p * l),
        (this.bend.y = p * (this.sky ? 1.55 : c ? V(this.seed + 32) - 0.16 : 0)))
    }
    point(t, s) {
      return t.lerpVectors(this.start, this.end, s).addScaledVector(this.bend, 4 * s * (1 - s))
    }
    draw(t, s, r, o, e) {
      if (s >= this.until) return
      let n = (this.until - s) / this.duration,
        { tint: i, start: a, end: d, strength: h } = this,
        c = h * (e ? 0.57 : 1),
        l = n ** 4 * c
      ;(t.flare(a, 0.55, 0.41, i, l * 2.6, u.star),
        t.flare(a, 0.35, 0.33, C, l * 0.85),
        this.impact && t.flare(d, 0.6 * c, 0.74 * c, L, 1.9 * n ** 2, u.star))
      let p = c * n * n,
        f = this.bend.lengthSq() > 0 ? 9 : 1,
        y = (1 - n) ** 2
      this.point(r, y)
      for (let m = 1; m <= f; m++) {
        let M = y + (1 - y) * (m / f)
        this.point(o, M)
        let g = (0.74 + M * 0.46) * h
        ;(t.line(r, o, g * 0.11, i, p * 1.85, u.beam),
          t.line(r, o, g * 0.021, Pt, p * 4.6, u.beam),
          r.copy(o))
      }
      if (!e) {
        this.impact && this.linkedFinish && ts(t, d, this.chain, n, r, o)
        for (let m = 0; m < 8; m++) {
          let M = V(this.seed * 47 + m) * (1 - y) + y,
            g = Math.sin(m * 28 + n * 3) * (0.18 - 0.105 * n)
          ;(this.point(r, M).addScaledVector(t.right, g),
            this.point(o, Math.max(0, M - 0.05)).addScaledVector(t.right, g),
            (r.y += Math.cos(m * 17) * 0.12),
            (o.y += Math.cos(m * 17) * 0.12),
            t.line(r, o, 0.015, C, p * 4))
        }
        if (!(!this.sky || !this.impact))
          for (let m = 0; m < 4; m++) {
            let M = this.seed * 4 + m,
              g = M * 2.4,
              z = 0.49 + V(M) * 0.88,
              w = Math.max(0, n - 0.6 - m * 0.105)
            ;(r.set(d.x + z * Math.cos(g), 0.07 + w * 8, d.z + z * Math.sin(g)),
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
        () => new Rt(),
      )),
        (this.wings = new At()),
        (this.center = S()),
        (this.mirror = S()),
        (this.a = S()),
        (this.b = S()),
        this.clear())
    }
    clear() {
      ;((this.next = 0), this.wings.clear())
      for (let t of this.shots) t.until = -1
      ;((this.guard = this.parry = this.roll = this.charge = this.split = this.dive = this.finish = -10),
        (this.accent = C))
    }
    storming(t) {
      return t - this.charge < 1.9
    }
    trigger(t, s) {
      if (t.kind === 'bolt') {
        let r
        if (t.crown != null) {
          let o = this.angle + ((t.crown + 0.5) * H) / 12,
            e = ns(s - this.split)
          r = this.a.set(this.center.x + Math.cos(o) * e, is, this.center.z + Math.sin(o) * e)
        }
        return (
          this.shots[this.next++ % this.shots.length].launch(t, s, r),
          t.count > 1 && t.finisher
            ? Vs[Math.min(4, t.count) - 2]
            : (ss[t.finisher ? 'finisher' : t.skill] ?? ss.attack)
        )
      }
      return (
        t.kind === 'link' && this.wings.open(t.count, s),
        t.kind === 'charge' &&
          ((this.charge = s), (this.accent = this.wings.start === s ? this.wings.tint : C)),
        t.kind === 'guard' && ((this.guard = s), this.mirror.set(t.x, 1.08, t.z)),
        t.kind === 'parry' && (this.parry = s),
        t.kind === 'roll' && (this.roll = s),
        t.kind === 'dash' && (this.roll = -10),
        (t.kind === 'hurt' || t.kind === 'death') && this.wings.clear(),
        (t.kind === 'hurt' || t.kind === 'charge' || t.kind === 'death') && (this.guard = this.parry = -10),
        t.kind === 'split' &&
          ((this.split = s),
          this.center.set(t.x, 0.038, t.z),
          (this.angle = t.angle ?? 0),
          (this.radius = t.radius ?? 4.4)),
        t.kind === 'dive' && (this.dive = s),
        t.kind === 'finish' && (this.finish = s),
        zs[t.kind]
      )
    }
    draw(t, s, r, o = (s - this.guard) / ft.easy) {
      for (let e of this.shots) e.draw(t, s, this.a, this.b, r)
      ;(s - this.split < 2.36 && this.storm(t, s, r),
        (o < 1 || s - this.parry < 0.55) && this.decoy(t, s, r, o))
    }
    track(t, s, r, o) {
      let e = s.owner
      if (e.hp <= 0) return
      isHero(e) && this.wings.draw(t, e, r, o)
      let n = isHero(e) ? 1 : 0.67 * (e.opacity ?? 1),
        i = s.get(0)
      if (
        (this.glint(t, i.base, C, r, n, o),
        this.glint(t, i.tip, nt, r + 0.58, n, o),
        !s.dashing && r - s.stopped >= 0.24)
      )
        return
      let a = r - this.roll < 0.64,
        d = !o && !a && isHero(e) && !this.storming(r),
        h = Math.max(s.launch, r - 0.24),
        c = n * (o ? 0.44 : 1) * (s.dashing ? 1 : x(0.24, 0, r - s.stopped))
      for (let l = 1; l < s.size; l++) {
        let p = s.get(l)
        if (p.time < h) break
        let f = s.get(l - 1),
          y = c * x(0.24, 0, r - p.time),
          m = 0.04 + 0.075 * y
        ;(t.line(p.base, f.base, m, a ? st : C, y * 1.48, u.beam),
          t.line(p.tip, f.tip, m, a ? L : nt, y * 1.48, u.beam),
          t.line(p.base, f.base, 0.016, Pt, y * 1.65, u.beam),
          t.line(p.tip, f.tip, 0.016, Pt, y * 1.65, u.beam),
          d && this.skid(t, p.mid, f.mid, y))
      }
    }
    glint(t, s, r, o, e, n) {
      let i = e * (n ? 0.45 : 0.58 + 0.14 * Math.sin(o * 4.5))
      if ((t.flare(s, 0.16, 0.16, r, i), t.flare(s, 0.108, 0.113, L, i * 1.28, u.star), !n))
        for (let a = 0; a < 5; a++) {
          let d = (V(a) + o * 1.53) % 1,
            h = a * 14 + o * 3.15,
            c = d * 0.13 + 0.07
          ;(this.a.set(s.x + c * Math.sin(h), s.y + d * 0.34, s.z + c * Math.cos(h)),
            t.flare(this.a, 0.019, 0.029, r, Math.sin(d * Math.PI) * i * 1.74))
        }
    }
    skid(t, s, r, o) {
      let e = r.x - s.x,
        n = r.z - s.z,
        i = Math.hypot(e, n)
      if (i < 0.01) return
      let { a, b: d } = this
      for (let h = -1; h <= 1; h += 2) {
        let c = (h * (0.41 - o * 0.18)) / i
        ;(a.set(s.x + n * c, 0.04, s.z - e * c),
          d.set(r.x + n * c, 0.04, r.z - e * c),
          t.line(a, d, 0.12, nt, o * 1.25, u.beam),
          t.line(a, d, 0.025, C, o * 2.12, u.beam),
          (d.x += n * c * 0.62),
          (d.z -= e * c * 0.62),
          (d.y += 0.16 + 0.14 * Math.sin(s.x * 41 + s.z * 13)),
          t.line(a, d, 0.016, C, o * 2.5))
      }
    }
    decoy(t, s, r, o) {
      let { mirror: e, a: n, b: i } = this,
        a = s - this.guard,
        d = this.parry >= this.guard,
        h = d ? (s - this.parry) / 0.55 : o,
        c = x(0, 0.045, a) * x(1, 0.6, h),
        l = 1.06 * c + (d ? h * 0.75 : 0.06),
        p = r ? 0 : a * 1.8
      if ((d || t.flare(e, l, l, st, c * 1.2, u.seal, p), t.flare(e, 1, 1.2, st, c * 0.32), !r))
        for (let f = 0; f < 18; f++) {
          let y = (f * H) / 18 + p,
            m = d ? 1.9 * h * V(f) : 0.08 * Math.sin(f * 3 + p)
          ;(n.set(e.x + Math.cos(y) * l, 0.03 + m, e.z + Math.sin(y) * l),
            i.copy(n),
            (i.y += 0.4 + 1.18 * V(f + 31)),
            t.line(n, i, 0.084, st, 0.76 * c, u.shaft, 0, 1),
            t.flare(i, 0.1, 0.18, L, c, u.star))
        }
    }
    storm(t, s, r) {
      let { center: o, a: e, b: n, accent: i } = this,
        a = s - this.split,
        d = this.finish >= this.split ? s - this.finish : -1,
        h = this.dive >= this.split ? x(0, 0.22, s - this.dive) : 0,
        c = x(0.76, 1.39, a),
        l = x(-0.03, 0.19, a),
        p = l * x(0.58, 0, d) * (r ? 0.5 : 1),
        f = this.angle + (r ? 0 : a * 0.67 + 0.51 * c),
        y = this.radius * l
      t.disc(o, y * 1.14, nt, p * 1.48, u.seal, f)
      let m = ns(a) * (1 - h)
      if (
        (m > 0.1 &&
          (e.copy(o),
          (e.y = is - 4.3 * h),
          t.disc(e, m, i, p * (0.75 + c), u.seal, -f),
          t.flare(e, m * 0.86, 0.12, st, p * 1.15)),
        !r && d < 0)
      )
        for (let g = 0; g < 48; g++) {
          let z = (V(g + 18) + a * (0.92 + V(g) * 0.85)) % 1,
            w = f + (g * H) / 48 + 0.29 * z,
            j = (1.86 + V(g + 19) * 1.45) * l * (1 - h * 0.83)
          ;(e.set(o.x + j * Math.cos(w), 0.15 + 4.68 * (1 - z), o.z + j * Math.sin(w)),
            n.copy(e),
            (n.y += 0.15 + 1.04 * V(g + 66) * (0.48 + c)))
          let B = p * Math.sin(z * Math.PI)
          ;(t.line(e, n, 0.019, g % 3 ? i : st, B * 3.2, u.beam), t.flare(e, 0.082, 0.165, L, B, u.star))
        }
      if (d < 0) return
      let M = x(0.42, 0.015, d) * p
      if (
        (e.copy(o),
        (e.y = 9),
        t.line(o, e, 1.35, nt, M * 2.15, u.shaft, 0, 1),
        t.line(o, e, 0.28, Pt, M * 3.6, u.beam),
        t.flare(o, 5.3, 0.19, i, 4 * M),
        !r)
      )
        for (let g = 0; g < 36; g++) {
          let z = this.angle + (g * H) / 36,
            w = (1 - Math.exp(-d * 6)) * (3.4 + 3.4 * V(g + 26))
          ;(e.set(o.x + Math.cos(z) * w, 0.2 + V(g) * w * 0.58, o.z + Math.sin(z) * w),
            n.lerpVectors(o, e, 0.48 + d * 0.5),
            t.line(e, n, 0.035, g % 2 ? L : i, p * 3.6),
            t.flare(e, 0.17, 0.19, i, p, u.star))
        }
    }
  }
var Ss = [0.08, 0.33, 1],
  os = [0.76, 0.92, 1],
  Bt = class {
    center = S()
    a = S()
    b = S()
    start = -10
    begin(t, s) {
      ;((this.start = s), this.center.set(t.x, t.y + 0.065, t.z), (this.yaw = t.yaw), (this.style = t.style))
    }
    draw(t, s, r, o) {
      let e = (s - this.start) / 0.56
      if (e >= 1) return
      let { a: n, b: i, center: a, yaw: d, style: h } = this,
        c = x(0.98, 0.1, e) * (o ? 0.32 : 1),
        l = 0.2 + 1.18 * x(0, 0.57, e),
        p = h === 'paired',
        f = weaponLook(h).cold,
        y = f ? L : P
      if (
        (t.disc(a, l, y, 1.32 * c),
        t.flare(a, 1.55, 0.18, os, c * 1.8, u.star),
        p && t.disc(a, l * 0.8, L, 1.8 * c, u.seal, -e * 2),
        !(o || !r?.hips))
      )
        for (let m = -1; m <= 1; m += 2) {
          let M = p && m < 0 ? L : y,
            g = f ? 5 : p ? 3 : 2
          for (let z = 0; z < g; z++) {
            let w = (z + 1) / g
            for (let j = 0; j <= 14; j++) {
              let B = j / 14,
                v = e + (1 - e) * B,
                I = Math.sin(Math.PI * v),
                F = p ? v * H * 0.78 : f ? 0.15 : 0.65 * v,
                q = (0.12 + I * (f ? w * 0.86 : w * 1.19)) * m,
                X = f ? 0.6 * I : 0
              ;(i.lerpVectors(a, r.hips, v),
                (i.x += Math.cos(d + F) * q - Math.sin(d) * X),
                (i.z -= Math.sin(d + F) * q + Math.cos(d) * X),
                (i.y += I * (f ? -0.48 * w : w * 0.42)),
                j &&
                  (t.line(n, i, (0.036 + 0.082 * I) * w, f ? Ss : M, 1.76 * c, u.beam),
                  t.line(n, i, 0.018, m === 1 && !f ? E : os, 2.24 * c * I, u.beam)),
                n.copy(i))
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
  trigger(t, s) {
    ;((this.start = s),
      this.origin.set(t.x, t.y, t.z),
      (this.angle = t.actor.yaw),
      (this.first = weaponLook(t.weapon).warm ? P : L))
  }
  draw(t, s, r) {
    let o = (s - this.start) / 0.32
    if (o >= 1 || !r?.chest) return
    let { a: e, b: n, origin: i, angle: a, first: d } = this,
      h = x(0, 0.54, o),
      c = 1 - x(0.45, 1, o)
    for (let l = 0; l < 2; l++) {
      let p = l ? (d === P ? L : P) : d
      for (let f = 0; f <= 18; f++) {
        let y = f / 18,
          m = o * o + (1 - o * o) * y,
          M = a + H * (0.5 * l + 0.7 * m + o * 0.42),
          g = (0.79 + 0.26 * Math.sin(m * Math.PI)) * h
        ;(n.lerpVectors(i, r.chest, m),
          (n.x += Math.sin(M) * g),
          (n.z += Math.cos(M) * g),
          (n.y += (m - 0.5) * g * 1.55),
          f && (t.line(e, n, 0.11 * y, p, c * y * 2.1, u.beam), t.line(e, n, 0.02, E, y * c * 3.1, u.beam)),
          e.copy(n))
      }
      t.flare(n, 0.32, 0.22, p, c * 2, u.star)
    }
  }
}
var es = {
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
    split(t, s) {
      ;((this.start = s), (this.end = s + 1.83), this.center.set(t.x, 5.95, t.z))
      for (let r = 0; r < 3; r++) {
        let o = (t.angle ?? 0) + (r * H) / 3,
          e = t.radius ?? 3.3
        this.nodes[r].set(t.x + e * Math.cos(o), 0.043, t.z + e * Math.sin(o))
      }
    }
    draw(t, s) {
      let r = s - this.start,
        o = s - this.end
      if (o > 0.9) return
      let e = x(0, 0.17, r),
        n = x(0.9, 0.02, o),
        i = x(-0.04, 0.08, o) * x(0.64, 0.14, o),
        { a, b: d, c: h, center: c, nodes: l } = this
      for (let f = 0; f < 3; f++) {
        let y = l[f]
        if (
          (a.lerpVectors(y, l[(f + 1) % 3], e),
          t.line(y, a, 0.027, E, 4.7 * n, u.beam),
          t.line(y, a, 0.16, P, 1.45 * n, u.beam),
          t.flare(y, 0.42, 0.38, E, 3.4 * e * n),
          t.disc(y, 0.52 * e, P, n * 1.26),
          !!i)
        ) {
          ;(a.copy(y),
            (a.y += 0.13 + 7.6 * i),
            t.line(y, a, 0.087, E, 5 * i, u.beam),
            t.line(y, a, 0.73, P, 4.8 * i, u.shaft, 0, 1))
          for (let m = 0; m < 43; m++) {
            let M = m + f * 59,
              g = (V(M) + r * 1.03) % 1,
              z = 0.07 + V(M + 5) * 0.49,
              w = M * 157 + 5 * g
            ;(d.lerpVectors(y, a, g),
              (d.x += Math.cos(w) * z),
              (d.z += Math.sin(w) * z),
              h.copy(d),
              (h.y += 0.072 + V(M + 83) * 0.35),
              t.line(d, h, 0.011, E, (1 - g) * i * 4.5))
          }
        }
      }
      let p = x(-0.5, -0.23, o) * x(0.045, -0.222, o)
      if (p > 0) {
        t.disc(c, 2.84 * p, P, 1.58 * p)
        for (let f = 0; f < 36; f++) {
          let y = (H * f) / 36 + r * 0.59,
            m = p * Math.cos(y),
            M = p * Math.sin(y),
            g = f % 3 === 0 ? 3.19 : 2.82
          ;(a.set(c.x + m * 2.64, c.y, c.z + M * 2.64),
            d.set(c.x + m * g, c.y, c.z + M * g),
            t.line(a, d, 0.019, E, 3.4 * p, u.beam))
        }
      }
    }
  }
function yi(
  b,
  t,
  { impactScale: s = {}, weaponFX: r, bossFX: o, targetChest: e, transparentStage: n = !1 } = {},
) {
  let i = new Jt(b),
    a = o?.(b),
    d = new vt(a?.trailBrush),
    h = new qt(i),
    c = new Gt(),
    l = new Tt(),
    p = new Bt(),
    f = new It(),
    y = new Mt(1632),
    m = new Mt(210),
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
    w = new Dt(16758626, 0, 6.25, 2)
  ;((w.name = 'Impact'), n ? (i.mesh.material.premultipliedAlpha = !0) : b.add(w))
  let j = S(),
    B = S(),
    v = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    I = -10,
    F = 0,
    q = 0,
    X = 0,
    O = 0
  function _(k, Y, W) {
    let { kind: A, actor: R } = k,
      N = weaponLook(R?.visualWeapon ?? R?.weapon)
    if (
      (A === 'guard' && (I = q),
      (A === 'parry' || A === 'hurt' || A === 'charge' || A === 'death') && (I = -10),
      k.technique)
    ) {
      if (W || !k.impact || v?.matches) return
      let { kick: T, armored: K } = k.impact,
        Z = K ? E : N.cold ? L : P,
        Yt = 0.13 + 0.28 * T
      ;(j.set(k.x, Math.max(0.09, k.y), k.z),
        i.flare(j, Yt, Yt, Z, 0.7 + T),
        y.spawn(j, A, Z, 0.32 + 0.67 * T, 3 + Math.round(26 * T), R))
      return
    }
    if (
      ((A === 'cancel' || A === 'slam' || A === 'death') && (z.duration = 0), a?.trigger(k, q, w, v?.matches))
    )
      return
    if (A === 'warn') {
      ;((F = Y), z.start(k, A, G, 1, !1))
      return
    }
    if (
      (A === 'airjump' && p.begin(k, q),
      A === 'swap' && f.trigger(k, q),
      A === 'bolt' && k.weapon === 'gunner' && k.impact === null)
    ) {
      l.trigger(
        {
          ...k,
          impactScale: 0,
        },
        q,
      )
      return
    }
    let D = (N.bolts || (k.fusion && !k.hybrid) || A === 'bolt') && l.trigger(k, q)
    if (!D && !Object.hasOwn(es, A)) return
    if (R && isAlly(R)) {
      j.set(k.x, k.y, k.z)
      let T = j.distanceTo(i.eye)
      if (T > 16 || T < 1.1) return
      let K = 0.25 * x(16, 6, T) * x(1.1, 2.4, T),
        Z = g[O++ % g.length].start(k, A, P, K, !0)
      m.spawn(Z.p, A, P, K, 5, R)
      return
    }
    if (
      (A === 'split' && (!N.bolts || k.fusion) && c.split(k, q),
      A === 'finish' && !k.hybrid && (!N.bolts || k.fusion) && (c.end = q),
      W)
    )
      return
    let [J, Q, $] = D || es[A],
      U = (N.dense || R?.secondary || k.fusion) && v?.matches,
      ct = k.impactScale ?? s[A] ?? 1,
      it = Q * ct * (U ? 0.52 : 1),
      gt = M[X++ % M.length].start(k, A, J, it, !1)
    ;(y.spawn(gt.p, A, J, it, Math.floor($ * ct * (U ? 0.16 : 1)), R),
      A !== 'dash' &&
        (w.position.copy(gt.p),
        (w.position.y = Math.max(0.67, w.position.y)),
        w.color.setRGB(J[0], J[1], J[2]),
        (w.intensity = Math.min(58, it ** 2 * 24))))
  }
  function at(k) {
    if (!k.tip || !k.chest || k.hp <= 0) return
    let Y = 0.55 + 0.5 * (k.trail || 0)
    i.flare(k.tip, 0.89, 0.79, G, 0.157 * Y)
    for (let W = 0; W < 86; W++) {
      let A = (V(W * 37) + q * 0.82) % 1,
        R = (W % 3 === 0 ? 0.29 : 0.58) + A * 0.36
      ;(j.copy(W % 3 === 0 ? k.tip : k.chest),
        (j.x += Math.cos(W * 73 + A) * R - 0.21 * A),
        (j.z += Math.sin(W * 73 + A) * R),
        (j.y += A * 1.56 - 0.16),
        B.copy(j),
        (B.y += 0.016 + V(W * 19) * 0.033),
        i.line(j, B, 0.006 + V(W * 42) * 0.01, G, (1 - A) * Y * 3.7))
    }
  }
  function pt(k, Y, W) {
    if (W >= 1 || !k.chest) return
    let A = x(-0.03, 0.074, Y) * x(1, 0.74, W),
      R = 0.55 + 0.19 * A,
      N = k.chest,
      D = Math.sin(k.yaw),
      J = Math.cos(k.yaw)
    function Q($, U, ct) {
      let it = Math.cos(U) * ct
      $.set(N.x + D * 0.68 + J * it, N.y - 0.22 + Math.sin(U) * ct, N.z + J * 0.68 - D * it)
    }
    ;(Q(j, 0, 0), i.flare(j, 0.79, 0.76, P, 0.23 * A))
    for (let $ = 0; $ < 48; $++) {
      let U = Y * 2 + ($ * H) / 48
      ;(Q(j, U, R),
        Q(B, U + H / 48, R),
        i.line(j, B, 0.015, E, 1.47 * A, u.beam),
        $ % 3 === 0 && (Q(B, U, R - ($ % 12 === 0 ? 0.18 : 0.065)), i.line(j, B, 0.019, P, 2.23 * A, u.beam)))
    }
  }
  let rt, Vt
  function Xt(k) {
    let Y = r ?? weaponRegistry.get(k)?.effects
    return (Y !== Vt && (rt?.dispose(), (Vt = Y), (rt = Y?.(b))), rt)
  }
  function as(k, Y, W, A, R = q + W, N = []) {
    let D = k[0]
    ;((q += W), i.begin(A, q))
    for (let T of N) a?.replaces(T) || h.draw(T, R, v?.matches)
    ;((w.intensity *= Math.exp(-W * 14)), y.draw(i, W), m.draw(i, W))
    let J = Y
    for (let T = 0; T < Y.length; T++) {
      let K = Y[T],
        Z = a?.contact?.(K, q, w, v?.matches)
      ;(Z &&
        (K.technique || (K.weapon === 'gunner' && K.kind === 'bolt')) &&
        (J === Y && (J = Y.slice()),
        (J[T] = {
          ...K,
          x: Z.x,
          y: Z.y,
          z: Z.z,
        })),
        _(J[T], R, Z))
    }
    ;((z.age = Math.max(0, R - F)), z.draw(i, 0))
    for (let T of M) T.draw(i, W)
    for (let T of g) T.draw(i, W)
    ;(c.draw(i, q), p.draw(i, q, D, v?.matches), v?.matches || f.draw(i, q, D))
    let Q = D?.motionState,
      $ = !Q || (Q.action === 'guard' && !Q.locked),
      U = Q?.elapsed ?? q - I,
      ct = $ ? U / (Q?.parryWindow ?? ft.easy) : 1
    l.draw(i, q, v?.matches, weaponLook(D?.weapon).bolts ? ct : 1)
    let it = Xt(D?.weapon)?.draw(D, A, v?.matches, w, e, J, W)
    it || t?.(i, D, R, v?.matches)
    let gt
    for (let T of k) {
      if (it && (isHero(T) || (isEcho(T) && !isRival(T)))) continue
      isHero(T) && weaponLook(T.weapon).shield && pt(T, U, ct)
      let K = isBoss(T)
      K && at(T)
      let Z = d.track(i, T, q, W, q < c.end, l, v?.matches)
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
      (w.intensity = 0),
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
      w.removeFromParent(),
      w.dispose(),
      i.mesh.removeFromParent(),
      i.mesh.geometry.dispose(),
      i.mesh.material.dispose())
  }
  return {
    update: as,
    reset: rs,
    dispose: cs,
    light: w,
    resolveWeapon: Xt,
    prepare: a?.prepare,
  }
}
export { P as a, E as b, G as c, L as d, qs as e, As as f, H as g, S as h, x as i, V as j, yi as k }
