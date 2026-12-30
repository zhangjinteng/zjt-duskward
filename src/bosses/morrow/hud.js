// 音频通道绑定与战斗界面。
/** @import * as PlatformTypes from '../../../types/platform.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as DuelTypes from './duel.ts' */
import { skillShortcut } from '../../ui/skill-description.js'
import { c as Ss, e as Xd, h as Kd } from '../../audio/playback.js'
import { outfits } from '../../config/outfits.js'
import { AudioMixer } from '../../audio/mixer.js'
import { Kp } from './journey.js'
import { signals } from './audio.js'
import { preload } from './hit-feedback.js'
import { textContent } from './readout.js'

function h6(/** @type {AudioContext} */ audio, /** @type {AudioNode} */ e, /** @type {PlatformTypes.AudioHost} */ n) {
  if (!n?.Audio || !audio?.createMediaElementSource) return
  let gain = audio.createGain()
  gain.connect(e)
  let i = Ss(n, audio, gain, c),
    /** @type {Map<string, BoundariesTypes.MusicTrack>} */ map = new Map()
  for (let [l, u] of Object.entries(Xd))
    map.set(l, {
      ...u,
      onEnded: c,
    })
  let o = !1,
    /** @type {(() => void) | null | undefined} */ s = null
  function c() {
    let l = s
    ;((s = null), l?.())
  }
  return {
    handles: (/** @type {string} */ l) => l === 'music_combat' || l === 'music_rage' || l === 'music_victory',
    get starting() {
      return i.starting
    },
    get ending() {
      return !!s
    },
    select() {},
    duck() {},
    phase() {},
     /** @param {boolean} l @param {() => void} [u] */
    finish(l, u) {
      if (o) return
      o = !0
      let f = map.get(l ? 'victory' : 'defeat')
      ;(i.select(null), f && ((s = u), i.select(f)))
    },
    reset() {
      ;((o = !1),
        (s = null),
        i.silence({
          rewind: !0,
        }))
    },
    silence() {
      ;(i.silence(), c())
    },
    dispose() {
      ;((s = null), i.dispose(), gain.disconnect())
    },
  }
}
var id = class extends AudioMixer {
  stopShots() {
    ;(super.stopShots(), /** @type {PresentationTypes.Mixer} */ (this).hall?.reset())
  }
}
/** @returns {PresentationTypes.Mixer} */
function m6(/** @type {import('../../core/loadout.ts').Weapon} */ t) {
  return new id({
    effectMix: Kd,
    signals,
    smoothLevels: !0,
    fighterVoice: outfits[t]?.voice,
    preload,
    floor: 'light',
    loadLoops: !1,
    attackVoices: !1,
    phaseVoice: !1,
    createMusic: h6,
  })
}
function v6(/** @type {BoundariesTypes.KeyBindings} */ t, /** @type {ContractsTypes.CueState} */ e) {
  if (typeof document > 'u')
    return {
      update() {},
      reset() {},
      relabel() {},
      controllerChanged() {},
      dispose() {},
    }
  let hudElement = document.getElementById?.('hud')
  if (!hudElement)
    return {
      update() {},
      reset() {},
      relabel() {},
      controllerChanged() {},
      dispose() {},
    }
  let a = document.getElementById('frame') ?? hudElement,
    /** @type {HTMLStyleElement|null} */ element = null
  document.head &&
    ((element = document.createElement('style')),
    (element.dataset.morrowHud = ''),
    (element.textContent = textContent),
    document.head.append(element))
  let divElement = document.createElement('div')
  ;((divElement.className = 'morrow-lanes'),
    divElement.setAttribute('role', 'group'),
    divElement.setAttribute('aria-label', '格挡反击'),
    (divElement.hidden = !0))
  let o = ['Left', 'Center', 'Right'].map((w) => {
    let kbdElement = document.createElement('kbd')
    return (kbdElement.setAttribute('aria-label', w), divElement.append(kbdElement), kbdElement)
  })
  a.append(divElement)
  let divElement2 = document.createElement('div')
  ;((divElement2.className = 'morrow-caption'), divElement2.setAttribute('aria-live', 'polite'), hudElement.append(divElement2))
  let buttonElement = document.createElement('button')
  ;((buttonElement.type = 'button'),
    (buttonElement.className = 'bridge-prompt'),
    (buttonElement.hidden = !0),
    buttonElement.setAttribute('aria-live', 'polite'),
    buttonElement.append(document.createElement('kbd'), document.createElement('span')))
  let l = document.getElementById('dock') ?? hudElement,
    u = t,
    /** @type {PresentationTypes.Family} */ f = null,
    /** @type {PresentationTypes.Bindings} */ d = null,
    p = (/** @type {HTMLElement} */ w, /** @type {string} */ textContent2) => {
      w.textContent !== textContent2 && (w.textContent = textContent2)
    }
  function h() {
    let w = (/** @type {string} */ z) => skillShortcut(u, z)[0],
      M = f ? d?.labelFor('attack', f) : skillShortcut(u, 'attack').join(' / ')
    e.attackCue = M ? 'Strike \xB7 ' + M : '斩击'
    let k = (f ? d?.labelFor('guard', f) : w('guard')) || '防御'
    ;(p(o[0], (f ? '\u2190' : w('left') || 'Left') + ' + ' + k),
      p(o[1], k),
      p(o[2], (f ? '\u2192' : w('right') || 'Right') + ' + ' + k))
  }
  function m(w = u) {
    ;((u = w), h())
  }
  function v(/** @type {PresentationTypes.Family} */ w, /** @type {PresentationTypes.Bindings} */ M) {
    ;((f = w || null), (d = M || null), h())
  }
  function x() {
    ;((divElement.hidden = !0), divElement.classList.remove('closing', 'striking'))
    for (let w of o) w.classList.remove('chosen')
    ;((buttonElement.hidden = !0), (divElement2.dataset.skip = ''), p(divElement2, ''))
  }
  function g(/** @type {DuelTypes.BattleView} */ w, M = '', skip = '', /** @type {import('./crossing.ts').Prompt | null} */ z = null) {
    ;(z && buttonElement.parentNode !== l && l.append(buttonElement), Kp(buttonElement, z))
    let { foe, combat } = w,
      mind = foe.mind,
      C = !!mind.split && !combat.result
    if (((divElement.hidden = !C), C)) {
      divElement.classList.toggle('closing', /** @type {DuelTypes.Split} */ (mind.split).stage === 'commit' || /** @type {DuelTypes.Split} */ (mind.split).stage === 'strike')
      let { stage, frame: frame2, times } = /** @type {DuelTypes.Split} */ (mind.split),
        A = times.strike - frame2 - 1
      divElement.classList.toggle('striking', stage === 'strike' && A * combat.tick <= combat.rules.parryWindow)
      /** @type {Partial<DuelTypes.Skill> | null} */
      let action = w.unit.action
      for (let [F, D] of o.entries()) D.classList.toggle('chosen', action?.id === 'guard' && action.lane === F)
    }
    ;(divElement2.dataset.skip !== skip && (divElement2.dataset.skip = skip), p(divElement2, M))
  }
  function y() {
    ;(divElement.remove(), buttonElement.remove(), divElement2.remove(), element?.remove())
  }
  return (
    h(),
    x(),
    {
      update: g,
      reset: x,
      relabel: m,
      controllerChanged: v,
      dispose: y,
    }
  )
}

export { m6, v6 }
