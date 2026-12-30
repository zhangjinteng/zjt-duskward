// 从战斗读数更新计时、技能栏和飘字。技能按钮复用装备界面的图标和按键生成规则。
import { renderSkillButtons, tierIcon } from './armory.js'
import { difficulties, formatTime } from '../config/roster.js'
import { Mc as Vector4 } from '../vendor/three-webgl.js'
import { PARTY_TEAM } from '../combat/unit.js'
import {
  isHero,
  isBoss,
  isRival,
  isAlly,
  isPrimaryEcho,
  isSecondaryEcho,
  clamp,
} from '../animation/idle.ts'
/**
 * @template {keyof HTMLElementTagNameMap} K
 * @param {K} t
 * @param {string} className
 * @param {HTMLElement} n
 */
function W(t, className, n) {
  let element2 = document.createElement(t)
  return ((element2.className = className), n.append(element2), element2)
}
var V = /** @param {HTMLElement} t @param {string} textContent */ (t, textContent) => {
    t.textContent !== textContent && (t.textContent = textContent)
  },
  /** @type {(element: HTMLElement, ratio: number) => string} */
  Z = (t, r) => (t.style.transform = 'scaleX(' + clamp(r) + ')')
/** @param {HTMLElement} t */
function ye(t) {
  let divElement = document.createElement('div')
  divElement.className = 'frame-body'
  let n = W('div', 'frame-name', divElement),
    a = W('div', 'frame-bar', divElement),
    s = W('div', 'frame-health', a),
    f = W('b', 'frame-wound', s),
    b = W('b', 'frame-life', s),
    h = W('div', 'frame-marks', s),
    c = W('output', 'frame-value', s),
    T = W('b', '', W('div', 'frame-stagger', a)),
    x = W('div', 'frame-cast', divElement),
    z = W('span', 'frame-tag', x),
    F = W('span', 'frame-label', x),
    S = W('b', 'frame-timer', x)
  t.prepend(divElement)
  let y = ''
  /** @param {readonly number[]} p */
  function M(p) {
    let N = p.join()
    if (N !== y) {
      ;((y = N), h.replaceChildren())
      for (let D of p) W('i', '', h).style.left = D * 100 + '%'
    }
  }
  /** @param {import('../../types/index.ts').EnemyPanel} p */
  function B(p) {
    let { health = null, stagger = null, progress = null, cue = '' } = p
    ;(V(n, p.name ?? ''),
      (n.hidden = !p.name),
      (a.hidden = health === null),
      health !== null && (Z(b, health), Z(f, health), M(p.marks ?? []), V(c, p.value ?? '')),
      (/** @type {HTMLElement} */ (T.parentElement).hidden = stagger === null),
      stagger !== null && Z(T, stagger),
      V(z, p.tag ?? ''),
      V(F, p.cast ?? ''),
      (x.hidden = !p.tag && !p.cast),
      (S.hidden = progress === null),
      progress !== null && Z(S, progress),
      cue ? x.style.setProperty('--cue', cue) : x.style.removeProperty('--cue'))
  }
  return {
    update: B,
  }
}
var Ee = Object.freeze(new Set(['hit', 'heavy', 'cut', 'bolt', 'finish'])),
  ke = 28,
  _ = Object.freeze([
    [-42, -4],
    [42, -10],
    [-68, -22],
    [68, -16],
    [-34, -34],
    [34, -40],
    [-86, -4],
    [86, -28],
    [-56, -50],
    [56, -54],
    [-92, -38],
    [92, -8],
  ]),
  He = Object.freeze({
    normal: {
      life: 0.68,
      rise: 34,
      drift: 10,
      punch: 0.2,
      font: 20,
    },
    armored: {
      life: 0.64,
      rise: 30,
      drift: 9,
      punch: 0.14,
      font: 18,
    },
    heavy: {
      life: 0.8,
      rise: 42,
      drift: 12,
      punch: 0.26,
      font: 25,
    },
    finish: {
      life: 0.92,
      rise: 48,
      drift: 14,
      punch: 0.32,
      font: 30,
    },
  }),
  We = 0.09,
  ge = 0.03,
  Te = 0.1,
  Xe = 4.5
/**
 * @param {import('../../types/index.ts').DamageFrame} battle
 * @param {import('../../types/index.ts').DamageFrame['boss']} r
 */
