/** @import * as E from './contracts.ts' */
// 受击、格挡与落地反馈。
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { J as To, q as st, v as mo } from '../../animation/lion.js'
import { seededRandom } from '../../core/random.ts'
import {
  Fc as ze,
  Gc as Vector2,
  He as go,
  Ic as Vector3,
  Id as Us,
  Jd as Tt,
  Qc as Matrix4,
  Rd as ut,
  Sc as Object3D,
  Tc as Group,
  Vc as Color,
  Vd as Yt,
  _d as ShaderMaterial,
  j as be,
  m as De,
  md as MeshBasicMaterial,
  nd as Mesh,
  od as SkinnedMesh,
  rd as Ws,
  ue as PointLight,
} from '../../vendor/three-webgl.js'
import { clamp, lerp, smoothStep, q as TAU } from '../../animation/idle.ts'
import { Te, Nn, Xe, Ce } from './hazard-materials.js'
import { Dr, Er, Or } from './floor-effects.js'
import { ni, si } from './paw-trails.js'

/** @type {[number,number,number]} */
var Wo = [1, 0.37, 0.031],
  /** @type {[number,number,number]} */
  F0 = [1, 0.09, 0.025],
  /** @type {[number,number,number]} */
  ts = [0.046, 0.67, 1],
  /** @type {Record<string,E.HitProfile>} */
  Ne = {
    hit: {
      kind: 0,
      tint: Wo,
      size: 0.76,
      shake: 0.009,
      ripple: 0.12,
    },
    heavy: {
      kind: 0,
      tint: Wo,
      size: 1.31,
      shake: 0.048,
      ripple: 0.53,
    },
    hurt: {
      kind: 1,
      tint: F0,
      size: 1.19,
      shake: 0.062,
      ripple: 0.51,
    },
    guard: {
      kind: 2,
      tint: ts,
      size: 1.28,
      shake: 0.061,
      ripple: 0.58,
    },
    counter: {
      kind: 3,
      tint: [0.98, 0.73, 0.18],
      size: 1.54,
      shake: 0.076,
      ripple: 0.73,
    },
    bolt: {
      kind: 4,
      tint: ts,
      size: 0.53,
      shake: 0.003,
      ripple: 0,
    },
    graze: {
      kind: 5,
      tint: Wo,
      size: 0.46,
      shake: 0.006,
      ripple: 0.055,
    },
    strike: {
      kind: 5,
      tint: Wo,
      size: 0.79,
      shake: 0.017,
      ripple: 0.17,
    },
    break: {
      kind: 5,
      tint: Wo,
      size: 1.16,
      shake: 0.039,
      ripple: 0.36,
    },
    finish: {
      kind: 5,
      tint: [1, 0.6, 0.105],
      size: 1.54,
      shake: 0.06,
      ripple: 0.66,
    },
    volley: {
      kind: 4,
      tint: ts,
      size: 0.88,
      shake: 0.014,
      ripple: 0.18,
    },
  },
  os = 12
