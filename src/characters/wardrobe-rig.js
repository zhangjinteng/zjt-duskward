// 将穿戴模型、武器和技能效果绑定到角色骨架。准备渲染管线时按设备能力选择可用效果。
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as IdleTypes from '../animation/idle.ts' */
/** @import * as Pass from './wardrobe-gpu.ts' */
/** @import * as GPU from 'three/webgpu' */
/** @import * as App from '../../types/index.ts' */
import {
  b as lt,
  c as ts,
  f as ss,
  g as os,
  h as rs,
  i as ns,
  j as as,
  k as is,
  l as ls,
  m as $e,
  n as Qe,
  o as cs,
} from '../rendering/gpu-pipeline.js'
import {
  $ as Gt,
  A,
  C as me,
  Ca as oe,
  D as W,
  Da as Me,
  Ea as ze,
  F as ae,
  Fa as $t,
  G as Le,
  Ga as Qt,
  H as Lt,
  Ha as Ge,
  I as Te,
  Ia as it,
  J as Fe,
  Ja as Jt,
  K as He,
  Ka as Kt,
  L as Ht,
  M as Ue,
  Ma as Zt,
  N as Ve,
  Na as Ye,
  O as xe,
  Pa as Z,
  Q as Ut,
  R as Se,
  S as pe,
  T as ot,
  V as We,
  X as Xe,
  Y as Wt,
  Ya as es,
  Z as Xt,
  a as we,
  b as _e,
  c as Pe,
  ca as Yt,
  d as U,
  e as I,
  f as M,
  g as ge,
  ha as fe,
  i as kt,
  j as J,
  l as K,
  m as V,
  n as qt,
  oa as rt,
  p as De,
  pa as j,
  q as v,
  ra as je,
  sa as nt,
  t as Dt,
  u as Rt,
  ua as at,
  v as st,
  w as It,
  x as Re,
  y as Ie,
} from '../vendor/three-webgpu.js'
import { f as Pt, g as Ft } from '../animation/hammer.js'
import { a as withWarmupVisibility } from '../rendering/visibility.js'
import { k as Ot } from '../effects/particles.js'
import { f as Et, h as At } from '../animation/skeleton.js'
import { createWeaponTrail } from '../effects/weapon-trails.js'
import { a as Ct } from '../skills/projectiles.js'
import { E as Vt } from '../effects/brush-strokes.js'
import {
  Fd as DepthTexture,
  Gc as Vector2,
  Hc as Quaternion,
  Ic as Vector3,
  Jb as St,
  Ka as Tt,
  Mc as Vector4,
  Nc as RenderTarget,
  Qc as Matrix4,
  _ as wt,
  ia as tt,
  qd as DataTexture,
  se as PerspectiveCamera,
  ya as _t,
  za as be,
} from '../vendor/three-webgl.js'

