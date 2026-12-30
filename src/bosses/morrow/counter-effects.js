/** @import * as Mo from './stage-types.ts' */
// 反击、弹反与升空特效。
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { shaderSource9, vertexSource10 } from '../../shaders/morrow-sources.ts'
import { b as yp, f as xl } from '../../scenes/citadel.js'
import { a as ie } from '../../shaders/forge-glsl.js'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  Gc as Vector2,
  Ic as Vector3,
  Jc as Matrix3,
  Mc as Vector4,
  Tc as Group,
  Zc as BufferAttribute,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  j as ze,
  m as Rt,
  nc as et,
  nd as Mesh,
  re as HemisphereLight,
  sd as InstancedBufferAttribute,
  we as DirectionalLight,
} from '../../vendor/three-webgl.js'
import { Ye, mirrorPaneCenter } from './mirror-panes.js'
import { easeTraversalRange } from './traversal-math.js'
import { Ue, gh, groundOffset } from './reflection.js'
import { Dh } from './crossing-effects.js'
import { b1 } from './motion-library.js'
import { O1 } from './mirror-model.js'
import { H1, X1, K1 } from './forge-materials.js'
import { nm, sm, lm } from './forge-geometry.js'
import { fm, xm, km, zm } from './fracture-effects.js'
import { Im, Bm, Em } from './rush-effects.js'
import { Om, qm, Um, Hm, Vm, Zm, Jm } from './portal-effects.js'