function _0(/** @type {E.Hit} */ n, /** @type {E.Frame} */ e, /** @type {E.BurstPoint|undefined} */ o) {
  let { kind } = n
  if (kind === 'hurt') return Ne.hurt
  if (kind === 'parry') return Ne.guard
  if (e.profile && n.joint && /** @type {number} */ (n.impact?.weight) > 0) {
    let { weight, armored } = /** @type {NonNullable<E.Hit["impact"]>} */ (n.impact)
    return kind === 'finish'
      ? Ne.finish
      : kind === 'bolt' && !n.finisher && weight < 0.55
        ? Ne.bolt
        : kind === 'cut' || armored || weight < 0.52
          ? Ne.graze
          : weight >= 0.75 || kind === 'heavy'
            ? Ne.break
            : Ne.strike
  }
  if (
    !(n.technique || n.impact === null) &&
    !(kind !== 'hit' && kind !== 'heavy' && kind !== 'bolt' && kind !== 'cut') &&
    !(n.actor !== e.player && n.actor?.side !== 'hero')
  )
    return o || e.battle.attack?.id === 'counter' || n.skill === 'counter'
      ? Ne.counter
      : kind === 'bolt'
        ? n.finisher
          ? Ne.volley
          : Ne.bolt
        : kind === 'heavy'
          ? Ne.heavy
          : Ne.hit
}
function j0() {
  return /** @type {E.Flash} */ ({
    start: new Vector3(),
    at: new Vector3(),
    local: new Vector3(),
    dir: new Vector3(),
    age: 1,
  })
}
function ai(/** @type {THREE.Scene} */ n, /** @type {THREE.PointLight} */ e) {
  let matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    t = Array.from(
      {
        length: os,
      },
      j0,
    ),
    r = si(n, os, matches),
    impulse2 = {
      center: new Vector3(),
      age: 1,
      strength: 0,
    },
    matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    l = 0,
    h = !1,
    /** @type {E.Flash|null} */
    d
  function g() {
    for (let f of t) ((f.age = 1), (f.joint = f.marker = f.surface = null))
    ;((d = null), (l = 0), (impulse2.age = 1), (impulse2.strength = 0), (h = !1), r(t))
  }
  function m(/** @type {E.Position&Partial<E.Hit>} */ position2, /** @type {E.HitProfile} */ profile, /** @type {E.Frame} */ v, /** @type {E.Slash|null} */ u) {
    let w = t[l % os]
    ;((w.seed = ++l * 1.97), (w.age = 0), (w.profile = profile))
    let b = profile === Ne.hurt || profile === Ne.guard,
      position3 = b ? v.boss : (position2.actor ?? v.player)
    if (
      (w.start.set(position2.x, position2.y, position2.z),
      w.at.copy(w.start),
      (w.surface = position2.coat),
      (w.vertex = position2.vertex),
      (w.joint = w.surface ? null : position2.joint),
      (w.marker = b ? v.player.chest : null),
      w.joint
        ? w.local.copy(w.at).applyMatrix4(matrix4.copy(w.joint.matrixWorld).invert())
        : w.marker && w.local.subVectors(w.at, w.marker),
      position3.chest ? w.dir.subVectors(w.start, position3.chest) : w.dir.set(position2.x - position3.x, position2.y - position3.y - 1.25, position2.z - position3.z),
      w.dir.normalize(),
      profile.kind === 5)
    ) {
      let angle = position3.displayYaw ?? position3.yaw,
        S = /** @type {NonNullable<E.Hit["impact"]>} */ (position2.impact).side ?? 1
      ;(w.dir.multiplyScalar(-0.66),
        (w.dir.x += Math.cos(angle) * S * 0.72),
        (w.dir.z -= Math.sin(angle) * S * 0.72),
        (w.dir.y = /** @type {NonNullable<E.Hit["impact"]>} */ (position2.impact).overhead ? -0.32 : 0.41),
        position2.kind !== 'bolt' && vector32.lengthSq() > 0.01 && w.dir.addScaledVector(vector32, 0.22))
    } else
      b && u && w.at.distanceToSquared(u.tip) < 2.8 && u.velocity.lengthSq() > 0.1
        ? w.dir.lerp(u.velocity, 0.76)
        : !b && profile.kind !== 4 && vector32.lengthSq() > 0.01 && w.dir.lerp(vector32, 0.78)
    return (
      w.dir.lengthSq() < 0.01 && w.dir.set(Math.sin(position3.yaw), 0.1, Math.cos(position3.yaw)),
      w.dir.normalize(),
      (impulse2.age > 0.14 || impulse2.strength <= profile.ripple) && ((d = w), (impulse2.age = 0), (impulse2.strength = profile.ripple)),
      profile.shake
    )
  }
  function c(/** @type {number} */ f, /** @type {E.Frame} */ y, /** @type {E.Hit[]} */ v, /** @type {E.Slash|null} */ u, /** @type {E.BurstPoint|undefined} */ position2) {
    impulse2.age += f
    for (let S of t)
      S.age > 0.63 ||
        ((S.age += f),
        S.surface
          ? S.surface.getVertexPosition(/** @type {number} */ (S.vertex), S.at).applyMatrix4(S.surface.matrixWorld)
          : S.joint
            ? S.at.copy(S.local).applyMatrix4(S.joint.matrixWorld)
            : S.marker && S.at.addVectors(S.local, S.marker))
    let { player } = y
    ;(vector32.setScalar(0),
      player.tip && (h && vector3.distanceToSquared(player.tip) < 16 && vector32.subVectors(player.tip, vector3).normalize(), vector3.copy(player.tip)),
      (h = !!player.tip))
    let x = 0,
      T = !1
    if (y.phase !== 'entry') {
      for (let position3 of v) {
        let z = _0(position3, y, position2)
        !z || !Number.isFinite(position3.x + position3.y + position3.z) || ((x = Math.max(x, m(position3, z, y, u))), (T = !0))
      }
      if (position2 && !T) {
        let S = position2.chest ?? {
          x: position2.x,
          y: (position2.y ?? 0) + 1.25,
          z: position2.z,
        }
        x = m(S, Ne.counter, y, u)
      }
    }
    if ((d && impulse2.center.copy(d.at), !matches))
      for (let S of t) {
        if (S.age > 0.17) continue
        let intensity = (S.profile.kind === 5 ? 6.5 : 11) * S.profile.size ** 2 * Math.exp(-16 * S.age)
        intensity <= e.intensity ||
          ((e.intensity = intensity),
          e.color.setRGB(...S.profile.tint),
          e.position.copy(S.at).addScaledVector(S.dir, -0.26))
      }
    return (r(t), matches ? 0 : x)
  }
  return {
    update: c,
    reset: g,
    impulse: impulse2,
  }
}
/** @type {Record<string,E.SparkStyle>} */
var ri = {
    clamp: {
      color: 16763510,
      spark: 17,
      speed: 6,
      spread: TAU,
      lift: 3.2,
      light: 6,
      ripple: 0.49,
    },
    wrench: {
      color: 16773069,
      spark: 8,
      speed: 8,
      spread: 1.23,
      lift: 2.6,
    },
    fling: {
      color: 16768671,
      spark: 20,
      speed: 12,
      spread: 1.64,
      lift: 4.8,
      light: 4,
      ripple: 0.32,
    },
    slam: {
      color: 16754760,
      spark: 43,
      speed: 17,
      spread: TAU,
      lift: 6.8,
      light: 19,
      ripple: 1.28,
    },
    bounce: {
      color: 16760174,
      spark: 12,
      speed: 8,
      spread: 3.6,
      lift: 3.7,
      light: 4,
    },
  },
  I0 = {
    color: 16772309,
    spark: 2,
    speed: 2.9,
    spread: 2.8,
    lift: 1.3,
  },
  W0 = {
    color: 16760424,
    spark: 4,
    speed: 5.2,
    spread: 2.5,
    lift: 2.2,
  }
