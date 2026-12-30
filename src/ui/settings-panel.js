// 将声音、画质、改键与候补界面接入设置入口。打开子面板时同步维护当前活动窗口。
/** @import * as App from '../../types/index.ts' */
import { createController, createInputBuffer } from '../input/controller.js'
import { icon } from './icons.js'
import { bindingGroups, createSoloKeys, createSoloPad, d as Mt } from './settings.js'
import { tierIcon } from './armory.js'
import { graphicsSettings } from '../config/graphics.ts'
import { a as gt } from '../input/pointer.js'
import { createKeyDialog } from './key-dialog.js'
import { bindVoiceSample, bindGraphics } from './preferences.js'
import { createWaitlistDialog } from './waitlist.js'
import { bindBackdrop } from './dialog.js'
import { createPreviewAudio } from '../audio/menu-preview.js'

var Z = /** @template {import('../../types/platform.ts').ShellId} K @param {K} e */
  (e) => document.getElementById(e)

/**
 * @param {string | undefined} e
 * @param {string} textContent
 */
function _n(e, textContent) {
  let i = Z('captureSlot')
  if (((i.innerHTML = tierIcon(e === 'controller' ? 'controller' : 'keys')), i.append(/** @type {string} */ (e)), textContent)) {
    let kbdElement = document.createElement('kbd')
    ;((kbdElement.textContent = textContent), i.append(kbdElement))
  }
}

/**
 * @param {HTMLDialogElement} e
 * @param {HTMLElement} t
 */
function bn(e, t) {
  let boundingClientRect = t.getBoundingClientRect(),
    offsetWidth = e.offsetWidth,
    offsetHeight = e.offsetHeight,
    l = boundingClientRect.right - offsetWidth,
    a = boundingClientRect.bottom + 12,
    s = boundingClientRect.top - 12 - offsetHeight,
    c = a + offsetHeight + 12 <= innerHeight ? a : s >= 12 ? s : (innerHeight - offsetHeight) / 2
  ;((e.style.left = Math.max(12, Math.min(l, innerWidth - offsetWidth - 12)) + 'px'),
    (e.style.top = Math.max(12, c) + 'px'))
}

/**
 * @param {App.PadBindings} layout
 * @param {ReturnType<typeof createKeyDialog>} t
 * @param {() => HTMLDialogElement | undefined} i
 * @param {App.Platform} n
 */
function Vn(layout, t, i, n) {
  let inputBuffer = createInputBuffer(),
    /** @type {ReturnType<typeof createController>} */ o,
    /** @type {number} */ l,
    /** @type {number | null} */ a,
    /** @type {ReturnType<typeof c> | null} */ s
  /** @param {HTMLDialogElement} root */
  function c(root) {
    let back = () => root.close()
    return root.id === 'waitlistDialog'
      ? {
          root,
          initial: /** @type {HTMLInputElement} */ (root.querySelector('input')),
          back,
        }
      : root.id === 'soundDialog'
        ? {
            root,
            initial: Z('volumeLevel'),
            back,
          }
        : root.id === 'graphicsDialog'
          ? {
              root,
              initial: /** @type {HTMLInputElement} */ (root.querySelector('input:checked')),
              back,
            }
          : {
              root,
              initial: Z(root.id === 'keyCapture' ? 'cancelKey' : 'controllerTab'),
              back: t.back,
            }
  }
  /** @param {number} f */
  function u(f) {
    a = null
    let h = i()
    if (!h) return
    let b = n.paused ? null : o.poll((f - l) / 1e3)
    ;((l = f),
      b && !t.capture(b) && (s?.root !== h && (s = c(h)), inputBuffer.update(b, s)),
      i() && (a = requestAnimationFrame(u)))
  }
  return (
    n.listen((f) => {
      f && o?.reset()
    }),
    () => {
      /** @type {Navigator['getGamepads'] | undefined} */ (navigator.getGamepads) &&
        ((s = null),
        (o ??= createController({
          layout,
          onCancel: inputBuffer.reset,
        })),
        o.reset(),
        inputBuffer.reset(),
        (l = performance.now()),
        (a ??= requestAnimationFrame(u)))
    }
  )
}

