// 连接战斗模拟与角色表现，处理重置和场景切换。
/** @import * as DuelTypes from './duel.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { copyActorPose, FighterPresentation } from '../../combat/damage.js'
import { c as Ps } from '../../animation/locomotion.js'
import { O as Li, T as Ve } from '../../skills/techniques.js'
import { zeroDirection } from '../../combat/unit.js'
import { createActor } from '../../animation/idle.ts'
import { gu } from './fracture-effects.js'
import { createDuelSimulation, createDueTickCounter, Fg, Dg } from './duel-driver.js'

var playableStages = new Set(['arena', 'pursuit', 'return', 'duel']),
  rs = class extends /** @type {new () => DuelTypes.DuelViewBase} */ (FighterPresentation) {
    visualTime = 0
    stance = /** @type {import("../../skills/combat.ts").FootState} */ ({})
    movement = Fg()
    /** @type {DuelTypes.Actor} */
    boss = Object.assign(createActor(2, 'hero', 0, 0, 0), {
      rival: !0,
    })
    copies = [3, 4, 7].map((actorId) =>
      Object.assign(createActor(actorId, 'hero', 0, 0, 0), {
        rival: !0,
        echo: !0,
        previewTarget: !0,
        weapon: Ve.id,
        loop: !1,
      }),
    )
    borrowed = [5, 6].map((actorId) =>
      Object.assign(createActor(actorId, 'hero', 0, 0, 0), {
        rival: !0,
        echo: !0,
        previewTarget: !0,
      }),
    )
    /** @type {DuelTypes.VisualPose | null} */
    #s = null
    /** @type {DuelTypes.VisualPose | null} */
    #a = null
    /** @type {DuelTypes.VisualPose | null} */
    #c = null
    /** @type {DuelTypes.VisualPose | null} */
    #n = null
    #r = !1
    #l = /** @type {WeakMap<DuelTypes.Cast, number>} */ (new WeakMap())
    #p = 0
    #e = 0
    #t = -999
    #u = !1
    #o(/** @type {DuelTypes.Cast | null} */ e) {
      if (!e) return null
      if (e.serial != null) return e.serial
      let n = /** @type {number | undefined} */ (this.#l.get(e))
      return (n == null && ((n = ++this.#p), this.#l.set(e, n)), n)
    }
    constructor(/** @type {ContractsTypes.DuelOptions['start']} */ e, /** @type {ContractsTypes.DuelOptions["image"]} */ image, /** @type {ContractsTypes.Stage} */ stage, /** @type {ContractsTypes.DuelOptions & {seed?:number}} */ i) {
      super()
      let stage2 = {
        stage,
        ...i,
      }.stage
      this.#u = !playableStages.has(stage2 === void 0 ? 'arena' : stage2)
      let o = createDuelSimulation({
        start: e,
        image,
        stage,
        ...i,
      })
      ;((this.dueTicks = createDueTickCounter(o.tick)),
        this.attach(o, o.unit('p1')),
        (this.foe = o.unit('morrow')),
        (this.boss.previewTarget = !0),
        (this.boss.bladeFloor = 0.012),
        (this.actors = [this.hero, this.boss]),
        (this.rival = {
          unit: this.foe,
          actor: this.boss,
        }),
        this.sync())
    }
    get practiceDrill() {
      return this.#u
    }
    get result() {
      return this.combat.result
    }
    sync() {
      let e = this.events.length,
        n = this.reflect(this.rival),
        a = this.foe.mind.recording?.outcome === 'blocked',
        i = !1,
        r = !1
      for (let index = e; index < this.events.length; index++) {
        let /** @type {DuelTypes.DuelEvent} */ event = this.events[index]
        event.kind === 'morrow' &&
          (event.cue === 'deflect'
            ? (i = r = !0)
            : event.cue === 'brace' || event.cue === 'turnblade'
              ? (r = !0)
              : (event.cue === 'slam' ||
                  event.cue === 'airLand' ||
                  event.cue === 'airCrash' ||
                  (event.cue === 'step' && (/** @type {number} */ (event.pane) >= 0 || event.move === 'evasiveLand' || event.landing))) &&
                ((this.#t = this.combat.state.frame), (this.#e = 0)))
      }
      for (let index2 = this.events.length - 1; index2 >= e; index2--) {
        let /** @type {DuelTypes.DuelEvent} */ event2 = this.events[index2]
        if (!(event2.actor === this.boss || /** @type {number} */ (event2.damage) > 0 || (!(a || r) && event2.damage !== 0))) {
          if (event2.kind === 'bolt' && i) {
            event2.impactScale = 0
            continue
          }
          ;(event2.kind === 'hit' || event2.kind === 'heavy' || event2.kind === 'bolt') && this.events.splice(index2, 1)
        }
      }
      this.actors.length = 2
      let { split, fragment, future, blades } = this.foe.mind
      this.foe.mind.perfect && Dg(this, this.foe.mind.perfect)
      let echo = blades?.echo
      if (echo && !echo.broken && /** @type {DuelTypes.Blades} */ (blades).time < echo.at + 0.34) {
        let { move, x: p, z: h, yaw } = /** @type {typeof echo & {x:number;z:number;yaw:number}} */ (echo),
          v = /** @type {DuelTypes.Blades} */ (blades).time - echo.at,
          x = move.hits[0].frame + Math.round(v / this.combat.tick),
          frame2 = move.frames[Math.max(0, Math.min(x, move.frames.length - 1))],
          copy = this.copies[0]
        ;(Object.assign(copy, frame2, {
          x: p,
          z: h,
          yaw,
          displayYaw: yaw,
          flash: 0.15,
          weapon: move.weapon,
          secondary: move.secondary,
          opacity: 0.72 * Math.min(1, /** @type {DuelTypes.Blades} */ (blades).time * 4, (0.34 - v) * 3),
        }),
          this.actors.push(copy))
      }
      let theft = blades?.theft
      if (theft && !theft.broken) {
        let { move: move2 } = theft,
          doubles = move2.frames[theft.index - theft.delay]?.doubles
        if (doubles) {
          let angle = this.foe.yaw - /** @type {NonNullable<typeof move2.origin>} */ (move2.origin).yaw,
            cosine = Math.cos(angle),
            sine = Math.sin(angle)
          for (let index3 = 0; index3 < doubles.length; index3++) {
            let double = doubles[index3]
            if (!double.clip || double.opacity < 0.001) continue
            let y = this.borrowed[index3]
            ;(Object.assign(y, double, {
              x: theft.x + cosine * double.x + sine * double.z,
              z: theft.z + cosine * double.z - sine * double.x,
              yaw: double.yaw + angle,
              displayYaw: double.yaw + angle,
              opacity: 0.72 * double.opacity,
            }),
              this.actors.push(y))
          }
        }
      }
      if (future?.stage === 'preview') {
        let { site, twin } = future.steps[future.index]
        for (let index4 = 0; index4 < (twin ? 2 : 1); index4++) {
          let { x: m, z: v, yaw: yaw2 } = index4 ? /** @type {DuelTypes.VisionSite} */ (twin) : site,
            copy2 = this.copies[index4],
            progress = future.progress
          ;(Object.assign(copy2, {
            x: m,
            z: v,
            yaw: yaw2,
            displayYaw: yaw2,
            y: gu,
            clip: index4 ? 'combo_attack_01_03' : 'attack_up_floor_to_air_02',
            time: Math.min(index4 ? 0.19 : 0.366, progress * future.duration * this.combat.tick),
            weapon: Ve.id,
            secondary: null,
            pitch: 0,
            flash: index4 ? 0 : 0.095,
            trail: 0,
            opacity: Math.min(1, progress * 9, (1 - progress) * 9),
            loop: !1,
          }),
            this.actors.push(copy2))
        }
      }
      if (fragment) {
        let copy3 = this.copies[0]
        ;(Object.assign(copy3, fragment.echo, {
          displayYaw: fragment.yaw,
          flash: 0.28,
        }),
          this.actors.push(copy3))
      }
      if (split && split.stage !== 'vanish')
        for (let d = 0, p = 0; d < 3; d++) {
          if (d === split.real || split.points[d].spent) continue
          let copy4 = this.copies[p++],
            { x: m, y: v, z: x, yaw: yaw3, clip, time, trail } = split.points[d]
          ;(Object.assign(copy4, {
            x: m,
            y: v,
            z: x,
            yaw: yaw3,
            clip,
            time,
            trail,
            displayYaw: yaw3,
            weapon: Ve.id,
            secondary: null,
            pitch: 0,
            flash: 0,
            opacity: 1,
            loop: !1,
          }),
            this.actors.push(copy4))
        }
      ;(this.actors.push(...n),
        copyActorPose(this.boss, this.foe),
        (this.boss.flash = this.combat.flashes.of(this.foe)),
        (this.boss.hp = this.foe.health / this.foe.maxHealth))
    }
    placeGuards() {
      let { base, tip } = this.boss
      for (let index = 0; index < this.events.length; index++) {
        let /** @type {DuelTypes.DuelEvent} */ event = this.events[index]
        if (!(event.kind !== 'morrow' || (event.cue !== 'brace' && event.cue !== 'deflect' && event.cue !== 'turnblade'))) {
          if (base && tip && this.foe.mind.stage === 'ward') {
            let r = base.x + 0.36 * (tip.x - base.x),
              o = base.y + 0.36 * (tip.y - base.y),
              s = base.z + 0.36 * (tip.z - base.z)
            Math.hypot(event.x - r, event.y - o, event.z - s) < 0.88 &&
              Object.assign(event, {
                x: r,
                y: o,
                z: s,
              })
          }
          if (event.cue === 'deflect')
            for (let index2 = index + 1; index2 < this.events.length; index2++) {
              let /** @type {DuelTypes.DuelEvent} */ event2 = this.events[index2]
              if (event2.kind === 'morrow' && event2.cue === 'deflect') break
              if (event2.kind === 'bolt' && event2.impactScale === 0 && !event2._placed) {
                ;(Object.assign(event2, {
                  x: event.x,
                  y: event.y,
                  z: event.z,
                }),
                  (event2._placed = !0))
                break
              }
            }
        }
      }
    }
    plantRival(/** @type {import("../../combat/runtime.ts").Heading} */ position) {
      let { boss: boss2, foe, stance: stance2, combat } = /** @type {this & {boss:DuelTypes.Actor & {weapon:import("../../core/loadout.ts").Weapon;footwork:import("../../skills/combat.ts").Footwork & {phase:number}}}} */ (this),
        { stage, cast, split, transit, fragment, execution } = foe.mind,
        d = boss2.footwork?.phase ?? 0,
        magnitude = Math.hypot(boss2.x - position.x, boss2.z - position.z),
        h = magnitude > 0.5,
        held =
          !!combat.result ||
          this.charging ||
          foe.held ||
          foe.stun > 0 ||
          foe.y > 0.05 ||
          stage === 'footwork' ||
          stage === 'ward' ||
          stage === 'turn' ||
          stage === 'perfect' ||
          stage === 'blades' ||
          !!split ||
          !!fragment ||
          h ||
          (!!execution && execution.stage !== 'windup') ||
          (!!transit && transit.stage !== 'run') ||
          !!cast?.move?.lunge ||
          (!!cast?.move?.frames && cast.index > cast.delay)
      if (
        !Li(boss2, stance2, Ps(boss2.weapon), position, combat.tick, {
          held,
        })
      )
        return
      this.movement(boss2, foe, position, combat.tick, magnitude / combat.tick)
      let v = execution?.stage === 'windup' || (stage === 'cast' && cast && cast.index - cast.delay <= /** @type {number} */ (cast.plant) + 1)
      if (
        !foe.alive ||
        !foe.present ||
        foe.hitstop ||
        (stage !== 'hunt' && stage !== 'mindgame' && stage !== 'arena' && !v && transit?.stage !== 'run') ||
        magnitude < 0.08 * combat.tick ||
        boss2.dashing ||
        boss2.footwork.weight <= 0.45
      )
        return
      let x = Math.floor((boss2.footwork.phase - 0.2) * 2)
      if (x === Math.floor((d - 0.2) * 2)) return
      let foot = x % 2 ? 'rightFoot' : 'leftFoot'
      this.events.push({
        kind: 'footstep',
        actor: boss2,
        foot,
        x: boss2.x,
        y: boss2.y,
        z: boss2.z,
      })
    }
    #i(/** @type {DuelTypes.VisualPose} */ position) {
      return {
        x: position.x,
        y: position.y,
        z: position.z,
        yaw: position.yaw,
        displayYaw: position.displayYaw,
      }
    }
    #f(/** @type {DuelTypes.VisualPose} */ position, /** @type {DuelTypes.VisualPose | null} */ position2) {
      position2 &&
        ((position.x = position2.x),
        (position.y = position2.y),
        (position.z = position2.z),
        (position.yaw = position2.yaw),
        position2.displayYaw !== void 0 && (position.displayYaw = position2.displayYaw))
    }
    #d(/** @type {DuelTypes.VisualPose} */ position, /** @type {DuelTypes.VisualPose | null} */ position2, /** @type {DuelTypes.VisualPose | null} */ position3, /** @type {number} */ i, /** @type {boolean} */ r) {
      if (!position2 || !position3 || r || i <= 1e-4) return
      let o = position3.x - position2.x,
        s = position3.y - position2.y,
        c = position3.z - position2.z
      if (Math.hypot(o, c) > 0.6 || Math.abs(s) > 0.6) return
      ;((position.x = position3.x + o * i), (position.z = position3.z + c * i), (position.y = position3.y === 0 && position2.y > 0 ? 0 : Math.max(0, position3.y + s * i)))
      let angle = Math.atan2(Math.sin(position3.yaw - position2.yaw), Math.cos(position3.yaw - position2.yaw))
      if (
        (Math.abs(angle) < 0.6 && (position.yaw = position3.yaw + angle * i), position3.displayYaw !== void 0 && position2.displayYaw !== void 0)
      ) {
        let angle2 = Math.atan2(Math.sin(/** @type {number} */ (position3.displayYaw) - /** @type {number} */ (position2.displayYaw)), Math.cos(/** @type {number} */ (position3.displayYaw) - /** @type {number} */ (position2.displayYaw)))
        Math.abs(angle2) < 0.6 && (position.displayYaw = /** @type {number} */ (position3.displayYaw) + angle2 * i)
      }
    }
    step(/** @type {number} */ delta, /** @type {import("../../../types/combat.ts").FrameInput} */ n = zeroDirection) {
      let combat = this.combat
      ;((this.visualTime += delta),
        this.#r && (this.#f(this.hero, this.#a), this.#f(this.boss, this.#n), (this.#r = !1)))
      let i = this.dueTicks(delta),
        r = this.owing(n)
      for (let index = 0; index < i; index++) {
        let c = this.unit.hitstop > 0,
          l = this.foe.hitstop > 0
        ;((this.#s = this.#i(this.hero)), (this.#c = this.#i(this.boss)))
        let { x: u, z: f, yaw } = this.hero,
          p = {
            x: this.boss.x,
            z: this.boss.z,
            yaw: this.boss.yaw,
          },
          mind = this.foe.mind,
          m = mind.blades?.theft ?? mind.cast,
          note = m?.next,
          x = !!mind.fragment,
          g = mind.stage === 'cast' && !x ? mind.cast : null,
          position = g ? mind.warning : null,
          w = !!position?.locked,
          M = g?.next ?? 0,
          k = this.boss.y,
          landing = mind.landing,
          P =
            !!mind.aerial ||
            !!mind.transit ||
            !!mind.split ||
            !!mind.future ||
            !!mind.decision ||
            !!mind.final ||
            !!mind.verdict ||
            mind.stage === 'turn' ||
            mind.stage === 'mirror' ||
            mind.stage === 'step' ||
            mind.stage === 'awaken'
        if (!combat.result && !P) {
          let N = Math.max(k, landing?.y ?? 0)
          N > 0.05 && (this.#e = Math.max(this.#e, N))
        }
        let b = position
            ? {
                x: position.x,
                z: position.z,
                yaw: position.yaw,
                reach: position.reach,
                halfAngle: position.halfAngle,
                kind: position.kind,
              }
            : null,
          T = this.events.length,
          C = l && this.boss.footwork && !this.boss.footwork.full,
          { clip, time, loop } = this.boss
        ;(combat.step([r]),
          this.observePlaytest?.(r),
          (r = /** @type {typeof r} */ (this.spent(r))),
          this.sync(),
          this.observeDialogue?.(this, combat.events))
        let A = !!(g && g.next > M),
          move = g?.move,
          move2 = mind.cast?.move,
          castSerial = this.#o(g),
          I = !1,
          G = !1
        for (let index2 = T; index2 < this.events.length; index2++) {
          let /** @type {DuelTypes.DuelEvent} */ event = this.events[index2]
          if (event.kind === 'hurt' && event.actor === this.hero) {
            if (((I = !0), A)) {
              let heavy = !!(/** @type {DuelTypes.Cast} */ (g).hits?.[M]?.heavy || move?.fullLunge || move?.heavy || move?.slam || b?.kind === 'counter')
              ;((event.yaw = b?.yaw ?? this.boss.yaw),
                (event.lunge = !!move?.lunge),
                (event.fullLunge = !!move?.fullLunge),
                (event.native = move?.native ?? null),
                (event.heavy = heavy),
                (event.airPursuit = move?.airPursuit ?? null),
                (event.airborne = !!(move?.airborne || move?.air)),
                (event.slam = !!move?.slam),
                (event.mirrorExit = !!move?.mirrorExit),
                (event.comboRole = move?.comboRole ?? null),
                (event.castSerial = castSerial),
                (event.impactScale ??= heavy ? 1.12 : 0.84))
            }
          } else if (event.kind === 'parry' && event.actor === this.hero)
            ((I = !0),
              (event.impactScale ??= event.perfect ? 1.15 : 0.68),
              A &&
                ((event.lunge = !!move?.lunge),
                (event.fullLunge = !!move?.fullLunge),
                (event.native = move?.native ?? null),
                (event.heavy = !!(/** @type {DuelTypes.Cast} */ (g).hits?.[M]?.heavy || move?.fullLunge || move?.heavy || move?.slam)),
                (event.airPursuit = move?.airPursuit ?? null),
                (event.airborne = !!(move?.airborne || move?.air)),
                (event.slam = !!move?.slam),
                (event.mirrorExit = !!move?.mirrorExit),
                (event.comboRole = move?.comboRole ?? null),
                (event.castSerial = castSerial)))
          else if (event.kind === 'morrow' && event.cue === 'swing') {
            let Y = move2 ?? move,
              J = mind.cast ?? g
            ;((event.lunge = !!Y?.lunge),
              (event.fullLunge = !!Y?.fullLunge),
              (event.native = Y?.native ?? null),
              (event.heavy = !!(Y?.heavy || J?.hits?.[0]?.heavy)),
              (event.airPursuit = Y?.airPursuit ?? null),
              (event.airExtended = Y?.airPursuit === 'dash' && (Y?.maxDrive ?? 0) > 4.5),
              (event.airborne = !!(Y?.airborne || Y?.air)),
              (event.slam = !!Y?.slam),
              (event.mirrorExit = !!Y?.mirrorExit),
              (event.comboRole = Y?.comboRole ?? null),
              (event.warnKind = mind.warning?.kind ?? b?.kind ?? null),
              (event.castSerial = this.#o(J)),
              this.boss.y > 0.1 && !(event.y > 0.1) && (event.y = this.boss.y),
              (event.yaw = mind.warning?.yaw ?? b?.yaw ?? this.boss.yaw),
              (event.reach = mind.warning?.reach ?? b?.reach ?? 0),
              (event.halfAngle = mind.warning?.halfAngle ?? b?.halfAngle ?? 0.96))
          } else
            event.kind === 'morrow' && event.cue === 'evade'
              ? ((I = !0),
                (event.yaw = b?.yaw ?? this.boss.yaw),
                (event.reach = b?.reach ?? 0),
                (event.halfAngle = b?.halfAngle ?? 0.96),
                (event.lunge = !!move?.lunge),
                (event.fullLunge = !!move?.fullLunge),
                (event.native = move?.native ?? null),
                (event.heavy = !!move?.heavy),
                (event.airPursuit = move?.airPursuit ?? null),
                (event.airborne = !!(move?.airborne || move?.air)),
                (event.slam = !!move?.slam),
                (event.mirrorExit = !!move?.mirrorExit),
                (event.castSerial = castSerial),
                this.boss.y > 0.1 && !(event.y > 0.1) && (event.y = this.boss.y))
              : event.kind === 'morrow' && event.cue === 'slam'
                ? ((G = !0),
                  (this.#t = combat.state.frame),
                  (this.#e = 0),
                  A &&
                    ((event.airPursuit = move?.airPursuit ?? null),
                    (event.mirrorExit = !!move?.mirrorExit),
                    (event.heavy = !0),
                    (event.outcome = g?.outcome ?? null),
                    (event.castSerial = castSerial)))
                : event.kind === 'morrow' && (event.cue === 'airLand' || event.cue === 'airCrash')
                  ? ((G = !0), (this.#t = combat.state.frame), (this.#e = 0))
                  : event.kind === 'morrow' && event.cue === 'step'
                    ? /** @type {number} */ (event.pane) >= 0 && !event.site && Number.isFinite(event.x) && Number.isFinite(event.z)
                      ? ((event.site = {
                          x: event.x,
                          y: 0,
                          z: event.z,
                          pane: event.pane,
                          mirrorLand: !0,
                        }),
                        (G = !0),
                        (this.#t = combat.state.frame),
                        (this.#e = 0))
                      : (event.move === 'evasiveLand' || event.landing) &&
                        ((event.landing = !0), (G = !0), (this.#t = combat.state.frame), (this.#e = 0))
                    : event.kind === 'morrow' &&
                      event.cue === 'mirrorBurst' &&
                      !event.site &&
                      Number.isFinite(event.x) &&
                      Number.isFinite(event.z) &&
                      (event.site = {
                        x: event.x,
                        y: Math.max(0, event.y ?? 0),
                        z: event.z,
                        pane: event.pane ?? -1,
                        exitPane: mind.transit?.exit ?? -1,
                        mirrorBurst: !0,
                      })
        }
        if (
          !combat.result &&
          mind.stage === 'cast' &&
          !mind.fragment &&
          mind.cast &&
          mind.warning?.locked &&
          mind.warning.kind !== 'predict' &&
          (mind.cast !== g || !w)
        ) {
          let warning = mind.warning
          this.events.push({
            kind: 'morrow',
            cue: 'castLock',
            actor: this.boss,
            x: warning.x,
            y: Math.max(0.08, this.boss.y + 0.08),
            z: warning.z,
            yaw: warning.yaw,
            reach: warning.reach,
            halfAngle: warning.halfAngle,
            lunge: !!move2?.lunge,
            fullLunge: !!move2?.fullLunge,
            native: move2?.native ?? null,
            heavy: !!(move2?.heavy || mind.cast?.hits?.[0]?.heavy),
            airPursuit: move2?.airPursuit ?? null,
            airborne: !!(move2?.airborne || move2?.air),
            slam: !!move2?.slam,
            mirrorExit: !!move2?.mirrorExit,
            comboRole: move2?.comboRole ?? null,
            castSerial: this.#o(mind.cast),
            warnKind: warning.kind,
          })
        }
        ;(!combat.result &&
          A &&
          !I &&
          /** @type {DuelTypes.Cast} */ (g).outcome === 'whiff' &&
          /** @type {DuelTypes.Cast} */ (g).next >= (/** @type {DuelTypes.Cast} */ (g).hits?.length ?? 1) &&
          !/** @type {DuelTypes.Cast} */ (g).hits?.[M]?.bolt &&
          this.events.push({
            kind: 'morrow',
            cue: 'whiff',
            actor: this.boss,
            x: this.boss.x,
            y: Math.max(0.08, this.boss.y + 0.08),
            z: this.boss.z,
            yaw: b?.yaw ?? this.boss.yaw,
            reach: b?.reach ?? 0,
            halfAngle: b?.halfAngle ?? 0.96,
            lunge: !!move?.lunge,
            fullLunge: !!move?.fullLunge,
            native: move?.native ?? null,
            heavy: !!move?.heavy,
            airPursuit: move?.airPursuit ?? null,
            airborne: !!(move?.airborne || move?.air),
            slam: !!move?.slam,
            mirrorExit: !!move?.mirrorExit,
            comboRole: move?.comboRole ?? null,
            castSerial,
            flank: !!/** @type {DuelTypes.Cast} */ (g).flank,
          }),
          !!combat.result ||
          !!mind.aerial ||
          !!mind.transit ||
          !!mind.split ||
          !!mind.future ||
          !!mind.decision ||
          !!mind.final ||
          !!mind.verdict ||
          mind.stage === 'turn' ||
          mind.stage === 'mirror' ||
          mind.stage === 'step' ||
          mind.stage === 'awaken'
            ? (this.#e = 0)
            : this.boss.y > 0.05
              ? (this.#e = Math.max(this.#e, this.boss.y, mind.landing?.y ?? 0))
              : mind.landing ||
                (!G &&
                  this.#e > 0.18 &&
                  combat.state.frame - this.#t > 8 &&
                  (this.events.push({
                    kind: 'morrow',
                    cue: 'step',
                    actor: this.boss,
                    x: this.boss.x,
                    y: 0,
                    z: this.boss.z,
                    landing: !0,
                    height: this.#e,
                  }),
                  (this.#t = combat.state.frame)),
                (this.#e = 0)),
          /** @type {number} */ (m?.next) > /** @type {number} */ (note) &&
            /** @type {DuelTypes.Recording} */ (/** @type {DuelTypes.Cast} */ (m).move).frames &&
            /** @type {DuelTypes.Recording} */ (/** @type {DuelTypes.Cast} */ (m).move).pane >= 0 &&
            this.events.push(/** @type {DuelTypes.DuelEvent} */ ({
              kind: 'morrow',
              cue: 'resonate',
              actor: this.boss,
              pane: /** @type {DuelTypes.Recording} */ (/** @type {DuelTypes.Cast} */ (m).move).pane,
              site: /** @type {DuelTypes.Cast} */ (m).site,
              note,
            })))
        let aerial = this.foe.mind.aerial
        ;(c ||
          this.plant(
            {
              x: u,
              z: f,
              yaw,
            },
            !!combat.result ||
              this.unit.held ||
              this.charging ||
              this.attack?.id === 'hurt' ||
              !!(aerial && aerial.frame <= aerial.land + 23),
          ),
          l
            ? C &&
              !combat.result &&
              Object.assign(this.boss, {
                clip,
                time,
                loop,
              })
            : this.plantRival(p),
          (this.#a = this.#i(this.hero)),
          (this.#n = this.#i(this.boss)))
      }
      let alpha = this.dueTicks.alpha
      !combat.result &&
        alpha > 1e-4 &&
        this.#a &&
        this.#n &&
        (this.#d(this.hero, this.#s, this.#a, alpha, this.unit.hitstop > 0),
        this.#d(this.boss, this.#c, this.#n, alpha, this.foe.hitstop > 0),
        (this.#r = !0))
    }
  }

export { rs }
