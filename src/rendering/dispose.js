function disposeGraphics(e) {
  e && (e.dispose(), e.disposeTargets?.(), e.renderer.dispose())
}
export { disposeGraphics }
