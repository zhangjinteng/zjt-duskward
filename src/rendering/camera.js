// 镜头根据角色间距、朝向和位移更新。角度插值沿最短方向进行，投影参数改变后同步刷新矩阵。
import { a as ot, b as W, d as at, e as ht } from '../input/pointer.js'
import { Ic as Vector3, se as PerspectiveCamera } from '../vendor/three-webgl.js'
import {
  isAlly,
  clamp,
  lerp,
  distanceBetween,
  yawTowards,
  angleDelta,
  smoothStep,
} from '../animation/idle.ts'
import { weaponRegistry } from '../config/rules.js'
function randomSeed() {
  return Math.floor(Math.random() * 4294967296)
}
var q = 180 / Math.PI,
  nt = 0.74,
  /** @type {(from: number, to: number, rate: number, seconds: number) => number} */
  m = (from, to, i, o) => lerp(from, to, 1 - Math.exp(-i * o)),
  /** @type {Record<string, number | undefined>} */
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
/** @type {new (options?: import('../../types/index.ts').BattleCameraOptions) => import('../../types/index.ts').BattleCamera} */
var CameraRig = class {
  /** @param {{ camera?: import("three").PerspectiveCamera, actionMode?: boolean, arenaLimit?: number }} [options] */
  constructor({ actionMode = !1, arenaLimit = 16.32, camera } = {}) {
    ;((this.camera = camera ?? new PerspectiveCamera(52, 16 / 9, 0.06, 180)),
      (this.arenaLimit = arenaLimit),
      (this.actionMode = actionMode),
      (this.look = W()),
      (this.offset = 0),
      (this.zoom = 1),
      (this.high = !1),
      (this.reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
      (this.eye = new Vector3()),
      this.reset())
  }
  reset() {
    let { distance } = this.look
    ;(Object.assign(this.look, W(), {
      distance,
    }),
      at(this.look),
      (this.boom = distance),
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
  /**
   * @param {number} t
   * @param {number} i
   */
  orbit(t, i) {
    ;((this.offset = clamp(this.offset - t * 0.006, -1.36, 1.36)),
      (this.pitch = clamp(this.pitch + i * 0.009, -0.66, 2.4)))
  }
  /**
   * @param {number} t
   * @param {boolean} [i]
   */
  dolly(t, i = this.actionMode && !this.high) {
    if (i) return ht(this.look, t)
    let fraction = clamp(t, -160, 160)
    this.zoom = clamp(this.zoom * Math.exp(fraction * 0.00155), nt, 2.25)
  }
  get zoomLift() {
    return 0.96 * (this.zoom - 1)
  }
  get closeUp() {
    return clamp((1 - this.zoom) / (1 - nt))
  }
  /**
   * @param {import('../../types/index.ts').PlanarPoint} position
   * @param {import('../../types/index.ts').PlanarPoint} position2
   */
  center(position, position2) {
    ;((this.look.yaw = Math.atan2(position2.x - position.x, position.z - position2.z)), (this.look.pitch = W().pitch))
  }
  /**
   * @param {import('../../types/index.ts').PlanarPoint} position
   * @param {import('../../types/index.ts').PlanarPoint | null | undefined} position2
   * @param {number} o
   */
  lockOnto(position, position2, o) {
    if (((this.locked = !!position2), !position2 || distanceBetween(position, position2) < 0.6)) return
    let { look } = this,
      angle = Math.atan2(/** @type {import('../../types/index.ts').PlanarPoint} */ (position2).x - position.x, position.z - /** @type {import('../../types/index.ts').PlanarPoint} */ (position2).z),
      angle2 = Math.atan2(Math.sin(angle - look.yaw), Math.cos(angle - look.yaw))
    look.yaw += angle2 * (1 - Math.exp(-9 * o))
  }
  /**
   * @param {readonly import('../../types/index.ts').CameraEvent[]} t
   * @param {number} i
   * @returns {number}
   */
  impact(t, i) {
    for (let o of t) {
      if (isAlly(o.actor) || o.impact === null) continue
      let s = o.impact?.kick ?? (o.kind === 'bolt' && o.finisher ? 0.36 : Mt[o.kind])
      this.kick = Math.max(this.kick, s ?? 0)
    }
    return ((this.kick *= Math.exp(-11 * i)), this.reduced ? 0 : this.kick)
  }
  /**
   * @param {import('../../types/index.ts').Position} position
   * @param {import('../../types/index.ts').Position} position2
   */
  bossVisibility(position, position2) {
    let position3 = this.camera.position,
      distance = distanceBetween(position, position3)
    if (distance < 0.01 || this.trinity > 0.5) return 1
    let h = (position3.x - position.x) / distance,
      a = (position3.z - position.z) / distance,
      y = position2.x - position.x,
      r = position2.z - position.z,
      progress = y * h + r * a
    if (progress <= 0 || progress > distance + 1) return 1
    let u = Math.abs(y * a - r * h),
      d = lerp(position.y + 1.1, position3.y, Math.min(1, progress / distance)) - position2.y
    return (
      1 -
      0.78 *
        (smoothStep((1.35 - u) / 0.8) * smoothStep((3.6 - d) / 0.8) * smoothStep((d + 0.5) / 0.75)) *
        smoothStep(progress) *
        smoothStep(distance + 1 - progress) *
        smoothStep(1 - 2 * this.trinity)
    )
  }
  /**
   * @param {import('../../types/index.ts').FollowFrame} t
   * @param {number} i
   */
  follow(t, i) {
    let { camera, look } = this,
      { hero, boss, charging } = t
    this.lockOnto(hero, t.lock, i)
    let r = charging && !this.reduced && t.kit?.frameUltimate,
      angle = r ? r(/** @type {import('../../types/index.ts').CameraFrame} */ (t), look.yaw, this.arenaLimit) : look.yaw,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      v = camera.aspect < 1
    this.trinity = m(this.trinity, charging ? 1 : 0, charging ? 14 : 6, i)
    let trinity = this.trinity,
      e = lerp(hero.x, boss.x, trinity),
      p = lerp(hero.z, boss.z, trinity),
      angle2 = lerp(look.pitch, 0.35, trinity),
      cosine2 = Math.cos(angle2),
      Z = e * cosine + p * sine,
      b = Math.sqrt(Math.max(0, (this.arenaLimit - 0.02) ** 2 - Z ** 2)) + e * sine - p * cosine,
      X = lerp(look.distance * (v ? 1.18 : 1), 10.5, trinity)
    ;((this.boom = Math.min(b / cosine2, m(this.boom, X, 13, i))),
      (this.focus = m(this.focus, hero.y, 13, i)),
      (this.pull = m(this.pull, hero.dashing && !this.reduced ? 1 : 0, 13, i)))
    let fraction = smoothStep((4.45 - this.boom) / 2.2),
      fraction2 = clamp(this.focus + 1.41, hero.y + 0.85, hero.y + 1.63),
      P = lerp(lerp(fraction2, hero.y + 0.98, fraction), boss.y + 1.9, trinity),
      A = this.boom * cosine2,
      B = (t.floor ?? 0) + 0.38
    ;(camera.position.set(e - sine * A, Math.max(B, P + Math.sin(angle2) * this.boom), p + cosine * A),
      camera.lookAt(e, P, p),
      (camera.fov = 54 + 4 * this.pull + (v ? 14 : 0) + 4 * trinity))
    let w = lerp(-0.115, 0, fraction) * (1 - trinity),
      g = this.impact(t.events, i) * 0.009,
      f = Math.sin(t.visualTime * 91) * g,
      E = Math.cos(t.visualTime * 77) * g
    ;(camera.setViewOffset(camera.aspect, 1, f, w + E, camera.aspect, 1), camera.updateMatrixWorld())
  }
  /**
   * @param {import('../../types/index.ts').CameraFrame} t
   * @param {number} i
   * @param {boolean} [o]
   */
  update(t, i, o = !1) {
    let hero = t.hero,
      boss = t.boss,
      camera = this.camera,
      visualTime = t.visualTime,
      r = weaponRegistry.get(t.weapon)?.ranged || t.trinity?.fusion,
      l = this.yaw === null,
      distance = distanceBetween(hero, boss)
    ;((l || distance > 0.2) && (this.moveYaw = yawTowards(hero, boss)),
      l && (this.yaw = this.moveYaw),
      o || ((this.offset = m(this.offset, 0, 3.65, i)), (this.pitch = m(this.pitch, 0, 3.65, i))))
    let d = this.impact(t.events, i),
      v = d * Math.sin(visualTime * 91),
      x = d * Math.cos(visualTime * 77)
    if (this.high) {
      let n = Math.max(1, 1.52 / camera.aspect)
      ;(camera.position.set(0, 20.3 * n, 14.8 * n),
        (camera.fov = 62),
        camera.lookAt(0, 0, 1.26),
        camera.updateProjectionMatrix(),
        camera.updateMatrixWorld())
      return
    }
    if (!t.charging && distance > 0.2) {
      let n = angleDelta(/** @type {number} */ (this.yaw), /** @type {number} */ (this.moveYaw))
      ;(n < -2.21 && (n += 2 * Math.PI), (/** @type {number} */ (this.yaw) += clamp(n * (1 - Math.exp(-i * 11)), -i * 5.4, i * 5.4)))
    }
    this.trinity = m(this.trinity, t.charging ? 1 : 0, t.charging ? 18 : 4.5, i)
    let fraction = smoothStep((1 - camera.aspect) / 0.56),
      fraction2 = this.trinity * (t.charging ? smoothStep((t.trinity.t - 0.02 * (1 - fraction)) / (0.147 - 0.068 * fraction)) : 1),
      fraction3 = smoothStep((distance - 1.8) / 6),
      O = Math.max(hero.y, boss.y),
      Z = r ? lerp(1.05, 0.405, fraction3) : lerp(1.12, 0.59, fraction3),
      angle = /** @type {number} */ (this.yaw) + Z * (1 - 0.33 * fraction) + this.offset
    this.pull = m(this.pull, hero.dashing ? 1 : 0, hero.dashing ? 19 : 4, i)
    let L =
        ((r ? 3.85 - 0.29 * fraction3 : 3.87 + 0.14 * fraction3) + Math.min(O * 0.46, 1.6) + fraction * 3.3 * this.pull) * this.zoom,
      V = r && !this.reduced ? smoothStep((t.trinity?.t ?? 1.9) / 1.7) : 0,
      angle2 = /** @type {number} */ (this.yaw) + 0.54 - V * 0.86,
      A = (r ? 11.3 : 9.65) + 1.32 * fraction,
      B = 1.99 + 0.22 * fraction3 + this.zoomLift,
      from = this.eye.set(
        lerp(hero.x - Math.sin(angle) * L, boss.x - A * Math.sin(angle2), fraction2),
        lerp(B + hero.y * 0.59 + boss.y * 0.24 + this.pitch, r ? 5.9 + 2.15 * V : 5.41, fraction2),
        lerp(hero.z - Math.cos(angle) * L, boss.z - A * Math.cos(angle2), fraction2),
      ),
      magnitude = Math.hypot(from.x, from.z)
    ;(magnitude > this.arenaLimit && ((from.x *= this.arenaLimit / magnitude), (from.z *= this.arenaLimit / magnitude)),
      l ? camera.position.copy(from) : camera.position.lerp(from, 1 - Math.exp(-(t.charging || hero.dashing ? 29 : 17) * i)))
    let position = camera.position
    if (distanceBetween(position, hero) < 2.8 && !t.charging) {
      let sine = Math.sin(angle),
        cosine = Math.cos(angle)
      ;((position.x = hero.x - sine * 2.8), (position.z = hero.z - cosine * 2.8))
    }
    let yaw = yawTowards(position, hero),
      yaw2 = yawTowards(position, boss),
      angle3 = yaw2 + angleDelta(yaw2, yaw) * (0.37 + 0.12 * fraction) * (1 - fraction2),
      sine2 = Math.sin(angle3),
      cosine2 = Math.cos(angle3),
      /** @type {(position: import('../../types/index.ts').PlanarPoint) => number} */
      J = (position2) => Math.max(1, (position2.x - position.x) * sine2 + (position2.z - position.z) * cosine2),
      /** @type {(position: import('../../types/index.ts').Position, height: number) => number} */
      j = (n, F) => Math.atan2(n.y + F - position.y, J(n)),
      K = Math.min(j(hero, 0), j(boss, 0)),
      N = Math.max(j(hero, 1.92), j(boss, t.result === '胜利' ? 1.3 : 3.15)),
      Q = this.closeUp * (1 - fraction) * (1 - fraction2),
      rt = lerp((N + K) * 0.5 - 0.035 + 0.022 * Q, Math.atan2((r ? 2.25 : 1.95) - position.y, J(boss)), fraction2),
      R = Math.max(Math.abs(angleDelta(angle3, yaw)), Math.abs(angleDelta(angle3, yaw2))),
      lt = Math.max(
        (N - K) * q * (1.34 - 0.14 * Q),
        Math.atan(Math.tan(Math.min(1.24, R + 0.105)) / camera.aspect) * q * 2.26,
      ),
      _ = 2 * q * Math.atan((r ? 0.56 : 0.46) / camera.aspect),
      fraction4 = clamp(Math.max(lt, 49 + fraction2 * 9, camera.aspect < 1.23 ? 62 : 0, _ * this.trinity), 49, 90 + fraction * 14)
    this.velocity = m(this.velocity, hero.dashing && !this.reduced ? 6 : 0, 13, i)
    let D = fraction4 + this.velocity
    if (((camera.fov = l ? D : m(camera.fov, D, D > camera.fov ? 21 : 5.8, i)), fraction > 0)) {
      let n = 2 * q * Math.atan(Math.tan(Math.min(1.24, R)) / camera.aspect / 0.75)
      camera.fov = Math.max(camera.fov, Math.min(90 + fraction * 14, n), _ * this.trinity)
    }
    ;((camera.rotation.order = 'YXZ'),
      camera.rotation.set(rt + x * 0.015, angle3 + Math.PI + v * 0.013, v * 0.014),
      camera.updateProjectionMatrix(),
      camera.updateMatrixWorld())
  }
  /**
   * @param {number} t
   * @param {number} i
   */
  movement(t, i) {
    let angle = this.high ? Math.PI : this.actionMode ? Math.PI - this.look.yaw : /** @type {number} */ (this.moveYaw),
      s = 1 / Math.max(1, Math.hypot(t, i))
    return {
      x: (Math.sin(angle) * i - Math.cos(angle) * t) * s,
      z: (Math.cos(angle) * i + Math.sin(angle) * t) * s,
    }
  }
}
export { randomSeed, createCameraRig, CameraRig }
