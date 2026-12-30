/** @import * as E from './contracts.ts' */
// 加载模型、动作和附着点。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { C as Xt, d as ia } from '../../animation/lion.js'
import { b as Js, c as zo } from '../../animation/motion-rig.js'
import {
  Fc as ze,
  He as go,
  Ic as Vector3,
  Vc as Color,
  j as be,
  kd as SpriteMaterial,
  ld as Sprite,
  m as De,
  md as MeshBasicMaterial,
  ne as Os,
  oa as vt,
  qa as Dt,
  qd as DataTexture,
} from '../../vendor/three-webgl.js'
import { clamp, lerp, yawTowards, angleDelta, smoothStep, q as TAU } from '../../animation/idle.ts'
import { Oa, an, Ha } from './animation-data.js'
import { ir, lr, pr, fr, dr } from './bone-map.js'
import { gr, xr, br, Mr, kr, qc, Uc, Lc, Rc, Bc, yt, zr, Sr, Tr, Gc } from './rig.js'

function Pr(/** @type {THREE.Object3D} */ n, /** @type {THREE.AnimationClip[]} */ e, o = !1) {
  let t = gr(n),
    maul = o ? null : Ha(t.spine, /** @type {THREE.Object3D} */ (n.getObjectByName('Jaw'))),
    a = xr(n),
    s = br(n, e),
    i = kr(n, o),
    p = Mr(t.legs),
    [l, h, d, g, m] = t.spine,
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    u = new Vector3(),
    w = new Vector3(),
    b = new Vector3(),
    x = !1,
    T = new Vector3(),
    from = 0,
    from2 = 0
  function P() {
    ;(maul?.restore(), i.restore(), s.restore(), a.restore(), x && t.restore(), (x = !1))
  }
  function V() {
    ;(P(), i.reset(), p.reset(), s.reset(), a.reset(), (from = from2 = 0))
    for (let leg of t.legs) ((leg.grounded = !1), (leg.previousStep = null))
  }
  function M(/** @type {E.Leg} */ F, /** @type {E.Boss} */ position2, /** @type {boolean|number|undefined} */ C, /** @type {number} */ j) {
    let cosine = Math.cos(position2.yaw),
      sine = Math.sin(position2.yaw)
    if (!C || j < 0.18) {
      F.grounded = !1
      return
    }
    F.grounded || (F.anchor.set(position2.x + cosine * vector3.x + sine * vector3.z, F.seat, position2.z - sine * vector3.x + cosine * vector3.z), (F.grounded = !0))
    let _ = F.anchor.x - position2.x,
      L = F.anchor.z - position2.z
    vector33.set(cosine * _ - sine * L, F.seat, sine * _ + cosine * L)
    let R = vector33.distanceTo(vector3),
      to2 = smoothStep((j - 0.18) / 0.59) * (1 - smoothStep((R - 0.18) / 0.57))
    vector3.lerp(vector33, to2)
  }
  function k(/** @type {number} */ F, /** @type {E.Frame} */ A, /** @type {{motion:string;time:number|undefined}} */ C) {
    let { boss, attack, player, path } = A,
      { gait, recovery } = boss,
      G = Uc.has(boss.motion) || boss.motion === 'lock12',
      clock = A.battle.clock,
      O = A.hunt && A.phase === 'fight' && !recovery?.interrupted,
      X = lr(boss, attack, path),
      Q = X == null ? 0 : Math.sin(Math.PI * clamp(X)),
      J = O ? A.hunt.last : null,
      Z = attack ? attack.elapsed - attack.wind : J ? J.active + A.hunt.sinceStrike : (recovery?.time ?? 0),
      B = attack?.key ?? J?.key ?? recovery?.move,
      K = Lc.has(/** @type {string} */ (B)) && !recovery?.interrupted,
      oe = B === 'gold-claw' || B === 'hunt-swipe',
      ne =
        O && attack?.kind === 'pounce'
          ? yt(Z + attack.airTime, -0.34, -0.16, 0)
          : attack
            ? yt(Z, O ? -Math.min(0.73, attack.wind) : -0.73, -0.29, -0.076)
            : 0,
      D = attack || J || (recovery && !recovery.interrupted) ? yt(Z, -0.165, 0.045, 0.33) : 0,
      N = K ? yt(Z, -0.016, 0.116, 0.418) : 0,
      se = K ? yt(Z, 0.07, 0.247, 0.55) : 0,
      $ = O && (B === 'pounce' || B === 'hunt-pounce'),
      H = $ && attack ? yt(attack.elapsed / attack.lockAt, 0.21, 0.57, 0.84) : 0,
      ee = $ ? yt(Z, -0.033, 0.116, 0.33) : 0,
      ce = gait.weight * (1 - 0.79 * Math.max(H, ee)),
      ie = ce * gait.gallop,
      pe = ce - ie,
      angle = (gait.phase + (gait.lead < 0 ? 0.5 * gait.gallop : 0)) * TAU,
      cosine = Math.cos(angle - 0.38 * TAU),
      sine = Math.sin(angle + 0.13),
      cosine2 = Math.cos(angle - 0.14 * TAU),
      cosine3 = Math.cos(angle - 0.65 * TAU),
      ve = pe * Math.sin(angle * 2 - 0.43),
      lean = gait.lean,
      angle2 = angleDelta(boss.yaw, yawTowards(boss, player)),
      Oe = qc.has(C.motion) && !attack
    t.sample()
    let action = p.update(F, A, X),
      ye = O ? i.update(F, A, angle2) : null,
      Uo = A.integrated && A.phase === 'fight' && !G && !recovery?.interrupted,
      fraction = 1 - Math.exp(-F * 11)
    if (ye) ((from = ye.gaze), (from2 = ye.pitch))
    else if (Uo) {
      let Be = player.x - boss.x,
        pt = player.z - boss.z,
        he = Math.max(0.61, Be * Math.sin(boss.yaw) + pt * Math.cos(boss.yaw) - m.raw.z),
        Rt = Be * Math.cos(boss.yaw) - pt * Math.sin(boss.yaw) - m.raw.x
      T.set(0, 1, 0).applyQuaternion(m.orientation)
      let angle3 = Math.atan2(T.x, T.z),
        Ro = Math.abs(angle2) > 2.62 ? Math.sign(from || angle2) * 0.68 : Math.atan2(Rt, he),
        fraction2 = clamp(angleDelta(angle3, Ro), -0.96, 0.96),
        eo = attack?.flight ? 0.48 : 1 - 0.32 * D
      from = lerp(from, fraction2 * eo, fraction)
      let angle4 = Math.atan2(boss.y + m.raw.y - player.y - 1.36, Math.hypot(he, Rt))
      ;((from2 = lerp(from2, clamp(angle4 - 0.14, -0.24, 0.24) * eo, fraction)), i.track(F, A, from, fraction2, from2))
    } else
      ((from = lerp(from, clamp(angle2, -0.88, 0.88) * (Oe ? 0.74 : 0.52), fraction)),
        (from2 *= 1 - fraction),
        /** @type {number} */ (boss.impact?.age) < 0.24 && A.phase === 'fight' && i.track(F, A, from, from, from2))
    let yn = ye ? ye.breath : Math.sin(clock * 2.91) * 0.018
    if (((x = !0), !G)) {
      let Be = 0.077 * ie * cosine,
        pt = Oe ? smoothStep(gait.weight) * 0.072 : 0,
        he = pe * 0.071 * Math.sin(angle + 0.64),
        Rt = ne * 0.108 - D * 0.135 + N * 0.086,
        Lo = (attack?.side ?? 1) * ne,
        ps = -cosine * ie * 0.102,
        Ro = ie * (0.181 * cosine - 0.026)
      ;(vector34.set(
        -lean * 0.072 - he * 0.76,
        -0.082 * ie * cosine2 - 0.038 * ve - 0.081 * ne - 0.102 * se - pt * 0.45,
        -Ro + 0.047 * D - 0.046 * ne,
      ),
        u.set(
          lean * 0.131 + he - 0.042 * Lo,
          -0.122 * ie * cosine3 + 0.037 * ve - 0.049 * ne - 0.074 * D - 0.09 * N + yn - pt,
          Ro - Rt + 0.083 * Q,
        ),
        ye &&
          ((vector34.y -= 0.169 * ye.crouch + 0.13 * ye.drive + 0.095 * ye.brake),
          (vector34.z += 0.1 * ye.brake - 0.048 * ye.drive),
          (u.y += 0.285 * H + 0.36 * ee),
          oe && (u.y += 0.226 * yt(Z, -0.09, 0.11, 0.36)),
          (B === 'vice' || B === 'hunt-bite') && (u.y += 0.094 * yt(Z, -0.13, 0, 0.17)),
          (u.y -= 0.271 * ye.crouch + 0.123 * ye.brake + 0.24 * ye.rush + 0.059 * ye.reach),
          (u.z += 0.063 * ye.crouch + 0.097 * ye.drive + 0.127 * ye.reach - 0.138 * ye.brace),
          (u.x -= ye.twist * 0.54)),
        (vector34.x += action.bank * 0.17 + action.side * 0.075),
        (vector34.z -= 0.067 * action.beat),
        (vector34.y -= action.weight * 0.115 + 0.094 * action.beat),
        (u.x += 0.046 * action.bank - 0.105 * action.side),
        (u.z += action.weight * 0.08),
        (u.y -= action.weight * 0.126 + 0.063 * action.beat))
      let Kt = !O && X != null ? pr(attack, X, vector34, u) : 0,
        recoil = boss.recoil,
        xn = recoil ? Math.sin(Math.PI * Math.sqrt(clamp(recoil.age / recoil.duration))) * recoil.strength : 0,
        bo = A.integrated && !(o && boss.impact) ? Math.max(xn, 0.33 * boss.flash) : 0
      ;((u.z -= Math.cos(angle2) * 0.158 * bo),
        (u.x -= Math.sin(angle2) * 0.158 * bo),
        (u.y -= 0.069 * bo),
        l.offset(
          vector34.x,
          vector34.y,
          vector34.z,
          -Be - 0.046 * ne + 0.055 * se + Kt * 0.64,
          -lean * 0.13 - 0.051 * sine * ie - action.bank * 0.175,
          0.06 * lean + 0.039 * pe * Math.sin(angle),
        ),
        h.offset(
          lerp(vector34.x, u.x, 0.32),
          lerp(vector34.y, u.y, 0.32) + ps,
          lerp(vector34.z, u.z, 0.32),
          -0.023 * ie * cosine + Kt,
          lean * 0.053,
          -0.04 * lean,
        ),
        d.offset(
          u.x,
          u.y,
          u.z,
          Be + 0.045 * ne + 0.095 * N + Kt - 0.108 * bo,
          from * 0.24 + 0.07 * lean - (ye?.twist ?? 0),
          -0.163 * lean - 0.061 * pe * Math.sin(angle) - 0.041 * Lo + action.side * 0.088,
        ))
      let fs = 0.061 * ie * cosine3 + 0.036 * D + 0.046 * N + 0.59 * Kt - 0.14 * bo,
        ds = 0.45 * ie * u.y,
        us = ye ? 0.145 * ye.crouch + 0.144 * ye.rush + 0.063 * ye.drive - 0.207 * H - 0.11 * ee : 0
      ;(g.offset(
        u.x + from * 0.11,
        u.y - ds - 0.055 * ie - us * 0.5,
        u.z + 0.041 * ie,
        fs,
        from * 0.51,
        -lean * 0.081,
      ),
        m.offset(
          u.x + from * 0.26,
          u.y - ds * 1.66 - 0.136 * ie - 0.049 * ne - 0.061 * N + 0.032 * Q - us,
          u.z + 0.078 * ie - 0.06 * from * from,
          fs - 0.033 * Q + 0.038 * ne + from2,
          from - (ye?.twist ?? 0),
          -0.063 * lean,
        ),
        A.grab?.grip && maul?.pose(A.grab))
      for (let leg of t.legs) {
        let { front, side, seat, paw } = leg,
          Si = front ? u : vector34
        if ((vector32.copy(Si), O)) {
          let Ze = ia(leg, vector3, A),
            grip = A.grab?.grip
          ;(grip && ((vector3.y = lerp(vector3.y, seat, grip)), (Ze.angle *= 1 - grip)),
            M(leg, boss, (Ze.contact || grip) && vector3.y < seat + 0.028, 1),
            p.step(leg, boss, vector3, Ze),
            (leg.previousStep ??= {
              goal: new Vector3(),
              angle: 0,
              yaw: 0,
            }),
            leg.previousStep.goal.copy(vector3),
            (leg.previousStep.angle = Ze.angle),
            (leg.previousStep.yaw = Ze.yaw),
            leg.solve(vector3, 1, Ze.angle, Ze.yaw, ie > 0.2 || attack?.flight, vector32))
          continue
        }
        vector3.copy(paw.raw)
        let Pi = front && ((oe && side > 0) || B === 'furrows'),
          fraction3 = smoothStep((vector3.y - seat - 0.03) / 0.25),
          to2 = Pi ? gait.weight * (1 - fraction3) : gait.weight,
          Bt = Tr(leg, gait, w, 0),
          wn = Tr(leg, gait, b, 1)
        vector3.lerp(w.lerp(b, gait.gallop), to2)
        let Gt = lerp(Bt.angle, wn.angle, gait.gallop),
          yaw = lerp(Bt.yaw, wn.yaw, gait.gallop),
          gs = gait.gallop > 0.5 ? wn.contact : Bt.contact,
          from3 = to2,
          po = X != null ? fr(leg, attack, X, vector3, vector32, l) : dr(leg, attack, vector3, to2)
        if (
          (po &&
            ((from3 = lerp(from3, 1, po.weight)),
            (Gt = lerp(Gt, po.angle, po.weight)),
            (yaw = lerp(yaw, po.yaw, po.weight)),
            (gs = !1)),
          !A.hunt && oe && front && side === 1 && ((vector3.z += D * 0.135), (vector3.x -= D * 0.106)),
          !A.hunt && oe && !(front && side === 1))
        ) {
          let Ze = front ? -0.14 : side > 0 ? 0.056 : 0.155,
            fraction4 = clamp((Z + 0.34 - Ze) / 0.39),
            sine2 = Math.sin(fraction4 * Math.PI)
          ;((vector3.y += sine2 * 0.23),
            (vector3.z += 0.32 * Math.sin(TAU * (fraction4 - 0.5))),
            (from3 = Math.max(from3, sine2)),
            (Gt = 0.42 * sine2))
        }
        if (B === 'overrun' && attack && Z >= 0) {
          let Ze = smoothStep((Z - (front ? 0.015 : 0.16)) / (front ? 0.198 : 0.22))
          ;((vector3.z += (front ? 0.13 : -0.157) * Math.sin(Math.PI * Ze)),
            front || (vector3.y += 0.123 * Math.sin(Math.PI * Ze) ** 2))
        }
        let Vi = gs && to2 > 0.18 && vector3.y < seat + 0.051
        if (
          (M(leg, boss, Vi, to2),
          boss.y < 0.2 && vector3.y < seat - 0.002 && (vector3.y = seat),
          from3 < 0.001 && !action.weight && vector3.distanceToSquared(paw.raw) < 1e-6 && vector32.lengthSq() < 1e-5)
        )
          continue
        let to3 = leg.previousStep ? 1 - smoothStep((attack?.elapsed ?? recovery?.time ?? A.endAge) / 0.16) : 0
        if (
          (to3 > 0
            ? (vector3.lerp(/** @type {NonNullable<E.Leg['previousStep']>} */ (leg.previousStep).goal, to3),
              (from3 = lerp(from3, 1, to3)),
              (Gt = lerp(Gt, /** @type {NonNullable<E.Leg['previousStep']>} */ (leg.previousStep).angle, to3)),
              (yaw = lerp(yaw, /** @type {NonNullable<E.Leg['previousStep']>} */ (leg.previousStep).yaw, to3)))
            : (leg.previousStep = null),
          action.weight)
        ) {
          ;((Bt.angle = Gt), (Bt.yaw = yaw))
          let Ze = p.step(leg, boss, vector3, Bt)
          ;((from3 = lerp(from3, 1, /** @type {number} */ (Ze))), (Gt = Bt.angle), (yaw = Bt.yaw))
        }
        leg.solve(vector3, from3, Gt, yaw, ie > 0.2 && !to3, vector32)
      }
    }
    if (
      (((!O && C.motion === 'pounce') || (C.motion === 'leap' && !attack)) &&
        (t.base.node.position.z += Gc(/** @type {number} */ (C.time) * 24)),
      C.motion === 'tumble')
    ) {
      let Be = /** @type {number} */ (C.time) * 24,
        pt = Be < 64 ? zr(Rc, Be) : zr(Bc, Be - 64)
      t.base.node.position.y += pt + 0.095 * yt(Be, 6.6, 8.4, 12.8) + 0.035 * yt(Be, 64, 68, 72)
    }
    if (recovery?.drop) {
      let Be = clamp(Math.sqrt((2 * recovery.drop) / 22), 0.16, 0.52),
        pt = 1 - clamp(recovery.time / Be) ** 2
      t.base.node.position.y += recovery.drop * pt
    }
    ;(n.updateMatrixWorld(!0), s.update(F, A), a.update(F, A))
  }
  return {
    restore: P,
    reset: V,
    update: k,
    maul,
  }
}
var En = new Set(['idle', 'walk', 'run'])
function Dc(/** @type {THREE.AnimationMixer} */ n, /** @type {E.Actions} */ e) {
  /** @type {E.Actions} */
  let map = new Map()
  for (let t of ['claw', 'pounce', 'lock02']) {
    let clip = e.get(t).getClip(),
      a = clip.tracks.filter((track) => !track.name.startsWith('Lock_'))
    map.set(t, n.clipAction(new Os(t, clip.duration, a)))
  }
  return (
    map.set('clawRight', n.clipAction(Ar(map.get('claw').getClip()))),
    map.set('counteredRight', n.clipAction(Ar(e.get('countered').getClip()))),
    map
  )
}
function Ar(/** @type {THREE.AnimationClip} */ n) {
  let e = n.clone()
  for (let track of e.tracks) {
    if (/^(Silk|Thread|Tail)_/.test(track.name)) continue
    track.name = track.name.replace(/(_[FH]?)([LR])\./, (r, /** @type {string} */ a, /** @type {string} */ s) => a + (s === 'L' ? 'R.' : 'L.'))
    let t = track.values
    if (track.name.endsWith('.position')) for (let r = 0; r < t.length; r += 3) t[r] *= -1
    else if (track.name.endsWith('.quaternion'))
      for (let r = 0; r < t.length; r += 4) ((t[r + 1] *= -1), (t[r + 2] *= -1))
  }
  return e
}
function Ec() {
  let uint8Array = new Uint8Array(65536)
  for (let index = 0; index < 16384; index++) {
    let a = ((index % 128) + 0.5) / 128 - 0.5,
      s = (Math.floor(index / 128) + 0.5) / 128 - 0.5,
      i = Math.hypot(a, s) * 0.51,
      angle = Math.atan2(s, a),
      l = 0.7 + 0.18 * Math.cos(angle * 7) + 0.12 * Math.cos(angle * 23),
      h = Math.exp(-(((i - 0.114) / 0.006) ** 2)),
      d = Math.exp(-Math.max(0, i - 0.114) * 33) * l,
      g = ze.smoothstep(i, 0.104, 0.113)
    uint8Array.set([255, 90 + 125 * h, 12 + 97 * h, Math.min(255, (255 * h + 127 * d) * g)], index * 4)
  }
  let dataTexture = new DataTexture(uint8Array, 128, 128)
  ;((dataTexture.magFilter = vt), (dataTexture.minFilter = Dt), (dataTexture.generateMipmaps = !0), (dataTexture.needsUpdate = !0))
  let sprite = new Sprite(
    new SpriteMaterial({
      map: dataTexture,
      transparent: !0,
      blending: De,
      depthWrite: !1,
      color: new Color(2.65, 2.34, 1.67),
    }),
  )
  return (sprite.scale.setScalar(0.51), sprite)
}
async function loadLionModel(/** @type {InstanceType<typeof Js>} */ n = new Js(), e = !1) {
  let [{ scene, animations }, r] = await Promise.all([
      zo('app/bosses/lion/lion', n),
      e ? zo('app/bosses/lion/base', n) : null,
    ]),
    objectByName = /** @type {THREE.Object3D} */ (scene.getObjectByName('Eclipse')),
    /** @type {E.Fur} */
    s
  scene.traverse((mesh) => {
    if (
      /** @type {E.Fur} */ (mesh).isSkinnedMesh &&
      ((mesh.frustumCulled = !1),
      (mesh.castShadow = mesh.receiveShadow = !0),
      /** @type {E.Fur} */ (mesh).material.name === 'Sable'
        ? (/** @type {E.Fur} */ (mesh).material.color.setRGB(1.74, 1.81, 2.03),
          (/** @type {E.Fur} */ (mesh).material.roughness = 0.52),
          (/** @type {E.Fur} */ (mesh).material.onBeforeCompile = (material) => {
            material.fragmentShader = material.fragmentShader.replace(
              '#include <opaque_fragment>',
              `
          float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
          vec3 sheen = mix(vec3(.029,.045,.086),vec3(.238,.112,.043),smoothstep(-.6,.83,normal.y-normal.x*.64));
          outgoingLight += sheen * edge + vec3(.004,.003,.004);
          #include <opaque_fragment>
        `,
            )
          }))
        : (/** @type {E.Fur} */ (mesh).material.name === 'Gold' || /** @type {E.Fur} */ (mesh).material.name === 'Silk') &&
          (/** @type {E.Fur} */ (mesh).material.name === 'Silk' && (s = /** @type {E.Fur} */ (mesh)),
          /** @type {E.Fur} */ (mesh).material.color.multiplyScalar(1.26),
          /** @type {E.Fur} */ (mesh).material.emissive.setRGB(0.098, 0.041, 0.004)),
      /** @type {E.Fur} */ (mesh).material.name === 'Eclipse' || /** @type {E.Fur} */ (mesh).material.name === 'Eye')
    ) {
      let vertexColors = /** @type {E.Fur} */ (mesh).material.name === 'Eye',
        color = vertexColors ? new Color(2.2, 1.9, 1.6) : new Color(591114)
      ;(/** @type {E.Fur} */ (mesh).material.dispose(),
        (/** @type {E.LoadedSkin["material"]} */ (/** @type {E.LoadedSkin} */ (mesh).material) = new MeshBasicMaterial({
          name: /** @type {E.Fur} */ (mesh).material.name,
          color,
          vertexColors,
          side: be,
        })))
    }
  })
  let i = Ec()
  objectByName.add(i)
  let p = r && ir(scene, r),
    l = Pr(scene, animations, !!p),
    grip = p?.grip ?? /** @type {NonNullable<typeof l.maul>} */ (l.maul).grip,
    d = /** @type {THREE.AnimationClip} */ (animations.find((animation) => animation.name === 'lock10'))
  d.tracks = d.tracks.filter((track) => track.name !== 'Root.quaternion')
  let g = new go(scene),
    /** @type {E.Actions} */
    map = /** @type {E.Actions} */ (new Map(animations.map((/** @type {THREE.AnimationClip} */ animation) => [animation.name, g.clipAction(animation)]))),
    c = Dc(g, map),
    f = Array.from(
      {
        length: 48,
      },
      (M, k) => scene.getObjectByName('Lock_' + String(k + 1).padStart(2, '0')),
    ),
    /** @type {Map<THREE.Object3D,THREE.Vector3>} */
    map2 = new Map(),
    /** @type {THREE.AnimationAction|undefined} */
    v,
    /** @type {THREE.AnimationAction|undefined} */
    u,
    /** @type {number} */ w,
    /** @type {number} */ b,
    /** @type {number} */ x
  function T(/** @type {number} */ M) {
    let k = f[M - 1]
    !k || map2.has(k) || (map2.set(k, k.scale.clone()), k.scale.setScalar(1e-4))
  }
  function S() {
    for (let [M, k] of map2) M.scale.copy(k)
  }
  function z() {
    ;(p?.reset(),
      l.reset(),
      S(),
      map2.clear(),
      g.stopAllAction(),
      (u = v = void 0),
      (i.material.rotation = 0),
      P(0))
  }
  /** @param {number} [time] @param {E.Frame} [A] */
  function P(/** @type {number} */ M, motion = 'idle', time, A) {
    if (((s.visible = !A?.profile || map2.size < f.length), p && (A?.phase === 'victory' || motion === 'defeat'))) {
      ;((x = A?.phase === 'victory' ? Math.max(A.endAge, time ?? 0) : (time ?? x + M)), /** @type {NonNullable<typeof p>} */ (p).collapse(x, A))
      return
    }
    ;((x = 0), p?.restore(), l.restore(), S())
    let C =
      p && an(A)
        ? {
            motion: 'idle',
            time: A.boss.motionTime,
          }
        : A
          ? Sr(A.boss, A.attack, A.path, map)
          : {
              motion,
              time,
            }
    ;((motion = C.motion), (time = C.time))
    let j = A?.hunt && (A.attack ?? A.hunt.last),
      W = /** @type {number} */ (j?.side) < 0 && (motion === 'claw' || motion === 'countered'),
      _ = (j && c.get(W ? motion + 'Right' : motion)) || map.get(motion) || map.get('idle')
    v !== _ &&
      (u?.stop(),
      (u = v),
      (v = _.reset().setEffectiveWeight(1).play()),
      (v.paused = !0),
      (w = u ? 0 : 1),
      (b = 0))
    let duration = v.getClip().duration
    if (((b = Math.max(0, time ?? b + M)), (v.time = En.has(v.getClip().name) ? b % duration : Math.min(b, duration)), u)) {
      let clip = u.getClip()
      u.time = En.has(clip.name) ? (u.time + M) % clip.duration : Math.min(u.time + M, clip.duration)
      let G = motion === 'idle' ? 0.26 : motion === 'tumble' ? 0.1 : En.has(clip.name) ? 0.166 : 0.154
      w = Math.min(1, w + M / G)
      let Y = ze.smoothstep(w, 0, 1)
      ;(u.setEffectiveWeight(1 - Y), v.setEffectiveWeight(Y), w === 1 && (u.stop(), (u = void 0)))
    }
    g.update(0)
    for (let [R, G] of map2) (G.copy(R.scale), R.scale.setScalar(1e-4))
    ;(A && l.update(M, A, C),
      p?.update(M, A, motion, b),
      p || (A || scene.updateMatrixWorld(!0), /** @type {NonNullable<typeof l.maul>} */ (l.maul).track()),
      (i.material.rotation += M * 0.38))
  }
  function V() {
    ;(p?.dispose(),
      l.reset(),
      g.stopAllAction(),
      g.uncacheRoot(scene),
      scene.traverse((mesh) => {
        /** @type {E.LoadedSkin} */ (mesh).isSkinnedMesh && (/** @type {E.LoadedSkin} */ (mesh).geometry.dispose(), /** @type {E.LoadedSkin} */ (mesh).material.dispose(), /** @type {E.LoadedSkin} */ (mesh).skeleton.dispose())
      }),
      /** @type {THREE.Texture} */ (i.material.map).dispose(),
      i.material.dispose())
  }
  return (
    P(0),
    {
      root: scene,
      orb: objectByName,
      grip,
      update: P,
      spend: T,
      reset: z,
      dispose: V,
      runClip: map.get('run').getClip(),
    }
  )
}
function Cr(/** @type {E.Attack|null} */ n) {
  let shade = n?.shade
  return shade
    ? {
        heat: ze.smoothstep(/** @type {E.Attack} */ (n).elapsed - /** @type {E.Attack} */ (n).wind, -0.45, 0.06),
        reaches: (/** @type {IdleTypes.PlanarPoint} */ o) => !Xt(shade, o) && !Xt(/** @type {E.Attack} */ (n).cover, o),
      }
    : null
}
var On = (/** @type {E.Attack|null} */ n) => !!((n?.key === 'totality' || n?.flood) && n.resolved)
function Fr(/** @type {E.Frame} */ n, /** @type {number} */ e) {
  if (n.profile && n.phase === 'exposed') return 0.62
  let { attack } = n
  if (attack?.key === 'black-noon' || attack?.key === 'duskfall') return 0.93
  if (On(attack)) return 0.52
  let t = n.phase === 'fight' && (!n.hunt || n.integrated) ? 0.19 : 0
  return Math.max(t + e * 0.6, attack?.resolved && Oa(attack) ? 0.54 : 0)
}

export { loadLionModel, Cr, On, Fr }
