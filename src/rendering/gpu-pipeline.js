import {
  B as oe,
  Ca as ye,
  E as ae,
  I as w,
  K as p,
  La as Ce,
  O as pe,
  P as W,
  Pa as j,
  R as M,
  Ta as we,
  U as he,
  Va as H,
  Wa as nt,
  X as Ze,
  Xa as it,
  Y as ge,
  Z as $e,
  ba as et,
  ca as F,
  d as me,
  e as X,
  ea as tt,
  f as C,
  ga as R,
  ha as T,
  j as E,
  ja as st,
  k as Se,
  ka as lt,
  l as c,
  la as D,
  m as N,
  ma as ot,
  pa as ve,
  q as P,
  qa as Ae,
  s as Z,
  va as J,
  wa as at,
  xa as xe,
  ya as Pe,
  z as ue,
  za as rt,
} from '../vendor/three-webgpu.js'
import { a as Je } from '../animation/cloth.js'
import { a as de } from '../animation/skeleton.js'
import { d as Ke } from '../effects/hammer.js'
import { d as Y, e as Ye, j as ce, m as fe, q as le, r as Be } from '../effects/brush-strokes.js'
import {
  Be as Qe,
  Gc as Le,
  Ic as _,
  Ma as Fe,
  Mc as se,
  Qc as We,
  Sd as _e,
  Vc as ie,
  _ as Ie,
  e as De,
  j as Ue,
  m as ne,
  nd as Oe,
  ue as Re,
  we as He,
} from '../vendor/three-webgl.js'
import { weaponLook } from '../config/rules.js'
async function Lt(
  l,
  a,
  t = new it({
    canvas: l,
    powerPreference: 'high-performance',
    alpha: !1,
  }),
) {
  try {
    if ((await t.init(), !t.backend.isWebGPUBackend)) throw new Error('No WebGPU adapter')
  } catch (e) {
    throw (await t.dispose().catch(() => {}), e)
  }
  let s = t.backend.device,
    i = (e) => a(e.error)
  ;((t.onDeviceLost = a),
    s.addEventListener('uncapturederror', i, {
      once: !0,
    }),
    (t.shadowMap.enabled = !0),
    (t.shadowMap.type = De),
    (t.toneMapping = Ie),
    (t.toneMappingExposure = 1.05))
  function r() {
    ;((t.onDeviceLost = () => {}), s.removeEventListener('uncapturederror', i))
  }
  return {
    device: s,
    renderer: t,
    detach: r,
  }
}
function ct(l, a, t, s) {
  let i = Math.max(0, a.y - t),
    r = Math.max(0, 1 - i / s)
  l.set(a.x, i, a.z, r * r)
}
function Yt(l) {
  let a = new We(),
    t = new _(),
    s
  return (i, r) => {
    s?.parent !== l && (s = l.getObjectByName('preview-hammer'))
    let e = s?.children[0]
    if (!s?.visible || !e?.visible) {
      ;(i[4].setScalar(0), i[5].setScalar(0))
      return
    }
    ;(a.multiplyMatrices(s.matrix, e.matrix).multiply(e.children[0].matrix),
      ct(i[4], t.set(-0.24, 0.86, 0).applyMatrix4(a), r + 0.22, 0.52),
      ct(i[5], t.set(0.24, 0.86, 0).applyMatrix4(a), r + 0.22, 0.52))
  }
}
var ft = ([l, a, t, s]) => N(a, t, s, l)
function dt(l, a, t, s) {
  let i = M('bootPlant', 'vec2'),
    r = F,
    e = s ? t.equal(0).or(t.equal(4)) : t.lessThan(0.5)
  X(e.and(r.y.lessThan(0.21)).and(i.x.greaterThan(0)), () => {
    let o = r.z.lessThan(0).select(ft(ce.foot_l), ft(ce.foot_r)),
      n = a(o.w, 0),
      f = a(o.w, 2),
      d = N(o.xyz, 1),
      u = E(n.dot(d), f.dot(d)),
      m = E(n.x, f.x),
      g = m.dot(m).greaterThan(1e-5).select(m.normalize(), E(1, 0)),
      v = E(g.y.negate(), g.x),
      h = s ? r.z.lessThan(0).select(c(...fe.foot_l), c(...fe.foot_r)) : o.xyz,
      x = u.sub(g.mul(h.x)).sub(v.mul(h.z)),
      y = [N(g.x, 0, v.x, x.x), N(0, 1, 0, i.y), N(g.y, 0, v.y, x.y)],
      b = i.x.mul(p(0.088, 0.21, r.y).oneMinus())
    l.forEach((q, k) => q.assign(w(q, y[k], b)))
  })
}
function mt(l, a, t, s, i, r) {
  let e = r ? E(T().x, T().y.add(ae(3.5, a)).mul(0.5)) : T(),
    o = i && ve(i, e).rg,
    n = o ? o.r : M('ivory', 'uint').toFloat(),
    f = o ? o.g.oneMinus() : a.lessThan(-0.5).select(1, 0),
    d = c(0.046, 0.064, 0.093)
  ;((l.colorNode = w(d, c(0.77, 0.795, 0.825), n).add(c(0.023, 0.032, 0.048).sub(d).mul(f))),
    (l.metalnessNode = w(0.38, 0.095, n)),
    (l.roughnessNode = w(0.475, 0.35, n)))
  let u = t.pow(2.3),
    m = (g, v) => v.mul(u).mul(D.dot(g.normalize()).max(0))
  l.emissiveNode = c(0.006, 0.009, 0.014)
    .mul(n.oneMinus())
    .add(m(c(-0.84, 0.67, 0.34), c(0.28, 0.5, 0.86)))
    .add(m(c(0.94, 0.37, 0.1), c(0.84, 0.26, 0.058)))
    .add(c(1.93, 0.76, 0.23).mul(s).mul(t.mul(0.85).add(0.34)))
}
function je(l, a, t) {
  let { data: s, width: i } = l.image,
    r = s.byteLength <= 65536 ? he(s, 'vec4', s.length / 4) : null
  return me(() => {
    let e = M('paletteIndex', 'vec4'),
      o = M('paletteWeight', 'vec4'),
      n = W.mul(i),
      f = (x, y) => {
        let b = x.toUint().mul(3).add(y)
        return r ? r.element(n.add(b)) : Ae(l, Se(b, W), 0)
      },
      d = [0, 1, 2].map(() => N(0).toVar())
    function u(x, y, b, q) {
      for (let k of q)
        X(b[k].greaterThan(0), () => {
          d.forEach((z, B) => z.addAssign(x(y[k], B).mul(b[k])))
        })
    }
    function m(x) {
      ;(d.forEach((y, b) => y.assign(x(e.x, b).mul(o.x))), u(x, e, o, 'yzw'))
    }
    if (t) {
      let x = M('section', 'float'),
        y = (b, q) => Ae(t, Se(b.toUint().mul(3).add(q), W), 0)
      X(x.equal(0).or(x.equal(4)), () => {
        ;(m(y), u(y, M('extraIndex', 'vec4'), M('extraWeight', 'vec4'), 'xyzw'))
      }).Else(() => m(f))
    } else m(f)
    let g = rt('instanceMatrix', 'mat4'),
      v = a(d, f),
      h = c(...d.map((x) => x.xyz.dot(st)))
    return (lt.assign(g.mul(N(h, 0)).xyz.normalize()), g.mul(N(v, 1)).xyz)
  })()
}
function Ge(l, a, t, s, i) {
  return je(
    l,
    (r, e) => {
      let o = a.greaterThan(0.5).and(a.lessThan(3.5)),
        n = a.greaterThan(4.5).and(a.lessThan(8.5)),
        f = o.or(n),
        d = a.greaterThan(8.5),
        u = t.z.greaterThan(1.5).or(t.z.lessThan(Be)),
        m = t.w.equal(le.nodachi).select(o, t.w.equal(le.gunner).select(n, u.select(o, n)))
      ;(X(t.w.greaterThan(0.5).and(m), () => {
        let h = M('paletteIndex', 'vec4').y
        r.forEach((x, y) => x.assign(e(h, y)))
      }),
        s && dt(r, e, a, !!i))
      let g = t.w
          .equal(le.solo)
          .and(d)
          .or(t.w.lessThan(0.5).and(m))
          .or(t.w.greaterThan(1.5).and(f).and(m.not()))
          .or(t.w.equal(le.bare).and(f.or(d))),
        v = N(F, 1)
      return g.select(c(0), c(...r.map((h) => h.dot(v))))
    },
    i,
  )
}
function kt(l, a, t) {
  let s = a.pow(1.65),
    i = p(-0.47, 0.94, D.dot(c(-0.54, 0.73, 0.41).normalize())),
    r = w(c(0.37, 0.067, 0.009), c(1.66, 0.52, 0.084), i),
    e = c(2.36, 0.92, 0.21).add(c(2.15, 2.63, 1.57).mul(s)),
    o = r.add(c(5.74, 3.19, 0.65).mul(s)).add(e.mul(t.x.mul(1.8).saturate())),
    n = t.z
      .greaterThan(1.5)
      .select(
        c(0.02, 0.46, 1.21).add(c(0.69, 3.9, 5.35).mul(s)),
        c(1.13, 0.3, 0.025).add(c(6, 3.4, 0.74).mul(s)),
      )
  ;((l.colorNode = t.z.lessThanEqual(Be).select(o, n)),
    (l.opacityNode = t.y.mul(s.mul(0.82).add(0.58)).saturate()))
}
function is(l, a, t, s) {
  let i = l === 'previewEcho' || l === 'echo',
    r = i
      ? new we({
          transparent: !0,
          depthWrite: !1,
          blending: ne,
        })
      : new H(),
    e = M('section', 'float'),
    o = M('pulse', 'vec4'),
    n = D.dot(R).abs().saturate().oneMinus()
  return (
    s && (s.needsUpdate = !0),
    (r.positionNode = Ge(a, e, o, !0, s)),
    i ? kt(r, n, o) : mt(r, e, n, o.x, t, !!s),
    r
  )
}
var be = (l) => c(...new ie(l).toArray()),
  re = J.rgb,
  O = re.dot(c(0.22, 0.68, 0.1)).sqrt(),
  ke = (l) => re.r.sub(re.b).div(re.r.max(l)),
  S = F,
  ut = (l) => oe(l.x).add(oe(l.y))
