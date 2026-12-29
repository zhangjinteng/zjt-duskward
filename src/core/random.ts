/** Retain the original unsigned 32-bit step. Combat and particle timelines depend on it. */
function seededRandom(seed: number): () => number {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export { seededRandom }
