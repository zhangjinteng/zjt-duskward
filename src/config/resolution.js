function createFrameLimiter() {
  let n = new Float64Array(12),
    t = 0,
    e,
    i = 1 / 0
  function f() {
    ;((t = 0), (e = void 0), (i = 1 / 0))
  }
  function c(a, u, d = 'balanced') {
    if (!u || d === 'native' || !(a > 0)) return f()
    if (((n[t++] = a), t < n.length)) return
    ;((t = 0), n.sort())
    let r = (n[5] + n[6]) / 2,
      o = Math.floor(1 / (58 * r))
    ;((i = o >= 2 ? 1 / (r * (o - 0.5)) : 1 / 0), (e = o >= 2 ? 1e3 * r : void 0))
  }
  return {
    observe: c,
    reset: f,
    ceiling: () => i,
    get nativeMs() {
      return e
    },
  }
}
export { createFrameLimiter }