function zt({ cloth: l, trim: a, metal: t }, s) {
  let i = p(0.15, 0.72, O)
  if (s) return [c(0.007, 0.009, 0.019).add(l.mul(i).mul(0.07)), C(0.22), C(0.65), c(0)]
  let r = p(0.15, 0.64, ke(0.04)).mul(p(0.31, 0.77, O)),
    e = p(0.22, 0.7, Pe).max(p(0.42, 0.74, O)),
    o = l.mul(i.mul(0.64).add(0.125)),
    n = t.mul(i.mul(1.2).add(0.085)).add(re.mul(0.1)),
    f = r.mul(e.mul(0.55).add(0.45)),
    d = w(w(o, n, e), a.mul(i.mul(0.88).add(0.17)), f),
    u = e.mul(0.42).add(0.1).add(f.mul(0.18)),
    m = C(0.65).sub(e.mul(0.27)).sub(f.mul(0.11)).clamp(0.25, 0.7)
  return [d, u, m, a.mul(f).mul(0.085).add(n.mul(0.05))]
}
function Mt({ cloth: l, metal: a, trim: t, glow: s }, i) {
  let r = p(0.04, 0.76, O),
    e = S.y.add(S.x.abs().mul(0.5)).add(S.z.mul(0.22)),
    o = E(S.x.abs().add(S.z.mul(0.23)).mul(21), e.mul(13)),
    n = o.fract().sub(0.5).abs(),
    f = ut(o).clamp(0.012, 1),
    d = p(0.015, f.mul(0.38).add(0.035), n.x.add(n.y).sub(0.49).abs())
      .oneMinus()
      .mul(p(0.15, 0.58, f).oneMinus())
  if (i)
    return [
      c(0.012, 0.014, 0.025)
        .add(l.mul(r.mul(0.08).add(0.031)))
        .add(t.mul(d).mul(0.052)),
      C(0.31),
      C(0.63),
      c(0),
    ]
  let u = p(0.17, 0.66, Pe).max(p(0.41, 0.68, O)),
    m = p(0.2, 0.55, ke(0.04)).mul(p(0.42, 0.78, O)),
    g = p(0.01, f.mul(0.32).add(0.045), n.dot(n))
      .oneMinus()
      .mul(p(0.12, 0.5, f).oneMinus()),
    v = p(0.937, 0.99, e.mul(82).cos()).mul(p(0.1, 0.48, f).oneMinus()),
    h = m.max(d.mul(0.38).add(v.mul(0.42))).mul(u),
    x = l.mul(r.mul(1.02).add(0.22).add(d.mul(0.31))).add(c(0.003, 0.003, 0.01)),
    y = a.mul(r.mul(1.22).add(0.22)).add(0.006),
    b = w(w(x, y, u), t.mul(r.mul(0.81).add(0.28)), h),
    q = u.mul(0.36).add(0.1).add(h.mul(0.24)),
    k = xe.mul(0.77).add(0.08).sub(h.mul(0.17)).clamp(0.24, 0.73),
    z = t.mul(h).mul(0.15).add(s.mul(g).mul(0.105)).add(a.mul(u).mul(0.055))
  return [b, q, k, z]
}
function qt({ cloth: l, trim: a, metal: t }, s) {
  let i = p(0.13, 0.72, O),
    r = p(0.3, 0.67, ke(0.05)).mul(p(0.46, 0.81, O)),
    o = p(0.84, 1.05, S.y)
      .mul(p(1.06, 1.23, S.y).oneMinus())
      .mul(0.65)
      .max(p(0.116, 0.184, S.z).mul(p(0.22, 0.46, S.y))),
    n = p(0.36, 0.52, S.y).oneMinus(),
    f = p(0.95, 0.99, S.y.mul(174).cos()).mul(p(0.05, 0.085, S.y)),
    d = t.mul(i.mul(0.7).add(0.15)).add(c(0.004, 0.004, 0.009)),
    u = w(d, l.mul(i.mul(0.6).add(0.32)), o),
    m = w(u, d.mul(0.74).add(l.mul(0.18)).add(a.mul(f).mul(0.44)), n)
  return [
    s ? d.mul(0.64) : w(m, a.mul(i.mul(0.89).add(0.18)), r),
    r.mul(0.48).add(0.06),
    C(0.68).sub(r.mul(0.37)),
    a.mul(r).mul(0.075),
  ]
}
function Nt({ cloth: l, trim: a, metal: t, glow: s }, i, r) {
  let e = p(0.12, 0.68, O),
    o = p(0.8, 1.08, S.y).oneMinus(),
    n = p(0.46, 0.75, O),
    f = p(0.08, 0.43, ke(0.08)).mul(p(0.31, 0.58, O)),
    d = w(c(0.041, 0.01, 0.135), l, e.mul(0.5).add(0.42)),
    u = w(d, t, e.mul(0.4).add(0.45).mul(o.mul(0.85).oneMinus())),
    m = p(0.18, 0.72, S.y).oneMinus(),
    g = w(w(u, c(0.052, 0.018, 0.159), m.mul(0.85)), t, p(0.05, 0.13, S.z).mul(o).mul(0.48)),
    v = ue(S.x, S.z.negate().add(1e-5)),
    h = E(v.mul(3.1831).add(S.y.mul(0.75)), S.y.mul(9)),
    x = ut(h).min(0.4),
    y = h
      .add(E(h.y.floor().mod(2).mul(0.5), 0))
      .fract()
      .sub(0.5)
      .abs(),
    b = y.x.mul(0.98).add(y.y.mul(0.54)).add(y.x.mul(y.y).mul(5)),
    q = p(0.028, x.mul(0.14).add(0.078), b)
      .oneMinus()
      .mul(o)
      .mul(p(0.14, 0.21, S.xz.length()))
      .mul(p(0.12, 0.4, x).oneMinus()),
    k = w(t, a, f),
    z = w(g.mul(e.mul(1.25).add(0.21)), k.mul(e.mul(0.7).add(0.4)), n).add(a.mul(q).mul(0.64)),
    B = i ? c(0) : s.mul(0.11).mul(r.pow(2)).add(a.mul(q).mul(0.37)).add(g.mul(0.06))
  return [z, n.mul(0.34).add(0.06).add(f.mul(0.18)), C(0.57).sub(n.mul(0.28)), B]
}
var Tt = {
  saffron: qt,
  midnight: zt,
  astral: Nt,
}
function pt(l, a, t, s) {
  let { cloth: i, trim: r, metal: e, glow: o, finish: n } = de[a],
    f = {
      cloth: be(i),
      trim: be(r),
      metal: be(e),
      glow: be(o),
    },
    [d, u, m, g] = (Tt[n] ?? Mt)(f, t, s)
  return ((l.colorNode = N(d, J.a)), (l.metalnessNode = u), (l.roughnessNode = m), g)
}
function ze(l) {
  let t = Ze.xy.floor().dot(E(0.06711056, 0.00583715)).fract().mul(52.982).fract()
  return l.greaterThanEqual(0.995).or(t.lessThanEqual(l))
}
var $ = D.dot(R).abs().saturate().oneMinus()
function Me(l) {
  let a = $.pow(2.3),
    t = (s, i) => i.mul(a).mul(D.dot(s.normalize()).max(0))
  return t(c(-0.84, 0.67, 0.34), c(0.28, 0.5, 0.86))
    .add(t(c(0.94, 0.37, 0.1), c(0.84, 0.26, 0.058)))
    .add(c(1.93, 0.76, 0.23).mul(l).mul($.mul(0.85).add(0.34)))
}
function ys(l) {
  let { drape: a } = l,
    { columns: t, rows: s, belt: i, length: r } = Je,
    e = new Float32Array((a.offsets.length / 3) * 4),
    o = he(e, 'vec4', e.length / 4),
    n = P(0),
    f = P(0),
    d = P(0),
    u = P(1),
    m = M('section', 'float'),
    g = M('pulse', 'vec4')
  function v(h) {
    let x = N(F, 1),
      y = c(...h.map((b) => b.dot(x))).toVar()
    return (
      X(m.lessThan(-1.5), () => {
        let b = ue(x.x.mul(0.84), x.z.sub(0.04))
            .div(2 * Math.PI)
            .fract()
            .mul(t),
          q = C(i)
            .sub(x.y)
            .div(r)
            .saturate()
            .mul(s - 1),
          k = q.floor().min(s - 2),
          z = b.floor().mod(t),
          B = z.add(1).mod(t),
          V = (L, A) => o.element(L.mul(t).add(A).toUint()).xyz,
          Q = (L) => w(V(L, z), V(L, B), b.fract())
        ;(y.addAssign(w(Q(k), Q(k.add(1)), q.sub(k))), y.y.assign(y.y.max(n)))
      }),
      y
    )
  }
  return {
    update(h, x) {
      ;((d.value = h),
        (u.value = x),
        (f.value = l.uniforms.uHeat.value),
        (n.value = a.uniforms.tabardFloor.value))
      for (let y = 0, b = 0; y < a.offsets.length; y += 3, b += 4)
        ((e[b] = a.offsets[y]), (e[b + 1] = a.offsets[y + 1]), (e[b + 2] = a.offsets[y + 2]))
    },
    material(h, x) {
      let y = new H({
        map: x.albedo,
        normalMap: x.normal,
        normalScale: new Le(0.61, -0.61),
      })
      y.positionNode = je(h, v)
      let b = J.rgb,
        q = ae(-1.5, m),
        k = p(0.69, 0.91, b.g.max(b.b).div(b.r.max(0.001)).oneMinus()).mul(p(0.19, 0.48, b.r)),
        z = d.mul(4.3).add(T().y.mul(33)).sin().mul(0.12).add(0.88),
        B = c(1, 0.055, 0.004).mul(k).mul(z).mul(f.mul(0.38).add(0.54)),
        V = p(0.12, 0.58, b.g),
        Q = w(c(0.48, 0.66, 0.88), c(0.94, 0.97, 1), V),
        L = w(c(1), c(0.38, 0.42, 0.53), ae(-0.5, m))
      ;((y.colorNode = b.mul(L).mul(w(c(1), Q, q))),
        (y.roughnessNode = w(0.91, C(0.61).sub(V.mul(0.205)), q)),
        (y.metalnessNode = q.mul(V.mul(0.18).add(0.45))))
      let A = g.x.mul($.mul(0.32).add(0.08))
      return ((y.emissiveNode = Me(A).add(B.mul(q).mul(1.18))), (y.maskNode = ze(u)), y)
    },
  }
}
function Bt(l) {
  let a = ve(l.map).rg,
    t = a.g.mul(C(1.66).sub(a.g.mul(0.66))),
    s = D.dot(R),
    { lining: i, trim: r } = l.userData.brocade,
    o = w(c(...i.toArray()), c(...l.color.toArray()), p(-0.16, 0.16, s))
      .mul(a.r)
      .add(c(...r.toArray()).mul(a.g))
  ;((l.colorNode = o), (l.metalnessNode = w(0.035, 0.56, t)), (l.roughnessNode = w(0.74, 0.39, t)))
  let n = o.sqrt().mul(D.y.abs().mul(0.18).add(0.19))
  return o.mul(t.mul(0.25).add(0.12)).add(n.mul($.pow(2)).mul(t.oneMinus()))
}
function ws(l, a) {
  let t = P(0),
    s = P(1),
    i = new Map(),
    r = []
  return (
    l.traverse((e) => {
      let o = e.material
      if (!e.isMesh || o.transparent || !o.isMeshStandardMaterial) return
      let n = i.get(o)
      if (!n) {
        n = o.isMeshPhysicalMaterial ? new nt() : new H()
        for (let m of Object.keys(o))
          Object.hasOwn(n, m) && m !== 'uuid' && m !== '_listeners' && (n[m] = o[m])
        let f = at,
          { kind: d } = o.userData,
          u = d === 'mail' || o.name.endsWith('-body')
        ;(d === 'outfit' || u
          ? (f = pt(n, a, u, $))
          : n.map?.format === Fe && n.userData.brocade
            ? (f = Bt(n))
            : d === 'skin' &&
              ((n.roughnessNode = xe.clamp(0.43, 0.73)),
              (f = J.rgb.mul(c(0.21, 0.085, 0.046)).mul($.pow(2).add(0.28)))),
          (n.emissiveNode = f.add(Me(t))),
          (n.maskNode = ze(s)),
          i.set(o, n))
      }
      ;(r.push([e, o]), (e.material = n))
    }),
    {
      update(e) {
        ;((t.value = e.flash ?? 0), (s.value = e.opacity ?? 1))
      },
      dispose() {
        for (let [e, o] of r) e.material = o
        for (let e of i.values()) e.dispose()
      },
    }
  )
}
var St = j(`
fn hammerMetal(p: vec3f, n: vec3f, view: vec3f, paint: vec3f, lit: vec3f) -> vec3f {
  let q = vec2f(p.z, p.y - .86991) / .19388;
  let radius = length(q);
  let x = abs(p.x);
  let plane = smoothstep(.439, .456, x);
  let cut = mix(p.x * 288. + p.y * 13., radius * 86., plane);
  let brush = 1. + .076 * cos(cut) * (1. - smoothstep(1., 3.1, fwidth(cut)));
  let width = clamp(.54 * max(length(dpdx(q)), length(dpdy(q))), .003, .32);
  let edge = 1. - saturate(abs(dot(n, view)));
  let ray = reflect(-view, n);
  let strip = ray.y + .46 * ray.x;
  let band = 1. / (1. + 4. * fwidth(strip));
  let gleam = band * exp(-12. * band * abs(strip - .31));
  let sky = mix(vec3f(.068,.035,.024), vec3f(.17,.25,.38), smoothstep(-.41,.65,ray.y));
  let sheen = sky + vec3f(.66,.74,.82) * (gleam + .48 * edge * edge);
  var steel = (.91 * lit + sheen * sqrt(paint)) * brush;

  // Two chased grooves and a fine lip on either side of the head.
  let groove = min(abs(x - .292), abs(x - .264));
  let span = max(.0006, fwidth(x));
  let channel = (1. - smoothstep(.001, .005 + .45 * span, groove)) * min(1., .009 / span);
  let trim = vec3f(.92, .46, .094) * (.44 + 1.17 * gleam + .32 * saturate(lit.r));
  let head = smoothstep(.56, .66, p.y);
  steel = mix(steel, trim, channel * head * .73);
  if (plane < .001) { return steel; }

  // A recessed field with a turned bevel around the outer edge. Use a
  // continuous distance to the diamond so its points hold at grazing angles.
  let recess = 1. - smoothstep(.73 - width, .76 + width, radius);
  let rim = smoothstep(.88 - width, .97 + width, radius);
  let bevel = saturate(.56 + .43 * q.y - .25 * q.x);
  let field = steel * (.83 - .47 * recess + .21 * rim);
  let a = abs(q);
  let lozenge = a.x + .345 * a.y;
  let star = min(lozenge - .222, a.y + .21 * a.x + 1.6 * a.x * a.y - .127);
  let window = lozenge - .124;
  let seal = max(star, -window);
  let ring = min(abs(radius - .78) - .032, abs(radius - .905) - .013);
  let d = min(seal, ring);
  let relief = 1. - smoothstep(.015 - width, .034 + width, d);
  let inlay = 1. - smoothstep(-width, width, d);
  let detail = 1. - smoothstep(.072,.23,width);
  let base = field * (1. - .76 * relief * detail);
  let foil = trim * (.66 + .65 * bevel) + vec3f(.58,.36,.14) * rim * bevel;
  return mix(steel, mix(base, foil, inlay * detail), plane);
}
`)
function ht(l, a) {
  if (l === 'ice') return
  let t = new H({
    ...a,
    name: l,
  })
  return ((t.outputNode = N(St(F, D, R, J.rgb, Z.rgb), Z.a)), t)
}
function At(l, a, t, s, i, r) {
  let e = l.greaterThan(7.5),
    o = p(0.78, 1, a.x.mul(17).sub(i.mul(3.15)).cos()),
    n = a.sub(E(0.059, 0.088)).abs().div(E(0.028, 0.049)),
    f = p(0.63, 1.1, n.x.max(n.y).add(n.x.min(n.y).mul(3.4))).oneMinus(),
    d = a.mul(E(14, 25)).add(0.5).fract().sub(0.5).abs(),
    u = p(0.03, 0.13, d.x.add(d.y).sub(0.47).abs())
      .oneMinus()
      .mul(p(0.006, 0.029, t.x.add(t.y)).oneMinus()),
    m = l
      .lessThan(5.5)
      .select(c(0.022, 0.009, 0.061), l.lessThan(6.5).select(c(0.93, 0.49, 0.13), c(0.53, 0.45, 0.79))),
    g = i.mul(2.8).add(a.x.mul(11)).cos().mul(0.14).add(0.86),
    v = c(0.6, 0.09, 1.88),
    h = c(1.73, 1.28, 3.18),
    x = v.mul(g).add(h.mul(f.add(o.mul(0.56)).add(s.mul(0.46)))),
    y = v.mul(s.mul(0.36).add(u.mul(0.22))).add(h.mul(o.mul(0.19).add(f)))
  return {
    color: e.select(c(0.36, 0.13, 0.79), w(m, c(0.99, 0.72, 0.4), u.mul(0.66))),
    emissive: e.select(x, y).mul(r.select(1, 0.36)),
    metalness: C(0.68),
    roughness: C(0.28).sub(o.mul(0.07)),
  }
}
function Pt(l, a, t, s, i, r) {
  let e = l.lessThan(1.5),
    o = l.lessThan(2.5),
    n = c(0.012, 0.014, 0.026),
    f = c(0.94, 0.49, 0.12),
    d = a.x.mul(5.1).sub(i.mul(2.1)).cos().max(0).pow(36),
    u = a.x.mul(42).sin().mul(0.011).add(a.x.mul(94).sin().mul(0.007)),
    m = p(u.add(0.26), u.add(0.31), a.y),
    g = p(0.01, 0.04, a.y).oneMinus(),
    v = p(0.004, t.y.mul(0.4).add(0.013), a.y.sub(0.195).abs())
      .oneMinus()
      .mul(p(0.06, 0.5, t.y).oneMinus()),
    h = g.mul(0.57).max(m),
    x = w(c(0.04, 0.055, 0.095), c(0.27, 0.31, 0.38), p(0.02, 0.25, a.y)),
    y = w(w(x, c(0.79, 0.88, 1), h), f, v),
    q = c(0.8, 0.91, 1)
      .mul(h.mul(0.56).add(0.045).add(s.mul(0.27)))
      .add(c(1.3, 0.145, 0.019).mul(v))
      .add(d.mul(h.add(0.35)).mul(c(1.6, 0.94, 0.47)))
      .mul(r.select(0.35, 1)),
    k = p(0.054, 0.061, a.x.add(0.126).abs()).oneMinus(),
    z = w(w(n, c(0.53, 0.008, 0.021), k), c(0.89, 0.79, 0.6), a.y),
    B = f.mul(a.y).mul(s.mul(0.36).add(0.15).add(d.mul(0.21)))
  return {
    color: e.select(y, o.select(w(n, f, a.y), z)),
    emissive: e.select(q, o.select(B, z.mul(s.mul(0.12).add(0.23)))),
    metalness: e.select(0.82, o.select(0.8, 0.06)),
    roughness: e.select(C(0.31).sub(h.mul(0.095)), o.select(0.28, 0.64)),
  }
}
function Cs(l, a, t) {
  let s = [t.primary, t.alternate]
  if (!s.some((h) => h && weaponLook(h).docks))
    return new we({
      visible: !1,
    })
  let i = new H(),
    r = M('pulse', 'vec4'),
    e = M('section', 'float')
  i.positionNode = Ge(l, e, r, !1)
  let o = D.dot(R).abs().saturate().oneMinus(),
    n = [e, T(), oe(T()).max(1e-4), o, a, r.z.greaterThan(1.5)],
    f = s.includes('nodachi') && Pt(...n),
    d = s.includes('gunner') && At(...n),
    u = e.greaterThan(8.5),
    m = e.lessThan(9.5),
    g = (h) => (f && d ? e.greaterThan(4.5).select(d[h], f[h]) : (d || f)[h]),
    v = e.lessThan(11.5).select(c(3.9, 1.5, 0.2), c(0.05, 1.9, 3.6))
  return (
    (i.colorNode = u.select(m.select(c(0.018, 0.026, 0.042), c(0.98, 0.5, 0.09)), g('color'))),
    (i.metalnessNode = u.select(m.select(0.1, 0.7), g('metalness'))),
    (i.roughnessNode = u.select(m.select(0.53, 0.27), g('roughness'))),
    (i.emissiveNode = Me(r.x).add(u.select(e.greaterThan(10.5).select(v, c(0)), g('emissive')))),
    (i.maskNode = ze(r.y)),
    i
  )
}
var Ct = j(`
fn relicRadiance(p: vec3f, enamel: f32, tint: vec3f, glow: vec3f, light: vec3f, view: vec3f,
    normal: vec3f, clock: f32, engraved: f32, shield: f32) -> vec3f {
  let grain = p.y + .46*p.x + .61*p.z;
  let etch = (abs(p.x)+abs(p.z))*26. - abs(p.y)*13.;
  let span = max(.001, fwidth(etch));
  let incision = 1. - smoothstep(max(0., .043-.5*span), .043+.5*span, abs(fract(etch)-.5));
  let pulse = .5 + .5*cos(3.9*grain-clock*2.5);
  let flare = pow(max(0., cos(grain*5.-clock*1.86)), 24.);
  let fresnel = 1. - saturate(abs(dot(normal,view)));
  let reflected = reflect(-view, normal);
  let arc = reflected.y + .38*reflected.x + .4*sin(grain*12.+1.1*reflected.z);
  let focus = 1. / (1. + 8.*fwidth(arc));
  let glint = focus*exp(-19.*focus*abs(arc-.2)) + .26*smoothstep(.15,.85,arc);
  let gleam = .09 + glint + fresnel*fresnel*.7;
  let etching = engraved*incision*min(1.,.1/span)*(1.-smoothstep(.26,.68,span));
  let patina = .72 + .28*sin(24.*grain+1.7*reflected.y+.24*cos(128.*grain));
  let foil = vec3f(1.,.56,.17);
  var alloy = (light*.48 + tint*(gleam+.32*flare)) * patina*(1.-.56*etching);
  alloy += foil*(glint+.16)*etching*.31;
  let footprint = max(.001,length(fwidth(p)));
  if (shield > .5) {
    let r = length(p.xy);
    let a = atan2(p.y,p.x);
    let rays = abs(fract(a*3.81972+.5)-.5);
    let depth = abs(p.z);
    let relief = smoothstep(.033,.041,depth);
    let band = abs(depth-.024);
    let border = min(band,abs(band-.005));
    let knot = abs(fract((p.y+abs(p.x)*.6)*15.)-.5);
    let stud = abs(.06*knot+depth-.018);
    let rings = min(abs(r-.314),abs(r-.271));
    let star = abs(.28*rays+r-.297);
    let spokes = max(.082*rays,abs(r-.294)-.013);
    let d = mix(min(border,stud),min(min(rings,star),spokes),relief);
    let line = (1.-smoothstep(.0009,.002+.52*footprint,d))*min(1.,.004/footprint);
    let detail = smoothstep(9.*footprint,20.*footprint,r);
    let rim = .22 + .71*smoothstep(.016,.025,depth);
    let face = .8 + .2*detail*cos(a*48.+r*42.);
    alloy *= mix(rim,face,relief);
    alloy += foil*(.55*gleam+.29)*line;
  }
  let wave = pow(max(0.,cos(grain*19.-clock*4.7)),6.);
  let hot = enamel*(.74 + 1.3*pulse + 2.8*flare + .84*wave);
  return alloy + glow*hot + vec3f(.4)*enamel*(wave+flare);
}
`)
function js(l, a) {
  let t = (s, i, r) => {
    let e = l(s, i, r)
    if (!e) return
    let o = c(...new ie(de[s].glow).toArray())
    return (
      e.traverse((n) => {
        if (!n.geometry?.attributes.enamel) return
        let {
            metalness: f,
            roughness: d,
            userData: { shield: u, engraved: m },
          } = n.material,
          g = new H({
            vertexColors: !0,
            metalness: f,
            roughness: d,
          })
        ;((g.outputNode = N(
          Ct(F, M('enamel', 'float'), M('color', 'vec3'), o, Z.rgb, R, D, a, C(+m), C(+u)),
          Z.a,
        )),
          n.material.dispose(),
          (n.material = g))
      }),
      e
    )
  }
  return (
    (t.previewMaterials = {
      hammer: ht,
    }),
    t
  )
}
function Es(l, a = 1) {
  if (!l.features.has('timestamp-query')) return null
  let t = l.createQuerySet({
      type: 'timestamp',
      count: 2,
    }),
    s = l.createTexture({
      size: [1, 1],
      format: 'rgba8unorm',
      usage: GPUTextureUsage.RENDER_ATTACHMENT,
    }),
    i = [
      {
        view: s.createView(),
        loadOp: 'clear',
        storeOp: 'store',
      },
    ],
    r = l.createBuffer({
      size: 16,
      usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC,
    }),
    e = l.createBuffer({
      size: 16,
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
    }),
    o = 0,
    n = !1,
    f = !1,
    d,
    u = !1
  function m(v) {
    let h = l.createCommandEncoder(),
      x =
        v === 0
          ? {
              querySet: t,
              endOfPassWriteIndex: 0,
            }
          : {
              querySet: t,
              beginningOfPassWriteIndex: 1,
            }
    ;(h
      .beginRenderPass({
        colorAttachments: i,
        timestampWrites: x,
      })
      .end(),
      v === 1 && (h.resolveQuerySet(t, 0, 2, r, 0), h.copyBufferToBuffer(r, 0, e, 0, 16)),
      l.queue.submit([h.finish()]))
  }
  function g() {
    u || ((u = !0), t.destroy(), s.destroy(), r.destroy(), e.destroy())
  }
  return {
    get pending() {
      return Number(f || !!d)
    },
    begin() {
      u || f || o++ % a || ((n = !0), m(0))
    },
    end(v, h) {
      n &&
        ((n = !1),
        (f = !0),
        m(1),
        e
          .mapAsync(GPUMapMode.READ)
          .then(() => {
            if (u) return
            let [x, y] = new BigUint64Array(e.getMappedRange())
            ;(e.unmap(), x > 0n && y > x && (d = [v, Number(y - x) / 1e6, h]), (f = !1))
          })
          .catch(g))
    },
    collect(v) {
      ;(d && v(...d), (d = null))
    },
    dispose: g,
  }
}
function jt(l, a) {
  let t = P(new _()),
    s = P(a.position).sub(tt),
    i = s.dot(s),
    r = ot.dot(s).div(i.add(0.06).sqrt()).add(0.27).saturate(),
    e = t.mul(r).div(i.mul(0.65).add(1)),
    o,
    n,
    f
  return (d) => {
    if (!o?.parent) {
      if (!d || ((o = l()), !o)) return
      ;((n = o.material.colorNode), (f = n.add(e)))
    }
    let u = d ? f : n
    if ((o.material.colorNode !== u && ((o.material.colorNode = u), (o.material.needsUpdate = !0)), !d))
      return
    let { r: m, g, b: v } = a.color
    t.value.set(m, g, v).multiplyScalar(0.38 * a.intensity)
  }
}
function Gt(l, a, t) {
  let s = Math.max(0, l.position.y - a.y - 1.65)
  ;((l.position.y += 0.48 / (1 + s)), (l.intensity = Math.min(16, t * (1.65 + 1.42 * s))))
}
function Is(l, a, { findTargets: t, findLamp: s } = {}) {
  let i = new He(9620735, 4.6),
    r = new Re(16777215, 0, 8, 1.55)
  ;((i.visible = r.visible = !1), l.add(i, r))
  let e = t && jt(t, r),
    o
  return {
    update(n, f, d, u = !0) {
      if (!(!f && !i.visible)) {
        if (((i.visible = r.visible = f), (r.intensity = 0), !f)) return e?.(!1)
        if (
          (i.position.set(-0.76, 0.32, -1).applyQuaternion(a.quaternion),
          (i.position.y = Math.max(0.16, i.position.y)),
          u)
        ) {
          s && !o?.parent && (o = s())
          let { focus: m, light: g } = d.illumination,
            v = g.length(),
            h = o?.parent.visible ? o.intensity * 0.72 : 0,
            x = v + h
          x > 0.001 &&
            (v > 0
              ? (r.position.copy(m), r.color.setRGB(g.x, g.y, g.z).multiplyScalar(1 / v))
              : (r.position.copy(o.position), r.color.copy(o.color)),
            h && v && (r.position.lerp(o.position, h / x), r.color.lerp(o.color, h / x)),
            Gt(r, n.hero, x))
        }
        e?.(!0)
      }
    },
    dispose() {
      ;(e?.(!1), l.remove(i, r), i.dispose(), r.dispose())
    },
  }
}
var Et = j(`
fn impactLens(st: vec2f, aspect: f32, well: vec4f, ring: vec4f) -> vec3f {
  let scale = vec2f(aspect, 1.);
  var shift = vec2f(0.);
  var exposure = 1.;
  if (well.w > 0.) {
    let delta = (st - well.xy) * scale;
    let d = length(delta) / max(well.z, .0001);
    let outside = smoothstep(1.04, 1.78, d);
    let falloff = (1. - smoothstep(1.72, 4.7, d)) * outside * well.w;
    let tangent = vec2f(-delta.y, delta.x);
    shift += (.048 * tangent - .063 * delta) * falloff;
    exposure -= (.21 * smoothstep(1.8, 4., d) + .14 * (1. - outside)) * well.w;
  }
  if (ring.w > 0.) {
    let delta = (st - ring.xy) * scale;
    let edge = length(delta) - ring.z;
    let pressure = exp(-abs(edge) * 51.) - .34 * exp(-abs(edge+.036) * 41.);
    shift += delta / max(.013, length(delta)) * (.007 * pressure * ring.w);
    exposure += pressure * ring.w * .34;
  }
  return vec3f(st + shift / scale, exposure);
}
`)
function gt() {
  let l = P(new se(0, 0, 0, 0)),
    a = P(new se(0, 0, 0, 0)),
    t = P(1),
    s = new _()
  function i(r, e, o, n, f) {
    if ((s.copy(e).applyMatrix4(r.matrixWorldInverse), s.z >= -0.25)) return
    let d = (-0.5 * r.projectionMatrix.elements[5]) / s.z
    f.set(0.5 + (s.x * d) / r.aspect, 0.5 - s.y * d, d * o, n)
  }
  return {
    well: l,
    ring: a,
    sample(r, e = T()) {
      let o = Et(e, t, l, a)
      return r.sample(o.xy).mul(o.z)
    },
    update(r, e, o, n) {
      if (
        ((l.value.w = a.value.w = 0),
        !!r &&
          ((t.value = r.aspect),
          n?.w > 0 && i(r, n, 0.365 * n.w, Y(n.w, 0.35, 2.8), l.value),
          o >= 0 && o < 0.36 && e.w > 0.7))
      ) {
        let f = Y(e.w, 0.7, 2.2) * Y(o, 0.36, 0.065) * Y(o, 0, 0.036)
        i(r, e, (0.23 + o * 11) * Math.sqrt(e.w), f, a.value)
      }
    },
  }
}
var vt = j(`
fn trace(idx: u32, exposure: f32, timing: vec4f, hit: vec4f, axis: vec4f,
         a: vec4f, b: vec4f, c: vec4f) -> vec4f {
  let rnd = random4(idx);
  let stream = select(0., .042, idx % 31u == 0u);
  let prev = exposure * (0.003 + (0.023 + stream) * rnd.w * rnd.w);
  let t = timing.x - prev;
  let mode = timing.z;
  let family = idx % 4u;
  let tau = 6.2831853;
  if (mode > 0.5 && family != 0u) {
    if (mode < 1.5) {
      // Spiralling accretion streams. A few wide, slow dust lanes
      // feed a thinner, faster incandescent belt near the black disk.
      if (a.w < 0.01) { return vec4f(0.); }
      let u = fract(rnd.x + t * (.32 + .19 * rnd.z));
      let arm = f32(idx % 11u) * tau / 11.;
      let loose = select(.16, .85, family == 3u);
      let twist = arm - t * .72 - 5.7 * u * u + loose * (rnd.y - .5);
      let radius = a.w * (.44 + (1.-u) * (1.14 + loose * (rnd.z-.5)));
      let whirl = radius * vec2f(cos(twist), sin(twist));
      let heave = sin(twist * 2. + arm + t * 1.23);
      let lift = smoothstep(0., .73, u);
      let y = mix(.045 + .09 * rnd.z, a.y + .23 * whirl.x, lift)
            + (1. - u) * a.w * (.2 * heave + (rnd.y - .5) * loose);
      let rad = sin(3.14159 * u) * smoothstep(.1, 1.1, a.w);
      return vec4f(a.x + whirl.x, max(.018, y), a.z + whirl.y, rad * (.36 + .78 * u * u));
    }
    // Three independent wakes follow the actual crystal noses all the
    // way from the hammer to their staggered landings.
    var nose = a;
    if (family == 2u) { nose = b; }
    if (family == 3u) { nose = c; }
    if (nose.w < .01) { return vec4f(0.); }
    let u = fract(rnd.x + t * (.44 + .57 * rnd.w));
    let angle = f32(idx % 5u) * tau / 5. + u * 5. + t * 2.8 + (rnd.y-.5) * 1.35;
    let r = nose.w * (.06 + .27 * sin(3.14159 * u) + rnd.z * rnd.z * .22);
    let h = u * (2.4 + rnd.y) * nose.w;
    let side = select(1., -1., family == 1u);
    let p = nose.xyz + vec3f(h * .27 + cos(angle) * r, h, h * .31 * side + sin(angle) * r);
    return vec4f(p, sin(3.14159*u) * (.18 + .49*rnd.y) * smoothstep(.08,.62,nose.w));
  }

  // Inertial sparks and stone-skimming ejecta. Grouped angles create
  // separate jets, each with a hot centre and a cooler outer spray.
  let age = timing.y - prev - .068 * rnd.x * rnd.x;
  if (age <= 0. || hit.w <= 0.) { return vec4f(hit.xyz, 0.); }
  let jet = random4(idx % 29u + u32(timing.w));
  let major = smoothstep(1.25, 2.18, hit.w);
  let angle = tau * jet.x + (rnd.z-.5) * (.05 + .64 * rnd.y);
  let radial = vec2f(cos(angle), sin(angle));
  let speed = (3.2 + 9.7 * jet.y) * (.46 + .69 * rnd.y) * sqrt(hit.w);
  let travel = (1. - exp(-2.3 * age)) * speed * .435;
  let spread = radial + axis.xz * (1. - major) * .72;
  let vy = ((jet.z * jet.z * 9.8 + .42) * rnd.w + axis.y * 1.8 * (1.-major)) * sqrt(hit.w);
  let gravity = 24.;
  let h = max(.01, hit.y - .02);
  let impact = sqrt(vy * vy + 2. * gravity * h);
  let floorTime = (vy + impact) / gravity;
  let bounce = max(0., age - floorTime);
  let height = select(h + age * (vy - .5 * gravity * age),
                      bounce * (.32 * impact - .5 * gravity * bounce), age > floorTime);
  let pos = hit.xz + spread * travel * (1. - .23 * bounce);
  let life = (.36 + .71 * rnd.z) * (.81 + .49 * major);
  let fade = (1. - smoothstep(.04, life, age)) * (1. - smoothstep(.04, .38, bounce));
  return vec4f(pos.x, max(0., height) + .02, pos.y, fade * (.14 + 1.41 * rnd.y) * mix(.61, 1., major));
}

fn random4(index: u32) -> vec4f {
  var n = index * 747796405u + 2891336453u;
  n = ((n >> ((n >> 28u) + 4u)) ^ n) * 277803737u;
  n = (n >> 22u) ^ n;
  return vec4f((vec4u(n) >> vec4u(0u, 8u, 16u, 24u)) & vec4u(255u)) / 256.;
}
`),
  Vt = j(`
fn streak(head: vec4f, tail: vec4f, st: vec2f, size: f32) -> vec4f {
  let d = head.xy - tail.xy + vec2f(.00003,.00001);
  let lengthPx = length(d);
  let dir = d / max(lengthPx, .000001);
  let stretch = min(lengthPx, .51);
  let side = vec2f(-dir.y, dir.x) * (st.x - .5) * size;
  let offset = dir * (size * .65 * (2. * st.y - 1.) - stretch * (1. - st.y));
  return vec4f(head.xy + offset + side, head.zw);
}
`),
  qe = 16384
