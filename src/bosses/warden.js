import { WardenBattle, createWardenSimulation } from './warden-simulation.js'
import { d as $, h as wt } from '../effects/finishers.js'
import { b as C, c as rt, d as I, e as W, f as st, g as it } from '../animation/hammer.js'
import '../animation/cloth.js'
import './warden-patterns.js'
import '../combat/hazards.js'
import '../config/quality.js'
import { a as tt, c as et, e as at } from '../audio/warden.js'
import '../effects/impact.js'
import '../rendering/visibility.js'
import '../scenes/citadel.js'
import '../shaders/forge-glsl.js'
import { randomSeed, CameraRig } from '../rendering/camera.js'
import { createTrinityEffects } from '../combat/damage.js'
import { c as nt, e as ct } from '../characters/wardrobe.js'
import { a as lt } from '../effects/beam.js'
import '../animation/motion-rig.js'
import '../effects/particles.js'
import { f as mt, h as dt } from '../animation/skeleton.js'
import '../skills/target.js'
import '../animation/moves.js'
import '../animation/clips.js'
import '../effects/weapon-trails.js'
import '../animation/locomotion.js'
import '../skills/projectiles.js'
import '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import '../combat/actions.js'
import { f as ot } from '../audio/playback.js'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.js'
import '../rendering/viewport.js'
import '../config/outfits.js'
import { a as ut } from '../input/pointer.js'
import { disposeGraphics } from '../rendering/dispose.js'
import { orderedWeapons } from '../core/loadout.ts'
import '../config/roster.js'
import '../config/evasion.js'
import '../skills/get-skills.js'
import '../core/next-frame.ts'
import '../skills/hammer.js'
import '../effects/hammer.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import { Hc as J, Ic as K } from '../vendor/three-webgl.js'
import '../combat/unit.js'
import { AudioMixer } from '../audio/mixer.js'
import '../config/clip-names.js'
import '../skills/labels.js'
import {
  isBoss,
  isPrimaryEcho,
  clamp,
  lerp,
  angleDelta,
  smoothStep,
} from '../animation/idle.js'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.js'
var bt = ['swing', 'slam-1', 'slam-2', 'drive', 'boot', 'lift', 'fracture', 'plate'],
  kt = ['hurt-1', 'hurt-2', 'hurt-3', 'crush-1', 'crush-2', 'effort-1', 'effort-2'],
  zt = new Set(['boss_swing', 'boss_atk', 'bk_leap']),
  xt = new Set(['leap', 'windup'])
