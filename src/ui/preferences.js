// 单选项写回画质和帧率偏好，音量控件同时更新显示值。离开试听时停止正在播放的样本。
/** @import * as App from '../../types/index.ts' */
import { tierIcon } from './armory.js'
import { outfits } from '../config/outfits.js'
import { weapons } from '../config/roster.js'
import { voiceFiles } from '../skills/labels.js'
import { assetRoot } from '../core/assets.ts'

/**
 * @template {string} T
 * @param {HTMLInputElement[]} e
 * @param {(value: T) => void} t
 * @returns {(selected: T, focus?: boolean) => void}
 */
function bindRadioGroup(e, t) {
  for (let i of e)
    ((i.onclick = () => t(/** @type {T} */ (i.value))),
      (i.onkeydown = (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
        let r
        if (event.key === '主页键') r = e[0]
        else if (event.key === '结束键') r = /** @type {HTMLInputElement} */ (e.at(-1))
        else if (event.key === 'Enter') r = i
        else return
        ;(event.preventDefault(),
          r.focus({
            preventScroll: !0,
          }),
          r.click())
      }))
  return (i, n = !1) => {
    for (let r of e) ((r.checked = r.value === i), (r.autofocus = n && r.checked))
  }
}

/**
 * @param {ParentNode} e
 * @param {import('../../types/index.ts').GraphicsSettings} t
 */
function bindGraphics(e, t) {
  let i = bindRadioGroup([.../** @type {NodeListOf<HTMLInputElement>} */ (e.querySelectorAll('input[name=quality]'))], t.select),
    n = bindRadioGroup([.../** @type {NodeListOf<HTMLInputElement>} */ (e.querySelectorAll('input[name=frameRate]'))], t.selectFrameRate)
  return () => {
    ;(i(t.value, !0), n(t.frameRate))
  }
}

/** @param {(isPlaying: boolean) => void} e */
function un(e) {
  let /** @type {HTMLAudioElement | null} */ t,
    /** @type {App.Weapon} */ i,
    volume = 0,
    r = 0
  function o() {
    t && ((t.onended = t.onerror = null), t.pause(), t.removeAttribute('src'), t.load(), (t = null), e(!1))
  }
  /** @param {string} a */
  function l(a) {
    let audio = new Audio(assetRoot + 'audio/' + a)
    ;((t = audio), (audio.volume = volume))
    function c() {
      t === audio && o()
    }
    ;((audio.onended = audio.onerror = c), e(!0), audio.play().catch(c))
  }
  return {
    stop: o,
    /** @param {App.Weapon} a */
    select(a) {
      ;(o(), a !== i && (r = 0), (i = a))
    },
    toggle() {
      if (t) return o()
      if (!volume) return
      let voice = outfits[i].voice,
        s = ['hero_kiai_heavy', 'hero_atk', 'hero_hurt'].flatMap((c) => voiceFiles(c, voice))
      l(s[r++ % s.length])
    },
    /** @param {number} a */
    volume(a) {
      ;((volume = a), volume ? t && (t.volume = volume) : o())
    },
  }
}

/**
 * @param {HTMLDialogElement} element
 * @param {import('../../types/index.ts').VoiceMixer} t
 * @param {import('../../types/index.ts').PlatformListener} i
 */
function bindVoiceSample(element, t, i) {
  let geometry = /** @type {HTMLButtonElement} */ (element.querySelector('#voiceSample')),
    r = un((c) => {
      ;((geometry.innerHTML = tierIcon(c ? 'pause' : 'play')), geometry.setAttribute('aria-pressed', String(c)))
    })
  ;(geometry.setAttribute('aria-pressed', 'false'), (geometry.onclick = r.toggle))
  let o = Array.from(/** @type {NodeListOf<HTMLElement & {dataset:{mix: App.MixChannel}}>} */ (element.querySelectorAll('[data-mix]')), (element2) => {
      let mix = element2.dataset.mix,
        geometry2 = /** @type {HTMLButtonElement} */ (element2.querySelector('.channel-mute')),
        geometry3 = /** @type {HTMLInputElement} */ (element2.querySelector('input')),
        b = /** @type {HTMLOutputElement} */ (element2.querySelector('output'))
      function m() {
        let p = t.enabled(mix)
        ;(geometry2.setAttribute('aria-pressed', String(p)),
          (geometry2.title = (p ? '静音 ' : '取消静音 ') + /** @type {string} */ (geometry2.getAttribute('aria-label')).toLowerCase()),
          (/** @type {{value: string | number}} */ (geometry3).value = Math.round(t.level(mix) * 100)),
          (b.value = geometry3.value + '%'),
          geometry3.setAttribute('aria-valuetext', b.value),
          geometry3.style.setProperty('--level', b.value))
      }
      return (
        (geometry2.onclick = () => {
          ;(t.toggle(mix), m(), a())
        }),
        (geometry3.oninput = () => {
          ;(t.setLevel(mix, geometry3.valueAsNumber / 100), m(), a())
        }),
        m
      )
    }),
    /** @type {boolean} */ l
  function a() {
    let u = l && !document.hidden && t.speech ? 0.32 * t.volume * t.level('voices') : 0
    ;((geometry.disabled = !u), r.volume(u))
  }
  function s() {
    for (let c of o) c()
    a()
  }
  return (
    i.listen((c, u) => {
      ;((l = !c && u), element.open ? s() : a())
    }),
    element.addEventListener('close', r.stop),
    document.addEventListener('visibilitychange', a),
    {
      stopPreview: r.stop,
      /** @param {import('../../types/index.ts').Weapon} c */
      open(c) {
        ;(r.select(c), (geometry.title = weapons[c] + ' 语音'), geometry.setAttribute('aria-label', geometry.title), s())
      },
    }
  )
}

export { bindVoiceSample, bindGraphics }
