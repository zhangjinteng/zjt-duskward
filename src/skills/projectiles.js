import { x as P } from './attack-preview.js'
import { d as C, i as H } from '../effects/brush-strokes.js'
import { Hc as A, Ic as z } from '../vendor/three-webgl.js'
function U(Q, w = !1, g, S) {
  let t = D(Q, w, g, S),
    o
  function u(a, f, s, b, p, j, k) {
    if (a.projectile && a.projectileClip?.effect && a.projectileTarget) {
      if (!a.previewClip?.effect) return (o?.clear(), t.drawShot(a, f, s, b), !1)
      ;((o ??= D(Q, w)), o.drawShot(a, f, s, b))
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
function D(Q, w, g, S) {
  let t = new H(Q)
  t.fields = S
  let o = new A(),
    u = {
      position: new z(),
      quaternion: new A(),
    },
    a = new z(),
    f = new z(),
    s,
    b,
    p,
    j = -1
  ;((t.light.mesh.material.premultipliedAlpha = w),
    (t.group.name = 'Combat skills'),
    t.lamp.removeFromParent())
  function k(i, d, y, m, c) {
    let { group: r } = t
    ;(r.position.set(d, y, m),
      (r.rotation.y = c),
      (t.floorY = -y),
      (t.target = null),
      o.copy(r.quaternion).invert(),
      u.position.copy(i.position).sub(r.position).applyQuaternion(o),
      u.quaternion.multiplyQuaternions(o, i.quaternion))
  }
  function v(i) {
    !i ||
      i.intensity >= t.lamp.intensity ||
      (i.position.copy(t.lamp.position).applyQuaternion(t.group.quaternion).add(t.group.position),
      i.color.copy(t.lamp.color),
      (i.intensity = t.lamp.intensity))
  }
  function E(i, d, y, m) {
    s?.active && s.clear()
    let { projectile: c, projectileTarget: r } = i,
      { skill: q, track: n } = i.projectileClip.effect
    ;(k(d, c.x, c.y, c.z, c.yaw),
      (t.target = a.copy(r).sub(t.group.position).applyQuaternion(o)),
      t.begin(u, n, c.time, y, 1, !1) &&
        (q.drawShot(t, c.index), t.end(C(c.time - q.contacts[c.index], 0.32, 0.12))),
      v(m))
  }
  function T(i) {
    i && b !== i && (s?.dispose(), (b = i), (s = i(t)))
  }
  function F(i, d, y, m, c, r, q) {
    let n = i.previewClip
    if (((p !== n || i.time < j) && (p = null), (j = i.time), g?.skill && (g.active || !n?.effect))) {
      let { center: e, yaw: I = 0, time: J, skill: K } = g
      return (
        k(d, e?.x ?? 0, 0, e?.z ?? 0, I),
        t.begin(u, null, J, y, 1, !1) && (K.draw(t), t.end()),
        v(m),
        g.active
      )
    }
    let Y = w && n?.effect?.skill.weapon === 'gunner' ? null : n?.effect?.createCombatLayer
    if (Y || (!n?.effect && s?.active)) {
      ;(T(Y), k(d, i.x, 0, i.z, i.displayYaw ?? i.yaw))
      let e = s.draw(i, u, y, r, q, o)
      return (v(m), e)
    }
    if ((s?.active && s.clear(), !n?.effect)) return t.clear()
    let { skill: l, track: B } = n.effect,
      G = n.poseHeight ? i.y - n.poseHeight(i.time) : i.y
    k(d, i.x, G, i.z, i.displayYaw ?? i.yaw)
    let x = i.aimPoint
    if (l.landAtContact && !w) {
      if (!p && r?.length) {
        for (let e of r)
          if (!(e.actor !== i || e.technique !== l.clip || e.kind !== 'finish' || !(e.damage > 0))) {
            ;(f.set(e.x, e.y, e.z), (p = n))
            break
          }
      }
      if (p) t.target = a.copy(f).sub(t.group.position).applyQuaternion(o)
      else if (i.time >= l.contacts.at(-1)) return (t.clear(), !0)
    } else if (x && (l.ranged || l.shots?.length || l.aimAtTarget)) {
      if (l.diveAtShoulder && c && x.kind !== 'part') {
        if (!p) {
          let e = l.aim(f, l.hits.length - 1).y
          ;((f.copy(c).y += 1.22 - e), i.time >= l.contacts.at(-1) && (p = n))
        }
        a.copy(f)
      } else a.set(x.x, x.y, x.z)
      ;(a.sub(t.group.position).applyQuaternion(o), (t.target = a))
    }
    if (t.begin(u, B, i.time, y, 1, !1)) {
      let e = C(i.time, 0, 0.075) * C(i.time, n.seconds, n.seconds - 0.2)
      ;(e && (l.charge && P(t, l, 1, 0), l.draw(t, 1)), t.end(e))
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
