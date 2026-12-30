/** @import * as Wm from "./weapon-motions/contracts.ts" */
/** @import * as Game from "../../types/index.ts" */
// 根据发射姿态和目标位置建立弹道，后续采样沿同一技能时间更新位置与方向。
import { x as P } from './attack-preview.js'
import { d as C, i as H } from '../effects/brush-strokes.js'
import { Hc as Quaternion, Ic as Vector3 } from '../vendor/three-webgl.js'
/**
 * @param {import("three").Object3D} Q
 * @param {boolean | undefined} w
 * @param {{ active: boolean, time: number, center?: import('../../types/index.ts').PlanarPoint | null, yaw?: number, skill?: { draw(fx: import('../../types/index.ts').TrailRenderer): void } | null } | null} [g]
 * @param {ReturnType<typeof import("../rendering/gpu-pipeline.js").l>["fields"] | null} [S]
 */
function U(Q, w = !1, g, S) {
  let t = D(Q, w, g, S),
    /** @type {ReturnType<typeof D> | undefined} */
    o
  /**
   * @param {import('../../types/index.ts').TrailActor} a
   * @param {import('../../types/index.ts').TrailCamera} f
   * @param {boolean | undefined} s
   * @param {import("three").PointLight | null} [b]
   * @param {import('../../types/index.ts').Position | null} [p]
   * @param {readonly import('../../types/index.ts').TrailContact[]} [j]
   * @param {number} [k]
   * @returns {boolean | void}
   */
  function u(a, f, s, b, p, j, k) {
    if (a.projectile && a.projectileClip?.effect && a.projectileTarget) {
      if (!a.previewClip?.effect) return (o?.clear(), t.drawShot(/** @type {Wm.PlayingShot} */ (a), f, s, b), !1)
      ;((o ??= D(Q, w)), o.drawShot(/** @type {Wm.PlayingShot} */ (a), f, s, b))
    } else o?.clear()
    return t.draw(a, f, s, b, p, j, k)
  }
  return {
    draw: u,
    prepare: t.prepare,
    clear() {
      ;(t.clear(), o?.clear())
    },
    dispose() {
      ;(t.dispose(), o?.dispose())
    },
  }
}
/**
 * @param {import('three').Object3D} Q
 * @param {boolean} premultipliedAlpha
 * @param {Wm.Cinematic | null} [g]
 * @param {Wm.LayerRenderer['fields']} [fields]
 */