/** @param {E.Layout} layout @param {E.Ground} e @param {E.Fractures} o @param {()=>E.Spark} r */
function ii({ floorAt }, e, o, /** @type {THREE.PointLight} */ t, r) {
  let matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    s = seededRandom(87341),
    /** @type {E.SparkBurst[]} */
    i = [],
    impulse2 = {
      age: 1,
      center: new Vector3(),
      strength: 0,
    },
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    /** @type {E.Frame['grab']} */
    d,
    /** @type {string} */ g
  function m(/** @type {string} */ w, /** @type {E.BurstPoint} */ position2, /** @type {number} */ x) {
    Object.hasOwn(ri, w) &&
      i.push({
        name: w,
        x: position2.x,
        y: position2.y ?? 0,
        z: position2.z,
        weight: clamp(x, 0.5, 1.4),
      })
  }
  function c(/** @type {E.Position} */ position2, /** @type {E.SparkStyle} */ b, /** @type {number} */ x, /** @type {number} */ T) {
    let S = Math.round(b.spark * T * (matches ? 0.35 : 1)),
      floor = floorAt(position2.x, position2.z)
    for (let index = 0; index < S; index++) {
      let position3 = r(),
        angle = x + (s() - 0.5) * b.spread,
        k = b.speed * T * (0.35 + s() * 0.65),
        F = 0.04 + 0.21 * s()
      ;((position3.x = position2.x + Math.sin(angle) * F),
        (position3.z = position2.z + Math.cos(angle) * F),
        (position3.y = position2.y + 0.049 + 0.094 * s()),
        (position3.dx = k * Math.sin(angle)),
        (position3.dz = k * Math.cos(angle)),
        (position3.dy = b.lift * (0.17 + s() * 0.83)),
        (position3.floor = floor),
        (position3.fresh = !0),
        (position3.life = position3.duration = 0.097 + s() * (0.082 + 0.016 * b.speed)),
        (position3.hue = index % 5 ? b.color : 16774607),
        (position3.size = (0.006 + s() * 0.009) * T))
    }
  }
  function f(/** @type {E.SparkBurst} */ w, /** @type {E.Frame} */ { boss, grab }) {
    let { x: T, y: S, z, name, weight } = w,
      M = ri[name],
      angle = grab?.yaw ?? boss.yaw,
      F = Math.sign(/** @type {number} */ (grab?.shake)) || grab?.side || 1,
      A = name === 'wrench' ? boss.yaw + F * TAU * 0.25 : angle
    if (
      (c(w, M, A, weight),
      M.ripple && ((impulse2.age = 0), (impulse2.strength = M.ripple * weight), impulse2.center.set(T, S + 0.18, z)),
      M.light &&
        !matches &&
        t.intensity < M.light * weight &&
        (t.position.set(T, S + 0.42, z), t.color.setHex(M.color), (t.intensity = M.light * weight)),
      name === 'slam')
    ) {
      o.strike(T, z, angle, 3.86 * weight, !1, !1)
      for (let C of [-1, 1]) {
        let sine = Math.sin(angle + C * 1.18),
          cosine = Math.cos(angle + C * 1.18)
        ;(vector32.set(T + 0.46 * sine, S, z + 0.46 * cosine), e.scatter(vector32, sine, cosine, 0.79 * weight))
      }
    } else name === 'bounce' && e.scatter(w, Math.sin(angle), Math.cos(angle), 0.64 * weight)
  }
  function y(/** @type {E.Frame['grab']} */ w) {
    if (!w || w.phase === 'hold') {
      d = null
      return
    }
    let { point, age, land } = w,
      S = w.phase === 'ground'
    if (d !== w || g !== w.phase || (S && point.y > 0.64)) {
      ;((d = w), (g = w.phase), vector3.copy(point))
      return
    }
    let z = S ? 0.21 : 0.54,
      P = vector3.distanceTo(point)
    if (P > 4) {
      vector3.copy(point)
      return
    }
    let angle = Math.atan2(point.x - vector3.x, point.z - vector3.z),
      M = Math.sin(angle) * z,
      k = Math.cos(angle) * z
    for (let F = P; F >= z; F -= z)
      if ((vector3.lerp(point, z / F), S)) {
        let fraction = clamp(1 - (age - land) / 0.67),
          C = floorAt(vector3.x, vector3.z)
        if (C === null || fraction < 0.15) continue
        ;(vector32.set(vector3.x, C, vector3.z),
          e.scrape(vector32, M, k, z, fraction),
          e.scatter(vector32, -M, -k, 0.54 * fraction, !0),
          c(vector32, W0, angle + Math.PI, fraction))
      } else c(vector3, I0, angle + Math.PI, 0.8)
  }
  function v(/** @type {number} */ w, /** @type {E.Frame} */ b) {
    impulse2.age += w
    for (let x of i) f(x, b)
    ;((i.length = 0), y(b.grab))
  }
  function u() {
    ;((d = null), (i.length = 0), (impulse2.age = 1), (impulse2.strength = 0))
  }
  return {
    burst: m,
    update: v,
    reset: u,
    impulse: impulse2,
  }
}
/** @type {Record<string,{color:number;sparks:number;power:number;shake:number}>} */
var ci = {
    evade: {
      color: 7722495,
      sparks: 8,
      power: 0.53,
      shake: 0,
    },
    win: {
      color: 16774607,
      sparks: 72,
      power: 2.4,
      shake: 0.083,
    },
    swipe: {
      color: 16758857,
      sparks: 10,
      power: 0.78,
      shake: 0.013,
    },
    flood: {
      color: 16757042,
      sparks: 46,
      power: 2.1,
      shake: 0.059,
    },
  },
  q0 = new Map([
    ['hit', 0.014],
    ['heavy', 0.038],
    ['hurt', 0.063],
    ['parry', 0.075],
  ])