function Mt(k) {
  let t = []
  k.effectMix = {
    ...k.effectMix,
    boss_death_3: {
      files: ['/app/motions/ors-sound/defeat.mp3'],
    },
  }
  for (let e of [...bt, ...kt]) {
    let M = 'ors-' + e
    ;(t.push(M),
      (k.effectMix[M] = {
        files: ['/app/motions/ors-sound/' + e + '.mp3'],
        vocal: kt.includes(e),
      }))
  }
  k.preload = [...t, ...k.preload.filter((e) => !zt.has(e))]
  let r,
    s,
    n,
    c,
    l,
    o,
    f,
    p = 0,
    m = 0,
    a = 0,
    d = 0,
    g = 0
  function w() {
    ;((r = new WeakSet()), (s = n = c = l = -1 / 0), (o = !1), (f = null))
  }
  w()
  function h(e, M, F = 1, b = 0) {
    return k.play('ors-' + e, M, F, !1, b)
  }
  function v(e) {
    ;(f && e - s < 1.6 && f.setTargetAtTime(0, k.ctx.currentTime, 0.012), (f = null))
  }
  function i(e, M, F, b) {
    let V = h(M, F, b)
    V && (v(e), (f = V), (s = e))
  }
  function y(e, M) {
    if (e.fired || e.silent || r.has(e)) return
    let F = C(e)
    if (F === 'fracture') return
    let b = F === 'floor',
      V = F === 'boot' ? 1.42 : b ? 0.88 : 1.08 + 0.06 * (m % 3),
      z = e.impact - e.clock
    if (z > 0.25 / V + 0.065 || (r.add(e), z < 0.13)) return
    let q = ++m % 2 ? -0.14 : 0.14
    ;(h('swing', b ? 0.65 : F === 'boot' ? 0.21 : 0.48, V, b ? 0 : q),
      b && M - n > 4 && M - s > 1.6 && (i(M, 'effort-' + (1 + (g++ % 2)), 0.29, 0.96), (n = M)))
  }
  function O(e, M, F) {
    let b = C(e)
    if (b === 'fracture') return h('fracture', 0.53)
    if (M) return h('drive', 0.32, 1.06)
    if (b === 'floor') {
      let V = [0.98, 1.04, 0.94, 1][p % 4],
        z = e.key === 'pursuit' && !e.strike ? 0.76 : 0.91
      h('slam-' + (1 + (p++ % 2)), z, V) || k.play('bk_slam', z)
    } else F && (b === 'boot' ? h('boot', 0.67) : h('drive', 0.65, e.strike % 2 ? 1.06 : 0.94))
  }
  function x(e) {
    let { hero: M, boss: F, foe: b, events: V, visualTime: z } = e,
      q = !o && b.stun > 0 && !e.charging
    o = b.stun > 0
    let D = !1,
      X = !1,
      L = !1,
      R = !1,
      S
    for (let u of V) {
      if (u.actor === F) {
        u.kind === 'overload' ? (L = !0) : xt.has(u.kind) && h('lift', u.kind === 'leap' ? 0.32 : 0.16, 0.86)
        continue
      }
      if (u.actor === M) (u.kind === 'parry' && (D = !0), u.kind === 'hurt' && (X = !0))
      else if (!isPrimaryEcho(u.actor)) continue
      !u.impact ||
        !((u.damage ?? u.impactPower) > 0) ||
        (u.kind === 'finish' && (R = !0), (!S || S.weight < u.impact.weight) && (S = u.impact))
    }
    for (let u of V) u.actor === F && u.cinder && O(u.cinder, D, X)
    if (e.result) {
      b.health <= 0 && v(z)
      return
    }
    S && z - l > 0.16 && (h('plate', 0.08 + S.weight * 0.14, 1.13 - S.weight * 0.32, 0.12 * S.side), (l = z))
    let B = n === s ? 1 / 0 : z - s,
      vt = S && !e.charging && !S.armored && S.weight >= 0.67 && B >= 0.56 && z - c > 2
    if (L || R || (S && q) || vt) ((c = z), i(z, 'crush-' + (1 + (d++ % 2)), 0.64, 0.97))
    else if (D || (S && !e.charging && B >= (S.armored ? 1.9 : 1.35))) {
      let u = D ? 0.54 : (S.armored ? 0.36 : 0.46) + S.weight * 0.13
      i(z, 'hurt-' + (1 + (a++ % 3)), u, a % 2 ? 0.97 : 1.04)
    }
    for (let u of e.dangers) y(u, z)
  }
  function P(e) {
    return isBoss(e.actor) && (!!e.cinder || xt.has(e.kind) || e.kind === 'heavy')
  }
  return {
    update: x,
    reset: w,
    covers: P,
  }
}
var A = class extends CameraRig {
  constructor({ actionMode: t = ut() } = {}) {
    ;(super({
      actionMode: t,
    }),
      (this.normalEye = new K()),
      (this.normalRotation = new J()))
  }
  reset() {
    ;(super.reset(), (this.zone = null), (this.lift = 0))
  }
  follow(t, r) {
    ;(super.follow(t, r), this.frameCircle(t, r, Math.PI - this.look.yaw))
  }
  update(t, r, s) {
    ;(this.lift && (this.camera.position.copy(this.normalEye), (this.camera.fov = this.normalFov)),
      super.update(t, r, s),
      this.frameCircle(t, r, this.moveYaw))
  }
  frameCircle(t, r, s) {
    let n = t.foe.cast?.key === 'refuge' && !this.high && t.dangers.find((y) => y.key === 'refuge')
    if ((n && (this.zone || (this.entryYaw = s), (this.zone = n)), !this.zone)) return
    if (((this.lift = clamp(this.lift + (n ? r / 0.34 : -r / 0.48))), !this.lift)) {
      this.zone = null
      return
    }
    let { camera: c, zone: l, normalEye: o, normalRotation: f } = this,
      { hero: p } = t,
      m = smoothStep(this.lift)
    ;(!this.actionMode && !this.high && ((s += angleDelta(s, this.entryYaw) * m), (this.moveYaw = s)),
      o.copy(c.position),
      f.copy(c.quaternion),
      (this.normalFov = c.fov))
    let a = (p.x + l.x) * 0.38,
      d = (p.z + l.z) * 0.38,
      g = Math.max(Math.hypot(p.x - a, p.z - d) + 0.4, Math.hypot(l.x - a, l.z - d) + l.inner),
      w = Math.max(12, 3.18 * g) * Math.max(1, 0.93 / c.aspect),
      h = Math.min(w * 0.49, this.arenaLimit - Math.hypot(a, d) - 0.1)
    ;(c.position.set(a - h * Math.sin(s), Math.sqrt(w * w - h * h), d - h * Math.cos(s)),
      c.lookAt(a, 0, d),
      c.position.lerp(o, 1 - m),
      c.quaternion.slerp(f, 1 - m),
      (c.fov = lerp(this.normalFov, 60, m)))
    let { view: v, aspect: i } = c
    ;(v?.enabled ? c.setViewOffset(i, 1, v.offsetX, v.offsetY * (1 - m), i, 1) : c.updateProjectionMatrix(),
      c.updateMatrixWorld())
  }
}
var St = (k) => k.cinder || k.impact || k.kind === 'hurt' || k.kind === 'parry',
  Ft = 0.013,
  _ = class extends A {
    reset() {
      ;(super.reset(),
        (this.strength = 0),
        (this.age = this.duration = this.lastFall = 0),
        this.camera.view?.enabled && this.camera.clearViewOffset())
    }
    bossVisibility(t, r) {
      if (r.hp <= 0) return 1
      let s = super.bossVisibility(t, r)
      return s + (1 - s) * smoothStep(this.lift)
    }
    impact(t, r) {
      return (
        (this.age += r),
        (this.age >= this.duration || this.high || this.reduced) && (this.strength = 0),
        !this.strength && !t.some(St) ? super.impact(t, r) : ((this.kick = 0), 0)
      )
    }
    follow(t, r) {
      ;(super.follow(t, r), this.recoil(t))
    }
    update(t, r, s) {
      ;(this.camera.view?.enabled && this.camera.clearViewOffset(), super.update(t, r, s), this.recoil(t))
    }
    pulse(t, r, s, n) {
      ;(this.strength && t <= this.strength * (1 - this.age / this.duration) ** 2) ||
        ((this.strength = t), (this.duration = r), (this.age = 0), (this.horizontal = s), (this.vertical = n))
    }
    incoming(t, r, s, n, c, l) {
      let o = s?.cinder,
        f = o && C(o),
        p = o?.key === 'refuge' || !o ? r : s,
        m = t.x - p.x,
        a = t.z - p.z,
        d = Math.hypot(m, a),
        g = (m * l[0] + a * l[2]) / Math.max(1, d)
      if (c) return this.pulse(0.66, 0.105, -0.48 * g, -0.86)
      if (f === 'floor' || f === 'fracture') {
        let v = f === 'fracture' ? 0.34 : o.key === 'pursuit' && !o.strike ? 0.76 : 1,
          i = 1 - smoothStep((d - 1.5) / 13),
          y = Math.max(n ? 0.67 : 0, v * i)
        return this.pulse(y, 0.12 + 0.082 * y, 0.32 * g, 0.96)
      }
      if (!n) return
      if (f === 'boot') return this.pulse(0.5, 0.1, 0.65 * g, -0.7)
      if (o?.key === 'rising') return this.pulse(0.76, 0.14, 0.34 * g, -0.94)
      if (!o) return this.pulse(0.63, 0.14, 0.46 * g, 0.85)
      let w = o.yaw ?? r.yaw,
        h = Math.cos(w) * l[0] - Math.sin(w) * l[2]
      this.pulse(o.swing ? 0.48 : 0.69, 0.13, (o.strike % 2 ? -0.8 : 0.8) * h, 0.58)
    }
    outgoing({ actor: t, impact: r }, s) {
      let { travel: n, overhead: c, side: l = 1, kick: o } = r
      if (!(o > 0)) return
      let f = 0.85 * clamp(o)
      if (!n) return this.pulse(f, 0.09 + 0.09 * f, c ? 0 : 0.65 * l, c ? 1 : 0.65)
      let p = t.displayYaw ?? t.yaw,
        m = Math.sin(p),
        a = Math.cos(p),
        d = a * n.x + m * n.z,
        g = a * n.z - m * n.x,
        w = d * s[0] + g * s[2],
        h = Math.max(Math.abs(n.y), 0.32 * (1 - Math.abs(w)))
      this.pulse(f, 0.09 + 0.09 * f, w, n.y > 0 ? -h : h)
    }
    recoil({ hero: t, boss: r, events: s, foe: n, result: c }) {
      if (this.high || this.reduced) return
      let { camera: l } = this,
        o = l.matrixWorld.elements,
        f = !1,
        p = !1,
        m
      for (let i of s)
        (i.actor === r && i.cinder && (m = i),
          i.actor === t && (i.kind === 'hurt' && (f = !0), i.kind === 'parry' && (p = !0)),
          i.impact && (i.actor === t || isPrimaryEcho(i.actor)) && this.outgoing(i, o))
      if (((m || f || p) && this.incoming(t, r, m, f, p, o), c === '胜利')) {
        let i = rt(n)
        ;(i >= W && this.lastFall < W
          ? this.pulse(0.39, 0.146, 0, 1)
          : i >= I && this.lastFall < I && this.pulse(0.19, 0.1, 0, 1),
          (this.lastFall = i))
      }
      if (!this.strength) return
      let a = this.age / this.duration,
        d = Ft * this.strength * Math.cos(a * 2.5 * Math.PI) * (1 - a) ** 2 * (1 - this.lift),
        { view: g, aspect: w } = l,
        h = g?.enabled ? g.offsetX : 0,
        v = g?.enabled ? g.offsetY : 0
      l.setViewOffset(w, 1, h + this.horizontal * d, v + this.vertical * d, w, 1)
    }
  }
