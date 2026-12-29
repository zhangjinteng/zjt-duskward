type Host = {
  location?: Pick<Location, 'search' | 'hostname'>
  localStorage: Pick<Storage, 'getItem' | 'setItem'>
}

const storageKey = (weapon: string) => 'duskward.solo.combo.v1.' + weapon

export function createComboStore(host: Host) {
  const cache = new Map<string, unknown>()
  const location = host?.location
  // Local replays can override a combo in memory. Never persist a URL override.
  if (location && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    const params = new URLSearchParams(location.search)
    const opener = params.get('rematch')?.split(',')[0]
    const order = params.get('skills')?.split(',')
    if (opener && order?.length === 4) cache.set(opener, { order })
  }

  function read(weapon: string) {
    if (!cache.has(weapon)) {
      let saved: unknown
      try {
        saved = JSON.parse(host.localStorage.getItem(storageKey(weapon)) ?? 'null')
      } catch {
        // An invalid save falls back to the default skill order.
      }
      cache.set(weapon, saved)
    }
    return cache.get(weapon)
  }

  function save(weapon: string, build: unknown) {
    cache.set(weapon, build)
    try {
      host.localStorage.setItem(storageKey(weapon), JSON.stringify(build))
    } catch {
      // The in-memory combo still works with storage disabled.
    }
  }
  return { read, save }
}
