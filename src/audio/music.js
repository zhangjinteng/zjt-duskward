import { a as be, c as lt, d as ut } from './playback.js'

var beatDuration = 60 / 128

function createMusic(e, t, i) {
  let n
  return (
    e.skillAudio.onPlayback((r) => n?.preview(r)),
    {
      select(r) {
        ;((n ??= createMenuMusic(e.audio, t, i)), n.select(r))
      },
      loading() {
        n?.loading()
      },
      leave(r) {
        ;(n?.dispose(r), (n = null))
      },
    }
  )
}

function createMenuMusic(e, t, i, n = window, r = ut) {
  let o = new AbortController(),
    l = {
      signal: o.signal,
    },
    a = {
      classes: r.encounters,
      ...r,
    },
    s = 'encounters',
    c,
    u,
    f,
    h,
    b,
    m,
    p = !1,
    d = !1,
    g = !1,
    v = !1,
    E = !1
  function P() {
    ;(o.abort(),
      W(),
      n.clearTimeout(m),
      n.clearTimeout(b),
      f?.dispose(),
      c && ((c.onstatechange = null), u.disconnect(), c.close().catch(() => {})))
  }
  function F(k) {
    let C = s === 'classes' && a.classes === a.encounters,
      I = E && e.enabled('effects') && e.level('effects') > 0,
      j = k * (p ? 0.7 : C ? 0.75 : 1) * (I ? 0.5 : 1)
    h !== j &&
      (h == null
        ? (u.gain.value = j)
        : u.gain.setTargetAtTime(j, c.currentTime, j < h && !p ? be.dip : be.recover),
      (h = j))
  }
  function x(k = !1) {
    if (!d || o.signal.aborted) return
    let C = e.enabled('music') ? e.volume * e.level('music') : 0
    if (!g || n.document.hidden || !C) return b || m ? P() : f?.silence()
    if (b || m) return
    let I = a[s]
    if (!I) return f?.select(null)
    if (!c) {
      if (!n.AudioContext) return
      try {
        c = new n.AudioContext()
      } catch {
        return
      }
      ;((u = c.createGain()),
        u.connect(c.destination),
        (f = lt(n, c, u, (j) => {
          v = j.name === 'NotAllowedError'
        })),
        (c.onstatechange = () => {
          c.state === 'running' && x()
        }))
    }
    F(C)
    let G = v ? 0 : beatDuration
    if (k) ((v = !1), c.state !== 'running' && c.resume().catch(() => {}))
    else if (v || c.state !== 'running') return
    ;(!p || !f.active) && f.select(I, G)
  }
  function T() {
    b ||
      o.signal.aborted ||
      (n.clearTimeout(m),
      u.gain.setTargetAtTime(0, c.currentTime, be.fadeOut),
      (b = n.setTimeout(P, be.tail * 1e3)))
  }
  function M(k) {
    k.repeat ||
      k.metaKey ||
      k.altKey ||
      k.ctrlKey ||
      (k.type === 'pointerup' && k.target.closest?.('button')) ||
      x(!0)
  }
  let W = t.listen((k, C) => {
    ;((g = !k && C), x())
  })
  return (
    t.connected.then(() => {
      ;((d = !0), x())
    }),
    n.addEventListener('keydown', M, l),
    n.addEventListener('click', M, l),
    n.addEventListener('pointerup', M, l),
    n.document.addEventListener('visibilitychange', () => x(), l),
    i.addEventListener('input', () => x(), l),
    {
      select(k) {
        ;((s = k), s !== 'classes' && (E = !1), x())
      },
      preview(k) {
        ;((E = s === 'classes' && k), x())
      },
      loading() {
        ;((p = !0), f?.active && f.cancel(), x())
      },
      dispose(k) {
        if (!(b || m || o.signal.aborted)) {
          if (!f?.active || c.state !== 'running') return P()
          if ((f.cancel(), !k)) return T()
          ;((m = n.setTimeout(T, be.tail * 1e3)), k.then(T, T))
        }
      },
    }
  )
}

export { createMusic }
