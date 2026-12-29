import { createController, createInputBuffer } from './controller.js'

function bindMenuGamepad(e, t, i, n, r = window) {
  if (!r.navigator.getGamepads) return () => {}
  let o = createInputBuffer(),
    l = new Set(),
    a = {
      root: e,
      initial: t,
    },
    s,
    c,
    u,
    f,
    h,
    b = n.listen((g) => {
      f = g
    })
  function m(g) {
    if (f || e.hidden || i.active) (h || s.reset(), (h = !0))
    else {
      h = !1
      let v = s.poll((g - c) / 1e3)
      v && o.update(v, a)
    }
    ;((c = g), l.size && (u = r.requestAnimationFrame(m)))
  }
  function p({ gamepad: g }) {
    !g?.connected ||
      g.mapping !== 'standard' ||
      (l.add(g.index),
      u == null &&
        ((s ??= createController({
          browser: r,
          layout: i.layout,
          onCancel: o.reset,
        })),
        s.reset(),
        (c = r.performance.now()),
        (u = r.requestAnimationFrame(m))))
  }
  function d({ gamepad: g }) {
    ;(l.delete(g.index), !l.size && (r.cancelAnimationFrame(u), (u = null)))
  }
  ;(r.addEventListener('gamepadconnected', p), r.addEventListener('gamepaddisconnected', d))
  try {
    for (let g of r.navigator.getGamepads())
      p({
        gamepad: g,
      })
  } catch {}
  return () => {
    ;(b(),
      s?.dispose(),
      o.reset(),
      r.removeEventListener('gamepadconnected', p),
      r.removeEventListener('gamepaddisconnected', d),
      r.cancelAnimationFrame(u),
      l.clear())
  }
}

export { bindMenuGamepad }
