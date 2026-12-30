// 全景图加载完成后再切换显示。滑动翻页时过滤按钮操作，避免同一次手势同时触发点击。
import { tierIcon } from './armory.js'
import { padTime } from '../config/roster.js'

/**
 * @param {string} e
 * @param {import('../../types/index.ts').BossCard} t
 * @param {number} i
 */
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

/**
 * @param {HTMLElement} e
 * @returns {(entry: Pick<import('../../types/index.ts').BossCard, "id">) => void}
 */
function createPanorama(e) {
  /** @type {HTMLImageElement | undefined} */
  let t
  return (i) => {
    if (t?.dataset.boss === i.id) return
    const card = '/art/cards/' + i.id + '.webp'
    const full = i.id === 'warden' || i.id === 'lion'
    let image = new Image()
    ;((t = image),
      (image.dataset.boss = i.id),
      (image.alt = ''),
      (image.fetchPriority = 'high'),
      (image.src = full ? '/art/' + i.id + '.webp' : card))
    let onload = () => {
      t === image && e.isConnected && e.replaceChildren(image)
    }
    image.decode().then(onload, () => {
      t === image && full && ((image.onload = onload), (image.src = card))
    })
  }
}

/**
 * @param {HTMLElement} e
 * @param {(step: number) => void} t
 */
function bindSwipe(e, t, { buttons = !1 } = {}) {
  let /** @type {{ id: number, x: number, y: number } | null | undefined} */ position,
    /** @type {boolean | undefined} */ r
  ;(e.addEventListener('pointerdown', (event) => {
    event.isPrimary &&
      ((r = !1),
      !(event.pointerType === 'mouse' || (!buttons && /** @type {Element} */ (event.target).closest('button, nav, header'))) &&
        (position = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
        }))
  }),
    e.addEventListener('pointercancel', () => {
      position = null
    }),
    e.addEventListener('pointerup', (event) => {
      if (position?.id !== event.pointerId) return
      let l = event.clientX - position.x,
        a = event.clientY - position.y
      ;((position = null), (r = Math.abs(l) > 48 && Math.abs(l) > Math.abs(a) * 1.5), r && t(-Math.sign(l)))
    }),
    buttons &&
      e.addEventListener(
        'click',
        (event) => {
          !r || !event.detail || (event.preventDefault(), event.stopImmediatePropagation(), (r = !1))
        },
        !0,
      ))
}

export { classImage, createPanorama, bindSwipe }
