function bossTexture(c, o, a = globalThis) {
  return c < 6144 ||
    o === 'low' ||
    o === 'medium' ||
    a.navigator?.deviceMemory <= 4 ||
    a.matchMedia?.('(pointer: coarse)').matches
    ? 'boss-albedo-compact'
    : 'boss-albedo'
}
export { bossTexture }
