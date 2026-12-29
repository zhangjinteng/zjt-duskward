export interface FrameHooks {
  canvas: HTMLCanvasElement
  /** Fixed simulation step in seconds. Combat sessions use 1 / 120. */
  step: number
  /** Duration of one manual step while paused. */
  stride?: number
  /** Upper bound on catch-up time before applying the playback rate. */
  longest?: number
  /** Time advanced on the first frame after sync(). */
  nominal?: number
  ceiling?(): number
  rate?(): number
  frozen?(): boolean
  halts?(): boolean
  poll(elapsed: number): void
  begin?(elapsed: number): boolean | void
  update(step: number): void
  render(elapsed: number, timestamp: number): void
  redraw(timestamp: number): void
  paused?(paused: boolean): void
  failed?(error: unknown): void
  pause?(paused: boolean): void
  protect?(): void
  health?: unknown
}

interface Capture {
  readonly immortal: boolean
  readonly capturing: boolean
  rendered(): void
}

interface FrameOptions {
  browser?: {
    document: Pick<Document, 'hidden'>
    performance: Pick<Performance, 'now'>
    requestAnimationFrame(callback: FrameRequestCallback): number
  }
  connect?: (
    canvas: HTMLCanvasElement,
    controls: {
      pause(paused: boolean): void
      step(): boolean
      health?: unknown
    },
  ) => Capture
}

const idleCapture: Capture = Object.freeze({
  immortal: false,
  capturing: false,
  rendered() {},
})

/** Poll input on every animation callback, even when rendering is rate limited. */
export function createFrameLoop(
  hooks: FrameHooks,
  { browser = window, connect = () => idleCapture }: FrameOptions = {},
) {
  const { step, stride = 1 / 60, longest = 0.1, nominal = 0 } = hooks
  let capture = idleCapture
  let paused = false
  let stepRequested = false
  let needsRedraw = false
  let syncRequested = false
  let remainder = 0
  let lastRender = 0
  let lastPoll = 0
  const halts = () => hooks.halts?.() ?? true

  function tick() {
    hooks.update(step)
    if (capture.immortal) hooks.protect!()
  }

  function singleStep() {
    // Paused stepping must not consume fractional time left by the last live frame.
    for (let ticks = Math.round(stride / step); ticks > 0; ticks--) tick()
  }

  function advance(elapsed: number) {
    remainder += elapsed
    while (remainder >= step) {
      tick()
      remainder -= step
    }
  }

  function draw(elapsed: number, timestamp: number, simulate: (dt: number) => void) {
    needsRedraw = false
    if (hooks.begin?.(elapsed) !== false) simulate(elapsed)
    hooks.render(elapsed, timestamp)
    capture.rendered()
  }

  function drawPaused(timestamp: number, frozen: boolean) {
    const stepping = stepRequested && !frozen
    stepRequested = false
    if (stepping) {
      draw(stride, timestamp, singleStep)
    } else if (needsRedraw || capture.capturing) {
      needsRedraw = false
      hooks.redraw(timestamp)
      capture.rendered()
    }
  }

  function frame(timestamp: number) {
    const syncing = syncRequested
    syncRequested = false
    const elapsed = (timestamp - lastRender) * 0.001
    hooks.poll(syncing ? 0 : Math.max(0, (timestamp - lastPoll) * 0.001))
    lastPoll = timestamp

    const hidden = browser.document.hidden
    const frozen = hooks.frozen?.() ?? false
    if (hidden || frozen || (paused && halts())) {
      if (!hidden) drawPaused(timestamp, frozen)
      lastRender = timestamp
      return
    }

    // Skipped renders accumulate elapsed time without changing the input clock.
    if (!syncing && elapsed < 1 / (hooks.ceiling?.() ?? Infinity)) return
    stepRequested = false
    lastRender = timestamp
    const dt = (syncing ? nominal : Math.min(elapsed, longest)) * (hooks.rate?.() ?? 1)
    draw(dt, timestamp, advance)
  }

  function animate(timestamp: number) {
    try {
      frame(timestamp)
    } catch (error) {
      if (!hooks.failed) throw error
      hooks.failed(error)
      return
    }
    browser.requestAnimationFrame(animate)
  }

  const loop = {
    get paused() {
      return paused
    },
    pause(value: boolean) {
      paused = !!value
      if (paused) needsRedraw = true
      hooks.paused?.(paused)
      lastRender = browser.performance.now()
    },
    invalidate() {
      needsRedraw = true
    },
    sync() {
      syncRequested = true
    },
    reset() {
      remainder = 0
    },
    start() {
      capture = connect(hooks.canvas, {
        pause: hooks.pause ?? loop.pause,
        step: () => (stepRequested = paused && halts()),
        ...(hooks.health ? { health: hooks.health } : {}),
      })
      lastRender = lastPoll = browser.performance.now()
      browser.requestAnimationFrame(animate)
    },
  }
  return loop
}
