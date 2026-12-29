function nextFrame(signal?: AbortSignal): Promise<number | void> {
  if (!signal) return new Promise<number>(requestAnimationFrame)
  return new Promise<void>((resolve, reject) => {
    signal.throwIfAborted()
    const id = requestAnimationFrame(() => {
      signal.removeEventListener('abort', cancel)
      resolve()
    })
    function cancel() {
      cancelAnimationFrame(id)
      reject(signal!.reason)
    }
    signal.addEventListener('abort', cancel, { once: true })
  })
}
export { nextFrame }
