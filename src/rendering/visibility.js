function l(n, s) {
  let t = n.filter((e) => !e.visible),
    o = n
      .filter((e) => !e.visible || (e.isInstancedMesh && !e.count))
      .flatMap((e) => (e.isGroup ? e.children : [e])),
    r = o.map((e) => ({
      mesh: e,
      culled: e.frustumCulled,
      count: e.geometry.drawRange.count,
      instances: e.count,
      copies: e.geometry.instanceCount,
      bounds: e.boundingSphere,
      geometryBounds: e.geometry.boundingSphere,
    }))
  try {
    for (let e of t) e.visible = !0
    for (let e of o)
      ((e.frustumCulled = !1),
        (e.geometry.drawRange.count = 0),
        e.material.isNodeMaterial &&
          (e.isInstancedMesh && !e.count && (e.count = 1),
          e.geometry.isInstancedBufferGeometry && (e.geometry.instanceCount = 1)))
    return s()
  } finally {
    for (let e of t) e.visible = !1
    for (let { mesh: e, culled: i, count: u, instances: c, copies: f, bounds: a, geometryBounds: d } of r)
      ((e.frustumCulled = i),
        (e.geometry.drawRange.count = u),
        (e.geometry.boundingSphere = d),
        e.geometry.isInstancedBufferGeometry && (e.geometry.instanceCount = f),
        e.isInstancedMesh && ((e.count = c), (e.boundingSphere = a)))
  }
}
export { l as a }
