/** @import * as StageTypes from './stage-types.ts' */
// 平面反射、战斗镜像与屏幕采样。
/** @import * as THREE from 'three' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
import { shaderSource1 } from '../../shaders/morrow-sources.ts'
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import { h as ln } from '../../combat/moves.js'
import {
  Be as InstancedBufferGeometry,
  Ed as CanvasTexture,
  Ic as Vector3,
  Mc as Vector4,
  Oc as WebGLRenderTarget,
  Od as _d,
  Qc as Matrix4,
  Sd as Aa,
  Ud as Rd,
  Vc as Color,
  Zd as Dd,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  id as Plane,
  j as ze,
  m as Rt,
  nc as et,
  nd as Mesh,
  sd as InstancedBufferAttribute,
  za as wd,
} from '../../vendor/three-webgl.js'
import { setAnimationClip, a as PI, sinAngle, cosAngle, atan2Angle, lengthXZ, smoothStep01 } from '../../combat/unit.js'
import { easeTraversalRange, mr, Di, $a, crossingHalfWidth, Ii, vr } from './traversal-math.js'

var wo = class t extends Mesh {
  constructor(/** @type {THREE.BufferGeometry} */ e, /** @type {StageTypes.ReflectorParams} */ n = {}) {
    ;(super(e),
      (this.isReflector = !0),
      (this.type = 'Reflector'),
      (this.forceUpdate = !1),
      (this._reflectionCameras = /** @type {WeakMap<THREE.Camera,StageTypes.MirrorCamera>} */ (new WeakMap())))
    let a = this,
      i = n.color !== void 0 ? new Color(n.color) : new Color(8355711),
      r = n.textureWidth || 512,
      o = n.textureHeight || 512,
      s = n.clipBias || 0,
      material = n.shader || t.ReflectorShader,
      samples = n.multisample !== void 0 ? n.multisample : 4,
      plane = new Plane(),
      vector3 = new Vector3(),
      vector32 = new Vector3(),
      vector33 = new Vector3(),
      matrix4 = new Matrix4(),
      vector34 = new Vector3(0, 0, -1),
      vector4 = new Vector4(),
      x = new Vector3(),
      g = new Vector3(),
      vector42 = new Vector4(),
      matrix42 = new Matrix4(),
      webGLRenderTarget = new WebGLRenderTarget(r, o, {
        samples,
        type: wd,
      }),
      shaderMaterial = new ShaderMaterial({
        name: material.name !== void 0 ? material.name : 'unspecified',
        uniforms: Dd.clone(/** @type {NonNullable<THREE.ShaderMaterialParameters["uniforms"]>} */ (material.uniforms)),
        fragmentShader: material.fragmentShader,
        vertexShader: material.vertexShader,
      })
    ;((shaderMaterial.uniforms.tDiffuse.value = webGLRenderTarget.texture),
      (shaderMaterial.uniforms.color.value = i),
      (shaderMaterial.uniforms.textureMatrix.value = matrix42),
      (this.material = shaderMaterial),
      (this.onBeforeRender = /** @this {t} */ function (/** @type {THREE.WebGLRenderer} */ battle2, /** @type {THREE.Scene} */ P, /** @type {StageTypes.MirrorCamera} */ camera) {
        let reflectionCamera = this.getReflectionCamera(camera)
        if (
          (vector32.setFromMatrixPosition(a.matrixWorld),
          vector33.setFromMatrixPosition(camera.matrixWorld),
          matrix4.extractRotation(a.matrixWorld),
          vector3.set(0, 0, 1),
          vector3.applyMatrix4(matrix4),
          x.subVectors(vector32, vector33),
          x.dot(vector3) > 0 === !0 && this.forceUpdate === !1)
        )
          return
        ;(x.reflect(vector3).negate(),
          x.add(vector32),
          matrix4.extractRotation(camera.matrixWorld),
          vector34.set(0, 0, -1),
          vector34.applyMatrix4(matrix4),
          vector34.add(vector33),
          g.subVectors(vector32, vector34),
          g.reflect(vector3).negate(),
          g.add(vector32),
          reflectionCamera.position.copy(x),
          reflectionCamera.up.set(0, 1, 0),
          reflectionCamera.up.applyMatrix4(matrix4),
          reflectionCamera.up.reflect(vector3),
          reflectionCamera.lookAt(g),
          (reflectionCamera.far = camera.far),
          reflectionCamera.updateMatrixWorld(),
          reflectionCamera.projectionMatrix.copy(camera.projectionMatrix),
          (reflectionCamera.projectionMatrix.elements[8] *= -1),
          (reflectionCamera.projectionMatrix.elements[12] *= -1),
          matrix42.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
          matrix42.multiply(reflectionCamera.projectionMatrix),
          matrix42.multiply(reflectionCamera.matrixWorldInverse),
          matrix42.multiply(a.matrixWorld),
          plane.setFromNormalAndCoplanarPoint(vector3, vector32),
          plane.applyMatrix4(reflectionCamera.matrixWorldInverse),
          vector4.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant))
        let projectionMatrix = reflectionCamera.projectionMatrix
        ;(reflectionCamera.isOrthographicCamera
          ? ((vector42.x = (Math.sign(vector4.x) + projectionMatrix.elements[8]) / projectionMatrix.elements[0]),
            (vector42.y = (Math.sign(vector4.y) + projectionMatrix.elements[9]) / projectionMatrix.elements[5]),
            (vector42.z = -/** @type {number} */ (camera.far)),
            (vector42.w = 1))
          : ((vector42.x = (Math.sign(vector4.x) + projectionMatrix.elements[8]) / projectionMatrix.elements[0]),
            (vector42.y = (Math.sign(vector4.y) + projectionMatrix.elements[9]) / projectionMatrix.elements[5]),
            (vector42.z = -1),
            (vector42.w = (1 + projectionMatrix.elements[10]) / projectionMatrix.elements[14])),
          vector4.multiplyScalar(2 / vector4.dot(vector42)),
          (projectionMatrix.elements[2] = vector4.x),
          (projectionMatrix.elements[6] = vector4.y),
          reflectionCamera.isOrthographicCamera
            ? ((projectionMatrix.elements[10] = vector4.z - s), (projectionMatrix.elements[14] = vector4.w - 1))
            : ((projectionMatrix.elements[10] = vector4.z + 1 - s), (projectionMatrix.elements[14] = vector4.w)),
          (a.visible = !1))
        let renderTarget = battle2.getRenderTarget(),
          enabled = battle2.xr.enabled,
          autoUpdate = battle2.shadowMap.autoUpdate
        ;((battle2.xr.enabled = !1),
          (battle2.shadowMap.autoUpdate = !1),
          battle2.setRenderTarget(webGLRenderTarget),
          battle2.state.buffers.depth.setMask(!0),
          battle2.autoClear === !1 && battle2.clear(),
          battle2.render(P, reflectionCamera),
          (battle2.xr.enabled = enabled),
          (battle2.shadowMap.autoUpdate = autoUpdate),
          battle2.setRenderTarget(renderTarget))
        let viewport = camera.viewport
        ;(viewport !== void 0 && battle2.state.viewport(viewport), (a.visible = !0), (this.forceUpdate = !1))
      }),
      (this.getRenderTarget = function () {
        return webGLRenderTarget
      }),
      (this.dispose = function () {
        ;(webGLRenderTarget.dispose(), a.material.dispose())
      }),
      (this.getReflectionCamera = function (/** @type {StageTypes.MirrorCamera} */ z) {
        let _reflectionCamera = this._reflectionCameras.get(z)
        return (_reflectionCamera === void 0 && ((_reflectionCamera = z.clone()), this._reflectionCameras.set(z, _reflectionCamera)), _reflectionCamera)
      }))
  }
}
wo.ReflectorShader = {
  name: 'ReflectorShader',
  uniforms: {
    color: {
      value: null,
    },
    tDiffuse: {
      value: null,
    },
    textureMatrix: {
      value: null,
    },
  },
  vertexShader: `
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,
  fragmentShader: `
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`,
}
function wr(/** @type {StageTypes.HallMap} */ t, /** @type {PresentationTypes.Reflector} */ { shader, uniforms, clock, rate, width: width2, height, clipBias }) {
  let /** @type {InstanceType<typeof wo>} */ c,
    l = -1 / 0,
    matrix4 = new Matrix4()
  return (/** @type {boolean} */ visible) => {
    if (((t.visible = !visible), visible && !c)) {
      ;((c = new wo(t.geometry, {
        shader,
        multisample: 0,
        textureWidth: width2,
        textureHeight: height,
        clipBias,
      })),
        c.position.copy(t.position),
        c.rotation.copy(t.rotation),
        Object.assign(c.material.uniforms, uniforms))
      let onBeforeRender = /** @type {(renderer:THREE.WebGLRenderer,scene:THREE.Scene,camera:StageTypes.MirrorCamera)=>void} */ (c.onBeforeRender)
      ;((/** @type {THREE.Object3D} */ (c).onBeforeRender = function (p, h, m) {
        ;(clock.value - l < 1 / rate && (clock.value !== l || matrix4.equals(m.matrixWorld))) ||
          ((l = clock.value), matrix4.copy(m.matrixWorld), onBeforeRender.call(this, p, h, m))
      }),
        /** @type {THREE.Object3D} */ (t.parent).add(c))
    }
    return (c && (c.visible = visible), visible || (l = -1 / 0), visible ? c : t)
  }
}
var un = (/** @type {number} */ t) => (t + 8) % 8,
  fa = 8,
  fn = 3.35,
  yo = 5.32
function ch(/** @type {IdleTypes.PlanarPoint} */ { x: t, z: e }) {
  return t * t + e * e < fn * fn ? fa : un(Math.floor((atan2Angle(t, e) * 4) / PI))
}
function oh(/** @type {number} */ t) {
  let angle = ((t + 0.5) * PI) / 4
  return t === fa
    ? {
        id: t,
        x: 0,
        z: 0,
        yaw: 0,
      }
    : {
        id: t,
        x: yo * sinAngle(angle),
        z: yo * cosAngle(angle),
        yaw: angle + PI,
      }
}
function Mx(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ enemy, /** @type {IdleTypes.PlanarPoint} */ n) {
  let a = (/** @type {string} */ u) => (ln(battle2.state.seed, 1, 'future-' + u, 2) ? 1 : -1),
    tier = battle2.rules.tier,
    r = a('turn'),
    o = ch(n),
    s = o === fa ? (r === 1 ? 3 : 4) : o,
    /** @type {StageTypes.Future["steps"]} */
    c = []
  function l(/** @type {number} */ u, /** @type {number|null} */ f = null) {
    c.push({
      site: oh(u),
      twin: f === null ? null : oh(f),
    })
  }
  if (tier === 'nightmare') {
    let u = enemy.mind.side || a('habit'),
      f = un(s + 4 + a('across')),
      d = un(s + 2 * a('last'))
    ;(l(s, un(s + u)), l(fa), l(f, un(f + u * a('exchange'))), l(fa), l(d, un(d - u)))
  } else if ((l(s), l(un(s + r)), tier === 'hard')) {
    let u = a('reverse') === 1 ? 2 : 0
    ;(l(un(s + u * r)), l(un(s + (u - 1) * r)))
  }
  return c
}
function vi(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ e, /** @type {StageTypes.Future} */ n, /** @type {string} */ cue) {
  let site = n.steps[n.index].site
  battle2.emit('morrow', e, site.x, 0, site.z, {
    cue,
    note: n.index,
    pane: site.id === fa ? -1 : site.id,
    site,
  })
}
function gi(/** @type {StageTypes.Future} */ t, /** @type {string} */ stage, /** @type {number} */ duration) {
  ;((t.stage = stage), (t.frame = t.progress = 0), (t.duration = duration))
}
function lh(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ fighter, /** @type {DuelTypes.Challenger} */ n) {
  let mind = fighter.mind,
    i = (mind.future = /** @type {StageTypes.Future} */ ({
      clock: 0,
      strength: 0,
      tier: battle2.rules.tier,
      index: 0,
      steps: Mx(battle2, fighter, n),
      depth: Array(9).fill(0),
      off: 0,
    }))
  ;((mind.chain = mind.roll = mind.recording = mind.flying = null),
    (mind.routePane = -1),
    (fighter.present = fighter.solid = n.locked = !1),
    (fighter.stun = fighter.trail = fighter.y = 0),
    (n.target = null),
    gi(i, 'lift', 65),
    vi(battle2, fighter, i, 'foresee'))
}
function sh(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {StageTypes.Future} */ n) {
  ;(gi(n, 'preview', n.tier === 'easy' ? 62 : n.tier === 'hard' ? 49 : 55), vi(t, e, n, 'vision'))
}
function Gl(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Challenger} */ position, /** @type {StageTypes.Future} */ a) {
  let { site } = a.steps[a.index],
    r = a.index
      ? a.tier === 'easy'
        ? 99
        : a.tier === 'hard'
          ? 86
          : 92
      : Math.max(108, Math.ceil((60 * lengthXZ(site.x - position.x, site.z - position.z)) / 4.45) + 24)
  ;(gi(a, 'run', r), vi(t, e, a, 'toll'))
}
function bx(/** @type {StageTypes.Future} */ t) {
  let { stage, index, progress, tier } = t,
    { site, twin } = t.steps[index],
    s = t.steps[index - 1]?.site.id
  for (let index2 = 0; index2 < 9; index2++) {
    let l = 0
    if (stage === 'preview' || stage === 'rewind')
      ((l = index2 === site.id || index2 === twin?.id ? 0 : 0.16), stage === 'rewind' && (l *= 1 - progress))
    else if (stage === 'run') {
      let f = !index || index2 === s || index2 === twin?.id || (tier === 'hard' && (index2 === un(s + 1) || index2 === un(s - 1)))
      ;(index2 !== site.id && (l = f ? 0.18 * smoothStep01((progress - 0.18) / 0.78) : 1),
        tier !== 'easy' && index2 === site.id && (l = 0.18 * smoothStep01((progress - 0.18) / 0.78)))
    } else
      stage === 'break' || stage === 'fall'
        ? (l = index2 === site.id ? 0 : 1)
        : stage === 'restore' && index2 !== site.id && (l = 1 - smoothStep01(progress * 1.65))
    let u = t.depth[index2]
    t.depth[index2] = u < l ? Math.min(l, u + 0.048) : Math.max(l, u - 0.082)
  }
}
function zx(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ e, /** @type {DuelTypes.Challenger} */ fighter, /** @type {StageTypes.Future} */ a) {
  ;(gi(a, 'fall', 28),
    (fighter.held = !0),
    (fighter.action = fighter.queue = fighter.airJump = null),
    (a.height = fighter.y),
    vi(t, e, a, 'plunge'))
}
function uh(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ actor, /** @type {DuelTypes.Challenger} */ actor2) {
  let future = /** @type {StageTypes.Future} */ (actor.mind.future)
  future.clock += battle2.tick
  let progress = (future.progress = ++future.frame / future.duration)
  if (
    ((future.strength = future.stage === 'restore' ? 1 - smoothStep01(progress) : smoothStep01(future.clock)),
    bx(future),
    future.stage === 'lift')
  )
    (setAnimationClip(actor, 'parry_l', Math.min(0.34, future.clock)),
      (actor.y = -2.4 * smoothStep01(progress * 1.6)),
      progress >= 1 && sh(battle2, actor, future))
  else if (future.stage === 'preview' && progress >= 1)
    future.index + 1 < future.steps.length ? (future.index++, sh(battle2, actor, future)) : (gi(future, 'rewind', 57), vi(battle2, actor, future, 'rewind'))
  else if (future.stage === 'rewind' && progress >= 1) ((future.index = 0), Gl(battle2, actor, actor2, future))
  else if (future.stage === 'run') {
    let r = ch(actor2)
    if (
      ((future.off = future.depth[r] > 0.42 && actor2.y < 0.06 ? future.off + 1 : 0),
      future.off >= 11 || (progress >= 1 && r !== future.steps[future.index].site.id))
    )
      return zx(battle2, actor, actor2, future)
    progress >= 1 && (gi(future, 'break', 21), vi(battle2, actor, future, 'survive'))
  } else if (future.stage === 'break')
    progress >= 1 &&
      (future.index + 1 === future.steps.length
        ? (gi(future, 'restore', 60), vi(battle2, actor, future, 'restore'))
        : (future.index++, Gl(battle2, actor, actor2, future)))
  else if (future.stage === 'fall') {
    actor2.y = future.height - 8 * progress * progress
    let fall = battle2.content.weapons.get(actor2.weapon).motion.fall
    if ((setAnimationClip(actor2, fall.clip, Math.min(future.frame * battle2.tick, fall.hold ?? 1 / 0), !fall.hold), progress >= 1)) {
      let o = {
        easy: 110,
        hard: 135,
        nightmare: 160,
      }[future.tier]
      if ((battle2.emit('hurt', actor2, actor2.x, 1, actor2.z), battle2.flashes.set(actor2, 1), battle2.harm(actor2, o), !actor2.alive || battle2.result)) return !1
      let site = future.steps[future.index].site
      ;((actor2.held = !1),
        (actor2.opacity = 1),
        (actor2.x = site.x),
        (actor2.z = site.z),
        (actor2.y = 0),
        (future.off = 0),
        future.index + 1 === future.steps.length
          ? (gi(future, 'restore', 60), vi(battle2, actor, future, 'restore'))
          : (future.index++, Gl(battle2, actor, actor2, future)))
    }
  } else if (
    future.stage === 'restore' &&
    (future.frame === 1 && (actor.x = actor.z = 0), (actor.y = -2.4 * (1 - smoothStep01((progress - 0.35) / 0.65))), progress >= 1)
  )
    return ((actor.mind.future = null), !0)
  return !1
}
var fh = Math.PI * 2,
  Ue = 12.65
function dh() {
  let canvasElement = document.createElement('canvas'),
    e = (canvasElement.width = canvasElement.height = 2048),
    context = /** @type {CanvasRenderingContext2D} */ (canvasElement.getContext('2d')),
    a = '#fc0400',
    i = '#10fe00',
    r = '#0000ff'
  ;((context.fillStyle = '#000'),
    context.fillRect(0, 0, e, e),
    context.translate(e / 2, e / 2),
    context.scale(e / (Ue * 2), e / (Ue * 2)),
    (context.lineJoin = 'round'))
  function o(/** @type {number} */ d, /** @type {(i:number)=>void} */ p, h = 0) {
    ;(context.save(), context.rotate(h))
    for (let index = 0; index < d; index++) (p(index), context.rotate(fh / d))
    context.restore()
  }
  function s(/** @type {string} */ d, /** @type {number|undefined} */ lineWidth) {
    lineWidth ? ((context.lineWidth = lineWidth), (context.strokeStyle = d), context.stroke()) : ((context.fillStyle = d), context.fill())
  }
  /** @param {number} [h] */
  function c(/** @type {number[]} */ d, /** @type {string} */ p, h) {
    context.beginPath()
    for (let m = 0; m < d.length; m += 2) context.lineTo(d[m], d[m + 1])
    s(p, h)
  }
  function l(/** @type {number} */ d, /** @type {string} */ p, /** @type {number} */ h, m = 0, v = 0) {
    ;(context.beginPath(), context.arc(m, v, d, 0, fh), s(p, h))
  }
  function u(/** @type {number} */ d, /** @type {number} */ p, /** @type {number} */ h, /** @type {string} */ m) {
    ;(c([0, d - p, h, d, 0, d + p, -h, d, 0, d - p], m),
      c([0, d - p, h, d, 0, d + p, 0, d - p], '#04050a'),
      c([0, d - p, h, d, 0, d + p, -h, d, 0, d - p], a, 0.018))
  }
  for (let d of [1.28, 2.09, 2.32, 4.72, 4.81, 7.32, 7.52, 9.85, 10.69, 10.96, 11.7, 11.85, 12.24, 12.51])
    l(d, a, d > 11 ? 0.039 : 0.018)
  for (let d of [2.22, 7.39, 10.84, 12.15]) l(d, i, 0.015)
  ;(o(64, (/** @type {number} */ d) => {
    ;(c([0, 11.89, 0, 12.19], a, 0.021),
      d % 2 === 0 && c([0, 7.32, 0, 7.53], i, 0.027),
      d % 8 !== 0 && c([0, 10.02, 0, 10.64], '#751e00', 0.014),
      d % 4 === 0 ? u(11.99, 0.14, 0.068, i) : l(0.028, a, 0, 0, 12))
  }),
    o(
      16,
      (/** @type {number} */ d) => {
        ;(c([0, 2.32, 0, 9.85], '#472900', 0.014),
          c([-0.11, 2.35, 0, 3.94, 0.11, 2.35], i, 0.012),
          d % 2 === 0 && u(2, 0.17, 0.058, i),
          context.beginPath(),
          context.arc(0, 7.37, 2.49, 0.04, Math.PI - 0.04),
          s('#a84400', 0.018),
          context.beginPath(),
          context.arc(0, 7.37, 2.38, 0.09, Math.PI - 0.09),
          s('#833500', 0.012),
          c([-0.12, 9.84, 0, 9.13, 0.12, 9.84], a),
          c([-0.23, 9.84, 0, 8.34, 0.23, 9.84], a, 0.021),
          c([0, 9.95, 0.9, 10.18, 1.95, 10.54], i, 0.02),
          c([0, 9.95, -0.9, 10.18, -1.95, 10.54], i, 0.02))
      },
      Math.PI / 8,
    ),
    o(
      8,
      () => {
        for (let d of [-1, 1])
          (context.save(),
            context.scale(d, 1),
            context.beginPath(),
            context.moveTo(0, 1.52),
            context.bezierCurveTo(2.53, 3.58, 1.36, 4.38, 0.23, 6.14),
            context.bezierCurveTo(-0.55, 7.54, 1.66, 9.4, 3.83, 9.08),
            s('#c02d00', 0.024),
            context.beginPath(),
            context.moveTo(0.25, 2.4),
            context.bezierCurveTo(1.96, 4.28, 0.09, 4.62, 0.04, 7.27),
            s('#800000', 0.014),
            c([0.3, 10.91, 1.11, 11.36, 1.76, 10.95], a, 0.033),
            c([0.24, 11.2, 1.14, 11.64, 3.38, 10.61], a, 0.015),
            context.restore())
        ;(c([0, 7.4, 0.13, 7.94, 0, 9.25, -0.13, 7.94, 0, 7.4], a, 0.016),
          c([0, 9.25, 0, 12.58], r, 0.031),
          u(10.39, 0.43, 0.126, a),
          u(11.38, 0.45, 0.29, r),
          l(0.372, a, 0.028, 0, 11.38),
          l(0.16, i, 0.017, 0, 7.41))
      },
      Math.PI / 8,
    ),
    o(16, (/** @type {number} */ d) => {
      let p = d % 2 ? 1.11 : 1.94
      ;(c([0, 0.26, 0.096, 0.67, 0, p, -0.096, 0.67, 0, 0.26], a, 0.018),
        c([0, 0.29, 0.064, 0.68, 0, p - 0.106], d % 2 ? a : i))
    }),
    l(0.31, a, 0.035),
    u(0, 0.23, 0.152, r))
  let canvasTexture = new CanvasTexture(canvasElement)
  return ((canvasTexture.anisotropy = 8), canvasTexture)
}
var ph = `
  uniform vec4 uGlass;
  varying vec4 vShard;
  varying vec3 vPoint;
  varying vec4 vMirror;
`,
  hh = `
  ${ph}
  attribute vec4 piece;
  attribute vec2 detail;
  uniform mat4 textureMatrix;
  uniform float uHorizon;
  uniform sampler2D uDrops;

  mat2 spin(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }
  void main() {
    // Extend the cinematic mirror past the corona. Project the same
    // point into the existing capture to preserve contact and scale.
    vec4 glass = vec4(position,1.);
    if (piece.w < 0.) glass.xy *= 1.+2.*uHorizon;
    vPoint = (modelMatrix*glass).xyz;
    vMirror = textureMatrix*glass;
    vShard = vec4(-1.,0.,0.,0.);
    if (piece.w >= 0.) {
      float stamp = texelFetch(uDrops,ivec2(int(piece.w),0),0).r;
      float seed = piece.z;
      float hash = fract(seed*83.49);
      bool chip = detail.y == 2.;
      float age = stamp > 0. ? uGlass.x-stamp : -1.;
      if ((age < 0. && detail.y != 0.) || age > 1.55 || (chip && uGlass.w > .5)) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      vShard = vec4(max(0.,age),detail,seed);
      if (age >= 0.) {
        float k = mix(1.,.17,uGlass.w);
        float flick = chip ? 3.9 : 1.;
        vec3 p = vPoint - vec3(piece.x,0.,piece.y);
        p.yz = spin((seed-.5)*8.8*age*flick*k)*p.yz;
        p.xy = spin((hash-.5)*7.8*age*flick*k)*p.xy;
        p.xz = spin((fract(seed*51.27)-.5)*4.2*age*k)*p.xz;
        vec3 speed = vec3((seed-.5)*1.55+.42*piece.x,
          chip ? 1.45+2.9*hash : -.1-1.62*hash,fract(seed*13.1)-.16);
        vPoint = vec3(piece.x,0.,piece.y) + p + speed*age*k*vec3(chip ? 2.1 : 1.,1.,1.);
        vPoint.y -= age*age*(chip ? 5.6 : 6.75);
      }
    }
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  mh = `
  ${ph}
  uniform sampler2D uCracks;
  uniform vec4 uImpact;
  uniform vec4 uPreviousImpact;

  float burst(vec2 p, vec4 center, float stress) {
    vec2 d = p-center.xy;
    float age = uGlass.x-center.z;
    float r = length(d);
    float reach = (.95+1.86*stress)*smoothstep(0.,.115,age);
    float mask = 1.-smoothstep(reach*.54,reach+.01,r);
    float a = center.w;
    vec2 uv = mat2(cos(a),sin(a),-sin(a),cos(a))*d*.182+.5;
    return texture2D(uCracks,uv).r*mask*(.55+.45*exp(-9.*max(age,0.)));
  }

  vec3 splinter(vec3 eye) {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 ray = reflect(-eye,n);
    float glint = max(0.,dot(ray,normalize(uSource-vPoint)));
    float flash = exp(-vShard.x*10.);
    float angle = 1.-abs(dot(n,eye));
    float rim = 1.-smoothstep(.0,.0028+fwidth(vShard.y)*.76,vShard.y);
    vec3 cold = vec3(.41,.71,1.);
    vec3 c = textureCube(uSky,ray).rgb*1.24;
    #ifndef STATIC_MIRROR
      vec2 uv = vMirror.xy/vMirror.w + n.xz*sign(n.y)*.39;
      vec2 border = min(uv,1.-uv);
      float inside = smoothstep(.0,.09,min(border.x,border.y));
      float coat = (1.-smoothstep(.12,.72,vShard.x))*inside*abs(n.y);
      c = mix(c,texture2D(tDiffuse,uv).rgb*vec3(.84,.94,1.16),coat);
    #endif
    float glimmer = pow(1.-abs(dot(ray,normalize(vec3(.51,.92,-.13)))),14.);
    float shine = pow(abs(dot(n,normalize(vec3(.51,.9,.36)))),8.);
    float cut = .5+.5*sin(16.*dot(vPoint,vec3(.4,-.7,.3))+vShard.w*26.);
    c += cold*(.003+.042*angle*angle+.027*flash+.078*glimmer)*(.2+vShard.w);
    c += vec3(.85,.93,1.)*(.2*pow(glint,18.)+3.9*pow(glint,180.));
    if (vShard.z == 2.) c += cold*(.023+2.2*shine+.23*flash)*(.18+.82*vShard.w);
    else c += cold*rim*(.025+.72*flash+.42*shine+.26*glimmer)*(.19+.81*cut)*(.1+vShard.w);
    return c*(1.-smoothstep(.3,1.43,vShard.x));
  }

  vec3 fissures(vec3 c, vec2 p) {
    float stress = uGlass.z;
    float behind = uGlass.y-p.y;
    float dist = length(p-uPlayer.xz);
    float focus = 1.-smoothstep(.12,1.85+stress*1.4,dist);
    float width = max(fwidth(vShard.y),.001);
    float edge = 1.-smoothstep(.0,.0018+.003*stress+width*.66,vShard.y);
    float trace = max(burst(p,uImpact,stress),burst(p,uPreviousImpact,.0));
    float cracks = (1.-smoothstep(.12,1.03+1.6*stress+.57*vShard.w,behind));
    float streak = .64+.36*sin(22.*dot(p,vec2(.6,-.8))+42.*vShard.w);
    float bright = (.12+.88*vShard.w)*cracks*streak;
    float tip = exp(-abs(behind)*4.);
    float halo = exp(-vShard.y*49.)*bright;
    vec3 cold = mix(vec3(.27,.58,1.),vec3(.59,.85,1.),stress);
    c *= 1.-.7*bright*exp(-vShard.y*105.);
    c += cold*(edge*bright*(.34+.97*stress+tip)+.085*halo);
    c += cold*trace*(1.12+2.2*stress)+cold*focus*stress*stress*.045;
    return c;
  }
`
var Ol = shaderSource1,
  vh = `
  if (uDoorLight.z > 0.) {
    vec2 offset = p-uDoorSite.xy;
    vec2 normal = uDoorSite.zw;
    vec2 across = vec2(normal.y,-normal.x);
    float x = dot(offset,across);
    float z = dot(offset,normal);
    float lip = max(0.,abs(x)-uDoorLight.x);
    float pool = exp(-lip*3.4-abs(z)*1.13)*(.066+.046*grain);
    float line = exp(-lip*13.-abs(z)*21.);
    c += uDoorLight.z*silver*(pool+.79*line);
    #ifdef STATIC_MIRROR
      float tilt = dot(ray.xz,normal);
      if (abs(tilt) > .001 && z*tilt < 0.) {
        vec3 hit = ray*(-z/tilt);
        c += .47*doorway(vec2(x+dot(hit.xz,across),hit.y),-dot(ray.xz,across));
      }
    #endif
  }`
function gh(/** @type {THREE.Group} */ t, /** @type {StageTypes.Uniforms} */ e, /** @type {number} */ n) {
  let uDoorSite = (e.uDoorSite = {
      value: new Vector4(),
    }),
    uDoorLight = (e.uDoorLight = {
      value: new Vector3(),
    }),
    mesh = new Mesh(
      new Aa(3.6, 4.4),
      new ShaderMaterial({
        uniforms: {
          uDoorSite,
          uDoorLight,
        },
        side: ze,
        transparent: !0,
        forceSinglePass: !0,
        depthWrite: !1,
        blending: Rt,
        vertexShader: `
      varying vec3 vPoint;
      varying vec2 vLocal;
      void main() {
        vPoint = (modelMatrix*vec4(position,1.)).xyz;
        vLocal = vec2(position.x,uv.y*4.4);
        gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,
        fragmentShader: `
      ${Ol}
      varying vec3 vPoint;
      varying vec2 vLocal;
      void main() {
        vec3 eye = normalize(cameraPosition-vPoint);
        float view = dot(eye.xz,vec2(uDoorSite.w,-uDoorSite.z));
        gl_FragColor = vec4(doorway(vLocal,view),1.);
        ${ie}
      }`,
      }),
    )
  ;((mesh.name = 'Silver doorway'), (mesh.visible = !1), t.add(mesh))
  let o = (/** @type {DuelTypes.Mind['decision']|undefined} */ s, /** @type {boolean} */ c) => {
    let exit = s?.exit,
      stage = s?.stage,
      f =
        stage === 'leave'
          ? easeTraversalRange(/** @type {NonNullable<typeof s>} */ (s).progress, 0.41, 1)
          : stage === 'still'
            ? 1
            : stage === 'return'
              ? 1 - easeTraversalRange(/** @type {NonNullable<typeof s>} */ (s).progress, 0, 0.64)
              : 0
    if (((mesh.visible = !!exit && f > 0), !mesh.visible)) {
      uDoorLight.value.set(0, 0, 0)
      return
    }
    let d = c ? 1 : f
    ;(mesh.position.set(/** @type {NonNullable<typeof exit>} */ (exit).x, n + 2.2, /** @type {NonNullable<typeof exit>} */ (exit).z),
      (mesh.rotation.y = /** @type {NonNullable<typeof exit>} */ (exit).yaw),
      uDoorSite.value.set(/** @type {NonNullable<typeof exit>} */ (exit).x, /** @type {NonNullable<typeof exit>} */ (exit).z, Math.sin(/** @type {NonNullable<typeof exit>} */ (exit).yaw), Math.cos(/** @type {NonNullable<typeof exit>} */ (exit).yaw)),
      uDoorLight.value.set(0.014 + 0.42 * easeTraversalRange(d, 0.33, 0.99), 3.15 * easeTraversalRange(d, 0, 0.74), c ? f : easeTraversalRange(f, 0, 0.52)))
  }
  return (
    (o.dispose = () => {
      ;(mesh.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose())
    }),
    o
  )
}
var groundOffset = -0.005,
  Nn = 5.12,
  front = 38,
  root = Math.sqrt(Ue ** 2 - (Nn / 2) ** 2)
function xh(t = front) {
  let e = Nn / 2,
    n = Math.acos(e / Ue),
    context = new _d()
  return (
    context.absarc(0, 0, Ue, -n, Math.PI + n, !1),
    t > root && (context.lineTo(-e, -t), context.lineTo(e, -t)),
    context.closePath(),
    new Rd(context, 96)
  )
}
var Pn = 0.2
function qs(/** @type {StageTypes.Uniforms} */ t) {
  ;((t.uFault ??= {
    value: new Vector4(0, 0, 0, 0),
  }),
    (t.uFractureDepth ??= {
      value: new Float32Array(fa + 1),
    }))
}
var ko = `
  uniform vec4 uFault;
  uniform float uFractureDepth[${fa + 1}];
  float floorDepth(vec2 p) {
    if (uFault.x <= 0.) return 0.;
    int id = dot(p,p) < ${fn ** 2} ? ${fa} :
      int(mod(floor(atan(p.x,p.y)*${4 / Math.PI}),8.));
    return uFractureDepth[id];
  }
`,
  wh = `
  uniform sampler2D tDiffuse;
  uniform samplerCube uSky;
  uniform vec3 uSource;
  uniform vec3 uPlayer;
  uniform vec2 uStrike;
  uniform sampler2D uNoise;
  uniform vec3 uImage;
  uniform float uInversion;
  uniform float uHorizon;
  uniform float uPhase;
  uniform vec4 uTransit;
  uniform vec4 uDuel;
  ${Ol}
  ${mh}
  ${ko}

  // The first cracks are stresses inside the mirror. Bend one trace along
  // each spoke and scatter the branches around a different point of impact.
  vec3 stressLines(vec2 p,float pressure) {
    float r = length(p);
    if (r < 1.4) return vec3(0.);
    float angle = atan(p.x,p.y);
    float spoke = floor(angle*${4 / Math.PI}+.5);
    float side = sin(angle-spoke*${Math.PI / 4})*r;
    float seed = fract(.315+.731*mod(spoke,8.));
    float wave = texture2D(uNoise,p*.0041).r-.5;
    float chip = texture2D(uNoise,p*.031).r-.5;
    float kink = .74*wave+.12*chip;
    float ray = side+kink;
    float rim = r-${fn}+kink*.61;
    float d = min(abs(ray)+max(0.,-rim),abs(rim));
    float width = min(.052,.009+.66*fwidth(d));
    float line = 1.-smoothstep(.001,width,d);
    vec2 q = vec2(side,r-(4.4+6.2*seed));
    vec2 uv = mat2(.8,.6,-.6,.8)*q/(11.+5.*seed)+.5;
    float veins = texture2D(uCracks,uv).r;
    float envelope = 1.-smoothstep(.17,1.68+wave,d);
    float load = smoothstep(.0,.19,pressure);
    float growth = smoothstep(.0,.47,load-.064*abs(q.y)+.16*chip);
    float fire = .5+.5*sin(r*2.05+13.*seed-uFault.y*3.4+wave);
    float run = .26+.67*smoothstep(-.16,.34,wave+.37*chip)+.51*pow(fire,6.)*(1.-uFault.w);
    float light = (.27*line+.038*exp(-16.*d)+.32*veins*envelope)*run;
    vec3 color = mix(vec3(.24,.57,1.),vec3(.55,.22,1.),uFault.z);
    return color*light*growth*uFault.x;
  }

  void main() {
    vec3 eye = normalize(cameraPosition-vPoint);
    if (vShard.x > 0.) {
      gl_FragColor = vec4(splinter(eye),1.);
      ${ie}
      return;
    }
    float pressure = vShard.x < 0. && vPoint.z < ${root} ? floorDepth(vPoint.xz) : 0.;
    if (pressure > ${Pn}) discard;
    vec3 ray = reflect(-eye,vec3(0.,1.,0.));
    #ifdef STATIC_MIRROR
      vec3 reflected = textureCube(uSky,ray).rgb;
    #else
      vec3 reflected = texture2DProj(tDiffuse,vMirror).rgb;
    #endif
    vec2 p = vPoint.xz;
    vec3 light = normalize(uSource-vPoint);
    float cone = max(0.,dot(light,ray));
    float fresnel = pow(1.-max(0.,eye.y),4.);
    vec3 silver = vec3(.56,.755,1.);
    // Reflections remain sharp near the fighters and soften into a pool
    // of dark glass further out. No outlines or emissive rails on the bridge.
    float contact = min(distance(p,uPlayer.xz),distance(p,uImage.xz));
    float actor = exp(-contact*contact*.23);
    float radius = length(p);
    float rim = smoothstep(9.3,12.72,radius);
    float grain = texture2D(uNoise,p*.074).r;
    float polish = .44+.26*fresnel+.26*actor;
    vec3 c = reflected*polish + silver*.004;
    c += silver*(.022*pow(cone,240.)+.013*pow(cone,16.));
    c *= 1.-.63*exp(-contact*contact*13.);
    if (vShard.x == 0. && uGlass.x > 0. && p.y > uGlass.y - 4.) c = fissures(c,p);
    float opacity = 1.;
    if (vShard.x < 0. && p.y < ${root}) {
      // A quiet wash spreads under the glass. It makes the safe surface
      // visible even when the player turns away from the eclipse.
      float cloud = texture2D(uNoise,p*.018).r;
      c += silver*(.003+.004*grain+.006*cloud)*(.45+rim+uInversion);
      float memory = smoothstep(.05,.92,uPhase);
      float wave = radius-16.*smoothstep(.07,.82,uPhase);
      float sweep = exp(-abs(wave)*2.)*memory*(1.-smoothstep(.61,.83,uPhase));
      c += vec3(1.,.19,.06)*(.16*sweep+.009*memory*(1.-uInversion)*rim);
      if (uTransit.w >= 0.) {
        float age = uTransit.w;
        float reach = 25.*smoothstep(.0,.74,age);
        vec2 hit = p-uPlayer.xz;
        float d = length(hit);
        float burst = exp(-abs(reach-d)*1.7);
        float crack = texture2D(uCracks,hit/27.+.5).r;
        crack = smoothstep(.22,.82,crack)*(1.-smoothstep(10.,13.4,d));
        c += vec3(.56,.84,1.)*(1.-smoothstep(.53,2.2,age))*
          (.21*burst+crack*(1.-smoothstep(reach-.4,reach,d))*(.43+3.*burst));
      }
      if (uPhase > 1.) {
        vec2 delta = p-uStrike;
        float dist = length(delta);
        float reach = smoothstep(1.055,1.265,uPhase)*26.;
        float shock = exp(-abs(dist-reach)*1.9);
        float hit = smoothstep(1.045,1.09,uPhase)*(1.-smoothstep(1.22,1.39,uPhase));
        // Break the large strike into fine branch lines, then let them go dark.
        vec2 uv = delta / 38. + .5;
        float fracture = texture2D(uCracks,uv).r;
        fracture *= smoothstep(.018,.28,fracture);
        float split = fracture*(1.-smoothstep(reach-1.9,reach,dist));
        float open = smoothstep(.0,.62,uInversion);
        float trace = 1. - smoothstep(.0,.74,uInversion);
        float surge = 4.*uInversion*(1.-uInversion);
        opacity -= open*(.71-.41*actor-.09*fresnel-.12*rim);
        c += silver*(.08*shock*hit+split*trace*(.48+hit*(1.1+5.*shock)));
        c += silver*(.013+.025*rim)*open + vec3(1.,.51,.21)*.07*surge*split;
        // Converging ripples tie the rising reflection to its new landing.
        vec2 ripple = p-uImage.xz;
        float d = length(ripple);
        float rise = smoothstep(1.47,1.87,uPhase);
        float ring = d-3.8*rise;
        float pulse = sin(3.14159265*rise)*(1.-smoothstep(.01,.46,uImage.y));
        float caustic = exp(-abs(ring)*7.)+.42*exp(-abs(ring+.27)*18.);
        float pool = exp(-d*d*.72);
        float scatter = texture2D(uCracks,ripple*.133+.5).r;
        c += vec3(1.,.62,.27)*pulse*(caustic*.19+pool*(.19+2.7*scatter));
        opacity = min(1.,opacity+split*trace*.21+pulse*pool*.34);
        float crash = smoothstep(1.77,1.96,uPhase);
        float ringHit = exp(-abs(radius-17.*crash)*2.)*sin(3.14159*crash);
        c += vec3(1.,.57,.28)*ringHit*(.51+2.*fracture);
      }
    }
    if (pressure > 0.) c += stressLines(p,pressure);
    if (uDuel.x > 0.) {
      // The horizon and its rim drain from the outer edge inward. Keep the
      // live reflection unwarped, even where both actors occupy one pixel.
      float clear = smoothstep(.0,1.,uDuel.w+.19*rim*uDuel.w);
      vec3 mirror = vec3(0.);
      #ifndef STATIC_MIRROR
        mirror = reflected*(.37+.28*fresnel+.19*actor)*vec3(.79,.91,1.);
      #endif
      c = mix(c,mirror,clear);
      // The eclipse is below the glass. Keep a view through to its last
      // pinprick even as the cloudy surface drains out of the reflection.
      opacity = mix(opacity,1.,uDuel.y > 0. ? smoothstep(.79,.99,uDuel.y) : clear);
    }
    ${vh}
    // Feather the reflected sky into the real sky behind the audience.
    float horizon = uHorizon*smoothstep(10.,12.25*(1.+2.*uHorizon),radius);
    gl_FragColor = vec4(c, mix(opacity,1.,uTransit.z)*(1.-horizon));
    ${ie}
  }`
var Mo = 12
function Sx() {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    e = seededRandom(38126),
    n = [-1.2, -1.2, 0, 1.2, -1.2, 0, 1.2, 1.2, 0, -1.2, 1.2, 0],
    a = Array(12).fill(0),
    i = [0, 1, 2, 0, 2, 3]
  for (let index = 0; index < 96; index++) {
    let o = n.length / 3,
      s = e(),
      c = e(),
      l = 0.008 + 0.039 * s
    ;(n.push(-l, 0, 0, l, 0, 0, 0, 0, l, 0, 1, 0),
      i.push(o, o + 1, o + 3, o + 1, o + 2, o + 3, o + 2, o, o + 3))
    for (let index2 = 0; index2 < 4; index2++) a.push(index * 2.39996 + c * 0.36, s, c)
  }
  return (
    instancedBufferGeometry.setIndex(i),
    instancedBufferGeometry.setAttribute('position', new ce(n, 3)),
    instancedBufferGeometry.setAttribute('detail', new ce(a, 3)),
    instancedBufferGeometry.setAttribute('target', new InstancedBufferAttribute(new Float32Array(Mo * 4), 4).setUsage(et)),
    instancedBufferGeometry.setAttribute('kind', new InstancedBufferAttribute(new Float32Array(Mo), 1).setUsage(et)),
    instancedBufferGeometry
  )
}
var vertexShader = `
  attribute vec4 target;
  attribute vec3 detail;
  attribute float kind;
  uniform float uMotion;
  varying vec2 vLocal, vRoad;
  varying vec4 vLight;
  void main() {
    vec3 p = position;
    vLocal = p.xy;
    float age = target.w;
    if (detail.x>0.) {
      float seed = detail.y;
      float phase = detail.z;
      float t = age-.065*phase;
      float radius = target.z*(.21+.62*phase);
      float a = detail.x;
      float shine = smoothstep(0.,.055,t)*(1.-smoothstep(.095,.47,t));
      if (kind>2.5) {
        t = fract(.8*age+phase);
        shine = smoothstep(.0,.19,t)*(1.-smoothstep(.63,1.,t));
        a += 2.9*t;
        radius = 1.3+.81*seed+1.8*t*t;
        p.y = mix(.04,.61,seed)*p.y+11.*t*t;
      } else {
        p.y = (p.y*(.12+seed*seed*.73)+t*(3.+3.1*seed-13.*t))*shine;
        radius += t*.62+p.y*.24;
      }
      if (shine<=0. || uMotion<.5) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      vec2 dir = vec2(cos(a),sin(a));
      p.xz += radius*dir;
      vLight = vec4(age,kind,shine,seed);
    } else {
      p = vec3(p.x*target.z,.016,-p.y*target.z);
      vLight = vec4(age,kind,0.,0.);
    }
    p += vec3(target.x,0.,${194}.-target.y);
    vRoad = vec2(p.x,${194}.-p.z);
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader = `
  uniform sampler2D uCracks;
  varying vec2 vLocal, vRoad;
  varying vec4 vLight;
  void main() {
    float age = vLight.x;
    float kind = vLight.y;
    vec3 danger = vec3(1.54,.066,.013);
    vec3 gold = vec3(1.68,.74,.16);
    vec3 light = kind<.5 ? vec3(.13,.93,1.11) : kind>2.5 ? gold : danger;
    if (vLight.z>0.) {
      float s = vLight.w;
      gl_FragColor = vec4(mix(light,vec3(1.2,.89,.71),pow(s,4.)),vLight.z*(.2+.34*s));
    } else {
      vec2 p = vLocal;
      float r = length(p);
      if (kind>2.5 || r>1.19) discard;
      if (abs(vRoad.x)>4.8+3.2*smoothstep(112.,120.,vRoad.y)) discard;
      if (kind>1.5 && (vRoad.y<168. || vRoad.y>194.)) discard;
      float lead = kind>1.5 ? 1.65 : 1.25;
      float t = clamp(-age/lead,0.,1.);
      float impact = step(0.,age)*exp(-8.*abs(age));
      float cut = texture2D(uCracks,p*.42+.5).r;
      float rim = exp(-57.*abs(r-1.));
      float clock = exp(-26.*abs(r-t));
      float inside = 1.-smoothstep(.94,1.,r);
      float ball = length((p-vec2(0.,.14))*vec2(1.69,1.));
      float heel = length((p+vec2(0.,.26))*vec2(1.18,1.));
      float sole = 1.-smoothstep(.0,.025,min(ball-.238,heel-.127));
      float ink = rim+inside*(.084+.26*clock+sole*.74+cut*.26);
      ink += impact*(cut*2.5+.37)*inside;
      if (kind>1.5) {
        // The cross catches gold only when the projected centre falls
        // on the seal. Its red footprint still means leave the circle.
        float lock = min(abs(p.x),abs(p.y));
        if (kind>2.25) light = mix(danger,gold,smoothstep(.6,.92,r));
        ink += .78*exp(-lock*73.)*smoothstep(.48,.82,r)*(1.-smoothstep(1.02,1.18,r));
      }
      float fade = smoothstep(-lead,.18-lead,age)*(1.-smoothstep(.03,.5,age));
      gl_FragColor = vec4(light+vec3(.65,.51,.38)*impact,ink*fade);
    }
    ${ie}
  }`
function yh(/** @type {THREE.Group} */ t, /** @type {PresentationTypes.Cracks} */ uCracks) {
  let geometry = Sx(),
    { target, kind } = geometry.attributes,
    uMotion = {
      value: 1,
    },
    mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uCracks,
          uMotion,
        },
        transparent: !0,
        blending: Rt,
        depthWrite: !1,
        side: ze,
        forceSinglePass: !0,
      }),
    )
  return (
    (mesh.frustumCulled = !1),
    (mesh.name = 'Morrow | Footfall echoes'),
    t.add(mesh),
    (/** @type {CrossingTypes.Traverse} */ s, /** @type {boolean} */ c, /** @type {number} */ l) => {
      uMotion.value = +!c
      let instanceCount = 0
      for (let { x: f, d, age, radius, harmless } of s.hazards) {
        if (instanceCount >= Mo) break
        ;(target.setXYZW(instanceCount, f, d, radius, age + (age >= 0 ? s.retry : 0)), kind.setX(instanceCount++, harmless ? 0 : 1))
      }
      if (s.bait && instanceCount < Mo) {
        let { x: f, d, age: age2 } = s.bait
        ;(target.setXYZW(instanceCount, f, d, $a, age2 - 1.65 + s.retry), kind.setX(instanceCount++, Math.hypot(f, d - Di) <= $a ? 2.5 : 2))
      }
      ;(s.open && instanceCount < Mo && l < 0.11 && (target.setXYZW(instanceCount, 0, Di, $a, s.openAge), kind.setX(instanceCount++, 3)),
        (geometry.instanceCount = instanceCount),
        (mesh.visible = instanceCount > 0),
        instanceCount && (target.needsUpdate = kind.needsUpdate = !0))
    }
  )
}
function Ax() {
  let /** @type {number[]} */ t = [],
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = []
  function a(/** @type {number} */ r, /** @type {number} */ o, /** @type {number} */ s, /** @type {number[][]} */ c) {
    function l(/** @type {number[]} */ f, /** @type {number[]} */ d, /** @type {number[]} */ p, /** @type {number[]} */ h, /** @type {number} */ m) {
      let v = t.length / 3
      for (let [x, g, y] of [f, d, p, h]) (t.push(x, g - 194, y), e.push(r, o, s, m))
      n.push(v, v + 1, v + 2, v, v + 2, v + 3)
    }
    if ((l(.../** @type {StageTypes.Quad} */ (c), 0), !s)) return
    let u = c.map((/** @type {number[]} */ [f, d]) => [r + (f - r) * 0.87, o + (d - o) * 0.81, -0.56])
    for (let index = 0; index < 4; index++) {
      let d = (index + 1) % 4
      l(c[index], c[d], u[d], u[index], 1)
    }
    l(.../** @type {StageTypes.Quad} */ (u), 1)
  }
  for (let r = -6; r < 194;) {
    let o = r + (r >= 112 && r < 120 ? 0.25 : 2)
    if (r >= 130 && r < 168)
      for (let s of [-5.4, 0, 5.4])
        a(s, r + 1, 1, [
          [s - 1.86, r, 0],
          [s + 1.86, r, 0],
          [s + 1.86, r + 2, 0],
          [s - 1.86, r + 2, 0],
        ])
    else
      for (let s of [-1, 1]) {
        let c = s * crossingHalfWidth(r),
          l = s * crossingHalfWidth(o)
        a(c * 0.5, (r + o) * 0.5, 0, [
          [0, r, 0],
          [c, r, 0],
          [l, o, 0],
          [0, o, 0],
        ])
      }
    r = o
  }
  let bufferGeometry = new BufferGeometry()
  return (bufferGeometry.setAttribute('position', new ce(t, 3)), bufferGeometry.setAttribute('panel', new ce(e, 4)), bufferGeometry.setIndex(n), bufferGeometry)
}
var bh = `
  uniform vec4 uWay;
  uniform vec4 uTurn;
  uniform vec2 uShear;
  uniform float uStress;
  varying vec4 vMirror;
  varying vec3 vWorld;
  varying vec4 vPanel;
  varying vec3 vRoad;
`,
  vertexShader2 = `
  ${bh}
  attribute vec4 panel;
  uniform mat4 textureMatrix;
  mat2 roll(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  void main() {
    vec3 p = position;
    vec2 center = panel.xy-vec2(0.,${194}.);
    float lead = panel.y-uWay.x;
    float bank = sign(center.x);
    float rise = uTurn.x;
    float drop = uTurn.y;
    float falseStep = step(.1,abs(uWay.y-center.x))*panel.z;
    float crack = falseStep*uTurn.w;
    float unfold = smoothstep(6.,29.,lead)*smoothstep(130.,143.,panel.y)*panel.z*uWay.w;
    // Wrong flights unspool independently, even if the player stops.
    // The true flight only breaks behind the collision front. Its trailing
    // edge bends down as soon as that part of the tread loses support.
    float part = uShear.y-.042*(panel.y-130.);
    float fly = falseStep*smoothstep(0.,2.55,part);
    float wake = max(0.,uShear.x-(p.y+${194}.))*(1.-falseStep);
    float peel = smoothstep(0.,6.,uShear.x-panel.y-1.)*(1.-falseStep);
    float spin = (5.3*fly+3.6*peel)*uWay.w;
    if (panel.y<130. && uShear.x-panel.y>12.) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    float seed = fract(dot(panel.xy,vec2(.431,.147)));
    vPanel = panel;
    vRoad = vec3(p.x,p.y+${194}.,max(max(unfold,rise),max(drop,crack))+fly+peel+wake);
    p.xy -= center;
    // The centre flight turns end over end. The outer flights uncoil from
    // opposite sides. No tilt or height offset survives beneath the player.
    p.xz = roll(bank*(1.44*unfold+.97*rise)+seed*4.*(drop+crack)+spin*sign(center.x-uWay.y))*p.xz;
    p.yz = roll((1.-abs(bank))*3.14*unfold+(seed-.4)*5.*(drop+crack)+spin)*p.yz;
    p.xy += center;
    p.x += bank*(7.*unfold+8.*sin(3.14159*rise)+4.*crack);
    p.z += (8.+7.*abs(bank))*unfold+50.*rise*rise;
    p.z -= (31.+12.*seed)*drop*drop+(10.+6.*seed)*crack*crack;
    p.x += sign(center.x-uWay.y)*fly*(24.+abs(center.x));
    p.z += uWay.w*(8.+abs(center.x))*sin(3.14159*fly)-28.*fly*fly*fly;
    p.z -= .27*min(wake*wake,16.)+(28.+seed*9.)*peel*peel;
    vMirror = textureMatrix*vec4(p,1.);
    vWorld = (modelMatrix*vec4(p,1.)).xyz;
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,
  fragmentShader2 = `
  ${bh}
  uniform sampler2D tDiffuse, uCracks;
  uniform samplerCube uSky;
  uniform vec3 uPlayer;
  const vec3 ice = vec3(.5,.72,1.);
  const vec3 cyan = vec3(.055,1.05,1.);
  const vec3 gold = vec3(1.7,.66,.115);

  // The same engraved rose changes from a locked disc into a current.
  // Its outer edge is the exact limit for catching the double.
  vec3 seal(vec2 p) {
    float r = length(p);
    float a = atan(p.y,p.x);
    float petal = abs(sin(a*4.));
    float cage = abs(r-${$a});
    float bud = abs(r-.36-1.49*petal);
    float spoke = abs(sin(a*8.))*r;
    float open = step(0.,uTurn.z);
    float age = max(0.,uTurn.z);
    float hit = open*exp(-age*3.);
    float lock = exp(-bud*31.)*.58+exp(-spoke*38.)*smoothstep(1.95,2.11,r)*(1.-smoothstep(2.3,2.66,r));
    float rays = exp(-abs(r-2.38-.9*pow(petal,16.))*45.);
    float light = exp(-cage*21.)*1.55+exp(-cage*4.)*.24+lock+rays*.39;
    float ring = abs(r-15.*age);
    float fissure = texture2D(uCracks,p/14.+.5).r*(1.-smoothstep(4.,7.,r));
    vec3 c = mix(ice,gold,open)*(light+.4*fissure);
    c += gold*open*(.75*exp(-r*.92)+exp(-ring*5.)*(1.4+3.*fissure)+hit*(.61+fissure)*exp(-r*.4));
    return c;
  }

  void main() {
    vec3 eye = normalize(cameraPosition-vWorld);
    vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    vec3 ray = reflect(-eye,n);
    vec3 env = textureCube(uSky,ray).rgb;
    vec3 c;
    #ifdef STATIC_MIRROR
      c = env;
    #else
      c = texture2DProj(tDiffuse,vMirror).rgb;
    #endif
    float tilt = max(vPanel.w,smoothstep(.001,.09,vRoad.z));
    float sheen = pow(abs(ray.y),8.);
    float glint = exp(-abs(ray.x*.45+ray.y-.2)*36.);
    c = mix(c*.59,env*.33+ice*(.02+.06*sheen+.44*glint),tilt);
    vec2 p = vRoad.xy;
    float x = abs(p.x);
    vec2 foot = vWorld.xz-uPlayer.xz;
    c = c*(1.-.67*exp(-4.*dot(foot,foot)))+ice*.011;

    // A crescent of hot glass ends exactly at the collision ellipse.
    // A slow fracture wave telegraphs the final twelve seconds of the tape.
    if (p.y<56.) {
      if (p.y>10. && p.y<46.) {
        vec2 center = p.y<27. ? vec2(${Ii[0].x},${Ii[0].d}) : vec2(${Ii[1].x},${Ii[1].d});
        vec2 q = (p-center)/vec2(${vr.x},${vr.d});
        float r = length(q)-1.;
        if (r<0.) discard;
        float streak = texture2D(uCracks,q*.15+.5).r;
        vec3 heat = vec3(1.48,.126,.042);
        c += heat*((.22+streak)*exp(-r*4.2)+.61*exp(-r*28.));
        c += gold*1.7*exp(-r*91.);
      }
      if (uStress>.0) {
        float crack = texture2D(uCracks,fract(.068*p)).r;
        c += vec3(1.26,.14,.02)*uStress*(.2+crack*2.);
      }
    }
    // Two crests meet at the change of gravity between the original and
    // the replay. The incision travels up both banks, never along an edge.
    float delta = p.y-${mr}.;
    if (abs(delta)<8.) {
      float wing = abs(delta-1.65+.21*x*x);
      float slash = abs(delta+.11*x*x);
      float fire = smoothstep(42.,54.,uWay.x);
      c += mix(cyan,vec3(1.4,.091,.027),fire)*(exp(-wing*21.)+.31*exp(-slash*33.)+.12*exp(-wing*2.));
    }

    if (vPanel.z>.5) {
      vec2 edge = vec2(1.86,1.)-abs(p-vPanel.xy);
      float rim = min(edge.x,edge.y);
      c += ice*(.062*exp(-21.*rim)+.03*exp(-48.*abs(rim-.08)));
      if (vPanel.w>.5) c *= .38;
    }
    // A wave starts on the apron as the echo sounds. The head runs the
    // length of the flight while the afterglow preserves its leading steps.
    if (p.y>124. && p.y<168. && uWay.z<1.8) {
      float lane = p.x-uWay.y;
      float along = p.y-130.+.19*lane*lane;
      float age = uWay.z;
      float pulse = exp(-abs(along-age*41.)*.61);
      float trail = smoothstep(-.16,.0,age-along/41.)*(1.-smoothstep(.61,1.75,age));
      float ripple = (pulse*1.48+.57*trail)*uWay.w+.52*(1.-uWay.w);
      float bank = abs(lane);
      float rake = exp(-abs(bank-1.53)*17.)+exp(-abs(along+1.-1.2*bank)*12.);
      float pool = smoothstep(124.,129.,p.y)*(1.-smoothstep(1.63,1.86,bank));
      c += cyan*pool*ripple*(.28+rake*2.6);
    }
    if (p.y>=168.) c += seal(p-vec2(0.,${Di}.));
    if (uShear.x>0. && p.y<168.) {
      float wake = abs(p.y-uShear.x);
      float crack = texture2D(uCracks,(p-vec2(uWay.y,uShear.x))*.18+.5).r;
      c += ice*exp(-wake*3.)*(.43+1.4*crack);
    }
    gl_FragColor = vec4(c,1.);
    ${ie}
  }`,
  set3 = new Set(['rise', 'record', 'replay', 'stairs', 'seal', 'launch'])

export {
  wr,
  fa,
  fn,
  yo,
  lh,
  uh,
  Ue,
  dh,
  hh,
  gh,
  groundOffset,
  Nn,
  front,
  root,
  xh,
  Pn,
  qs,
  ko,
  wh,
  yh,
  Ax,
  vertexShader2,
  fragmentShader2,
  set3,
}