/** @param {THREE.BufferGeometry} geometry @param {number} t @param {number} e @param {THREE.Matrix4} [s] */
function ds(geometry, t, e, s) {
  let { position, paletteIndex, skinIndex } = geometry.attributes,
    d = paletteIndex ?? skinIndex,
    vector3 = new Vector3(),
    c = [],
    g = 1 / 0,
    m = 1 / 0
  for (let index = 0; index < position.count; index++) {
    let x = d.getX(index)
    if (x !== t && x !== e) continue
    ;(vector3.fromBufferAttribute(position, index), s && vector3.applyMatrix4(s))
    let w = vector3.y + vector3.z * 0.22,
      y = vector3.y - vector3.z * 0.22
    ;(w < g && ((c[0] = index), (g = w)), y < m && ((c[1] = index), (m = y)))
  }
  return c
}
function zs(/** @type {THREE.Object3D} */ r) {
  let /** @type {Pass.FootVertex[]} */ t = []
  r.traverse((/** @type {Pass.Selectable} */ mesh) => {
    if (!mesh.isSkinnedMesh || /** @type {THREE.Material} */ (mesh.material).userData.kind !== 'outfit') return
    let bones = /** @type {THREE.Skeleton} */ (mesh.skeleton).bones
    for (let o of ['l', 'r']) {
      let l = bones.findIndex((bone) => bone.name === 'foot_' + o),
        d = bones.findIndex((bone) => bone.name === 'ball_' + o)
      if (!(l < 0))
        for (let a of ds(/** @type {THREE.BufferGeometry} */ (mesh.geometry), l, d, mesh.bindMatrix))
          t.push(/** @type {Pass.FootVertex} */ ({
            mesh,
            index: a,
          }))
    }
  })
  let vector3 = new Vector3()
  return function (/** @type {THREE.Vector4[]} */ n, /** @type {number} */ o) {
    r.updateMatrixWorld(!0)
    for (let index = 0; index < 4; index++) {
      let d = t[index]
      if (!d || !r.visible) {
        n[index].setScalar(0)
        continue
      }
      let { mesh, index: index2 } = d
      ;(mesh.getVertexPosition(index2, vector3).applyMatrix4(mesh.matrixWorld), lt(n[index], vector3, o, 0.4))
    }
  }
}
/** @param {THREE.InstancedMesh} e @param {Pass.Feet} n @param {App.HeroWeapons} o */
function us(/** @type {THREE.Scene} */ r, /** @type {THREE.Object3D} */ t, e, /** @type {Float32Array} */ s, n, o) {
  let l = zs(t),
    d = [n.foot_l, n.foot_r].flatMap(([T]) => ds(e.geometry, T, T)),
    { position, paletteIndex, paletteWeight } = e.geometry.attributes,
    matrix4 = new Matrix4(),
    matrix42 = new Matrix4(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    y = o.primary === 'hammer' ? ts(r) : null
  return function (/** @type {THREE.Vector4[]} */ p) {
    let B = r.userData.groundOffset ?? 0
    ;(l(p, B), y ? y(p, B) : (p[4].setScalar(0), p[5].setScalar(0)), e.getMatrixAt(0, matrix4))
    for (let index = 0; index < d.length; index++) {
      let u = d[index]
      vector3.setScalar(0)
      for (let index2 = 0; index2 < 4; index2++) {
        let component = paletteWeight.getComponent(u, index2)
        component &&
          (Vt(matrix42, s, paletteIndex.getComponent(u, index2) * 12),
          vector3.addScaledVector(vector32.fromBufferAttribute(position, u).applyMatrix4(matrix42), component))
      }
      lt(p[6 + index], vector3.applyMatrix4(matrix4), B, 0.48)
    }
  }
}
var te = new /** @type {Pass.Quad} */ (Me)(),
  vector2 = new Vector2(),
  vector22 = new Vector2(1, 0),
  vector23 = new Vector2(0, 1),
  /** @type {Pass.RenderState} */ ct,
  highPassFn = /** @type {typeof import('three/tsl').Fn} */ (U)((/** @type {Pass.HighPass} */ { input, threshold, smoothWidth }) => {
    let s = Zt(input.rgb),
      n = He(threshold, threshold.add(smoothWidth), s)
    return Te(V(0), input, n)
  }),
  dt = class extends /** @type {Pass.ColorPass} */ (_e) {
    static get type() {
      return 'BloomNode'
    }
    constructor(/** @type {Pass.Vec4} */ inputNode, /** @type {Pass.Channel} */ e = 1, /** @type {Pass.Channel} */ s = 0, /** @type {Pass.Channel} */ n = 0) {
      ;(super('vec4'),
        (this.inputNode = inputNode),
        (this.strength = e.isNode ? e : v(e)),
        (this.radius = s.isNode ? s : v(s)),
        (this.threshold = n.isNode ? n : v(n)),
        (this.smoothWidth = v(0.01)),
        (this.bloomTintColors = [
          new Vector3(1, 1, 1),
          new Vector3(1, 1, 1),
          new Vector3(1, 1, 1),
          new Vector3(1, 1, 1),
          new Vector3(1, 1, 1),
        ]),
        (this._resolutionScale = 0.5),
        (this.highPassFn = highPassFn),
        (this._renderTargetsHorizontal = []),
        (this._renderTargetsVertical = []),
        (this._nMips = 5),
        (this._renderTargetBright = new RenderTarget(1, 1, {
          depthBuffer: !1,
          type: be,
        })),
        (this._renderTargetBright.texture.name = 'UnrealBloomPass.bright'),
        (this._renderTargetBright.texture.generateMipmaps = !1))
      for (let index = 0; index < this._nMips; index++) {
        let renderTarget = new RenderTarget(1, 1, {
          depthBuffer: !1,
          type: be,
        })
        ;((renderTarget.texture.name = 'UnrealBloomPass.h' + index),
          (renderTarget.texture.generateMipmaps = !1),
          this._renderTargetsHorizontal.push(renderTarget))
        let renderTarget2 = new RenderTarget(1, 1, {
          depthBuffer: !1,
          type: be,
        })
        ;((renderTarget2.texture.name = 'UnrealBloomPass.v' + index),
          (renderTarget2.texture.generateMipmaps = !1),
          this._renderTargetsVertical.push(renderTarget2))
      }
      ;((this._compositeMaterial = null),
        (this._highPassFilterMaterial = null),
        (this._separableBlurMaterials = /** @type {Pass.BlurMaterial[]} */ ([])),
        (this._textureNodeBright = j(this._renderTargetBright.texture)),
        (this._textureNodeBlur0 = j(this._renderTargetsVertical[0].texture)),
        (this._textureNodeBlur1 = j(this._renderTargetsVertical[1].texture)),
        (this._textureNodeBlur2 = j(this._renderTargetsVertical[2].texture)),
        (this._textureNodeBlur3 = j(this._renderTargetsVertical[3].texture)),
        (this._textureNodeBlur4 = j(this._renderTargetsVertical[4].texture)),
        (this._textureOutput = /** @type {typeof Ye & Pass.PassTexture} */ (Ye)(this, this._renderTargetsHorizontal[0].texture)),
        (this.updateBeforeType = we.FRAME))
    }
    getTextureNode() {
      return this._textureOutput
    }
    setResolutionScale(/** @type {number} */ _resolutionScale) {
      return ((this._resolutionScale = _resolutionScale), this)
    }
    getResolutionScale() {
      return this._resolutionScale
    }
    setSize(/** @type {number} */ t, /** @type {number} */ e) {
      let s = Math.floor(t * this._resolutionScale),
        n = Math.floor(e * this._resolutionScale)
      this._renderTargetBright.setSize(s, n)
      for (let index = 0; index < this._nMips; index++)
        (this._renderTargetsHorizontal[index].setSize(s, n),
          this._renderTargetsVertical[index].setSize(s, n),
          this._separableBlurMaterials[index].invSize.value.set(1 / s, 1 / n),
          (s = Math.floor(s / 2)),
          (n = Math.floor(n / 2)))
    }
    /** @param {Pass.RenderFrame} t @returns {undefined} */
    updateBefore(t) {
      let { renderer } = t
      ct = ze.resetRendererState(renderer, ct)
      let drawingBufferSize = renderer.getDrawingBufferSize(vector2)
      ;(this.setSize(drawingBufferSize.width, drawingBufferSize.height),
        renderer.setRenderTarget(this._renderTargetBright),
        (te.material = this._highPassFilterMaterial),
        (te.name = 'Bloom [ High Pass ]'),
        te.render(renderer))
      let _renderTargetBright = this._renderTargetBright
      for (let index = 0; index < this._nMips; index++)
        ((te.material = this._separableBlurMaterials[index]),
          (this._separableBlurMaterials[index].colorTexture.value = _renderTargetBright.texture),
          (this._separableBlurMaterials[index].direction.value = vector22),
          renderer.setRenderTarget(this._renderTargetsHorizontal[index]),
          (te.name = `Bloom [ Blur Horizontal - ${index} ]`),
          te.render(renderer),
          (this._separableBlurMaterials[index].colorTexture.value = this._renderTargetsHorizontal[index].texture),
          (this._separableBlurMaterials[index].direction.value = vector23),
          renderer.setRenderTarget(this._renderTargetsVertical[index]),
          (te.name = `Bloom [ Blur Vertical - ${index} ]`),
          te.render(renderer),
          (_renderTargetBright = this._renderTargetsVertical[index]))
      ;(renderer.setRenderTarget(this._renderTargetsHorizontal[0]),
        (te.material = this._compositeMaterial),
        (te.name = 'Bloom [ Composite ]'),
        te.render(renderer),
        ze.restoreRendererState(renderer, ct))
    }
    setup(/** @type {Pass.PassBuilder} */ t) {
      let contextNode = Ve(t.getSharedContext())
      ;((this._highPassFilterMaterial = this._highPassFilterMaterial || new oe()),
        (this._highPassFilterMaterial.contextNode = contextNode),
        (this._highPassFilterMaterial.fragmentNode = this.highPassFn({
          input: this.inputNode,
          threshold: this.threshold,
          smoothWidth: this.smoothWidth,
        })),
        (this._highPassFilterMaterial.name = 'Bloom_highPass'),
        (this._highPassFilterMaterial.needsUpdate = !0))
      let s = [6, 10, 14, 18, 22]
      for (let index = 0; index < this._nMips; index++)
        this._separableBlurMaterials.push(this._getSeparableBlurMaterial(contextNode, s[index]))
      let n = /** @type {typeof De & Pass.FloatArray} */ (De)([1, 0.8, 0.6, 0.4, 0.2]),
        o = /** @type {((values:THREE.Vector3[])=> Pass.ArrayData<Pass.Vec3>) & typeof We} */ (We)(this.bloomTintColors),
        l = /** @type {typeof import('three/tsl').Fn} */ (U)(() => {
          let d = Ee(n.element(0), this.radius)
              .mul(V(o.element(0), 1))
              .mul(this._textureNodeBlur0),
            a = Ee(n.element(1), this.radius)
              .mul(V(o.element(1), 1))
              .mul(this._textureNodeBlur1),
            c = Ee(n.element(2), this.radius)
              .mul(V(o.element(2), 1))
              .mul(this._textureNodeBlur2),
            g = Ee(n.element(3), this.radius)
              .mul(V(o.element(3), 1))
              .mul(this._textureNodeBlur3),
            m = Ee(n.element(4), this.radius)
              .mul(V(o.element(4), 1))
              .mul(this._textureNodeBlur4)
          return d.add(a).add(c).add(g).add(m).mul(this.strength)
        })
      return (
        (this._compositeMaterial = this._compositeMaterial || new oe()),
        (this._compositeMaterial.contextNode = contextNode),
        (this._compositeMaterial.fragmentNode = l()),
        (this._compositeMaterial.name = 'Bloom_comp'),
        (this._compositeMaterial.needsUpdate = !0),
        this._textureOutput
      )
    }
    dispose() {
      super.dispose()
      for (let index = 0; index < this._renderTargetsHorizontal.length; index++)
        this._renderTargetsHorizontal[index].dispose()
      for (let index2 = 0; index2 < this._renderTargetsVertical.length; index2++) this._renderTargetsVertical[index2].dispose()
      ;(this._renderTargetBright.dispose(),
        this._highPassFilterMaterial !== null && this._highPassFilterMaterial.dispose(),
        this._compositeMaterial !== null && this._compositeMaterial.dispose())
      for (let index3 = 0; index3 < this._separableBlurMaterials.length; index3++) this._separableBlurMaterials[index3].dispose()
    }
    _getSeparableBlurMaterial(/** @type {ReturnType<typeof Ve>} */ contextNode, /** @type {number} */ e) {
      let s = [],
        n = e / 3
      for (let index = 0; index < e; index++) s.push((0.39894 * Math.exp((-0.5 * index * index) / (n * n))) / n)
      let o = s[0],
        l = [],
        d = []
      for (let p = 1; p < e; p += 2) {
        let B = s[p],
          N = p + 1 < e ? s[p + 1] : 0,
          u = B + N
        ;(l.push((p * B + (p + 1) * N) / u), d.push(u))
      }
      let colorTexture = /** @type {typeof j & ((value:null)=>GPU.TextureNode)} */ (j)(null),
        c = /** @type {typeof De & Pass.FloatArray} */ (De)(l),
        g = /** @type {typeof De & Pass.FloatArray} */ (De)(d),
        invSize = v(new Vector2()),
        direction = v(new Vector2(0.5, 0.5)),
        x = fe(),
        w = (/** @type {Pass.Vec2} */ p) => colorTexture.sample(p),
        y = /** @type {typeof import('three/tsl').Fn} */ (U)(() => {
          let p = w(x).rgb.mul(o).toVar()
          return (
            pe(
              {
                start: ge(0),
                end: ge(l.length),
                type: 'int',
                condition: '<',
              },
              ({ i: B }) => {
                let N = g.element(B),
                  u = direction.mul(invSize).mul(c.element(B)),
                  rgb = w(x.add(u)).rgb,
                  rgb2 = w(x.sub(u)).rgb
                p.addAssign(Dt(rgb, rgb2).mul(N))
              },
            ),
            V(p, 1)
          )
        }),
        T = /** @type {Pass.BlurMaterial} */ (new oe())
      return (
        (T.contextNode = contextNode),
        (T.fragmentNode = y()),
        (T.name = 'Bloom_separable'),
        (T.needsUpdate = !0),
        (T.colorTexture = colorTexture),
        (T.direction = direction),
        (T.invSize = invSize),
        T
      )
    }
  },
  Ee = /** @type {typeof U & ((body: (values:{factor:Pass.Float; radius:Pass.Float}) => Pass.Float, layout: Record<'factor'|'radius'|'return','float'>) => Pass.BlurKernel)} */ (U)(
    ({ factor, radius }) => {
      let e = M(1.2).sub(factor)
      return Te(factor, e, radius)
    },
    {
      factor: 'float',
      radius: 'float',
      return: 'float',
    },
  ),
  ms = (/** @type {Pass.Vec4} */ r, /** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ s) => new dt(Pe(r), t, e, s)
var ut = class extends /** @type {Pass.ColorPass} */ (_e) {
  static get type() {
    return 'FXAANode'
  }
  constructor(/** @type {GPU.TextureNode} */ textureNode) {
    ;(super('vec4'), (this.textureNode = textureNode), (this.updateBeforeType = we.FRAME), (this._invSize = v(new Vector2())))
  }
  /** @returns {undefined} */
  updateBefore() {
    let t = /** @type {THREE.Texture<{width:number; height:number}>} */ (this.textureNode.value)
    this._invSize.value.set(1 / t.image.width, 1 / t.image.height)
  }
  setup() {
    let t = /** @type {GPU.TextureNode & {bias(value:number):GPU.TextureNode}} */ (this.textureNode).bias(-100),
      e = /** @type {Pass.Vec2} */ (t.uvNode || fe()),
      s = M(6),
      n = M(8),
      o = /** @type {((values:number[])=> Pass.ArrayData<Pass.Float>) & typeof We} */ (We)([1, 1.5, 2, 2, 2, 4]),
      l = M(0.0312),
      d = M(0.063),
      a = M(1),
      c = /** @type {typeof import('three/tsl').Fn} */ (U)((/** @type {[Pass.Vec2]} */ [u]) => t.sample(u)),
      g = /** @type {typeof import('three/tsl').Fn} */ (U)((/** @type {[Pass.Vec2]} */ [u]) => ae(c(u).rgb, K(0.3, 0.59, 0.11))),
      m = /** @type {typeof import('three/tsl').Fn} */ (U)((/** @type {[Pass.Vec2,Pass.Vec2,Pass.Float,Pass.Float]} */ [u, i, h, S]) => {
        let _ = i.add(u.mul(J(h, S)))
        return g(_)
      }),
      f = (/** @type {Pass.Luminance} */ u) => {
        let i = W(l, d.mul(u.highest))
        return u.contrast.lessThan(i)
      },
      x = (/** @type {Pass.Vec2} */ u, /** @type {Pass.Vec2} */ i) => {
        let h = g(i),
          S = m(u, i, 0, -1),
          _ = m(u, i, 1, 0),
          b = m(u, i, 0, 1),
          C = m(u, i, -1, 0),
          O = m(u, i, 1, -1),
          P = m(u, i, -1, -1),
          L = m(u, i, 1, 1),
          X = m(u, i, -1, 1),
          highest = W(b, _, S, C, h),
          lowest = me(b, _, S, C, h),
          contrast = highest.sub(lowest)
        return {
          m: h,
          n: S,
          e: _,
          s: b,
          w: C,
          ne: O,
          nw: P,
          se: L,
          sw: X,
          highest,
          lowest,
          contrast,
        }
      },
      w = (/** @type {Pass.Luminance} */ u) => {
        let i = M(2).mul(u.s.add(u.e).add(u.n).add(u.w))
        ;((i = i.add(u.se.add(u.sw).add(u.ne).add(u.nw))),
          (i = i.mul(1 / 12)),
          (i = A(i.sub(u.m))),
          (i = Fe(i.div(W(u.contrast, 0)), 0, 1)))
        let h = He(0, 1, i)
        return h.mul(h).mul(a)
      },
      y = (/** @type {Pass.Vec2} */ position, /** @type {Pass.Luminance} */ i) => {
        let h = A(i.s.add(i.n).sub(i.m.mul(2)))
            .mul(2)
            .add(A(i.se.add(i.ne).sub(i.e.mul(2))).add(A(i.sw.add(i.nw).sub(i.w.mul(2))))),
          S = A(i.e.add(i.w).sub(i.m.mul(2)))
            .mul(2)
            .add(A(i.se.add(i.sw).sub(i.s.mul(2))).add(A(i.ne.add(i.nw).sub(i.n.mul(2))))),
          isHorizontal = h.greaterThanEqual(S),
          b = Ue(isHorizontal, i.s, i.e),
          C = Ue(isHorizontal, i.n, i.w),
          O = A(b.sub(i.m)),
          P = A(C.sub(i.m)),
          pixelStep = Ue(isHorizontal, position.y, position.x).toVar(),
          oppositeLuminance = M().toVar(),
          gradient = M().toVar()
        return (
          I(O.lessThan(P), () => {
            ;(pixelStep.assign(pixelStep.negate()), oppositeLuminance.assign(C), gradient.assign(P))
          }).Else(() => {
            ;(oppositeLuminance.assign(b), gradient.assign(O))
          }),
          {
            isHorizontal,
            pixelStep,
            oppositeLuminance,
            gradient,
          }
        )
      },
      T = (/** @type {Pass.Vec2} */ position, /** @type {Pass.Luminance} */ i, /** @type {Pass.Edge} */ h, /** @type {Pass.Vec2} */ position2) => {
        let position3 = position2.toVar(),
          b = J().toVar()
        I(h.isHorizontal, () => {
          ;(position3.y.addAssign(h.pixelStep.mul(0.5)), b.assign(J(position.x, 0)))
        }).Else(() => {
          ;(position3.x.addAssign(h.pixelStep.mul(0.5)), b.assign(J(0, position.y)))
        })
        let C = i.m.add(h.oppositeLuminance).mul(0.5),
          O = h.gradient.mul(0.25),
          position4 = position3.add(b.mul(o.element(0))).toVar(),
          L = g(position4).sub(C).toVar(),
          X = A(L).greaterThanEqual(O).toVar()
        ;(pe(
          {
            start: 1,
            end: s,
          },
          ({ i: H }) => {
            ;(I(X, () => {
              ot()
            }),
              position4.addAssign(b.mul(o.element(H))),
              L.assign(g(position4).sub(C)),
              X.assign(A(L).greaterThanEqual(O)))
          },
        ),
          I(X.not(), () => {
            position4.addAssign(b.mul(n))
          }))
        let z = position3.sub(b.mul(o.element(0))).toVar(),
          Q = g(z).sub(C).toVar(),
          D = A(Q).greaterThanEqual(O).toVar()
        ;(pe(
          {
            start: 1,
            end: s,
          },
          ({ i: H }) => {
            ;(I(D, () => {
              ot()
            }),
              z.subAssign(b.mul(o.element(H))),
              Q.assign(g(z).sub(C)),
              D.assign(A(Q).greaterThanEqual(O)))
          },
        ),
          I(D.not(), () => {
            z.subAssign(b.mul(n))
          }))
        let re = M().toVar(),
          k = M().toVar()
        I(h.isHorizontal, () => {
          ;(re.assign(position4.x.sub(position2.x)), k.assign(position2.x.sub(z.x)))
        }).Else(() => {
          ;(re.assign(position4.y.sub(position2.y)), k.assign(position2.y.sub(z.y)))
        })
        let ie = M().toVar(),
          G = kt().toVar()
        I(re.lessThanEqual(k), () => {
          ;(ie.assign(re), G.assign(L.greaterThanEqual(0)))
        }).Else(() => {
          ;(ie.assign(k), G.assign(Q.greaterThanEqual(0)))
        })
        let E = M().toVar()
        return (
          I(/** @type {typeof G & {equal(other:Pass.Flag):Pass.Flag}} */ (G).equal(i.m.sub(C).greaterThanEqual(0)), () => {
            E.assign(0)
          }).Else(() => {
            E.assign(M(0.5).sub(ie.div(re.add(k))))
          }),
          E
        )
      },
      p = /** @type {typeof import('three/tsl').Fn} */ (U)((/** @type {[Pass.Vec2,Pass.Vec2]} */ [u, i]) => {
        let h = x(i, u),
          position = J(u).toVar()
        return (
          I(f(h).not(), () => {
            let _ = w(h),
              b = y(i, h),
              C = T(i, h, b, u),
              O = W(_, C)
            I(b.isHorizontal, () => {
              position.y.addAssign(b.pixelStep.mul(O))
            }).Else(() => {
              position.x.addAssign(b.pixelStep.mul(O))
            })
          }),
          c(position)
        )
      })
    return /** @type {typeof import('three/tsl').Fn} */ (U)(() => p(e, this._invSize))()
  }
}
var ps = (/** @type {GPU.Node} */ r) => new ut($t(r))
var mt = new /** @type {Pass.Quad} */ (Me)(),
  vector24 = new Vector2(),
  Vs = [60, 300, 180, 240, 120, 0],
  js = [0, 0.5, 0.25, 0.75],
  /** @type {Pass.RenderState} */ pt,
  ft = class extends /** @type {Pass.ScalarPass} */ (_e) {
    static get type() {
      return 'GTAONode'
    }
    constructor(/** @type {GPU.TextureNode} */ depthNode, /** @type {GPU.TextureNode|null} */ normalNode, /** @type {THREE.PerspectiveCamera} */ _camera) {
      ;(super('float'),
        (this.depthNode = depthNode),
        (this.normalNode = normalNode),
        (this.resolutionScale = 1),
        (this.updateBeforeType = we.FRAME),
        (this._aoRenderTarget = new RenderTarget(1, 1, {
          depthBuffer: !1,
          format: Tt,
        })),
        (this._aoRenderTarget.texture.name = 'GTAONode.AO'),
        (this.radius = v(0.25)),
        (this.thickness = v(1)),
        (this.distanceExponent = v(1)),
        (this.distanceFallOff = v(1)),
        (this.scale = v(1)),
        (this.samples = v(16)),
        (this.useTemporalFiltering = !1),
        (this._resolution = v(new Vector2())),
        (this._noiseTexture = Es()),
        (this._noiseNode = j(this._noiseTexture)),
        (this._cameraProjectionMatrix = v(_camera.projectionMatrix)),
        (this._cameraProjectionMatrixInverse = v(_camera.projectionMatrixInverse)),
        (this._cameraNear = at('near', 'float', _camera)),
        (this._cameraFar = at('far', 'float', _camera)),
        (this._camera = _camera),
        (this._temporalDirection = v(0)),
        (this._temporalOffset = v(0)),
        (this._resolutionScale = v(0)),
        (this._ao = null),
        (this._currentSamples = -1),
        (this._sharedContext = null),
        (this._material = new oe()),
        (this._material.name = 'GTAO'),
        (this._textureNode = /** @type {typeof Ye & Pass.PassTexture} */ (Ye)(this, this._aoRenderTarget.texture)))
    }
    getTextureNode() {
      return this._textureNode
    }
    setSize(/** @type {number} */ t, /** @type {number} */ e) {
      ;((t = Math.round(this.resolutionScale * t)),
        (e = Math.round(this.resolutionScale * e)),
        (this._resolutionScale.value = this.resolutionScale),
        this._resolution.value.set(t, e),
        this._aoRenderTarget.setSize(t, e))
    }
    /** @param {Pass.RenderFrame} t @returns {undefined} */
    updateBefore(t) {
      let { renderer } = t
      if (((pt = ze.resetRendererState(renderer, pt)), this.useTemporalFiltering === !0)) {
        let frameId = t.frameId
        ;((this._temporalDirection.value = Vs[frameId % 6] / 360), (this._temporalOffset.value = js[frameId % 4]))
      } else ((this._temporalDirection.value = 0), (this._temporalOffset.value = 1))
      this.samples.value !== this._currentSamples &&
        ((this._currentSamples = this.samples.value),
        (this._material.contextNode = Ve(this._sharedContext)),
        (this._material.fragmentNode = /** @type {NonNullable<typeof this._ao>} */ (this._ao)()),
        (this._material.needsUpdate = !0))
      let drawingBufferSize = renderer.getDrawingBufferSize(vector24)
      ;(this.setSize(drawingBufferSize.width, drawingBufferSize.height),
        (mt.material = this._material),
        (mt.name = 'AO'),
        renderer.setClearColor(16777215, 1),
        renderer.setRenderTarget(this._aoRenderTarget),
        mt.render(renderer),
        ze.restoreRendererState(renderer, pt))
    }
    setup(/** @type {Pass.PassBuilder} */ graphics) {
      let position = fe(),
        s = (/** @type {Pass.Vec2} */ a) => nt(this.depthNode.sample(a).r, this._cameraNear, this._cameraFar),
        n = (/** @type {Pass.Vec2} */ a) => {
          let position2 = this.depthNode.gather().sample(a),
            g =
              graphics.renderer.reversedDepthBuffer === !0
                ? W(W(position2.x, position2.y), W(position2.z, position2.w))
                : me(me(position2.x, position2.y), me(position2.z, position2.w))
          return nt(g, this._cameraNear, this._cameraFar)
        },
        o = (/** @type {Pass.Vec2} */ a) => this._noiseNode.sample(a),
        l = (/** @type {Pass.Vec2} */ a) =>
          this.normalNode !== null
            ? this.normalNode.sample(a).rgb.normalize()
            : /** @type {typeof Jt & ((uv:Pass.Vec2,texture:THREE.Texture,matrix:GPU.Node<'mat4'>)=>Pass.Vec3)} */ (Jt)(a, this.depthNode.value, this._cameraProjectionMatrixInverse),
        d = /** @type {typeof U & ((body: (args:[Pass.Vec2,Pass.Vec2,Pass.Vec2]) => Pass.Flag, layout: Record<'uv'|'centerTexel'|'size','vec2'> & {return:'bool'})=>Pass.InBounds)} */ (U)(
          ([position2, position3, g]) => {
            let position4 = position2.mul(g).floor().toConst()
            return position2.x
              .greaterThan(0)
              .and(position2.x.lessThan(1))
              .and(position2.y.greaterThan(0))
              .and(position2.y.lessThan(1))
              .and(position4.x.notEqual(position3.x).or(position4.y.notEqual(position3.y)))
          },
          {
            uv: 'vec2',
            centerTexel: 'vec2',
            size: 'vec2',
            return: 'bool',
          },
        )
      return (
        (this._ao = /** @type {typeof import('three/tsl').Fn} */ (U)(() => {
          let a = this._resolutionScale.lessThan(1).select(n(position), s(position)).toConst()
          Qt(a).discard()
          let c = J(/** @type {typeof rt & Pass.SampleSize} */ (rt)(this.depthNode, 0)).toConst(),
            g = position.mul(c).floor().toConst(),
            m = Ge(position, a, this._cameraProjectionMatrixInverse).toConst(),
            f = l(position).toConst(),
            radius = this.radius,
            w = radius.reciprocal().toConst(),
            y = this._camera.isPerspectiveCamera === !0 ? st(m.xyz.negate()).toConst() : K(0, 0, 1).toConst(),
            T = this._cameraProjectionMatrix.mul(V(m, 1)).toConst(),
            p = /** @type {typeof rt & Pass.SampleSize} */ (rt)(this._noiseNode, 0),
            /** @type {Pass.Vec2} */ B = J(position.x, position.y.oneMinus())
          B = B.mul(this._resolution.div(p))
          let u = o(B).xyz.mul(2).sub(1),
            position2 = K(u.xy, 0).normalize(),
            h = K(position2.y.mul(-1), position2.x, 0),
            S = qt(position2, h, K(0, 0, 1)),
            _ = this.samples.value,
            b = _ < 30 ? 3 : 5,
            C = Math.ceil(_ / b),
            O = 1 / C,
            P = M(0).toVar(),
            L = this._temporalDirection.mul(0.02),
            X = Kt(Xe.add(this._temporalOffset)).add(Ht(position.add(L).mul(2).sub(1)))
          return (
            pe(
              {
                start: ge(0),
                end: ge(b),
                type: 'int',
                condition: '<',
              },
              ({ i: z }) => {
                let Q = M(z).div(b).mul(Rt).add(this._temporalDirection).toConst(),
                  D = S.mul(K(Re(Q), It(Q), 0)).toConst(),
                  re = this._cameraProjectionMatrix.mul(V(D, 0)).mul(radius).toConst(),
                  k = st(Le(D, y)).toConst(),
                  ie = Le(k, y).toConst(),
                  G = f.sub(k.mul(ae(f, k))).toConst(),
                  E = G.length().toConst(),
                  H = G.div(W(E, M(1e-4))).toConst(),
                  le = ae(H, ie).toConst(),
                  ce = Fe(ae(H, y), 0, 1).toConst(),
                  he = le.greaterThanEqual(0).select(M(1), M(-1)).mul(Ie(ce)).toConst(),
                  Ae = Le(H, k).toConst(),
                  Be = ae(y, Ae).toConst(),
                  position3 = J(Be, Be.negate()).toVar()
                ;/** @type {typeof pe & Pass.NamedLoop} */ (pe)(
                  {
                    end: ge(C),
                    type: 'int',
                    name: 'j',
                    condition: '<',
                  },
                  ({ j: R }) => {
                    let ee = M(R).add(1).add(X).mul(O).toConst(),
                      ye = ee.mul(ee),
                      Ce = re.mul(ye).toConst(),
                      Je = it(T.add(Ce)).toConst(),
                      bs = s(Je).toConst(),
                      Ke = Ge(Je, bs, this._cameraProjectionMatrixInverse).toConst().sub(m).toConst(),
                      xt = Ke.length().toConst(),
                      ws = ae(y, Ke).div(W(xt, M(1e-4))),
                      vt = me(xt.mul(w), 1),
                      _s = vt.mul(vt)
                    I(d(Je, g, c).and(A(Ke.z).lessThan(this.thickness)), () => {
                      position3.x.assign(Te(W(position3.x, ws), position3.x, _s))
                    })
                    let Ze = it(T.sub(Ce)).toConst(),
                      Ts = s(Ze).toConst(),
                      et = Ge(Ze, Ts, this._cameraProjectionMatrixInverse).toConst().sub(m).toConst(),
                      yt = et.length().toConst(),
                      Ss = ae(y, et).div(W(yt, M(1e-4))),
                      bt = me(yt.mul(w), 1),
                      Ms = bt.mul(bt)
                    I(d(Ze, g, c).and(A(et.z).lessThan(this.thickness)), () => {
                      position3.y.assign(Te(W(position3.y, Ss), position3.y, Ms))
                    })
                  },
                )
                let Ne = Ie(position3.y).toConst(),
                  Oe = Ie(position3.x).negate().toConst(),
                  q = Re(Ne.mul(2).sub(he)).negate().add(ce).add(Ne.mul(2).mul(le)),
                  ne = Re(Oe.mul(2).sub(he)).negate().add(ce).add(Oe.mul(2).mul(le)),
                  Y = q.add(ne).mul(0.25)
                P.addAssign(E.mul(Y))
              },
            ),
            P.assign(Fe(P.div(b), 0, 1)),
            P.assign(Lt(P, this.scale)),
            P
          )
        })),
        (this._sharedContext = graphics.getSharedContext()),
        (this._currentSamples = this.samples.value),
        (this._material.contextNode = Ve(graphics.getSharedContext())),
        (this._material.fragmentNode = /** @type {NonNullable<typeof this._ao>} */ (this._ao)()),
        (this._material.needsUpdate = !0),
        this._textureNode
      )
    }
    dispose() {
      ;(super.dispose(),
        this._aoRenderTarget.dispose(),
        this._noiseTexture.dispose(),
        this._material.dispose())
    }
  }
function Es(r = 5) {
  let t = Math.floor(r) % 2 === 0 ? Math.floor(r) + 1 : Math.floor(r),
    e = As(t),
    s = e.length,
    uint8Array = new Uint8Array(s * 4)
  for (let l = 0; l < s; ++l) {
    let d = e[l],
      angle = (2 * Math.PI * d) / s,
      position = new Vector3(Math.cos(angle), Math.sin(angle), 0).normalize()
    ;((uint8Array[l * 4] = (position.x * 0.5 + 0.5) * 255),
      (uint8Array[l * 4 + 1] = (position.y * 0.5 + 0.5) * 255),
      (uint8Array[l * 4 + 2] = 127),
      (uint8Array[l * 4 + 3] = 255))
  }
  let dataTexture = new DataTexture(uint8Array, t, t)
  return ((dataTexture.wrapS = tt), (dataTexture.wrapT = tt), (dataTexture.needsUpdate = !0), dataTexture)
}
function As(/** @type {number} */ r) {
  let t = Math.floor(r) % 2 === 0 ? Math.floor(r) + 1 : Math.floor(r),
    e = t * t,
    s = Array(e).fill(0),
    n = Math.floor(t / 2),
    o = t - 1
  for (let l = 1; l <= e;) {
    if (
      (n === -1 && o === t ? ((o = t - 2), (n = 0)) : (o === t && (o = 0), n < 0 && (n = t - 1)),
      s[n * t + o] !== 0)
    ) {
      ;((o -= 2), n++)
      continue
    } else s[n * t + o] = l++
    ;(o++, n--)
  }
  return s
}
var fs = (/** @type {GPU.TextureNode} */ r, /** @type {GPU.TextureNode|null} */ t, /** @type {THREE.PerspectiveCamera} */ e) => new ft(Pe(r), Pe(t), e)
/**
 * @param {Pass.Shader} r
 * @param {Pass.Shader} t
 * @param {Pass.SceneFields} [e]
 * @returns {Pass.SceneShader}
 */
function hs(r, t, e) {
  let s = e?.fields.map((field, /** @type {number} */ index) => `field${index}`) ?? [],
    n = s.map((d) => `, ${d}: vec4f`).join(''),
    o = [r, t]
  e && o.push(e.shader)
  /** @type {Pass.SceneShader} */
  let l = Z(
    `
fn resolveScene(
  st: vec2f, frame: texture_2d<f32>, filtered: sampler, depth: f32,
  mirror: texture_2d<f32>, history: texture_2d<f32>, occ: f32,
  inverseVP: mat4x4f, lastVP: mat4x4f, eye: vec3f, settings: vec4f, eclipse: vec4f, source: vec3f, flame: vec3f${n}
) -> vec4f {
  let ndc = vec4f(st * vec2f(2.,-2.) + vec2f(-1.,1.), depth, 1.);
  let world = inverseVP * ndc;
  let p = world.xyz / max(world.w, .00001);
  let dist = 1. / max(world.w, .00001);
  let size = vec2f(textureDimensions(frame));
  let xy = vec2i(st * size);
  let color = textureLoad(frame, xy, 0).rgb;
  let luma = dot(color, vec3f(.2126,.7152,.0722));
  // Red and blue attack tells can carry substantial energy at low luma.
  // Keep occlusion in the creases without dimming saturated spell cores.
  let energy = max(luma, .57 * max(color.r,max(color.g,color.b)));
  let weight = .84 * (1. - smoothstep(.24,1.35,energy));
  var result = color * mix(1.,clamp(occ,.36,1.),weight);
  ${
    e
      ? `let light = surfaceLight(p, dist, luma, ${s.join(', ')});
  result *= light.x;`
      : ''
  }
  if (settings.y > .5) {
    let film = surfaceReflection(mirror, filtered, st, p, eye, dist);
    // A reflected silhouette can darken the floor, but a warning painted
    // over it should keep its own light.
    result = result * (1. - film.a * (1. - smoothstep(1.,2.,energy))) + film.rgb;
  }
  if (settings.z > .5) {
    let offset = (st - eclipse.xy) * vec2f(size.x / size.y, 1.);
    let core = 1. - smoothstep(.90,1.25,length(offset) / max(.0001,eclipse.z));
    let clear = (1. - core * eclipse.w) * (1. - .86 * smoothstep(.16,1.35,luma));
    var mist = airScatter(p,eye,st * size,settings.w)${e ? ' * light.y' : ''};
    // Short, coloured scatter around the moving source. Terminating the
    // ray at the visible surface keeps bright strikes behind the caster.
    if (dot(flame,flame) > .0001) {
      let ray = p - eye;
      let h = clamp(dot(source-eye,ray)/max(.01,dot(ray,ray)),0.,1.);
      let v = eye + ray * h - source;
      mist += flame * (.011 * exp(-dot(v,v) * .62));
    }
    result += mist * clear;
  }
  if (settings.x > 0.) {
    let prior = lastVP * vec4f(p, 1.);
    let screen = prior.xy / max(.001, prior.w) * vec2f(.5,-.5) + .5;
    let prev = textureSampleLevel(history, filtered, screen, 0.);
    let gap = abs(prev.a - prior.w) / max(.1,prior.w);
    if (all(abs(screen - .5) < vec2f(.5))) {
      let end = vec2i(size) - 1;
      let a = textureLoad(frame, max(xy-vec2i(1,0), vec2i(0)), 0).rgb;
      let b = textureLoad(frame, min(xy+vec2i(1,0), end), 0).rgb;
      let c = textureLoad(frame, max(xy-vec2i(0,1), vec2i(0)), 0).rgb;
      let d = textureLoad(frame, min(xy+vec2i(0,1), end), 0).rgb;
      if (gap < .018) {
        let lo = min(min(a,b),min(c,d));
        let hi = max(max(a,b),max(c,d));
        let extent = .006 + .09 * abs(result);
        let old = clamp(prev.rgb, result + min(vec3f(0.),lo-color) - extent, result + max(vec3f(0.),hi-color) + extent);
        let react = length(prev.rgb - result) / (.22 + length(result));
        let blend = settings.x * (1. - smoothstep(.003,.018,gap)) / (1. + 2.8 * react);
        result = mix(result,old,blend);
      } else {
        // At a newly exposed silhouette the old pixel belongs to a different
        // surface. Use only this frame's neighbours, limiting HDR spill.
        let cross = .25 * (a + b + c + d);
        result += .26 * clamp(cross - color, -result, .36 + .5 * result);
      }
    }
  }
  return vec4f(result,dist);
}
`,
    o,
  )
  return e ? (...d) => l(...d, ...e.fields) : l
}
var Os = Z(`
fn surfaceReflection(image: texture_2d<f32>, s: sampler, st: vec2f, p: vec3f, eye: vec3f, dist: f32) -> vec4f {
  if (abs(p.y + .009) >= .001 + dist * .000045 || dist >= 30.) { return vec4f(0.); }
  let view = normalize(eye - p);
  let graze = pow(1.0 - abs(view.y), 3.);
  // Fade fine ripples as the grazing footprint spans a full wave. Keep
  // the broader wet patches fixed to the stone regardless of camera angle.
  let footprint = dist / (f32(textureDimensions(image).y) * max(.08, abs(view.y)));
  let fine = 1. - smoothstep(.024,.096,footprint);
  let ripple = fine * sin(p.z * 79. + p.x * 21.) * sin(p.x * 74. - p.z * 57.);
  let pool = smoothstep(-1.1, .7, sin(p.x * 2.8 + p.z) + sin(p.z * 3.6 - p.x * .7) + .28 * ripple);
  let offset = vec2f(.00068 * fine * sin(157. * p.x), .0016 * ripple);
  let center = vec2f(st.x, 1. - st.y) + offset;
  let spread = vec2f(.0007, .0035) * (1.65 - pool);
  let a = textureSampleLevel(image, s, center, 0.);
  let b = textureSampleLevel(image, s, center - spread, 0.);
  let c = textureSampleLevel(image, s, center + spread, 0.);
  let radiance = .46 * a + .27 * (b + c);
  let film = (.075 + .19 * pool + .21 * graze) * (.90 + .10 * ripple) * (1. - smoothstep(18.,30.,dist));
  return film * vec4f(radiance.rgb / (1. + .28 * radiance.rgb), .67 * saturate(radiance.a));
}
`),
  ks = Z(`
fn airScatter(p: vec3f, eye: vec3f, pixel: vec2f, t: f32) -> vec3f {
  let ray = p - eye;
  let dist = length(ray);
  let dir = ray / max(.001, dist);
  // Area under the near (1.6 to 6 m) and far (9 to 27 m) smooth fades.
  let stop = min(dist, 27.);
  let ramps = (stop - vec2f(1.6,9.)) / vec2f(4.4,18.);
  let u = saturate(ramps);
  let area = u * u * u * (1. - .5 * u) + max(ramps - 1., vec2f(0.));
  let travel = dot(area, vec2f(4.4,-18.));
  let mid = eye + dir * min(.5 * (stop + 1.6), 3.8 + .5 * travel);
  let moon = vec3f(-.412,.711,-.571);
  let direction = .5 + 1.35 * pow(max(dot(dir, moon), 0.), 3.);
  let cut = mid.xz - moon.xz * mid.y / moon.y;
  let slope = dir.xz - moon.xz * dir.y / moon.y;
  // First three harmonics of the barred opening centred at .4725 of
  // each period. sin(x)/x averages each cosine along the visible ray.
  let frequency = 6.2831853 * .175 * vec3f(1.,2.,3.);
  let phase = (cut.x - .31 * cut.y + 1.4 - .4725 / .175) * frequency;
  let span = max(vec3f(.0001), .5 * travel * abs(slope.x - .31 * slope.y) * frequency);
  let bands = cos(phase) * sin(span) / span;
  let shafts = max(0., .2103 + dot(vec3f(.3677,.2384,.0999), bands));
  let drift = sin(1.73 * cut.y + 2.34 * mid.y - .27 * t);
  let density = smoothstep(-1.,4.,mid.y) * (.77 + .1 * drift);
  return vec3f(.005,.012,.026) * direction * shafts * density * travel;
}
`),
  gs = hs(Os, ks)
var xs = [
    [1, -3],
    [-1, 3],
    [3, 1],
    [-3, -1],
    [-2, -3],
    [2, 3],
    [3, -2],
    [-3, 2],
  ],
  ht = (/** @type {THREE.RenderTargetOptions} */ r) =>
    new RenderTarget(1, 1, {
      type: be,
      ...r,
    })
/** @param {THREE.PerspectiveCamera} camera */
function qs(camera, /** @type {THREE.PerspectiveCamera} */ camera2, /** @type {number} */ e) {
  ;((camera2.coordinateSystem = camera.coordinateSystem),
    (camera2.near = camera.near),
    (camera2.far = camera.far),
    camera2.projectionMatrix.copy(camera.projectionMatrix),
    camera2.position.copy(camera.position),
    camera2.quaternion.copy(camera.quaternion),
    (camera2.position.y = 2 * e - camera.position.y))
  let quaternion = camera2.quaternion
  ;(quaternion.set(-quaternion.x, quaternion.y, -quaternion.z, quaternion.w),
    (camera2.projectionMatrix.elements[9] *= -1),
    camera2.projectionMatrixInverse.copy(camera2.projectionMatrix).invert(),
    camera2.updateMatrixWorld())
}
function Ds() {
  let vector3 = new Vector3(),
    quaternion = new Quaternion(),
    e = !1,
    s = 0,
    n = 0
  return {
    clear() {
      e = !1
    },
    advance(/** @type {THREE.PerspectiveCamera} */ o, /** @type {number} */ l, /** @type {number} */ d) {
      let a = l - s,
        c =
          e &&
          d > 0 &&
          d < 0.1 &&
          a >= 0 &&
          a < 0.12 &&
          vector3.distanceToSquared(o.position) < 1 &&
          quaternion.angleTo(o.quaternion) < 0.2
      return (
        (e = !0),
        vector3.copy(o.position),
        quaternion.copy(o.quaternion),
        (s = l),
        c ? xs[n++ % xs.length] : ((n = 0), null)
      )
    },
  }
}
/**
 * @param {THREE.Scene} t
 * @param {THREE.PerspectiveCamera} camera
 * @param {Pass.Reflections} s
 * @param {Pass.Impact} n
 * @param {Pass.Flags} o
 */
function _o(/** @type {BoundariesTypes.GpuRenderer} */ renderer, t, camera, s, n, o) {
  let l = ss(t, camera, n.illumination),
    d = s.finish ?? gs,
    a = new Vector2(),
    perspectiveCamera = new PerspectiveCamera(),
    g = () =>
      ht({
        depthTexture: new DepthTexture(1, 1, _t),
      }),
    renderer2 = g(),
    renderer3 = g(),
    x = [
      ht({
        depthBuffer: !1,
      }),
      ht({
        depthBuffer: !1,
      }),
    ],
    w = j(/** @type {THREE.DepthTexture} */ (renderer2.depthTexture)),
    y = j(renderer2.texture),
    T = j(renderer3.texture),
    p = Ds(),
    B = j(x[0].texture),
    N = j(x[1].texture),
    u = v(new Matrix4()),
    i = v(new Matrix4()),
    matrix4 = new Matrix4(),
    matrix42 = new Matrix4(),
    _ = v(new Vector4()),
    b = v(camera.position),
    { well, focus, light } = n.illumination,
    L = v(focus),
    X = v(light),
    renderer4 = fs(w, null, camera)
  ;((renderer4.resolutionScale = 0.5), (renderer4.samples.value = 12), (renderer4.radius.value = 0.46), (renderer4.scale.value = 1.34))
  let textureNode = renderer4.getTextureNode(),
    D = new oe()
  D.depthTest = D.depthWrite = !1
  let re = new Me(D),
    k = new es(renderer)
  k.outputColorTransform = !1
  let rgb = n.refract(N).rgb,
    G = 0,
    /** @type {App.CombatTier} */ E,
    /** @type {boolean} */ H,
    /** @type {boolean} */ le,
    /** @type {boolean} */ ce,
    /** @type {ReturnType<typeof ms> | null | undefined} */ ve,
    /** @type {ReturnType<typeof ps> | null | undefined} */ he
  function Ae() {
    ;(he?.textureNode.dispose(), ve?.dispose())
  }
  /** @param {App.CombatTier} q */
  function Be(q) {
    let ne = !E
    ;((E = q),
      p.clear(),
      (H = o.aa && E.fxaa),
      (le = o.reflections && E.shadow >= 1024),
      le || renderer3.setSize(1, 1),
      H || x[0].setSize(1, 1))
    let Y = !!(o.ao && E.shadow >= 1024)
    ce !== Y &&
      ((ce = Y),
      ce || renderer4.setSize(2, 2),
      (D.fragmentNode = d(fe(), y, je(y), w.r, T, B, ce ? textureNode.r : 1, i, u, b, _, well, L, X)),
      (D.needsUpdate = !0))
    let R = !!(E.bloom && o.bloom),
      ee = !!(!o.aa && E.fxaa)
    if (!ne && R === !!ve && ee === !!he) return
    ;(Ae(), (ve = R ? ms(N, 0.37, 0.34, 1.19) : null))
    let ye = ve ? rgb.add(/** @type {typeof ve & Pass.Vec4} */ (ve).rgb) : rgb,
      Ce = Ut(V(ye, 1), wt, St)
    ;((he = ee ? ps(Ce) : null), (k.outputNode = he ?? Ce), (k.needsUpdate = !0))
  }
  function se() {
    ;(qs(camera, perspectiveCamera, t.userData.groundOffset),
      renderer3.setSize(Math.ceil(a.x * 0.45), Math.ceil(a.y * 0.45)),
      renderer.setRenderTarget(renderer3))
    let clearAlpha = renderer.getClearAlpha()
    renderer.setClearAlpha(0)
    try {
      s.drawReflectedCast(perspectiveCamera)
    } finally {
      renderer.setClearAlpha(clearAlpha)
    }
  }
  /** @param {Pass.Frame} q */
  function Ne(q, /** @type {number} */ ne) {
    ;(renderer.getDrawingBufferSize(a),
      (renderer2.width !== a.x || renderer2.height !== a.y) && p.clear(),
      renderer2.setSize(a.x, a.y),
      H ? x[0].setSize(a.x, a.y) : (G = 0),
      x[1].setSize(a.x, a.y))
    let Y = H && p.advance(camera, q.clock, ne)
    camera.coordinateSystem !== renderer.coordinateSystem &&
      ((camera.coordinateSystem = renderer.coordinateSystem), camera.updateProjectionMatrix())
    let elements = camera.projectionMatrix.elements,
      element = elements[8],
      element2 = elements[9]
    Y &&
      ((elements[8] += Y[0] / (4 * a.x)),
      (elements[9] += Y[1] / (4 * a.y)),
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert())
    try {
      ;(renderer.setRenderTarget(renderer2),
        renderer.render(t, camera),
        le && se(),
        i.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse),
        Y && ((matrix4.elements[8] += elements[8] - element), (matrix4.elements[9] += elements[9] - element2), u.value.multiplyMatrices(matrix4, matrix42)),
        _.value.set(Y ? 0.82 : 0, le ? 1 : 0, o.fog && E.bloom ? 1 : 0, q.visualTime),
        (B.value = x[G].texture),
        (G = 1 - G),
        (N.value = x[G].texture),
        renderer.setRenderTarget(x[G]),
        re.render(renderer))
    } finally {
      ;(renderer.setRenderTarget(null),
        Y && ((elements[8] = element), (elements[9] = element2), camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()))
    }
    H && (matrix4.copy(camera.projectionMatrix), matrix42.copy(camera.matrixWorldInverse))
  }
  /**
   * @param {Pass.Frame} q
   * @param {boolean} R
   */
  function Oe(q, /** @type {number} */ ne, /** @type {boolean} */ Y, R) {
    if ((l.update(q, o.lighting, n, Y), R && H)) {
      p.clear()
      for (let index = 0; index < 4; index++) Ne(q, 1 / 60)
    } else Ne(q, ne)
    k.render()
  }
  return {
    configure: Be,
    render: Oe,
    reset: p.clear,
    /**
     * @param {keyof Pass.Flags} q
     * @param {boolean} ne
     */
    set(q, ne) {
      ;((o[q] = ne), E && Be(E))
    },
    dispose() {
      ;(l.dispose(), Ae())
      for (let q of [k, renderer4, D, renderer2, renderer3, ...x]) q.dispose()
    },
  }
}
var Rs = {
  aa: 'Temporal AA',
  lighting: 'Skill lighting',
  contacts: 'Contact shadows',
  ao: 'Ambient occlusion',
  reflections: 'Reflections',
  fog: 'Light shafts',
  bloom: 'Bloom',
  particles: 'Impact FX',
}
/**
 * @param {URLSearchParams} r
 * @returns {Pass.Flags}
 */
function So(r) {
  let set = new Set(r.get('off')?.split(','))
  return /** @type {Pass.Flags} */ (Object.fromEntries(Object.keys(Rs).map((e) => [e, !set.has(e)])))
}
/**
 * @param {(THREE.Object3D & {count?:number}) | undefined | null | false} r
 * @param {()=>void} t
 */
function Is(r, t) {
  if (!r || r.visible || r.count) return t()
  withWarmupVisibility([/** @type {typeof r & App.WarmNode} */ (r)], t)
}
/**
 * @param {App.WardenRenderOptions['library']} t
 * @param {ReturnType<App.WardenRenderOptions['body']>} e
 * @param {App.ForgeSkin & import('../animation/library.ts').Finish} bossFinish
 * @param {Pass.Warden} n
 * @param {boolean} o
 * @param {Promise<void>} l
 */
async function Eo(/** @type {THREE.Scene} */ r, t, e, bossFinish, n, o, l) {
  let d = await Promise.allSettled([Et(t, e, bossFinish, { standaloneBoss: true }), Pt(), e, l]),
    [a, c, g] = /** @type {Pass.CastParts} */ (d.map((i) => /** @type {Extract<typeof i, {status:'fulfilled'}>} */ (i).value))
  function m() {
    g?.dispose()
    for (let i of Object.values(a?.textures ?? {})) (i.albedo.dispose(), i.normal.dispose())
  }
  let f = d.find((i) => i.status === 'rejected')
  if (f) throw (a?.shell?.dispose(), m(), f.reason)
  let x = rs(bossFinish),
    w = n.kit.afterImages || n.reserve?.afterImages,
    y = v(0),
    /** @type {Float32Array} */ T,
    /** @type {ReturnType<typeof ns> | undefined} */ p,
    /** @type {ReturnType<typeof us>} */ B,
    N = At(r, {
      ...a,
      bossFinish,
      bossDeform: c(n, o),
      propModel: is(t.model, y),
      nodeMaterial(/** @type {string} */ i, h, { maps, mannequin, atlas, skinMap }) {
        return i === 'boss'
          ? ((T = /** @type {Float32Array} */ (h.image.data)), x.material(h, maps))
          : (i === 'echo' && w && (h.needsUpdate = !0), mannequin ? os(i, h, atlas, skinMap) : as(h, y, n))
      },
    }),
    u = w && r.getObjectByName('echo-batch-hero')
  return {
    /** @param {()=>void} i */
    prepare(i) {
      return Is(u, i)
    },
    /** @param {import("../animation/library.ts").Actor[]} i */
    update(i, /** @type {number} */ h, S = 1) {
      if ((N.update(i, h, S), !p)) {
        let objectByName = /** @type {THREE.Group} */ (r.getObjectByName('fighter-body'))
        ;((p = ns(objectByName, n.primary)),
          (B = us(r, objectByName,  /** @type {THREE.InstancedMesh} */ (r.getObjectByName('boss-batch-boss')), T,  /** @type {Pass.Feet} */ (a.meta.boss.bind), n)))
      }
      ;((y.value = n.visualTime), x.update(n.visualTime, S), p.update(n.hero))
    },
    /** @param {THREE.Vector4[]} i */
    sampleContacts(i) {
      B(i)
    },
    dispose() {
      ;(p?.dispose(), N.dispose(), m())
    },
  }
}
var Ls = Z(`
fn cinderField(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
  return textureSampleLevel(n, s, p / 256., 0.).r;
}`),
  vs = Z(
    `
fn cinderCloud(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
  let turn = mat2x2f(1.72,1.25,-1.25,1.72);
  let a = turn*p;
  let b = turn*a;
  return .53*cinderField(n,s,p)+.26*cinderField(n,s,a)+.14*cinderField(n,s,b)+.07*cinderField(n,s,turn*b);
}`,
    [Ls],
  ),
  Hs = Z(
    `
fn fracture(n: texture_2d<f32>, s: sampler, local: vec4f, params: vec4f, floorPoint: vec3f) -> vec4f {
  let p = local.xy;
  let r = length(p);
  let age = params.y;
  let width = local.z;
  let power = params.z;
  let kind = params.x;
  let inside = params.w;
  let aa = max(.002, .53*max(length(dpdx(p)),length(dpdy(p))));
  let border = 1.-smoothstep(12.4,12.65,length(floorPoint.xy));
  var cover = 1.-smoothstep(.72,1.,r/width);
  if (kind == 1.) { cover = (1.-smoothstep(.67,1.,abs(p.x)/width))*(1.-smoothstep(.94,1.,abs(p.y)/local.w)); }
  if (kind == 2.) { cover = smoothstep(inside-.028,inside+.085,r)*(1.-smoothstep(.95,1.,r/width)); }
  if (kind == 3.) { cover = (1.-smoothstep(.42,1.95,abs(r-inside)))*step(r,inside+.04); }
  if (border*cover < .001) { discard; }
  let uv = floorPoint.xy + vec2f(floorPoint.z * 69.);
  let chips = cinderField(n,s,uv * 19.);
  let wear = cinderCloud(n,s,uv * 3.2) - .5;
  let fleck = cinderField(n,s,uv * 8.6);
  var core = 0.;
  var front = 0.;
  var strength = 1.;
  var grid = p;
  if (kind == 0.) {
    let rim = r/width + .23*wear;
    core = 1.-smoothstep(.03,.24,rim);
    strength = 1.-smoothstep(.12,.96,rim);
    front = 1.-smoothstep(.015,.16,abs(rim-(.12+age*3.8)));
    grid *= 2.5/(.72+r*.8);
  } else if (kind == 1.) {
    let seam = abs(p.x+.53*(cinderField(n,s,vec2f(p.y*2.,floorPoint.z*79.))-.5)+.31*wear);
    core = 1.-smoothstep(.02,.21,seam);
    strength = 1.-smoothstep(.12,width,seam);
    grid *= vec2f(2.3,1.27);
  } else if (kind == 2.) {
    strength = .52+.44*cinderField(n,s,uv*1.4);
    core = 1.-smoothstep(.02,.44,abs(r-inside-.26+.27*wear));
    front = 1.-smoothstep(.03,.95,abs(r-inside-25.*age+.51*wear));
  } else {
    strength = 1.-smoothstep(.04,1.83,abs(r-inside));
    front = strength;
  }
  let cells = splitStone(grid + vec2f(floorPoint.z*31. + .045*(chips-.5)) + vec2f(.274*wear, .185*(fleck-.5)));
  let edge = cells.y-cells.x;
  let aperture = (.008+.077*strength)*(.32+fleck+.74*wear);
  let aaEdge = min(.28,aa*1.6);
  let split = 1.-smoothstep(aperture-aaEdge,aperture+aaEdge,edge);
  let bevel = 1.-smoothstep(aperture,aperture+.09+aaEdge,edge);
  let cut = max(split,core*(.64+.36*fleck));
  let heat = power*(.19 + .81*strength + .53*front)*(.58+wear*1.18+.4*chips);
  let fire = heat * select(exp(-1.73*age), .32, kind == 3.);
  var rock = vec3f(.008,.006,.009) + vec3f(.068,.049,.053)*(.5+wear)*chips;
  rock += vec3f(.12,.11,.105)*max(0.,bevel-split)*fleck;
  let molten = vec3f(1.65,.024,.002) + vec3f(2.1,.42,.014)*smoothstep(.57,1.21,fire);
  var color = mix(rock,vec3f(.006,.002,.003),cut);
  color += fire * (molten*cut + vec3f(.42,.042,.004)*(bevel+core+front*.7));
  let mask = max(cut,max(bevel*.74,strength*(.49+wear)+front*.46));
  let fade = 1.-smoothstep(1.,4.1,age);
  return vec4f(color,min(1.,mask)*cover*border*fade);
}

fn splitStone(grid: vec2f) -> vec2f {
  let cell = floor(grid);
  let uv = fract(grid);
  var best = vec2f(8.);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let o = vec2f(f32(x), f32(y));
      var h = fract((cell+o).xyx * vec3f(.1031,.103,.0973));
      h = h + vec3f(dot(h, h.yzx + vec3f(33.33)));
      let site = vec2f(.09) + .82 * fract((h.xx + h.yz)*h.zy);
      let delta = o + site - uv;
      let d = dot(delta,delta);
      best = vec2f(min(best.x,d),min(best.y,max(best.x,d)));
    }
  }
  return sqrt(best);
}
`,
    [vs],
  ),
  Us = Z(
    `
fn plume(n: texture_2d<f32>, s: sampler, flow: vec4f, params: vec4f) -> vec4f {
  let h = flow.y;
  let t = params.y;
  let wind = vec2f(37., 93.) * flow.z;
  let fire = params.x;
  let uv = flow.xy*vec2f(3.15,4.23) + wind - vec2f(.75, 2.3 + 7.6*fire)*t;
  let billow = cinderCloud(n,s,uv) - .5;
  let bend = cinderField(n,s,.71*uv + vec2f(billow)) - .5;
  let x = flow.x + (.47*bend + .83*billow)*(.47+h);
  let grain = cinderCloud(n,s,uv * vec2f(3.81,2.1) + vec2f(1.7*billow) + vec2f(t, -t*3.));
  let detail = 1.37*billow+.98*(grain-.5);
  var alpha: f32;
  var color: vec3f;
  if (fire > .5) {
    var tongue = 1.-abs(x)*1.37 - h*1.21 + detail*(.67+.74*h);
    tongue += .24*(cinderField(n,s,uv*vec2f(4.2,1.36)+vec2f(bend))-.5);
    let flame = smoothstep(-.05,.58,tongue);
    let core = smoothstep(.16,.97,tongue + .23*grain-.32*t);
    color = mix(vec3f(.31,.012,.003),vec3f(1.78,.112,.008),flame);
    color += vec3f(3.15,1.17,.105)*core*core;
    alpha = smoothstep(-.18,.15,tongue)*(.57+.41*flame);
  } else {
    let q = vec2f(x,1.82*h-.78);
    let density = 1. - dot(q,q)*1.52 + detail*1.13;
    let light = saturate(.45+1.23*billow+.46*h);
    color = mix(vec3f(.026,.019,.025),vec3f(.19,.144,.122),light);
    color += vec3f(1.62,.20,.018)*params.w*max(0.,1.-h*1.31)*(.51+.84*grain);
    alpha = smoothstep(.04,.87,density)*.67;
  }
  alpha *= (1.-smoothstep(.7,1.,abs(flow.x))) * (1.-smoothstep(.74,1.,h));
  alpha *= smoothstep(0.,.112,h+.042*detail)*flow.w*params.z;
  return vec4f(color, min(.94,alpha));
}
`,
    [vs],
  ),
  Ws = Z(`
fn toss(p: vec3f, center: vec4f, tumble: vec4f) -> vec3f {
  let seed = tumble.xy;
  let age = tumble.z;
  var chip = p;
  chip.y *= .56 + seed.x * .92;
  chip.z *= .54 + seed.y * .61;
  chip.x += chip.y * (seed.y - .5) * .54;
  if (tumble.w < 0.) { chip = p * vec3f(1.,1.99,1.21); }
  let xy = chip.xy * chipTurn(6.28*seed.y + age*(3.7+seed.x*9.));
  let xz = vec2f(xy.x,chip.z) * chipTurn(6.28*seed.x + age*(seed.y*16.-8.));
  return center.xyz + vec3f(xz.x,xy.y,xz.y)*center.w;
}

fn chipTurn(a: f32) -> mat2x2f {
  let c = cos(a);
  let s = sin(a);
  return mat2x2f(c,s,-s,c);
}
`),
  Xs = Z(`
fn hotBasalt(world: vec3f, p: vec3f, furnace: vec2f, visibility: f32, eye: vec3f, pixel: vec2f) -> vec4f {
  let normal = normalize(cross(dpdy(world), dpdx(world)));
  let threshold = fract(52.982 * fract(dot(floor(pixel), vec2f(.06711056,.00583715))));
  if (visibility < .995 && visibility < threshold) { discard; }
  let light = max(0., dot(normal, vec3f(-.41, .82, -.4)));
  let rim = 1. - max(0.,dot(normal, normalize(eye - world)));
  let hot = abs(furnace.x);
  var rock = vec3f(.012, .012, .019) + vec3f(.109,.134,.19) * light;
  rock *= .64 + .47 * furnace.y;
  rock += vec3f(.08,.096,.13) * rim * rim;
  rock += vec3f(.23,.038,.005) * hot * max(0., -normal.y);
  if (furnace.x < 0.) {
    let q = p * vec3f(1.,1.99,1.21) * 1.58 + vec3f(furnace.y*12.);
    let chips = crust(q*3.08);
    let edge = crust(q+vec3f(chips*.108));
    let lava = 1.-smoothstep(.004,.033+.16*chips,edge);
    rock *= .33 + 3.1*chips;
    rock += vec3f(1.19,.035,.002)*hot*(exp(-16.*edge)+.4*rim*rim+.19*exp(-50.*chips));
    rock += vec3f(3.1,.61,.035)*hot*hot*lava;
  } else {
    let grain = dot(p.xz,vec2f(8.,13.))+48.*furnace.y;
    let vein = .79+.081*sin(grain)+.035*sin(grain*3.);
    let cut = 1.-smoothstep(.013,.145,abs(vein-p.y));
    rock += vec3f(3.1,.33,.018)*hot*hot*cut*smoothstep(-.53,.65,cos(grain*.42));
  }
  return vec4f(rock,1.);
}

fn crust(p: vec3f) -> f32 {
  let point = p + .075*sin(6.1*p.yzx + sin(8.*p.zxy))+.031*sin(19.*p.zxy);
  let q = abs(fract(point)-vec3f(.5));
  let diagonal = dot(q,vec3f(1.))-.75;
  let face = select(q,vec3f(.5)-q,diagonal < 0.);
  return min(abs(diagonal)*.57735,min(face.x,min(face.y,face.z)));
}
`)
/**
 * @param {App.ForgeMesh} r
 * @param {Pass.Vec4} vertexNode
 * @param {Pass.Vec4} fragmentNode
 */
function gt(r, vertexNode, fragmentNode) {
  let { side, transparent, depthWrite, forceSinglePass } = r.material
  ;(r.material.dispose(),
    (r.material = Object.assign(new oe(), {
      name: r.name,
      side,
      transparent,
      depthWrite,
      forceSinglePass,
      fog: !1,
      vertexNode,
      fragmentNode,
    })))
}
/** @param {Pass.Emission['noise']} t */
function ys(/** @type {THREE.Scene} */ r, t) {
  let e = j(/** @type {THREE.Texture} */ (t.value)),
    s = (/** @type {Pass.Vec3} */ N) => Xt.mul(V(N, 1)),
    n = (/** @type {Pass.Vec4} */ N) => Wt.mul(N),
    o = Se('origin', 'vec4'),
    position = Se('shape', 'vec4'),
    d = Se('state', 'vec4'),
    position2 = Yt,
    position3 = position2.xy.mul(position.xy),
    position4 = o.xz.add(J(position.w, position.z.negate()).mul(position3.x)).add(position.zw.mul(position3.y))
  gt(
    /** @type {App.ForgeMesh} */ (r.getObjectByName('Ors \u2022 Cooling fractures')),
    n(s(K(position4.x, 0.003, position4.y))),
    Hs(e, je(e), xe(V(position3, position.xy)), d, xe(K(position4, o.w))),
  )
  let m = position2.y.mul(0.5).add(0.5),
    f = s(o.xyz.add(position.zyw.mul(m))),
    x = V(position2.x, m, o.w, f.z.negate().smoothstep(1.2, 4.7))
  gt(
    /** @type {App.ForgeMesh} */ (r.getObjectByName('Ors \u2022 Flame and ash')),
    n(f.add(V(position2.x.mul(position.x), 0, 0, 0))),
    Us(e, je(e), xe(x), d),
  )
  let w = Se('fragmentCenter', 'vec4'),
    y = Se('tumble', 'vec4'),
    T = Ws(position2, w, y),
    p = s(T),
    B = K(position2.x, y.w.lessThan(0).select(position2.y, position2.y.greaterThanEqual(0).select(1, 0)), position2.z)
  gt(
    /** @type {App.ForgeMesh} */ (r.getObjectByName('Ors \u2022 Basalt shards')),
    n(p),
    Xs(xe(T), xe(B), y.wx, xe(p.z.negate().smoothstep(0.9, 2.6)), Gt, Xe),
  )
}
/**
 * @param {App.LightReceiver} t
 * @param {App.HeroWeapons} e
 */
function Jo(/** @type {THREE.Object3D} */ r, t, e) {
  let s = e.primary === 'hammer' || e.alternate === 'hammer' ? ls(r, t) : null
  if (s && !e.alternate) return s
  /** @type {ReturnType<typeof ls>['illumination']} */
  let illumination = s?.illumination ?? {
      focus: new Vector3(),
      light: new Vector3(),
      well: v(new Vector4(0, 0, 0, 0)),
    },
    { focus, light } = illumination,
    /** @type {THREE.PointLight | undefined} */ d
  return {
    illumination,
    prepare: s?.prepare,
    fields: s?.fields,
    refract: s?.refract ?? ((/** @type {GPU.TextureNode} */ a, /** @type {Pass.Vec2 | undefined} */ c) => (c ? a.sample(c) : a)),
    /**
     * @param {GPU.WebGPURenderer} a
     * @param {Pass.Frame & {weapon?: App.Weapon}} c
     * @param {App.CombatTier} g
     * @param {boolean} m
     * @param {THREE.PerspectiveCamera} f
     */
    update(a, c, g, m, f, /** @type {boolean} */ x) {
      let w = c.weapon === 'hammer'
      if (!(s && (s.update(a, c, g, m && w, f, x), w))) {
        if (((d ??= /** @type {THREE.PointLight | undefined} */ (r.getObjectByName('Impact'))), light.setScalar(0), m && /** @type {number} */ (d?.intensity) > 0.001)) {
          focus.copy(/** @type {THREE.PointLight} */ (d).position)
          let { r: y, g: T, b: p } = /** @type {THREE.PointLight} */ (d).color
          light.set(y, T, p)
            .multiplyScalar(0.52 * /** @type {THREE.PointLight} */ (d).intensity)
            .clampLength(0, 3.5)
        }
        t.setLight(focus, light)
      }
    },
    reset() {
      ;(s?.reset(), light.setScalar(0), t.setLight(focus, light))
    },
    dispose() {
      s?.dispose()
    },
  }
}
/**
 * @param {Pass.Warden} t
 * @param {App.WardenRenderOptions['accents']} e
 * @param {App.WardenRenderOptions['weaponFX']} s
 * @param {boolean} n
 */
function Ko(/** @type {THREE.Scene} */ r, t, e, s, n,  /** @type {Pass.Emission} */ { impact, noise, impulse }) {
  let a = Gs(r, t, e, s, n, impact, {
    bossFX: (c) => Ft(t, c, noise, impulse),
  })
  return (ys(r, noise), a)
}
/**
 * @param {App.HeroWeapons} t
 * @param {App.WardenRenderOptions['accents']} e
 * @param {App.WardenRenderOptions['weaponFX']} s
 * @param {boolean} n
 * @param {Pass.Impact} o
 * @param {import('../effects/contracts.ts').Options} [l]
 */
function Gs(/** @type {THREE.Scene} */ r, t, e, s, n, o, l) {
  let d = t.primary === 'hammer' && !t.alternate ? null : cs,
    a = Ot(r, e, {
      weaponFX: s ?? ((/** @type {THREE.Object3D} */ c) => Ct(c, !1, null, n ? null : o.fields)),
      ...l,
    })
  return (
    $e(r, Qe, d),
    {
      ...a,
      /** @param {()=>void} c */
      prepare(c, g = !0) {
        ;(o.fields && (/** @type {NonNullable<ReturnType<typeof a.resolveWeapon>>} */ (a.resolveWeapon('hammer')).prepare(createWeaponTrail), $e(r, Qe, d)),
          (a.prepare ?? ((f) => f()))(() => {
            let objectByName = r.getObjectByName('Combat skills')
            if (!objectByName) return c()
            let visible = objectByName.visible
            objectByName.visible = !0
            try {
              let w = [
                ...objectByName.children,
                r.getObjectByName('Duskward \u2022 Combat light'),
                g && r.getObjectByName('Hammer particle trails'),
              ].filter(Boolean)
              withWarmupVisibility(/** @type {(App.WarmNode & THREE.Object3D)[]} */ (w), c)
            } finally {
              objectByName.visible = visible
            }
          }))
      },
      /**
       * @param {readonly import('../effects/contracts.ts').Frame[]} c
       * @param {readonly import('../effects/contracts.ts').Impact[]} g
       * @param {number} m
       * @param {THREE.PerspectiveCamera} f
       * @param {number} [x]
       * @param {readonly import('../effects/contracts.ts').Field[]} [w]
       */
      update(c, g, m, f, x, w) {
        ;(a.update(c, g, m, f, x, w), $e(r, Qe, d))
      },
      reset() {
        ;(a.reset(), o.reset())
      },
    }
  )
}
/**
 * @param {Pass.Startup} startup
 * @param {Pass.Compile | null} l
 */
function er({ renderer, device, pipeline, impact, reduced, flags }, l) {
  let d = !reduced && flags.particles,
    a = d ? impact.prepare?.(renderer) : null
  return (
    a?.catch(() => {}),
    {
      /**
       * @param {Pass.Frame} c
       * @param {number} g
       */
      render(c, g) {
        if (!l) return pipeline.render(c, g, !reduced, !1)
        ;(l(() => pipeline.render(c, g, !reduced, !1), d), (l = null), flags.aa && pipeline.render(c, 0, !reduced, !1))
      },
      async prepare() {
        ;(await a, await device.queue.onSubmittedWorkDone(), pipeline.reset())
      },
    }
  )
}
export { hs as a, zs as b, _o as c, So as d, Is as e, Eo as f, Jo as g, Ko as h, Gs as i, er as j }
