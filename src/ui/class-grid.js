// 键盘、滑动与点击共用分页和选择状态。浏览预览页与确认职业分别处理。
/** @import * as App from '../../types/index.ts' */
import { tierIcon } from './armory.js'
import { bindSwipe } from './encounter-card.js'

var minimumColumns = 3

/**
 * @param {HTMLElement} e
 * @param {Record<import('../../types/index.ts').Weapon, string>} t
 * @param {(selection: import('../../types/index.ts').Weapon) => void} i
 * @param {(selection: import('../../types/index.ts').Weapon) => void} preview
 */
function createClassGrid(e, t, i, preview) {
  let n = /** @type {App.Weapon[]} */ (Object.keys(t)),
    r = Math.max(minimumColumns, Math.ceil(n.length / 2)),
    o = /** @param {number} d */ (d) => d % r,
    ownerDocument = e.ownerDocument,
    prevClassesElement = ownerDocument.getElementById('prevClasses'),
    nextClassesElement = ownerDocument.getElementById('nextClasses'),
    /** @type {number} */ c,
    /** @type {number} */ u,
    /** @type {number} */ f,
    h = n.map((d, index2) => {
      let buttonElement = ownerDocument.createElement('button')
      return (
        (buttonElement.value = d),
        (buttonElement.innerHTML =
          '<div><i class="portrait ' +
          d +
          '"></i></div><span>' +
          t[d] +
          '</span><i class="equipped-mark" aria-hidden="true">' +
          tierIcon('check') +
          '</i>'),
        (buttonElement.onpointerenter = () => preview(d)),
        (buttonElement.onclick = () => b(index2)),
        e.append(buttonElement),
        buttonElement
      )
    })
  /** @param {number} d */
  function b(d) {
    ;((u = d), (c = Math.max(o(d) - minimumColumns + 1, Math.min(c, o(d)))))
    let g = c + minimumColumns
    ;((prevClassesElement.disabled = c === 0),
      (nextClassesElement.disabled = g === r),
      prevClassesElement.toggleAttribute('data-equipped', f >= 0 && o(f) < c),
      nextClassesElement.toggleAttribute('data-equipped', o(f) >= g))
    for (let [v, geometry] of h.entries())
      ((geometry.hidden = o(v) < c || o(v) >= g),
        geometry.setAttribute('aria-pressed', String(v === d)),
        (geometry.tabIndex = v === d ? 0 : -1))
    ;(h[d].focus({
      preventScroll: !0,
    }),
      i(n[d]))
  }
  /** @param {number} d */
  function pageIndex(d) {
    let g = d < 0 ? c - 1 : c + minimumColumns
    if (g < 0 || g >= r) return
    let v = g + r
    return u >= r && v < h.length ? v : g
  }
  /** @param {number} d */
  function m(d) {
    const index = pageIndex(d)
    if (index !== undefined) b(index)
  }
  /** @param {number} direction */
  function previewPage(direction) {
    const index = pageIndex(direction)
    if (index !== undefined) preview(n[index])
  }
  /** @param {string} d */
  function p(d) {
    if (d === 'PageUp' || d === 'PageDown') {
      if (r === minimumColumns) return !1
      m(d === 'PageUp' ? -1 : 1)
    } else if (d === 'ArrowUp' || d === 'ArrowDown') {
      let g = u < r ? u + r : u - r
      g < h.length && b(g)
    } else {
      let g = {
        KeyA: -1,
        ArrowLeft: -1,
        KeyD: 1,
        ArrowRight: 1,
      }[d]
      if (!g) return !1
      b((u + g + h.length) % h.length)
    }
    return !0
  }
  return (
    r > minimumColumns &&
      ((ownerDocument.getElementById('classPaging').hidden = !1),
      (prevClassesElement.onpointerenter = () => previewPage(-1)),
      (nextClassesElement.onpointerenter = () => previewPage(1)),
      (prevClassesElement.onclick = () => m(-1)),
      (nextClassesElement.onclick = () => m(1)),
      bindSwipe(e, m, {
        buttons: !0,
      })),
    {
      /** @returns {HTMLButtonElement | undefined} */
      get current() {
        return h[u]
      },
      keydown: p,
      browse: m,
      previewPage,
      /** @param {import('../../types/index.ts').Weapon} d */
      choose(d) {
        b(n.indexOf(d))
      },
      /**
       * @param {import('../../types/index.ts').Weapon} d
       * @param {import('../../types/index.ts').Weapon} [g]
       */
      open(d, g) {
        ;((c = 0), (f = /** @type {(App.Weapon | undefined)[]} */ (n).indexOf(g)))
        for (let [v, geometry] of h.entries())
          v === f ? geometry.setAttribute('aria-current', 'true') : geometry.removeAttribute('aria-current')
        b(n.indexOf(d))
      },
    }
  )
}

export { createClassGrid }
