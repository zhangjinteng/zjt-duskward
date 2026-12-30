// 同一时刻只接受一次提交，关闭窗口或超过十五秒即中止。旧请求返回后需确认仍属于当前窗口。
import { bindBackdrop } from './dialog.js'

var fn = ''

/**
 * @param {boolean} hidden
 * @param {import('../../types/index.ts').PlatformLink | null} [t]
 * @param {Promise<void>} [i]
 */
function bindWaitlistLinks(hidden, t, i = Promise.resolve()) {
  for (let n of /** @type {NodeListOf<HTMLButtonElement>} */ (document.querySelectorAll('.waitlist-website')))
    ((n.hidden = hidden),
      i.then(() => {
        n.hidden = hidden && !t?.capabilities.includes('external-links')
      }),
      (n.onclick = async () => {
        if (!hidden) {
          fn && window.open(fn, '_blank', 'noopener,noreferrer')
          return
        }
        if (!t) return
        let r = await t.openLink(fn)
        return (r.error === 'unavailable' && (n.hidden = !0), r)
      }))
}

/**
 * @param {HTMLDialogElement} e
 * @param {HTMLElement} t
 * @param {() => boolean | HTMLDialogElement | undefined} [i]
 * @param {() => void} [n]
 */
function createWaitlistDialog(e, t, i = () => e.open, n = () => {}) {
  bindWaitlist(e)
  let onclick = () => e.close()
  ;((/** @type {HTMLButtonElement} */ (e.querySelector('.panel-heading button')).onclick = onclick), bindBackdrop(e, onclick))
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

/**
 * @param {string} e
 * @param {string} t
 * @param {AbortSignal} i
 * @returns {Promise<number>}
 */
async function saveLocalEmail(e, t, i) {
  try {
    let /** @type {string[]} */ n = JSON.parse(localStorage.getItem('duskward.waitlist') || '[]')
    n.includes(t.trim()) || n.push(t.trim())
    localStorage.setItem('duskward.waitlist', JSON.stringify(n))
  } catch {}
  return 204
}

/** @param {HTMLDialogElement} element */
function bindWaitlist(element) {
  let fighter = /** @type {HTMLFormElement & {elements: {email: HTMLInputElement}}} */ (element.querySelector('form')),
    email = fighter.elements.email,
    n = /** @type {HTMLLabelElement} */ (email.closest('label')),
    r = /** @type {HTMLButtonElement} */ (fighter.querySelector('[type=submit]')),
    o = /** @type {HTMLSpanElement} */ (r.querySelector('span')),
    l = /** @type {HTMLParagraphElement} */ (fighter.querySelector('#waitlistThanks')),
    a = /** @type {HTMLButtonElement} */ (fighter.querySelector('#waitlistDone')),
    s = /** @type {HTMLSpanElement} */ (fighter.querySelector('#waitlistError')),
    /** @type {AbortController | null} */ c
  function u(textContent = '', d = !1) {
    ;((s.textContent = textContent), fighter.toggleAttribute('data-unavailable', d), email.removeAttribute('aria-invalid'))
  }
  function f() {
    ;(u('Invalid email address'), email.setAttribute('aria-invalid', 'true'), email.focus())
  }
  /** @param {boolean} p */
  function h(p) {
    ;(fighter.setAttribute('aria-busy', String(p)),
      (email.readOnly = p),
      (r.disabled = p),
      (o.textContent = p ? 'Joining\u2026' : '加入'))
  }
  /** @param {boolean} hidden */
  function b(hidden) {
    ;((n.hidden = r.hidden = hidden),
      (l.hidden = a.hidden = !hidden),
      hidden &&
        (fighter.reset(),
        a.focus({
          preventScroll: !0,
        })))
  }
  ;((email.oninput = () => u()),
    (a.onclick = () => element.close()),
    element.addEventListener('close', () => {
      ;(c?.abort(), (c = null), h(!1), fighter.reset(), u(), b(!1))
    }))
  /** @param {Event} event */
  async function m(event) {
    if ((event.preventDefault(), c || r.hidden || !element.open)) return
    if (!email.validity.valid) return f()
    ;(u(), h(!0))
    let abortController = new AbortController()
    c = abortController
    let g = setTimeout(() => abortController.abort(), 15e3),
      v = await saveLocalEmail(fighter.action, email.value, abortController.signal).catch(() => 0)
    if ((clearTimeout(g), !(c !== abortController || !element.open))) {
      if (((c = null), h(!1), v === 204)) return b(!0)
      if (v === 400) return f()
      ;(v === 429 ? u('尝试次数过多') : u('候补名单暂不可用', !0), email.focus())
    }
  }
  ;((r.onclick = m), (fighter.onsubmit = m))
}

export { bindWaitlistLinks, createWaitlistDialog }