function xt(l) {
  let a = Ce(qe, 'vec4'),
    t = Ce(qe, 'vec4'),
    s = Array.from(
      {
        length: 6,
      },
      () => P(new se(0, 0, 0, 0)),
    ),
    [i, , r] = s,
    e = me(() => {
      let G = vt(W, 0, ...s),
        K = vt(W, 1, ...s)
      ;(a.element(W).assign(G), t.element(W).assign(G.xyz.distance(K.xyz).greaterThan(0.78).select(G, K)))
    })().compute(qe),
    o = new Qe().copy(new _e())
  ;(o.setAttribute('head', a.value), o.setAttribute('tail', t.value))
  let n = new ye()
  Object.assign(n, {
    transparent: !0,
    depthWrite: !1,
    blending: ne,
    side: Ue,
    forceSinglePass: !0,
    fog: !1,
  })
  let f = M('head', 'vec4'),
    d = M('tail', 'vec4'),
    u = (G) => $e.mul(N(G.xyz, 1)),
    m = u(f),
    g = u(d),
    v = W.toFloat().mul(0.618034).fract(),
    h = v.pow(9),
    x = h.mul(0.026).add(0.0095).mul(f.w.saturate().sqrt())
  n.vertexNode = ge.mul(Vt(m, g, T(), x))
  let y = w(c(2.9, 0.27, 0.022), c(3.8, 2.1, 0.73), v),
    b = w(c(0.15, 0.42, 3.4), c(0.62, 3.4, 4.8), v),
    q = w(c(0.63, 0.063, 2.7), c(2.5, 0.56, 4.1), v),
    z = W.mod(4).equal(3).and(i.z.equal(1)).or(r.w.equal(2)).select(q, r.w.equal(1).select(b, y)),
    B = pe(z.mul(f.w).mul(h.mul(1.8).add(0.63)).mul(m.z.negate().smoothstep(0.27, 1.55))),
    V = T().x.mul(2).sub(1).abs().oneMinus().saturate(),
    Q = V.mul(V),
    L = T().y.smoothstep(0, 0.7).mul(T().y.smoothstep(0.72, 1).oneMinus())
  n.fragmentNode = N(B.mul(Q.mul(L)), 1)
  let A = new Oe(o, n)
  return (
    (A.name = 'Hammer particle trails'),
    (A.frustumCulled = !1),
    (A.visible = !1),
    (A.renderOrder = 17),
    l.add(A),
    {
      values: s.map((G) => G.value),
      prepare: (G) => G.compileComputeAsync(e),
      draw(G, K) {
        ;((A.visible = K > 0), A.visible && ((e.count = o.instanceCount = Math.min(qe, K)), G.compute(e)))
      },
      dispose() {
        ;(A.removeFromParent(), e.dispose(), o.dispose(), n.dispose())
      },
    }
  )
}
var Dt = new Set(['launch', 'guard', 'parry', 'throw', 'wave', 'air', 'plunge', 'comet']),
  Ut = new Set(['surge', 'skybreak']),
  yt = [
    [1.24, 0.33, 0.066],
    [0.11, 0.59, 1.29],
    [0.65, 0.103, 1.41],
  ]
