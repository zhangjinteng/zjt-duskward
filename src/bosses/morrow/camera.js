/** @import * as Mo from './stage-types.ts' */
/** @import * as THREE from 'three' */
// 镜头对焦、距离约束与招式特写。
/** @import * as PlatformTypes from '../../../types/platform.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
import { d as fo, f as vp } from '../../input/pointer.js'
import { Fc as K } from '../../vendor/three-webgl.js'
import { mirrorPaneCenter } from './mirror-panes.js'
import { root } from './reflection.js'
import { $h, Yh } from './crossing-effects.js'
import { ea } from './forge-materials.js'
import { dm, yu } from './fracture-effects.js'
import { Kg, ss, r6, o6, os, arenaLimit2, s6 } from './hit-feedback.js'

function createDuelCamera(/** @type {PlatformTypes.BattleCamera} */ t, e = !0) {
  let n = o6(t.camera),
    /** @type {DuelTypes.VisualPose & {fallTime?:number}} */
    position = {
      x: 0,
      y: 0,
      z: 34,
      yaw: Math.PI,
    },
    i = Kg(ss, position, t.look),
    boss2 = {
      x: 0,
      y: 0,
      z: 0,
    },
    position2 = {
      x: 0,
      y: 0,
      z: 0,
    }
  function s(/** @type {IdleTypes.PlanarPoint} */ position3) {
    let T = position3.x - position.x,
      C = position3.z - position.z,
      magnitude = Math.hypot(T, C),
      _ = Math.min(0.54, 1.66 / Math.max(0.01, magnitude))
    return ((position2.x = position3.x + C * _), (position2.z = position3.z - T * _), position2)
  }
  /** @type {Mo.ClosingCamera} */
  let c = {
      hero: position,
      boss: boss2,
      lock: null,
      events: [],
      visualTime: 0,
    },
    /** @type {string} */ mode,
    /** @type {PresentationTypes.Bridge | null} */ u,
    driftX = 0,
    driftZ = 0,
    moving = !1,
    h = 1,
    from = os
  t.arenaLimit = arenaLimit2
  /** @param {Partial<DuelTypes.VisualPose>} [T] */
  function v(/** @type {string} */ b, T, C = !1) {
    if (((mode = b), (u = null), mode !== 'walk')) return n.select(b)
    ;(delete position.fallTime,
      Object.assign(
        position,
        {
          x: 0,
          y: 0,
          z: 34,
          yaw: Math.PI,
        },
        T,
      ),
      e && (u = dm(position.z)),
      fo(t.look),
      C
        ? ((t.kick = t.velocity = t.pull = t.trinity = t.offset = t.pitch = 0),
          (t.locked = !1),
          (h = 0),
          (from = Math.max(os, (t.boom ?? t.look.distance) + Math.hypot(position.x, position.z) + 0.5)))
        : (t.reset(), (t.look.yaw = Math.PI - position.yaw), (h = 1), (from = os)),
      i.reset(),
      (c.boss = boss2),
      (c.lock = null),
      (c.events = []),
      (c.charging = !1),
      (driftX = driftZ = 0),
      (moving = !1))
  }
  function x(/** @type {number} */ b, /** @type {number} */ T) {
    mode === 'walk' ? vp(t.look, b, T) : n.orbit(b, T)
  }
  function g(/** @type {number} */ b) {
    mode === 'walk' ? t.dolly(b) : n.zoom(b)
  }
  function y(/** @type {number} */ b, /** @type {IdleTypes.PlanarPoint & {target?: string|null}} */ position3 = s6, C = 4.45, S = 0) {
    if (mode !== 'walk')
      return (
        n.update(),
        {
          player: null,
          image: null,
        }
      )
    let _ = 0
    if (!u?.falling && (position3.x || position3.z)) {
      if (b) {
        let { x: R, z: F } = position,
          D = position3.x * b * C,
          I = position3.z * b * C
        ;(u && !u.cleared ? ((position.x += D), (position.z += I)) : (r6(position, D, I), u?.cleared && (position.z = Math.min(position.z, root))),
          (position.yaw = Math.atan2(position3.x, position3.z)))
        let magnitude = Math.hypot(position.x - R, position.z - F)
        _ = magnitude / b
        let H = 1 - Math.min(1, (0.38 * magnitude) / Math.max(0.001, Math.hypot(driftX, driftZ)))
        ;((driftX *= H), (driftZ *= H), (moving = magnitude > 1e-4))
      }
    } else if (moving && !u?.falling) {
      let to3 = 0.48 * Math.sin(position.yaw),
        to4 = 0.48 * Math.cos(position.yaw),
        D = Math.min(1, (b * 1.48) / Math.max(0.001, Math.hypot(to3 - driftX, to4 - driftZ)))
      ;((driftX = K.lerp(driftX, to3, D)), (driftZ = K.lerp(driftZ, to4, D)))
    }
    u && yu(u, position, b) && v('walk')
    let image = position.z <= root ? i.update(b, S, driftX, driftZ, _, !!c.lock) : null
    ;((c.visualTime += b), (c.boss = image ?? boss2))
    let A = position3.target === 'lock' ? !c.lock : !!c.lock
    return (
      (c.lock = image && A ? s(image) : null),
      (t.arenaLimit = arenaLimit2),
      t.follow(c, b),
      image && (image.opacity *= t.bossVisibility(position, image)),
      {
        player: position,
        image,
      }
    )
  }
  let hero = {
    x: 0,
    y: 0,
    z: 0,
  }
  function M(/** @type {DuelTypes.Finish} */ b, /** @type {IdleTypes.PlanarPoint} */ position3, /** @type {number} */ C, /** @type {number} */ S) {
    let { stage, progress, entry, exit, reversed } = b,
      { smoothstep, lerp: lerp2 } = K,
      G = stage === 'rush',
      H = stage === 'through',
      Z = stage === 'recover',
      N = stage === 'launch',
      magnitude = Math.hypot(position.x - b.mark.x, position.z - b.mark.z),
      J =
        (G || stage === 'miss' ? 1 - smoothstep(magnitude, 0.6, 1.75) : 1) *
        (stage === 'windup'
          ? 0
          : G
            ? smoothstep(progress, 0.08, 0.84)
            : stage === 'miss'
              ? 1 - smoothstep(progress, 0, 0.84)
              : Z
                ? 1 - smoothstep(progress, 0, 0.78)
                : 1)
    if (!J) return
    let E = N ? smoothstep(progress, 0, 0.63) : H || stage === 'exit' || Z ? 1 : 0,
      mark = b.mark,
      U = !reversed && (stage === 'exit' || Z) ? (Z ? 1 - smoothstep(progress, 0.36, 0.84) : smoothstep(progress, 0.38, 1)) : 0,
      q = H ? K.clamp((progress - 0.12) * 1.32, 0, 1) : 0,
      Q = 4 * q * (1 - q),
      he = reversed ? (stage === 'exit' ? 1 - smoothstep(progress, 0, 1) : Z ? 0 : 1) : 1,
      ne = J * he,
      position4 = H
        ? {
            x: lerp2(entry.x, exit.x, q),
            z: lerp2(entry.z, exit.z, q),
            y: 1 + Q * 3.15,
          }
        : G || stage === 'miss'
          ? position
          : mark,
      re = 0.36 * (1 - E)
    ;((hero.x = lerp2(position.x, lerp2(position4.x, position3.x, re), ne)),
      (hero.z = lerp2(position.z, lerp2(position4.z, position3.z, re), ne)),
      (hero.y = lerp2(position.y, position4.y, ne) - 0.68 * U),
      (c.hero = hero))
    let Te = b.yaw + Math.PI + 1.22,
      De = entry.yaw + Math.PI,
      fe = exit.yaw + Math.PI,
      ue = (/** @type {number} */ angle) => Math.atan2(Math.sin(angle), Math.cos(angle)),
      Pe = N ? 0 : H ? q : 1,
      Re = Te + E * lerp2(ue(De - Te) * 0.64, ue(fe - Te) * 0.62, Pe),
      $e = c.lock ? Math.atan2(position2.x - position.x, position2.z - position.z) : Math.PI - t.look.yaw,
      angle = $e + ue(Re - $e) * J
    ;((position2.x = hero.x + 6 * Math.sin(angle)), (position2.z = hero.z + 6 * Math.cos(angle)), (c.lock = c.boss = position2))
    let Me = t.camera.aspect < 1.05 ? 1.12 : 1
    ;((t.look.distance = lerp2(C, Me * (4.3 + 2.3 * E + 2.6 * Q + (1 - he) * 3), J)),
      (t.look.pitch = lerp2(S, 0.08 + 0.09 * E, 0.92 * J)))
  }
  function k(/** @type {DuelTypes.BattleView} */ b, /** @type {number} */ T, C = !1, /** @type {Mo.Closing | null | undefined} */ S) {
    let { hero: hero2, unit, boss: boss3, foe } = b,
      { stage, locked, split, transit, execution, future } = foe.mind
    if (
      (Object.assign(position, {
        x: hero2.x,
        y: hero2.y,
        z: hero2.z,
        yaw: hero2.yaw,
      }),
      yu(/** @type {PresentationTypes.Bridge} */ (u), position, T),
      (c.boss = boss3),
      (c.charging = b.charging),
      (c.visualTime += T),
      (c.events = b.events),
      S && !S.done)
    )
      return (
        /** @type {Mo.ClosingShot} */ (/** @type {Mo.Closing} */ (S).tier ? Yh : $h)(/** @type {Mo.Closing} */ (S), b, t, c, hero, T),
        (c.hero = position),
        {
          player: position,
          image: boss3,
        }
      )
    ;(S && (hero2.opacity = 1),
      (c.lock = unit.locked || (stage === 'turn' && locked) || stage === 'step' || stage === 'awaken' ? s(boss3) : null),
      foe.mind.rehearsal &&
        !b.combat.state.frame &&
        c.lock &&
        (t.look.yaw = Math.atan2(c.lock.x - position.x, position.z - c.lock.z)))
    let decision = foe.mind.decision
    if ((decision?.locked && decision.stage === 'return' && (c.lock = s(boss3)), transit?.locked && !foe.present)) {
      let position3 = mirrorPaneCenter(/** @type {DuelTypes.Transit} */ (transit).entry),
        position4 = mirrorPaneCenter(/** @type {DuelTypes.Transit} */ (transit).exit),
        we = /** @type {DuelTypes.Transit} */ (transit).stage === 'enter' ? 0 : /** @type {DuelTypes.Transit} */ (transit).stage === 'exit' ? 1 : K.smoothstep(/** @type {DuelTypes.Transit} */ (transit).progress, 0, 0.86),
        angle = Math.atan2(position3.x - position.x, position3.z - position.z),
        angle2 = Math.atan2(position4.x - position.x, position4.z - position.z) - angle,
        angle3 = angle + Math.atan2(Math.sin(angle2), Math.cos(angle2)) * we
      ;((position2.x = position.x + 7 * Math.sin(angle3)), (position2.z = position.z + 7 * Math.cos(angle3)), (c.boss = c.lock = position2))
    }
    if (split) {
      let angle4 = split.yaw + K.clamp(0.225 * t.camera.aspect, 0.145, 0.225)
      ;((position2.x = position.x + 5 * Math.sin(angle4)), (position2.z = position.z + 5 * Math.cos(angle4)), (c.boss = c.lock = position2))
    }
    let { distance, pitch } = t.look,
      J = ea(foe.mind) ? foe.mind.final : null
    if (J && !c.charging && !b.result) {
      let fraction = K.smoothstep(foe.clock - J.start, 0, 1.52),
        re = t.camera.aspect < 1 ? 0.28 : 0.227
      ;((hero.x = position.x),
        (hero.z = position.z),
        (hero.y = position.y - Math.min(1.96, re * distance) * fraction),
        (c.hero = hero),
        C || (t.look.pitch = K.lerp(pitch, Math.max(pitch, 0.29), fraction)))
    }
    if ((execution && unit.locked && !C && M(execution, boss3, distance, pitch), transit && !C && transit.locked)) {
      let fraction2 =
        /** @type {DuelTypes.Transit} */ (transit).stage === 'run'
          ? K.smoothstep(/** @type {DuelTypes.Transit} */ (transit).progress, 0, 0.88)
          : /** @type {DuelTypes.Transit} */ (transit).stage === 'land'
            ? 1 - K.smoothstep(/** @type {DuelTypes.Transit} */ (transit).progress, 0.13, 1)
            : 1
      ;((t.look.pitch = K.lerp(pitch, 0.15, fraction2)), (t.look.distance = K.lerp(distance, Math.max(4.3, distance - 0.9), fraction2)))
    }
    if (split) {
      let aspect = t.camera.aspect,
        re = Math.max(8.15, (aspect < 1 ? 6.92 : 9.85) / aspect),
        we = split.stage === 'vanish' ? K.smoothstep(split.progress, 0, 0.86) : 1
      ;((hero.x = position.x), (hero.z = position.z), (hero.y = position.y - 0.35 * (1 - we)), (c.hero = hero))
      let Te = split.stage === 'strike' ? K.smoothstep(split.progress, 0.35, 1) : 0
      ;((t.look.distance = K.lerp(distance, Math.max(distance, re), we * (1 - Te * 0.46))),
        (t.look.pitch = K.lerp(pitch, K.clamp(pitch, 0.34, 0.47), we * (1 - Te))))
    }
    let perfect = foe.mind.perfect
    if (perfect) {
      let { frame: frame2, end, yaw } = perfect,
        fraction3 = K.smoothstep(frame2, 0, 36) * (1 - K.smoothstep(frame2, end - 28, end)),
        De = Math.max(1, 0.99 / t.camera.aspect)
      if (
        ((t.look.distance = K.lerp(distance, Math.max(distance, De * (C ? 12.9 : 11.5)), fraction3)),
        (t.look.pitch = K.lerp(pitch, C ? 0.58 : 0.47, fraction3)),
        perfect.locked)
      ) {
        let fe = Math.atan2(boss3.x - position.x, boss3.z - position.z) - yaw,
          ue = yaw + Math.atan2(Math.sin(fe), Math.cos(fe)) * K.smoothstep(frame2, end - 28, end)
        ;((position2.x = position.x + 6 * Math.sin(ue)), (position2.z = position.z + 6 * Math.cos(ue)), (c.lock = position2))
      }
    }
    let aerial = foe.mind.aerial
    if (aerial) {
      let { frame: frame3, land, origin, right } = aerial,
        De = K.smoothstep(frame3, 0, 42),
        fe = K.smoothstep(frame3, land + 14, land + 90),
        fraction4 = De * (1 - fe),
        Pe = C
          ? 1
          : aerial.gravity
            ? K.smoothstep(frame3, aerial.strike - 5, land - 3)
            : K.smoothstep(frame3, aerial.strike - 19, aerial.burnAt + 8),
        Re = C ? 0 : 0.42 * (1 - Pe),
        $e = Math.max(1, 0.88 / t.camera.aspect),
        me = Math.atan2(right.z, right.x)
      if (
        ((hero.x = K.lerp(position.x, origin.x + 0.24 * (position.x - origin.x) + Re * right.z, fraction4)),
        (hero.z = K.lerp(position.z, origin.z + 0.24 * (position.z - origin.z) - Re * right.x, fraction4)),
        (hero.y = K.lerp(position.y, position.y * (1 - 0.6 * Pe) - 1.34 - 0.61 * Pe, fraction4)),
        (c.hero = hero),
        locked)
      ) {
        let Le = Math.atan2(position2.x - position.x, position.z - position2.z),
          Ne = me + Math.atan2(Math.sin(Le - me), Math.cos(Le - me)) * fe
        ;((position2.x = hero.x + 6 * Math.sin(Ne)), (position2.z = hero.z - 6 * Math.cos(Ne)), (c.lock = position2))
      }
      let Me = $e * (C ? 16.6 : locked ? 9.6 + 3.65 * Pe : 14.6)
      if (
        ((t.look.distance = K.lerp(distance, Math.max(distance, Me), fraction4)),
        (t.look.pitch = K.lerp(pitch, C ? 0.74 : 0.28 + 0.56 * Pe, fraction4)),
        !aerial.gravity && !C)
      ) {
        let Le = K.smoothstep(frame3, aerial.draw, aerial.lock) * (1 - K.smoothstep(frame3, aerial.strike - 9, aerial.strike + 16)),
          Ne = K.smoothstep(frame3, aerial.burnAt - 9, aerial.burnAt + 33) * (1 - K.smoothstep(frame3, land - 50, land)),
          $ = Math.max(0, 1 - Math.abs(frame3 - aerial.dive - 4) / 16)
        aerial.nightmare
          ? ((t.look.distance += $e * (4.8 * Ne + 1.35 * $)), (t.look.pitch += 0.17 * Ne))
          : ((t.look.distance += $e * ($ - 1.05 * Le)), (t.look.pitch -= 0.135 * Le))
      }
      if (aerial.gravity && !C) {
        hero.y -= fraction4 * (0.8 - 0.6 * Pe)
        let Le = K.smoothstep(frame3, aerial.launch, aerial.strike),
          Ne = me - 0.82 + 0.48 * Le + 0.52 * Pe,
          $ = locked ? Math.atan2(boss3.x - position.x, position.z - boss3.z) : t.look.yaw,
          ge = Ne + fe * Math.atan2(Math.sin($ - Ne), Math.cos($ - Ne))
        ;((position2.x = hero.x + 6 * Math.sin(ge)), (position2.z = hero.z - 6 * Math.cos(ge)), (c.lock = position2))
        let V = Math.max(0, 1 - Math.abs(frame3 - land - 4) / 13)
        ;((t.look.distance = K.lerp(distance, $e * (9.1 - 2.1 * Le + 4 * Pe + 1.3 * V), fraction4)),
          (t.look.pitch = K.lerp(pitch, 0.22 - 0.25 * Le + 0.64 * Pe, fraction4)))
      }
    }
    let blades = foe.mind.blades
    if (blades) {
      let X = K.smoothstep(blades.time, 0, 0.61) * (1 - K.smoothstep(blades.time, blades.end - 0.5, blades.end))
      ;((hero.x = position.x), (hero.z = position.z), (hero.y = position.y - 1.44 * X), (c.hero = hero))
      let re =
        blades.theft && !blades.theft.broken
          ? (t.camera.aspect < 1.1 ? 16.2 : 16.6) + (blades.theft.radius - 4.35) * 2
          : t.camera.aspect < 1.1
            ? 10.3
            : 9.6
      ;((t.look.distance = K.lerp(distance, Math.max(re, distance), X)),
        C || (t.look.pitch = K.lerp(pitch, Math.max(pitch, 0.66), X)))
    }
    if (future) {
      let X = C ? 1 : future.strength,
        aspect2 = t.camera.aspect,
        to3 = aspect2 < 1 ? Math.max(17.8, 17 / aspect2) : 25.4,
        Te = aspect2 < 1 ? to3 * 0.23 : 4.3,
        yaw2 = t.look.yaw
      ;((hero.x = K.lerp(position.x, -Math.sin(yaw2) * Te, X)),
        (hero.z = K.lerp(position.z, Math.cos(yaw2) * Te, X)),
        (hero.y = K.lerp(position.y, 0, X)),
        (c.hero = hero),
        (c.lock = null),
        (t.look.distance = K.lerp(distance, to3, X)),
        (t.look.pitch = K.lerp(pitch, 1.19, X)))
    }
    h < 1 && (h = Math.min(1, h + (T > 0 ? T / 0.45 : 0)))
    let q = K.smoothstep(h, 0, 1),
      Q = c.lock && c.hero === position && !split && !perfect && !J && !transit && !b.result && !c.charging
    if (Q) {
      let X = K.clamp(Math.max(0, boss3.y) - position.y, -5, 5)
      ;((hero.x = position.x),
        (hero.z = position.z),
        (hero.y = position.y + 0.45 * X - 0.35),
        (c.hero = hero),
        (t.look.pitch = K.lerp(pitch, K.clamp(pitch, 0.1, 0.53), q)),
        (t.look.distance = Math.max(distance, 5.5 + Math.abs(X) * 0.85)))
    }
    let arenaLimit = t.arenaLimit,
      to4 = future || split || perfect || aerial || blades ? 28 : Q ? Math.max(os, Math.hypot(position.x, position.z) + 5.8) : os
    return (
      (t.arenaLimit = Math.max(to4, K.lerp(from, to4, q))),
      t.follow(c, T),
      (t.arenaLimit = arenaLimit),
      (c.hero = position),
      (t.look.distance = distance),
      (t.look.pitch = pitch),
      (boss3.opacity = S ? 0 : split ? 1 : foe.opacity * t.bossVisibility(position, boss3)),
      {
        player: position,
        image: boss3,
      }
    )
  }
  function z() {
    return mode !== 'walk'
      ? {
          mode,
          ...n.snapshot(),
        }
      : {
          mode,
          player: {
            ...position,
          },
          look: {
            ...t.look,
          },
          boom: t.boom,
          driftX,
          driftZ,
          moving,
          echo: i.snapshot(),
          locked: !!c.lock,
          crossing: u && {
            ...u,
            release: u.release.slice(),
          },
        }
  }
  function P(/** @type {ReturnType<typeof z>} */ b) {
    if (b?.mode === mode) {
      if (mode !== 'walk') return n.restore(/** @type {Extract<ReturnType<typeof z>,{angle:number}>} */ (b))
      ;(Object.assign(position, b.player),
        i.reset(b.echo),
        (c.lock = b.locked ? s(i.image) : null),
        e &&
          b.crossing &&
          (u = {
            ...b.crossing,
            release: b.crossing.release.slice(),
          }),
        b.look && (Object.assign(t.look, b.look), (t.boom = b.boom)),
        ({ driftX, driftZ, moving } = /** @type {Extract<ReturnType<typeof z>,{moving:boolean}>} */ (b)))
    }
  }
  return {
    select: v,
    orbit: x,
    zoom: g,
    step: y,
    follow: k,
    player: position,
    snapshot: z,
    restore: P,
    get crossing() {
      return u
    },
    center: () => t.center(position, c.boss === boss2 || c.boss === position2 ? c.boss : s(c.boss)),
  }
}

export { createDuelCamera }