function Qm(/** @type {PresentationTypes.Uniform<THREE.Vector3>} */ t, /** @type {Mo.TrackingPoint|null|undefined} */ position) {
  t.value.set(position?.x ?? 100, position?.y ?? 0, position?.z ?? 100)
}
function nw(/** @type {THREE.Scene} */ t) {
  t.environmentIntensity = 0.63
  let directionalLight = new DirectionalLight(16764296, 3.6)
  directionalLight.position.set(-9, 14, -17)
  let directionalLight2 = new DirectionalLight(13100543, 2.6)
  ;(directionalLight2.position.set(4, 8, 9), t.add(directionalLight, directionalLight2, new HemisphereLight(11198463, 6258324, 1.3)))
}
function jm(/** @type {THREE.Group} */ t) {
  t &&
    (t.removeFromParent(),
    t.traverse((/** @type {Mo.Removable} */ mesh) => {
      ;(mesh.isReflector && mesh.dispose?.(),
        mesh.geometry?.dispose?.(),
        Array.isArray(mesh.material) ? mesh.material.forEach((n) => n?.dispose?.()) : mesh.material?.dispose?.())
    }))
}
function e0(/** @type {THREE.Scene} */ t, /** @type {THREE.WebGLRenderer} */ e, /** @type {boolean} */ n, /** @type {{quality?:string|number}} */ a = {}) {
  let group = new Group(),
    uniforms = {
      uTransit: {
        value: new Vector4(0, 0, 0, -1),
      },
      uDuel: {
        value: new Vector4(0, 0, 1, 0),
      },
      uHorizon: {
        value: 0,
      },
      uShadow: {
        value: 0,
      },
      uTime: {
        value: 0,
      },
      uPhase: {
        value: 0,
      },
      uBreak: {
        value: 0,
      },
      uInversion: {
        value: 0,
      },
      uRoll: {
        value: new Matrix3(),
      },
      uStrike: {
        value: new Vector2(),
      },
      uNoise: {
        value: yp(),
      },
      uSource: {
        value: new Vector3(0, 4.4, -17),
      },
      uPlayer: {
        value: new Vector3(100, 0, 100),
      },
      uImage: {
        value: new Vector3(100, 0, 100),
      },
    },
    /** @type {ReturnType<typeof Bm>|undefined} */
    o
  n ? X1(group, uniforms) : (Em(group, uniforms), H1(group, uniforms), (o = Bm(group, uniforms)), o(0, 0))
  let s = sm(group, uniforms, n),
    c = nm(group, uniforms, n),
    l = xl(e, group, 256)
  ;((t.environment = l.texture), t.add(group))
  let u = n ? K1(t, uniforms.uSource.value) : nw(t),
    f = n && Im(t, uniforms, l.texture)
  n || km(t, uniforms, l.texture)
  let d = n ? Jm(t, uniforms, l.texture) : O1(t, uniforms, l.texture),
    p = !1,
    h = n && lm(t, uniforms, l.texture),
    group2 = new Group(),
    v = n ? gh(group2, uniforms, groundOffset) : null,
    x = xm(t, e, uniforms, l.texture, n),
    uCracks = /** @type {THREE.ShaderMaterial} */ (x.floor.material).uniforms.uCracks,
    y = n && fm(t, uniforms, uCracks)
  /** @param {PresentationTypes.Reply|null} [q] */
  function w(/** @type {DuelTypes.Mind|null} */ O, /** @type {boolean} */ U, q) {
    n && (/** @type {ReturnType<typeof Im>} */ (f).duelPanes(O, U, q), (p = !!O?.future), /** @type {ReturnType<typeof lm>} */ (h)(O?.future, U), /** @type {ReturnType<typeof fm>} */ (y)(O?.future, U))
  }
  n && t.add(group2)
  let M = n && Hm(group2),
    k =
      n &&
      zm(t, /** @type {ReturnType<typeof Im>} */ (f).panes, x.floor, x.backing, {
        hidden: [s, /** @type {ReturnType<typeof Hm>} */ (M)?.root],
      }),
    objectByName = /** @type {THREE.Object3D} */ (group.getObjectByName('Mirror cloister')),
    vector3 = new Vector3(),
    position = {
      x: 0,
      y: 0,
      z: 0,
    },
    position2 = {
      x: 0,
      z: 0,
      drop: 0,
      twist: 0,
      retreat: 0,
      light: 0,
      time: 0,
      phase: 0,
      reduced: !1,
    },
    C = !1,
    /** @type {ReturnType<typeof Dh>|null|undefined} */
    S,
    /** @type {ReturnType<typeof Om>|null|undefined} */
    _,
    /** @type {ReturnType<typeof Zm>|null|undefined} */
    L,
    /** @type {ReturnType<typeof Vm>|null|undefined} */
    A,
    /** @type {ReturnType<typeof Um>|null|undefined} */
    R,
    /** @type {ReturnType<typeof qm>|null|undefined} */
    F,
    D = 0,
    I = 0,
    /** @type {THREE.Camera|null} */ G = null,
    H = {
      cleared: !0,
    }
  function Z() {
    ;(S && (S.dispose?.(), (S = null)),
      L && (L.dispose?.(), (L = null)),
      _ && (_.dispose?.(), (_ = null)),
      A && (A.dispose?.(), (A = null)),
      R && (R.dispose?.(), (R = null)),
      F && (F.dispose?.(), (F = null)))
  }
  function N(/** @type {string|number} */ O) {
    if (O == null) return
    let U = typeof O == 'string' ? O : O <= 0.55 ? 'low' : O <= 0.82 ? 'medium' : 'high'
    ;(x.setQuality?.(U), /** @type {ReturnType<typeof zm>} */ (k)?.setQuality?.(U))
  }
  a?.quality && N(a.quality)
  function B() {
    let O = xl(e, group, 256),
      U = l
    ;((l = O),
      (t.environment = l.texture),
      t.traverse((q) => {
        let uSky = /** @type {THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>} */ (q).material?.uniforms?.uSky
        uSky && uSky.value === U.texture && (uSky.value = l.texture)
      }),
      U.dispose(),
      /** @type {ReturnType<typeof zm>} */ (k)?.invalidate?.())
  }
  /** @param {DuelTypes.Decision|null} [q] */
  function Y(O = 0, U = !1, q, Q = 0) {
    uniforms.uHorizon.value = Q
    let fraction = K.clamp(O, 0, 1),
      ne = U ? 0 : fraction,
      X = 1 - 0.977 * easeTraversalRange(ne, 0.27, 0.84)
    ;(uniforms.uDuel.value.set(fraction, ne, X, easeTraversalRange(fraction, 0.45, 0.99)), v?.(q, U))
  }
  /** @param {THREE.Camera} [O] */
  function J(O) {
    if ((O && (G = O), S)) return
    S = Dh(group2, e, uniforms, x, l.texture, M)
    let U = O ?? G
    U && e.compileAsync && e.compileAsync(group2, U, t)
  }
  function E(/** @type {number} */ time, /** @type {number} */ U, /** @type {BoundariesTypes.Position} */ position3, /** @type {CrossingTypes.Traverse|null} */ action, /** @type {number} */ phase, /** @type {boolean} */ reduced, /** @type {boolean} */ X, /** @type {number|undefined} */ re) {
    let we = uniforms.uInversion.value,
      Te = easeTraversalRange(phase, 0.04, 1),
      De = action?.drop ?? 0,
      fe = action?.landed ?? -1,
      ue = easeTraversalRange(fe, 0.05, 1.95),
      Pe = (action?.reveal ?? 0) * (1 - ue)
    ;((I = re ?? (X ? Math.min(1, I + U * 0.77) : 0)),
      phase === 0 ? (D = 0) : reduced || (D += U * Te * (2.5 + we * 5)))
    let position4 = uniforms.uDuel.value,
      light = (Pe || Te * (0.95 - 0.5 * we)) * (1 - I) * (1 - easeTraversalRange(position4.x, 0.09, 0.62)),
      me = action?.tier === 'nightmare'
    me && J()
    let Me = S?.(me ? action : null, reduced)
    if (me) {
      ;(_?.(null, reduced), L?.(null, reduced), R?.(null, reduced), F?.(null, reduced), A?.update(position3, null, !1, -1, time, reduced))
      let V = /** @type {CrossingTypes.Traverse} */ (action).beat === 'arrival' || /** @type {CrossingTypes.Traverse} */ (action).beat === 'rise'
      ;((/** @type {ReturnType<typeof Im>} */ (f).panes.visible = s.visible = objectByName.visible = /** @type {boolean} */ (Me) && !V),
        V &&
          ((uniforms.uTransit.value.z = easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (action).opening?.fade ?? 0, 0, 0.24)),
          (uniforms.uHorizon.value = /** @type {CrossingTypes.Traverse} */ (action).beat === 'arrival' ? (/** @type {CrossingTypes.Traverse} */ (action).opening?.fade ?? 0) : 0)),
        /** @type {NonNullable<typeof c>} */ (c)(!1),
        /** @type {ReturnType<typeof K1>} */ (u)(0, Me ? null : position3))
      return
    }
    ;(!action && (L || _ || A || R || F || S) && Z(),
      action && !L && ((L = Zm(t, e, uniforms, x, l.texture)), (A = Vm(t)), (R = Um(t)), (F = qm(t))))
    let Le = action?.tier === 'hard'
    if (
      (Le && !_ && (_ = Om(t, l.texture)),
      _?.(action, reduced),
      (/** @type {NonNullable<typeof x.steps>} */ (x.steps).pursuit.value = +Le),
      L?.(action, reduced),
      R?.(action, reduced),
      F?.(action, reduced),
      A)
    ) {
      let V = position3
      ;(Le && /** @type {CrossingTypes.Traverse} */ (action).gate != null && ((position.x = 0), (position.y = position3.y), (position.z = position3.z), (V = position)),
        A.update(V, action?.gate, action?.gateReady, action?.through, time, reduced))
    }
    let Ne = action?.stage === 'launch' ? Math.sin(Math.PI * action.launch) : 0,
      $ = Le && !reduced ? 0.44 * easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (action).d, -35, -5) - 0.78 * easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (action).d, 0, 56) + 0.34 * easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (action).d, 58, 93) : 0,
      ge = action ? De : -D - 51 * Te - 152 * we
    if (
      (M &&
        ((position2.x = action ? position3.x : 0),
        (position2.z = action ? position3.z : 0),
        (position2.drop = reduced ? 0 : ge),
        (position2.twist = reduced ? Math.PI * we : Math.PI * we + 0.24 * Math.sin(0.05 * ge) * Pe + 0.24 * Ne + $),
        (position2.retreat = easeTraversalRange(position4.y, 0, 0.64)),
        (position2.light = light),
        (position2.time = time),
        (position2.phase = phase),
        (position2.reduced = reduced),
        M.update(position2)),
      (/** @type {ReturnType<typeof Im>} */ (f).panes.visible = (!action || fe >= 0) && I < 1 && position4.x < 0.76),
      (s.visible = !p && !action && we === 0 && I < 1),
      (objectByName.visible = (!action || fe >= 0) && I < 1 && position4.x < 0.7),
      /** @type {NonNullable<typeof c>} */ (c)(we > 0 && objectByName.visible),
      (x.floor.visible = !action || De > 4),
      (x.floor.position.y = x.backing.position.y = groundOffset + (action ? De - 135 : 0)),
      uniforms.uTransit.value.set(Pe, Te, I, fe),
      action)
    ) {
      let V = position3.z - 36
      uniforms.uSource.value.lerp(vector3.set(-1.5 * Pe, 6 + Pe * 3 + Ne * 5, V), 1 - ue)
    }
    /** @type {ReturnType<typeof K1>} */ (u)(we, action ? position3 : null, position4.w)
  }
  return {
    prepareNightmare: J,
    finalDuel: Y,
    reflect: n
      ? /** @param {PresentationTypes.MemoryImage|null} [q] */ (/** @type {THREE.WebGLRenderer} */ O, /** @type {THREE.Camera} */ U, q) => {
          ;((G = U),
            /** @type {ReturnType<typeof Im>} */ (f).panes.visible && (/** @type {ReturnType<typeof Im>} */ (f).pose(uniforms.uTime.value, uniforms.uPhase.value, uniforms.uPlayer.value, U), /** @type {ReturnType<typeof zm>} */ (k)(O, U, q)))
        }
      : void 0,
    breakPane: (/** @type {THREE.Camera} */ O, /** @type {number} */ U) => n && /** @type {ReturnType<typeof Im>} */ (f).breakPane(O, U),
    duelPanes: w,
    setQuality: N,
    restoreReflections: B,
    resetPanes() {
      ;((C = !1),
        (D = 0),
        (I = 0),
        uniforms.uStrike.value.set(0, 0),
        Y(),
        n && /** @type {ReturnType<typeof Im>} */ (f).resetPanes(),
        w(null, !0),
        /** @type {ReturnType<typeof zm>} */ (k)?.invalidate?.())
    },
    dispose() {
      ;(Z(),
        /** @type {ReturnType<typeof zm>} */ (k)?.dispose?.(),
        x.dispose?.(),
        /** @type {ReturnType<typeof Im>} */ (f)?.dispose?.(),
        /** @type {ReturnType<typeof lm>} */ (h)?.dispose?.(),
        /** @type {ReturnType<typeof fm>} */ (y)?.dispose?.(),
        v?.dispose?.(),
        /** @type {ReturnType<typeof Hm>} */ (M)?.dispose?.(),
        /** @type {ReturnType<typeof Jm>} */ (d)?.dispose?.(),
        jm(group),
        jm(group2),
        t.environment === l.texture && (t.environment = null),
        l.dispose(),
        uniforms.uNoise.value?.dispose?.())
    },
    uniforms,
    cracks: /** @type {PresentationTypes.Cracks} */ (uCracks),
    steps: x.steps,
    /** @param {number} [fe] */
    update(/** @type {number} */ O, /** @type {number} */ U, /** @type {number} */ q, /** @type {BoundariesTypes.Position} */ Q, /** @type {Mo.TrackingPoint|null|undefined} */ position3, /** @type {number} */ ne, /** @type {boolean} */ X, /** @type {PresentationTypes.Bridge|null} */ re, we = !1, /** @type {CrossingTypes.Traverse|null} */ Te, De = !1, fe) {
      ;(o?.(O, U),
        (uniforms.uTime.value = O),
        (uniforms.uPhase.value = U),
        (uniforms.uBreak.value = q),
        Qm(uniforms.uPlayer, Q),
        Qm(uniforms.uImage, position3),
        n &&
          (/** @type {ReturnType<typeof Im>} */ (f).advance(ne, we),
          b1(uniforms, U),
          E(O, ne, Q, Te, U, we, De, fe),
          C || uniforms.uStrike.value.set(position3?.x ?? 0, position3?.z ?? 0),
          (C = U >= 1.06)),
        d(U, Math.max(I, easeTraversalRange(uniforms.uDuel.value.x, 0.55, 0.84))),
        x.update(ne, X, Te ? /** @type {PresentationTypes.Bridge} */ (H) : re, we))
    },
  }
}
var style = 0,
  Ni = 1,
  Ir = 2,
  Io = 3,
  Yi = 4,
  Do = 28,
  uc = Do * 2,
  iw = Do - 1,
  Lu = 8,
  Ru = 6,
  rw = 10,
  ow = 12,
  t0 = [0.185, 0.18, 0.2, 0.22, 0.21],
  sw = [0.2, 0.22, 0.25, 0.28, 0.26],
  cw = [0.34, 0.38],
  lw = 1 / 75,
  Ht = /** @returns {t is number} */ (/** @type {number|undefined} */ t) => Number.isFinite(t),
  a0 = /** @returns {position is THREE.Vector3Like} */ (/** @type {THREE.Vector3Like|undefined} */ position) => !!position && Ht(position.x) && Ht(position.y) && Ht(position.z)
