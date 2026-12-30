// 临时显示隐藏对象并把绘制范围设为零，让预热流程能访问材质。回调结束后恢复可见性、裁剪、实例数和包围球。
/**
 * @template T
 * @param {readonly import('../../types/index.ts').WarmNode[]} nodes
 * @param {() => T} compile
 * @returns {T}
 */
function withWarmupVisibility(nodes, compile) {
  let hidden = nodes.filter((node) => !node.visible),
    meshes = nodes
      .filter((node) => !node.visible || (node.isInstancedMesh && !node.count))
      .flatMap((e) => (e.isGroup ? e.children : [e])),
    saved = meshes.map((meshe) => ({
      mesh: meshe,
      culled: meshe.frustumCulled,
      count: meshe.geometry.drawRange.count,
      instances: meshe.count,
      copies: meshe.geometry.instanceCount,
      bounds: meshe.boundingSphere,
      geometryBounds: meshe.geometry.boundingSphere,
    }))
  try {
    for (let hiddenNode of hidden) hiddenNode.visible = !0
    for (let drawNode of meshes)
      ((drawNode.frustumCulled = !1),
        (drawNode.geometry.drawRange.count = 0),
        drawNode.material.isNodeMaterial &&
          (drawNode.isInstancedMesh && !drawNode.count && (drawNode.count = 1),
          drawNode.geometry.isInstancedBufferGeometry && (drawNode.geometry.instanceCount = 1)))
    return compile()
  } finally {
    for (let mesh of hidden) mesh.visible = !1
    for (let { mesh: culled, culled: count, count: instances, instances: copies, copies: bounds, bounds: geometryBounds, geometryBounds: geometryBounds2 } of saved)
      ((culled.frustumCulled = count),
        (culled.geometry.drawRange.count = instances),
        (culled.geometry.boundingSphere = geometryBounds2),
        culled.geometry.isInstancedBufferGeometry && (culled.geometry.instanceCount = bounds),
        culled.isInstancedMesh && ((culled.count = copies), (culled.boundingSphere = geometryBounds)))
  }
}
export { withWarmupVisibility as a }