function ve(battle, r) {
  return r?.rival || r?.side === 'hero'
    ? 1.68
    : battle?.state?.boss === r || battle?.bossHealth != null || battle?.foe?.boss === 'lion'
      ? 1.62
      : 2.05
}
/**
 * @param {import('../../types/index.ts').DamageEvent} position
 * @param {import('../../types/index.ts').DamageFrame} r
 * @param {import('../../types/index.ts').HitNumber} n
 * @returns {import('../../types/index.ts').HitNumber | null}
 */
function be(position, r, n) {
  if (!position) return null
  let a = position.kind === 'morrow' && position.cue === 'slam' && position.reversed === !0
  if (!a) {
    if (!Ee.has(position.kind) || position.intercepted || position.stolen) return null
    let A = r?.unit?.id,
      j = r?.foe?.id
    if ((j != null && position.unit === j) || (A != null && position.unit != null && position.unit !== A)) return null
    let actor = position.actor
    if (actor != null) {
      if (
        actor === r?.boss ||
        isBoss(actor) ||
        isRival(actor) ||
        isSecondaryEcho(actor) ||
        isAlly(actor) ||
        (r?.hero && actor !== r.hero && !isHero(actor) && !isPrimaryEcho(actor))
      )
        return null
    } else if (!(
      (A != null && position.unit === A) ||
      (position.unit != null && r?.combat?.unit?.(position.unit)?.team === PARTY_TEAM)
    ))
      return null
  }
  let damage = position.damage
  if (typeof damage != 'number' || !Number.isFinite(damage) || damage <= 0) return null
  let f = damage < 0.5,
    amount = f ? damage : Math.round(damage),
    text = f ? '<1' : String(amount),
    boss = r?.boss,
    T = Number.isFinite(boss?.x) && Number.isFinite(boss?.z),
    x = Number.isFinite(position.x) && Number.isFinite(position.z),
    z,
    F
  if (T)
    x && Math.hypot(/** @type {number} */ (position.x) - boss.x, /** @type {number} */ (position.z) - boss.z) <= Xe
      ? ((z = boss.x + (/** @type {number} */ (position.x) - boss.x) * 0.4), (F = boss.z + (/** @type {number} */ (position.z) - boss.z) * 0.4))
      : ((z = boss.x), (F = boss.z))
  else if (x) ((z = /** @type {number} */ (position.x)), (F = /** @type {number} */ (position.z)))
  else return null
  let S = Number.isFinite(boss?.y) ? boss.y : 0,
    y = ve(r, boss),
    M
  a || position.kind === 'finish' || !Number.isFinite(position.y) || /** @type {number} */ (position.y) < S + 0.75
    ? (M = S + y + 0.1)
    : (M = Math.max(S + y - 0.14, Math.min(S + y + 0.65, /** @type {number} */ (position.y) + 0.34)))
  let B = typeof position.armor == 'number' && Number.isFinite(position.armor) && position.armor < 1,
    p = !f && (position.kind === 'finish' || amount >= 100),
    N = !f && !p && (position.kind === 'heavy' || (position.kind === 'bolt' && !!position.finisher) || amount >= 45),
    /** @type {keyof typeof He} */
    tier = p ? 'finish' : N ? 'heavy' : B ? 'armored' : 'normal',
    side = position.impact?.side === -1 || position.hand === 'left' ? -1 : position.impact?.side === 1 || position.hand === 'right' ? 1 : 0
  return n
    ? ((n.amount = amount), (n.text = text), (n.tier = tier), (n.side = side), (n.wx = z), (n.wy = M), (n.wz = F), n)
    : {
        amount,
        text,
        tier,
        side,
        wx: z,
        wy: M,
        wz: F,
      }
}
/**
 * @param {HTMLElement} t
 * @param {HTMLElement | null} r
 * @param {{ width: number, height: number }} n
 */
function De(t, r, n) {
  let a = r?.ownerDocument?.defaultView ?? t?.ownerDocument?.defaultView ?? globalThis
  return (
    (n.width = a?.innerWidth > 0 ? a.innerWidth : 1280),
    (n.height = a?.innerHeight > 0 ? a.innerHeight : 720),
    n
  )
}
/**
 * @param {number} t
 * @param {number} r
 * @param {number} n
 * @param {number} a
 */
