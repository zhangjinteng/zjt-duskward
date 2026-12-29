function createGpuTimer(e) {
  let n = e.getExtension('EXT_disjoint_timer_query_webgl2')
  if (!n) return null
  let t = [],
    r = null,
    E = 0
  return {
    begin() {
      r || ((r = e.createQuery()), r && e.beginQuery(n.TIME_ELAPSED_EXT, r))
    },
    end(u, i) {
      r &&
        (e.endQuery(n.TIME_ELAPSED_EXT),
        t.push({
          frame: u,
          query: r,
          sample: i,
        }),
        (r = null))
    },
    collect(u) {
      if (e.getParameter(n.GPU_DISJOINT_EXT)) {
        E += t.length
        for (let { query: i } of t.splice(0)) e.deleteQuery(i)
        return
      }
      for (; t.length && e.getQueryParameter(t[0].query, e.QUERY_RESULT_AVAILABLE);) {
        let { frame: i, query: o, sample: y } = t.shift()
        ;(u(i, e.getQueryParameter(o, e.QUERY_RESULT) / 1e6, y), e.deleteQuery(o))
      }
    },
    dispose() {
      r && (e.endQuery(n.TIME_ELAPSED_EXT), e.deleteQuery(r), (r = null))
      for (let { query: u } of t) e.deleteQuery(u)
      t.length = 0
    },
    get pending() {
      return t.length
    },
    get disjoint() {
      return E
    },
  }
}
export { createGpuTimer }
