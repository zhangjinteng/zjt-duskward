// 先记录武器在不同时间的轨迹点，再按当前动作绘制拖尾。新动作开始时重建采样边界。
import { a as P, d as q, e as h } from './hammer.js'
import { R as j, d as u } from './brush-strokes.js'
import { Ic as Vector3 } from '../vendor/three-webgl.js'
/** @param {import('../../types/index.ts').TrailRenderer} n */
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
    t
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
    let previewClip = a.previewClip,
      effect = previewClip?.effect,
      motionState = a.motionState
    if (effect)
      ((t?.clip !== previewClip || t.start !== motionState?.start || t.tail || a.time < t.time) &&
        (m.reset(),
        n.clear(),
        (t = {
          clip: previewClip,
          start: motionState?.start,
          offset: motionState?.offset ?? 0,
          cues: q(effect.skill, effect.track),
          lastHit: -1 / 0,
        })),
        (t.time = a.time),
        (t.power = motionState?.power ?? 1),
        (t.held = effect.skill.charge ? Math.max(0, (motionState?.elapsed ?? 0) - a.time) : 0))
    else if (((t.tail = !0), (t.time += L), t.time - t.lastHit > 1.35)) return (b(), !1)
    let { skill, track } = t.clip.effect,
      { cues, time, power, held } = t
    m.record(a, track, time, r)
    let H = cues.at(-1)
    H.major && !H.contact && a.aimPoint && H.p.copy(a.aimPoint).sub(group.position).applyQuaternion(r).setY(0)
    for (let position of F) {
      if (position.actor !== a || position.technique !== skill.clip || !(position.damage > 0 || position.impactPower > 0)) continue
      let cue = cues[position.index]
      !cue ||
        cue.contact ||
        ((cue.worldHit = new Vector3(position.x, position.y, position.z)),
        (cue.contact = new Vector3()),
        (cue.worldHead = cue.major
          ? cue.worldHit.clone().setY(0)
          : m.point(cue.time, 'tip', new Vector3()).applyQuaternion(group.quaternion).add(group.position)),
        (cue.worldAxis = cue.axis.clone().applyQuaternion(group.quaternion)),
        cue.floorPoint && (cue.worldFloor = cue.floorPoint.clone().applyQuaternion(group.quaternion).add(group.position)),
        (t.lastHit = cue.time),
        (n.track = null))
    }
    for (let cue2 of cues)
      cue2.contact &&
        (cue2.contact.copy(cue2.worldHit).sub(group.position).applyQuaternion(r),
        cue2.p.copy(cue2.worldHead).sub(group.position).applyQuaternion(r),
        cue2.axis.copy(cue2.worldAxis).applyQuaternion(r),
        cue2.floorPoint && cue2.floorPoint.copy(cue2.worldFloor).sub(group.position).applyQuaternion(r))
    if (n.begin(g, m, time, C, power, held)) {
      let e =
        (skill.charge ? 0.55 + 0.45 * power : 1) *
        u(time, t.offset, t.offset + 0.075) *
        Math.max(u(time, t.clip.seconds, t.clip.seconds - 0.2), u(time - t.lastHit, 1.35, 0.88))
      ;(p.begin(g, time + held), n.fields?.begin(t, group), h(n, skill, void 0, t), p.end(e), n.end(e))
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
