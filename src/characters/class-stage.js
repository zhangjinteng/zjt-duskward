// 预览舞台按模型边界调整镜头，拖动和缩放视口会触发重绘。帧间隔从毫秒换算成秒后交给限帧器。
/** @import * as App from '../../types/index.ts' */
/** @import * as THREE from 'three' */
/** @import * as Stage from './preview.ts' */
import { createFrameLimiter } from '../config/resolution.ts'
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
import '../combat/actions.ts'
import { createResolutionController } from '../rendering/adaptive-resolution.js'
import '../rendering/gpu-timer.js'
import '../config/graphics.ts'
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
  Ne as WebGLRenderer,
  Sd as ie,
  Vc as Color,
  Xc as Scene,
  Yd as ShadowMaterial,
  _ as ye,
  _d as ShaderMaterial,
  e as xe,
  nd as Mesh,
  re as HemisphereLight,
  se as PerspectiveCamera,
  ue as PointLight,
  we as DirectionalLight,
  za as Se,
} from '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../skills/labels.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
/**
 * @param {Stage.Factory} p
 * @param {() => Promise<typeof import('./classes.js')>} r
 * @returns {App.ClassStage}
 */
function Fe(/** @type {HTMLCanvasElement} */ i, p, r) {
  let /** @type {App.ClassStage | undefined} */ t,
    /** @type {boolean} */ s,
    /** @type {boolean} */ o,
    /** @type {App.Weapon | undefined} */ u,
    /** @type {boolean} */ l,
    /** @type {Parameters<App.ClassStage['play']> | null | undefined} */ m
  /** @param {App.ClassStage} d */
  function a(d) {
    ;((t = d), l && t.pause(!0), u && t.select(u), m && t.play(...m), (m = null))
  }
  /** @param {unknown} d */
  function h(d) {
    if (s || o) return
    ;((o = !0), console.warn('Classes switching to WebGL', d))
    let w = /** @type {HTMLCanvasElement} */ (i.cloneNode(!1))
    ;(i.replaceWith(w), (i = w), t?.dispose(), a(p(i)))
  }
  async function c() {
    let graphics
    try {
      let w = await r()
      if (s) return
      if (((graphics = await w.openClasses(i, h)), !s && !o)) {
        let X = p(i, graphics, h)
        return ((graphics = null), a(X))
      }
    } catch (w) {
      h(w)
    }
    ;(graphics?.detach(), await graphics?.renderer.dispose())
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
      pause(/** @type {boolean} */ d) {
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
/** @param {Stage.ActiveBackend | undefined} p */
function qe(/** @type {boolean} */ i, p) {
  let r = i ? 16768129 : 16749383,
    t =
      p?.stageStone(r, p.stageLamp) ??
      new ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        uniforms: {
          metal: {
            value: new Color(r),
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
    mesh = new Mesh(new ie(5.4, 5.4), t)
  ;((mesh.rotation.x = -Math.PI / 2), (mesh.renderOrder = -2))
  let mesh2 = new Mesh(
    new ie(4, 4),
    new ShadowMaterial({
      color: 460041,
      opacity: 0.5,
      depthWrite: !1,
    }),
  )
  return ((mesh2.receiveShadow = !0), (mesh2.renderOrder = -1), mesh.add(mesh2), mesh)
}
/** @param {Stage.ActiveBackend | undefined} r */
function Re(/** @type {THREE.Scene} */ i, /** @type {boolean} */ p, r) {
  let directionalLight = new DirectionalLight(p ? 16770987 : 16752216, 7.6),
    directionalLight2 = new DirectionalLight(16769997, 2.37),
    directionalLight3 = new DirectionalLight(p ? 10538239 : 9551871, 1.19),
    hemisphereLight = new HemisphereLight(13753855, 13076594, 0.92)
  ;(directionalLight.position.set(2.55, 2.2, -3),
    directionalLight3.position.set(3, 1.4, 1.5),
    directionalLight2.position.set(-2.7, 3.9, 3.1),
    (directionalLight2.target.position.y = 0.85),
    (directionalLight2.castShadow = !0))
  let shadow = /** @type {THREE.DirectionalLightShadow & {shadowNode: Stage.ActiveBackend['shade']}} */ (directionalLight2.shadow)
  ;(shadow.mapSize.setScalar(512),
    Object.assign(shadow.camera, {
      near: 1,
      far: 10,
      top: 1.5,
      bottom: -1.5,
      left: -1.5,
      right: 1.5,
    }),
    shadow.camera.updateProjectionMatrix(),
    (shadow.normalBias = 0.006),
    (shadow.bias = -18e-5),
    (shadow.radius = 1.6),
    r &&
      ((r.shade = shadow.shadowNode = r.shadow(directionalLight2)),
      (r.stageLamp = new PointLight(16777215, 0, 8, 1.55)),
      i.add(r.stageLamp)))
  let m = qe(p, r)
  return (
    i.add(m, directionalLight2, directionalLight2.target, directionalLight3, directionalLight, hemisphereLight),
    {
      get shadowSize() {
        return shadow.map?.width ?? 0
      },
      setShadowSize(/** @type {number} */ a) {
        shadow.mapSize.setScalar(a)
      },
      showcase(/** @type {boolean} */ a) {
        m.visible = !a
        let h = a ? 7 : 1.5
        ;(Object.assign(shadow.camera, {
          top: h,
          right: h,
          bottom: -h,
          left: -h,
        }),
          shadow.camera.updateProjectionMatrix())
      },
      dispose() {
        ;(r ? (r.shade.dispose(), i.remove(r.stageLamp), r.stageLamp.dispose()) : shadow.dispose(),
          i.remove(m, directionalLight2, directionalLight2.target, directionalLight3, directionalLight, hemisphereLight),
          m.traverse((mesh) => {
            ;(/** @type {THREE.Mesh} */ (mesh).geometry.dispose(), /** @type {THREE.Mesh<THREE.BufferGeometry,THREE.Material>} */ (mesh).material.dispose())
          }))
      },
    }
  )
}
/** @type {Partial<Record<App.Weapon, number>>} */
var Be = {
  scythe: 6.18,
  greatsword: 6.25,
  staff: 6.06,
  spear: 6.46,
  hammer: 6.34,
}
function classCadence() {
  let frameLimiter = createFrameLimiter(),
    /** @type {number} */ p,
    /** @type {number | null} */ r,
    /** @type {number | null} */ t,
    s = 0
  return {
    get capped() {
      return r != null
    },
    get nativeMs() {
      return frameLimiter.nativeMs
    },
    /**
     * @param {number} o
     * @param {boolean} u
     * @param {number | null} l
     * @param {import('../../types/index.ts').FrameRateMode} m
     */
    draw(o, u, l, m) {
      let a = o - p
      if (((p = o), frameLimiter.observe(a / 1e3, !u && l != null, m), !u || !(a > 0 && a < 32)))
        return ((t = r = null), (s = 0), l == null || o - l >= 1e3 / frameLimiter.ceiling())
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
/**
 * @param {import("three").PerspectiveCamera} camera
 * @param {import('../../types/index.ts').Weapon} p
 * @param {number} angle
 * @param {number} [t]
 * @param {number} [s]
 * @param {number} [o]
 */
function frameClassCamera(camera, p, angle, t = 0, s = 0, o = 0) {
  let l = p === 'nodachi' || p === 'dual-swords' ? D.smoothstep(1 - Math.cos(angle), 0, 0.35) : 0,
    m = Be[p] ?? 5.13 + l * 1.58,
    a = Math.max(5.05, m / camera.aspect),
    h = Math.max(6.75, 7.05 / camera.aspect),
    c = a + t * 2.55 + o * (h - a - 2.55) + s * 0.9,
    g = (p === 'gunner' ? 0.09 : 0) + 0.29 * t - 0.26 * o + s * 0.82
  ;(camera.fov === 30 && camera.position.z === c && camera.position.y === 1.36 + g) ||
    (camera.view?.enabled && camera.clearViewOffset(),
    (camera.fov = 30),
    camera.position.set(0, 1.36 + g, c),
    camera.lookAt(0, 0.91 + g, 0),
    (camera.near = c - 3),
    (camera.far = c + 4 + 3 * t),
    camera.updateProjectionMatrix())
}
/**
 * @param {HTMLElement} i
 * @param {import('../../types/index.ts').ClassChoice} p
 * @returns {import('../../types/index.ts').ClassStage}
 */
function createClassStage(i, p) {
  let r = /** @type {HTMLCanvasElement} */ (i.querySelector('canvas')),
    /** @type {Stage.Factory} */ t = (/** @type {HTMLCanvasElement} */ s, o, u) => Ne(i, p, s, /** @type {Stage.ActiveBackend | undefined} */ (o), u)
  return supportsWebGPU(new URLSearchParams(location.search)) ? Fe(r, t, () => import('./classes.js')) : t(r)
}
/**
 * @param {Stage.ActiveBackend | undefined} graphics
 * @param {Stage.Failed | undefined} s
 * @returns {App.ClassStage}
 */
function Ne(/** @type {HTMLElement} */ i, /** @type {App.ClassChoice} */ p, /** @type {HTMLCanvasElement} */ canvas, graphics, s) {
  let canvas2 =
    graphics?.renderer ??
    new WebGLRenderer({
      canvas,
      alpha: !0,
      antialias: !0,
    })
  ;((canvas2.toneMapping = ye), (canvas2.toneMappingExposure = 1.08), (canvas2.shadowMap.enabled = !0), (canvas2.shadowMap.type = xe))
  let scene = new Scene(),
    perspectiveCamera = new PerspectiveCamera(30, 1),
    m = new URLSearchParams(location.search).get('profile') === '1',
    resolutionController = createResolutionController('classes')
  graphics && (graphics.graphics = resolutionController)
  let h = Re(scene, p.boss.id === 'lion', graphics),
    c = ke(scene, canvas2, perspectiveCamera, graphics),
    graphicsRendererElement = document.getElementById('graphicsRenderer'),
    d = {
      hidden: graphicsRendererElement.hidden,
      textContent: graphicsRendererElement.textContent,
    }
  ;((graphicsRendererElement.textContent = graphics ? 'WebGPU' : 'WebGL 2'), (graphicsRendererElement.hidden = !1))
  let w = matchMedia('(prefers-reduced-motion: reduce)')
  resolutionController.connect(canvas2, b, graphics?.backend(m))
  let X = classCadence(),
    /** @type {number} */ Q,
    j = !1,
    Y = !1
  resolutionController.startProbe()
  let abortController = new AbortController(),
    { signal } = abortController
  function oe() {
    if (!m) return
    let e = graphics ? null : /** @type {THREE.WebGLRenderer} */ (canvas2).getContext(),
      samples = graphics
        ? /** @type {Stage.Backend['renderer']} */ (canvas2).samples
        : /** @type {NonNullable<typeof e>} */ (e).getParameter(/** @type {NonNullable<typeof e>} */ (e).SAMPLES)
    resolutionController.readTargets = () => ({
      width: e?.drawingBufferWidth ?? canvas.width,
      height: e?.drawingBufferHeight ?? canvas.height,
      samples,
      shadow: h.shadowSize,
      hdr: !!graphics && /** @type {Stage.Backend['renderer']} */ (canvas2).getOutputBufferType() === Se,
      fxaa: !1,
      bloomLevels: 0,
      fallback: samples === 0 ? 'no-msaa' : null,
    })
  }
  oe()
  let /** @type {Stage.Profile | undefined} */ J,
    /** @type {App.Weapon} */ O,
    /** @type {AbortController | null | undefined} */ y,
    /** @type {boolean} */ G,
    /** @type {boolean} */ I,
    /** @type {Stage.OrbitDrag | null | undefined} */ S,
    /** @type {number | null} */ v,
    /** @type {number | null} */ E,
    /** @type {number} */ F,
    /** @type {number} */ q,
    /** @type {ReturnType<typeof pixelScale> | null | undefined} */ B,
    /** @type {Stage.Rehearsal | undefined} */ M,
    /** @type {Stage.Request | null | undefined} */ K,
    /** @type {Stage.Request | null | undefined} */ H,
    z = 0,
    A = 0,
    R = 0,
    /** @type {Stage.Arena | null | undefined} */ N,
    /** @type {Set<Promise<unknown>>} */ set = new Set()
  /**
   * @template T
   * @param {Promise<T>} e
   */
  function ae(e) {
    set.add(e)
    let n = () => set.delete(e)
    return (e.then(n, n), e)
  }
  async function je(/** @type {AbortSignal} */ e) {
    if (N) return N
    if ((graphics && set.size && (await Promise.allSettled(set)), !e.aborted))
      try {
        let [{ previewArena }, f] = await Promise.all([import('../scenes/forest.js'), graphics?.forest()]),
          L = await previewArena(scene, canvas2, perspectiveCamera, e, f?.forestView(/** @type {Parameters<typeof f.forestView>[0]} */ (/** @type {Stage.ActiveBackend} */ (graphics).shade)))
        return e.aborted ? L?.dispose() : ((N = L), L)
      } catch (n) {
        if (e.aborted) return
        graphics ? /** @type {Stage.Failed} */ (s)(n) : console.warn('Forest preview unavailable', n)
      }
  }
  function k() {
    if (((K = null), !H)) return
    let { audio, report, arenaLoad } = H
    ;((H = null),
      arenaLoad?.abort(),
      c.cancelSkills(),
      M?.stop(),
      i.dataset.arena && (/** @type {Stage.Arena} */ (N).hide(), h.showcase(!1), delete i.dataset.arena),
      audio.stop(),
      report(null),
      b())
  }
  async function se() {
    let e = /** @type {Stage.Request} */ (K)
    K = null
    let n = () => e === H && T(),
      { plan, bindings, audio, report } = e
    try {
      let [{ stagePreview }, C, U] = await Promise.all([
        import('../scenes/training.js'),
        c.loadSkills(plan.id, plan, n, e.options?.partner),
        e.arenaLoad && ae(je(e.arenaLoad.signal)),
        e.intro,
        e.sounds,
      ])
      if (
        !n() ||
        !C ||
        ((M ??= stagePreview(scene, /** @type {typeof c & import('../scenes/training-types.ts').CharacterStage} */ (c), perspectiveCamera, graphics)),
        graphics &&
          (set.size && (await Promise.allSettled(set)),
          !n() || (await ae(M.prepare(() => canvas2.compileAsync(scene, perspectiveCamera))), !n())))
      )
        return
      ;(U && (U.show(), h.showcase(!0), (i.dataset.arena = 'true')),
        M.start(plan.id, plan, bindings, audio, report, U, !!e.intro, e.options),
        resolutionController.reset(),
        (E = null),
        b())
    } catch (x) {
      if (!n()) return
      if (graphics) return /** @type {Stage.Failed} */ (s)(x)
      ;(console.warn('Skill preview unavailable', x), k())
    }
  }
  /** @type {App.ClassStage['play']} */
  function Oe(plan, bindings, audio, report, intro, options) {
    if (G || j || I || document.hidden || plan.id !== O || (!y && !T())) {
      report(null)
      return
    }
    k()
    let sounds = audio.prepare(plan, bindings, options?.partner),
      arenaLoad = intro ? new AbortController() : null
    ;((K = H =
      {
        plan,
        bindings,
        audio,
        report,
        intro,
        options,
        sounds,
        arenaLoad,
      }),
      T() && se(),
      intro && b())
  }
  function T() {
    return !G && !j && !y && !!O && O === c.weapon
  }
  function le(/** @type {number} */ e) {
    if (((v = null), !T() || document.hidden || I)) return
    ;(resolutionController.sample() || Q !== devicePixelRatio) && ee()
    let n = !!M?.active,
      f = !w.matches || n || A > 0,
      L =
        E != null && !resolutionController.probing && !w.matches && !B && !S && !H && !z && !A && !R && Math.abs(F - q) < 0.001,
      V = n && !resolutionController.probing && !S && !B
    if (!X.draw(e, L, V ? E : null, resolutionController.frameRate)) return b()
    let _ = f && !X.capped
    ;(Y !== _ && resolutionController.reset(), (Y = _))
    let x = E == null ? 0 : Math.min(0.05, Math.max(0, e - E) / 1e3)
    ;((E = e),
      Y && resolutionController.begin(X.nativeMs),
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
    ;((!n || !C) && frameClassCamera(perspectiveCamera, /** @type {App.Weapon} */ (c.weapon), F - c.angle, z, A, R),
      B && (canvas2.setSize(B.width, B.height, !1), (B = null)))
    let me = F + z * (1.14 - c.angle)
    if (n)
      try {
        /** @type {Stage.Rehearsal} */ (M).draw(me, x, he, F - c.angle, w.matches)
      } catch (we) {
        if (graphics) throw we
        ;(console.warn('Could not play skill', we), k())
      }
    else c.pose(me, w.matches ? 0 : x, void 0, he)
    ;(canvas2.render(scene, perspectiveCamera),
      Y && resolutionController.end(),
      f && J?.end(),
      i.dataset.ready || ((i.dataset.painted = 'true'), (i.dataset.ready = 'true')),
      M?.done && k(),
      (!w.matches || M?.active || A) && b())
  }
  function Ge(/** @type {number} */ e) {
    try {
      le(e)
    } catch (n) {
      /** @type {Stage.Failed} */ (s)(n)
    }
  }
  function b() {
    v != null || !T() || I || document.hidden || (v = requestAnimationFrame(graphics ? Ge : le))
  }
  let /** @type {number} */ de, /** @type {number} */ ce, /** @type {App.ResolutionController['tier']} */ Z
  function ee() {
    let clientWidth = canvas.clientWidth,
      clientHeight = canvas.clientHeight
    if (!clientWidth || !clientHeight || (clientWidth === de && clientHeight === ce && Q === devicePixelRatio && Z === resolutionController.tier)) return
    ;((de = clientWidth), (ce = clientHeight), (Q = devicePixelRatio), resolutionController.setViewport(clientWidth, clientHeight), (Z = resolutionController.tier))
    let f = pixelScale(clientWidth, clientHeight, Math.min(2, Q), Z.pixels)
    ;((B = f.width === canvas.width && f.height === canvas.height ? null : f),
      h.setShadowSize(Z.shadow),
      resolutionController.reset(),
      (perspectiveCamera.aspect = clientWidth / clientHeight),
      perspectiveCamera.updateProjectionMatrix(),
      b())
  }
  function te(/** @type {boolean} */ e) {
    ;((I = e),
      (I || document.hidden || j) && (v != null && cancelAnimationFrame(v), (v = S = null), k()),
      resolutionController.reset(),
      (E = null),
      J?.reset(),
      b())
  }
  let resizeObserver = new ResizeObserver(ee)
  ;(resizeObserver.observe(canvas),
    ee(),
    w.addEventListener('change', b, {
      signal,
    }),
    document.addEventListener('visibilitychange', () => te(I), {
      signal,
    }),
    window.addEventListener('resize', b, {
      signal,
    }),
    canvas.addEventListener(
      'webglcontextlost',
      () => {
        ;((j = !0), te(I), y?.abort(), N?.dispose(), (N = null))
      },
      {
        signal,
      },
    ),
    canvas.addEventListener(
      'webglcontextrestored',
      () => {
        ;((j = !1), oe(), !y && O && !T() && pe(), b())
      },
      {
        signal,
      },
    ),
    canvas.addEventListener(
      'pointerdown',
      (event) => {
        !event.isPrimary ||
          event.button !== 0 ||
          !T() ||
          (canvas.setPointerCapture(event.pointerId),
          (S = {
            pointer: event.pointerId,
            origin: event.clientX,
            start: F,
            width: canvas.clientWidth,
          }))
      },
      {
        signal,
      },
    ),
    canvas.addEventListener(
      'pointermove',
      (event) => {
        S?.pointer === event.pointerId && ((q = S.start + ((event.clientX - S.origin) * Math.PI * 2) / S.width), b())
      },
      {
        signal,
      },
    ),
    canvas.addEventListener(
      'lostpointercapture',
      () => {
        S = null
      },
      {
        signal,
      },
    ))
  async function pe() {
    for (; !G && !j;) {
      let weapon = O
      y = new AbortController()
      let { signal: signal2 } = y
      try {
        if (
          (graphics && set.size && (await Promise.allSettled(set)),
          signal2.aborted || (frameClassCamera(perspectiveCamera, weapon, 0), c.weapon !== weapon && (await c.prepare(weapon, signal2)), signal2.aborted))
        )
          continue
        if ((resolutionController.reset(), (F = q = c.angle), (E = null), m)) {
          let { createProfile } = await import('../rendering/profiler.js')
          if (signal2.aborted) continue
          J = createProfile(
            canvas,
            {
              ...p,
              weapon,
            },
            'classes',
            resolutionController,
          )
        }
        break
      } catch (f) {
        if (signal2.aborted) continue
        graphics ? /** @type {Stage.Failed} */ (s)(f) : (delete i.dataset.painted, console.warn('Fighter preview unavailable', f))
        break
      }
    }
    ;((y = null), G ? ue() : T() ? (K && se(), b()) : k())
  }
  async function ue() {
    ;(set.size && (await Promise.allSettled(set)),
      N?.dispose(),
      M?.dispose(),
      c.dispose(),
      h.dispose(),
      canvas2.dispose())
  }
  return {
    play: Oe,
    stop: k,
    get outfitAssets() {
      return c.assets
    },
    select(/** @type {App.Weapon} */ e) {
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
    turn(/** @type {number} */ e) {
      T() && ((q = e ? q + (e * Math.PI) / 4 : c.angle), b())
    },
    pause: te,
    dispose() {
      G ||
        ((G = !0),
        graphics?.detach(),
        Object.assign(graphicsRendererElement, d),
        k(),
        y?.abort(),
        abortController.abort(),
        resolutionController.dispose(),
        resizeObserver.disconnect(),
        // WebIDL converts the cleared handle null to zero during unconditional teardown.
        /** @type {(handle:number|null)=>void} */ (cancelAnimationFrame)(v),
        delete i.dataset.ready,
        delete i.dataset.painted,
        (canvas.width = canvas.height = 1),
        canvas.replaceWith(canvas.cloneNode(!1)),
        y || ue())
    },
  }
}
export { classCadence, createClassStage, frameClassCamera }
