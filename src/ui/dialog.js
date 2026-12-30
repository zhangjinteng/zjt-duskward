// 只有点击目标为对话框本身且坐标落在内容边界之外时才触发背景关闭。
/**
 * @param {HTMLDialogElement} element
 * @param {() => void} t
 */
function bindBackdrop(element, t) {
  element.addEventListener('click', (event) => {
    if (event.target !== element) return
    let { top, bottom, left, right } = element.getBoundingClientRect()
    ;(event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) && t()
  })
}

export { bindBackdrop }
