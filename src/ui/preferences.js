import { tierIcon } from './armory.js'
import { outfits } from '../config/outfits.js'
import { weapons } from '../config/roster.js'
import { voiceFiles } from '../skills/labels.js'
import { assetRoot } from '../core/assets.ts'

function bindRadioGroup(e, t) {
  for (let i of e)
    ((i.onclick = () => t(i.value)),
      (i.onkeydown = (n) => {
        if (n.altKey || n.ctrlKey || n.metaKey || n.isComposing) return
        let r
        if (n.key === '主页键') r = e[0]
        else if (n.key === '结束键') r = e.at(-1)
        else if (n.key === 'Enter') r = i
        else return
        ;(n.preventDefault(),
          r.focus({
            preventScroll: !0,
          }),
          r.click())
      }))
  return (i, n = !1) => {
    for (let r of e) ((r.checked = r.value === i), (r.autofocus = n && r.checked))
  }
}

function bindGraphics(e, t) {
  let i = bindRadioGroup([...e.querySelectorAll('input[name=quality]')], t.select),
    n = bindRadioGroup([...e.querySelectorAll('input[name=frameRate]')], t.selectFrameRate)
  return () => {
    ;(i(t.value, !0), n(t.frameRate))
  }
}

function un(e) {
  let t,
    i,
    n = 0,
    r = 0
  function o() {
    t && ((t.onended = t.onerror = null), t.pause(), t.removeAttribute('src'), t.load(), (t = null), e(!1))
  }
  function l(a) {
    let s = new Audio(assetRoot + 'audio/' + a)
    ;((t = s), (s.volume = n))
    function c() {
      t === s && o()
    }
    ;((s.onended = s.onerror = c), e(!0), s.play().catch(c))
  }
  return {
    stop: o,
    select(a) {
      ;(o(), a !== i && (r = 0), (i = a))
    },
    toggle() {
      if (t) return o()
      if (!n) return
      let a = outfits[i].voice,
        s = ['hero_kiai_heavy', 'hero_atk', 'hero_hurt'].flatMap((c) => voiceFiles(c, a))
      l(s[r++ % s.length])
    },
    volume(a) {
      ;((n = a), n ? t && (t.volume = n) : o())
    },
  }
}

function bindVoiceSample(e, t, i) {
  let n = e.querySelector('#voiceSample'),
    r = un((c) => {
      ;((n.innerHTML = tierIcon(c ? 'pause' : 'play')), n.setAttribute('aria-pressed', String(c)))
    })
  ;(n.setAttribute('aria-pressed', 'false'), (n.onclick = r.toggle))
  let o = Array.from(e.querySelectorAll('[data-mix]'), (c) => {
      let u = c.dataset.mix,
        f = c.querySelector('.channel-mute'),
        h = c.querySelector('input'),
        b = c.querySelector('output')
      function m() {
        let p = t.enabled(u)
        ;(f.setAttribute('aria-pressed', String(p)),
          (f.title = (p ? '静音 ' : '取消静音 ') + f.getAttribute('aria-label').toLowerCase()),
          (h.value = Math.round(t.level(u) * 100)),
          (b.value = h.value + '%'),
          h.setAttribute('aria-valuetext', b.value),
          h.style.setProperty('--level', b.value))
      }
      return (
        (f.onclick = () => {
          ;(t.toggle(u), m(), a())
        }),
        (h.oninput = () => {
          ;(t.setLevel(u, h.valueAsNumber / 100), m(), a())
        }),
        m
      )
    }),
    l
  function a() {
    let u = l && !document.hidden && t.speech ? 0.32 * t.volume * t.level('voices') : 0
    ;((n.disabled = !u), r.volume(u))
  }
  function s() {
    for (let c of o) c()
    a()
  }
  return (
    i.listen((c, u) => {
      ;((l = !c && u), e.open ? s() : a())
    }),
    e.addEventListener('close', r.stop),
    document.addEventListener('visibilitychange', a),
    {
      stopPreview: r.stop,
      open(c) {
        ;(r.select(c), (n.title = weapons[c] + ' 语音'), n.setAttribute('aria-label', n.title), s())
      },
    }
  )
}

export { bindVoiceSample, bindGraphics }