async function createEncounter(k, { tier: t, loadout: r }, s, n, c, l = wt) {
  let [o, f = null] = orderedWeapons(r),
    p = createTrinityEffects(o, f),
    m = c?.create ?? createWardenSimulation,
    a = new WardenBattle(t, o, f, (y) =>
      m({
        ...y,
        seed: randomSeed(),
      }),
    ),
    d = new _(),
    g = new nt(r.sets, n?.cast).preloadCombat(),
    w = new AudioMixer(at(o, tt, ot)),
    h = et(w),
    v = createResolutionController('warden'),
    i = await l(k, d, s, {
      library: g,
      graphics: v,
      battle: a,
      body: ct(o, n),
      accents: lt(a),
      weaponFX: p?.weaponFX,
      async castFactory(y, O, x, P) {
        let [e, M] = await Promise.all([mt(O, x, P, { standaloneBoss: true }), st()])
        return dt(y, {
          ...e,
          bossFinish: P,
          bossDeform: M(a, d.reduced),
        })
      },
      createStage: (y, O, x) => $(y, O, x, it.bind(null, a)),
    })
  ;((v.readTargets = i.readTargets), (v.disposeTargets = i.dispose))
  try {
    await Promise.all([g.loadTechniques(), g.load()])
  } catch (y) {
    throw (disposeGraphics(v), y)
  }
  return {
    rig: d,
    graphics: v,
    battle: a,
    audio: w,
    bossScore: Mt(w),
    prepare: i.prepare,
    sync: i.sync,
    redraw: i.redraw,
    reset() {
      ;(a.reset(t, o, f), h.reset(), d.reset(), i.reset())
    },
    step: (y, O) => a.step(y, O),
    draw(y, O) {
      ;(h.update(a), p?.update(a), i.render(a, y, O))
      let x = a.readout
      return (
        (x.tag = '阶段 ' + x.phase),
        (x.cast = x.staggered ? 'Staggered' : x.threat?.name),
        t !== 'easy' && x.threat?.kind === 'nova' && (x.cue = '#7fffd1'),
        (x.progress = x.staggered ? null : x.threat?.progress),
        x
      )
    },
  }
}
export { createEncounter }