function U0(/** @type {E.Layout['floorAt']} */ n, /** @type {E.Point&{yaw:number}} */ position2, /** @type {IdleTypes.PlanarPoint} */ position3, /** @type {THREE.Object3D|undefined} */ t, /** @type {E.Ground['scatter']} */ r) {
  let sine = Math.sin(position2.yaw),
    cosine = Math.cos(position2.yaw)
  function i(/** @type {string} */ c, /** @type {number} */ f) {
    let objectByName = t?.getObjectByName(c)
    return objectByName ? new Vector3().setFromMatrixPosition(objectByName.matrixWorld) : new Vector3(position2.x + sine * f, 0, position2.z + cosine * f)
  }
  let position4 = i('Chest', 1.04),
    l = i('Pelvis', -0.95),
    h = new Vector3().subVectors(position4, l)
  ;((h.y = 0), h.lengthSq() < 0.04 && h.set(sine, 0, cosine), h.normalize())
  let vector3 = new Vector3()
  function g(/** @type {THREE.Vector3} */ c, /** @type {number} */ f, /** @type {number} */ y) {
    vector3.set(c.x + h.z * f, 0, c.z - h.x * f)
    let v = n(vector3.x, vector3.z)
    v !== null && ((vector3.y = v), r(vector3, h.z * f, -h.x * f, y))
  }
  ;(g(position4, 0, 1.03), g(l, 0, 0.73))
  for (let c of [-1, 1]) (g(position4, c * 0.68, 0.59), g(l, c * 0.46, 0.39))
  let magnitude = Math.hypot(position4.x - position3.x, position4.z - position3.z)
  return 0.088 * (1 - ze.smoothstep(magnitude, 3.4, 22))
}
function li(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
  let { floorAt } = e,
    t = seededRandom(33921),
    r = ni(n, e, t),
    a = Er(n, e, r),
    s = Dr(n, e),
    i = Or(r, a, s, floorAt),
    p = Array.from(
      {
        length: 136,
      },
      () => /** @type {E.Spark} */ ({
        life: 0,
      }),
    ),
    l = Xe(
      n,
      'Impact sparks',
      new ut(),
      new MeshBasicMaterial({
        transparent: !0,
        depthWrite: !1,
        blending: De,
        toneMapped: !1,
      }),
      p.length,
    ),
    object3D = new Object3D(),
    color = new Color(),
    vector3 = new Vector3(),
    vector32 = new Vector3(0, 1, 0),
    pointLight = new PointLight(16757331, 0, 5)
  n.add(pointLight)
  let f = ai(n, pointLight),
    y = ii(e, r, a, pointLight, T),
    /** @type {E.Burst[]} */
    v = [],
    /** @type {(E.Point&{yaw:number})|null} */
    u,
    w = 0,
    b = 0,
    x = 0
  function T() {
    return p[b++ % p.length]
  }
  function S(/** @type {string} */ M, /** @type {E.BurstPoint} */ point, /** @type {E.Attack|undefined} */ attack, A = 1) {
    ;(y.burst(M, point, A),
      M === 'collapse' && (u = /** @type {E.Point&{yaw:number}} */ (point)),
      (M === 'land' || M === 'counter' || Object.hasOwn(ci, M)) &&
        v.push({
          name: M,
          point,
          attack,
        }))
  }
  /** @param {E.Burst} effect @param {E.Frame} A */
  function z({ name, point, attack }, A) {
    if (name === 'land' && attack?.caught) return
    if (
      (name === 'swipe' || name === 'land'
        ? i.start(attack, A) || (s.impact(attack, point), (w = Math.max(w, a.impact(attack, point) ?? 0)))
        : name === 'flood' && s.impact(attack, point),
      name === 'land')
    ) {
      if (point === A.sun) {
        let X = vector3.set(point.x, 0, point.z)
        ;(r.scatter(X, 0, 0, 0.86), (w = Math.max(w, 0.047)))
      }
      return
    }
    let C = name === 'swipe',
      j = r.slash(),
      { color: W, sparks, power, shake: shake2 } = ci[name],
      R = name === 'evade' || name === 'win' ? 0.24 : 1.16,
      position2 = vector3.set(point.x, (point.y ?? 0) + R, point.z)
    C && j && position2.copy(j.tip)
    let Y = C && j ? Math.atan2(j.velocity.x, j.velocity.z) : 0,
      floor = floorAt(position2.x, position2.z)
    for (let index = 0; index < sparks; index++) {
      let angle = C ? Y + (t() - 0.5) * 1.2 : t() * TAU,
        J = (1.7 + t() * 5.4) * power,
        position3 = T()
      ;((position3.x = position2.x),
        (position3.y = position2.y),
        (position3.fresh = !0),
        (position3.z = position2.z),
        (position3.dx = Math.sin(angle) * J),
        (position3.dy = C ? -t() * 5 : (t() * 6.2 - 1.4) * power),
        (position3.dz = Math.cos(angle) * J),
        (position3.floor = floor),
        (position3.life = position3.duration = (C ? 0.066 : 0.14) + t() * 0.18 * power),
        (position3.hue = W),
        (position3.size = 0.009 + t() * 0.015))
    }
    ;(pointLight.intensity < power * 9 && ((pointLight.intensity = power * 9), pointLight.color.setHex(W), pointLight.position.set(position2.x, position2.y + 0.19, position2.z)),
      name === 'flood' && (w = Math.max(w, shake2)),
      (x = Math.max(x, shake2)))
  }
  function P(/** @type {number} */ M, /** @type {E.Frame} */ k, /** @type {E.Model|undefined} */ F) {
    pointLight.intensity *= Math.exp(-17 * M)
    let A = u ? U0(floorAt, u, k.player, F?.root, r.scatter) : 0
    ;((u = null), y.update(M, k))
    let C = r.update(M, k, F),
      j = r.events(k)
    if (((w = Math.max(C, A)), (x = Math.max(x * Math.exp(-14 * M), w)), k.hunt && !k.integrated)) {
      ;(f.reset(), (pointLight.intensity = 0))
      for (let I of j) x = Math.max(x, q0.get(I.kind) ?? 0)
    } else {
      let I
      for (let _ of v) _.name === 'counter' ? (I = _.point) : z(_, k)
      ;((w = Math.max(w, i.update(M, k))),
        (x = Math.max(x, w)),
        (x = Math.max(x, f.update(M, k, j, r.slash(), I))))
    }
    ;(a.update(M, k.profile ? j : k.battle.events), s.update(M, k), (v.length = 0))
    let W = 0
    for (let position2 of p) {
      if (position2.life <= 0) continue
      let _ = position2.fresh ? 0 : M
      if (((position2.fresh = !1), (position2.life -= _), position2.life <= 0)) continue
      ;((position2.x += position2.dx * _),
        (position2.z += position2.dz * _),
        (position2.y += position2.dy * _),
        (position2.dy -= _ * 23),
        position2.floor !== null &&
          position2.y < position2.floor &&
          floorAt(position2.x, position2.z) === position2.floor &&
          ((position2.y = position2.floor + 0.013), (position2.dy *= -0.28), (position2.dx *= 0.67), (position2.dz *= 0.67)))
      let fraction = clamp((1.8 * position2.life) / position2.duration)
      vector3.set(position2.dx, position2.dy, position2.dz)
      let R = Math.min(0.21, vector3.length() * 0.015)
      ;(object3D.position.set(position2.x, position2.y, position2.z),
        object3D.scale.set(position2.size * fraction, fraction * R, position2.size * fraction),
        object3D.quaternion.setFromUnitVectors(vector32, vector3.normalize()),
        object3D.updateMatrix(),
        l.setMatrixAt(W, object3D.matrix),
        l.setColorAt(W++, color.setHex(position2.hue).multiplyScalar(fraction * 1.84)))
    }
    return (Ce(l, W), j)
  }
  function V() {
    ;(r.reset(), i.reset(), y.reset(), f.reset(), a.reset(), s.reset(), (v.length = 0), (u = null))
    for (let M of p) M.life = 0
    ;((w = x = pointLight.intensity = b = 0), Ce(l, 0))
  }
  return {
    burst: S,
    slash: r.slash,
    get impulse() {
      if (y.impulse.age < 0.36) return y.impulse
      let impulse2 = f.impulse,
        impulse3 = s.impulse
      return impulse2.age < 0.36 && impulse2.strength > 0 && (impulse3.age > 0.14 || impulse2.strength >= impulse3.strength) ? impulse2 : impulse3
    },
    update: P,
    reset: V,
    get ground() {
      return w
    },
    get shake() {
      return x
    },
  }
}
var L0 = `
  varying vec3 wall;
  void main(){
    wall = (modelMatrix * vec4(position,1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(wall,1.);
  }
`,
  R0 =
    Te +
    `
  varying vec3 wall;
  uniform vec2 hero;
  uniform float seconds, charge;
  void main(){
    float proximity=1.-smoothstep(.52,4.5,length(wall.xz-hero));
    float front=smoothstep(2.8,6.5,length(cameraPosition.xz-wall.xz));
    float pulse=.24+proximity*.65+charge*.31;
    float h=max(0.,wall.y);
    vec2 p=wall.xz*1.4;
    vec2 tangent=normalize(vec2(-p.y,p.x));
    vec2 q=p+tangent*(seconds*-1.2-h*1.76);
    float swells=wind(p*.48+vec2(.26,-.37)*seconds);
    float ripple=wind(q*2.3+vec2(0.,h*2.2-seconds*.93));
    float crest=(.08+.53*swells*swells+.15*ripple)*pulse;
    float flare=exp(-h*4.8/(crest+.064));
    float arc=wisp(h-crest,.008)*smoothstep(.28,.72,swells);
    float heat=exp(-h*1.5/(crest+.06))*ripple;
    float veil=1.-smoothstep(.04,1.,h);
    vec3 gold=vec3(3.4,1.31,.22)*flare+vec3(1.8,.45,.06)*heat;
    gold+=vec3(2.2,1.36,.48)*(.35+pulse)*arc;
    gl_FragColor=vec4(gold,front*veil*(.55+.4*proximity+.13*charge));
    #include <colorspace_fragment>
  }
`
function pi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ { radius }) {
  let uniforms = {
      seconds: {
        value: 0,
      },
      charge: {
        value: 0,
      },
      hero: {
        value: new Vector2(),
      },
    },
    shaderMaterial = new ShaderMaterial({
      uniforms,
      vertexShader: L0,
      fragmentShader: R0,
      transparent: !0,
      depthWrite: !1,
      blending: De,
      side: be,
      forceSinglePass: !0,
    }),
    mesh = new Mesh(new Tt(radius + 0.23, radius + 0.065, 1.15, 224, 1, !0), shaderMaterial)
  return (
    (mesh.name = 'Brass rim \xB7 heat'),
    (mesh.position.y = 0.575),
    n.add(mesh),
    (/** @type {E.Frame} */ a, /** @type {number} */ s) => {
      ;((mesh.visible = a.integrated && a.phase === 'fight'),
        (uniforms.seconds.value = a.time),
        (uniforms.charge.value = s),
        uniforms.hero.value.set(a.player.x, a.player.z))
    }
  )
}
function B0(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ { bridgeStart, radius }, /** @type {E.Model} */ t) {
  if (!t?.runClip) return () => {}
  let objectByProperty = /** @type {THREE.Object3D} */ (t.root.getObjectByProperty('name', 'Root')),
    a = /** @type {E.Fur} */ (/** @type {E.Fur[]} */ (t.root.getObjectsByProperty('isSkinnedMesh', !0)).find((c) => c.material.name === 'Sable')),
    s = objectByProperty.clone(),
    map = new Map()
  s.traverse((c) => {
    /** @type {THREE.Bone} */ (c).isBone ? ((c.matrixWorldAutoUpdate = !0), map.set(c.name, c)) : (c.visible = !1)
  })
  let p = new Ws(
      a.skeleton.bones.map((bone) => map.get(bone.name)),
      a.skeleton.boneInverses,
    ),
    group = new Group()
  group.name = 'Lion \xB7 returning shadow'
  let meshBasicMaterial = new MeshBasicMaterial({
    color: 1576734,
    side: be,
  })
  meshBasicMaterial.onBeforeCompile = (material) => {
    material.vertexShader = material.vertexShader.replace(
      '#include <skinning_vertex>',
      `#include <skinning_vertex>
 transformed.x -= .61 * transformed.y;`,
    )
  }
  let skinnedMesh = new SkinnedMesh(a.geometry, meshBasicMaterial)
  ;((skinnedMesh.frustumCulled = !1), skinnedMesh.bind(p, a.bindMatrix), group.add(s, skinnedMesh), n.add(group))
  let g = new go(group),
    m = g.clipAction(t.runClip).play()
  return (
    (m.paused = !0),
    (/** @type {THREE.Vector3} */ position2, /** @type {number} */ f) => {
      if (((group.visible = f > 0), !group.visible)) return
      let v = f * 7.63,
        u = Math.max(1, Math.hypot(position2.x, position2.z - radius)),
        angle = Math.atan2(-position2.x, radius - position2.z),
        b = Math.min(v / u, 1),
        x = lerp(position2.z, radius, b) + Math.max(v - u, 0)
      if (((group.visible = x < bridgeStart), !group.visible)) return
      let T = 0.225 * smoothStep(f / 0.18)
      ;(group.position.set(lerp(position2.x, 0, b), 0.052, x),
        (group.rotation.y = angle * (1 - smoothStep((v - u + 1.28) / 2.56))),
        group.scale.set(T, 0.005, T),
        (m.time = ((v / 0.98) % 1) * t.runClip.duration),
        g.update(0))
    }
  )
}
function fi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {E.Model} */ o) {
  let t = B0(n, e, o),
    vector3 = new Vector3(),
    /** @type {E.Frame|undefined} */ a,
    s = [-1, 1].map((side) => {
      let group = new Group(),
        l = new Yt(0.54, 24, 18, 0, Math.PI)
      l.rotateY(side * Math.PI * 0.5)
      let mesh = new Mesh(
          l,
          new MeshBasicMaterial({
            color: 591388,
            side: be,
          }),
        ),
        mesh2 = new Mesh(
          new Us(0.54, 28),
          new MeshBasicMaterial({
            color: 16767610,
            side: be,
            toneMapped: !1,
          }),
        )
      return (
        (mesh2.rotation.y = Math.PI * 0.5),
        group.add(mesh, mesh2),
        n.add(group),
        {
          part: group,
          side,
        }
      )
    })
  return (/** @type {E.Frame} */ i, /** @type {THREE.Vector3} */ p, /** @type {THREE.PerspectiveCamera} */ l) => {
    let h = !i.hunt && i.phase === 'victory'
    ;(h || (a = void 0), h && a !== i && ((a = i), i.sun ? vector3.set(i.sun.x, 0.7, i.sun.z) : vector3.copy(p)))
    let endAge = i.endAge,
      visible = h && endAge < 1.23
    for (let { part, side } of s) {
      if (((part.visible = visible), !visible)) continue
      let fraction = smoothStep(endAge / 0.62)
      ;(part.position.copy(vector3),
        part.quaternion.copy(l.quaternion),
        part.translateX(side * (0.012 + fraction * 0.94)),
        part.translateY(0.57 * fraction - 0.68 * endAge * endAge),
        part.rotateY(-side * 0.82 * fraction),
        part.rotateZ(side * 0.61 * fraction),
        part.scale.setScalar(0.81 * (1 - smoothStep((endAge - 0.42) / 0.81))))
    }
    t(vector3, h ? endAge - 0.43 : 0)
  }
}
var di = new Map([
  ['vice', ['Jaw']],
  ['hunt-bite', ['Jaw']],
  ['horn-hook', ['Head']],
  ['shoulder-roll', ['Upper_FL', 'Upper_FR']],
  ['furrows', ['Paw_FL', 'Paw_FR']],
  ['mule-kick', ['Paw_HL', 'Paw_HR']],
  ['headlong', ['Head']],
  ['hunt-rush', ['Head']],
  ['pounce', ['Paw_FL', 'Paw_FR']],
  ['hunt-pounce', ['Paw_FL', 'Paw_FR']],
  ['bank-shot', ['Paw_FL', 'Paw_FR']],
  ['cutoff', ['Upper_FL', 'Upper_FR']],
  ['overrun', ['Paw_HL', 'Paw_HR']],
  ['tail-scythe', ['Tail_17']],
  ['sundial', ['Tail_17']],
  ['skewer', ['Tail_17']],
  ['stone-skip', ['Tail_17']],
  ['fault-line', ['Tail_17']],
  ['black-noon', ['Paw_FL', 'Paw_FR']],
  ['the-long-jump', ['Paw_FL', 'Paw_FR']],
  ['gutter', ['Head']],
  ['sun-dog', ['Jaw']],
])
function G0(/** @type {E.Model} */ n, /** @type {E.Edge} */ e) {
  if (!n) return () => {}
  let map = new Map(),
    set = new Set([...di.values()].flat())
  for (let a of set) {
    let objectByName = n.root.getObjectByName(a)
    if (!objectByName) continue
    let points = Array.from(
      {
        length: 14,
      },
      () => new Vector3(),
    )
    map.set(a, {
      bone: objectByName,
      points,
    })
  }
  /** @type {E.Attack|undefined} */
  let r
  return (/** @type {E.Attack} */ a) => {
    let s = di.get(a?.key)
    if (!s) return
    let i = a.active > 0.37 ? 0.11 : 0.19,
      p = a.wind - a.elapsed,
      fraction = smoothStep(1 - p / (a.key === 'bank-shot' || a.key === 'the-long-jump' ? a.wind * 0.7 : 0.51))
    for (let h of s) {
      let d = map.get(h)
      if (!d) continue
      let { points: points2, bone } = d
      if (r !== a) for (let points2Item of points2) points2Item.t = -1 / 0
      if (a.elapsed !== points2[0].t) {
        let c = points2.pop()
        ;(bone.getWorldPosition(c), (c.t = a.elapsed), points2.unshift(c))
      }
      for (let index = 1; index < points2.length; index++) {
        let f = (1 - (a.elapsed - points2[index].t) / i) * fraction
        if (f <= 0 || !Number.isFinite(f)) break
        let y = (a.key === 'tail-scythe' ? 0.087 : 0.057) * f
        e(points2[index - 1], points2[index], y, a.key === 'tail-scythe' ? 7532031 : 16762233, f * 0.92)
      }
    }
    r = a
  }
}
/** @param {E.Layout} layout @param {E.Attack} e @param {E.Batch} o */
function D0({ radius }, e, o) {
  let yaw = e.track.yaw,
    fraction = clamp((e.elapsed - 0.62) / 0.19)
  if (fraction)
    for (let index = 0; index < 152; index++) {
      let s = (index * 0.617 + e.elapsed * (1 + (index % 3))) % 1,
        position2 = st(e.track, yaw, e.wave + Math.sin(index) * To.width * 0.4, radius * Math.sin(index * 71.15)),
        p = 0.021 * (1 - s) * fraction
      position2.x ** 2 + position2.z ** 2 > radius * radius ||
        o.add(position2.x, 0.06 + 0.42 * s, position2.z, p, p * 11, p, -0.94, yaw, 0, index % 3 ? 16761449 : 6614015, 1.38)
    }
}
function E0(/** @type {E.Layout} */ n, /** @type {E.Batch} */ e, /** @type {E.Batch} */ o) {
  let { radius } = n,
    r = seededRandom(34187),
    a = Array.from(
      {
        length: 108,
      },
      () => ({
        shift: r(),
        phase: r(),
        speed: r() * 7 + 4,
        width: r() * 0.015 + 0.006,
        spin: r() * 6.28,
      }),
    ),
    /** @type {E.Zone[]} */ s = [],
    /** @type {(E.Point&{angle:number;speed:number;rise:number;size:number;hue:number})[]} */
    i = []
  function p(/** @type {E.Outline} */ g) {
    mo(g) || s.push(/** @type {E.Zone} */ (g))
  }
  /** @type {E.Attack|null|undefined} */
  let l,
    /** @type {number} */
    /** @type {number} */ h,
    d = 0
  return (/** @type {E.Attack|null} */ g, /** @type {E.Frame} */ m) => {
    if (
      ((m.phase !== 'fight' || m.time < d) && ((i.length = 0), (l = void 0)),
      (d = m.time),
      (s.length = 0),
      g && !g.shade && Nn(n, g, p),
      s.length)
    ) {
      let f = /** @type {E.Attack} */ (g).elapsed >= /** @type {E.Attack} */ (g).wind && /** @type {E.Attack} */ (g) !== l
      f && ((l = g), (h = m.time), (i.length = 0))
      let fraction = clamp(/** @type {E.Attack} */ (g).elapsed / /** @type {E.Attack} */ (g).wind),
        v = Math.round(14 + 94 * smoothStep(fraction)),
        u = 0.092 + 0.54 * smoothStep((fraction - 0.34) / 0.64)
      for (let index = 0; index < v; index++) {
        let b = a[index],
          x = s[index % s.length],
          T = x.shape === 'arc',
          S = T ? 2 * x.outer * x.arc : x.length,
          z = (b.phase + /** @type {E.Attack} */ (g).elapsed * (1.3 + b.shift)) % 1,
          P = (b.shift + (/** @type {E.Attack} */ (g).elapsed * b.speed) / Math.max(S, 1.5)) % 1,
          V = b.phase * 0.14,
          M = T ? x.yaw + x.arc * (2 * P - 1) : x.yaw,
          position2 = T ? st(x, M, x.outer - V) : st(x, M, x.length * P, Math.sign(b.phase - 0.5) * (x.width - V))
        if (position2.x * position2.x + position2.z * position2.z > radius * radius) continue
        let F = T ? M + Math.PI * 0.5 : M,
          A = x.active ? 1 : u,
          C = 4 * z * (1 - z),
          j = b.width * C,
          hue = x.kind === 'low' ? 12185087 : index % 4 ? 16756040 : 16772541
        e.add(
          position2.x,
          0.05 + C * b.phase * (0.043 + A * 0.22),
          position2.z,
          j,
          j * (3 + b.speed * 0.68),
          j,
          1.4 - 0.28 * z,
          F,
          0,
          hue,
          A * C,
        )
        let I = /** @type {E.Attack} */ (g).key === 'fault-line' && x.shape === 'strip'
        f &&
          !I &&
          x.active &&
          i.length < 37 &&
          index % 2 &&
          i.push({
            x: position2.x,
            z: position2.z,
            angle: b.spin,
            speed: b.speed * 0.26,
            rise: b.phase * 3.64 + 1.34,
            size: b.width * 4.81,
            hue,
          })
      }
    }
    if (!i.length) return
    let c = m.time - h
    if (c > 0.52) {
      i.length = 0
      return
    }
    for (let f of i) {
      let y = 0.04 + f.rise * c - 10 * c * c
      if (y < 0.017) continue
      let { x: v, z: u } = st(f, f.angle, f.speed * c),
        w = f.size * (1 - smoothStep(c / 0.5))
      ;(o.add(v, y, u, w, w * 0.49, w * 0.71, c * 14.36, f.angle, c * 8.76, 14335910),
        e.add(
          v,
          y + w * 0.52,
          u,
          w * 0.26,
          w * 0.7,
          w * 0.21,
          c * 16,
          f.angle,
          0,
          f.hue,
          0.87 * (1 - smoothStep(c / 0.25)),
        ))
    }
  }
}
function ui(/** @type {E.Layout} */ n, /** @type {E.Model} */ e, /** @type {E.Edge} */ o, /** @type {E.Batch} */ t, /** @type {E.Batch} */ r, /** @type {E.Batch} */ a) {
  let s = E0(n, t, a),
    i = G0(e, o),
    objectByName = e?.root.getObjectByName('Tail_17'),
    vector3 = new Vector3(),
    vector32 = new Vector3()
  return (/** @type {E.Attack|null} */ d, /** @type {E.Frame} */ g) => {
    if ((s(d, g), !d)) return
    i(d)
    let fraction = clamp(d.elapsed / d.wind)
    if (d.key === 'tail-scythe' || d.key === 'sundial') {
      let c = d.key === 'tail-scythe',
        fraction2 = c ? smoothStep((fraction - 0.58) / 0.47) : fraction,
        y = d.direction + lerp(-d.arc, d.arc, fraction2),
        position2 = st(d.origin, y, d.reach)
      if (
        (c && objectByName ? objectByName.getWorldPosition(vector3) : vector3.set(d.origin.x, 0.09, d.origin.z),
        vector32.set(position2.x, c ? 0.18 : 0.09, position2.z),
        o(vector3, vector32, c ? 0.043 : 0.062, c ? 6937855 : 16761449, c ? fraction2 : 0.87),
        c)
      )
        for (let index = 0; index < 52; index++) {
          let w = (index * 0.618 + d.elapsed * 3) % 1,
            position3 = st(d.origin, y - w * 0.61, d.reach * (1 - 0.17 * ((index * 0.482) % 1))),
            x = 0.024 * (1 - w)
          t.add(position3.x, 0.06 + 0.29 * w, position3.z, x, x * 6, x, 1.49, y, 0, 7533567, fraction2)
        }
    }
    if ((d.key === 'black-noon' && !d.resolved && D0(n, d, t), d.key === 'pinwheel')) {
      let c = d.axis + d.side * 1.68 * d.progress
      for (let index2 = 0; index2 < 3; index2++)
        r.add(0, 1.27, 0, 1.25, 1.25, 1.25, Math.PI / 2 + index2 * 0.27, c + index2 * 2.08, 0, 16761449, 1.14)
    }
  }
}

export { li, pi, fi, ui }
