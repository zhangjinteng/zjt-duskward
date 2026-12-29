import { createController, createInputBuffer } from '../input/controller.js'
import { icon } from './icons.js'
import { bindingGroups, createSoloKeys, createSoloPad, d as Mt } from './settings.js'
import { tierIcon } from './armory.js'
import { graphicsSettings } from '../config/graphics.js'
import { a as gt } from '../input/pointer.js'
import { createKeyDialog } from './key-dialog.js'
import { bindVoiceSample, bindGraphics } from './preferences.js'
import { createWaitlistDialog } from './waitlist.js'
import { bindBackdrop } from './dialog.js'
import { createPreviewAudio } from '../audio/menu-preview.js'

var Z = (e) => document.getElementById(e)

function _n(e, t) {
  let i = Z('captureSlot')
  if (((i.innerHTML = tierIcon(e === 'controller' ? 'controller' : 'keys')), i.append(e), t)) {
    let n = document.createElement('kbd')
    ;((n.textContent = t), i.append(n))
  }
}

function bn(e, t) {
  let n = t.getBoundingClientRect(),
    r = e.offsetWidth,
    o = e.offsetHeight,
    l = n.right - r,
    a = n.bottom + 12,
    s = n.top - 12 - o,
    c = a + o + 12 <= innerHeight ? a : s >= 12 ? s : (innerHeight - o) / 2
  ;((e.style.left = Math.max(12, Math.min(l, innerWidth - r - 12)) + 'px'),
    (e.style.top = Math.max(12, c) + 'px'))
}

function Vn(e, t, i, n) {
  let r = createInputBuffer(),
    o,
    l,
    a,
    s
  function c(f) {
    let h = () => f.close()
    return f.id === 'waitlistDialog'
      ? {
          root: f,
          initial: f.querySelector('input'),
          back: h,
        }
      : f.id === 'soundDialog'
        ? {
            root: f,
            initial: Z('volumeLevel'),
            back: h,
          }
        : f.id === 'graphicsDialog'
          ? {
              root: f,
              initial: f.querySelector('input:checked'),
              back: h,
            }
          : {
              root: f,
              initial: Z(f.id === 'keyCapture' ? 'cancelKey' : 'controllerTab'),
              back: t.back,
            }
  }
  function u(f) {
    a = null
    let h = i()
    if (!h) return
    let b = n.paused ? null : o.poll((f - l) / 1e3)
    ;((l = f),
      b && !t.capture(b) && (s?.root !== h && (s = c(h)), r.update(b, s)),
      i() && (a = requestAnimationFrame(u)))
  }
  return (
    n.listen((f) => {
      f && o?.reset()
    }),
    () => {
      navigator.getGamepads &&
        ((s = null),
        (o ??= createController({
          layout: e,
          onCancel: r.reset,
        })),
        o.reset(),
        r.reset(),
        (l = performance.now()),
        (a ??= requestAnimationFrame(u)))
    }
  )
}

function createSettings(e) {
  let t = createSoloKeys(),
    i = createSoloPad(),
    n = Z('soundDialog'),
    r = Z('graphicsDialog'),
    o = bindGraphics(r, graphicsSettings),
    l = Z('settingsDialog'),
    a = Z('keyCapture'),
    s = Z('waitlistDialog'),
    c = [a, l, n, r, s],
    u = (k) => k.open,
    f = () => c.find(u),
    h = Mt(e),
    b = bindVoiceSample(n, h, e),
    m = createPreviewAudio(h, e)
  ;(n.addEventListener('input', m.sync), n.addEventListener('click', m.sync))
  let p = new Set(),
    d = new Set(),
    g,
    v,
    E = createKeyDialog(
      t,
      (k) => {
        if (!k) for (let C of d) C()
      },
      () => v,
      gt(),
      i,
      {
        trigger: null,
        glyph: icon,
        onCapture: _n,
      },
    ),
    P = Z('combatKeys')
  Z('reserveKeys').append(
    P.querySelector('[data-action="swap"]'),
    ...P.querySelectorAll('[data-action^="other_"]'),
  )
  let x = Vn(i, E, f, e)
  function T() {
    for (let k of p) k()
    x()
  }
  l.querySelector('.input-tabs').onkeydown = (k) => {
    let C = {
      ArrowLeft: 'keyboardTab',
      ArrowRight: 'controllerTab',
    }[k.code]
    C &&
      (k.preventDefault(),
      Z(C).focus({
        preventScroll: !0,
      }),
      Z(C).click())
  }
  let M = createWaitlistDialog(s, Z('joinWaitlist'), f, T)
  for (let k of [n, r]) {
    let C = () => k.close()
    ;((k.querySelector('.panel-heading button').onclick = C), bindBackdrop(k, C))
  }
  ;(bindBackdrop(l, E.back),
    window.addEventListener('resize', () => {
      let k = f()
      ;(k === n || k === r) && bn(k, g)
    }))
  function W(k, C) {
    ;((g = C),
      C.focus({
        preventScroll: !0,
      }),
      k.showModal(),
      bn(k, C),
      T())
  }
  return {
    bindings: t,
    layout: i,
    audio: h,
    skillAudio: m,
    attach(k) {
      ;(h.attach(k), m.attach(k))
    },
    stopPreview: b.stopPreview,
    onOpen(k) {
      return (p.add(k), () => p.delete(k))
    },
    onChange(k) {
      return (d.add(k), () => d.delete(k))
    },
    get active() {
      return !!f()
    },
    openSound(k, C) {
      f() || (b.open(C), W(n, k))
    },
    openGraphics(k) {
      f() || (o(), W(r, k))
    },
    openWaitlist: M,
    openKeys(k, C, I, G, j) {
      f() ||
        (b.stopPreview(),
        k.focus({
          preventScroll: !0,
        }),
        (v = bindingGroups(C, I, G, j)),
        E.open(),
        T())
    },
  }
}

export { createSettings }