function fc(/** @type {DuelTypes.Mind} */ t, /** @type {BoundariesTypes.Position} */ e, /** @type {DuelTypes.DuelEvent[]|null} */ n) {
  let move = t?.cast?.move
  if (move?.mirrorExit === !0) return Yi
  let i = t?.airPursuit?.active,
    r = !!i && (i.stage !== 'evasiveLand' || (e?.y ?? 0) > 0.2)
  if (t?.aerial || r || move?.airPursuit || move?.airborne || move?.air || (e?.y ?? 0) > 0.35) return Ir
  if (t?.stage === 'ward' || move?.id === 'counter' || move?.native === 'riposte') return Ni
  if (n?.length)
    for (let index = 0; index < n.length; index++) {
      let s = n[index]
      if (s.kind === 'parry') return Ni
      if (s.kind === 'morrow') {
        if (s.cue === 'deflect' || s.cue === 'turnblade' || s.cue === 'brace' || s.cue === 'airReverse')
          return Ni
        if (s.cue === 'slam' || s.cue === 'airDraw' || s.cue === 'airLand' || s.cue === 'airCrash') return Ir
        if (s.cue === 'egress') return Yi
      }
    }
  return move?.heavy ||
    move?.fullLunge ||
    move?.comboRole === 'guardBreak' ||
    move?.comboRole === 'wideFinish' ||
    t?.execution ||
    t?.final ||
    t?.blades?.theft
    ? Io
    : style
}
var n0 = shaderSource9,
  uw = `
  attribute vec4 wakeData;   // x = age (0..1), y = spanV (0 inner .. 1 tip), z = style, w = intensity
  attribute vec4 wakeFlow;   // xyz = world sweep tangent, w = arc coordinate (metres)
  uniform float uReduced;
  varying vec4 vWake;
  varying vec4 vFlow;
  varying vec3 vWorld;
  void main() {
    vWake = wakeData;
    vFlow = wakeFlow;
    vWorld = position;
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
  }
`,
  fw =
    n0 +
    `
  uniform float uReduced;
  varying vec4 vWake;
  varying vec4 vFlow;
  varying vec3 vWorld;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.31, 311.73));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  // Sparse, irregular, non-repeating prismatic streaks aligned along the sweep arc.
  // Hash-gated so ~70-80% of the blade interior stays clean negative space.
  float sparseStreak(float arc, float span, float age, float lanes, float cellLen, float threshold) {
    float laneCoord = span * lanes;
    float laneId = floor(laneCoord);
    float laneF = fract(laneCoord) - .5;
    float jitter = hash21(vec2(laneId, 1.37));
    float phase = hash21(vec2(laneId, 5.91)) * 7.13;
    float s = (arc + phase) / (cellLen * (.72 + .68 * jitter));
    float cellId = floor(s);
    float cellU = fract(s);
    float pick = hash21(vec2(cellId, laneId + 13.7));
    float gate = step(threshold, pick) * smoothstep(threshold, 1., pick);
    float rOff = (hash21(vec2(cellId, laneId + 29.1)) - .5) * .52;
    float halfLen = .16 + .24 * hash21(vec2(cellId, laneId + 47.3));
    float centerU = .5 + (hash21(vec2(cellId, laneId + 61.7)) - .5) * (.82 - 2. * halfLen);
    float along = 1. - smoothstep(halfLen * .32, halfLen, abs(cellU - centerU));
    float w = .052 + .042 * (1. - age);
    float across = exp(-abs(laneF - rOff) / max(.018, w * .45));
    return gate * along * across * across;
  }

  void main() {
    float age = clamp(vWake.x, 0., 1.);
    float span = clamp(vWake.y, 0., 1.);
    float style = vWake.z;
    float power = vWake.w;
    if (power <= .001 || age >= 1.) discard;

    // Shorter graceful visual taper: crisp entry just behind steel, feathery vanishing tail.
    float tailFade = pow(max(.0001, 1. - age), 1.95) * smoothstep(0., .045, age + .012);
    float ageCurve = pow(max(.0001, age), 1.25);
    float innerMask = smoothstep(.08 + .58 * ageCurve, .44 + .46 * ageCurve, span);
    float tipMask = 1. - smoothstep(.968, 1., span);

    // Safe view-grazing Fresnel so center stays translucent and reveals weapons, pose & warnings.
    vec3 toEye = cameraPosition - vWorld;
    float eyeLen = length(toEye);
    vec3 viewDir = eyeLen > .0001 ? toEye / eyeLen : vec3(0., 0., 1.);
    float sweepLen = length(vFlow.xyz);
    vec3 sweep = sweepLen > .0001 ? vFlow.xyz / sweepLen : vec3(0., 1., 0.);
    float graze = pow(max(.0001, 1. - abs(dot(viewDir, sweep))), 1.7);

    // 1. Translucent smoked-glass negative-space interior.
    float veil = (.026 + .052 * graze) * innerMask;

    // 2. Spectacular crisp razor cutting lip + tight leading prow glint.
    float lip = exp(-abs(span - .935) * 42.) * (1. - .48 * age);
    float prow = exp(-age * mix(16., 24., uReduced))
               * smoothstep(.58, .96, span)
               * exp(-abs(span - .93) * 16.);

    // 3. Fine separated prismatic dispersion whisper inboard of the cutting lip.
    float chromaEdge = exp(-abs(span - .865) * 48.)
                     * (1. - smoothstep(.04, .65, age))
                     * (1. - uReduced);

    // 4. Sparse irregular prismatic streaks through the outer sweep (zero repeating lattice).
    float arc = vFlow.w;
    float streakMask = smoothstep(.42, .86, span) * (1. - smoothstep(.95, 1., span));
    float streakA = sparseStreak(arc, span + .06 * age, age, 5.0, 1.25, .68) * streakMask;
    float streakB = sparseStreak(arc + 2.17, span - .04 * age, age, 8.5, .90, .80)
                  * smoothstep(.60, .93, span)
                  * (1. - smoothstep(.10, .60, age))
                  * (1. - uReduced);
    float streaks = min(1., streakA * .82 + streakB * .74) * (1. - .65 * uReduced);

    vec3 core, edge, prism;
    bladePalette(style, core, edge, prism);

    vec3 col = core * (veil * 1.15 + .48 * streakA)
             + edge * (.92 * lip + .78 * prow)
             + prism * (.58 * chromaEdge + .76 * streakB + .32 * streakA * (1. - age));

    // Soften floor intersection slightly so the reflection meets seamlessly without harsh clipping.
    float above = smoothstep(${groundOffset.toFixed(4)}, ${(groundOffset + 0.06).toFixed(4)}, vWorld.y);
    float body = veil + .68 * lip + .48 * prow + .38 * streaks + .22 * chromaEdge;
    float alpha = tailFade * tipMask * above * power * mix(1., .52, uReduced) * min(.60, body);
    if (alpha <= .003) discard;
    gl_FragColor = vec4(col, alpha);
    ${ie}
  }
`,
  dw = `
  attribute vec4 stamp;   // xy = world center, z = age (0..1), w = style
  attribute vec4 axis;    // xy = unit XZ tangent, z = half-length, w = intensity * widthScale
  varying vec2 vLocal;
  varying vec2 vWorldXZ;
  varying vec4 vMeta;     // x = age, y = style, z = intensity, w = aspect
  void main() {
    float halfLen = max(.35, axis.z);
    float halfWid = max(.22, min(1.35, halfLen * .46));
    vec2 fwd = axis.xy;
    vec2 right = vec2(fwd.y, -fwd.x);
    vec2 p = stamp.xy + fwd * (position.z * halfLen) + right * (position.x * halfWid);
    vLocal = position.xz;
    vWorldXZ = p;
    vMeta = vec4(stamp.z, stamp.w, axis.w, halfLen / halfWid);
    gl_Position = projectionMatrix * viewMatrix * vec4(p.x, ${(groundOffset + 0.004).toFixed(4)}, p.y, 1.);
  }
`,
  pw =
    n0 +
    `
  uniform float uReduced;
  varying vec2 vLocal;
  varying vec2 vWorldXZ;
  varying vec4 vMeta;
  void main() {
    if (dot(vWorldXZ, vWorldXZ) > ${(Ue * Ue).toFixed(2)}) discard;
    float age = clamp(vMeta.x, 0., 1.);
    float style = vMeta.y;
    float power = vMeta.z;
    if (power <= .001 || age >= 1.) discard;

    float fade = (1. - smoothstep(.14, 1., age)) * smoothstep(.0, .08, age + .03);
    // Directional blade-plane reflection streak (never a uniform radial disk or grid).
    float along = vLocal.y;
    float across = vLocal.x;
    float sweep = mix(along - .35 * (1. - 2. * age), along, uReduced);
    float coreLine = exp(-across * across * 16.5) * exp(-sweep * sweep * 2.8);
    float bevelGlow = exp(-across * across * 4.8) * exp(-along * along * 2.2);
    float gOff = sweep - .22;
    float glint = exp(-across * across * 28.) * exp(-gOff * gOff * 7.5) * (1. - .6 * uReduced);

    vec3 core, edge, prism;
    bladePalette(style, core, edge, prism);
    vec3 col = core * (.30 * bevelGlow + .42 * glint) + edge * (.72 * coreLine) + prism * (.28 * glint);
    // Strictly calibrated ceiling so floor warning fans above stay crisp and dominant.
    float alpha = fade * power * mix(1., .45, uReduced) * min(.28, .12 * bevelGlow + .24 * coreLine + .14 * glint);
    if (alpha <= .002) discard;
    gl_FragColor = vec4(col, alpha);
    ${ie}
  }
`,
  hw = vertexSource10,
  mw = `
  varying vec4 vBand;
  varying float vFade;
  varying float vY;

  float line(float d, float w) {
    float aa = min(.2, .6 * fwidth(d));
    return 1. - smoothstep(max(0., w - aa), w + aa, abs(d));
  }

  void main() {
    float u = vBand.x, d = vBand.y, age = vBand.z, mode = vBand.w;
    if (vFade <= .001 || vY < ${(groundOffset + 0.01).toFixed(4)}) discard;

    float core = line(d, .14);
    float bevel = exp(-5.6 * abs(d));
    float prow = exp(-14. * abs(u - .88));
    float glint = exp(-16. * abs(u - clamp(.35 + .55 * age, .2, .9))) * exp(-8. * abs(d));

    vec3 ice = vec3(.22, .95, 1.85);
    vec3 silver = vec3(1.55, 1.70, 1.90);
    vec3 crimson = vec3(1.75, .20, .07);
    vec3 tint = mode > .5 ? mix(ice, crimson, smoothstep(.28, .92, u)) : ice;

    vec3 col = tint * (bevel * .78 + .42 * glint) + silver * (core * .85 + .75 * prow);
    float alpha = vFade * min(.82, .85 * core + .45 * bevel + .32 * prow + .22 * glint) * smoothstep(.0, .14, min(u, 1. - u));
    if (alpha <= .003) discard;
    gl_FragColor = vec4(col, alpha);
    ${ie}
  }
`
function vw() {
  let bufferGeometry = new BufferGeometry(),
    float32Array = new Float32Array(uc * 3),
    float32Array2 = new Float32Array(uc * 4),
    float32Array3 = new Float32Array(uc * 4),
    uint16Array = new Uint16Array(iw * 6)
  return (
    bufferGeometry.setAttribute('position', new BufferAttribute(float32Array, 3).setUsage(et)),
    bufferGeometry.setAttribute('wakeData', new BufferAttribute(float32Array2, 4).setUsage(et)),
    bufferGeometry.setAttribute('wakeFlow', new BufferAttribute(float32Array3, 4).setUsage(et)),
    bufferGeometry.setIndex(new BufferAttribute(uint16Array, 1).setUsage(et)),
    bufferGeometry.setDrawRange(0, 0),
    bufferGeometry
  )
}
function gw() {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  return (
    instancedBufferGeometry.setAttribute('position', new ce([-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1], 3)),
    instancedBufferGeometry.setIndex([0, 1, 2, 2, 3, 0]),
    instancedBufferGeometry.setAttribute('stamp', new InstancedBufferAttribute(new Float32Array(Lu * 4), 4).setUsage(et)),
    instancedBufferGeometry.setAttribute('axis', new InstancedBufferAttribute(new Float32Array(Lu * 4), 4).setUsage(et)),
    (instancedBufferGeometry.instanceCount = 0),
    instancedBufferGeometry
  )
}
function xw() {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    e = [],
    n = []
  for (let index = 0; index < rw; index++) {
    let i = index === 0 ? ow : 5
    for (let index2 = 0; index2 <= i; index2++) {
      let o = e.length / 3
      ;(e.push(index2 / i, -1, index, index2 / i, 1, index), index2 && n.push(o - 2, o - 1, o, o, o - 1, o + 1))
    }
  }
  return (
    instancedBufferGeometry.setIndex(n),
    instancedBufferGeometry.setAttribute('position', new ce(e, 3)),
    instancedBufferGeometry.setAttribute('origin', new InstancedBufferAttribute(new Float32Array(Ru * 4), 4).setUsage(et)),
    instancedBufferGeometry.setAttribute('travel', new InstancedBufferAttribute(new Float32Array(Ru * 4), 4).setUsage(et)),
    (instancedBufferGeometry.instanceCount = 0),
    instancedBufferGeometry
  )
}
function i0(/** @type {THREE.Scene} */ t) {
  let uReduced = {
      value: 0,
    },
    geometry = vw(),
    shaderMaterial = new ShaderMaterial({
      vertexShader: uw,
      fragmentShader: fw,
      uniforms: {
        uReduced,
      },
      side: ze,
      forceSinglePass: !0,
      transparent: !0,
      depthWrite: !1,
      blending: Rt,
    }),
    mesh = new Mesh(geometry, shaderMaterial)
  ;((mesh.name = 'Morrow blade wake'), (mesh.frustumCulled = !1), (mesh.renderOrder = 17))
  let geometry2 = gw(),
    shaderMaterial2 = new ShaderMaterial({
      vertexShader: dw,
      fragmentShader: pw,
      uniforms: {
        uReduced,
      },
      transparent: !0,
      depthWrite: !1,
      blending: Rt,
    }),
    mesh2 = new Mesh(geometry2, shaderMaterial2)
  ;((mesh2.name = 'Morrow blade floor sheen'), (mesh2.frustumCulled = !1), (mesh2.renderOrder = 1))
  let geometry3 = xw(),
    shaderMaterial3 = new ShaderMaterial({
      vertexShader: hw,
      fragmentShader: mw,
      uniforms: {
        uReduced,
      },
      side: ze,
      forceSinglePass: !0,
      transparent: !0,
      depthWrite: !1,
      blending: Rt,
    }),
    mesh3 = new Mesh(geometry3, shaderMaterial3)
  ;((mesh3.name = 'Morrow mirror streak'), (mesh3.frustumCulled = !1), (mesh3.renderOrder = 16), t.add(mesh2, mesh3, mesh))
  let f = Array.from(
      {
        length: Do,
      },
      () => ({
        bx: 0,
        by: 0,
        bz: 0,
        tx: 0,
        ty: 0,
        tz: 0,
        dx: 0,
        dy: 0,
        dz: 1,
        age: 1,
        life: 0.185,
        style,
        intensity: 0,
        arc: 0,
        stroke: 0,
        seq: 0,
      }),
    ),
    d = 0,
    p = 0,
    stroke = 0,
    m = 0.185,
    v = !1,
    arc = 0,
    g = 0,
    y = !1,
    w = !1,
    M = 0,
    /** @type {string|null} */
    k = null,
    /** @type {number|null} */ z = null,
    /** @type {string|null} */
    P = null,
    /** @type {string|null} */ b = null,
    /** @type {DuelTypes.Cast|null} */
    T = null,
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    A = new Vector3(),
    R = new Vector3(),
    F = new Vector3(),
    D = new Vector3(),
    I = new Vector3(),
    G = new Vector3(),
    stamp = /** @type {THREE.BufferAttribute} */ (geometry2.attributes.stamp),
    axis = /** @type {THREE.BufferAttribute} */ (geometry2.attributes.axis),
    N = 1,
    origin = /** @type {THREE.BufferAttribute} */ (geometry3.attributes.origin),
    travel = /** @type {THREE.BufferAttribute} */ (geometry3.attributes.travel),
    /** @type {DuelTypes.Transit|null} */
    J = null,
    E = !1,
    O = !1,
    /** @type {DuelTypes.Cast|null} */
    U = null,
    q = style,
    Q = 1,
    he = 0,
    ne = (/** @type {number} */ me) => Number.isInteger(me) && me >= 0 && me < Ye
  function X() {
    ;(v && ((v = !1), stroke++), (w = !1), (g = 0))
  }
  function re(/** @type {number} */ me, /** @type {number} */ Me, /** @type {number} */ Le, /** @type {number} */ Ne, /** @type {number} */ $, /** @type {number} */ ge, /** @type {number} */ V, /** @type {number} */ xe, /** @type {number} */ ye, /** @type {number} */ style2, /** @type {number} */ intensity, /** @type {number} */ life, age = 0) {
    if (d === Do) {
      let nt = /** @type {typeof f[number]} */ (f.shift())
      ;(f.push(nt), d--)
    }
    let _e = f[d++]
    ;((_e.bx = me),
      (_e.by = Me),
      (_e.bz = Le),
      (_e.tx = Ne),
      (_e.ty = $),
      (_e.tz = ge),
      (_e.dx = V),
      (_e.dy = xe),
      (_e.dz = ye),
      (_e.age = age),
      (_e.life = life),
      (_e.style = style2),
      (_e.intensity = intensity),
      (_e.arc = arc),
      (_e.stroke = stroke),
      (_e.seq = ++p))
  }
  function we(/** @type {number} */ me, /** @type {number} */ Me, /** @type {number} */ Le, /** @type {number} */ Ne, /** @type {number} */ $, /** @type {number} */ ge, /** @type {number} */ V) {
    let magnitude = Math.hypot(Le, Ne),
      ye = magnitude > 1e-4 ? Le / magnitude : 0,
      Ae = magnitude > 1e-4 ? Ne / magnitude : 1
    geometry2.instanceCount === Lu && (stamp.array.copyWithin(0, 4), axis.array.copyWithin(0, 4), geometry2.instanceCount--)
    let ve = geometry2.instanceCount++
    ;(stamp.setXYZW(ve, me, Me, 0, ge), axis.setXYZW(ve, ye, Ae, $, V))
  }
  function Te(/** @type {number} */ me, /** @type {number} */ Me, /** @type {number} */ Le, /** @type {number} */ Ne, /** @type {number} */ $, /** @type {number} */ ge, /** @type {number} */ V, /** @type {boolean} */ xe) {
    let magnitude = Math.hypot(Ne, $, ge)
    if (magnitude < 1e-4 || V < 0.2) return
    geometry3.instanceCount === Ru && (origin.array.copyWithin(0, 4), travel.array.copyWithin(0, 4), geometry3.instanceCount--)
    let Ae = geometry3.instanceCount++
    ;(origin.setXYZW(Ae, me, Me, Le, 0), travel.setXYZW(Ae, Ne / magnitude, $ / magnitude, ge / magnitude, xe ? -V : V))
  }
  function De(/** @type {Mo.TrackingPoint} */ position, /** @type {number} */ Me, /** @type {IdleTypes.PlanarPoint|null|undefined} */ Le) {
    let Ne = Ht(position?.x) ? position.x : 0,
      $ = Ht(position?.z) ? position.z : 0,
      ge = ne(Me) ? mirrorPaneCenter(Me) : null,
      position2 = Le ?? ge,
      xe = 0,
      ye = 0,
      Ae = 0
    if ((position2 && Ht(position2.x) && Ht(position2.z) && ((xe = position2.x - Ne), (ye = position2.z - $), (Ae = Math.hypot(xe, ye))), Ae < 0.15))
      if (ge && Ht(ge.yaw)) ((xe = -Math.sin(ge.yaw)), (ye = -Math.cos(ge.yaw)), (Ae = 2.4))
      else {
        let angle = Ht(position?.yaw) ? position.yaw : 0
        ;((xe = Math.sin(angle)), (ye = Math.cos(angle)), (Ae = 3.2))
      }
    let magnitude = Math.hypot(xe, ye),
      Ze = magnitude > 1e-4 ? xe / magnitude : 0,
      be = magnitude > 1e-4 ? ye / magnitude : 1,
      fraction = K.clamp(Ae, 1.4, 5.4)
    ;(Te(Ne, Math.max(0, position?.y ?? 0), $, Ze, 0, be, fraction, !1),
      we(Ne + Ze * (fraction * 0.45), $ + be * (fraction * 0.45), Ze, be, Math.min(2.8, fraction * 0.55), Ni, 0.78))
  }
  /** @param {IdleTypes.PlanarPoint} [position2] @param {number} [Ne] */
  function fe(/** @type {Mo.TrackingPoint} */ position, /** @type {number} */ Me, position2, Ne) {
    let position3 = ne(Me) ? mirrorPaneCenter(Me) : null,
      ge = Ht(position2?.x) ? position2.x : position3 ? position3.x : Ht(position?.x) ? position.x : 0,
      V = Ht(position2?.z) ? position2.z : position3 ? position3.z : Ht(position?.z) ? position.z : 0,
      angle = Ht(Ne) ? Ne : position3 ? position3.yaw : Ht(position?.yaw) ? position.yaw : 0,
      sine = Math.sin(angle),
      cosine = Math.cos(angle)
    ;(Te(ge, Math.max(0, position?.y ?? 0), V, sine, 0, cosine, 3.8, !0),
      we(ge + sine * 1.4, V + cosine * 1.4, sine, cosine, 2.1, Yi, 0.88))
  }
  function ue() {
    ;((d = 0),
      (p = 0),
      (stroke = 0),
      (m = t0[style]),
      (v = !1),
      (arc = 0),
      (g = 0),
      (y = !1),
      (w = !1),
      (M = 0),
      (k = null),
      (z = null),
      (P = null),
      (b = null),
      (T = null),
      (N = 1),
      (J = null),
      (E = !1),
      (O = !1),
      (U = null),
      (q = style),
      (Q = 1),
      (he = 0),
      geometry.attributes.wakeData.array.fill(0),
      geometry.setDrawRange(0, 0),
      (mesh.visible = !1),
      (geometry2.instanceCount = 0),
      (mesh2.visible = !1),
      (geometry3.instanceCount = 0),
      (mesh3.visible = !1))
  }
  function Pe() {
    let array = geometry.attributes.wakeData.array
    if (d < 2) {
      for (let index = 0; index < uc; index++) array[index * 4 + 3] = 0
      ;(geometry.setDrawRange(0, 0), (mesh.visible = !1))
      return
    }
    let array2 = geometry.attributes.position.array,
      array3 = geometry.attributes.wakeFlow.array,
      array4 = /** @type {THREE.BufferAttribute} */ (geometry.index).array
    for (let index2 = 0; index2 < d; index2++) {
      let V = f[index2],
        xe = index2 * 2,
        ye = xe + 1,
        Ae = xe * 3,
        ve = ye * 3,
        Ze = xe * 4,
        be = ye * 4,
        _e = 0.34 + 0.62 * Math.pow(V.age, 1.35),
        nt = V.bx + (V.tx - V.bx) * _e,
        Ot = V.by + (V.ty - V.by) * _e,
        Ie = V.bz + (V.tz - V.bz) * _e
      ;((array2[Ae] = nt),
        (array2[Ae + 1] = Ot),
        (array2[Ae + 2] = Ie),
        (array2[ve] = V.tx),
        (array2[ve + 1] = V.ty),
        (array2[ve + 2] = V.tz),
        (array[Ze] = V.age),
        (array[Ze + 1] = 0),
        (array[Ze + 2] = V.style),
        (array[Ze + 3] = V.intensity),
        (array[be] = V.age),
        (array[be + 1] = 1),
        (array[be + 2] = V.style),
        (array[be + 3] = V.intensity),
        (array3[Ze] = V.dx),
        (array3[Ze + 1] = V.dy),
        (array3[Ze + 2] = V.dz),
        (array3[Ze + 3] = V.arc),
        (array3[be] = V.dx),
        (array3[be + 1] = V.dy),
        (array3[be + 2] = V.dz),
        (array3[be + 3] = V.arc))
    }
    for (let index3 = d; index3 < Do; index3++) {
      let V = index3 * 8
      ;((array[V + 3] = 0), (array[V + 7] = 0))
    }
    let $ = 0
    for (let index4 = 0; index4 < d - 1; index4++) {
      let V = f[index4],
        xe = f[index4 + 1]
      if (V.stroke !== xe.stroke || xe.seq !== V.seq + 1) continue
      let ye = index4 * 2,
        Ae = ye + 1,
        ve = ye + 2,
        Ze = ye + 3,
        be = ye * 3,
        _e = Ae * 3,
        nt = ve * 3,
        Ot = Ze * 3,
        Ie = array2[be],
        We = array2[be + 1],
        Wt = array2[be + 2],
        pt = array2[_e],
        Dt = array2[_e + 1],
        qt = array2[_e + 2],
        zt = array2[nt],
        oi = array2[nt + 1],
        si = array2[nt + 2],
        ua = array2[Ot],
        Nt = array2[Ot + 1],
        ka = array2[Ot + 2],
        vn = ua - pt,
        gn = Nt - Dt,
        In = ka - qt,
        Bn = vn * vn + gn * gn + In * In,
        xn = zt - Ie,
        ht = oi - We,
        Ua = si - Wt,
        ci = xn * xn + ht * ht + Ua * Ua
      if (Bn < 1e-4 || Bn > 3.42 || ci > 3.42) continue
      let Ta = pt - Ie,
        En = Dt - We,
        va = qt - Wt,
        ao = ua - zt,
        ir = Nt - oi,
        Ci = ka - si,
        rr = Ta * Ta + En * En + va * va,
        wn = ao * ao + ir * ir + Ci * Ci
      if (rr < 1e-6 || wn < 1e-6) continue
      let Yt = Ta * ao + En * ir + va * Ci
      if (Yt <= 0 || Yt * Yt < 0.0625 * rr * wn) continue
      let or = En * Ua - va * ht,
        cn = va * xn - Ta * Ua,
        yn = Ta * ht - En * xn,
        kn = zt - pt,
        Mn = oi - Dt,
        Wn = si - qt,
        li = gn * Wn - In * Mn,
        ui = In * kn - vn * Wn,
        no = vn * Mn - gn * kn,
        sr = or * or + cn * cn + yn * yn,
        cs = li * li + ui * ui + no * no
      if (sr < 1e-9 || cs < 1e-9) continue
      let io = or * li + cn * ui + yn * no
      io <= 0 ||
        io * io < 0.04 * sr * cs ||
        ((array4[$++] = ye), (array4[$++] = Ae), (array4[$++] = ve), (array4[$++] = Ae), (array4[$++] = Ze), (array4[$++] = ve))
    }
    ;(geometry.setDrawRange(0, $),
      (mesh.visible = $ > 0),
      $ > 0 &&
        ((geometry.attributes.position.needsUpdate = !0),
        (geometry.attributes.wakeData.needsUpdate = !0),
        (geometry.attributes.wakeFlow.needsUpdate = !0),
        (/** @type {THREE.BufferAttribute} */ (geometry.index).needsUpdate = !0)))
  }
  function Re(/** @type {Omit<Mo.View,"hero">} */ me, /** @type {number} */ Me, /** @type {boolean} */ Le) {
    uReduced.value = Le ? 1 : 0
    let Ne = Ht(Me) && Me > 0 ? Me : 0,
      $ = Ne > 0 ? Math.min(Ne, 0.1) : 0,
      ge = Ne > 0.12,
      boss2 = /** @type {Mo.FighterView & {base:THREE.Vector3;tip:THREE.Vector3}} */ (me?.boss),
      foe = me?.foe,
      mind = foe?.mind,
      events = me?.events
    if ($ > 0) {
      let Ie = 0
      for (let index = 0; index < d; index++) {
        let Dt = f[index]
        if (((Dt.age += $ / Dt.life), Dt.age < 1)) {
          if (Ie !== index) {
            let qt = f[Ie]
            ;((f[Ie] = Dt), (f[index] = qt))
          }
          Ie++
        }
      }
      d = Ie
      let instanceCount = 0
      for (let index2 = 0; index2 < geometry2.instanceCount; index2++) {
        let Dt = Math.round(stamp.getW(index2)),
          qt = sw[Dt] ?? 0.24,
          zt = stamp.getZ(index2) + $ / qt
        zt < 1 && (stamp.copyAt(instanceCount, stamp, index2).setZ(instanceCount, zt), axis.copyAt(instanceCount++, axis, index2))
      }
      geometry2.instanceCount = instanceCount
      let instanceCount2 = 0
      for (let index3 = 0; index3 < geometry3.instanceCount; index3++) {
        let Dt = travel.getW(index3) < 0 ? 1 : 0,
          qt = origin.getW(index3) + $ / cw[Dt]
        qt < 1 && (origin.copyAt(instanceCount2, origin, index3).setW(instanceCount2, qt), travel.copyAt(instanceCount2++, travel, index3))
      }
      ;((geometry3.instanceCount = instanceCount2), (Q += $), (he = Math.max(0, he - $)))
    }
    let ve = mind?.transit ?? null
    ve !== J && ((J = ve), (E = !1), (O = !1))
    let Ze = !1,
      be = !1
    if (events?.length)
      for (let index4 = 0; index4 < events.length; index4++) {
        let event = events[index4]
        if (event.kind === 'parry') {
          he = 0.14
          continue
        }
        event.kind === 'morrow' &&
          ((event.cue === 'deflect' ||
            event.cue === 'turnblade' ||
            event.cue === 'brace' ||
            event.cue === 'airReverse') &&
            (he = 0.14),
          event.cue === 'mirrorBurst' || event.cue === 'ingress'
            ? !Ze &&
              (!ve || !E) &&
              ((Ze = !0),
              ve && (E = !0),
              De(
                {
                  x: Ht(event.x) ? event.x : boss2?.x,
                  y: Ht(event.y) ? event.y : boss2?.y,
                  z: Ht(event.z) ? event.z : boss2?.z,
                  yaw: boss2?.yaw,
                },
                event.pane ?? ve?.entry ?? -1,
                event.cue === 'mirrorBurst' ? ve?.target : null,
              ))
            : event.cue === 'egress' &&
              !be &&
              (!ve || !O) &&
              ((be = !0), ve && (O = !0), fe(boss2, event.pane ?? ve?.exit ?? -1, event)))
      }
    ve &&
      ((ve.stage === 'run' || ve.stage === 'enter') && !E
        ? ((E = !0), De(boss2 ?? ve.start, ve.entry, ve.target))
        : (ve.stage === 'exit' || ve.stage === 'land') && !O && ((O = !0), fe(boss2, ve.exit)))
    let cast = mind?.cast
    if (cast?.move?.mirrorExit === !0 && cast !== U) {
      U = cast
      let Ie = Ht(mind?.warning?.yaw) ? mind.warning.yaw : Ht(boss2?.yaw) ? boss2.yaw : 0
      fe(boss2, cast.pane ?? -1, boss2, Ie)
    } else cast || (U = null)
    let nt =
        foe?.present === !1 ||
        foe?.alive === !1 ||
        (foe?.stun ?? 0) > 0 ||
        (boss2?.stun ?? 0) > 0 ||
        (boss2?.hp ?? 1) <= 0,
      Ot = !me?.result && !nt && boss2 && !boss2.bare && (boss2.opacity ?? 1) > 0.45 && a0(boss2.base) && a0(boss2.tip)
    if ((ge && (X(), (y = !1)), Ot)) {
      A.subVectors(boss2.tip, boss2.base)
      let Ie = A.length()
      if (Ie >= 0.22 && Ie <= 3.2) {
        ;(R.copy(A).divideScalar(Ie), I.addVectors(boss2.base, boss2.tip).multiplyScalar(0.5))
        let We = boss2.clip ?? null,
          Wt = Ht(boss2.time) ? boss2.time : null,
          pt = boss2.visualWeapon ?? boss2.weapon ?? null,
          Dt = mind?.stage ?? null,
          qt = cast ?? null,
          zt = 0,
          oi = 0,
          si = 0,
          ua = 1,
          Nt = !1
        if (y) {
          G.addVectors(vector3, vector32).multiplyScalar(0.5)
          let Ci = I.distanceTo(G)
          ;((oi = vector3.distanceTo(boss2.base)),
            F.subVectors(boss2.tip, vector32),
            (zt = F.length()),
            D.copy(F).sub(boss2.base).add(vector3),
            (si = D.length()),
            (ua = vector33.dot(R)))
          let rr = k !== null && We !== null && We !== k,
            wn = z !== null && Wt !== null && (Wt < z - 0.04 || (!boss2.loop && Wt - z > Math.max(0.16, $ * 4))),
            Yt = P !== null && pt !== null && pt !== P,
            or = T !== null && qt !== null && qt !== T,
            cn = b === 'transit' || Dt === 'transit',
            yn = Math.min(1.15, Math.max(0.55, $ * 18)),
            kn = Math.min(1.85, Math.max(1.35, $ * 48)),
            Mn = Math.abs(Ie - M) > 0.42,
            Wn = Ci > 1.75 || oi > yn || zt > kn || Mn || ua < 0.25
          Nt = rr || wn || Yt || or || cn || Wn
        }
        let ka = $ > 0 && y && !Nt ? zt / $ : 0,
          vn = $ > 0 && y && !Nt ? si / $ : 0
        zt > 0.001 && !Nt ? F.divideScalar(zt) : F.copy(R)
        let gn = typeof boss2.trail == 'number',
          In = gn && boss2.trail > 0.05,
          Bn = cast?.hits?.length ? cast.hits[cast.hits.length - 1].frame + 6 : 1 / 0,
          xn = cast ? cast.index - cast.delay : -1,
          ht = Dt === 'cast' && !!cast && xn >= 0 && xn <= Bn,
          Ua = !gn && ht,
          ci = Dt === 'ward',
          Ta = he > 0 || (ci && (mind?.duelist?.active ? /** @type {number} */ (mind.duelist.active.contacts) > 0 : !gn)),
          En = fc(mind, boss2, events)
        ;(In || ht || Ta || En !== style) && ((q = En), (Q = 0))
        let style2 = Q <= 0.06 ? q : En,
          ao = ka > 1.15 || (y && !Nt && zt > 0.025),
          ir = $ > 0 && (((In || Ua) && ao) || (Ta && (vn > 1.5 || ka > 2.2)))
        if ((Nt && X(), ir && v && w && ka > 1.15 && zt > 0.001 && F.dot(vector34) < 0.15 && X(), ir)) {
          let Ci = style2 === Io ? 0.92 : style2 === Yi ? 0.9 : style2 === Ni ? 0.86 : style2 === Ir ? 0.8 : 0.62,
            fraction = K.clamp((ka - 2) / 18, 0, 0.28),
            wn = Math.min(1, Ci * (0.74 + fraction))
          ;(v ||
            (stroke++,
            (m = t0[style2] * (Le ? 0.45 : 1)),
            (v = !0),
            (arc = 0),
            (g = 0),
            (N = 1),
            y &&
              !Nt &&
              zt > 0.02 &&
              zt <= 1.65 &&
              ua > 0.35 &&
              re(vector3.x, vector3.y, vector3.z, vector32.x, vector32.y, vector32.z, F.x, F.y, F.z, style2, wn * 0.78, m, Math.min(0.18, $ / m))),
            (g += $))
          let Yt = d > 0 ? f[d - 1] : null
          if (!!Yt && Yt.stroke === stroke && d >= 2 && f[d - 2].stroke === stroke && g < lw && zt < 0.24)
            ((arc += zt),
              (Yt.bx = boss2.base.x),
              (Yt.by = boss2.base.y),
              (Yt.bz = boss2.base.z),
              (Yt.tx = boss2.tip.x),
              (Yt.ty = boss2.tip.y),
              (Yt.tz = boss2.tip.z),
              (Yt.dx = F.x),
              (Yt.dy = F.y),
              (Yt.dz = F.z),
              (Yt.age = 0),
              (Yt.style = style2),
              (Yt.intensity = wn),
              (Yt.arc = arc))
          else {
            if (((g = 0), y && !Nt && !Le && $ >= 0.012 && zt > 0.42 && zt <= 1.65 && ua > 0.45)) {
              let cn = (vector3.x + boss2.base.x) * 0.5,
                yn = (vector3.y + boss2.base.y) * 0.5,
                kn = (vector3.z + boss2.base.z) * 0.5,
                Mn = vector33.x + R.x,
                Wn = vector33.y + R.y,
                li = vector33.z + R.z,
                magnitude = Math.hypot(Mn, Wn, li),
                no = (M + Ie) * 0.5
              if (magnitude > 0.8) {
                let sr = no / magnitude,
                  cs = cn + Mn * sr,
                  io = yn + Wn * sr,
                  ex = kn + li * sr
                ;((arc += zt * 0.5),
                  re(cn, yn, kn, cs, io, ex, F.x, F.y, F.z, style2, wn * 0.92, m, Math.min(0.1, ($ * 0.5) / m)),
                  (arc += zt * 0.5))
              } else arc += Math.max(0.02, zt)
            } else arc += Math.max(0.02, zt)
            re(boss2.base.x, boss2.base.y, boss2.base.z, boss2.tip.x, boss2.tip.y, boss2.tip.z, F.x, F.y, F.z, style2, wn, m)
          }
          if (
            (ka > 1.15 && zt > 0.001 && !Nt && (vector34.copy(F), (w = !0)), (N += $), N >= (Le ? 0.085 : 0.045))
          ) {
            N = 0
            let cn = Math.max(0, I.y - groundOffset),
              yn = Math.exp(-cn * 0.48),
              magnitude2 = Math.hypot(A.x, A.z),
              magnitude3 = Math.hypot(F.x, F.z),
              Wn = magnitude3 > 0.12 ? F.x : magnitude2 > 0.08 ? A.x : Math.sin(boss2.yaw ?? 0),
              li = magnitude3 > 0.12 ? F.z : magnitude2 > 0.08 ? A.z : Math.cos(boss2.yaw ?? 0),
              fraction2 = K.clamp(0.62 + Ie * 0.48 + cn * 0.22, 0.65, 2.25)
            we(I.x, I.z, Wn, li, fraction2, style2, wn * yn)
          }
        } else $ > 0 && X()
        ;(vector3.copy(boss2.base),
          vector32.copy(boss2.tip),
          vector33.copy(R),
          (M = Ie),
          (k = We),
          (z = Wt),
          (P = pt),
          (b = Dt),
          (T = qt),
          (y = !0))
      } else (X(), (y = !1))
    } else (X(), (y = !1))
    ;(Pe(),
      (mesh2.visible = geometry2.instanceCount > 0),
      mesh2.visible && ((stamp.needsUpdate = !0), (axis.needsUpdate = !0)),
      (mesh3.visible = geometry3.instanceCount > 0),
      mesh3.visible && ((origin.needsUpdate = !0), (travel.needsUpdate = !0)))
  }
  function $e() {
    for (let mesh4 of [mesh, mesh2, mesh3]) (mesh4.removeFromParent(), mesh4.geometry.dispose(), mesh4.material.dispose())
  }
  return (
    ue(),
    {
      update: Re,
      reset: ue,
      dispose: $e,
    }
  )
}

export { e0, Ni, Ir, Io, Yi, fc, i0 }
