var d = Object.defineProperty
var defineGetters = (c, a) => {
  for (var b in a)
    d(c, b, {
      get: a[b],
      enumerable: !0,
    })
}
export { defineGetters }
