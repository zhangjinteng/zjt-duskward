// 按场景资源、可选离屏目标、渲染器的顺序释放，确保清理阶段仍可访问图形上下文。
/** @param {import('../../types/index.ts').DisposableScene | null | undefined} graphics */
function disposeGraphics(graphics) {
  graphics && (graphics.dispose(), graphics.disposeTargets?.(), graphics.renderer.dispose())
}
export { disposeGraphics }
