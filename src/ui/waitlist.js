import { bindBackdrop } from './dialog.js'

var fn = ''

function bindWaitlistLinks(e, t, i = Promise.resolve()) {
  for (let n of document.querySelectorAll('.waitlist-website'))
    ((n.hidden = e),
      i.then(() => {
        n.hidden = e && !t?.capabilities.includes('external-links')
      }),
      (n.onclick = async () => {
        if (!e) {
          fn && window.open(fn, '_blank', 'noopener,noreferrer')
          return
        }
        if (!t) return
        let r = await t.openLink(fn)
        return (r.error === 'unavailable' && (n.hidden = !0), r)
      }))
}

function createWaitlistDialog(e, t, i = () => e.open, n = () => {}) {
  bindWaitlist(e)
  let r = () => e.close()
  ;((e.querySelector('.panel-heading button').onclick = r), bindBackdrop(e, r))
  let o = (l = t) => {
    i() ||
      (l.focus({
        preventScroll: !0,
      }),
      e.showModal(),
      n())
  }
  return ((t.onclick = () => o(t)), o)
}

async function saveLocalEmail(e, t, i) {
  try {
    let n = JSON.parse(localStorage.getItem('duskward.waitlist') || '[]')
    n.includes(t.trim()) || n.push(t.trim())
    localStorage.setItem('duskward.waitlist', JSON.stringify(n))
  } catch {}
  return 204
}

function bindWaitlist(e) {
  let t = e.querySelector('form'),
    i = t.elements.email,
    n = i.closest('label'),
    r = t.querySelector('[type=submit]'),
    o = r.querySelector('span'),
    l = t.querySelector('#waitlistThanks'),
    a = t.querySelector('#waitlistDone'),
    s = t.querySelector('#waitlistError'),
    c
  function u(p = '', d = !1) {
    ;((s.textContent = p), t.toggleAttribute('data-unavailable', d), i.removeAttribute('aria-invalid'))
  }
  function f() {
    ;(u('Invalid email address'), i.setAttribute('aria-invalid', 'true'), i.focus())
  }
  function h(p) {
    ;(t.setAttribute('aria-busy', String(p)),
      (i.readOnly = p),
      (r.disabled = p),
      (o.textContent = p ? 'Joining\u2026' : '加入'))
  }
  function b(p) {
    ;((n.hidden = r.hidden = p),
      (l.hidden = a.hidden = !p),
      p &&
        (t.reset(),
        a.focus({
          preventScroll: !0,
        })))
  }
  ;((i.oninput = () => u()),
    (a.onclick = () => e.close()),
    e.addEventListener('close', () => {
      ;(c?.abort(), (c = null), h(!1), t.reset(), u(), b(!1))
    }))
  async function m(p) {
    if ((p.preventDefault(), c || r.hidden || !e.open)) return
    if (!i.validity.valid) return f()
    ;(u(), h(!0))
    let d = new AbortController()
    c = d
    let g = setTimeout(() => d.abort(), 15e3),
      v = await saveLocalEmail(t.action, i.value, d.signal).catch(() => 0)
    if ((clearTimeout(g), !(c !== d || !e.open))) {
      if (((c = null), h(!1), v === 204)) return b(!0)
      if (v === 400) return f()
      ;(v === 429 ? u('尝试次数过多') : u('候补名单暂不可用', !0), i.focus())
    }
  }
  ;((r.onclick = m), (t.onsubmit = m))
}

export { bindWaitlistLinks, createWaitlistDialog }
