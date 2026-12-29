import { audioUrl } from './mixer.js'
var i = new WeakMap()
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
      for (let t of this.bankCues) if (e.loadsClip(t)) for (let s of e.filesFor(t)) o(e, this.samples, s)
      ;(i.set(e, this.samples), (this.samples = new Map()))
    }
    this.bankCues.clear()
  }
}
function c(a, e) {
  let t = i.get(a)
  if (t) {
    i.delete(a)
    for (let s of e) s.endsWith('.mp3') && o(a, t, s)
  }
}
export { SampleBank, c as b }