function D(Q, premultipliedAlpha, g, fields) {
  /** @type {Wm.LayerRenderer} */
  let t = new H(Q)
  t.fields = fields
  let quaternion = new Quaternion(),
    u = {
      position: new Vector3(),
      quaternion: new Quaternion(),
    },
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    /** @type {Wm.Layer | undefined} */
    s,
    /** @type {typeof import("../effects/weapon-trails.js").createWeaponTrail | undefined} */
    b,
    /** @type {Game.TrailActor['previewClip']} */
    p,
    j = -1
  ;((t.light.mesh.material.premultipliedAlpha = premultipliedAlpha),
    (t.group.name = 'Combat skills'),
    t.lamp.removeFromParent())
  /** @param {Game.TrailCamera} i @param {number} d @param {number} y @param {number} m @param {number} c */
  function k(i, d, y, m, c) {
    let { group } = t
    ;(group.position.set(d, y, m),
      (group.rotation.y = c),
      (t.floorY = -y),
      (t.target = null),
      quaternion.copy(group.quaternion).invert(),
      u.position.copy(i.position).sub(group.position).applyQuaternion(quaternion),
      u.quaternion.multiplyQuaternions(quaternion, i.quaternion))
  }
  /** @param {import("three").PointLight | null} [i] */
  function v(i) {
    !i ||
      i.intensity >= t.lamp.intensity ||
      (i.position.copy(t.lamp.position).applyQuaternion(t.group.quaternion).add(t.group.position),
      i.color.copy(t.lamp.color),
      (i.intensity = t.lamp.intensity))
  }
  /** @param {Wm.PlayingShot} i @param {Game.TrailCamera} d @param {boolean | undefined} y @param {import("three").PointLight | null} [m] */
  function E(i, d, y, m) {
    s?.active && s.clear()
    let { projectile, projectileTarget } = i,
      { skill, track } = i.projectileClip.effect
    ;(k(d, projectile.x, projectile.y, projectile.z, projectile.yaw),
      (t.target = vector3.copy(projectileTarget).sub(t.group.position).applyQuaternion(quaternion)),
      t.begin(u, track, projectile.time, y, 1, !1) &&
        (skill.drawShot(t, projectile.index), t.end(C(projectile.time - skill.contacts[projectile.index], 0.32, 0.12))),
      v(m))
  }
  /** @param {typeof import("../effects/weapon-trails.js").createWeaponTrail | null | undefined} i */
  function T(i) {
    i && b !== i && (s?.dispose(), (b = i), (s = i(t)))
  }
  /**
   * @param {Game.TrailActor} position
   * @param {Game.TrailCamera} d
   * @param {boolean | undefined} y
   * @param {import("three").PointLight | null} [m]
   * @param {Game.Position | null} [c]
   * @param {readonly Game.TrailContact[]} [r]
   * @param {number} [q]
   */
  function F(position, d, y, m, c, r, q) {
    let previewClip = position.previewClip
    if (((p !== previewClip || position.time < j) && (p = null), (j = position.time), g?.skill && (g.active || !previewClip?.effect))) {
      let { center, yaw = 0, time, skill } = /** @type {Wm.Cinematic & {skill:NonNullable<Wm.Cinematic["skill"]>}} */ (g)
      return (
        k(d, center?.x ?? 0, 0, center?.z ?? 0, yaw),
        t.begin(u, null, time, y, 1, !1) && (skill.draw(t), t.end()),
        v(m),
        /** @type {Wm.Cinematic} */ (g).active
      )
    }
    let Y = premultipliedAlpha && previewClip?.effect?.skill.weapon === 'gunner' ? null : previewClip?.effect?.createCombatLayer
    if (Y || (!previewClip?.effect && s?.active)) {
      ;(T(Y), k(d, position.x, 0, position.z, position.displayYaw ?? position.yaw))
      let e = /** @type {Wm.Layer} */ (s).draw(position, u, y, r, q, quaternion)
      return (v(m), e)
    }
    if ((s?.active && s.clear(), !previewClip?.effect)) return t.clear()
    let { skill: skill2, track } = previewClip.effect,
      G = previewClip.poseHeight ? position.y - previewClip.poseHeight(position.time) : position.y
    k(d, position.x, G, position.z, position.displayYaw ?? position.yaw)
    let aimPoint = position.aimPoint
    if (skill2.landAtContact && !premultipliedAlpha) {
      if (!p && r?.length) {
        for (let position2 of r)
          if (!(position2.actor !== position || position2.technique !== skill2.clip || position2.kind !== 'finish' || !(/** @type {number} */ (position2.damage) > 0))) {
            ;(vector32.set(position2.x, position2.y, position2.z), (p = previewClip))
            break
          }
      }
      if (p) t.target = vector3.copy(vector32).sub(t.group.position).applyQuaternion(quaternion)
      else if (position.time >= /** @type {number} */ (skill2.contacts.at(-1))) return (t.clear(), !0)
    } else if (aimPoint && (skill2.ranged || skill2.shots?.length || skill2.aimAtTarget)) {
      if (skill2.diveAtShoulder && c && aimPoint.kind !== 'part') {
        if (!p) {
          let e = /** @type {Wm.Aim} */ (skill2.aim)(vector32, skill2.hits.length - 1).y
          ;((vector32.copy(c).y += 1.22 - e), position.time >= /** @type {number} */ (skill2.contacts.at(-1)) && (p = previewClip))
        }
        vector3.copy(vector32)
      } else vector3.set(aimPoint.x, aimPoint.y, aimPoint.z)
      ;(vector3.sub(t.group.position).applyQuaternion(quaternion), (t.target = vector3))
    }
    if (t.begin(u, track, position.time, y, 1, !1)) {
      let e = C(position.time, 0, 0.075) * C(position.time, previewClip.seconds, previewClip.seconds - 0.2)
      ;(e && (skill2.charge && P(/** @type {Wm.Fx} */ (t), /** @type {Wm.TrailMotion & {charge:number}} */ (skill2), 1, 0), skill2.draw(t, 1)), t.end(e))
    }
    return (v(m), !0)
  }
  function L() {
    ;((p = null), s?.clear(), t.clear())
  }
  function V() {
    ;(s?.dispose(), t.dispose())
  }
  return {
    draw: F,
    drawShot: E,
    prepare: T,
    clear: L,
    dispose: V,
  }
}
export { U as a }
