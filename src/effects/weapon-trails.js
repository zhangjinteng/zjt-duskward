import { a as P, d as q, e as h } from './hammer.js'
import { R as j, d as u } from './brush-strokes.js'
import { Ic as f } from '../vendor/three-webgl.js'
function createWeaponTrail(n) {
  let { group: i } = n,
    p = (n.layer = new P(i)),
    m = j(
      i,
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
  function A(a, g, C, F = [], L = 0, r) {
    let d = a.previewClip,
      s = d?.effect,
      l = a.motionState
    if (s)
      ((t?.clip !== d || t.start !== l?.start || t.tail || a.time < t.time) &&
        (m.reset(),
        n.clear(),
        (t = {
          clip: d,
          start: l?.start,
          offset: l?.offset ?? 0,
          cues: q(s.skill, s.track),
          lastHit: -1 / 0,
        })),
        (t.time = a.time),
        (t.power = l?.power ?? 1),
        (t.held = s.skill.charge ? Math.max(0, (l?.elapsed ?? 0) - a.time) : 0))
    else if (((t.tail = !0), (t.time += L), t.time - t.lastHit > 1.35)) return (b(), !1)
    let { skill: w, track: M } = t.clip.effect,
      { cues: y, time: c, power: k, held: Q } = t
    m.record(a, M, c, r)
    let H = y.at(-1)
    H.major && !H.contact && a.aimPoint && H.p.copy(a.aimPoint).sub(i.position).applyQuaternion(r).setY(0)
    for (let o of F) {
      if (o.actor !== a || o.technique !== w.clip || !(o.damage > 0 || o.impactPower > 0)) continue
      let e = y[o.index]
      !e ||
        e.contact ||
        ((e.worldHit = new f(o.x, o.y, o.z)),
        (e.contact = new f()),
        (e.worldHead = e.major
          ? e.worldHit.clone().setY(0)
          : m.point(e.time, 'tip', new f()).applyQuaternion(i.quaternion).add(i.position)),
        (e.worldAxis = e.axis.clone().applyQuaternion(i.quaternion)),
        e.floorPoint && (e.worldFloor = e.floorPoint.clone().applyQuaternion(i.quaternion).add(i.position)),
        (t.lastHit = e.time),
        (n.track = null))
    }
    for (let o of y)
      o.contact &&
        (o.contact.copy(o.worldHit).sub(i.position).applyQuaternion(r),
        o.p.copy(o.worldHead).sub(i.position).applyQuaternion(r),
        o.axis.copy(o.worldAxis).applyQuaternion(r),
        o.floorPoint && o.floorPoint.copy(o.worldFloor).sub(i.position).applyQuaternion(r))
    if (n.begin(g, m, c, C, k, Q)) {
      let e =
        (w.charge ? 0.55 + 0.45 * k : 1) *
        u(c, t.offset, t.offset + 0.075) *
        Math.max(u(c, t.clip.seconds, t.clip.seconds - 0.2), u(c - t.lastHit, 1.35, 0.88))
      ;(p.begin(g, c + Q), n.fields?.begin(t, i), h(n, w, void 0, t), p.end(e), n.end(e))
    }
    return !!s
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