function G(t, r, n, a) {
  let s = 18 * a + r,
    f = Math.min(s, n * 0.5),
    b = Math.max(f, n - s)
  return Math.max(f, Math.min(b, t))
}
/**
 * @param {number} t
 * @param {number} r
 * @param {number} n
 * @param {number} a
 * @param {number} s
 * @param {number} f
 */
function R(t, r, n, a, s, f) {
  let h =
      (Math.abs(r - a * 0.5) < Math.max(180 * f, a * 0.24)
        ? Math.max(118 * f, s * 0.2)
        : Math.max(44 * f, s * 0.08)) + n,
    c = Math.max(h, Math.min(s - 56 * f, s * 0.8) - n)
  return Math.max(h, Math.min(c, t))
}
/**
 * @param {number} t
 * @param {number} r
 * @param {number} n
 * @param {number} a
 * @param {import('../../types/index.ts').HitLabel[]} s
 * @param {import('../../types/index.ts').HitLabel} f
 */
function J(t, r, n, a, s, f) {
  let b = 0
  for (let index = 0; index < s.length; index++) {
    let c = s[index]
    if (!c.active || !c.visible || c === f) continue
    let T = n + c.halfW - Math.abs(t - c.screenX)
    if (T <= 0) continue
    let x = a + c.halfH - Math.abs(r - c.screenY)
    x <= 0 || (b += T * x)
  }
  return b
}
/** @param {boolean | undefined} t */
function Ae(t) {
  return t === !0
    ? !0
    : t === !1
      ? !1
      : !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
}
/**
 * @param {import('../../types/index.ts').HitLabel} t
 * @param {boolean} r
 * @param {{ riseY: number, driftX: number, scaleFactor: number, opacity: number }} n
 */
function we(t, r, n) {
  let a = Math.max(0, Math.min(1, t.age / t.life))
  if (r)
    return (
      (n.riseY = 0),
      (n.driftX = 0),
      (n.scaleFactor = 1),
      (n.opacity = a <= 0.72 ? 1 : Math.pow(Math.max(0, 1 - (a - 0.72) / 0.28), 1.4)),
      n
    )
  ;((n.riseY = t.rise * (1 - Math.pow(1 - a, 2.2))),
    (n.driftX = t.side * t.drift * (1 - Math.pow(1 - a, 1.8))))
  let s = Math.min(1, t.age / We),
    f = Math.pow(1 - s, 2.4),
    b = a > 0.68 ? 0.06 * ((a - 0.68) / 0.32) : 0
  n.scaleFactor = 1 + t.punch * f - b
  let h = t.age < ge ? 0.86 + 0.14 * (t.age / ge) : 1,
    c = a <= 0.62 ? 1 : Math.pow(Math.max(0, 1 - (a - 0.62) / 0.38), 1.5)
  return ((n.opacity = h * c), n)
}
/**
 * @param {HTMLElement} t
 * @param {{ capacity?: number }} [options]
 */
