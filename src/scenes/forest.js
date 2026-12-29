import { e as d } from '../effects/instancing.js'
import { b as Z, f as _ } from './citadel.js'
import '../shaders/forge-glsl.js'
import '../core/random.ts'
import { nextFrame } from '../core/next-frame.ts'
import {
  Ic as A,
  Jb as D,
  Lc as N,
  Le as J,
  Mc as Q,
  Tc as F,
  Zd as q,
  _d as X,
  ia as Y,
  nd as W,
  qe as j,
} from '../vendor/three-webgl.js'
import { fetchAsset, loadTexture, texturePath } from '../core/assets.ts'
import '../core/exports.js'
var $ = 128,
  ee = -0.009
function te(o, t) {
  t ? o.set(t.x, t.y ?? 0, t.z) : o.set(100, 0, 100)
}
async function se(o, t, h) {
  if (!globalThis.createImageBitmap) return loadTexture(new j(), o)
  let r = await fetchAsset(o, h)
  if (!r.ok) throw new Error('Forest texture unavailable ' + o)
  let a = await createImageBitmap(await r.blob(), {
      ...(t && {
        resizeWidth: 1024,
        resizeHeight: 1024,
        resizeQuality: 'high',
      }),
      imageOrientation: t ? 'from-image' : 'flipY',
      colorSpaceConversion: 'none',
      premultiplyAlpha: 'none',
    }),
    l = new N(a)
  return ((l.flipY = !1), (l.needsUpdate = !0), l)
}
function oe(o) {
  ;(o.dispose(), o.image?.close?.())
}
async function previewArena(o, t, h, r, a) {
  if (r?.aborted) return
  let l = [],
    w = !1
  async function B(e, u = !1) {
    let n = await se(e, u, r)
    return (w ? oe(n) : l.push(n), n)
  }
  function v() {
    ;((w = !0), l.forEach(oe))
  }
  let f, C
  try {
    ;[f, C] = await Promise.all([B(texturePath('basalt'), !0), d.textures(B)])
  } catch (e) {
    if ((v(), r?.aborted)) return
    throw e
  }
  if (r?.aborted) return v()
  let M = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    s = new F(),
    T = new F(),
    I = new A(),
    L = new A(),
    b = a?.clock ?? {
      value: 0,
    },
    O = {
      value: $,
    },
    U = Z(),
    g = Array.from(
      {
        length: d.impactCapacity,
      },
      () => new Q(0, 0, 0, 0),
    ),
    E = {
      ...C,
      uTime: b,
      uNoise: {
        value: U,
      },
      uHeight: O,
      uQuakes: {
        value: g,
      },
    },
    S,
    x,
    y = 0
  s.add(T)
  function G() {
    for (let e of g) e.w = 0
    ;((x.visible = !1), a?.reset(), (y = 0), (b.value = 0))
  }
  function re() {
    w || s.parent || (G(), (o.userData.groundOffset = ee), o.add(s))
  }
  function H() {
    ;(s.parent && delete o.userData.groundOffset, s.removeFromParent())
  }
  function p() {
    w ||
      (H(),
      s.traverse((e) => {
        ;(e.isInstancedMesh && e.dispose(), e.geometry?.dispose(), e.material?.dispose())
      }),
      S?.dispose(),
      U.dispose(),
      v())
  }
  function k(e, u, n, c = 1) {
    !s.parent ||
      M?.matches ||
      !Number.isFinite(e + u + n + c) ||
      c <= 0 ||
      ((x.visible = !0), g[y].set(e, u, n, c), (y = (y + 1) % g.length))
  }
  function ie(e, u, n, c) {
    if (
      s.parent &&
      ((e < b.value || (x.visible && M?.matches)) && G(),
      (b.value = M?.matches ? 0 : e),
      (O.value = t.domElement.height),
      te(I, u),
      te(L, n),
      !!c?.length)
    )
      for (let i of c)
        i.technique ||
          (i.kind === 'finish'
            ? k(i.x, i.z, e, 1.1)
            : i.kind === 'land'
              ? k(i.x, i.z, e, 0.52)
              : i.kind === 'heavy' && (i.y ?? 0) < 0.65 && k(i.x, i.z, e, 0.8))
  }
  try {
    ;((f.colorSpace = D),
      (f.flipY = !1),
      (f.wrapS = f.wrapT = Y),
      (f.anisotropy = Math.min(4, (a ? t : t.capabilities).getMaxAnisotropy())))
    let e = a ?? d,
      u = performance.now()
    for (let m of e.exterior(T, E)) {
      if (m) t.initTexture(m)
      else if (performance.now() - u < 3) continue
      if ((await nextFrame(r), r?.aborted)) return p()
      u = performance.now()
    }
    t.initTexture(f)
    let n = a ? (m) => a.prepare(t, m, h, o) : (m) => t.compileAsync(m, h, o)
    if ((await n(T), r?.aborted || ((S = _(t, T, $, a?.CubeTarget)), await nextFrame(r), r?.aborted)))
      return p()
    let c = {
      ...E,
      uReflections: {
        value: S.texture,
      },
    }
    x = e.foreground(s, c)
    let i = {
        ...c,
        uStone: {
          value: f,
        },
        uHero: {
          value: I,
        },
        uBoss: {
          value: L,
        },
      },
      ae = a
        ? a.floor(i)
        : new X({
            ...d.floor,
            lights: !0,
            uniforms: {
              ...q.clone(J.lights),
              ...i,
            },
          }),
      z = new W(d.ground().rotateX(-Math.PI / 2), ae)
    return (
      (z.receiveShadow = !0),
      (z.position.y = ee),
      s.add(z),
      await n(s),
      r?.aborted
        ? p()
        : {
            show: re,
            hide: H,
            update: ie,
            dispose: p,
            setLight: a?.setLight,
          }
    )
  } catch (e) {
    if ((p(), r?.aborted)) return
    throw e
  }
}
export { previewArena }
