import { createFrameLimiter } from '../config/resolution.js'
import { supportsWebGPU } from '../rendering/renderer.js'
import '../core/progress.ts'
import '../config/pairs.js'
import { b as ke } from '../animation/impact-poses.js'
import '../skills/guard.js'
import '../skills/fusion.js'
import './wardrobe.js'
import '../animation/motion-rig.js'
import '../animation/skeleton.js'
import '../animation/moves.js'
import '../animation/clips.js'
import '../effects/weapon-trails.js'
import '../animation/locomotion.js'
import '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import '../combat/actions.js'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.js'
import { pixelScale } from '../rendering/viewport.js'
import '../config/outfits.js'
import '../rendering/dispose.js'
import '../core/loadout.ts'
import '../config/roster.js'
import '../skills/get-skills.js'
import '../input/keyboard.js'
import '../core/next-frame.ts'
import '../skills/hammer.js'
import '../effects/hammer.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import {
  Fc as D,
  Ne as Ae,
  Sd as ie,
  Vc as ve,
  Xc as Me,
  Yd as Pe,
  _ as ye,
  _d as Te,
  e as xe,
  nd as re,
  re as Le,
  se as Ce,
  ue as ze,
  we as $,
  za as Se,
} from '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../skills/labels.js'
import '../animation/idle.js'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.js'
function Fe(i, p, r) {
  let t, s, o, u, l, m
  function a(d) {
    ;((t = d), l && t.pause(!0), u && t.select(u), m && t.play(...m), (m = null))
  }
  function h(d) {
    if (s || o) return
    ;((o = !0), console.warn('Classes switching to WebGL', d))
    let w = i.cloneNode(!1)
    ;(i.replaceWith(w), (i = w), t?.dispose(), a(p(i)))
  }
  async function c() {
    let d
    try {
      let w = await r()
      if (s) return
      if (((d = await w.openClasses(i, h)), !s && !o)) {
        let X = p(i, d, h)
        return ((d = null), a(X))
      }
    } catch (w) {
      h(w)
    }
    ;(d?.detach(), await d?.renderer.dispose())
  }
  function g() {
    let d = m
    ;((m = null), d?.[3](null), t?.stop())
  }
  return (
    c(),
    {
      get outfitAssets() {
        return t?.outfitAssets
      },
      play(...d) {
        if (t) return t.play(...d)
        ;(g(), l || s ? d[3](null) : (m = d))
      },
      stop: g,
      turn(d) {
        t?.turn(d)
      },
      pause(d) {
        ;((l = d), l && !t && g(), t?.pause(d))
      },
      select(d) {
        ;(!t && u !== d && g(), (u = d), t?.select(d))
      },
      dispose() {
        if (!s) {
          if (((s = !0), t)) return t.dispose()
          ;(g(), i.replaceWith(i.cloneNode(!1)))
        }
      },
    }
  )
}
function qe(i, p) {
  let r = i ? 16768129 : 16749383,
    t =
      p?.stageStone(r, p.stageLamp) ??
      new Te({
        transparent: !0,
        depthWrite: !1,
        uniforms: {
          metal: {
            value: new ve(r),
          },
        },
        vertexShader: `
      varying vec2 point;
      void main(){
        point=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
        fragmentShader: `
      varying vec2 point;
      uniform vec3 metal;
      float grain(vec2 p) {
        vec3 s=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        s+=dot(s,s.yzx+33.33);
        return fract((s.x+s.y)*s.z);
      }
      float rock(vec2 p){
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(grain(i),grain(i+vec2(1,0)),f.x),mix(grain(i+vec2(0,1)),grain(i+vec2(1,1)),f.x),f.y);
      }
      void main() {
        float r=length(point);
        float edge=max(.001,fwidth(r));
        float a=atan(point.y,point.x);
        float rays=abs(fract(a*7.63944+.5)-.5);
        float mark=abs(fract(a*1.90986+.5)-.5);
        float veins=rock(point*17.+rock(point*5.)*.93);
        float noise=.48*veins+.27*rock(point*50.)+.25*grain(gl_FragCoord.xy);
        float light=.4+.6*smoothstep(-.32,1.,point.y);
        vec3 slate=vec3(.038,.04,.056)*(.22+1.28*noise)*light;
        float seam=min(abs(r-.86),abs(r-.98));
        float line=min(seam,min(abs(r-.967),abs(r-.78)));
        line=min(line,abs(abs(r-.916)+.55*mark-.034));
        line=min(line,max(.08*rays,abs(r-.896)-.013));
        float inlay=1.-smoothstep(.001,.002+edge,line);
        float groove=1.-smoothstep(.003,.006+edge,seam);
        vec3 color=slate+metal*light*(.13+noise)*(.8*inlay+groove+.22*exp(-58.*seam));
        color+=metal*.046*light*noise*exp(-abs(point.x)*2.);
        color*=1.-.94*exp(-dot(point,point)*6.);
        gl_FragColor=vec4(color,1.-smoothstep(1.14,2.65,r));
        #include <colorspace_fragment>
      }`,
      }),
    s = new re(new ie(5.4, 5.4), t)
  ;((s.rotation.x = -Math.PI / 2), (s.renderOrder = -2))
  let o = new re(
    new ie(4, 4),
    new Pe({
      color: 460041,
      opacity: 0.5,
      depthWrite: !1,
    }),
  )
  return ((o.receiveShadow = !0), (o.renderOrder = -1), s.add(o), s)
}
function Re(i, p, r) {
  let t = new $(p ? 16770987 : 16752216, 7.6),
    s = new $(16769997, 2.37),
    o = new $(p ? 10538239 : 9551871, 1.19),
    u = new Le(13753855, 13076594, 0.92)
  ;(t.position.set(2.55, 2.2, -3),
    o.position.set(3, 1.4, 1.5),
    s.position.set(-2.7, 3.9, 3.1),
    (s.target.position.y = 0.85),
    (s.castShadow = !0))
  let l = s.shadow
  ;(l.mapSize.setScalar(512),
    Object.assign(l.camera, {
      near: 1,
      far: 10,
      top: 1.5,
      bottom: -1.5,
      left: -1.5,
      right: 1.5,
    }),
    l.camera.updateProjectionMatrix(),
    (l.normalBias = 0.006),
    (l.bias = -18e-5),
    (l.radius = 1.6),
    r &&
      ((r.shade = l.shadowNode = r.shadow(s)),
      (r.stageLamp = new ze(16777215, 0, 8, 1.55)),
      i.add(r.stageLamp)))
  let m = qe(p, r)
  return (
    i.add(m, s, s.target, o, t, u),
    {
      get shadowSize() {
        return l.map?.width ?? 0
      },
      setShadowSize(a) {
        l.mapSize.setScalar(a)
      },
      showcase(a) {
        m.visible = !a
        let h = a ? 7 : 1.5
        ;(Object.assign(l.camera, {
          top: h,
          right: h,
          bottom: -h,
          left: -h,
        }),
          l.camera.updateProjectionMatrix())
      },
      dispose() {
        ;(r ? (r.shade.dispose(), i.remove(r.stageLamp), r.stageLamp.dispose()) : l.dispose(),
          i.remove(m, s, s.target, o, t, u),
          m.traverse((a) => {
            ;(a.geometry.dispose(), a.material.dispose())
          }))
      },
    }
  )
}
var Be = {
  scythe: 6.18,
  greatsword: 6.25,
  staff: 6.06,
  spear: 6.46,
  hammer: 6.34,
}
function classCadence() {
  let i = createFrameLimiter(),
    p,
    r,
    t,
    s = 0
  return {
    get capped() {
      return r != null
    },
    get nativeMs() {
      return i.nativeMs
    },
    draw(o, u, l, m) {
      let a = o - p
      if (((p = o), i.observe(a / 1e3, !u && l != null, m), !u || !(a > 0 && a < 32)))
        return ((t = r = null), (s = 0), l == null || o - l >= 1e3 / i.ceiling())
      t ??= o
      let h = o - t >= 4e3
      if (!h && a >= 14) return ((s = 0), (r = null), !0)
      if (r == null) {
        if (!h && ++s < 6) return !0
        r = o
      }
      if (o + 1 < r) return !1
      let c = 1e3 / (h ? 30 : 60)
      return (o - r > c && (r = o), (r += c), !0)
    },
  }
}
function frameClassCamera(i, p, r, t = 0, s = 0, o = 0) {
  let l = p === 'nodachi' || p === 'dual-swords' ? D.smoothstep(1 - Math.cos(r), 0, 0.35) : 0,
    m = Be[p] ?? 5.13 + l * 1.58,
    a = Math.max(5.05, m / i.aspect),
    h = Math.max(6.75, 7.05 / i.aspect),
    c = a + t * 2.55 + o * (h - a - 2.55) + s * 0.9,
    g = (p === 'gunner' ? 0.09 : 0) + 0.29 * t - 0.26 * o + s * 0.82
  ;(i.fov === 30 && i.position.z === c && i.position.y === 1.36 + g) ||
    (i.view?.enabled && i.clearViewOffset(),
    (i.fov = 30),
    i.position.set(0, 1.36 + g, c),
    i.lookAt(0, 0.91 + g, 0),
    (i.near = c - 3),
    (i.far = c + 4 + 3 * t),
    i.updateProjectionMatrix())
}
function createClassStage(i, p) {
  let r = i.querySelector('canvas'),
    t = (s, o, u) => Ne(i, p, s, o, u)
  return supportsWebGPU(new URLSearchParams(location.search)) ? Fe(r, t, () => import('./classes.js')) : t(r)
}
function Ne(i, p, r, t, s) {
  let o =
    t?.renderer ??
    new Ae({
      canvas: r,
      alpha: !0,
      antialias: !0,
    })
  ;((o.toneMapping = ye), (o.toneMappingExposure = 1.08), (o.shadowMap.enabled = !0), (o.shadowMap.type = xe))
  let u = new Me(),
    l = new Ce(30, 1),
    m = new URLSearchParams(location.search).get('profile') === '1',
    a = createResolutionController('classes')
  t && (t.graphics = a)
  let h = Re(u, p.boss.id === 'lion', t),
    c = ke(u, o, l, t),
    g = document.getElementById('graphicsRenderer'),
    d = {
      hidden: g.hidden,
      textContent: g.textContent,
    }
  ;((g.textContent = t ? 'WebGPU' : 'WebGL 2'), (g.hidden = !1))
  let w = matchMedia('(prefers-reduced-motion: reduce)')
  a.connect(o, b, t?.backend(m))
  let X = classCadence(),
    Q,
    j = !1,
    Y = !1
  a.startProbe()
  let ne = new AbortController(),
    { signal: W } = ne
  function oe() {
    if (!m) return
    let e = t ? null : o.getContext(),
      n = t ? o.samples : e.getParameter(e.SAMPLES)
    a.readTargets = () => ({
      width: e?.drawingBufferWidth ?? r.width,
      height: e?.drawingBufferHeight ?? r.height,
      samples: n,
      shadow: h.shadowSize,
      hdr: !!t && o.getOutputBufferType() === Se,
      fxaa: !1,
      bloomLevels: 0,
      fallback: n === 0 ? 'no-msaa' : null,
    })
  }
  oe()
  let J,
    O,
    y,
    G,
    I,
    S,
    v,
    E,
    F,
    q,
    B,
    M,
    K,
    H,
    z = 0,
    A = 0,
    R = 0,
    N,
    P = new Set()
  function ae(e) {
    P.add(e)
    let n = () => P.delete(e)
    return (e.then(n, n), e)
  }
  async function je(e) {
    if (N) return N
    if ((t && P.size && (await Promise.allSettled(P)), !e.aborted))
      try {
        let [{ previewArena: n }, f] = await Promise.all([import('../scenes/forest.js'), t?.forest()]),
          L = await n(u, o, l, e, f?.forestView(t.shade))
        return e.aborted ? L?.dispose() : ((N = L), L)
      } catch (n) {
        if (e.aborted) return
        t ? s(n) : console.warn('Forest preview unavailable', n)
      }
  }
  function k() {
    if (((K = null), !H)) return
    let { audio: e, report: n, arenaLoad: f } = H
    ;((H = null),
      f?.abort(),
      c.cancelSkills(),
      M?.stop(),
      i.dataset.arena && (N.hide(), h.showcase(!1), delete i.dataset.arena),
      e.stop(),
      n(null),
      b())
  }
  async function se() {
    let e = K
    K = null
    let n = () => e === H && T(),
      { plan: f, bindings: L, audio: V, report: _ } = e
    try {
      let [{ stagePreview: x }, C, U] = await Promise.all([
        import('../scenes/training.js'),
        c.loadSkills(f.id, f, n, e.options?.partner),
        e.arenaLoad && ae(je(e.arenaLoad.signal)),
        e.intro,
        e.sounds,
      ])
      if (
        !n() ||
        !C ||
        ((M ??= x(u, c, l, t)),
        t &&
          (P.size && (await Promise.allSettled(P)),
          !n() || (await ae(M.prepare(() => o.compileAsync(u, l))), !n())))
      )
        return
      ;(U && (U.show(), h.showcase(!0), (i.dataset.arena = 'true')),
        M.start(f.id, f, L, V, _, U, !!e.intro, e.options),
        a.reset(),
        (E = null),
        b())
    } catch (x) {
      if (!n()) return
      if (t) return s(x)
      ;(console.warn('Skill preview unavailable', x), k())
    }
  }
  function Oe(e, n, f, L, V, _) {
    if (G || j || I || document.hidden || e.id !== O || (!y && !T())) {
      L(null)
      return
    }
    k()
    let x = f.prepare(e, n, _?.partner),
      C = V ? new AbortController() : null
    ;((K = H =
      {
        plan: e,
        bindings: n,
        audio: f,
        report: L,
        intro: V,
        options: _,
        sounds: x,
        arenaLoad: C,
      }),
      T() && se(),
      V && b())
  }
  function T() {
    return !G && !j && !y && !!O && O === c.weapon
  }
  function le(e) {
    if (((v = null), !T() || document.hidden || I)) return
    ;(a.sample() || Q !== devicePixelRatio) && ee()
    let n = !!M?.active,
      f = !w.matches || n || A > 0,
      L =
        E != null && !a.probing && !w.matches && !B && !S && !H && !z && !A && !R && Math.abs(F - q) < 0.001,
      V = n && !a.probing && !S && !B
    if (!X.draw(e, L, V ? E : null, a.frameRate)) return b()
    let _ = f && !X.capped
    ;(Y !== _ && a.reset(), (Y = _))
    let x = E == null ? 0 : Math.min(0.05, Math.max(0, e - E) / 1e3)
    ;((E = e),
      Y && a.begin(X.nativeMs),
      f ? J?.begin(performance.now()) : J?.reset(),
      (F = w.matches ? q : D.damp(F, q, S ? 38 : 14, x)))
    let C = H?.intro ? 1 : 0,
      U = n || C ? 1 : 0
    ;((R = w.matches ? C : D.damp(R, C, 11, x)),
      Math.abs(C - R) < 0.001 && (R = C),
      (z = w.matches ? U : D.damp(z, U, 11, x)),
      (A = D.damp(A, M?.height ?? 0, 15, x)),
      Math.abs(U - z) < 0.001 && (z = U),
      A < 0.001 && (A = 0))
    let he = -0.45 * (z - R)
    ;((!n || !C) && frameClassCamera(l, c.weapon, F - c.angle, z, A, R),
      B && (o.setSize(B.width, B.height, !1), (B = null)))
    let me = F + z * (1.14 - c.angle)
    if (n)
      try {
        M.draw(me, x, he, F - c.angle, w.matches)
      } catch (we) {
        if (t) throw we
        ;(console.warn('Could not play skill', we), k())
      }
    else c.pose(me, w.matches ? 0 : x, void 0, he)
    ;(o.render(u, l),
      Y && a.end(),
      f && J?.end(),
      i.dataset.ready || ((i.dataset.painted = 'true'), (i.dataset.ready = 'true')),
      M?.done && k(),
      (!w.matches || M?.active || A) && b())
  }
  function Ge(e) {
    try {
      le(e)
    } catch (n) {
      s(n)
    }
  }
  function b() {
    v != null || !T() || I || document.hidden || (v = requestAnimationFrame(t ? Ge : le))
  }
  let de, ce, Z
  function ee() {
    let e = r.clientWidth,
      n = r.clientHeight
    if (!e || !n || (e === de && n === ce && Q === devicePixelRatio && Z === a.tier)) return
    ;((de = e), (ce = n), (Q = devicePixelRatio), a.setViewport(e, n), (Z = a.tier))
    let f = pixelScale(e, n, Math.min(2, Q), Z.pixels)
    ;((B = f.width === r.width && f.height === r.height ? null : f),
      h.setShadowSize(Z.shadow),
      a.reset(),
      (l.aspect = e / n),
      l.updateProjectionMatrix(),
      b())
  }
  function te(e) {
    ;((I = e),
      (I || document.hidden || j) && (v != null && cancelAnimationFrame(v), (v = S = null), k()),
      a.reset(),
      (E = null),
      J?.reset(),
      b())
  }
  let fe = new ResizeObserver(ee)
  ;(fe.observe(r),
    ee(),
    w.addEventListener('change', b, {
      signal: W,
    }),
    document.addEventListener('visibilitychange', () => te(I), {
      signal: W,
    }),
    window.addEventListener('resize', b, {
      signal: W,
    }),
    r.addEventListener(
      'webglcontextlost',
      () => {
        ;((j = !0), te(I), y?.abort(), N?.dispose(), (N = null))
      },
      {
        signal: W,
      },
    ),
    r.addEventListener(
      'webglcontextrestored',
      () => {
        ;((j = !1), oe(), !y && O && !T() && pe(), b())
      },
      {
        signal: W,
      },
    ),
    r.addEventListener(
      'pointerdown',
      (e) => {
        !e.isPrimary ||
          e.button !== 0 ||
          !T() ||
          (r.setPointerCapture(e.pointerId),
          (S = {
            pointer: e.pointerId,
            origin: e.clientX,
            start: F,
            width: r.clientWidth,
          }))
      },
      {
        signal: W,
      },
    ),
    r.addEventListener(
      'pointermove',
      (e) => {
        S?.pointer === e.pointerId && ((q = S.start + ((e.clientX - S.origin) * Math.PI * 2) / S.width), b())
      },
      {
        signal: W,
      },
    ),
    r.addEventListener(
      'lostpointercapture',
      () => {
        S = null
      },
      {
        signal: W,
      },
    ))
  async function pe() {
    for (; !G && !j;) {
      let e = O
      y = new AbortController()
      let { signal: n } = y
      try {
        if (
          (t && P.size && (await Promise.allSettled(P)),
          n.aborted || (frameClassCamera(l, e, 0), c.weapon !== e && (await c.prepare(e, n)), n.aborted))
        )
          continue
        if ((a.reset(), (F = q = c.angle), (E = null), m)) {
          let { createProfile: f } = await import('../rendering/profiler.js')
          if (n.aborted) continue
          J = f(
            r,
            {
              ...p,
              weapon: e,
            },
            'classes',
            a,
          )
        }
        break
      } catch (f) {
        if (n.aborted) continue
        t ? s(f) : (delete i.dataset.painted, console.warn('Fighter preview unavailable', f))
        break
      }
    }
    ;((y = null), G ? ue() : T() ? (K && se(), b()) : k())
  }
  async function ue() {
    ;(P.size && (await Promise.allSettled(P)),
      N?.dispose(),
      M?.dispose(),
      c.dispose(),
      h.dispose(),
      o.dispose())
  }
  return {
    play: Oe,
    stop: k,
    get outfitAssets() {
      return c.assets
    },
    select(e) {
      G ||
        (O === e && (y || T())) ||
        (k(),
        y?.abort(),
        (z = A = R = 0),
        (O = e),
        (S = null),
        delete i.dataset.ready,
        v != null && cancelAnimationFrame(v),
        (v = null),
        !y && !j && pe())
    },
    turn(e) {
      T() && ((q = e ? q + (e * Math.PI) / 4 : c.angle), b())
    },
    pause: te,
    dispose() {
      G ||
        ((G = !0),
        t?.detach(),
        Object.assign(g, d),
        k(),
        y?.abort(),
        ne.abort(),
        a.dispose(),
        fe.disconnect(),
        cancelAnimationFrame(v),
        delete i.dataset.ready,
        delete i.dataset.painted,
        (r.width = r.height = 1),
        r.replaceWith(r.cloneNode(!1)),
        y || ue())
    },
  }
}
export { classCadence, createClassStage, frameClassCamera }
