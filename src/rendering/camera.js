import { a as ot, b as W, d as at, e as ht } from '../input/pointer.js'
import { Ic as tt, se as it } from '../vendor/three-webgl.js'
import {
  isAlly,
  clamp,
  lerp,
  distanceBetween,
  yawTowards,
  angleDelta,
  smoothStep,
} from '../animation/idle.js'
import { weaponRegistry } from '../config/rules.js'
function randomSeed() {
  return Math.floor(Math.random() * 4294967296)
}
var q = 180 / Math.PI,
  nt = 0.74,
  m = (S, t, i, o) => lerp(S, t, 1 - Math.exp(-i * o)),
  Mt = {
    bolt: 0.12,
    link: 0.33,
    hit: 0.28,
    heavy: 0.69,
    parry: 0.73,
    slam: 0.87,
    eruption: 0.78,
    hurt: 0.7,
    dash: 0.16,
    cut: 0.22,
    finish: 1,
    land: 0.78,
    split: 0.5,
  }
function createCameraRig() {
  return new CameraRig({
    actionMode: ot(),
  })
}
var CameraRig = class {
  constructor({ actionMode: t = !1, arenaLimit: i = 16.32, camera: o } = {}) {
    ;((this.camera = o ?? new it(52, 16 / 9, 0.06, 180)),
      (this.arenaLimit = i),
      (this.actionMode = t),
      (this.look = W()),
      (this.offset = 0),
      (this.zoom = 1),
      (this.high = !1),
      (this.reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
      (this.eye = new tt()),
      this.reset())
  }
  reset() {
    let { distance: t } = this.look
    ;(Object.assign(this.look, W(), {
      distance: t,
    }),
      at(this.look),
      (this.boom = t),
      (this.focus = 0),
      (this.yaw = null),
      (this.moveYaw = Math.PI),
      (this.kick = 0),
      (this.velocity = 0),
      (this.pull = 0),
      (this.trinity = 0),
      (this.offset = 0),
      (this.pitch = 0),
      (this.locked = !1))
  }
  orbit(t, i) {
    ;((this.offset = clamp(this.offset - t * 0.006, -1.36, 1.36)),
      (this.pitch = clamp(this.pitch + i * 0.009, -0.66, 2.4)))
  }
  dolly(t, i = this.actionMode && !this.high) {
    if (i) return ht(this.look, t)
    let o = clamp(t, -160, 160)
    this.zoom = clamp(this.zoom * Math.exp(o * 0.00155), nt, 2.25)
  }
  get zoomLift() {
    return 0.96 * (this.zoom - 1)
  }
  get closeUp() {
    return clamp((1 - this.zoom) / (1 - nt))
  }
  center(t, i) {
    ;((this.look.yaw = Math.atan2(i.x - t.x, t.z - i.z)), (this.look.pitch = W().pitch))
  }
  lockOnto(t, i, o) {
    if (((this.locked = !!i), !i || distanceBetween(t, i) < 0.6)) return
    let { look: s } = this,
      h = Math.atan2(i.x - t.x, t.z - i.z),
      a = Math.atan2(Math.sin(h - s.yaw), Math.cos(h - s.yaw))
    s.yaw += a * (1 - Math.exp(-9 * o))
  }
  impact(t, i) {
    for (let o of t) {
      if (isAlly(o.actor) || o.impact === null) continue
      let s = o.impact?.kick ?? (o.kind === 'bolt' && o.finisher ? 0.36 : Mt[o.kind])
      this.kick = Math.max(this.kick, s ?? 0)
    }
    return ((this.kick *= Math.exp(-11 * i)), this.reduced ? 0 : this.kick)
  }
  bossVisibility(t, i) {
    let o = this.camera.position,
      s = distanceBetween(t, o)
    if (s < 0.01 || this.trinity > 0.5) return 1
    let h = (o.x - t.x) / s,
      a = (o.z - t.z) / s,
      y = i.x - t.x,
      r = i.z - t.z,
      l = y * h + r * a
    if (l <= 0 || l > s + 1) return 1
    let u = Math.abs(y * a - r * h),
      d = lerp(t.y + 1.1, o.y, Math.min(1, l / s)) - i.y
    return (
      1 -
      0.78 *
        (smoothStep((1.35 - u) / 0.8) * smoothStep((3.6 - d) / 0.8) * smoothStep((d + 0.5) / 0.75)) *
        smoothStep(l) *
        smoothStep(s + 1 - l) *
        smoothStep(1 - 2 * this.trinity)
    )
  }
  follow(t, i) {
    let { camera: o, look: s } = this,
      { hero: h, boss: a, charging: y } = t
    this.lockOnto(h, t.lock, i)
    let r = y && !this.reduced && t.kit?.frameUltimate,
      l = r ? r(t, s.yaw, this.arenaLimit) : s.yaw,
      u = Math.sin(l),
      d = Math.cos(l),
      v = o.aspect < 1
    this.trinity = m(this.trinity, y ? 1 : 0, y ? 14 : 6, i)
    let x = this.trinity,
      e = lerp(h.x, a.x, x),
      p = lerp(h.z, a.z, x),
      z = lerp(s.pitch, 0.35, x),
      O = Math.cos(z),
      Z = e * d + p * u,
      b = Math.sqrt(Math.max(0, (this.arenaLimit - 0.02) ** 2 - Z ** 2)) + e * u - p * d,
      X = lerp(s.distance * (v ? 1.18 : 1), 10.5, x)
    ;((this.boom = Math.min(b / O, m(this.boom, X, 13, i))),
      (this.focus = m(this.focus, h.y, 13, i)),
      (this.pull = m(this.pull, h.dashing && !this.reduced ? 1 : 0, 13, i)))
    let L = smoothStep((4.45 - this.boom) / 2.2),
      V = clamp(this.focus + 1.41, h.y + 0.85, h.y + 1.63),
      P = lerp(lerp(V, h.y + 0.98, L), a.y + 1.9, x),
      A = this.boom * O,
      B = (t.floor ?? 0) + 0.38
    ;(o.position.set(e - u * A, Math.max(B, P + Math.sin(z) * this.boom), p + d * A),
      o.lookAt(e, P, p),
      (o.fov = 54 + 4 * this.pull + (v ? 14 : 0) + 4 * x))
    let w = lerp(-0.115, 0, L) * (1 - x),
      g = this.impact(t.events, i) * 0.009,
      f = Math.sin(t.visualTime * 91) * g,
      E = Math.cos(t.visualTime * 77) * g
    ;(o.setViewOffset(o.aspect, 1, f, w + E, o.aspect, 1), o.updateMatrixWorld())
  }
  update(t, i, o = !1) {
    let s = t.hero,
      h = t.boss,
      a = this.camera,
      y = t.visualTime,
      r = weaponRegistry.get(t.weapon)?.ranged || t.trinity?.fusion,
      l = this.yaw === null,
      u = distanceBetween(s, h)
    ;((l || u > 0.2) && (this.moveYaw = yawTowards(s, h)),
      l && (this.yaw = this.moveYaw),
      o || ((this.offset = m(this.offset, 0, 3.65, i)), (this.pitch = m(this.pitch, 0, 3.65, i))))
    let d = this.impact(t.events, i),
      v = d * Math.sin(y * 91),
      x = d * Math.cos(y * 77)
    if (this.high) {
      let n = Math.max(1, 1.52 / a.aspect)
      ;(a.position.set(0, 20.3 * n, 14.8 * n),
        (a.fov = 62),
        a.lookAt(0, 0, 1.26),
        a.updateProjectionMatrix(),
        a.updateMatrixWorld())
      return
    }
    if (!t.charging && u > 0.2) {
      let n = angleDelta(this.yaw, this.moveYaw)
      ;(n < -2.21 && (n += 2 * Math.PI), (this.yaw += clamp(n * (1 - Math.exp(-i * 11)), -i * 5.4, i * 5.4)))
    }
    this.trinity = m(this.trinity, t.charging ? 1 : 0, t.charging ? 18 : 4.5, i)
    let e = smoothStep((1 - a.aspect) / 0.56),
      p = this.trinity * (t.charging ? smoothStep((t.trinity.t - 0.02 * (1 - e)) / (0.147 - 0.068 * e)) : 1),
      z = smoothStep((u - 1.8) / 6),
      O = Math.max(s.y, h.y),
      Z = r ? lerp(1.05, 0.405, z) : lerp(1.12, 0.59, z),
      b = this.yaw + Z * (1 - 0.33 * e) + this.offset
    this.pull = m(this.pull, s.dashing ? 1 : 0, s.dashing ? 19 : 4, i)
    let L =
        ((r ? 3.85 - 0.29 * z : 3.87 + 0.14 * z) + Math.min(O * 0.46, 1.6) + e * 3.3 * this.pull) * this.zoom,
      V = r && !this.reduced ? smoothStep((t.trinity?.t ?? 1.9) / 1.7) : 0,
      P = this.yaw + 0.54 - V * 0.86,
      A = (r ? 11.3 : 9.65) + 1.32 * e,
      B = 1.99 + 0.22 * z + this.zoomLift,
      w = this.eye.set(
        lerp(s.x - Math.sin(b) * L, h.x - A * Math.sin(P), p),
        lerp(B + s.y * 0.59 + h.y * 0.24 + this.pitch, r ? 5.9 + 2.15 * V : 5.41, p),
        lerp(s.z - Math.cos(b) * L, h.z - A * Math.cos(P), p),
      ),
      g = Math.hypot(w.x, w.z)
    ;(g > this.arenaLimit && ((w.x *= this.arenaLimit / g), (w.z *= this.arenaLimit / g)),
      l ? a.position.copy(w) : a.position.lerp(w, 1 - Math.exp(-(t.charging || s.dashing ? 29 : 17) * i)))
    let f = a.position
    if (distanceBetween(f, s) < 2.8 && !t.charging) {
      let n = Math.sin(b),
        F = Math.cos(b)
      ;((f.x = s.x - n * 2.8), (f.z = s.z - F * 2.8))
    }
    let G = yawTowards(f, s),
      C = yawTowards(f, h),
      I = C + angleDelta(C, G) * (0.37 + 0.12 * e) * (1 - p),
      ct = Math.sin(I),
      et = Math.cos(I),
      J = (n) => Math.max(1, (n.x - f.x) * ct + (n.z - f.z) * et),
      j = (n, F) => Math.atan2(n.y + F - f.y, J(n)),
      K = Math.min(j(s, 0), j(h, 0)),
      N = Math.max(j(s, 1.92), j(h, t.result === '胜利' ? 1.3 : 3.15)),
      Q = this.closeUp * (1 - e) * (1 - p),
      rt = lerp((N + K) * 0.5 - 0.035 + 0.022 * Q, Math.atan2((r ? 2.25 : 1.95) - f.y, J(h)), p),
      R = Math.max(Math.abs(angleDelta(I, G)), Math.abs(angleDelta(I, C))),
      lt = Math.max(
        (N - K) * q * (1.34 - 0.14 * Q),
        Math.atan(Math.tan(Math.min(1.24, R + 0.105)) / a.aspect) * q * 2.26,
      ),
      _ = 2 * q * Math.atan((r ? 0.56 : 0.46) / a.aspect),
      pt = clamp(Math.max(lt, 49 + p * 9, a.aspect < 1.23 ? 62 : 0, _ * this.trinity), 49, 90 + e * 14)
    this.velocity = m(this.velocity, s.dashing && !this.reduced ? 6 : 0, 13, i)
    let D = pt + this.velocity
    if (((a.fov = l ? D : m(a.fov, D, D > a.fov ? 21 : 5.8, i)), e > 0)) {
      let n = 2 * q * Math.atan(Math.tan(Math.min(1.24, R)) / a.aspect / 0.75)
      a.fov = Math.max(a.fov, Math.min(90 + e * 14, n), _ * this.trinity)
    }
    ;((a.rotation.order = 'YXZ'),
      a.rotation.set(rt + x * 0.015, I + Math.PI + v * 0.013, v * 0.014),
      a.updateProjectionMatrix(),
      a.updateMatrixWorld())
  }
  movement(t, i) {
    let o = this.high ? Math.PI : this.actionMode ? Math.PI - this.look.yaw : this.moveYaw,
      s = 1 / Math.max(1, Math.hypot(t, i))
    return {
      x: (Math.sin(o) * i - Math.cos(o) * t) * s,
      z: (Math.cos(o) * i + Math.sin(o) * t) * s,
    }
  }
}
export { randomSeed, createCameraRig, CameraRig }
