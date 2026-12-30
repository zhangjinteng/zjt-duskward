import { tierIcon } from './armory.js'
import { padTime } from '../config/roster.js'

function classImage(e, t, i) {
  return (
    '<img alt="" src="/art/cards/' +
    e +
    '.webp" decoding="async" draggable="false"><small aria-hidden="true">' +
    padTime(i + 1) +
    '</small>' +
    (t.load ? '' : '<span class="seal">' + tierIcon('lock') + '</span>') +
    '<strong>' +
    t.title +
    '</strong><span class="caption">' +
    (t.load ? t.epithet : '即将推出') +
    '</span>'
  )
}

function createPanorama(e) {
  let t
  return (i) => {
    if (t?.dataset.boss === i.id) return
    const card = '/art/cards/' + i.id + '.webp'
    const full = i.id === 'warden' || i.id === 'lion'
    let n = new Image()
    ;((t = n),
      (n.dataset.boss = i.id),
      (n.alt = ''),
      (n.fetchPriority = 'high'),
      (n.src = full ? '/art/' + i.id + '.webp' : card))
    let r = () => {
      t === n && e.isConnected && e.replaceChildren(n)
    }
    n.decode().then(r, () => {
      t === n && full && ((n.onload = r), (n.src = card))
    })
  }
}

function bindSwipe(e, t, { buttons: i = !1 } = {}) {
  let n, r
  ;(e.addEventListener('pointerdown', (o) => {
    o.isPrimary &&
      ((r = !1),
      !(o.pointerType === 'mouse' || (!i && o.target.closest('button, nav, header'))) &&
        (n = {
          id: o.pointerId,
          x: o.clientX,
          y: o.clientY,
        }))
  }),
    e.addEventListener('pointercancel', () => {
      n = null
    }),
    e.addEventListener('pointerup', (o) => {
      if (n?.id !== o.pointerId) return
      let l = o.clientX - n.x,
        a = o.clientY - n.y
      ;((n = null), (r = Math.abs(l) > 48 && Math.abs(l) > Math.abs(a) * 1.5), r && t(-Math.sign(l)))
    }),
    i &&
      e.addEventListener(
        'click',
        (o) => {
          !r || !o.detail || (o.preventDefault(), o.stopImmediatePropagation(), (r = !1))
        },
        !0,
      ))
}

export { classImage, createPanorama, bindSwipe }
