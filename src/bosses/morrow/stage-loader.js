/** @import * as Mo from './stage-types.ts' */
// 场景装配和异步加载，保留各项失败清理路径。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import { d as xp } from '../../animation/skeleton.js'
import { d as Ft } from '../../animation/locomotion.js'
import { O as Li, T as Ve } from '../../skills/techniques.js'
import { u as Hd } from '../../effects/brush-strokes.js'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  Ic as Vector3,
  Qc as Matrix4,
  Tc as Group,
  _d as ShaderMaterial,
  dd as ce,
  j as ze,
  l as _i,
  m as Rt,
  nc as et,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { createActor, setClip } from '../../animation/idle.ts'
import { weaponLook } from '../../config/rules.js'
import { mirrorPaneCenter } from './mirror-panes.js'
import { easeTraversalRange } from './traversal-math.js'
import { ba } from './journey.js'
import { groundOffset } from './reflection.js'
import { Ha } from './arrival-effects.js'
import { br, ru, k1, M1, S1, Ns } from './motion-library.js'

var Tn = 76,
  ou = 74,
  V3 = `
  attribute vec4 seed;
  attribute vec3 destination;
  uniform vec3 uHilt, uTip, uGrip, uPane;
  uniform float uTime;
  varying vec3 vWorld;
  varying vec3 vColor;
  varying vec2 vFlare;

  mat2 spin(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }

  void main() {
    float t = uTime;
    float order = seed.x;
    float start = .16+.23*(1.-order);
    float end = .67+.25*seed.y;
    float flight = smoothstep(start,end,t);
    float pulse = sin(3.14159*flight);
    float angle = order*149. + flight*(3.+seed.z*2.);
    vec3 p = position * pulse * (.034+.084*seed.w*seed.w);
    p.xy = spin(angle)*p.xy;
    p.yz = spin(angle*1.7)*p.yz;
    p += mix(mix(uHilt,uTip,order),destination,flight);
    p += pulse*vec3(cos(angle)*(.2+.4*seed.z),.21+.53*seed.w,sin(angle)*(.22+.48*seed.y));
    vec3 gold = vec3(1.36,.52,.14);
    vec3 blue = vec3(.39,.92,1.63);
    vColor = mix(gold,blue,smoothstep(.36,.67,t));
    if (gl_InstanceID >= ${Tn}) {
      // Two narrow filaments lead the eye from the remembered weapon
      // directly to the new grip. Stay high above combat warning lines.
      float q = clamp((t-.03-order*.32-seed.w*.08)/.43,0.,1.);
      float stretch = sin(q*3.14159);
      float along = q+position.y*(.008+.019*seed.y)*stretch;
      vec3 hand = mix(uHilt,uGrip,smoothstep(.41,.65,t));
      vec3 span = vec3(hand.z-uPane.z,0.,uPane.x-hand.x);
      vec3 side = dot(span,span) > 1e-6 ? normalize(span) : vec3(1.,0.,0.);
      float coil = 9.*along+step(.5,seed.z)*3.14159+seed.w*.84;
      vec3 offset = side*cos(coil)+vec3(0.,sin(coil),0.);
      p = mix(uPane,hand,along);
      p += stretch*(vec3(0.,1.16,0.)+offset*(.15+.21*seed.y));
      p += stretch*(side*position.x+vec3(0.,position.z,0.))*(.031+.056*seed.z);
      vColor = mix(blue,gold,step(.5,seed.z))*.86;
    }
    vWorld = p;
    vFlare = vec2(2.);
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    if (gl_InstanceID == 0) {
      // A soft, lens-shaped glint follows the hand through the exchange.
      vFlare = vec2((gl_VertexID == 1 || gl_VertexID == 4 || gl_VertexID == 5) ? 1. : -1.,
                    (gl_VertexID == 2 || gl_VertexID == 3 || gl_VertexID == 5) ? 1. : -1.);
      vec4 eye = viewMatrix*vec4(mix(uHilt,uGrip,smoothstep(.4,.64,t)),1.);
      eye.xy += vec2(.89,.51)*vFlare;
      gl_Position = projectionMatrix*eye;
    }
  }
`,
  N3 = `
  uniform float uTime;
  varying vec3 vWorld;
  varying vec3 vColor;
  varying vec2 vFlare;
  void main() {
    if (vFlare.x < 1.5) {
      vec2 p = abs(vFlare);
      float peak = sin(3.14159*smoothstep(.17,.93,uTime));
      float streak = exp(-p.x*4.-p.y*86.);
      float glow = exp(-length(p)*5.);
      float star = 2.*streak + .53*glow + 2.4*glow*glow*glow;
      gl_FragColor = vec4(vColor*star,peak*.74);
    } else {
      if (vWorld.y < 0.) discard;
      vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
      float glint = pow(abs(dot(n,vec3(.53,.72,.44))),8.);
      vec3 hue = vColor*(.24+.89*abs(n.y))+vec3(2.9)*glint;
      gl_FragColor = vec4(hue,.96);
    }
    ${ie}
  }
`
function Y3(/** @type {PresentationTypes.Reflector['uniforms']} */ uniforms) {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  instancedBufferGeometry.setAttribute(
    'position',
    new ce([-0.38, 0, 0, 0, 1, 0, 0.17, -0.8, 0.13, 0.17, -0.8, 0.13, 0, 1, 0, 0.38, -0.19, 0.4], 3),
  )
  let n = Tn + ou,
    instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(n * 4), 4),
    i = seededRandom(2835)
  for (let index = 0; index < n; index++) {
    let s = index < Tn ? index / Tn : (index - Tn) / ou
    instancedBufferAttribute.setXYZW(index, s, i(), i(), i())
  }
  ;(instancedBufferGeometry.setAttribute('seed', instancedBufferAttribute), instancedBufferGeometry.setAttribute('destination', new InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(et)))
  let mesh = new Mesh(
    instancedBufferGeometry,
    new ShaderMaterial({
      uniforms,
      vertexShader: V3,
      fragmentShader: N3,
      side: ze,
      transparent: !0,
      depthWrite: !1,
      blending: Rt,
    }),
  )
  return (
    (mesh.material.forceSinglePass = !0),
    (mesh.name = 'Morrow | Weapon exchange'),
    (mesh.visible = mesh.frustumCulled = !1),
    (mesh.renderOrder = 4),
    mesh
  )
}
function P1(/** @type {THREE.Group} */ t, /** @type {Mo.Batch} */ e, /** @type {Mo.Heroes} */ n) {
  let a = {
    uHilt: {
      value: new Vector3(),
    },
    uTip: {
      value: new Vector3(),
    },
    uGrip: {
      value: new Vector3(),
    },
    uGripL: {
      value: new Vector3(),
    },
    uDual: {
      value: 0,
    },
    uPane: {
      value: new Vector3(),
    },
    uTime: {
      value: 0,
    },
    uExchange: {
      value: new Vector3(),
    },
  }
  Ns(e.material, a, !0)
  let mesh = Y3(a)
  t.add(mesh)
  let destination = mesh.geometry.attributes.destination,
    weakSet = new WeakSet(),
    /** @type {Mo.Surface[]} */
    s = [],
    vector3 = new Vector3(),
    /** @type {Mo.Grip} */
    l = {
      clip: null,
      time: 0,
      planted: !0,
      weight: 0,
    },
    u = Ha[0],
    /** @type {Partial<import("../../skills/combat.ts").Footwork>} */
    footwork = {
      full: !1,
    },
    /** @type {number} */ d,
    p = !1,
    /** @type {number|null} */ h,
    /** @type {DuelTypes.BattleView|null|undefined} */
    m,
    /** @type {DuelTypes.Cast|DuelTypes.Blades["theft"]|null|undefined} */
    v
  function x(/** @type {THREE.Object3D} */ P) {
    !/** @type {Mo.Surface} */ (P).isMesh || !/** @type {Mo.Surface} */ (P).material || weakSet.has(/** @type {Mo.Surface} */ (P).material) || (Ns(/** @type {Mo.Surface} */ (P).material, a, !1), weakSet.add(/** @type {Mo.Surface} */ (P).material))
  }
  n.setEchoCoat?.((/** @type {THREE.Object3D} */ P) => P.traverse(x))
  function g() {
    ;((h = m = v = null), (p = !1), (mesh.visible = !1), (a.uExchange.value.y = 0), (a.uDual.value = 0))
  }
  function y(/** @type {Mo.CastView} */ P) {
    let { boss: boss2, foe } = P,
      theft = foe.mind.blades?.theft,
      S = theft?.broken ? null : (theft ?? foe.mind.cast)
    if (
      (m !== P && g(),
      (m = P),
      (d = 0),
      (p = !1),
      (!theft && foe.mind.stage !== 'cast') || !S?.move.frames || foe.mind.fragment)
    )
      return
    let _ = /** @type {Mo.RecordedCast} */ (S).move.weapon !== Ve.id
    if (/** @type {Mo.RecordedCast} */ (S).index > /** @type {Mo.RecordedCast} */ (S).delay) {
      _ && (h = foe.clock)
      return
    }
    if (((d = /** @type {Mo.RecordedCast} */ (S).index / /** @type {Mo.RecordedCast} */ (S).delay), (p = _), (l.planted = d < 0.46 || !!boss2.footwork), d < 0.46)) {
      let clips = n.hero.clips
      l.clip = theft ? clips.parry_l : (clips[u.clip] ?? clips.parry_l)
      let A = theft ? 0.22 : l.clip === clips.parry_l ? 0 : u.end
      ;((l.time = Math.min(A, /** @type {Mo.RecordedCast} */ (S).index * P.combat.tick)), (l.weight = easeTraversalRange(d, 0, 0.21) * (1 - easeTraversalRange(d, 0.34, 0.46))))
    } else {
      let frame2 = /** @type {Mo.RecordedCast} */ (S).move.frames[0],
        A = /** @type {Mo.RecordedCast} */ (S).move.air && /** @type {NonNullable<ReturnType<typeof Ft.weapons.get>>} */ (Ft.weapons.get(/** @type {Mo.RecordedCast} */ (S).move.weapon)).idle
      ;((l.clip = n.hero.clips[/** @type {string} */ (A || frame2.clip)]),
        (l.time = A ? 0 : frame2.time),
        (l.weight = easeTraversalRange(d, 0.46, 0.67)),
        (boss2.weapon = /** @type {Mo.RecordedCast} */ (S).move.weapon),
        (boss2.secondary = /** @type {Mo.RecordedCast} */ (S).move.secondary),
        (boss2.gripPose = l),
        boss2.footwork?.full &&
          ((footwork.tracks = boss2.footwork.tracks), (footwork.weight = boss2.footwork.weight), (boss2.footwork = /** @type {NonNullable<Mo.Model["footwork"]>} */ (footwork))))
    }
    boss2.impactPose = l
  }
  function w(/** @type {THREE.Object3D} */ P) {
    /** @type {Mo.Surface} */ (P).isMesh &&
      (weakSet.has(/** @type {Mo.Surface} */ (P).material) || (Ns(/** @type {Mo.Surface} */ (P).material, a, !1), (/** @type {Mo.Surface} */ (P).material.needsUpdate = !0), weakSet.add(/** @type {Mo.Surface} */ (P).material)),
      s.push(/** @type {Mo.Surface} */ (P)))
  }
  function M(/** @type {Mo.CastView} */ P, /** @type {boolean} */ b) {
    let { boss: boss2, foe } = P
    mesh.visible = !1
    let S = a.uExchange.value
    ;((S.y = 0), (a.uDual.value = 0))
    let transit = foe.mind.transit
    if (transit) {
      h = null
      let O =
        transit.stage === 'run'
          ? easeTraversalRange((1 - transit.progress) * transit.run, 0, 0.22)
          : transit.stage === 'land'
            ? easeTraversalRange(transit.progress, 0.4, 0.95)
            : 0
      ;(a.uGrip.value.copy(boss2.base), S.set(2.12 * O - 0.13, (1 - O) * (b ? 0.25 : 1), +(transit.stage === 'land')))
      return
    }
    if (!d || !p) {
      if (foe.mind.stage === 'hunt' && h != null && foe.clock > foe.mind.since && foe.clock >= foe.mind.followThrough) {
        let O = (foe.clock - Math.max(h, foe.mind.followThrough)) / 0.26
        ;(a.uGrip.value.copy(boss2.base),
          S.set(0.16 + 2 * easeTraversalRange(O, 0, 1), (b ? 0.24 : 0.92) * (1 - easeTraversalRange(O, 0.47, 1)), 0),
          O >= 1 && (h = null))
      } else foe.mind.stage !== 'cast' && foe.mind.stage !== 'hunt' && (h = null)
      return
    }
    let L = d,
      A = L >= 0.46,
      R = A ? easeTraversalRange(L, 0.52, 0.92) : 1 - easeTraversalRange(L, 0.14, 0.43),
      F = easeTraversalRange(L, 0.04, 0.22) * (1 - easeTraversalRange(L, 0.79, 0.96))
    S.set(2.12 * R - 0.13, F * (b ? 0.25 : 1), Number(A))
    let { uGrip, uGripL, uDual, uHilt, uTip } = a
    ;(uGrip.value.copy(boss2.base),
      A && weaponLook(boss2.weapon).twinHands && boss2.leftHand && (uGripL.value.copy(boss2.leftHand), (uDual.value = 1)))
    let N = /** @type {NonNullable<typeof v>} */ (foe.mind.blades?.theft ?? foe.mind.cast)
    ;((L < 0.35 || v !== N) && ((v = N), uHilt.value.copy(boss2.base), uTip.value.copy(boss2.tip)), (s.length = 0))
    let B = n.echoGear[0]?.group.children[0],
      Y = B?.name.startsWith('preview-')
    if (
      (A &&
        B &&
        (B.updateWorldMatrix(!0, !0),
        B.traverseVisible(w),
        Y &&
          B.children.length &&
          (uGrip.value.setFromMatrixPosition(B.children[0].matrixWorld),
          B.children.length > 1 &&
            B.children[1].visible &&
            (uGripL.value.setFromMatrixPosition(B.children[1].matrixWorld), (uDual.value = 1)))),
      b || L <= 0.03 || L >= 0.93)
    )
      return
    let pane = N.pane,
      position = N.site ?? (pane >= 0 && foe.mind.phase < 2 && mirrorPaneCenter(pane))
    ;(position && a.uPane.value.set(position.x, 2.88, position.z),
      (mesh.geometry.instanceCount = position ? Tn + ou : Tn),
      (mesh.visible = !0),
      (a.uTime.value = L))
    for (let index = 0; index < Tn; index++) {
      if (s.length && (Y || index % 4 === 0)) {
        let U = s[index % s.length],
          position2 = U.geometry.attributes.position
        vector3.fromBufferAttribute(position2, Math.floor(((index * 0.618034) % 1) * position2.count)).applyMatrix4(U.matrixWorld)
      } else
        A && index % 2 && weaponLook(boss2.weapon).twinHands
          ? vector3.lerpVectors(boss2.leftHand, boss2.leftTip, index / Tn)
          : vector3.lerpVectors(boss2.base, boss2.tip, index / Tn)
      destination.setXYZ(index, vector3.x, vector3.y, vector3.z)
    }
    destination.needsUpdate = !0
  }
  function k(/** @type {Mo.Batch} */ P) {
    Ns(P.material, a, !0)
  }
  function z() {
    ;(n.setEchoCoat?.(null), mesh.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose())
  }
  return {
    prepare: y,
    finishCast: M,
    reset: g,
    rebind: k,
    dispose: z,
  }
}
var X3 = `
  if (vLikeness > .5 || surface.z < -1.5) {
    if (surface.y <= 0. || vAboveGlass < echoFloor-.0001) discard;
    diffuseColor.a = surface.y;
    if (vLikeness > .5) {
      outgoingLight = shellLight;
      ${Hd('surface.x')}
    } else {
      float silverFacet = max(0., dot(normal, normalize(vec3(-.45,.69,.57))));
      float edge = pow(1. - clamp(abs(dot(normal, normalize(vViewPosition))), 0., 1.), 1.8);
      float gloss = pow(silverFacet, 8.);
      float blade = step(.5, surface.w) * (1. - step(1.5, surface.w));
      outgoingLight = mix(vec3(.007,.041,.071), vec3(.26,.52,.67), silverFacet);
      outgoingLight *= mix(vec3(1.),vec3(1.42,.54,.49),memoryLight);
      outgoingLight += mix(vec3(.25,1.3,1.46),vec3(1.76,.21,.086),memoryLight) * edge + vec3(.95,1.18,1.22) * gloss;
      outgoingLight += vec3(.39,1.35,1.19) * blade;
      vec3 obsidian = vec3(.004,.008,.019)+vec3(.067,.11,.22)*silverFacet*silverFacet;
      float gold = clamp(.5+.56*normal.x-.38*normal.y,0.,1.);
      obsidian += mix(vec3(.12,.44,.89),vec3(1.23,.45,.078),gold)*edge;
      obsidian += vec3(1.,.51,.13)*(.56*gloss+blade*1.27);
      outgoingLight = mix(outgoingLight,obsidian,emergence);
      // Apply after the obsidian finish so the counter cue survives the
      // dark shell. The blade and silhouette peak together on guard.
      outgoingLight += counterLight * vec3(2.6,.63,.12) * (.31 + 1.65*edge + 1.2*blade);
      if (surface.w < -.5) outgoingLight *= .42;
      if (vMemoryBody < -.5) {
        // Cold grazing light with a transparent core. Only the real
        // swordsman has weight on the floor and a reflection below it.
        float rim = smoothstep(.05,.48,vAboveGlass);
        outgoingLight = vec3(.29,.76,1.)*(.21+.6*silverFacet+1.87*edge+blade)+vec3(.86)*gloss;
        diffuseColor.a *= rim*(.63+.37*edge);
      } else if (vMemoryBody > .5) {
        // Frosted silver while tracking, hot amber once the lane is fixed.
        // Only the copies change. The knight keeps his obsidian silhouette.
        vec3 tint = mix(vec3(.34,.68,1.), vec3(1.,.57,.17), smoothstep(.09,.2,surface.x));
        outgoingLight = tint*(.20+.61*silverFacet+1.9*edge+1.3*blade)+vec3(.9)*gloss;
      }
      outgoingLight += surface.x * vec3(1.6,.82,.34);
    }
    outgoingLight += vec3(1.,.8,.52) * 3.5 * crossingGlass * exp(-abs(vAboveGlass) * 34.);
  }
  if (vMorrowBlade > .5) {
    // Keep the shared weapon geometry, UV sections and socket. Only the
    // real knight carries emerald silk and gilt fittings.
    float edge = pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
    float light = .55+.45*max(0.,normal.y);
    if (surface.w > 2.5) {
      vec3 silk = mix(vec3(.006,.16,.074),vec3(.01,.62,.245),vWrap);
      outgoingLight = silk*(light+.32*edge);
    } else if (surface.w > 1.5) outgoingLight = vec3(1.,.57,.15)*(light+.42*edge);
    else outgoingLight = vec3(.62,.76,.94)*(.28+vWrap+edge);
    outgoingLight += counterLight*vec3(2.6,.63,.12);
  }
  #include <opaque_fragment>
`
function T1(/** @type {Mo.Batch} */ t, /** @type {Mo.Commands} */ e) {
  ;((t.scale.z = -1), (t.castShadow = !0))
  let { material } = t
  ;((material.blending = _i), (material.depthWrite = !0))
  let onBeforeCompile = material.onBeforeCompile,
    i = material.customProgramCacheKey()
  ;((material.customProgramCacheKey = () => i + '.silver'),
    (material.onBeforeCompile = (material2, s) => {
      ;((material2.fragmentShader = material2.fragmentShader.replace(
        '#include <opaque_fragment>',
        `vec3 shellLight = outgoingLight;
#include <opaque_fragment>`,
      )),
        onBeforeCompile.call(material, material2, s),
        (t.userData.poseMap = material2.uniforms.poseMap.value),
        Object.assign(material2.uniforms, e))
      let c = `varying float vAboveGlass, vMemoryBody, vLikeness, vMorrowBlade, vWrap;
`
      ;((material2.vertexShader =
        c +
        `uniform float armored, dressedShadow, splitActive, beneath, perfectActive, likeness, lureRow;
` +
        material2.vertexShader.replace(
          '#include <project_vertex>',
          `
      bool knight = float(gl_InstanceID) < armored;
      vMorrowBlade = knight && bladeSection() ? 1. : 0.;
      vWrap = uv.y;
      bool lure = float(gl_InstanceID) == lureRow;
      vMemoryBody = lure ? -1. : (gl_InstanceID > 0 ? perfectActive : 0.);
      bool shadowImage = int(beneath) == gl_InstanceID + 2;
      vLikeness = shadowImage ? 1. : (gl_InstanceID == 0 ? likeness : 0.);
      vAboveGlass = (modelMatrix * instanceMatrix * vec4(transformed,1.)).y;
      #include <project_vertex>
      if ((knight || (shadowImage && dressedShadow > .5)) && (section < .5 || abs(section-4.) < .5)) gl_Position = vec4(2.,2.,2.,1.);
      if (beneath > .5 && (beneath < 1.5 || shadowImage) && cameraPosition.y > 0.) gl_Position = vec4(2.,2.,2.,1.);
      // Only the real knight has a body under the mirror. Hide only the exact
      // active split-copy rows so player doubles stay visible when a copy is spent.
      if (cameraPosition.y < 0. && (lure || (splitActive > .5 && gl_InstanceID >= 1 && float(gl_InstanceID) <= splitActive + .5)))
        gl_Position = vec4(2.,2.,2.,1.);
    `,
        )),
        (material2.fragmentShader =
          c +
          `uniform float emergence, crossingGlass, memoryLight, counterLight, echoFloor;
` +
          material2.fragmentShader.replace('#include <opaque_fragment>', X3)))
    }))
  let customDepthMaterial = t.customDepthMaterial
  if (customDepthMaterial) {
    let onBeforeCompile2 = customDepthMaterial.onBeforeCompile,
      s = customDepthMaterial.customProgramCacheKey()
    ;((customDepthMaterial.customProgramCacheKey = () => s + '.silverDepth'),
      (customDepthMaterial.onBeforeCompile = (material2, l) => {
        ;(onBeforeCompile2.call(customDepthMaterial, material2, l),
          (material2.uniforms.beneath = e.beneath),
          (material2.uniforms.lureRow = e.lureRow),
          (material2.uniforms.echoFloor = e.echoFloor),
          (material2.vertexShader =
            `varying float vShadowY;
uniform float beneath, lureRow;
` +
            material2.vertexShader.replace(
              '#include <project_vertex>',
              `
          vShadowY = (modelMatrix * instanceMatrix * vec4(transformed,1.)).y;
          bool shadowLure = float(gl_InstanceID) == lureRow;
          bool shadowHidden = beneath > .5 && (beneath < 1.5 || int(beneath) == gl_InstanceID + 2);
          #include <project_vertex>
          if (shadowLure || shadowHidden) gl_Position = vec4(2.,2.,2.,1.);
        `,
            )),
          (material2.fragmentShader =
            `varying float vShadowY;
uniform float echoFloor;
` +
            material2.fragmentShader.replace(
              '#include <alphatest_fragment>',
              `if (vShadowY < echoFloor - .0001) discard;
#include <alphatest_fragment>`,
            )))
      }))
  }
}
function Sr(/** @type {number} */ actorId, /** @type {Mo.Weapon} */ e = Ve.id, /** @type {Mo.Weapon|null} */ secondary = null) {
  let /** @type {Mo.Model} */ actor,
    position = /** @type {DuelTypes.VisualPose} */ ({}),
    r = /** @type {import("../../skills/combat.ts").FootState} */ ({})
  return (/** @type {Mo.AvatarSource} */ actor2, /** @type {boolean} */ previewTarget, /** @type {number} */ c, l = !1, /** @type {Mo.Grip|null} */ impactPose = null) => {
    let weapon = /** @type {NonNullable<ReturnType<typeof Ft.weapons.get>>} */ (Ft.weapons.get(actor2.weapon ?? e)),
      { motion, idle } = weapon,
      h = /** @type {number} */ (actor2.fallTime) > 0,
      m = actor?.weapon !== weapon.id || (!actor2.clip && !h && actor.clip === motion.fall.clip)
    return (
      m && ((actor = /** @type {Mo.Model} */ (createActor(actorId, 'hero', 0, 0, 0))), (actor.weapon = weapon.id), (actor.secondary = secondary), (actor.clip = idle)),
      (actor.previewTarget = previewTarget),
      (actor.wardrobePose = actor2.wardrobePose),
      (actor.smoothEcho = !!actor2.smoothEcho),
      (actor.x = actor2.x),
      (actor.y = actor2.y ?? 0),
      (actor.z = previewTarget ? -actor2.z : actor2.z),
      (actor.yaw = previewTarget ? Math.PI - actor2.yaw : actor2.yaw),
      (actor.opacity = actor2.opacity ?? 1),
      (actor.stepped = !1),
      (actor.impactPose = impactPose),
      (actor.gripPose = /** @type {number} */ (impactPose?.weight) > 0.4 ? impactPose : null),
      actor2.clip && !impactPose
        ? ((actor.displayYaw = actor.yaw), (actor.footwork = null), setClip(actor, actor2.clip, /** @type {number} */ (actor2.time), actor2.loop), (position.x = 1 / 0), actor)
        : (position.x === 1 / 0 && setClip(actor, idle, 0, !0),
          h
            ? ((actor.footwork = null),
              setClip(actor, motion.fall.clip, Math.min(/** @type {number} */ (actor2.fallTime), motion.fall.hold ?? 1 / 0), !motion.fall.hold),
              actor)
            : ((actor.time += c),
              m || l || Math.hypot(actor.x - position.x, actor.z - position.z) > 0.5 + 9 * c
                ? ((actor.displayYaw = actor.yaw), (actor.footwork = null), Li(actor, r, motion, actor, c || 1 / 60))
                : c > 0 && (Li(actor, r, motion, position, c), (actor.stepped = r.stepped)),
              (position.x = actor.x),
              (position.z = actor.z),
              (position.yaw = actor.yaw),
              actor))
    )
  }
}
function A1(/** @type {THREE.Object3D|undefined} */ t, /** @type {PresentationTypes.Uniform<number>} */ beneath2, n = !1) {
  if (!t) return
  let set = new Set()
  t.traverse((i) => {
    if (!/** @type {THREE.Mesh} */ (i).isMesh || !/** @type {THREE.Mesh} */ (i).material) return
    let r = Array.isArray(/** @type {THREE.Mesh} */ (i).material) ? /** @type {THREE.Mesh} */ (i).material : [/** @type {THREE.Mesh} */ (i).material]
    for (let o of r) {
      if (!o || set.has(o)) continue
      set.add(o)
      let onBeforeCompile = o.onBeforeCompile,
        c = o.customProgramCacheKey()
      ;((o.customProgramCacheKey = () => c + (n ? '.reflection' : '.runner')),
        (o.onBeforeCompile = (material, u) => {
          ;(onBeforeCompile.call(o, material, u),
            (material.uniforms.beneath = beneath2),
            (material.vertexShader =
              `uniform float beneath;
` +
              material.vertexShader.replace(
                '#include <project_vertex>',
                `
          #include <project_vertex>
          if (${n ? 'cameraPosition.y > 0.' : 'beneath > .5 && cameraPosition.y < 0.'}) gl_Position = vec4(2.,2.,2.,1.);
        `,
              )))
        }))
    }
  })
}
/**
 * @param {import('./contracts.ts').StageScene} t
 * @param {(actor: Mo.AvatarSource, foot: IdleTypes.PlanarPoint) => void} e
 * @param {boolean} [n]
 * @param {Mo.FigureOptions} [options]
 */