function Me(t, { capacity: capacity2 = ke } = {}) {
  let n = Math.max(1, Math.floor(capacity2)),
    a = t?.ownerDocument ?? globalThis.document ?? null,
    /** @type {HTMLDivElement | null} */
    geometry = null
  a?.createElement &&
    ((geometry = a.createElement('div')),
    (geometry.className = 'damage-numbers'),
    geometry.setAttribute?.('aria-hidden', 'true'),
    t?.prepend ? t.prepend(geometry) : t?.append && t.append(geometry))
  /** @type {import('../../types/index.ts').HitLabel[]} */
  let array = new Array(n),
    /** @type {import('../../types/index.ts').HitNumber[]} */
    array2 = new Array(n)
  for (let index = 0; index < n; index++) {
    let l = null
    ;(a?.createElement &&
      ((l = a.createElement('span')),
      (l.className = 'damage-number'),
      (l.hidden = !0),
      (l.style.opacity = '0'),
      geometry?.append(l)),
      (array[index] = {
        el: l,
        active: !1,
        visible: !1,
        age: 0,
        life: 0.68,
        amount: 0,
        text: '',
        tier: 'normal',
        wx: 0,
        wy: 0,
        wz: 0,
        ox: 0,
        oy: 0,
        side: 1,
        rise: 34,
        drift: 10,
        punch: 0.2,
        halfW: 22,
        halfH: 14,
        screenX: 0,
        screenY: 0,
        seq: 0,
        renderedTier: '',
        renderedText: '',
      }),
      (array2[index] = {
        amount: 0,
        text: '',
        tier: 'normal',
        side: 0,
        wx: 0,
        wy: 0,
        wz: 0,
      }))
  }
  let vector4 = new Vector4(),
    position = {
      x: 0,
      y: 0,
    },
    T = {
      width: 1280,
      height: 720,
    },
    x = {
      riseY: 0,
      driftX: 0,
      scaleFactor: 1,
      opacity: 1,
    },
    /** @type {import('../../types/index.ts').HitNumber} */
    z = {
      amount: 0,
      text: '',
      tier: 'normal',
      side: 0,
      wx: 0,
      wy: 0,
      wz: 0,
    },
    F = 0,
    S = 0,
    y = 0,
    M = 0,
    B = 0,
    weakSet = new WeakSet(),
    N = !1
  /**
   * @param {import("three").Camera | null} camera
   * @param {number} l
   * @param {number} i
   * @param {number} g
   * @param {number} w
   * @param {number} d
   */
  function D(camera, l, i, g, w, d) {
    if (
      !camera?.matrixWorldInverse ||
      !camera?.projectionMatrix ||
      (vector4.set(l, i, g, 1).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix), !(vector4.w > 1e-4))
    )
      return !1
    let E = vector4.x / vector4.w,
      o = vector4.y / vector4.w
    return !Number.isFinite(E) || !Number.isFinite(o) || Math.abs(E) > 1.12 || Math.abs(o) > 1.12
      ? !1
      : ((position.x = (E * 0.5 + 0.5) * w), (position.y = (0.5 - o * 0.5) * d), !0)
  }
  /** @param {import('../../types/index.ts').HitLabel} e */
  function q(e) {
    ;((e.visible = !1), e.el && !e.el.hidden && (e.el.hidden = !0))
  }
  /** @param {import('../../types/index.ts').HitLabel} e */
  function A(e) {
    e.active &&
      ((e.active = !1),
      (e.visible = !1),
      (e.age = 0),
      F--,
      e.el && ((e.el.hidden = !0), (e.el.style.opacity = '0')))
  }
  function j() {
    if (F > 0) for (let index2 = 0; index2 < array.length; index2++) array[index2].active && A(array[index2])
    ;((S = 0), (y = 0), (M = 0), (weakSet = new WeakSet()))
  }
  function C() {
    let e = array[0]
    for (let index2 = 0; index2 < array.length; index2++) {
      let i = array[index2]
      if (!i.active) return i
      i.seq < e.seq && (e = i)
    }
    return (A(e), e)
  }
  /**
   * @param {import('../../types/index.ts').HitLabel} e
   * @param {number} l
   * @param {number} i
   * @param {number} g
   * @param {number} w
   * @param {number} d
   * @param {number} E
   * @param {boolean} o
   */
  function Q(e, l, i, g, w, d, E, o) {
    let X = E === 0 || M % 2 === (E < 0 ? 0 : 1) ? M : (M + 1) % _.length
    M = (X + 1) % _.length
    let O = o ? -10 * d : 0,
      screenX = G(l + _[X][0] * d, e.halfW, g, d),
      screenY = R(i + _[X][1] * d + O, screenX, e.halfH, g, w, d),
      side = _[X][0] < 0 ? -1 : 1,
      H = J(screenX, screenY, e.halfW, e.halfH, array, e)
    if (H === 0) {
      ;((e.ox = screenX - l), (e.oy = screenY - i), (e.side = side), (e.screenX = screenX), (e.screenY = screenY))
      return
    }
    for (let index2 = 1; index2 < _.length; index2++) {
      let u = _[(X + index2) % _.length],
        v = G(l + u[0] * d, e.halfW, g, d),
        P = R(i + u[1] * d + O, v, e.halfH, g, w, d),
        L = J(v, P, e.halfW, e.halfH, array, e)
      if (L < H && ((H = L), (screenX = v), (screenY = P), (side = u[0] < 0 ? -1 : 1), L === 0)) break
    }
    if (H > 0)
      for (let index3 = 1; index3 <= 6 && H > 0; index3++) {
        let u = (44 + index3 * 26) * d,
          v = [-index3 * 24 * d, -index3 * 12 * d, index3 * 18 * d]
        for (let index4 = 0; index4 < v.length && H > 0; index4++)
          for (let L = 0; L < 2 && H > 0; L++) {
            let te = (X + index3 + L) % 2 === 0 ? -1 : 1,
              K = G(l + te * u, e.halfW, g, d),
              ne = R(i + v[index4] + O, K, e.halfH, g, w, d),
              ie = J(K, ne, e.halfW, e.halfH, array, e)
            ie < H && ((H = ie), (screenX = K), (screenY = ne), (side = te))
          }
      }
    ;((e.ox = screenX - l), (e.oy = screenY - i), (e.side = side), (e.screenX = screenX), (e.screenY = screenY))
  }
  /**
   * @param {import('../../types/index.ts').HitLabel} e
   * @param {number} screenX
   * @param {number} screenY
   * @param {number} g
   * @param {number} w
   */
  function $(e, screenX, screenY, g, w) {
    ;((e.screenX = screenX), (e.screenY = screenY), (e.visible = !0))
    let { el: element2 } = e
    element2 &&
      (e.renderedText !== e.text && ((element2.textContent = e.text), (e.renderedText = e.text)),
      e.renderedTier !== e.tier && (element2.dataset && (element2.dataset.tier = e.tier), (e.renderedTier = e.tier)),
      element2.hidden && (element2.hidden = !1),
      (element2.style.transform =
        'translate3d(' +
        screenX.toFixed(1) +
        'px,' +
        screenY.toFixed(1) +
        'px,0) translate(-50%,-50%) scale(' +
        g.toFixed(3) +
        ')'),
      (element2.style.opacity = w.toFixed(3)))
  }
  /**
   * @param {import('../../types/index.ts').HitNumber} e
   * @param {import("three").Camera | null} l
   * @param {number} i
   * @param {number} g
   * @param {number} w
   * @param {boolean} d
   */
  function ee(e, l, i, g, w, d) {
    let E = He[e.tier],
      o = C()
    ;((o.active = !0),
      (o.age = 0),
      (o.life = E.life),
      (o.amount = e.amount),
      (o.text = e.text),
      (o.tier = e.tier),
      (o.wx = e.wx),
      (o.wy = e.wy),
      (o.wz = e.wz),
      (o.rise = E.rise * w),
      (o.drift = E.drift * w),
      (o.punch = E.punch))
    let X = E.font * w
    if (
      ((o.halfW = e.text.length * X * 0.36 + 7 * w),
      (o.halfH = X * 0.58 + 5 * w),
      (o.seq = ++B),
      F++,
      D(l, o.wx, o.wy, o.wz, i, g))
    )
      (Q(o, position.x, position.y, i, g, w, e.side, e.tier === 'finish'),
        we(o, d, x),
        $(o, o.screenX, o.screenY, x.scaleFactor, x.opacity))
    else {
      let O = _[M]
      ;((M = (M + 1) % _.length), (o.ox = O[0] * w), (o.oy = O[1] * w), (o.side = O[0] < 0 ? -1 : 1), q(o))
    }
  }
  /** @param {import('../../types/index.ts').DamageFrame} e */
  function Fe(e) {
    if (N) return
    let events = e?.events
    if (events?.length)
      for (let index2 = 0; index2 < events.length; index2++) {
        let event = events[index2]
        if (!event || (typeof event == 'object' && weakSet.has(event))) continue
        let w = (S + y) % n
        be(event, e, array2[w]) && (typeof event == 'object' && weakSet.add(event), y === n ? (S = (S + 1) % n) : y++)
      }
  }
  /**
   * @param {import('../../types/index.ts').DamageFrame} e
   * @param {import('../../types/index.ts').DamageView} [options]
   */
  function Se(
    e,
    { dt: l = 0, camera = null, reduced, cinematic = !1, paused = !1, ended = !1 } = {},
  ) {
    if (N) return
    if (paused || cinematic || ended) {
      ;(F > 0 || y > 0) && j()
      let events = e?.events
      if (events?.length) for (let index2 = 0; index2 < events.length; index2++) events[index2] && typeof events[index2] == 'object' && weakSet.add(events[index2])
      return
    }
    let events2 = e?.events,
      X = !!(events2 && events2.length)
    if (F === 0 && y === 0 && !X) return
    let O = Ae(reduced),
      Y = Number.isFinite(l) && l > 0 ? Math.min(l, Te) : 0,
      { width, height } = De(t, geometry, T),
      H = Math.max(0.74, Math.min(1.22, Math.min(width / 1280, height / 720)))
    if ((camera && camera.updateMatrixWorld?.(), F > 0))
      for (let index3 = 0; index3 < array.length; index3++) {
        let u = array[index3]
        if (!u.active) continue
        if (((u.age += Y), u.age >= u.life)) {
          A(u)
          continue
        }
        if (!camera || !D(camera, u.wx, u.wy, u.wz, width, height)) {
          q(u)
          continue
        }
        we(u, O, x)
        let v = G(position.x + u.ox + x.driftX, u.halfW, width, H),
          P = R(position.y + u.oy - x.riseY, v, u.halfH, width, height, H)
        $(u, v, P, x.scaleFactor, x.opacity)
      }
    if (!camera) {
      ;((S = 0), (y = 0))
      return
    }
    if (y > 0) {
      for (let index4 = 0; index4 < y; index4++) ee(array2[(S + index4) % n], camera, width, height, H, O)
      ;((S = 0), (y = 0))
    }
    if (X)
      for (let m = 0; m < events2.length; m++) {
        let u = events2[m]
        if (!u || (typeof u == 'object' && weakSet.has(u))) continue
        let v = be(u, e, z)
        v && (typeof u == 'object' && weakSet.add(u), ee(v, camera, width, height, H, O))
      }
  }
  function ze() {
    N || ((N = !0), j(), geometry?.remove?.())
  }
  function Ne() {
    let e = []
    for (let index2 = 0; index2 < array.length; index2++) {
      let i = array[index2]
      i.active &&
        e.push({
          amount: i.amount,
          text: i.text,
          tier: i.tier,
          x: i.screenX,
          y: i.screenY,
          halfW: i.halfW,
          halfH: i.halfH,
          visible: i.visible,
          age: i.age,
          life: i.life,
          wx: i.wx,
          wy: i.wy,
          wz: i.wz,
          ox: i.ox,
          oy: i.oy,
        })
    }
    return e
  }
  return {
    capture: Fe,
    update: Se,
    clear: j,
    dispose: ze,
    snapshot: Ne,
    get active() {
      return F
    },
    get capacity() {
      return n
    },
    get element() {
      return geometry
    },
  }
}
var U = /** @template {import('../../types/platform.ts').ShellId} K @param {K} t */
  (t) => document.getElementById(t)
