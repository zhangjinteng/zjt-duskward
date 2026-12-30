import { tierIcon } from './armory.js'
import { bindSwipe } from './encounter-card.js'

var minimumColumns = 3

function createClassGrid(e, t, i, preview) {
  let n = Object.keys(t),
    r = Math.max(minimumColumns, Math.ceil(n.length / 2)),
    o = (d) => d % r,
    l = e.ownerDocument,
    a = l.getElementById('prevClasses'),
    s = l.getElementById('nextClasses'),
    c,
    u,
    f,
    h = n.map((d, g) => {
      let v = l.createElement('button')
      return (
        (v.value = d),
        (v.innerHTML =
          '<div><i class="portrait ' +
          d +
          '"></i></div><span>' +
          t[d] +
          '</span><i class="equipped-mark" aria-hidden="true">' +
          tierIcon('check') +
          '</i>'),
        (v.onpointerenter = () => preview(d)),
        (v.onclick = () => b(g)),
        e.append(v),
        v
      )
    })
  function b(d) {
    ;((u = d), (c = Math.max(o(d) - minimumColumns + 1, Math.min(c, o(d)))))
    let g = c + minimumColumns
    ;((a.disabled = c === 0),
      (s.disabled = g === r),
      a.toggleAttribute('data-equipped', f >= 0 && o(f) < c),
      s.toggleAttribute('data-equipped', o(f) >= g))
    for (let [v, E] of h.entries())
      ((E.hidden = o(v) < c || o(v) >= g),
        E.setAttribute('aria-pressed', String(v === d)),
        (E.tabIndex = v === d ? 0 : -1))
    ;(h[d].focus({
      preventScroll: !0,
    }),
      i(n[d]))
  }
  function pageIndex(d) {
    let g = d < 0 ? c - 1 : c + minimumColumns
    if (g < 0 || g >= r) return
    let v = g + r
    return u >= r && v < h.length ? v : g
  }
  function m(d) {
    const index = pageIndex(d)
    if (index !== undefined) b(index)
  }
  function previewPage(direction) {
    const index = pageIndex(direction)
    if (index !== undefined) preview(n[index])
  }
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
      ((l.getElementById('classPaging').hidden = !1),
      (a.onpointerenter = () => previewPage(-1)),
      (s.onpointerenter = () => previewPage(1)),
      (a.onclick = () => m(-1)),
      (s.onclick = () => m(1)),
      bindSwipe(e, m, {
        buttons: !0,
      })),
    {
      get current() {
        return h[u]
      },
      keydown: p,
      browse: m,
      previewPage,
      choose(d) {
        b(n.indexOf(d))
      },
      open(d, g) {
        ;((c = 0), (f = n.indexOf(g)))
        for (let [v, E] of h.entries())
          v === f ? E.setAttribute('aria-current', 'true') : E.removeAttribute('aria-current')
        b(n.indexOf(d))
      },
    }
  )
}

export { createClassGrid }
