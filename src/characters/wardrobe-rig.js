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
import { a as qe } from '../rendering/visibility.js'
import { k as Ot } from '../effects/particles.js'
import { f as Et, h as At } from '../animation/skeleton.js'
import { createWeaponTrail } from '../effects/weapon-trails.js'
import { a as Ct } from '../skills/projectiles.js'
import { E as Vt } from '../effects/brush-strokes.js'
import {
  Fd as Bt,
  Gc as $,
  Hc as Mt,
  Ic as F,
  Jb as St,
  Ka as Tt,
  Mc as ke,
  Nc as de,
  Qc as ue,
  _ as wt,
  ia as tt,
  qd as zt,
  se as Nt,
  ya as _t,
  za as be,
} from '../vendor/three-webgl.js'
function ds(r, t, e, s) {
  let { position: n, paletteIndex: o, skinIndex: l } = r.attributes,
    d = o ?? l,
    a = new F(),
    c = [],
    g = 1 / 0,
    m = 1 / 0
  for (let f = 0; f < n.count; f++) {
    let x = d.getX(f)
    if (x !== t && x !== e) continue
    ;(a.fromBufferAttribute(n, f), s && a.applyMatrix4(s))
    let w = a.y + a.z * 0.22,
      y = a.y - a.z * 0.22
    ;(w < g && ((c[0] = f), (g = w)), y < m && ((c[1] = f), (m = y)))
  }
  return c
}
function zs(r) {
  let t = []
  r.traverse((s) => {
    if (!s.isSkinnedMesh || s.material.userData.kind !== 'outfit') return
    let n = s.skeleton.bones
    for (let o of ['l', 'r']) {
      let l = n.findIndex((a) => a.name === 'foot_' + o),
        d = n.findIndex((a) => a.name === 'ball_' + o)
      if (!(l < 0))
        for (let a of ds(s.geometry, l, d, s.bindMatrix))
          t.push({
            mesh: s,
            index: a,
          })
    }
  })
  let e = new F()
  return function (n, o) {
    r.updateMatrixWorld(!0)
    for (let l = 0; l < 4; l++) {
      let d = t[l]
      if (!d || !r.visible) {
        n[l].setScalar(0)
        continue
      }
      let { mesh: a, index: c } = d
      ;(a.getVertexPosition(c, e).applyMatrix4(a.matrixWorld), lt(n[l], e, o, 0.4))
    }
  }
}
function us(r, t, e, s, n, o) {
  let l = zs(t),
    d = [n.foot_l, n.foot_r].flatMap(([T]) => ds(e.geometry, T, T)),
    { position: a, paletteIndex: c, paletteWeight: g } = e.geometry.attributes,
    m = new ue(),
    f = new ue(),
    x = new F(),
    w = new F(),
    y = o.primary === 'hammer' ? ts(r) : null
  return function (p) {
    let B = r.userData.groundOffset ?? 0
    ;(l(p, B), y ? y(p, B) : (p[4].setScalar(0), p[5].setScalar(0)), e.getMatrixAt(0, m))
    for (let N = 0; N < d.length; N++) {
      let u = d[N]
      x.setScalar(0)
      for (let i = 0; i < 4; i++) {
        let h = g.getComponent(u, i)
        h &&
          (Vt(f, s, c.getComponent(u, i) * 12),
          x.addScaledVector(w.fromBufferAttribute(a, u).applyMatrix4(f), h))
      }
      lt(p[6 + N], x.applyMatrix4(m), B, 0.48)
    }
  }
}
var te = new Me(),
  Bs = new $(),
  Ns = new $(1, 0),
  Cs = new $(0, 1),
  ct,
  Ps = U(({ input: r, threshold: t, smoothWidth: e }) => {
    let s = Zt(r.rgb),
      n = He(t, t.add(e), s)
    return Te(V(0), r, n)
  }),
  dt = class extends _e {
    static get type() {
      return 'BloomNode'
    }
    constructor(t, e = 1, s = 0, n = 0) {
      ;(super('vec4'),
        (this.inputNode = t),
        (this.strength = e.isNode ? e : v(e)),
        (this.radius = s.isNode ? s : v(s)),
        (this.threshold = n.isNode ? n : v(n)),
        (this.smoothWidth = v(0.01)),
        (this.bloomTintColors = [
          new F(1, 1, 1),
          new F(1, 1, 1),
          new F(1, 1, 1),
          new F(1, 1, 1),
          new F(1, 1, 1),
        ]),
        (this._resolutionScale = 0.5),
        (this.highPassFn = Ps),
        (this._renderTargetsHorizontal = []),
        (this._renderTargetsVertical = []),
        (this._nMips = 5),
        (this._renderTargetBright = new de(1, 1, {
          depthBuffer: !1,
          type: be,
        })),
        (this._renderTargetBright.texture.name = 'UnrealBloomPass.bright'),
        (this._renderTargetBright.texture.generateMipmaps = !1))
      for (let o = 0; o < this._nMips; o++) {
        let l = new de(1, 1, {
          depthBuffer: !1,
          type: be,
        })
        ;((l.texture.name = 'UnrealBloomPass.h' + o),
          (l.texture.generateMipmaps = !1),
          this._renderTargetsHorizontal.push(l))
        let d = new de(1, 1, {
          depthBuffer: !1,
          type: be,
        })
        ;((d.texture.name = 'UnrealBloomPass.v' + o),
          (d.texture.generateMipmaps = !1),
          this._renderTargetsVertical.push(d))
      }
      ;((this._compositeMaterial = null),
        (this._highPassFilterMaterial = null),
        (this._separableBlurMaterials = []),
        (this._textureNodeBright = j(this._renderTargetBright.texture)),
        (this._textureNodeBlur0 = j(this._renderTargetsVertical[0].texture)),
        (this._textureNodeBlur1 = j(this._renderTargetsVertical[1].texture)),
        (this._textureNodeBlur2 = j(this._renderTargetsVertical[2].texture)),
        (this._textureNodeBlur3 = j(this._renderTargetsVertical[3].texture)),
        (this._textureNodeBlur4 = j(this._renderTargetsVertical[4].texture)),
        (this._textureOutput = Ye(this, this._renderTargetsHorizontal[0].texture)),
        (this.updateBeforeType = we.FRAME))
    }
    getTextureNode() {
      return this._textureOutput
    }
    setResolutionScale(t) {
      return ((this._resolutionScale = t), this)
    }
    getResolutionScale() {
      return this._resolutionScale
    }
    setSize(t, e) {
      let s = Math.floor(t * this._resolutionScale),
        n = Math.floor(e * this._resolutionScale)
      this._renderTargetBright.setSize(s, n)
      for (let o = 0; o < this._nMips; o++)
        (this._renderTargetsHorizontal[o].setSize(s, n),
          this._renderTargetsVertical[o].setSize(s, n),
          this._separableBlurMaterials[o].invSize.value.set(1 / s, 1 / n),
          (s = Math.floor(s / 2)),
          (n = Math.floor(n / 2)))
    }
    updateBefore(t) {
      let { renderer: e } = t
      ct = ze.resetRendererState(e, ct)
      let s = e.getDrawingBufferSize(Bs)
      ;(this.setSize(s.width, s.height),
        e.setRenderTarget(this._renderTargetBright),
        (te.material = this._highPassFilterMaterial),
        (te.name = 'Bloom [ High Pass ]'),
        te.render(e))
      let n = this._renderTargetBright
      for (let o = 0; o < this._nMips; o++)
        ((te.material = this._separableBlurMaterials[o]),
          (this._separableBlurMaterials[o].colorTexture.value = n.texture),
          (this._separableBlurMaterials[o].direction.value = Ns),
          e.setRenderTarget(this._renderTargetsHorizontal[o]),
          (te.name = `Bloom [ Blur Horizontal - ${o} ]`),
          te.render(e),
          (this._separableBlurMaterials[o].colorTexture.value = this._renderTargetsHorizontal[o].texture),
          (this._separableBlurMaterials[o].direction.value = Cs),
          e.setRenderTarget(this._renderTargetsVertical[o]),
          (te.name = `Bloom [ Blur Vertical - ${o} ]`),
          te.render(e),
          (n = this._renderTargetsVertical[o]))
      ;(e.setRenderTarget(this._renderTargetsHorizontal[0]),
        (te.material = this._compositeMaterial),
        (te.name = 'Bloom [ Composite ]'),
        te.render(e),
        ze.restoreRendererState(e, ct))
    }
    setup(t) {
      let e = Ve(t.getSharedContext())
      ;((this._highPassFilterMaterial = this._highPassFilterMaterial || new oe()),
        (this._highPassFilterMaterial.contextNode = e),
        (this._highPassFilterMaterial.fragmentNode = this.highPassFn({
          input: this.inputNode,
          threshold: this.threshold,
          smoothWidth: this.smoothWidth,
        })),
        (this._highPassFilterMaterial.name = 'Bloom_highPass'),
        (this._highPassFilterMaterial.needsUpdate = !0))
      let s = [6, 10, 14, 18, 22]
      for (let d = 0; d < this._nMips; d++)
        this._separableBlurMaterials.push(this._getSeparableBlurMaterial(e, s[d]))
      let n = De([1, 0.8, 0.6, 0.4, 0.2]),
        o = We(this.bloomTintColors),
        l = U(() => {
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
        (this._compositeMaterial.contextNode = e),
        (this._compositeMaterial.fragmentNode = l()),
        (this._compositeMaterial.name = 'Bloom_comp'),
        (this._compositeMaterial.needsUpdate = !0),
        this._textureOutput
      )
    }
    dispose() {
      super.dispose()
      for (let t = 0; t < this._renderTargetsHorizontal.length; t++)
        this._renderTargetsHorizontal[t].dispose()
      for (let t = 0; t < this._renderTargetsVertical.length; t++) this._renderTargetsVertical[t].dispose()
      ;(this._renderTargetBright.dispose(),
        this._highPassFilterMaterial !== null && this._highPassFilterMaterial.dispose(),
        this._compositeMaterial !== null && this._compositeMaterial.dispose())
      for (let t = 0; t < this._separableBlurMaterials.length; t++) this._separableBlurMaterials[t].dispose()
    }
    _getSeparableBlurMaterial(t, e) {
      let s = [],
        n = e / 3
      for (let p = 0; p < e; p++) s.push((0.39894 * Math.exp((-0.5 * p * p) / (n * n))) / n)
      let o = s[0],
        l = [],
        d = []
      for (let p = 1; p < e; p += 2) {
        let B = s[p],
          N = p + 1 < e ? s[p + 1] : 0,
          u = B + N
        ;(l.push((p * B + (p + 1) * N) / u), d.push(u))
      }
      let a = j(null),
        c = De(l),
        g = De(d),
        m = v(new $()),
        f = v(new $(0.5, 0.5)),
        x = fe(),
        w = (p) => a.sample(p),
        y = U(() => {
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
                  u = f.mul(m).mul(c.element(B)),
                  i = w(x.add(u)).rgb,
                  h = w(x.sub(u)).rgb
                p.addAssign(Dt(i, h).mul(N))
              },
            ),
            V(p, 1)
          )
        }),
        T = new oe()
      return (
        (T.contextNode = t),
        (T.fragmentNode = y()),
        (T.name = 'Bloom_separable'),
        (T.needsUpdate = !0),
        (T.colorTexture = a),
        (T.direction = f),
        (T.invSize = m),
        T
      )
    }
  },
  Ee = U(
    ({ factor: r, radius: t }) => {
      let e = M(1.2).sub(r)
      return Te(r, e, t)
    },
    {
      factor: 'float',
      radius: 'float',
      return: 'float',
    },
  ),
  ms = (r, t, e, s) => new dt(Pe(r), t, e, s)