async function _1(
  t,
  e,
  n = !1,
  {
    primary = Ve.id,
    secondary = null,
    library,
    body,
    renderer,
    replayMaterial,
    previewMaterial,
    showcase,
    outfit,
    wardrobe,
    dressReflection = !1,
  } = {},
) {
  let group = new Group()
  group.userData.groundOffset = groundOffset
  /** @type {Mo.Heroes} */
  let m = /** @type {Mo.Heroes} */ (library ?? new br(/** @type {Mo.Weapon[]} */ ([primary, secondary].filter(Boolean)))),
    emergence = {
      value: 0,
    },
    crossingGlass = {
      value: 0,
    },
    memoryLight = {
      value: 0,
    },
    splitActive = {
      value: 0,
    },
    { beneath: beneath2, echoFloor: echoFloor2, lureRow: lureRow2 } = m,
    perfectActive = {
      value: 0,
    },
    likeness = {
      value: 0,
    },
    counterLight = {
      value: 0,
    },
    armored = {
      value: 0,
    },
    C = {
      armored,
      dressedShadow: {
        value: Number(dressReflection),
      },
      counterLight,
      emergence,
      crossingGlass,
      memoryLight,
      beneath: beneath2,
      echoFloor: echoFloor2,
      likeness,
      splitActive,
      perfectActive,
      lureRow: lureRow2,
    },
    /** @type {Mo.Costume|null|undefined} */
    S,
    /** @type {Mo.Reflection|undefined} */
    _,
    /** @type {Float32Array|undefined} */
    L,
    /** @type {Mo.Wardrobe|undefined} */
    A,
    /** @type {Mo.ArmorView|undefined} */
    R,
    /** @type {Mo.Stage|undefined} */
    F,
    /** @type {Mo.Batch} */ mesh,
    /** @type {ReturnType<typeof S1>} */
    I,
    /** @type {ReturnType<typeof P1>|null} */
    G,
    /** @type {ReturnType<typeof M1>} */
    H,
    /** @type {ReturnType<typeof k1>} */
    Z,
    /** @type {PresentationTypes.MemoryImage} */
    N
  try {
    let $ = Promise.resolve().then(() =>
        outfit?.(armored, {
          counterLight,
          crossingGlass,
          splitActive,
        }),
      ),
      body2 = Promise.resolve().then(() => (typeof body == 'function' ? body(/** @type {THREE.WebGLRenderer} */ (renderer)) : (body ?? null))),
      [V, xe, ye, Ae] = await Promise.allSettled([
        $,
        xp(group, m, n ? 28 : 16, {
          body: body2,
          previewMaterial: previewMaterial && ((ve, Ze, be) => previewMaterial(ve, Ze, be, C)),
          onRebuild(/** @type {THREE.Object3D} */ ve) {
            ve &&
              ((mesh = /** @type {Mo.Batch} */ (ve)),
              previewMaterial ? ((mesh.userData.poseMap = mesh.material.poseMap), (mesh.scale.z = -1)) : T1(mesh, C),
              N && (N.mesh = mesh),
              I?.rebind?.(mesh),
              G?.rebind?.(mesh),
              H?.rebind?.(mesh),
              Z?.rebind?.(mesh))
          },
        }),
        Promise.resolve().then(() => wardrobe?.(m)),
        dressReflection ? Promise.resolve().then(() => /** @type {NonNullable<typeof body>} */ (body)(/** @type {THREE.WebGLRenderer} */ (renderer))) : null,
      ])
    if (
      ((A = /** @type {PromiseFulfilledResult<Mo.Wardrobe|undefined>} */ (ye).value),
      (S = /** @type {PromiseFulfilledResult<Mo.Costume|null>} */ (Ae).value),
      V.status === 'fulfilled' && (R = V.value),
      xe.status === 'fulfilled' && (F = /** @type {Mo.Stage} */ (xe.value)),
      ye.status === 'rejected')
    )
      throw ye.reason
    if (V.status === 'rejected') throw V.reason
    if (xe.status === 'rejected') throw xe.reason
    if (Ae.status === 'rejected') throw Ae.reason
    if (
      ((n || primary !== Ve.id || secondary) && (await Promise.all([m.loadTechniques(), m.load()])),
      A?.guests.length && (await ru(m, A.guests)),
      showcase && (await showcase.load(m)),
      dressReflection)
    ) {
      let group2 = new Group()
      ;(group.add(group2),
        (_ = /** @type {Mo.Stage} */ (F).bindReflection(/** @type {Mo.Costume} */ (S), group2, /** @type {Mo.Batch} */ (group.getObjectByName('hero-batch-hero')))),
        (group2.children[0].name = 'challenge-reflection'),
        A1(group2, beneath2, !0),
        _.rest())
    }
  } catch ($) {
    throw (S?.dispose(), A?.dispose(), R?.dispose?.(), F?.dispose?.(), $)
  }
  ;((mesh = /** @type {Mo.Batch} */ (group.getObjectByName('echo-batch-hero'))),
    previewMaterial ? ((mesh.userData.poseMap = mesh.material.poseMap), (mesh.scale.z = -1)) : T1(mesh, C))
  let objectByName = /** @type {Mo.Batch} */ (group.getObjectByName('hero-batch-hero'))
  if (((objectByName.castShadow = !0), previewMaterial)) objectByName.userData.poseMap = objectByName.material.poseMap
  else {
    let material = objectByName.material,
      onBeforeCompile = material.onBeforeCompile,
      V = material.customProgramCacheKey()
    ;((material.customProgramCacheKey = () => V + '.runner'),
      (material.onBeforeCompile = (material2, ye) => {
        ;(onBeforeCompile.call(material, material2, ye),
          (objectByName.userData.poseMap = material2.uniforms.poseMap.value),
          (material2.uniforms.beneath = beneath2),
          (material2.vertexShader =
            `uniform float beneath;
` +
            material2.vertexShader.replace(
              '#include <project_vertex>',
              `
        #include <project_vertex>
        if (beneath > .5 && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
      `,
            )))
      }),
      A1(group.getObjectByName('fighter-body'), beneath2))
  }
  let Y = !!previewMaterial
  ;((I = S1(t, objectByName, mesh, m, replayMaterial)),
    (G = n ? P1(group, mesh, m) : null),
    n && m.prewarmEcho(/** @type {Mo.Weapon[]} */ ([primary, secondary].filter(Boolean))),
    (H = M1(objectByName, mesh, m, emergence, memoryLight, crossingGlass)))
  let J = Sr(0, primary, secondary),
    E = Sr(102, primary, secondary),
    O = Sr(102),
    U = Sr(113)
  Z = k1(group, mesh, m, Sr(121, primary, secondary), A?.guests)
  let /** @type {Mo.Model[]} */ q = [],
    matrix4 = new Matrix4(),
    he = 1,
    ne = 0,
    /** @type {NonNullable<DuelTypes.Mind["arena"]>["decoy"]|null} */
    X = null
  t.add(group)
  function re(/** @type {PresentationTypes.Frame | null | undefined} */ $, /** @type {number} */ ge) {
    let V = Z.finish($)
    if (!_) return
    if (!V) return _.rest()
    let { data, width: width2 } = /** @type {Mo.Stage} */ (F).echoSurface.poses.image,
      Ae = (beneath2.value - 2) * width2 * 4
    ;((L ??= new Float32Array(width2 * 4)), L.set(/** @type {Float32Array} */ (data).subarray(Ae, Ae + width2 * 4)), _.pose(/** @type {DuelTypes.Actor & import("../../characters/wardrobe/contracts.ts").GripActor} */ (V), ge, L))
  }
  function we(/** @type {Mo.AvatarSource | null} */ $, /** @type {Mo.AvatarSource | undefined} */ ge, /** @type {number} */ V, xe = 0, /** @type {import("three").Camera | undefined} */ ye) {
    if ((G?.reset(), Z.prepare(null), re(null, V), (likeness.value = 0), (lureRow2.value = -1), showcase)) {
      ;((group.visible = !0),
        (group.position.y = 0),
        mesh.scale.set(1, 1, 1),
        (q[0] = J(
          $ ?? {
            x: 0,
            z: 0,
            yaw: 0,
            opacity: 0,
          },
          !1,
          V,
        )),
        (q[1] = /** @type {Mo.Model} */ (showcase.actor)),
        /** @type {Mo.Stage} */ (F).update(q, V),
        /** @type {Mo.ArmorView} */ (R).update(/** @type {Mo.Stage} */ (F).echoSurface, !0))
      return
    }
    if (((group.visible = !!$), !$)) return I.update(null, 0, 0, null, !1)
    ;((beneath2.value = 0), (echoFloor2.value = groundOffset))
    let Ae = J($, !1, V)
    q[0] = Ae
    let ve = (ne < 1.49 && xe >= 1.49) || (ne > 1.29 && xe <= 1.29),
      Ze = !!R && !!/** @type {Mo.AvatarSource} */ (ge) && xe >= 1.49
    mesh.scale.set(1, 1, Ze ? 1 : -1)
    let be = Ze ? O(/** @type {Mo.AvatarSource} */ (ge), !1, V, ve) : E(ge ?? $, !!ge, V, ve)
    ne = xe
    let _e = K.smoothstep(xe, 1.1, 1.29),
      nt = K.smoothstep(xe, 1.49, 1.86)
    ;((counterLight.value = 0),
      (memoryLight.value = K.smoothstep(xe, 0.24, 0.94)),
      (emergence.value = K.smoothstep(xe, 1.29, 1.86)),
      (crossingGlass.value = Math.sin(Math.PI * (_e - nt))),
      (be.y -= 2.26 * (_e - nt)),
      ge && be.opacity > 0 ? (q[1] = be) : Y ? ((be.y = -1e3), (q[1] = be)) : (q.length = 1),
      (Y = !1),
      /** @type {Mo.Stage} */ (F).update(q, V),
      I.update($, V, xe, ye, !!ge, Ae, q[1]),
      R?.update(/** @type {Mo.Stage} */ (F).echoSurface, Ze),
      A?.update(/** @type {Mo.Stage} */ (F).echoSurface, q, armored.value, beneath2.value, -1),
      Te(Ae, $))
    let Ot = Ae.hips.y - Ae.y
    ;($.fallTime || (he = Ot), (group.position.y = he - Ot))
  }
  function Te(/** @type {Mo.Model} */ $, /** @type {Mo.AvatarSource} */ ge) {
    if ($.stepped && e) {
      let V = Math.round(/** @type {NonNullable<Mo.Model["footwork"]>} */ ($.footwork).phase * 2) % 2 === 1,
        { x: xe, z: ye } = V ? $.rightFoot : $.leftFoot
      e(ge, {
        x: xe,
        z: ye,
      })
    }
  }
  let De = Array.from(
      {
        length: 4,
      },
      ($, ge) => Sr(102 + ge),
    ),
    /** @type {Mo.Grip} */
    fe = {
      clip: null,
      planted: !0,
      time: 0,
      weight: 0,
    }
  function ue(/** @type {CrossingTypes.Traverse} */ $) {
    let { player, cut } = $
    if (!player.upper) return null
    let xe = player.upper === 'guard'
    ;((fe.clip = m.hero.clips[/** @type {string} */ (player.clip)]), (fe.time = player.time))
    let ye = xe ? 1 : 1 - easeTraversalRange(player.time, 0.28, 0.49),
      Ae = xe && cut ? easeTraversalRange(cut.at - $.d, 0.35, 1.04) : 1
    return ((fe.weight = 0.83 * easeTraversalRange(player.time, 0, 0.085) * ye * Ae), fe)
  }
  function Pe(/** @type {CrossingTypes.Traverse} */ fighter, /** @type {number} */ ge, opening2 = fighter.opening) {
    ;(G?.reset(), (likeness.value = 0), (lureRow2.value = -1), I.update(null, 0, 0, null, !1))
    let { player, d: ye, drop, clock, landed, traversal } = fighter
    ;((group.visible = !0),
      (group.position.y = 0),
      (echoFloor2.value = groundOffset),
      mesh.scale.set(1, 1, 1),
      (emergence.value = crossingGlass.value = memoryLight.value = splitActive.value = beneath2.value = 0),
      (q.length = 1))
    let _e =
      fighter.cut && !fighter.cut.resolved && !fighter.cut.parry
        ? easeTraversalRange(fighter.d, fighter.cut.at - 6, fighter.cut.at - 2)
        : fighter.threat
          ? 1 - easeTraversalRange(/** @type {number} */ (fighter.threat.remaining), 0.51, 1.2)
          : 0
    ;((counterLight.value = fighter.tier !== 'hard' ? 0 : fighter.action === 'guard' ? 1 : 0.28 * _e),
      (q[0] = J(player, !1, ge, !1, ue(fighter))))
    function nt(/** @type {Mo.AvatarSource} */ Ie) {
      let We = De[q.length - 1](Ie, !1, ge)
      return ((We.previewTarget = !0), (We.secondary = null), q.push(We), We)
    }
    if (fighter.tier === 'nightmare') H.play(fighter, q, nt)
    else if (fighter.tier === 'hard') {
      if (fighter.rival) {
        let rival = fighter.rival
        ;(rival.inverted && (mesh.scale.y = -1),
          (emergence.value = fighter.cut ? 0.21 : 0.91),
          (memoryLight.value = +(!!fighter.threat || !!fighter.cut)),
          nt(rival))
      }
    } else if (ye > 20 && ye < 44 && fighter.stage === 'run') {
      let Ie = easeTraversalRange(ye, 20, 36)
      beneath2.value = +(ye < 36)
      let We = ye >= 38
      nt({
        ...player,
        x: player.x - Ie * 1.85,
        z: Math.max(146, player.z - Ie * 9),
        clip: We ? traversal.land : null,
        time: traversal.landTime + Math.max(0, (ye - 39) / 4.45),
        y: We ? 1.84 * (1 - easeTraversalRange(ye, 38, 40)) : 0,
        opacity: 1 - easeTraversalRange(ye, 40, 44),
      })
    } else if (fighter.stage === 'run' && ye >= 49 && ye < ba) {
      mesh.scale.y = -1
      let Ie = fighter.cut && ye > fighter.cut.at - 3 && ye < fighter.cut.at + 0.8
      ;((memoryLight.value = +!!fighter.cut),
        nt({
          x: -4.35,
          y: -5.65,
          z: player.z - 12 + Math.sin(0.49 * clock) * 3,
          yaw: Ie ? 1.12 : Math.PI,
          clip: Ie ? 'combo_attack_01_01' : 'walk_combat_loop_f_0',
          time: Ie ? Math.max(0, (ye - /** @type {NonNullable<typeof fighter.cut>} */ (fighter.cut).at + 1.88) / 4.45) : clock,
          loop: !Ie,
          opacity: easeTraversalRange(ye, 49, 54) * (1 - easeTraversalRange(ye, ba - 8, ba)),
        }))
    } else if (drop > 3 && drop < 126)
      for (let index = 0; index < 4; index++) {
        let angle = clock * 1.14 + index * 2.82,
          Wt = index % 2 ? 1 : -1
        nt({
          x: player.x + Wt * (2.6 + index * 0.62 + Math.sin(angle)),
          y: 0.34 + 1.5 * (1 + Math.cos(angle)),
          z: player.z - 2.7 + Math.sin(angle) * 2.6,
          yaw: player.yaw + angle,
          weapon: primary,
          clip: index % 2 ? traversal.jump : traversal.plunge,
          time: Math.min(clock + index * 0.19, traversal.hold ?? 1 / 0),
          loop: !traversal.hold,
          opacity: easeTraversalRange(drop, 3, 19) * (1 - easeTraversalRange(drop, 100, 126)) * 0.72,
        })
      }
    else
      landed >= 0 &&
        ((beneath2.value = 1),
        nt({
          ...player,
          clip: traversal.land,
          time: traversal.landTime + Math.min(0.16, landed),
          loop: !1,
        }))
    ;(Z.prepare(opening2, q, ge), /** @type {Mo.Stage} */ (F).update(q, ge), fighter.tier === 'nightmare' && H.finish(fighter, q[0]), re(opening2, ge))
    let Ot =
      fighter.tier === 'hard'
        ? !!fighter.rival
        : fighter.tier === 'nightmare'
          ? fighter.beat === 'arrival' ||
            (fighter.beat === 'rise' && fighter.t < 0.72) ||
            fighter.beat === 'suspend' ||
            fighter.beat === 'return' ||
            fighter.beat === 'land'
          : fighter.stage === 'run' && ye >= 49 && ye < ba
    ;(R?.update(/** @type {Mo.Stage} */ (F).echoSurface, Ot), A?.update(/** @type {Mo.Stage} */ (F).echoSurface, q, armored.value, beneath2.value, -1, opening2), Te(q[0], player))
  }
  let actor = /** @type {Mo.Model} */ (createActor(112, 'hero', 0, 0, 0))
  ;((actor.weapon = Ve.id),
    (actor.previewTarget = !0),
    (N = {
      mesh,
      cast: null,
      strength: 0,
    }))
  let impactPose = {
      clip: m.hero.clips.hit_combat_f,
      planted: !0,
      weight: 0,
      time: 0,
    },
    impactPose2 = {
      clip: m.hero.clips.combo_attack_air_03,
      planted: !0,
      weight: 0,
      time: 1.33,
    }
  function Me(/** @type {Mo.CastView} */ $, /** @type {number} */ ge) {
    let { clock, mind } = $.foe,
      { warning, panes } = mind,
      theft = mind.blades?.theft,
      Ze = theft && !theft.broken ? theft : mind.cast
    if (ge >= 2 || mind.stage === 'turn' || mind.split || mind.future || $.result) return
    let pane = Ze?.pane,
      _e = clock - mind.since,
      nt = /** @type {DuelTypes.Recording|undefined|null} */ ((warning || theft) && Ze?.move.frames && Ze.move),
      Ot = !!nt
    if (!Ot) {
      _e = 1.05
      for (let index = 0; index < panes.length; index++) {
        let pane2 = panes[index]
        pane2.broken || !pane2.move || pane2.age >= _e || ((nt = pane2.move), (_e = pane2.age), (pane = index))
      }
    }
    if (!nt || pane === -1) return
    let Ie = Math.round(_e / $.combat.tick),
      We = theft && Ot ? Math.min(Ie, nt.hits[0].frame - 1) : Ie,
      frame2 = nt.frames[Math.max(0, Math.min(nt.frames.length - 1, We))]
    ;((actor.weapon = frame2.weapon ?? nt.weapon ?? Ve.id),
      (actor.secondary = actor.weapon === nt.secondary ? nt.weapon : nt.secondary),
      setClip(actor, /** @type {string} */ (frame2.clip), frame2.time, frame2.loop, frame2.pitch))
    let pt = warning?.kind === 'predict' || (Ot && !!theft)
    return (
      (actor.flash = pt ? 0.52 : 0.16),
      (actor.opacity = easeTraversalRange(Ie, 0, 5) * 0.92 * (Ot ? 1 : 1 - easeTraversalRange(_e, 0.77, 1.05))),
      Ot && theft && (actor.opacity *= 1 - easeTraversalRange(Ie, theft.delay - 8, theft.delay + 6)),
      (N.strength = (pt ? 1 : 0.54) * actor.opacity),
      (N.cast = Ot ? Ze : nt),
      (N.pane = pane),
      $.actors.push(actor),
      !0
    )
  }
  function Le(/** @type {Mo.CastView} */ $, /** @type {number} */ ge, /** @type {number} */ V, /** @type {THREE.Camera} */ xe, ye = !1, /** @type {Mo.Closing | null | undefined} */ Ae) {
    ;((beneath2.value = 0), (echoFloor2.value = groundOffset), (mesh.scale.y = 1), (group.visible = !0), (group.position.y = 0))
    let { boss: boss2, foe } = $,
      mind = foe.mind,
      _e = $.result ? null : mind.decision
    ;((likeness.value = +(_e?.stage === 'return' || _e?.stage === 'challenge' || _e?.stage === 'opening')),
      (perfectActive.value = mind.perfect ? 1 : 0))
    let nt = mind.aerial || _e ? 0 : K.smoothstep(V, 1.1, 1.29) - K.smoothstep(V, 1.49, 1.86)
    ;((counterLight.value = 0),
      (memoryLight.value = K.smoothstep(V, 0.24, 0.94)),
      (emergence.value = mind.awake * (0.52 + 0.48 * K.smoothstep(V, 1.29, 1.86))))
    let Ot = 0
    if (mind.split && mind.split.stage !== 'vanish')
      for (let index = 2; index < $.actors.length; index++) $.copies.includes($.actors[index]) && Ot++
    splitActive.value = Ot
    let Ie = mind.aerial ? -boss2.y / 2.42 : mind.split || _e ? -boss2.y / 2.26 : nt
    crossingGlass.value = Math.sin(K.clamp(Ie, 0, 1) * Math.PI)
    let We = mind.stage === 'mirror'
    mesh.scale.z = We ? -1 : 1
    let { z: Wt, displayYaw, footwork, y: qt, weapon, secondary: secondary2, gripPose } = boss2,
      execution = mind.execution
    ;((boss2.bare =
      !!execution && execution.stage !== 'windup' && (execution.stage !== 'recover' || (execution.reversed && execution.progress < 0.85))),
      ($.hero.bare = !!execution && $.unit.held),
      $.hero.bare && (($.hero.displayYaw = $.hero.yaw), ($.hero.footwork = $.hero.aimPoint = null)),
      mind.aerial &&
        mind.aerial.frame < mind.aerial.land + 23 &&
        (($.hero.displayYaw = $.hero.yaw), ($.hero.footwork = null)),
      (mind.perfect || mind.aerial || mind.split || mind.transit || execution || mind.blades) && (boss2.displayYaw = boss2.yaw),
      (mind.perfect || mind.aerial || (execution && execution.stage !== 'windup')) && (boss2.footwork = null),
      mind.transit && mind.transit.stage !== 'run' && (boss2.footwork = null),
      We &&
        ((boss2.z = -Wt), (boss2.displayYaw = $.hero.displayYaw ?? $.hero.yaw), (boss2.footwork = $.hero.footwork)),
      (boss2.y -= 2.26 * nt))
    let Nt = Ae?.tier === 'hard' || Ae?.tier === 'nightmare' ? Ae : null
    if (((boss2.impactPose = null), Nt)) ((emergence.value = 1), (splitActive.value = perfectActive.value = crossingGlass.value = 0))
    else if ($.result === '胜利') {
      let ht = Ae ? Ae.time : foe.clock - mind.since
      if (
        ((impactPose2.weight = Ae
          ? easeTraversalRange(ht, 0.27, 1.08) * (1 - easeTraversalRange(ht, 1.92, 3.18))
          : K.smoothstep(ht, 0, 0.32) * (1 - K.smoothstep(ht, 1.05, 1.5))),
        Ae && !Ae.done)
      ) {
        let { base } = /** @type {Mo.Closing} */ (Ae)
        boss2.displayYaw += 0.15 * easeTraversalRange(base, 4.37, 5.63) * (1 - easeTraversalRange(base, 6.63, 7.95))
      }
      impactPose2.weight > 0 && (boss2.impactPose = impactPose2)
    } else if (mind.perfect) {
      let { frame: frame2, beats } = mind.perfect,
        ci = /** @type {DuelTypes.Beat} */ (beats.at(-1)),
        Ta = ci.trap ? ci.show : mind.perfect.end - 18
      ;((impactPose2.weight = 0.82 * easeTraversalRange(frame2, 0, 27) * (1 - easeTraversalRange(frame2, Ta - 15, Ta + 10))),
        impactPose2.weight > 0 && (boss2.impactPose = impactPose2))
    } else if (foe.recoil && mind.stage === 'hunt' && !mind.landing && !foe.held && !$.charging) {
      let { age, duration, strength } = foe.recoil,
        Ta = age / duration
      ;((impactPose.time = 0.045 + age),
        (impactPose.weight = Math.min(0.84, strength + 0.18) * K.smoothstep(Ta, 0, 0.2) * (1 - K.smoothstep(Ta, 0.32, 1))),
        (boss2.impactPose = impactPose))
    }
    let ka = !Nt && !$.result && V < 2 && mind.arena?.decoy
    if (((lureRow2.value = -1), ka && ka.opacity > 0)) {
      lureRow2.value = $.actors.length - 1
      let ht = U(/** @type {DuelTypes.Decoy} */ (ka), !1, ge)
      ;((ht.y = 0),
        (ht.previewTarget = !0),
        (ht.smoothEcho = /** @type {DuelTypes.Decoy} */ (ka) === X && /** @type {DuelTypes.Decoy} */ (ka).frame > 1),
        (X = /** @type {DuelTypes.Decoy} */ (ka)),
        $.actors.push(ht))
    } else X = null
    let vn = Me($, V),
      { impactPose: impactPose3, previewTarget } = boss2
    if (
      (likeness.value && (boss2.previewTarget = !1),
      G?.prepare($),
      Nt && ((q.length = 0), q.push($.hero, boss2)),
      Z.prepare(Nt, q, ge),
      /** @type {Mo.Stage} */ (F).update(Nt ? q : $.actors, ge),
      We && mesh.count > 1)
    ) {
      for (let index2 = 1; index2 < mesh.count; index2++)
        (mesh.getMatrixAt(index2, matrix4),
          (matrix4.elements[2] *= -1),
          (matrix4.elements[6] *= -1),
          (matrix4.elements[10] *= -1),
          (matrix4.elements[14] *= -1),
          mesh.setMatrixAt(index2, matrix4))
      mesh.instanceMatrix.needsUpdate = !0
    }
    ;(re(Nt, ge), G?.finishCast($, ye))
    let Bn = 0
    for (; Bn < 2 && $.copies.includes($.actors[2 + Bn]);) Bn++
    if (
      (R?.update(/** @type {Mo.Stage} */ (F).echoSurface, !0, Bn),
      Object.assign(boss2, {
        z: Wt,
        displayYaw,
        footwork,
        y: qt,
        weapon,
        secondary: secondary2,
        gripPose,
        impactPose: impactPose3,
        previewTarget,
      }),
      I.update($, ge, V, xe, mind.stage === 'hunt' || mind.stage === 'cast', $.hero, boss2),
      (N.body = A?.update(/** @type {Mo.Stage} */ (F).echoSurface, Nt ? q : $.actors, armored.value, beneath2.value, lureRow2.value, Nt, vn)),
      vn && $.actors.pop(),
      lureRow2.value >= 0 && $.actors.pop(),
      !vn)
    )
      return
    mesh.count--
    let xn = m.echoGear[mesh.count]
    return (xn && ((N.equipment = xn.group), (N.equipment.visible = !1)), N)
  }
  function Ne() {
    ;(group.removeFromParent(),
      I.dispose(),
      G?.dispose(),
      Z.dispose(),
      S?.dispose(),
      A?.dispose(),
      R?.dispose(),
      /** @type {Mo.Stage} */ (F).dispose())
  }
  return {
    update: we,
    journey: Pe,
    fight: Le,
    dispose: Ne,
    ring: Z.ring,
    ringNormal: Z.ringNormal,
  }
}

export { _1 }