/** @param {import('../../types/index.ts').Platform} e */
function createSettings(e) {
  let soloKeys = createSoloKeys(),
    soloPad = createSoloPad(),
    n = Z('soundDialog'),
    r = Z('graphicsDialog'),
    o = bindGraphics(r, graphicsSettings),
    l = Z('settingsDialog'),
    a = Z('keyCapture'),
    s = Z('waitlistDialog'),
    c = [a, l, n, r, s],
    u = /** @param {HTMLDialogElement} k */ (k) => k.open,
    f = () => c.find(u),
    audio = Mt(e),
    b = bindVoiceSample(n, audio, e),
    previewAudio = createPreviewAudio(audio, e)
  ;(n.addEventListener('input', previewAudio.sync), n.addEventListener('click', previewAudio.sync))
  let set = /** @type {Set<() => void>} */ (new Set()),
    set2 = /** @type {Set<() => void>} */ (new Set()),
    /** @type {HTMLElement} */ g,
    /** @type {ReturnType<typeof bindingGroups>} */ v,
    keyDialog = createKeyDialog(
      soloKeys,
      (k) => {
        if (!k) for (let set2Item of set2) set2Item()
      },
      () => v,
      gt(),
      soloPad,
      {
        trigger: null,
        glyph: icon,
        onCapture: _n,
      },
    ),
    P = Z('combatKeys')
  Z('reserveKeys').append(
    /** @type {HTMLDivElement} */ (P.querySelector('[data-action="swap"]')),
    ...P.querySelectorAll('[data-action^="other_"]'),
  )
  let x = Vn(soloPad, keyDialog, f, e)
  function T() {
    for (let k of set) k()
    x()
  }
  /** @type {HTMLElement} */ (l.querySelector('.input-tabs')).onkeydown = (event) => {
    let C = /** @type {Record<string, 'keyboardTab' | 'controllerTab' | undefined>} */ ({
      ArrowLeft: 'keyboardTab',
      ArrowRight: 'controllerTab',
    })[event.code]
    C &&
      (event.preventDefault(),
      Z(C).focus({
        preventScroll: !0,
      }),
      Z(C).click())
  }
  let waitlistDialog = createWaitlistDialog(s, Z('joinWaitlist'), f, T)
  for (let k of [n, r]) {
    let onclick = () => k.close()
    ;((/** @type {HTMLButtonElement} */ (k.querySelector('.panel-heading button')).onclick = onclick), bindBackdrop(k, onclick))
  }
  ;(bindBackdrop(l, keyDialog.back),
    window.addEventListener('resize', () => {
      let k = f()
      ;(k === n || k === r) && bn(k, g)
    }))
  /**
   * @param {HTMLDialogElement} k
   * @param {HTMLElement} C
   */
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
    bindings: soloKeys,
    layout: soloPad,
    audio,
    skillAudio: previewAudio,
    /** @param {import('../../types/index.ts').MixerOutput & import('../../types/index.ts').SampleConsumer} k */
    attach(k) {
      ;(audio.attach(k), previewAudio.attach(k))
    },
    stopPreview: b.stopPreview,
    /** @param {() => void} k */
    onOpen(k) {
      return (set.add(k), () => set.delete(k))
    },
    /** @param {() => void} k */
    onChange(k) {
      return (set2.add(k), () => set2.delete(k))
    },
    get active() {
      return !!f()
    },
    /**
     * @param {HTMLElement} k
     * @param {import('../../types/index.ts').Weapon} C
     */
    openSound(k, C) {
      f() || (b.open(C), W(n, k))
    },
    /** @param {HTMLElement} k */
    openGraphics(k) {
      f() || (o(), W(r, k))
    },
    openWaitlist: waitlistDialog,
    /**
     * @param {HTMLElement} k
     * @param {import('../../types/index.ts').Weapon} [C]
     * @param {import('../../types/index.ts').Weapon | null} [I]
     * @param {readonly import('../../types/index.ts').BookSkill[]} [G]
     * @param {readonly import('../../types/index.ts').BookSkill[]} [j]
     */
    openKeys(k, C, I, G, j) {
      f() ||
        (b.stopPreview(),
        k.focus({
          preventScroll: !0,
        }),
        (v = bindingGroups(C, I, G, j)),
        keyDialog.open(),
        T())
    },
  }
}

export { createSettings }
