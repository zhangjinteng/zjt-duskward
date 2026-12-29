import { renderSkillButtons, tierIcon } from './armory.js'
import { difficulties, formatTime } from '../config/roster.js'
import { Mc as ue } from '../vendor/three-webgl.js'
import { PARTY_TEAM } from '../combat/unit.js'
import {
  isHero,
  isBoss,
  isRival,
  isAlly,
  isPrimaryEcho,
  isSecondaryEcho,
  clamp,
} from '../animation/idle.js'
function W(t, r, n) {
  let a = document.createElement(t)
  return ((a.className = r), n.append(a), a)
}
var V = (t, r) => {
    t.textContent !== r && (t.textContent = r)
  },
  Z = (t, r) => (t.style.transform = 'scaleX(' + clamp(r) + ')')
function ye(t) {
  let r = document.createElement('div')
  r.className = 'frame-body'
  let n = W('div', 'frame-name', r),
    a = W('div', 'frame-bar', r),
    s = W('div', 'frame-health', a),
    f = W('b', 'frame-wound', s),
    b = W('b', 'frame-life', s),
    h = W('div', 'frame-marks', s),
    c = W('output', 'frame-value', s),
    T = W('b', '', W('div', 'frame-stagger', a)),
    x = W('div', 'frame-cast', r),
    z = W('span', 'frame-tag', x),
    F = W('span', 'frame-label', x),
    S = W('b', 'frame-timer', x)
  t.prepend(r)
  let y = ''
  function M(p) {
    let N = p.join()
    if (N !== y) {
      ;((y = N), h.replaceChildren())
      for (let D of p) W('i', '', h).style.left = D * 100 + '%'
    }
  }
  function B(p) {
    let { health: N = null, stagger: D = null, progress: q = null, cue: A = '' } = p
    ;(V(n, p.name ?? ''),
      (n.hidden = !p.name),
      (a.hidden = N === null),
      N !== null && (Z(b, N), Z(f, N), M(p.marks ?? []), V(c, p.value ?? '')),
      (T.parentElement.hidden = D === null),
      D !== null && Z(T, D),
      V(z, p.tag ?? ''),
      V(F, p.cast ?? ''),
      (x.hidden = !p.tag && !p.cast),
      (S.hidden = q === null),
      q !== null && Z(S, q),
      A ? x.style.setProperty('--cue', A) : x.style.removeProperty('--cue'))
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
function ve(t, r) {
  return r?.rival || r?.side === 'hero'
    ? 1.68
    : t?.state?.boss === r || t?.bossHealth != null || t?.foe?.boss === 'lion'
      ? 1.62
      : 2.05
}
function be(t, r, n) {
  if (!t) return null
  let a = t.kind === 'morrow' && t.cue === 'slam' && t.reversed === !0
  if (!a) {
    if (!Ee.has(t.kind) || t.intercepted || t.stolen) return null
    let A = r?.unit?.id,
      j = r?.foe?.id
    if ((j != null && t.unit === j) || (A != null && t.unit != null && t.unit !== A)) return null
    let C = t.actor
    if (C != null) {
      if (
        C === r?.boss ||
        isBoss(C) ||
        isRival(C) ||
        isSecondaryEcho(C) ||
        isAlly(C) ||
        (r?.hero && C !== r.hero && !isHero(C) && !isPrimaryEcho(C))
      )
        return null
    } else if (!(
      (A != null && t.unit === A) ||
      (t.unit != null && r?.combat?.unit?.(t.unit)?.team === PARTY_TEAM)
    ))
      return null
  }
  let s = t.damage
  if (typeof s != 'number' || !Number.isFinite(s) || s <= 0) return null
  let f = s < 0.5,
    b = f ? s : Math.round(s),
    h = f ? '<1' : String(b),
    c = r?.boss,
    T = Number.isFinite(c?.x) && Number.isFinite(c?.z),
    x = Number.isFinite(t.x) && Number.isFinite(t.z),
    z,
    F
  if (T)
    x && Math.hypot(t.x - c.x, t.z - c.z) <= Xe
      ? ((z = c.x + (t.x - c.x) * 0.4), (F = c.z + (t.z - c.z) * 0.4))
      : ((z = c.x), (F = c.z))
  else if (x) ((z = t.x), (F = t.z))
  else return null
  let S = Number.isFinite(c?.y) ? c.y : 0,
    y = ve(r, c),
    M
  a || t.kind === 'finish' || !Number.isFinite(t.y) || t.y < S + 0.75
    ? (M = S + y + 0.1)
    : (M = Math.max(S + y - 0.14, Math.min(S + y + 0.65, t.y + 0.34)))
  let B = typeof t.armor == 'number' && Number.isFinite(t.armor) && t.armor < 1,
    p = !f && (t.kind === 'finish' || b >= 100),
    N = !f && !p && (t.kind === 'heavy' || (t.kind === 'bolt' && !!t.finisher) || b >= 45),
    D = p ? 'finish' : N ? 'heavy' : B ? 'armored' : 'normal',
    q = t.impact?.side === -1 || t.hand === 'left' ? -1 : t.impact?.side === 1 || t.hand === 'right' ? 1 : 0
  return n
    ? ((n.amount = b), (n.text = h), (n.tier = D), (n.side = q), (n.wx = z), (n.wy = M), (n.wz = F), n)
    : {
        amount: b,
        text: h,
        tier: D,
        side: q,
        wx: z,
        wy: M,
        wz: F,
      }
}
function De(t, r, n) {
  let a = r?.ownerDocument?.defaultView ?? t?.ownerDocument?.defaultView ?? globalThis
  return (
    (n.width = a?.innerWidth > 0 ? a.innerWidth : 1280),
    (n.height = a?.innerHeight > 0 ? a.innerHeight : 720),
    n
  )
}
function G(t, r, n, a) {
  let s = 18 * a + r,
    f = Math.min(s, n * 0.5),
    b = Math.max(f, n - s)
  return Math.max(f, Math.min(b, t))
}
function R(t, r, n, a, s, f) {
  let h =
      (Math.abs(r - a * 0.5) < Math.max(180 * f, a * 0.24)
        ? Math.max(118 * f, s * 0.2)
        : Math.max(44 * f, s * 0.08)) + n,
    c = Math.max(h, Math.min(s - 56 * f, s * 0.8) - n)
  return Math.max(h, Math.min(c, t))
}
function J(t, r, n, a, s, f) {
  let b = 0
  for (let h = 0; h < s.length; h++) {
    let c = s[h]
    if (!c.active || !c.visible || c === f) continue
    let T = n + c.halfW - Math.abs(t - c.screenX)
    if (T <= 0) continue
    let x = a + c.halfH - Math.abs(r - c.screenY)
    x <= 0 || (b += T * x)
  }
  return b
}
function Ae(t) {
  return t === !0
    ? !0
    : t === !1
      ? !1
      : !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
}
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
function Me(t, { capacity: r = ke } = {}) {
  let n = Math.max(1, Math.floor(r)),
    a = t?.ownerDocument ?? globalThis.document ?? null,
    s = null
  a?.createElement &&
    ((s = a.createElement('div')),
    (s.className = 'damage-numbers'),
    s.setAttribute?.('aria-hidden', 'true'),
    t?.prepend ? t.prepend(s) : t?.append && t.append(s))
  let f = new Array(n),
    b = new Array(n)
  for (let e = 0; e < n; e++) {
    let l = null
    ;(a?.createElement &&
      ((l = a.createElement('span')),
      (l.className = 'damage-number'),
      (l.hidden = !0),
      (l.style.opacity = '0'),
      s?.append(l)),
      (f[e] = {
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
      (b[e] = {
        amount: 0,
        text: '',
        tier: 'normal',
        side: 0,
        wx: 0,
        wy: 0,
        wz: 0,
      }))
  }
  let h = new ue(),
    c = {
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
    p = new WeakSet(),
    N = !1
  function D(e, l, i, g, w, d) {
    if (
      !e?.matrixWorldInverse ||
      !e?.projectionMatrix ||
      (h.set(l, i, g, 1).applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix), !(h.w > 1e-4))
    )
      return !1
    let E = h.x / h.w,
      o = h.y / h.w
    return !Number.isFinite(E) || !Number.isFinite(o) || Math.abs(E) > 1.12 || Math.abs(o) > 1.12
      ? !1
      : ((c.x = (E * 0.5 + 0.5) * w), (c.y = (0.5 - o * 0.5) * d), !0)
  }
  function q(e) {
    ;((e.visible = !1), e.el && !e.el.hidden && (e.el.hidden = !0))
  }
  function A(e) {
    e.active &&
      ((e.active = !1),
      (e.visible = !1),
      (e.age = 0),
      F--,
      e.el && ((e.el.hidden = !0), (e.el.style.opacity = '0')))
  }
  function j() {
    if (F > 0) for (let e = 0; e < f.length; e++) f[e].active && A(f[e])
    ;((S = 0), (y = 0), (M = 0), (p = new WeakSet()))
  }
  function C() {
    let e = f[0]
    for (let l = 0; l < f.length; l++) {
      let i = f[l]
      if (!i.active) return i
      i.seq < e.seq && (e = i)
    }
    return (A(e), e)
  }
  function Q(e, l, i, g, w, d, E, o) {
    let X = E === 0 || M % 2 === (E < 0 ? 0 : 1) ? M : (M + 1) % _.length
    M = (X + 1) % _.length
    let O = o ? -10 * d : 0,
      Y = G(l + _[X][0] * d, e.halfW, g, d),
      k = R(i + _[X][1] * d + O, Y, e.halfH, g, w, d),
      I = _[X][0] < 0 ? -1 : 1,
      H = J(Y, k, e.halfW, e.halfH, f, e)
    if (H === 0) {
      ;((e.ox = Y - l), (e.oy = k - i), (e.side = I), (e.screenX = Y), (e.screenY = k))
      return
    }
    for (let m = 1; m < _.length; m++) {
      let u = _[(X + m) % _.length],
        v = G(l + u[0] * d, e.halfW, g, d),
        P = R(i + u[1] * d + O, v, e.halfH, g, w, d),
        L = J(v, P, e.halfW, e.halfH, f, e)
      if (L < H && ((H = L), (Y = v), (k = P), (I = u[0] < 0 ? -1 : 1), L === 0)) break
    }
    if (H > 0)
      for (let m = 1; m <= 6 && H > 0; m++) {
        let u = (44 + m * 26) * d,
          v = [-m * 24 * d, -m * 12 * d, m * 18 * d]
        for (let P = 0; P < v.length && H > 0; P++)
          for (let L = 0; L < 2 && H > 0; L++) {
            let te = (X + m + L) % 2 === 0 ? -1 : 1,
              K = G(l + te * u, e.halfW, g, d),
              ne = R(i + v[P] + O, K, e.halfH, g, w, d),
              ie = J(K, ne, e.halfW, e.halfH, f, e)
            ie < H && ((H = ie), (Y = K), (k = ne), (I = te))
          }
      }
    ;((e.ox = Y - l), (e.oy = k - i), (e.side = I), (e.screenX = Y), (e.screenY = k))
  }
  function $(e, l, i, g, w) {
    ;((e.screenX = l), (e.screenY = i), (e.visible = !0))
    let { el: d } = e
    d &&
      (e.renderedText !== e.text && ((d.textContent = e.text), (e.renderedText = e.text)),
      e.renderedTier !== e.tier && (d.dataset && (d.dataset.tier = e.tier), (e.renderedTier = e.tier)),
      d.hidden && (d.hidden = !1),
      (d.style.transform =
        'translate3d(' +
        l.toFixed(1) +
        'px,' +
        i.toFixed(1) +
        'px,0) translate(-50%,-50%) scale(' +
        g.toFixed(3) +
        ')'),
      (d.style.opacity = w.toFixed(3)))
  }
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
      (Q(o, c.x, c.y, i, g, w, e.side, e.tier === 'finish'),
        we(o, d, x),
        $(o, o.screenX, o.screenY, x.scaleFactor, x.opacity))
    else {
      let O = _[M]
      ;((M = (M + 1) % _.length), (o.ox = O[0] * w), (o.oy = O[1] * w), (o.side = O[0] < 0 ? -1 : 1), q(o))
    }
  }
  function Fe(e) {
    if (N) return
    let l = e?.events
    if (l?.length)
      for (let i = 0; i < l.length; i++) {
        let g = l[i]
        if (!g || (typeof g == 'object' && p.has(g))) continue
        let w = (S + y) % n
        be(g, e, b[w]) && (typeof g == 'object' && p.add(g), y === n ? (S = (S + 1) % n) : y++)
      }
  }
  function Se(
    e,
    { dt: l = 0, camera: i = null, reduced: g, cinematic: w = !1, paused: d = !1, ended: E = !1 } = {},
  ) {
    if (N) return
    if (d || w || E) {
      ;(F > 0 || y > 0) && j()
      let m = e?.events
      if (m?.length) for (let u = 0; u < m.length; u++) m[u] && typeof m[u] == 'object' && p.add(m[u])
      return
    }
    let o = e?.events,
      X = !!(o && o.length)
    if (F === 0 && y === 0 && !X) return
    let O = Ae(g),
      Y = Number.isFinite(l) && l > 0 ? Math.min(l, Te) : 0,
      { width: k, height: I } = De(t, s, T),
      H = Math.max(0.74, Math.min(1.22, Math.min(k / 1280, I / 720)))
    if ((i && i.updateMatrixWorld?.(), F > 0))
      for (let m = 0; m < f.length; m++) {
        let u = f[m]
        if (!u.active) continue
        if (((u.age += Y), u.age >= u.life)) {
          A(u)
          continue
        }
        if (!i || !D(i, u.wx, u.wy, u.wz, k, I)) {
          q(u)
          continue
        }
        we(u, O, x)
        let v = G(c.x + u.ox + x.driftX, u.halfW, k, H),
          P = R(c.y + u.oy - x.riseY, v, u.halfH, k, I, H)
        $(u, v, P, x.scaleFactor, x.opacity)
      }
    if (!i) {
      ;((S = 0), (y = 0))
      return
    }
    if (y > 0) {
      for (let m = 0; m < y; m++) ee(b[(S + m) % n], i, k, I, H, O)
      ;((S = 0), (y = 0))
    }
    if (X)
      for (let m = 0; m < o.length; m++) {
        let u = o[m]
        if (!u || (typeof u == 'object' && p.has(u))) continue
        let v = be(u, e, z)
        v && (typeof u == 'object' && p.add(u), ee(v, i, k, I, H, O))
      }
  }
  function ze() {
    N || ((N = !0), j(), s?.remove?.())
  }
  function Ne() {
    let e = []
    for (let l = 0; l < f.length; l++) {
      let i = f[l]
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
      return s
    },
  }
}
var U = (t) => document.getElementById(t)
function createHud(t, r = {}) {
  let n = ye(U('frame')),
    a = U('dock'),
    s = renderSkillButtons(a, t),
    f = U('time'),
    b = U('damage'),
    h = Me(U('hud'), r),
    c = -1,
    T
  function x(z, F, S, y, M, B) {
    ;(y !== T && ((U('tier').innerHTML = tierIcon(y) + difficulties[y]), (T = y)),
      n.update(F),
      s.update(z, M))
    let p = Math.floor(S)
    ;(p !== c && ((c = p), (f.textContent = formatTime(p).slice(0, 5))),
      (b.style.opacity = Math.min(1, z.hero.flash * 0.55 + Math.max(0, 0.28 - z.hero.hp)).toFixed(2)),
      B && h.update(z, B))
  }
  return {
    dock: a,
    skills: s,
    damageNumbers: h,
    capture: h.capture,
    update: x,
    clear: h.clear,
    dispose: h.dispose,
  }
}
export { createHud }
