import { validateMove } from './actions.js'
import { C as O } from '../skills/weapon-motions.js'
import {
  moveWithinArena,
  turnTowards,
  currentTarget,
  aimPoint,
  setAnimationClip,
  applyHitstop,
  addPoiseDamage,
  X as G,
  aa as landedStrike,
  clamp,
  lengthXZ,
  smoothStep01,
  easeOutCubic,
  hasMovement,
  directionYaw,
  distanceXZ,
  yawTo,
  relativeHeight,
} from './unit.js'
import { isMobilityAction } from './mobility.ts'
function T(t, s) {
  return s && t.air ? t.air : t
}
function X(t, s, c, i, n) {
  let e = aimPoint(c, i),
    l = t.moves[s],
    a =
      s === 'attack' &&
      i.combo > 0 &&
      i.comboEnds > i.clock &&
      i.combo < (i.comboAir ? l.air : l)?.steps?.length,
    r = a ? i.comboAir : n.air,
    o = T(l, r),
    u = a ? i.combo : 0,
    p = o.steps?.[u] ?? 0,
    x = o.steps?.[u + 1],
    d = o.hits.findIndex((k) => k.at >= p),
    w = distanceXZ(i, e),
    y = o.strafe && hasMovement(n.input) ? 0 : (o.approach ?? 0),
    m = o.landAt ?? o.hits.at(-1).at,
    z = x ? x - p + 0.06 : m - p + (s === 'attack' ? 0.24 : 0.32)
  ;((i.action = {
    id: s,
    offset: p,
    next: d,
    length: z,
    section: u,
    release: d,
    count: n.count,
    aimAtTarget: !!o.skill.shots || !!o.skill.aimAtTarget,
    start: i.clock,
    aerial: r,
    last: 0,
    dir: yawTo(i, e),
    reach: o.retreat ? -o.retreat : clamp(w - 1.95, 0, y),
    y: i.y,
  }),
    o.setup?.(i, i.action),
    (i.comboAir = r),
    (i.combo = o.steps ? u + 1 : 0),
    (i.comboEnds = i.clock + z + 0.35),
    (i.stride = null),
    o.launch && (i.air = i.clock + 0.92),
    c.emit('swing', i, i.x, i.y + 1, i.z, {
      skill: s,
      technique: o.skill.clip,
    }))
}
function Z(t, s, c, i, n) {
  if (!hasMovement(i)) return 0
  if (s.strafe) return (s.strafeUntil == null ? n : clamp(s.strafeUntil - c, 0, n)) * s.strafe
  if (!s.sidestep || t.aerial || t.landed !== t.next - 1) return 0
  let e = s.hits[t.next - 1].at,
    l = s.hits[t.next]
  if (l && l.at - e < 0.7) return 0
  let a = l ? l.at - 0.22 : t.length,
    r = Math.min(c, a) - Math.max(c - n, e + 0.1)
  return r <= 0 ? 0 : ((t.steered = t.next), r * s.sidestep * clamp(lengthXZ(i.x, i.z)))
}
function _(t, s, c, i, n, e, l, a) {
  let r = n.hits[0].at,
    o = n.steps ? 0.24 : Math.min(r, 0.62),
    u = easeOutCubic(e / o)
  ;(c.reach && moveWithinArena(t, s, c.dir, c.reach * (u - c.last)), (c.last = u))
  let p = Z(c, n, e, l, a),
    x = n.sidestep && !c.aerial && (c.next === n.hits.length || c.steered === c.next)
  if (n.pursue && !x && e >= o) {
    let y = clamp(distanceXZ(s, i) - 1.95, 0, n.pursue * a)
    moveWithinArena(t, s, yawTo(s, i), y)
  }
  if (n.strafe || n.sidestep) {
    let y = (c.strideOrigin ??= {})
    ;((y.x = s.x),
      (y.z = s.z),
      n.planted && (y.planted = e >= n.planted[0] && e < n.planted[1]),
      p && moveWithinArena(t, s, directionYaw(l), p))
  }
  if (!n.lift) return
  let d = clamp(e / (n.landAt ?? n.hits.at(-1).at)),
    w = n.launch ? smoothStep01(e / 0.4) * (1 - smoothStep01((e - 0.4) / 0.28)) : 4 * d * (1 - d)
  s.y = Math.max(s.y, c.y * (1 - d) + w * n.lift)
}
function N(t, s, c, i, n) {
  let e = i.skill.hits
  for (; c.release < e.length && n >= e[c.release];) {
    let l = c.release++
    if (c.id && c.id !== 'attack') {
      let { x: a, y: r, z: o, ground: u, yaw: p, team: x, zone: d, target: w, weapon: y, airJump: m } = s,
        z = {
          id: c.id,
          start: c.start,
          index: l,
          clip: i.clip,
          x: a,
          y: r,
          z: o,
          ground: u,
          yaw: p,
          team: x,
          zone: d,
          target: w,
          weapon: y,
          airJump: !!m,
          ranged: !0,
        }
      if (y === 'gunner' && s.projectile) {
        let k = s.projectile
        for (; k.nextShot;) k = k.nextShot
        k.nextShot = z
      } else s.projectile = z
    }
    s.weapon === 'bow' &&
      t.emit('arrow', s, s.x, s.y + 1.3, s.z, {
        index: l,
        technique: i.skill.clip,
      })
  }
}
function $(t, s, c) {
  if (c === 'heal') t.heal(s, t.capacity(s) * 0.12)
  else if (c === 'power') s.empower = 3
  else if (c === 'haste') {
    let { cooldown: i } = s.decks[s.weapon]
    for (let n of Object.keys(i))
      (s.mobility && isMobilityAction(n)) ||
        (n !== s.action.id && i[n] > s.clock && (i[n] = Math.max(s.clock, i[n] - 2)))
  } else s.immune = Math.max(s.immune, s.clock + O[c])
}
function U(t, s, c, i, n, e, l = c) {
  let a = n.hits[e],
    r = e === n.hits.length - 1,
    o = r && (i.id !== 'attack' || a.power > 40),
    u = n.skill.shots?.includes(e) ? 23 : (n.range ?? t.range),
    p = a.power * (i.damageScale ?? 1),
    x = c.empower ? p * 1.25 : p,
    d = {
      weapon: t.id,
      technique: n.skill.clip,
      index: e,
    }
  if (
    (n.antiAir && (d.antiAir = !0),
    t.id === 'gunner' && (n.lift || n.poseHeight) && (d.aerialShot = !0),
    a.hitStop != null && (d.hitStop = a.hitStop),
    a.hand && (d.hand = a.hand),
    a.overhead && (d.overhead = !0),
    !!landedStrike(s, c, x, u, o ? 'heavy' : 'hit', 1.46, d, l) &&
      (c.empower && c.empower--,
      (i.connected = !0),
      n.sidestep && (i.landed = e),
      r && n.strain && !c.ultimate))
  ) {
    let w = currentTarget(s, l)
    w && addPoiseDamage(s, w, n.strain, 0.74)
  }
}
function h(t, s, c, i, n, e) {
  for (; !s.result && i.next < n.hits.length && e >= n.hits[i.next].at;) {
    let l = i.next++
    if (n.support) {
      l === 0 && $(s, c, n.support)
      continue
    }
    n.hits[l].power && U(t, s, c, i, n, l)
  }
}
function v(t, s) {
  if (t.id === 'gunner')
    return {
      projectile(n, e, l) {
        if (e.action?.start === l.start) {
          if (e.action.next <= l.index) return
        } else if (!l.impact) {
          if (e.clock - l.start < s.hits[l.index].at) return
          ;((l.impact = !0), U(t, n, e, l, s, l.index, l))
          return
        }
        e.projectile = l.nextShot ?? null
      },
    }
  function c(n, e, l) {
    if (e.action?.start === l.start) {
      e.action.next > l.index && (e.projectile = null)
      return
    }
    let a = s.hits[l.index].at
    if (((l.time = e.clock - l.start), !l.impact && l.time >= a)) {
      let r = currentTarget(n, l)
      if (!r) {
        e.projectile = null
        return
      }
      ;((l.impact = {
        x: r.x,
        y: r.y,
        z: r.z,
      }),
        n.emit('skillAudio', e, l.x, l.y, l.z, {
          technique: s.skill.clip,
          contact: l.index,
          time: l.time,
        }),
        U(t, n, e, l, s, l.index, l))
    }
    l.time >= a + 0.32 && (e.projectile = null)
  }
  function i(n, e, l) {
    if (l.release === 0 && s.redraw) {
      let { cooldown: a } = e.decks[t.id]
      a[l.id] = Math.min(a[l.id], e.clock + s.redraw)
    }
  }
  return {
    onEvade: i,
    projectile: c,
    redraw: s.redraw,
  }
}
function rn(t, s) {
  let c = t.moves[s.id],
    i = O[c.support],
    n = !c.support && (t.id === 'bow' || (s.id !== 'attack' && (t.id === 'staff' || t.id === 'gunner')))
  return validateMove({
    ...s,
    ...(i && {
      protectionStart: c.hits[0].at,
      protectionDuration: i,
    }),
    ...(n && s.id !== 'attack' && v(t, c)),
    begin: (e, l, a) => X(t, s.id, e, l, a),
    step(e, l, a, r, o) {
      let u = aimPoint(e, l),
        p = T(t.moves[a.id], a.aerial),
        x = l.clock - a.start,
        d = p.sourceTime ? p.sourceTime(a, x) : a.offset + x
      ;(turnTowards(l, u, r * 26),
        _(e, l, a, u, p, x, o, r),
        p.poseHeight && (l.y = Math.max(l.y, p.poseHeight(d))),
        p.flight && (l.y = p.flight(d, a, l)),
        setAnimationClip(l, p.clip, d),
        p.audio.advance(e, l, a, d),
        n && N(e, l, a, p, d),
        h(t, e, l, a, p, d))
    },
  })
}
function pn(t, s, c = !1) {
  return {
    clip: t.clip,
    begin(i, n, e, l = 1) {
      let a = n.y > 0.15 && !!t.air,
        { skill: r } = T(t, a),
        o = distanceXZ(n, e)
      return (
        (n.stride = null),
        {
          technique: r.clip,
          t: 0,
          next: 0,
          release: 0,
          last: 0,
          aerial: a,
          y: n.y,
          aimAtTarget: s || !!r.shots || !!r.aimAtTarget,
          bonus: (t.comboBonus ?? 0) * (l - 1),
          reach: t.spacing == null ? Math.max(0, o - (s ? 10 : 2.2)) : o - t.spacing,
          dir: yawTo(n, e),
        }
      )
    },
    advance(i, n, e, l, a) {
      let r = (e.t += l),
        o = T(t, e.aerial),
        u = o.hits.at(-1).at,
        p = easeOutCubic(r / o.hits[0].at)
      for (
        moveWithinArena(i, n, e.dir, e.reach * (p - e.last)),
          e.last = p,
          turnTowards(n, a),
          n.y = e.aerial ? Math.max(1.7, e.y) * (1 - smoothStep01(r / u)) : e.y * (1 - p),
          o.flight ? (n.y = o.flight(r, e, n)) : o.height && (n.y += o.height(r)),
          setAnimationClip(n, o.clip, r),
          o.audio.advance(i, n, e, r),
          n.weapon === 'bow' && N(i, n, e, o, r),
          r < u &&
            i.restrain(a, {
              x: a.x,
              z: a.z,
              time: r,
              reel: 0.36,
              lead: 0.05,
              cycle: 0.28,
            });
        e.next < o.hits.length && r >= o.hits[e.next].at;
      ) {
        let x = e.next++,
          d = o.hits[x],
          w = e.next === o.hits.length
        e.overhead = w && !!o.skill.overhead
        let { armor: y } = a,
          m = G(i, a, e, d.power + (w ? e.bonus : 0), w)
        m > 0 && d.hitStop && applyHitstop(i, n, d.hitStop, a)
        let z = relativeHeight(n, a) + (w ? 0 : 1.3),
          k = c && (s || o.skill.shots?.includes(x))
        i.emit(w ? 'finish' : k ? 'bolt' : 'cut', n, a.x, z, a.z, {
          weapon: n.weapon,
          technique: o.skill.clip,
          index: x,
          damage: m,
          armor: y,
          overhead: e.overhead,
          impactPower: w ? m : 0,
        })
      }
      return r >= (o.duration ?? u + 0.45)
    },
  }
}
export { rn as a, pn as b }
