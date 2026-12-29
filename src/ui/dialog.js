function bindBackdrop(e, t) {
  e.addEventListener('click', (i) => {
    if (i.target !== e) return
    let { top: n, bottom: r, left: o, right: l } = e.getBoundingClientRect()
    ;(i.clientX < o || i.clientX > l || i.clientY < n || i.clientY > r) && t()
  })
}

export { bindBackdrop }
