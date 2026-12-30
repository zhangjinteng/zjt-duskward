// 按动作片段收集需要的音频文件，同一上下文可复用已加载的样本。
import { audioUrl } from './mixer.js'
/** @type {WeakMap<import('../../types/index.ts').SampleConsumer, import('../../types/index.ts').SampleMap>} */
var weakMap = new WeakMap()
/**
 * @param {import('../../types/index.ts').SampleConsumer} a
 * @param {import('../../types/index.ts').SampleMap} e
 * @param {string} t
 */
function o(a, e, t) {
  let s = audioUrl(t)
  e.has(s) && !a.samples.has(s) && a.samples.set(s, /** @type {Promise<AudioBuffer | void>} */ (e.get(s)))
}
var SampleBank = class {
  /** @type {import('../../types/index.ts').SampleMap} */
  samples = new Map()
  /** @type {Set<string>} */
  bankCues = new Set()
  clear() {
    ;(this.samples.clear(), this.bankCues.clear())
  }
  /** @param {import('../../types/index.ts').SampleConsumer} e */
  stage(e) {
    if (this.samples.size) {
      for (let bankCue of this.bankCues) if (e.loadsClip(bankCue)) for (let s of e.filesFor(bankCue)) o(e, this.samples, s)
      ;(weakMap.set(e, this.samples), (this.samples = new Map()))
    }
    this.bankCues.clear()
  }
}
/**
 * @param {import('../../types/index.ts').SampleConsumer} a
 * @param {Iterable<string>} e
 */
function c(a, e) {
  let t = weakMap.get(a)
  if (t) {
    weakMap.delete(a)
    for (let s of e) s.endsWith('.mp3') && o(a, t, s)
  }
}
export { SampleBank, c as b }