/**
 * @param {import('../../types/index.ts').KeyBindings} t
 * @param {{ capacity?: number }} [r]
 */
function createHud(t, r = {}) {
  let n = ye(U('frame')),
    dock = U('dock'),
    skills = renderSkillButtons(dock, t),
    f = U('time'),
    b = U('damage'),
    damageNumbers = Me(U('hud'), r),
    c = -1,
    /** @type {import('../../types/index.ts').Tier | undefined} */
    T
  /**
   * @param {import('../../types/index.ts').HudFighter & import('../../types/index.ts').DamageFrame & { hero: { flash: number } }} z
   * @param {import('../../types/index.ts').EnemyPanel} F
   * @param {number} S
   * @param {import('../../types/index.ts').Tier} y
   * @param {(key: string, reserve: boolean) => boolean} [M]
   * @param {import('../../types/index.ts').DamageView} [B]
   */
  function x(z, F, S, y, M, B) {
    ;(y !== T && ((U('tier').innerHTML = tierIcon(y) + difficulties[y]), (T = y)),
      n.update(F),
      skills.update(z, M))
    let p = Math.floor(S)
    ;(p !== c && ((c = p), (f.textContent = formatTime(p).slice(0, 5))),
      (b.style.opacity = Math.min(1, z.hero.flash * 0.55 + Math.max(0, 0.28 - z.hero.hp)).toFixed(2)),
      B && damageNumbers.update(z, B))
  }
  return {
    dock,
    skills,
    damageNumbers,
    capture: damageNumbers.capture,
    update: x,
    clear: damageNumbers.clear,
    dispose: damageNumbers.dispose,
  }
}
export { createHud }
