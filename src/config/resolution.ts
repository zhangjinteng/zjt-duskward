import type { FrameRateMode } from './graphics.ts'

function createFrameLimiter() {
  const samples = new Float64Array(12)
  let count = 0
  let nativeMs: number | undefined
  let ceiling = Infinity

  function reset() {
    count = 0
    nativeMs = undefined
    ceiling = Infinity
  }

  function observe(seconds: number, active: boolean, mode: FrameRateMode = 'balanced') {
    if (!active || mode === 'native' || !(seconds > 0)) return reset()
    samples[count++] = seconds
    if (count < samples.length) return
    count = 0
    samples.sort()

    // Median refresh period rejects isolated hitches. On high refresh screens,
    // split the cutoff halfway between the two possible refresh intervals.
    const period = (samples[5]! + samples[6]!) / 2
    const intervals = Math.floor(1 / (58 * period))
    ceiling = intervals >= 2 ? 1 / (period * (intervals - 0.5)) : Infinity
    nativeMs = intervals >= 2 ? 1000 * period : undefined
  }

  return {
    observe,
    reset,
    ceiling: () => ceiling,
    get nativeMs() {
      return nativeMs
    },
  }
}

export { createFrameLimiter }
