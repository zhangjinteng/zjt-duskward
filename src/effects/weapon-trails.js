// 先记录武器在不同时间的轨迹点，再按当前动作绘制拖尾。新动作开始时重建采样边界。
import { a as P, d as q, e as h } from './hammer.js'
import { R as j, d as u } from './brush-strokes.js'
import { Ic as Vector3 } from '../vendor/three-webgl.js'
/** @import * as Fx from './contracts.ts' */
/** @import * as Wm from '../skills/weapon-motions/contracts.ts' */
/** @param {Wm.LayerRenderer & {layer?:InstanceType<typeof P>}} n */
function createWeaponTrail(n) {
  let { group } = n,
    p = (n.layer = new P(group)),
    m = j(
      group,
      [
        ['tip', 'tip'],
        ['base', 'base'],
        ['chest', 'chest'],
      ],
      96,
    ),
    /** @type {Fx.CombatPreview | null} */ t
  function b() {
    ;((t = null), n.fields?.clear?.(), (p.mesh.visible = !1), n.clear())
  }
  /**
   * @param {import('../../types/index.ts').TrailActor} a
   * @param {import('../../types/index.ts').TrailCamera} g
   * @param {boolean | undefined} C
   * @param {readonly import('../../types/index.ts').TrailContact[] | undefined} F
   * @param {number | undefined} L
   * @param {import("three").Quaternion} r
   */
  function A(a, g, C, F = [], L = 0, r) {
    let previewClip = /** @type {Fx.CombatPreview['clip'] | null | undefined} */ (a.previewClip),
      effect = previewClip?.effect,
      motionState = a.motionState
    // 有当前动作时先缓存命中点，动作结束后仅在 active 为真时继续渲染拖尾。
    if (effect)
      ((t?.clip !== previewClip || /** @type {Fx.CombatPreview} */ (t).start !== motionState?.start || /** @type {Fx.CombatPreview} */ (t).tail || a.time < /** @type {Fx.CombatPreview} */ (t).time) &&
        (m.reset(),
        n.clear(),
        (t = /** @type {Fx.CombatPreview} */ ({
          clip: previewClip,
          start: motionState?.start,
          offset: motionState?.offset ?? 0,
          cues: q(effect.skill, effect.track),
          lastHit: -1 / 0,
        }))),
        (/** @type {Fx.CombatPreview} */ (t).time = a.time),
        (/** @type {Fx.CombatPreview} */ (t).power = motionState?.power ?? 1),
        (/** @type {Fx.CombatPreview} */ (t).held = effect.skill.charge ? Math.max(0, (motionState?.elapsed ?? 0) - a.time) : 0))
    else if (((/** @type {Fx.CombatPreview} */ (t).tail = !0), (/** @type {Fx.CombatPreview} */ (t).time += L), /** @type {Fx.CombatPreview} */ (t).time - /** @type {Fx.CombatPreview} */ (t).lastHit > 1.35)) return (b(), !1)
    let { skill, track } = /** @type {Fx.CombatPreview} */ (t).clip.effect,
      { cues, time, power, held } = /** @type {Fx.CombatPreview} */ (t)
    m.record(a, track, time, r)
    let H = /** @type {Fx.HammerCue} */ (cues.at(-1))
    H.major && !H.contact && a.aimPoint && H.p.copy(a.aimPoint).sub(group.position).applyQuaternion(r).setY(0)
    for (let position of F) {
      if (position.actor !== a || position.technique !== skill.clip || !(/** @type {number} */ (position.damage) > 0 || /** @type {number} */ (position.impactPower) > 0)) continue
      let cue = cues[/** @type {number} */ (position.index)]
      !cue ||
        cue.contact ||
        ((cue.worldHit = new Vector3(position.x, position.y, position.z)),
        (cue.contact = new Vector3()),
        (cue.worldHead = cue.major
          ? cue.worldHit.clone().setY(0)
          : m.point(cue.time, 'tip', new Vector3()).applyQuaternion(group.quaternion).add(group.position)),
        (cue.worldAxis = cue.axis.clone().applyQuaternion(group.quaternion)),
        cue.floorPoint && (cue.worldFloor = cue.floorPoint.clone().applyQuaternion(group.quaternion).add(group.position)),
        (/** @type {Fx.CombatPreview} */ (t).lastHit = cue.time),
        (n.track = null))
    }
    for (let cue2 of cues)
      cue2.contact &&
        (cue2.contact.copy(/** @type {Wm.Vector} */ (cue2.worldHit)).sub(group.position).applyQuaternion(r),
        cue2.p.copy(/** @type {Wm.Vector} */ (cue2.worldHead)).sub(group.position).applyQuaternion(r),
        cue2.axis.copy(/** @type {Wm.Vector} */ (cue2.worldAxis)).applyQuaternion(r),
        cue2.floorPoint && cue2.floorPoint.copy(/** @type {Wm.Vector} */ (cue2.worldFloor)).sub(group.position).applyQuaternion(r))
    if (n.begin(g, m, time, C, power, held)) {
      let e =
        (skill.charge ? 0.55 + 0.45 * power : 1) *
        u(time, /** @type {Fx.CombatPreview} */ (t).offset, /** @type {Fx.CombatPreview} */ (t).offset + 0.075) *
        Math.max(u(time, /** @type {Fx.CombatPreview} */ (t).clip.seconds, /** @type {Fx.CombatPreview} */ (t).clip.seconds - 0.2), u(time - /** @type {Fx.CombatPreview} */ (t).lastHit, 1.35, 0.88))
      ;(p.begin(g, time + held), n.fields?.begin(/** @type {Fx.CombatPreview} */ (t), group), h(/** @type {Fx.HammerBrush} */ (n), skill, void 0, /** @type {Fx.CombatPreview} */ (t)), p.end(e), n.end(e))
    }
    return !!effect
  }
  return {
    draw: A,
    clear: b,
    dispose() {
      p.dispose()
    },
    get active() {
      return !!t
    },
  }
}
export { createWeaponTrail }
