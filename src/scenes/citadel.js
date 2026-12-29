import { c as st, d as ut, e as ft, f as lt, g as ct } from '../shaders/forge-glsl.js'
import {
  Bd as Z,
  De as nt,
  Hd as $,
  Ic as S,
  Jb as X,
  Ka as _,
  Le as it,
  Mc as q,
  Me as at,
  Sd as tt,
  Tc as N,
  Vc as Q,
  Wc as Y,
  Xc as J,
  Zc as m,
  Zd as et,
  _d as T,
  dd as p,
  fd as B,
  i as P,
  ia as D,
  j as z,
  m as E,
  nd as g,
  oa as V,
  qa as G,
  qd as K,
  qe as rt,
  re as ot,
  sa as j,
  we as F,
  za as O,
} from '../vendor/three-webgl.js'
import { loadTexture, texturePath, readBinary } from '../core/assets.ts'
async function Ft() {
  let o = await readBinary('citadel.bin'),
    e = 0
  function t(u, f) {
    let c = new u(o, e, f)
    return ((e += c.byteLength), c)
  }
  let [r, s, a] = t(Uint32Array, 3),
    n = Array.from(
      {
        length: a,
      },
      () => t(Float32Array, 4),
    ),
    i = new B()
  if (
    (i.setIndex(new m(t(Uint32Array, s), 1)),
    i.setAttribute('position', new m(t(Float32Array, r * 3), 3)),
    i.setAttribute('surface', new m(t(Int8Array, r * 4), 4, !0)),
    i.setAttribute('finishData', new m(t(Uint8Array, r * 4), 4)),
    i.setAttribute('firelight', new m(t(Uint8Array, r), 1)),
    e !== o.byteLength)
  )
    throw new Error('Unexpected arena format')
  return {
    walls: i,
    fires: n,
  }
}
function mt(o) {
  return () => ((o = (Math.imul(o, 1664525) + 1013904223) >>> 0), o / 4294967296)
}
function bt() {
  let o = new Uint8Array(65536),
    e = mt(73571)
  for (let r = 0; r < o.length; r++) o[r] = e() * 256
  let t = new K(o, 256, 256, _)
  return (
    (t.wrapS = t.wrapT = D),
    (t.generateMipmaps = !0),
    (t.minFilter = G),
    (t.magFilter = V),
    (t.needsUpdate = !0),
    t
  )
}
function gt(o) {
  let e = [],
    t = [],
    r = [],
    s = [],
    a = []
  for (let [i, [u, f, c, w]] of o.entries()) {
    for (let h = 0; h < 4; h++)
      (e.push(u, f, c), r.push(w), t.push(h % 2 === 0 ? -1 : 1, h < 2 ? 0 : 1), s.push(i))
    let d = 4 * i
    a.push(d, d + 1, d + 2, d + 2, d + 1, d + 3)
  }
  let n = new B()
  return (
    n.setAttribute('position', new p(e, 3)),
    n.setAttribute('flameSize', new p(r, 1)),
    n.setAttribute('uv', new p(t, 2)),
    n.setAttribute('seed', new p(s, 1)),
    n.setIndex(a),
    n
  )
}
function yt(o) {
  let e = [],
    t = [],
    r = mt(17516)
  for (let [a, n, i, u] of o)
    for (let f = 0; f < 55; f++)
      (e.push(a + r() - 0.5, n + 0.08, i + r() - 0.5),
        t.push(0.25 + r() * 0.65, r(), u * (0.8 + r() * 1.92), 0.011 + r() * 0.027))
  for (let a = 0; a < 256; a++) {
    let n = r() * Math.PI * 2,
      i = Math.sqrt(r()) * 14
    ;(e.push(Math.cos(n) * i, -0.2, Math.sin(n) * i),
      t.push(0.065 + r() * 0.12, r(), 2 + r() * 5, 0.0035 + r() * 0.009))
  }
  let s = new B()
  return (s.setAttribute('position', new p(e, 3)), s.setAttribute('spark', new p(t, 4)), s)
}
function At(o) {
  let e = new F(11128831, 4.5)
  ;(e.position.set(-11, 19, -15),
    (e.castShadow = !0),
    Object.assign(e.shadow.camera, {
      left: -13.5,
      right: 13.5,
      bottom: -13.5,
      top: 13.5,
      near: 1,
      far: 52,
    }),
    e.shadow.camera.updateProjectionMatrix(),
    (e.shadow.bias = -27e-5),
    (e.shadow.normalBias = 0.017),
    (e.shadow.radius = 2))
  let t = new F(16753504, 2.05)
  t.position.set(-7, 4, 9)
  let r = new F(16774127, 1.32),
    a = [new ot(11917311, 13933711, 1.05), e, t, r]
  ;(o.add(...a), (o.fog = new Y(4939637, 0.018)))
  let n = new S()
  function i(u, f) {
    ;(u.getWorldDirection(n),
      r.position.set(-n.x - 0.67, 0.83 - n.y * 0.5, -n.z + 0.14),
      (t.intensity = 2.05 + 0.085 * Math.sin(f * 7.6) + 0.045 * Math.sin(f * 13.4)))
  }
  return {
    update: i,
    moon: e,
    lights: a,
  }
}
var R = 256
function ht(o, e, t = R, r = at) {
  let s = new r(t, {
      type: o.isWebGPURenderer || o.extensions.has('EXT_color_buffer_float') ? O : j,
      minFilter: G,
      generateMipmaps: !0,
    }),
    a = new nt(0.1, 92, s)
  a.position.y = 1
  let n = new J()
  n.background = new Q(1517110)
  let i = e.parent
  n.add(e)
  try {
    return (a.update(o, n), s)
  } catch (u) {
    throw (s.dispose(), u)
  } finally {
    ;(n.remove(e), i?.add(e))
  }
}
var xt = null
async function Lt(o, e, t = {}) {
  let [{ walls: r, fires: s }, a] = await Promise.all([
    (t.build ?? xt)(),
    loadTexture(new rt(), texturePath('basalt')),
  ])
  ;((a.colorSpace = X),
    (a.flipY = !1),
    (a.wrapS = a.wrapT = D),
    (a.anisotropy = Math.min(8, e.capabilities.getMaxAnisotropy())))
  let n = {
      value: 0,
    },
    i = {
      value: e.domElement.height,
    },
    u = {
      uTime: n,
      uNoise: {
        value: bt(),
      },
      ...t.uniforms,
    },
    f = {
      transparent: !0,
      depthWrite: !1,
      blending: E,
    },
    c = new N(),
    w = new g(
      new $(2, 2, 2),
      new T({
        ...(t.sky ?? st),
        uniforms: u,
        side: P,
        depthWrite: !1,
      }),
    )
  ;((w.frustumCulled = !1), (w.renderOrder = 1))
  let d = new g(
      r,
      new T({
        ...(t.masonry ?? ut),
        uniforms: u,
        side: z,
      }),
    ),
    h = new g(
      gt(s),
      new T({
        ...ft,
        ...f,
        uniforms: u,
        side: z,
        forceSinglePass: !0,
      }),
    )
  ;(c.add(d, w, h),
    t.decorate &&
      ((i.value = R),
      t.decorate(c, {
        ...u,
        uHeight: i,
      })))
  let y = ht(e, c),
    L = {
      value: y.texture,
    }
  ;((o.environment = L.value), (o.environmentIntensity = 0.57), o.add(c))
  let Tt = new Z(
    yt(s),
    new T({
      ...lt,
      ...f,
      uniforms: {
        uTime: n,
        uHeight: i,
      },
    }),
  )
  o.add(Tt)
  let A = At(o),
    C = new S(100, 0, 100),
    W = new S(100, 0, 100),
    x = Array.from(
      {
        length: 3,
      },
      () => new q(0, 0, 0, 0),
    ),
    k = 0,
    v = new g(
      t.ground ?? new tt(50, 50).rotateX(-Math.PI / 2),
      new T({
        ...(t.floor ?? ct),
        lights: !0,
        uniforms: {
          ...et.clone(it.lights),
          ...u,
          uStone: {
            value: a,
          },
          uReflections: L,
          uHero: {
            value: C,
          },
          uBoss: {
            value: W,
          },
          uQuakes: {
            value: x,
          },
        },
      }),
    )
  return (
    (v.receiveShadow = !0),
    (v.position.y = -0.009),
    (o.userData.groundOffset = v.position.y),
    o.add(v),
    {
      restoreReflections() {
        let l = i.value
        try {
          i.value = R
          let b = ht(e, c.clone())
          ;(y.dispose(), (y = b), (o.environment = L.value = b.texture))
        } finally {
          i.value = l
        }
      },
      dispose() {
        ;(y.dispose(), A.moon.shadow.dispose())
      },
      setShadowSize(l) {
        A.moon.shadow.mapSize.set(l, l)
      },
      setShadows(l) {
        A.moon.castShadow = l
      },
      update(l, b, U, M, H) {
        if (l < n.value) for (let wt of x) wt.w = 0
        ;((n.value = l),
          (i.value = e.domElement.height),
          M && C.fromArray(M),
          H && W.fromArray(H),
          A.update(U, l))
      },
      impact(l, b, U, M) {
        ;(x[k].set(l, b, U, M), (k = (k + 1) % x.length))
      },
    }
  )
}
export { Ft as a, bt as b, gt as c, yt as d, At as e, ht as f, Lt as g }
