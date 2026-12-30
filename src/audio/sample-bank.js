// 按动作片段收集需要的音频文件，同一上下文可复用已加载的样本。
import { audioUrl } from './mixer.js'
var weakMap = new WeakMap()
function o(a, e, t) {
  let s = audioUrl(t)
  e.has(s) && !a.samples.has(s) && a.samples.set(s, e.get(s))
}
var SampleBank = class {
  samples = new Map()
  bankCues = new Set()
  clear() {
    ;(this.samples.clear(), this.bankCues.clear())
  }
  stage(e) {
    if (this.samples.size) {
      for (let bankCue of this.bankCues) if (e.loadsClip(bankCue)) for (let s of e.filesFor(bankCue)) o(e, this.samples, s)
      ;(weakMap.set(e, this.samples), (this.samples = new Map()))
    }
    this.bankCues.clear()
  }
}
function c(a, e) {
  let t = weakMap.get(a)
  if (t) {
    weakMap.delete(a)
    for (let s of e) s.endsWith('.mp3') && o(a, t, s)
  }
}
export { SampleBank, c as b }