var ut = class extends _e {
  static get type() {
    return 'FXAANode'
  }
  constructor(t) {
    ;(super('vec4'), (this.textureNode = t), (this.updateBeforeType = we.FRAME), (this._invSize = v(new $())))
  }
  updateBefore() {
    let t = this.textureNode.value
    this._invSize.value.set(1 / t.image.width, 1 / t.image.height)
  }
  setup() {
    let t = this.textureNode.bias(-100),
      e = t.uvNode || fe(),
      s = M(6),
      n = M(8),
      o = We([1, 1.5, 2, 2, 2, 4]),
      l = M(0.0312),
      d = M(0.063),
      a = M(1),
      c = U(([u]) => t.sample(u)),
      g = U(([u]) => ae(c(u).rgb, K(0.3, 0.59, 0.11))),
      m = U(([u, i, h, S]) => {
        let _ = i.add(u.mul(J(h, S)))
        return g(_)
      }),
      f = (u) => {
        let i = W(l, d.mul(u.highest))
        return u.contrast.lessThan(i)
      },
      x = (u, i) => {
        let h = g(i),
          S = m(u, i, 0, -1),
          _ = m(u, i, 1, 0),
          b = m(u, i, 0, 1),
          C = m(u, i, -1, 0),
          O = m(u, i, 1, -1),
          P = m(u, i, -1, -1),
          L = m(u, i, 1, 1),
          X = m(u, i, -1, 1),
          z = W(b, _, S, C, h),
          Q = me(b, _, S, C, h),
          D = z.sub(Q)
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
          highest: z,
          lowest: Q,
          contrast: D,
        }
      },
      w = (u) => {
        let i = M(2).mul(u.s.add(u.e).add(u.n).add(u.w))
        ;((i = i.add(u.se.add(u.sw).add(u.ne).add(u.nw))),
          (i = i.mul(1 / 12)),
          (i = A(i.sub(u.m))),
          (i = Fe(i.div(W(u.contrast, 0)), 0, 1)))
        let h = He(0, 1, i)
        return h.mul(h).mul(a)
      },
      y = (u, i) => {
        let h = A(i.s.add(i.n).sub(i.m.mul(2)))
            .mul(2)
            .add(A(i.se.add(i.ne).sub(i.e.mul(2))).add(A(i.sw.add(i.nw).sub(i.w.mul(2))))),
          S = A(i.e.add(i.w).sub(i.m.mul(2)))
            .mul(2)
            .add(A(i.se.add(i.sw).sub(i.s.mul(2))).add(A(i.ne.add(i.nw).sub(i.n.mul(2))))),
          _ = h.greaterThanEqual(S),
          b = Ue(_, i.s, i.e),
          C = Ue(_, i.n, i.w),
          O = A(b.sub(i.m)),
          P = A(C.sub(i.m)),
          L = Ue(_, u.y, u.x).toVar(),
          X = M().toVar(),
          z = M().toVar()
        return (
          I(O.lessThan(P), () => {
            ;(L.assign(L.negate()), X.assign(C), z.assign(P))
          }).Else(() => {
            ;(X.assign(b), z.assign(O))
          }),
          {
            isHorizontal: _,
            pixelStep: L,
            oppositeLuminance: X,
            gradient: z,
          }
        )
      },
      T = (u, i, h, S) => {
        let _ = S.toVar(),
          b = J().toVar()
        I(h.isHorizontal, () => {
          ;(_.y.addAssign(h.pixelStep.mul(0.5)), b.assign(J(u.x, 0)))
        }).Else(() => {
          ;(_.x.addAssign(h.pixelStep.mul(0.5)), b.assign(J(0, u.y)))
        })
        let C = i.m.add(h.oppositeLuminance).mul(0.5),
          O = h.gradient.mul(0.25),
          P = _.add(b.mul(o.element(0))).toVar(),
          L = g(P).sub(C).toVar(),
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
              P.addAssign(b.mul(o.element(H))),
              L.assign(g(P).sub(C)),
              X.assign(A(L).greaterThanEqual(O)))
          },
        ),
          I(X.not(), () => {
            P.addAssign(b.mul(n))
          }))
        let z = _.sub(b.mul(o.element(0))).toVar(),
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
          ;(re.assign(P.x.sub(S.x)), k.assign(S.x.sub(z.x)))
        }).Else(() => {
          ;(re.assign(P.y.sub(S.y)), k.assign(S.y.sub(z.y)))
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
          I(G.equal(i.m.sub(C).greaterThanEqual(0)), () => {
            E.assign(0)
          }).Else(() => {
            E.assign(M(0.5).sub(ie.div(re.add(k))))
          }),
          E
        )
      },
      p = U(([u, i]) => {
        let h = x(i, u),
          S = J(u).toVar()
        return (
          I(f(h).not(), () => {
            let _ = w(h),
              b = y(i, h),
              C = T(i, h, b, u),
              O = W(_, C)
            I(b.isHorizontal, () => {
              S.y.addAssign(b.pixelStep.mul(O))
            }).Else(() => {
              S.x.addAssign(b.pixelStep.mul(O))
            })
          }),
          c(S)
        )
      })
    return U(() => p(e, this._invSize))()
  }
}
var ps = (r) => new ut($t(r))
var mt = new Me(),
  Fs = new $(),
  Vs = [60, 300, 180, 240, 120, 0],
  js = [0, 0.5, 0.25, 0.75],
  pt,
  ft = class extends _e {
    static get type() {
      return 'GTAONode'
    }
    constructor(t, e, s) {
      ;(super('float'),
        (this.depthNode = t),
        (this.normalNode = e),
        (this.resolutionScale = 1),
        (this.updateBeforeType = we.FRAME),
        (this._aoRenderTarget = new de(1, 1, {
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
        (this._resolution = v(new $())),
        (this._noiseTexture = Es()),
        (this._noiseNode = j(this._noiseTexture)),
        (this._cameraProjectionMatrix = v(s.projectionMatrix)),
        (this._cameraProjectionMatrixInverse = v(s.projectionMatrixInverse)),
        (this._cameraNear = at('near', 'float', s)),
        (this._cameraFar = at('far', 'float', s)),
        (this._camera = s),
        (this._temporalDirection = v(0)),
        (this._temporalOffset = v(0)),
        (this._resolutionScale = v(0)),
        (this._ao = null),
        (this._currentSamples = -1),
        (this._sharedContext = null),
        (this._material = new oe()),
        (this._material.name = 'GTAO'),
        (this._textureNode = Ye(this, this._aoRenderTarget.texture)))
    }
    getTextureNode() {
      return this._textureNode
    }
    setSize(t, e) {
      ;((t = Math.round(this.resolutionScale * t)),
        (e = Math.round(this.resolutionScale * e)),
        (this._resolutionScale.value = this.resolutionScale),
        this._resolution.value.set(t, e),
        this._aoRenderTarget.setSize(t, e))
    }
    updateBefore(t) {
      let { renderer: e } = t
      if (((pt = ze.resetRendererState(e, pt)), this.useTemporalFiltering === !0)) {
        let n = t.frameId
        ;((this._temporalDirection.value = Vs[n % 6] / 360), (this._temporalOffset.value = js[n % 4]))
      } else ((this._temporalDirection.value = 0), (this._temporalOffset.value = 1))
      this.samples.value !== this._currentSamples &&
        ((this._currentSamples = this.samples.value),
        (this._material.contextNode = Ve(this._sharedContext)),
        (this._material.fragmentNode = this._ao()),
        (this._material.needsUpdate = !0))
      let s = e.getDrawingBufferSize(Fs)
      ;(this.setSize(s.width, s.height),
        (mt.material = this._material),
        (mt.name = 'AO'),
        e.setClearColor(16777215, 1),
        e.setRenderTarget(this._aoRenderTarget),
        mt.render(e),
        ze.restoreRendererState(e, pt))
    }
    setup(t) {
      let e = fe(),
        s = (a) => nt(this.depthNode.sample(a).r, this._cameraNear, this._cameraFar),
        n = (a) => {
          let c = this.depthNode.gather().sample(a),
            g =
              t.renderer.reversedDepthBuffer === !0
                ? W(W(c.x, c.y), W(c.z, c.w))
                : me(me(c.x, c.y), me(c.z, c.w))
          return nt(g, this._cameraNear, this._cameraFar)
        },
        o = (a) => this._noiseNode.sample(a),
        l = (a) =>
          this.normalNode !== null
            ? this.normalNode.sample(a).rgb.normalize()
            : Jt(a, this.depthNode.value, this._cameraProjectionMatrixInverse),
        d = U(
          ([a, c, g]) => {
            let m = a.mul(g).floor().toConst()
            return a.x
              .greaterThan(0)
              .and(a.x.lessThan(1))
              .and(a.y.greaterThan(0))
              .and(a.y.lessThan(1))
              .and(m.x.notEqual(c.x).or(m.y.notEqual(c.y)))
          },
          {
            uv: 'vec2',
            centerTexel: 'vec2',
            size: 'vec2',
            return: 'bool',
          },
        )
      return (
        (this._ao = U(() => {
          let a = this._resolutionScale.lessThan(1).select(n(e), s(e)).toConst()
          Qt(a).discard()
          let c = J(rt(this.depthNode, 0)).toConst(),
            g = e.mul(c).floor().toConst(),
            m = Ge(e, a, this._cameraProjectionMatrixInverse).toConst(),
            f = l(e).toConst(),
            x = this.radius,
            w = x.reciprocal().toConst(),
            y = this._camera.isPerspectiveCamera === !0 ? st(m.xyz.negate()).toConst() : K(0, 0, 1).toConst(),
            T = this._cameraProjectionMatrix.mul(V(m, 1)).toConst(),
            p = rt(this._noiseNode, 0),
            B = J(e.x, e.y.oneMinus())
          B = B.mul(this._resolution.div(p))
          let u = o(B).xyz.mul(2).sub(1),
            i = K(u.xy, 0).normalize(),
            h = K(i.y.mul(-1), i.x, 0),
            S = qt(i, h, K(0, 0, 1)),
            _ = this.samples.value,
            b = _ < 30 ? 3 : 5,
            C = Math.ceil(_ / b),
            O = 1 / C,
            P = M(0).toVar(),
            L = this._temporalDirection.mul(0.02),
            X = Kt(Xe.add(this._temporalOffset)).add(Ht(e.add(L).mul(2).sub(1)))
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
                  re = this._cameraProjectionMatrix.mul(V(D, 0)).mul(x).toConst(),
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
                  se = J(Be, Be.negate()).toVar()
                pe(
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
                      se.x.assign(Te(W(se.x, ws), se.x, _s))
                    })
                    let Ze = it(T.sub(Ce)).toConst(),
                      Ts = s(Ze).toConst(),
                      et = Ge(Ze, Ts, this._cameraProjectionMatrixInverse).toConst().sub(m).toConst(),
                      yt = et.length().toConst(),
                      Ss = ae(y, et).div(W(yt, M(1e-4))),
                      bt = me(yt.mul(w), 1),
                      Ms = bt.mul(bt)
                    I(d(Ze, g, c).and(A(et.z).lessThan(this.thickness)), () => {
                      se.y.assign(Te(W(se.y, Ss), se.y, Ms))
                    })
                  },
                )
                let Ne = Ie(se.y).toConst(),
                  Oe = Ie(se.x).negate().toConst(),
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
        (this._sharedContext = t.getSharedContext()),
        (this._currentSamples = this.samples.value),
        (this._material.contextNode = Ve(t.getSharedContext())),
        (this._material.fragmentNode = this._ao()),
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
    n = new Uint8Array(s * 4)
  for (let l = 0; l < s; ++l) {
    let d = e[l],
      a = (2 * Math.PI * d) / s,
      c = new F(Math.cos(a), Math.sin(a), 0).normalize()
    ;((n[l * 4] = (c.x * 0.5 + 0.5) * 255),
      (n[l * 4 + 1] = (c.y * 0.5 + 0.5) * 255),
      (n[l * 4 + 2] = 127),
      (n[l * 4 + 3] = 255))
  }
  let o = new zt(n, t, t)
  return ((o.wrapS = tt), (o.wrapT = tt), (o.needsUpdate = !0), o)
}
function As(r) {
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
var fs = (r, t, e) => new ft(Pe(r), Pe(t), e)
function hs(r, t, e) {
  let s = e?.fields.map((d, a) => `field${a}`) ?? [],
    n = s.map((d) => `, ${d}: vec4f`).join(''),
    o = [r, t]
  e && o.push(e.shader)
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
  ht = (r) =>
    new de(1, 1, {
      type: be,
      ...r,
    })
function qs(r, t, e) {
  ;((t.coordinateSystem = r.coordinateSystem),
    (t.near = r.near),
    (t.far = r.far),
    t.projectionMatrix.copy(r.projectionMatrix),
    t.position.copy(r.position),
    t.quaternion.copy(r.quaternion),
    (t.position.y = 2 * e - r.position.y))
  let s = t.quaternion
  ;(s.set(-s.x, s.y, -s.z, s.w),
    (t.projectionMatrix.elements[9] *= -1),
    t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),
    t.updateMatrixWorld())
}
function Ds() {
  let r = new F(),
    t = new Mt(),
    e = !1,
    s = 0,
    n = 0
  return {
    clear() {
      e = !1
    },
    advance(o, l, d) {
      let a = l - s,
        c =
          e &&
          d > 0 &&
          d < 0.1 &&
          a >= 0 &&
          a < 0.12 &&
          r.distanceToSquared(o.position) < 1 &&
          t.angleTo(o.quaternion) < 0.2
      return (
        (e = !0),
        r.copy(o.position),
        t.copy(o.quaternion),
        (s = l),
        c ? xs[n++ % xs.length] : ((n = 0), null)
      )
    },
  }
}
function _o(r, t, e, s, n, o) {
  let l = ss(t, e, n.illumination),
    d = s.finish ?? gs,
    a = new $(),
    c = new Nt(),
    g = () =>
      ht({
        depthTexture: new Bt(1, 1, _t),
      }),
    m = g(),
    f = g(),
    x = [
      ht({
        depthBuffer: !1,
      }),
      ht({
        depthBuffer: !1,
      }),
    ],
    w = j(m.depthTexture),
    y = j(m.texture),
    T = j(f.texture),
    p = Ds(),
    B = j(x[0].texture),
    N = j(x[1].texture),
    u = v(new ue()),
    i = v(new ue()),
    h = new ue(),
    S = new ue(),
    _ = v(new ke()),
    b = v(e.position),
    { well: C, focus: O, light: P } = n.illumination,
    L = v(O),
    X = v(P),
    z = fs(w, null, e)
  ;((z.resolutionScale = 0.5), (z.samples.value = 12), (z.radius.value = 0.46), (z.scale.value = 1.34))
  let Q = z.getTextureNode(),
    D = new oe()
  D.depthTest = D.depthWrite = !1
  let re = new Me(D),
    k = new es(r)
  k.outputColorTransform = !1
  let ie = n.refract(N).rgb,
    G = 0,
    E,
    H,
    le,
    ce,
    ve,
    he
  function Ae() {
    ;(he?.textureNode.dispose(), ve?.dispose())
  }
  function Be(q) {
    let ne = !E
    ;((E = q),
      p.clear(),
      (H = o.aa && E.fxaa),
      (le = o.reflections && E.shadow >= 1024),
      le || f.setSize(1, 1),
      H || x[0].setSize(1, 1))
    let Y = !!(o.ao && E.shadow >= 1024)
    ce !== Y &&
      ((ce = Y),
      ce || z.setSize(2, 2),
      (D.fragmentNode = d(fe(), y, je(y), w.r, T, B, ce ? Q.r : 1, i, u, b, _, C, L, X)),
      (D.needsUpdate = !0))
    let R = !!(E.bloom && o.bloom),
      ee = !!(!o.aa && E.fxaa)
    if (!ne && R === !!ve && ee === !!he) return
    ;(Ae(), (ve = R ? ms(N, 0.37, 0.34, 1.19) : null))
    let ye = ve ? ie.add(ve.rgb) : ie,
      Ce = Ut(V(ye, 1), wt, St)
    ;((he = ee ? ps(Ce) : null), (k.outputNode = he ?? Ce), (k.needsUpdate = !0))
  }
  function se() {
    ;(qs(e, c, t.userData.groundOffset),
      f.setSize(Math.ceil(a.x * 0.45), Math.ceil(a.y * 0.45)),
      r.setRenderTarget(f))
    let q = r.getClearAlpha()
    r.setClearAlpha(0)
    try {
      s.drawReflectedCast(c)
    } finally {
      r.setClearAlpha(q)
    }
  }
  function Ne(q, ne) {
    ;(r.getDrawingBufferSize(a),
      (m.width !== a.x || m.height !== a.y) && p.clear(),
      m.setSize(a.x, a.y),
      H ? x[0].setSize(a.x, a.y) : (G = 0),
      x[1].setSize(a.x, a.y))
    let Y = H && p.advance(e, q.clock, ne)
    e.coordinateSystem !== r.coordinateSystem &&
      ((e.coordinateSystem = r.coordinateSystem), e.updateProjectionMatrix())
    let R = e.projectionMatrix.elements,
      ee = R[8],
      ye = R[9]
    Y &&
      ((R[8] += Y[0] / (4 * a.x)),
      (R[9] += Y[1] / (4 * a.y)),
      e.projectionMatrixInverse.copy(e.projectionMatrix).invert())
    try {
      ;(r.setRenderTarget(m),
        r.render(t, e),
        le && se(),
        i.value.multiplyMatrices(e.matrixWorld, e.projectionMatrixInverse),
        Y && ((h.elements[8] += R[8] - ee), (h.elements[9] += R[9] - ye), u.value.multiplyMatrices(h, S)),
        _.value.set(Y ? 0.82 : 0, le ? 1 : 0, o.fog && E.bloom ? 1 : 0, q.visualTime),
        (B.value = x[G].texture),
        (G = 1 - G),
        (N.value = x[G].texture),
        r.setRenderTarget(x[G]),
        re.render(r))
    } finally {
      ;(r.setRenderTarget(null),
        Y && ((R[8] = ee), (R[9] = ye), e.projectionMatrixInverse.copy(e.projectionMatrix).invert()))
    }
    H && (h.copy(e.projectionMatrix), S.copy(e.matrixWorldInverse))
  }
  function Oe(q, ne, Y, R) {
    if ((l.update(q, o.lighting, n, Y), R && H)) {
      p.clear()
      for (let ee = 0; ee < 4; ee++) Ne(q, 1 / 60)
    } else Ne(q, ne)
    k.render()
  }
  return {
    configure: Be,
    render: Oe,
    reset: p.clear,
    set(q, ne) {
      ;((o[q] = ne), E && Be(E))
    },
    dispose() {
      ;(l.dispose(), Ae())
      for (let q of [k, z, D, m, f, ...x]) q.dispose()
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
function So(r) {
  let t = new Set(r.get('off')?.split(','))
  return Object.fromEntries(Object.keys(Rs).map((e) => [e, !t.has(e)]))
}
function Is(r, t) {
  if (!r || r.visible || r.count) return t()
  qe([r], t)
}
async function Eo(r, t, e, s, n, o, l) {
  let d = await Promise.allSettled([Et(t, e, s, { standaloneBoss: true }), Pt(), e, l]),
    [a, c, g] = d.map((i) => i.value)
  function m() {
    g?.dispose()
    for (let i of Object.values(a?.textures ?? {})) (i.albedo.dispose(), i.normal.dispose())
  }
  let f = d.find((i) => i.status === 'rejected')
  if (f) throw (a?.shell?.dispose(), m(), f.reason)
  let x = rs(s),
    w = n.kit.afterImages || n.reserve?.afterImages,
    y = v(0),
    T,
    p,
    B,
    N = At(r, {
      ...a,
      bossFinish: s,
      bossDeform: c(n, o),
      propModel: is(t.model, y),
      nodeMaterial(i, h, { maps: S, mannequin: _, atlas: b, skinMap: C }) {
        return i === 'boss'
          ? ((T = h.image.data), x.material(h, S))
          : (i === 'echo' && w && (h.needsUpdate = !0), _ ? os(i, h, b, C) : as(h, y, n))
      },
    }),
    u = w && r.getObjectByName('echo-batch-hero')
  return {
    prepare(i) {
      return Is(u, i)
    },
    update(i, h, S = 1) {
      if ((N.update(i, h, S), !p)) {
        let _ = r.getObjectByName('fighter-body')
        ;((p = ns(_, n.primary)),
          (B = us(r, _, r.getObjectByName('boss-batch-boss'), T, a.meta.boss.bind, n)))
      }
      ;((y.value = n.visualTime), x.update(n.visualTime, S), p.update(n.hero))
    },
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
function gt(r, t, e) {
  let { side: s, transparent: n, depthWrite: o, forceSinglePass: l } = r.material
  ;(r.material.dispose(),
    (r.material = Object.assign(new oe(), {
      name: r.name,
      side: s,
      transparent: n,
      depthWrite: o,
      forceSinglePass: l,
      fog: !1,
      vertexNode: t,
      fragmentNode: e,
    })))
}
function ys(r, t) {
  let e = j(t.value),
    s = (N) => Xt.mul(V(N, 1)),
    n = (N) => Wt.mul(N),
    o = Se('origin', 'vec4'),
    l = Se('shape', 'vec4'),
    d = Se('state', 'vec4'),
    a = Yt,
    c = a.xy.mul(l.xy),
    g = o.xz.add(J(l.w, l.z.negate()).mul(c.x)).add(l.zw.mul(c.y))
  gt(
    r.getObjectByName('Ors \u2022 Cooling fractures'),
    n(s(K(g.x, 0.003, g.y))),
    Hs(e, je(e), xe(V(c, l.xy)), d, xe(K(g, o.w))),
  )
  let m = a.y.mul(0.5).add(0.5),
    f = s(o.xyz.add(l.zyw.mul(m))),
    x = V(a.x, m, o.w, f.z.negate().smoothstep(1.2, 4.7))
  gt(
    r.getObjectByName('Ors \u2022 Flame and ash'),
    n(f.add(V(a.x.mul(l.x), 0, 0, 0))),
    Us(e, je(e), xe(x), d),
  )
  let w = Se('fragmentCenter', 'vec4'),
    y = Se('tumble', 'vec4'),
    T = Ws(a, w, y),
    p = s(T),
    B = K(a.x, y.w.lessThan(0).select(a.y, a.y.greaterThanEqual(0).select(1, 0)), a.z)
  gt(
    r.getObjectByName('Ors \u2022 Basalt shards'),
    n(p),
    Xs(xe(T), xe(B), y.wx, xe(p.z.negate().smoothstep(0.9, 2.6)), Gt, Xe),
  )
}
function Jo(r, t, e) {
  let s = e.primary === 'hammer' || e.alternate === 'hammer' ? ls(r, t) : null
  if (s && !e.alternate) return s
  let n = s?.illumination ?? {
      focus: new F(),
      light: new F(),
      well: v(new ke(0, 0, 0, 0)),
    },
    { focus: o, light: l } = n,
    d
  return {
    illumination: n,
    prepare: s?.prepare,
    fields: s?.fields,
    refract: s?.refract ?? ((a, c) => (c ? a.sample(c) : a)),
    update(a, c, g, m, f, x) {
      let w = c.weapon === 'hammer'
      if (!(s && (s.update(a, c, g, m && w, f, x), w))) {
        if (((d ??= r.getObjectByName('Impact')), l.setScalar(0), m && d?.intensity > 0.001)) {
          o.copy(d.position)
          let { r: y, g: T, b: p } = d.color
          l.set(y, T, p)
            .multiplyScalar(0.52 * d.intensity)
            .clampLength(0, 3.5)
        }
        t.setLight(o, l)
      }
    },
    reset() {
      ;(s?.reset(), l.setScalar(0), t.setLight(o, l))
    },
    dispose() {
      s?.dispose()
    },
  }
}
function Ko(r, t, e, s, n, { impact: o, noise: l, impulse: d }) {
  let a = Gs(r, t, e, s, n, o, {
    bossFX: (c) => Ft(t, c, l, d),
  })
  return (ys(r, l), a)
}
function Gs(r, t, e, s, n, o, l) {
  let d = t.primary === 'hammer' && !t.alternate ? null : cs,
    a = Ot(r, e, {
      weaponFX: s ?? ((c) => Ct(c, !1, null, n ? null : o.fields)),
      ...l,
    })
  return (
    $e(r, Qe, d),
    {
      ...a,
      prepare(c, g = !0) {
        ;(o.fields && (a.resolveWeapon('hammer').prepare(createWeaponTrail), $e(r, Qe, d)),
          (a.prepare ?? ((f) => f()))(() => {
            let f = r.getObjectByName('Combat skills')
            if (!f) return c()
            let x = f.visible
            f.visible = !0
            try {
              let w = [
                ...f.children,
                r.getObjectByName('Duskward \u2022 Combat light'),
                g && r.getObjectByName('Hammer particle trails'),
              ].filter(Boolean)
              qe(w, c)
            } finally {
              f.visible = x
            }
          }))
      },
      update(c, g, m, f, x, w) {
        ;(a.update(c, g, m, f, x, w), $e(r, Qe, d))
      },
      reset() {
        ;(a.reset(), o.reset())
      },
    }
  )
}
function er({ renderer: r, device: t, pipeline: e, impact: s, reduced: n, flags: o }, l) {
  let d = !n && o.particles,
    a = d ? s.prepare?.(r) : null
  return (
    a?.catch(() => {}),
    {
      render(c, g) {
        if (!l) return e.render(c, g, !n, !1)
        ;(l(() => e.render(c, g, !n, !1), d), (l = null), o.aa && e.render(c, 0, !n, !1))
      },
      async prepare() {
        ;(await a, await t.queue.onSubmittedWorkDone(), e.reset())
      },
    }
  )
}
export { hs as a, zs as b, _o as c, So as d, Is as e, Eo as f, Jo as g, Ko as h, Gs as i, er as j }