function $s(l, a) {
  let t = gt(),
    s = xt(l),
    [i, r, e, ...o] = s.values,
    n = new _(),
    f = new _(),
    d = new _(),
    u,
    m,
    g,
    v,
    h
  function x(k, z) {
    ;((u = z),
      (m = k?.key === 'world' ? 1 : k?.key === 'comet' ? 2 : 0),
      (g = Dt.has(k?.key) ? 1 : Ut.has(k?.key) ? 2 : 0))
  }
  function y(k, z) {
    for (let B of o) B.w = 0
    ;((v = k), (h = z), k && x(k.clip.effect.skill, k.cues))
  }
  function b(k, z, B) {
    let V = h ? d.copy(z).applyQuaternion(h.quaternion).add(h.position) : z
    o[k].set(V.x, V.y, V.z, B)
  }
  function q(k, z) {
    ;(y(), x(k, k?.beats && z ? Ke(k, z) : null))
  }
  return {
    prepare: s.prepare,
    refract: t.sample,
    illumination: {
      focus: f,
      light: n,
      well: t.well,
    },
    fields: {
      begin: y,
      clear: q,
      sun(k, z) {
        b(0, k, z)
      },
      crystal: b,
    },
    reset: q,
    update(k, z, B, V, Q, L = !0) {
      n.setScalar(0)
      let A = 0
      if (V && u) {
        let G = v?.time ?? z.clock,
          K = 0.6 + 0.4 * (v?.power ?? z.charge ?? 1),
          U = u.findLast((I) => I.time <= G && (!v || I.worldHit)),
          ee = U ? G - U.time : 2,
          Ne = U && ee < 1.4 ? U.size * K : 0,
          Ve = (v ?? z).clip.seconds,
          Te = v?.tail ? Y(ee, 1.35, 0.88) : Y(G, Ve, Ve - 0.2)
        if ((i.set(G + (v?.held ?? z.holdTime ?? 0), ee, m, U?.seed ?? 0), (r.w = 0), Ne > 0)) {
          let I = v ? (U.major ? U.worldHead : U.worldHit) : U.p,
            te = v ? U.worldAxis : U.axis
          ;(r.set(I.x, I.y, I.z, Ne * Te),
            e.set(te.x, te.y, te.z, g),
            f.copy(I),
            n.fromArray(yt[g]).multiplyScalar(Ne * 3.4 * Ye(ee, -0.01, 0.016, 0.061, 0.47) * Te),
            (A = U.major ? 16384 : U.block ? 512 : U.last ? 2048 : 1024))
        }
        if (m && o.some((I) => I.w > 0) && ((A = 16384), n.lengthSq() < 0.06 && ee > 0.36)) {
          let I = o.findLast((te) => te.w > 0)
          ;(f.copy(I), n.fromArray(yt[g]).multiplyScalar(I.w * 0.52 * Te))
        }
        ;(B.shadow <= 1024 && (A /= 2), B.bloom || (A /= 2))
      }
      ;(t.update(L && A && B.bloom ? Q : null, r, i.y, m === 1 ? o[0] : null),
        a.setLight(f, n),
        s.draw(k, L ? A : 0))
    },
    dispose: s.dispose,
  }
}
var wt = j(`
fn hammerBrush(p: vec2f, light: vec3f, brush: vec2f, clock: f32, strength: f32) -> vec4f {
  let m = brush.x;
  let a = brush.y;
  var color: vec4f;
  if (m < .5) { color = basalt(p, a, light); }
  else if (m < 2.5) { color = sweep(p, a, light, clock); }
  else if (m < 4.5) { color = shatter(p, a, light); }
  else if (m < 5.5) { color = shock(p, a, light); }
  else if (m < 6.5) { color = facet(p, a, light); }
  else if (m < 7.5) { color = flame(p, light, clock); }
  else if (m < 8.5) {
    let w = a * (.59 + .41 * saturate(.94 * dot(p, p)));
    color = vec4f(light * w, w);
  }
  else if (m < 9.5) { color = vec4f(0., 0., 0., sq(saturate(1. - dot(p, p))) * a); }
  else if (m < 10.5) { color = gravity(p, a, light.r); }
  else if (m < 12.5) { color = rush(p, a, light, clock); }
  else if (m < 13.5) { color = compressAir(p, a, light); }
  else if (m < 14.5) { color = vec4f(light * a, a); }
  else { color = eclipseInk(p, a, light.r); }
  return color * strength;
}

fn hash(p: vec2f) -> f32 {
  let q = fract(p.xyx * vec3f(.1031, .1030, .0973));
  let h = q + vec3f(dot(q, q.yzx + vec3f(33.33)));
  return fract((h.x + h.y) * h.z);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.), vec2f(1.), fract(p));
  let row0 = mix(hash(i), hash(i + vec2f(1., 0.)), f.x);
  let row1 = mix(hash(i + vec2f(0., 1.)), hash(i + vec2f(1.)), f.x);
  return mix(row0, row1, f.y);
}

// The material selector is constant across each primitive. Its UV derivatives
// are local to that primitive, including the helper lanes along triangle edges.
fn line(d: f32, w: f32) -> f32 {
  let aa = max(fwidth(d) * .54, .0001);
  return (1. - smoothstep(max(0., w * .64 - aa), w + aa, abs(d))) * min(1., w * 1.45 / aa);
}

fn sq(x: f32) -> f32 { return x * x; }
fn fade(v: f32) -> f32 { return 1. - smoothstep(.76, 1., v); }

fn basalt(p: vec2f, heat: f32, light: vec3f) -> vec4f {
  let dist = max(abs(p.x), abs(p.y));
  let grain = noise(p * 31.);
  let f = noise(p * 3.7) * .62 + noise(p * 12.) * .28 + grain * .10;
  let edge = smoothstep(.92, 1.01, dist + .12 * (f - .5) + .093 * grain);
  let cracks = line(f + .31 * p.y - .43, .014) * smoothstep(.6, 1.4, heat);
  let shelf = floor(f * 5.) * .2;
  let stone = mix(vec3f(.004, .003, .009), vec3f(.087, .075, .11), sq(shelf) * (.61 + .62 * grain));
  let hot = light * (.05 + .27 * f + heat * (edge * 1.8 + cracks * 1.23) * f);
  return vec4f(stone + hot, 1.);
}

fn sweep(p: vec2f, seed: f32, light: vec3f, clock: f32) -> vec4f {
  let s = p.x;
  // Negative seed selects the painted edge on the two lab cuts.
  if (seed < 0.) {
    let v = p.y + .065*sin(6.*s-clock*3.);
    let inner = line(v-.21,.083);
    let cut = line(v+.42,.024) + line(v-.72,.025);
    let env = smoothstep(.01,.68,s)*smoothstep(0.,.092,1.-s);
    let tail = smoothstep(-.78,.2,v)*(1.-smoothstep(.25,.45,v));
    let strokes = .72+.28*sin(47.*v-s*9.+clock*6.);
    let heat = light*(tail*strokes*1.65+inner*2.+cut*1.48);
    let glint = vec3f(1.38,1.06,.49)*min(length(light),1.)*(inner+cut*.68);
    return vec4f((heat+glint)*env,env*saturate(tail*.83+inner+cut));
  }
  let t = s * 6. + seed * 2.5 - clock * 3.7;
  let f = noise(vec2f(t, p.y * 3.));
  let v = p.y + .15 * (f - .5) * (1. - s);
  let threads = noise(vec2f(t * .86, 19. * v + s * .9));
  let env = smoothstep(0., .62, s) * smoothstep(0., .135, 1. - s) * fade(abs(p.y));
  let wisp = v + .087 * sin(7. * s + seed + clock * 3.) + .13 * (threads - .5);
  let veil = smoothstep(.15, .65, threads * .64 + f * .33 + .24 * s);
  let white = line(wisp - .47, .052) + .57 * line(wisp + .51, .017);
  let body = pow(saturate(1. - abs(v)), 1.6) * (.18 + threads * 1.23) * smoothstep(.08, .8, s + f * .27 - .1);
  let helix = line(v - .56 * sin(4. * s + seed), .023);
  let peak = min(length(light), 1.);
  let stream = light * (body * (.57 + .76 * veil) + white * 1.46 + helix * .53)
             + peak * vec3f(.68, .83, 1.) * sq(white);
  return vec4f(stream * env, saturate(env * (body * .75 + white * .67)) * peak);
}

fn shatter(p: vec2f, age: f32, light: vec3f) -> vec4f {
  let r = length(p);
  if (r > 1.) { return vec4f(0.); }
  let d = p / max(.001, r);
  let f = noise(p * 5. + vec2f(.7));
  let g = noise(p * 23.);
  let rad = r + .05 * (f - .5) + .022 * (g - .5);
  let cover = saturate(age * 5.5 - rad * 1.12);
  let cut = noise(d * 4.8 + p * 1.54) + .116 * (g - .5) + .041 * (noise(p * 54.) - .5);
  let lava = line(cut - .48, max(.001, .037 * (1. - r) + .004)) * .96
           + line(noise(p * 6.4) + g * .13 - .46, .028) * .52 * fade(1.3 * r);
  let a = fade(age) * fade(r) * saturate(cover * 6.) * fade(rad + age * .31);
  let crater = smoothstep(.08, .25, rad) * (1. - smoothstep(.57, .95, rad));
  let molten = light * (lava * (.47 + 1.32 * f) * crater + exp(-rad * 7.) * 1.3);
  return vec4f((vec3f(.028, .014, .04) * g + molten) * a, a * saturate(.89 + f * .1) * (.92 - .47 * age));
}

fn shock(p: vec2f, age: f32, light: vec3f) -> vec4f {
  let r = length(p);
  if (r < .46 || r > .966) { return vec4f(0.); }
  let d = p / max(.001, r);
  let f = noise(8. * d + p * 5. - vec2f(age * 1.9));
  let g = noise(31. * d - p * 8. + vec2f(age * 7.));
  let delta = r - .765 + .078 * (f - .5) + .03 * (g - .5);
  let rim = line(delta, .022) * (.58 + f) + line(delta - .092, .006);
  let cloud = line(delta + .073, .19) * f * g;
  let spray = smoothstep(.45, .88, g) * line(delta + .065, .115);
  let a = rim + .73 * cloud + .52 * spray;
  return vec4f(light * (a + .41 * rim) + vec3f(.14, .15, .18) * cloud, saturate(a) * .53) * fade(age);
}

fn facet(p: vec2f, hot: f32, light: vec3f) -> vec4f {
  let edge = smoothstep(.83, 1., max(abs(p.x), abs(p.y)));
  let beam = line(p.x + p.y * .22 - .1, .08);
  let striation = noise(vec2f(p.x * 21. + p.y * 3., p.y * 2.));
  let color = light * (.21 + .52 * striation + .4 * p.y + hot * (edge + beam * .32));
  return vec4f(max(vec3f(0.), color), .73 + .27 * edge);
}

fn flame(p: vec2f, light: vec3f, clock: f32) -> vec4f {
  let y = p.y * .5 + .5;
  let n = noise(vec2f(p.x * 3., y * 2. - clock * 6.));
  let f = noise(vec2f(p.x * 9. + n, y * 3. - clock * 9.));
  let fall = 1. - y;
  let d = abs(p.x + (n - .5) * y * .64);
  let k = saturate(1. - d * 1.4 / max(.01, fall)) * (.28 + n * .58 + f * .6)
        * smoothstep(0., .09, y) * fall * fade(abs(p.x));
  return vec4f(light * (k * 2.7 + sq(k) * 1.25) + vec3f(.65, .7, .86) * sq(k), saturate(k) * .86);
}

fn rotateBy(v: vec2f, a: f32) -> vec2f {
  let c = cos(a);
  let s = sin(a);
  return vec2f(c * v.x - s * v.y, s * v.x + c * v.y);
}

// A black cutout at the same radius as the orbiting particles. Two
// concentric torn edges turn independently around the gold crescent.
fn eclipseInk(p: vec2f, phase: f32, gain: f32) -> vec4f {
  let r = length(p);
  if (r > .68) { return vec4f(0.); }
  let axis = p / max(.001, r);
  let cut = noise(rotateBy(axis * 13., phase * .29 - 3.2 * r));
  let notch = noise(rotateBy(axis * 22., -phase * .47 + 2.9 * r));
  let margin = .411 + .19 * cut * cut + .066 * notch;
  let edge = 1. - smoothstep(margin-.007, margin, r);
  let paper = vec3f(.008,.002,.023);
  let iris = mix(vec3f(.47,.036,1.49), vec3f(2.3,.29,.018), smoothstep(-.3,.7,axis.y-axis.x));
  let blade = 1. - smoothstep(.398,.406,r-.064*notch);
  let border = 1. - smoothstep(.38,.386,r-.015*cut);
  let crescent = smoothstep(.344,.352,length(p+vec2f(-.016,.014)));
  let inside = mix(paper,vec3f(2.8,1.09,.092),crescent);
  let rim = mix(inside, vec3f(4.,3.2,1.83), smoothstep(.359,.364,r));
  let outer = mix(paper,iris,blade);
  return vec4f(mix(outer,rim,border),1.) * (gain * edge);
}

fn gravity(uv: vec2f, phase: f32, gain: f32) -> vec4f {
  let p = rotateBy(uv, -.21 - .085 * sin(phase * 1.5));
  let r = length(p);
  if (r > 1.) { return vec4f(0.); }
  let d = p / max(r, .0001);
  let x = r - .365;
  let turbulence = noise(rotateBy(d * 8., phase * .45 - 2.8 * r));
  let corona = noise(rotateBy(d * 24., phase * .34 - 1.22 * r) + vec2f(turbulence));
  let veil = exp(-max(x, 0.) * (9. - 5. * turbulence)) * sq(corona * .66 + turbulence * .7);
  let rim = line(x, .005) + .22 * line(x - .018, .004);
  let day = smoothstep(-.003, .006, x);
  let heat = smoothstep(-.7, 1., d.x * .53 + d.y * .84);
  let hue = mix(vec3f(.47, .045, 1.12), vec3f(1.5, .275, .014), heat);
  let aura = hue * (veil * 1.46 + corona * exp(-abs(x) * 39.) * 1.6);
  let dark = vec3f(.001, .00015, .004) + hue * (.27 * line(x + .024, .002) + .029 * exp(-abs(x) * 14.));
  let sky = mix(dark, aura, day) + mix(vec3f(1.7, .61, 2.7), vec3f(3.7, 2.2, 1.), heat) * rim;
  let disk = vec2f(p.x, p.y * 5.3 + .25);
  let dist = length(disk);
  let flow = phase * 1.98 - .87 * dist;
  let plane = rotateBy(disk / max(.01, dist), flow);
  let f = noise(plane * 3.6 + vec2f(dist * 16.));
  let g = noise(plane * 8.7 + vec2f(dist * 47. + f * .7));
  let streak = pow(.59 * f + .66 * g, 3.) + .17;
  let mask = smoothstep(.38, .46, dist) * (1. - smoothstep(.52, 1.03, dist));
  let visible = mix(day, 1., 1. - smoothstep(-.065, -.031, p.y));
  let plasma = mix(vec3f(.97, .13, .018), vec3f(1.44, .81, .36), saturate((.9 - dist) * 1.24 + f * .38));
  let sheet = mask * visible * streak;
  let gleam = exp(-abs(p.y + .083) * 98.) * exp(-abs(p.x - .37) * 5.);
  let light = sheet * 2.08 + .88 * gleam;
  let color = sky + plasma * light * .75 + vec3f(1.1, .84, .52) * sq(light) * .23;
  return vec4f(color, max(1. - day, saturate(veil + sheet + .4 * rim))) * fade(r) * gain;
}

fn rush(uv: vec2f, seed: f32, light: vec3f, clock: f32) -> vec4f {
  let s = uv.x;
  let y = uv.y;
  let run = s * 5.3 + seed - clock * 3.45;
  let n = noise(vec2f(run, y * 3.));
  let tide = noise(vec2f(run * .53, y * 7. + n * 2.));
  let v = y + .47 * (n - .5) + .26 * (tide - .5);
  let warp = noise(vec2f(run * 1.59, v * 15. + n * 3.));
  let filament = noise(vec2f(run * 1.88, v * 37. + warp * 2.));
  let mask = smoothstep(0., .54, s) * (1. - smoothstep(.87, 1., s)) * fade(abs(y));
  let crest = line(v - .22, .024) + .42 * line(v - .37, .012);
  let plume = saturate(1. - abs(v + .08) * 1.2);
  let fire = smoothstep(.26, .94, plume * (.67 * warp + .36 * n + .37 * tide + .35 * filament));
  let smoke = .23 * plume * warp;
  let hot = mix(light, light * vec3f(1.4, 3., 4.6), fire);
  let rgb = hot * (fire * 1.4 + smoke) + light * crest * 1.45;
  return vec4f(rgb, saturate(fire * .73 + smoke + crest * .42) * min(1., length(light))) * mask;
}

fn compressAir(p: vec2f, age: f32, light: vec3f) -> vec4f {
  let y = p.y;
  let r = abs(y);
  let q = 1. - sq(1. - age);
  let grain = noise(vec2f(y * 12., age * 3.));
  let ridge = .09 + .53 * q - (.63 + .31 * q) * y * y;
  let d = p.x - ridge + (.014 + .071 * age) * (grain - .5);
  let width = (.051 - .033 * age) * (1.15 - .68 * r);
  let face = line(d, width);
  let split = line(d + .082 + .075 * grain + q * .08, width * .54);
  let rim = line(d - .062 - q * .081, width * .42);
  let ribs = noise(vec2f(y * 43. + 3. * d, grain + age * 4.));
  let dust = saturate(1. - abs(d + .15 + grain * .12) * 2.2) * saturate(.24 + ribs - .72 * age);
  let core = face * (.66 + .7 * grain) + split * ribs + rim * .67;
  let flash = exp(-4.2 * abs(d)) * sq(1. - age);
  let rgb = light * (core * 1.7 + .44 * flash + .23 * dust * ribs) + vec3f(1., .92, .72) * face * flash * .8;
  return vec4f(rgb, saturate(.76 * dust + .51 * core)) * fade(r) * fade(abs(p.x)) * (1. - age);
}
`)
var It = j(`
fn combatLight(p: vec2f, light: vec3f, brush: vec2f) -> vec4f {
  if (brush.x < .5) {
    let edge = max(0., 1. - dot(p, p));
    return vec4f(light * edge * edge, 1.);
  }
  if (brush.x < 3.5) {
    let across = saturate(1. - abs(p.y));
    return vec4f(light * across * across, 1.);
  }
  let q = abs(p);
  let falloff = 1. - min(length(p), 1.);
  let core = max(0., 1. - 5. * dot(q, q));
  let ray = exp(-30. * min(q.x, q.y)) + .55 * exp(-32. * abs(q.x - q.y));
  let glow = core * core * core * vec3f(2.8, 2.1, 1.25) + vec3f(ray * falloff * falloff * 3.);
  return vec4f(light * glow, 1.);
}
`),
  Ee = j(`
fn mist(p: vec2f, light: vec3f, brush: vec2f, clock: f32) -> vec4f {
  let n = cloud(p * 2.1 + vec2f(brush.y, -clock * .61));
  let f = cloud(4. * p + vec2f(n * 3. - clock * .37));
  let foam = smoothstep(.11, .81, 1. - dot(p, p) + .6 * (n - .5))
           * smoothstep(.16, .78, n * .33 + f * .67)
           * (1. - smoothstep(.54, .99, dot(p, p)));
  return vec4f(light * foam * (.05 + f * f * .65), foam * .9 * min(1., length(light) * 2.));
}

fn hash(p: vec2f) -> f32 {
  let q = fract(p.xyx * vec3f(.1031, .11369, .13787));
  let h = q + vec3f(dot(q, q.yzx + vec3f(19.19)));
  return fract((h.x + h.y) * h.z);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.), vec2f(1.), fract(p));
  let row0 = mix(hash(i), hash(i + vec2f(1., 0.)), f.x);
  let row1 = mix(hash(i + vec2f(0., 1.)), hash(i + vec2f(1.)), f.x);
  return mix(row0, row1, f.y);
}

fn cloud(p: vec2f) -> f32 {
  let m = mat2x2f(1.68, 1.21, -1.21, 1.68);
  return .55 * noise(p) + .29 * noise(m * p) + .16 * noise(m * m * p);
}
`)
function bt(l, a, t) {
  let s = l.material
  if (!s?.isShaderMaterial) return
  let i = l.name === 'Hammer fragments',
    r = l.name === 'Skill surfaces'
  if (!i && !r && l.name !== 'Duskward \u2022 Combat light') return
  let e = new ye(),
    o = P(s.uniforms.clock.value)
  ;((e.uniforms = {
    clock: o,
  }),
    (e.name = l.name),
    (e.side = s.side),
    (e.fog = s.fog),
    (e.transparent = s.transparent),
    (e.forceSinglePass = s.forceSinglePass),
    (e.depthWrite = s.depthWrite),
    (e.blending = s.blending),
    (e.blendSrc = s.blendSrc),
    (e.blendDst = s.blendDst))
  let n = M('position', 'vec3'),
    f = M('brush', 'vec2'),
    d = et.mul(N(n, 1)),
    u = f.x.greaterThan(7.5).and(f.x.lessThan(8.5)),
    m = u.select(1, p(0.34, 1.35, d.z.negate())),
    g = pe(M('radiance', 'vec3').mul(m))
  ;((e.vertexNode = u.select(N(n.xy, 5e-4, 1), ge.mul(d))),
    i
      ? ((e.uniforms.strength = P(s.uniforms.strength.value)),
        (e.fragmentNode = wt(T(), g, f, o, e.uniforms.strength)))
      : r
        ? (e.fragmentNode = (t ?? Ee)(T(), g, f, o))
        : (e.fragmentNode = a ? a(T(), g, f, o) : It(T(), g, f)),
    (l.material = e),
    s.dispose())
}
function rl(l, a, t) {
  for (let s of l.children)
    if (s.name === 'Skill preview' || s.name === 'Combat skills') for (let i of s.children) bt(i, t && a, t)
    else s.name === 'Duskward \u2022 Combat light' && bt(s, a)
}
var cl = j(`
fn combatBrush(p: vec2f, light: vec3f, brush: vec2f, clock: f32) -> vec4f {
  let a = brush.x;
  let t = brush.y;
  let across = saturate(1. - abs(p.y));
  let profile = across * across;
  let d = length(p);
  let footprint = max(.0001, fwidth(d));
  var glow = light;
  if (a < .5) {
    let edge = max(0., 1. - dot(p,p));
    glow *= edge * edge;
  } else if (a < 1.5) {
    let mist = brushNoise(p*vec2f(17.,6.) + clock*vec2f(-3.,1.5));
    let edge = exp(-abs(p.y - .875 + .035 * (mist - .5)) * 35.);
    let twist = pow(abs(sin(p.y*37.3 + mist*1.5)),19.);
    let reach = smoothstep(.01,.73,p.y)*(1.-smoothstep(.937,1.,p.y));
    let sheet = .13 + smoothstep(.05,.54,p.x)*(.24+.74*mist)+twist*.45;
    glow *= max(0.,1.-p.x)*reach*(vec3f(sheet*(.43+.73*mist))+edge*vec3f(4.,5.3,11.));
  } else if (a < 2.5) {
    let mist = brushNoise(p * vec2f(6.,18.) - vec2f(clock*6.,0.));
    glow *= vec3f(profile*(.25+mist*.36) + profile*profile*1.1) + pow(profile,9.)*vec3f(3.2,4.5,13.);
  } else if (a < 3.5) {
    glow *= profile;
  } else if (a < 4.5) {
    let f = brushNoise(p*2.7 + vec2f(clock*.3,-clock));
    let shape = saturate(1.-dot(p,p)) * smoothstep(.1,.8,f);
    glow *= shape*shape;
  } else if (a < 5.5) {
    let theta = atan2(p.y,p.x+.00001);
    let rim = brushBand(d,.988,.006,footprint);
    let split = brushBand(d,.937,.0024,footprint);
    let rune = smoothstep(.88,.9,d)*(1.-smoothstep(.94,.945,d))
       *pow(abs(cos(theta*16.+clock*.4)),42.);
    let fill = brushBand(d,.98*t,.012,footprint);
    let pulse = .94+.06*sin(27.*clock);
    let red = step(d,.99)*(.026+.135*t+.28*pow(min(d,1.),6.));
    let sweep = .105*smoothstep(.98*t-.03,.98*t,d)*step(d,.989);
    glow *= pulse*(red+sweep+rim*2.+split*.74+rune*1.2+fill*1.15);
  } else if (a < 6.5) {
    let edge = brushBand(d,.94,.011,footprint);
    let ripple = brushBand(d,.83,.0033,footprint);
    let inner = step(d,.95)*pow(min(1.,d/.95),15.);
    glow *= edge*2.3+ripple*.42+inner*.46;
  } else if (a < 7.5) {
    let streak = brushNoise(vec2f(p.y*37.,p.x*2.-clock*4.));
    let rays = brushNoise(vec2f(p.y*93.,p.x*5.-clock*7.));
    glow *= (1.-smoothstep(.52,1.,p.x))*profile*(.4+2.75*streak*streak+.72*rays+3.4*pow(profile,10.));
  } else if (a < 8.5) {
    glow *= profile * max(0.,1.-p.x*p.x);
  } else if (a < 9.5) {
    let theta = atan2(p.y,p.x+.00001)+t;
    let facets = cos(6.*theta);
    let ticks = step(.57,cos(48.*theta))*smoothstep(.795,.835,d)*(1.-smoothstep(.88,.9,d));
    let petals = brushBand(d,.58+.14*facets,.008,footprint)+brushBand(d,.58-.14*facets,.005,footprint);
    let gate = smoothstep(-.66,-.51,facets);
    let rim = brushBand(d,.955,.008,footprint)*gate+brushBand(d,.914,.002,footprint)+brushBand(d,.79,.005,footprint)*.75;
    let nodes = length(vec2f(d-.855,.15*sin(3.*theta)));
    glow *= rim+petals*.65+ticks*.53+brushBand(nodes,.058,.009,footprint)*1.8+brushBand(d,.367,.004,footprint);
  } else if (a < 10.5) {
    let q = abs(p);
    let falloff = 1.-min(d,1.);
    let core = max(0.,1.-5.*dot(q,q));
    let ray = exp(-30.*min(q.x,q.y))+.55*exp(-32.*abs(q.x-q.y));
    glow *= core*core*core*vec3f(2.8,2.1,1.25)+vec3f(ray*falloff*falloff*3.);
  } else {
    let age = saturate(p.x);
    let run = age-clock*5.88;
    let eddy = brushNoise(vec2f(8.*run,p.y*6.-age*3.));
    let wake = brushNoise(vec2f(17.*run+eddy,29.*p.y+2.3*eddy));
    let sparks = brushNoise(vec2f(26.*run,p.y*91.+4.*eddy));
    let filaments = pow(sparks,5.)*(.45+2.*wake);
    let rim = exp(-abs(p.y-.86+.092*(eddy-.5))*33.);
    let heat = smoothstep(.32,.91,wake+.17*(eddy-.5)-age*.16);
    let mask = smoothstep(.22,.81,p.y)*(1.-smoothstep(.9,1.,p.y));
    let body = .083+heat*.9+filaments+rim*1.33;
    glow *= mask*(1.-age)*body*vec3f(1.21,.72+rim*3.6+heat,.44+rim*8.);
  }
  return vec4f(glow,1.);
}

fn brushHash(p: vec2f) -> f32 {
  let h = fract(p.xyx * vec3f(.1031,.1030,.0973));
  let q = h + vec3f(dot(h,h.yzx + vec3f(33.33)));
  return fract((q.x+q.y)*q.z);
}

fn brushNoise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.),vec2f(1.),fract(p));
  return mix(mix(brushHash(i),brushHash(i+vec2f(1.,0.)),f.x),
             mix(brushHash(i+vec2f(0.,1.)),brushHash(i+vec2f(1.)),f.x),f.y);
}

fn brushBand(d: f32, r: f32, thickness: f32, footprint: f32) -> f32 {
  return (1.-smoothstep(thickness,thickness+footprint,abs(d-r))) * min(1.,thickness*3./footprint);
}
`)
var ul = j(
  `
fn skillSurfaces(p: vec2f, light: vec3f, brush: vec2f, clock: f32) -> vec4f {
  let kind = brush.x;
  let a = brush.y;
  let pixel = max(vec2f(.00001), fwidth(p));
  let aa = .7 * max(pixel.x, pixel.y);
  var color: vec4f;
  if (kind < 1.) { color = silk(p, light, clock, a, pixel); }
  else if (kind < 2.5) { color = seal(p, light, a, aa); }
  else if (kind < 3.5) { color = surge(p, light, clock, aa); }
  else if (kind < 4.5) { color = glass(p, light, clock, a, aa); }
  else if (kind < 5.5) { return mist(p, light, brush, clock); }
  else if (kind < 6.5) { color = blade(p, light, a, aa); }
  else if (kind < 8.) { color = impact(p, light, a); }
  else if (kind < 9.5) { color = feather(p, light, a, pixel); }
  else if (kind < 10.5) { color = scales(p, light, clock, a, pixel); }
  else { color = gilt(p, light, clock, a, pixel.y); }
  return vec4f(color.rgb, color.a * min(1., length(light)*2.));
}

fn stroke(d: f32, w: f32, aa: f32) -> f32 {
  return (1.-smoothstep(w-aa,w+aa,abs(d))) * min(1.,w*1.9/aa);
}

fn pulse(d: f32, w: f32) -> f32 {
  return exp(-abs(d)/w);
}

fn petal(p: vec2f, w: f32, h: f32) -> f32 {
  return abs(p.x)/w+abs(p.y)/h-1.;
}

fn silk(p: vec2f, light: vec3f, clock: f32, age: f32, pixel: vec2f) -> vec4f {
  let x = p.x;
  let y = .5+.5*p.y;
  let flow = 2.4*x-clock*2.8-age;
  let n = cloud(vec2f(flow,y*3.));
  let swirl = (n-.5)*(.44-.29*x);
  let rim = y-.866+swirl*.14;
  let strands = noise(vec2f(flow*2.,y*38.+swirl*7.));
  let layer = cloud(vec2f(flow*2.1,(y+swirl*.44)*12.));
  let ends = smoothstep(0.,.28+swirl*.32,x)*smoothstep(0.,mix(.045,.16,layer),1.-x);
  let fade = ends*smoothstep(0.,.46,y)*(1.-smoothstep(.92,1.,y));
  let erosion = smoothstep(.28,.67,layer*.82+x*.24+y*.1);
  let fiber = pow(.5+.5*sin(y*53.+swirl*13.+flow),10.);
  let filaments = .08+.58*strands*strands+.36*fiber;
  let body = (.035+filaments*erosion)*(.34+n)*(.28+.59*y);
  let aa = .35*pixel.y+.08*pixel.x;
  let edge = pulse(rim,.045)+stroke(rim,.007,aa)*1.93+stroke(rim+.087,.003,aa)*.55;
  var color = light*(body+edge+filaments*pulse(y-.58+swirl,.086)*.48);
  color += mix(normalize(light+vec3f(.00001)),vec3f(1.),.42)*stroke(rim-.051,.0035,aa)*length(light);
  return vec4f(color*fade,.46*fade*erosion);
}

fn seal(p: vec2f, light: vec3f, spin: f32, aa: f32) -> vec4f {
  let r = length(p);
  let a = atan2(p.y,p.x+.00001)+spin;
  let sector = 3.14159265/6.;
  let q = (fract(a/sector+.5)-.5)*sector;
  let cell = r*vec2f(sin(q),cos(q));
  var gold = stroke(r-.92,.003,aa)+stroke(r-.89,.008,aa)+stroke(r-.62,.003,aa);
  let ticks = stroke(sin(a*72.),.17,aa*84.)*smoothstep(.801,.81,r)*(1.-smoothstep(.87,.88,r));
  let needle = petal(cell-vec2f(0.,.705),.045,.276);
  let leaf = petal(cell-vec2f(0.,.56),.118,.21);
  gold += stroke(needle,.079,aa*24.)+.63*stroke(leaf,.046,aa*10.)+ticks*.65;
  let petals = length(cell-vec2f(.15,.36))-.323;
  let petals2 = length(cell-vec2f(-.15,.36))-.323;
  let knots = stroke(petals,.004,aa)+stroke(petals2,.004,aa);
  let cut = stroke(r-.773,.004,aa)*smoothstep(.028,.05,abs(q)*r);
  let runes = stroke(petal(cell-vec2f(0.,.86),.018,.032),.22,aa*62.);
  let aura = pulse(r-.89,.085)+pulse(needle,.42)+.33*pulse(petals,.06);
  let color = (gold*1.38+.1*aura+runes*2.4)*light
      + vec3f(.12,.54,1.)*length(light)*(.84*knots+cut+.39*stroke(r-.352,.004,aa));
  return vec4f(color,.15*(1.-smoothstep(.56,.94,r)));
}

fn surge(p: vec2f, light: vec3f, clock: f32, aa: f32) -> vec4f {
  let r = length(p);
  let dir = p/max(.001,r);
  let n = cloud(6.*p+2.*dir+vec2f(clock*.45));
  let f = noise(dir*49.+vec2f(n*1.5));
  let d = r-.80+.14*(n-.5)+.034*(f-.5);
  let wisps = noise(dir*24.+vec2f(7.*d-4.*clock,n));
  let rim = pulse(d,.033)*(.65+f)+stroke(d,.006,aa)*1.1;
  let wake = pulse(d+.1,.14)*(.14+.6*wisps)*smoothstep(.15,.7,f);
  let streak = pulse(r-.64,.21)*pow(f,6.)*1.8;
  let fade = (1.-smoothstep(.88,.995,r))*smoothstep(.12,.42,r);
  return vec4f(light*(rim+wake+streak)*fade,.32*wake*fade);
}

fn glass(p: vec2f, light: vec3f, clock: f32, age: f32, aa: f32) -> vec4f {
  let grid = p*vec2f(4.8,2.35);
  let tile = vec2f(1.73205,1.);
  let a = (fract(grid/tile)-vec2f(.5))*tile;
  let b = (fract(grid/tile+vec2f(.5))-vec2f(.5))*tile;
  let h = select(b,a,dot(a,a)<dot(b,b));
  let edge = .5-max(abs(h.y),dot(abs(h),vec2f(.866,.5)));
  let random = hash(floor((grid-h)*10.));
  let border = 1.-max(abs(p.x),abs(p.y));
  let wave = pulse(length(p*vec2f(1.8,1.))-.15-age*2.1,.12);
  let facets = .13+.36*random+wave*1.24;
  let bevel = stroke(edge,.012,aa*3.6)*facets+.3*stroke(edge-.052,.006,aa*3.6)*wave;
  let fresnel = pow(abs(p.x),3.)+.52*pow(abs(p.y),3.);
  let strands = noise(vec2f(grid.x*9.,grid.y*1.5-clock*2.));
  let fill = facets*(.07+.15*strands)+fresnel*.35;
  let outer = stroke(border-.035,.007,aa)+.6*stroke(border-.066,.003,aa);
  let glow = light*(fill+bevel*1.4+fresnel*pulse(border,.07))+vec3f(1.,.58,.15)*outer*length(light);
  let fade = smoothstep(0.,.023,border);
  return vec4f(glow*fade,fade*(.32+facets*.16));
}

fn blade(p: vec2f, light: vec3f, age: f32, aa: f32) -> vec4f {
  let x = abs(p.x);
  let y = .5+.5*p.y;
  let width = min(.26+.095*y,y*2.1)+.09*smoothstep(.56,.74,y);
  let bevel = x/max(width,.001);
  let tip = max(x-width,y-.74);
  let ridge = stroke(p.x,.011,aa)+stroke(x-width,.018,aa)*1.4;
  let fuller = stroke(bevel-.55,.033,aa*3.5)*smoothstep(.22,.43,y);
  let facet = .025+.105*step(0.,p.x)+.31*step(.69,bevel);
  let jewel = petal(vec2f(p.x,y-.74),.24,.096);
  let wing = petal(vec2f(p.x,y-.754-.106*x*x),.99,.042);
  let guard = petal(vec2f(p.x,y-.72+.062*x),.71,.033);
  let pommel = petal(vec2f(p.x,y-.943),.16,.057);
  let handle = max(x-.065,abs(y-.855)-.082);
  let hilt = min(min(wing,guard),min(pommel,handle));
  let sweep = pulse(y-fract(age*.73),.061);
  let metal = light*(facet+ridge+fuller+.6*sweep)*step(tip,0.);
  let aureate = vec3f(1.,.43,.054)*length(light);
  let gold = step(hilt,0.)*(.25+.56*step(.026,x))+.62*stroke(hilt,.019,aa)+stroke(jewel,.091,aa*7.);
  let runes = stroke(petal(vec2f(p.x,fract(y/.093)*.093-.0465),.084,.033),.18,aa*19.)*step(.28,y)*step(y,.65);
  let color = metal+aureate*(gold+1.6*runes)+light*pulse(tip,.13)*.24;
  return vec4f(mix(color,vec3f(.025,.35,.9)*length(light),step(jewel,-.12)),.97*step(min(min(tip,hilt),jewel),0.));
}

fn impact(p: vec2f, light: vec3f, age: f32) -> vec4f {
  let r = length(p);
  let dir = p/max(.001,r);
  let spread = noise(dir*12.5);
  let shard = pow(noise(dir*34.),6.);
  let core = pulse(r,.155);
  let ray = shard*(1.-smoothstep(.14,.39+.59*spread,r));
  let spike = pow(abs(dot(dir,vec2f(.821,.571))),220.)*pulse(r,.32);
  let halo = pulse(r-.33-.7*age+.018*spread,.03);
  let glow = light*(.64*core+2.8*ray+1.84*spike+.19*halo*spread);
  return vec4f(glow*(1.-smoothstep(.82,.999,r)),0.);
}

fn feather(p: vec2f, light: vec3f, pulseAt: f32, pixel: vec2f) -> vec4f {
  let u = p.x;
  let v = abs(p.y);
  let split = u-.15*v*(1.22-u);
  let rake = split*40.+.22*sin(17.*split);
  let filaments = .5+.5*cos(6.283*rake);
  let grain = mix(filaments,.5,smoothstep(.14,.52,40.*(pixel.x+.15*pixel.y)));
  let notch = smoothstep(.78,.99,noise(vec2f(split*24.,sign(p.y)*4.)));
  let width = 1.-.24*notch-.065*(1.-grain);
  let mask = (1.-smoothstep(width-.19,width,v))*smoothstep(0.,.23,u)*(1.-smoothstep(.90,1.,u));
  let keel = stroke(p.y,.052,.7*pixel.y)*.82+pulse(v,.21)*.74;
  let bevel = stroke(v-width+.2,.045,.7*pixel.y)*.48;
  let sheen = pulse(split-pulseAt,.094);
  let barbs = (.21+.38*grain)*(.63+.37*step(0.,p.y));
  var glow = mix(light,light.bgr,.05*u)*(barbs+bevel+.6*sheen);
  glow += mix(light,vec3f(length(light)),.28)*(keel+.28*sheen);
  return vec4f(glow*mask,mask*(.7+.2*grain));
}

fn scales(p: vec2f, light: vec3f, clock: f32, sector: f32, pixel: vec2f) -> vec4f {
  let u = p.x*26.;
  let v = sector+.5+.5*p.y;
  let y = fract(v)*2.-1.;
  let tile = u+fract(floor(v)*.5)+.42*y*y;
  let x = fract(tile);
  let notch = abs(fract(tile+.5)-.5);
  let relief = pow(x,3.)*(1.-.62*y*y);
  let piping = stroke(notch,.032,.7*(pixel.x*26.+pixel.y*.84*abs(y)))*.67+pulse(notch,.072)*.46;
  let glint = pulse(x-.86,.06)*(.23+.77*abs(y));
  let lit = .5+.5*cos(v*1.25664-2.51);
  let sweep = pulse(p.x-.92+fract(clock*2.21)*1.35,.085);
  let grain = noise(vec2f(u*1.5,v*2.-clock*.71));
  let gold = light.r*vec3f(1.,.46,.069);
  let base = light*(.086+.31*grain+.49*relief+.18*lit);
  let edge = gold*(piping+glint+.13*stroke(y,.063,.7*pixel.y))*(.56+lit*.44+sweep);
  let spine = stroke(abs(v-2.5)-1.5,.055,.35*pixel.y)+pulse(abs(v-2.5)-1.5,.105);
  return vec4f(base+edge+gold*(.78*spine+.37*sweep),.96);
}

fn gilt(p: vec2f, light: vec3f, clock: f32, facet: f32, pixel: f32) -> vec4f {
  let bevel = stroke(abs(p.y)-.95,.061,.7*pixel)+pulse(abs(p.y)-1.,.16);
  let brush = noise(vec2f(p.x*4.-clock*1.3,p.y*9.+facet));
  let shine = pulse(p.y+.26*sin(p.x*3.+facet),.26);
  let rim = mix(light,vec3f(1.,.59,.12)*light.r,.62);
  let face = light*(.16+.28*brush+.24*shine+.09*cos(facet));
  return vec4f(face+rim*bevel*.58,.95);
}
`,
  [Ee],
)
export {
  Lt as a,
  ct as b,
  Yt as c,
  jt as d,
  Gt as e,
  Is as f,
  is as g,
  ys as h,
  ws as i,
  Cs as j,
  js as k,
  $s as l,
  rl as m,
  cl as n,
  ul as o,
  Es as p,
}
