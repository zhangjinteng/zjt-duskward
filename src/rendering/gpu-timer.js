// 查询结果异步返回，按提交时的标记关联采样窗口。计时失效时丢弃结果并释放查询对象。
/** @param {WebGL2RenderingContext} e */
function createGpuTimer(e) {
  let extension = e.getExtension('EXT_disjoint_timer_query_webgl2')
  if (!extension) return null
  /** @type {{ frame: number, query: WebGLQuery, sample?: import('../../types/index.ts').GpuSample | null }[]} */
  let t = [],
    /** @type {WebGLQuery | null} */
    query = null,
    E = 0
  return {
    begin() {
      query || ((query = e.createQuery()), query && e.beginQuery(extension.TIME_ELAPSED_EXT, query))
    },
    /**
     * @param {number} frame
     * @param {import('../../types/index.ts').GpuSample | null} [sample]
     */
    end(frame, sample) {
      query &&
        (e.endQuery(extension.TIME_ELAPSED_EXT),
        t.push({
          frame,
          query,
          sample,
        }),
        (query = null))
    },
    /** @param {(frame: number, milliseconds: number, sample?: import('../../types/index.ts').GpuSample | null) => void} u */
    collect(u) {
      if (e.getParameter(extension.GPU_DISJOINT_EXT)) {
        E += t.length
        for (let { query: query2 } of t.splice(0)) e.deleteQuery(query2)
        return
      }
      for (; t.length && e.getQueryParameter(t[0].query, e.QUERY_RESULT_AVAILABLE);) {
        let { frame, query: query3, sample } = /** @type {NonNullable<ReturnType<typeof t.shift>>} */ (t.shift())
        ;(u(frame, e.getQueryParameter(query3, e.QUERY_RESULT) / 1e6, sample), e.deleteQuery(query3))
      }
    },
    dispose() {
      query && (e.endQuery(extension.TIME_ELAPSED_EXT), e.deleteQuery(query), (query = null))
      for (let { query: query2 } of t) e.deleteQuery(query2)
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
