// The manifest uses integer file indices in groups. Preserve its insertion order.
interface AssetManifest {
  files?: Record<string, [hash: string, bytes: number]>
  groups?: Record<string, number[]>
}

const manifestElement = globalThis.document?.getElementById?.('solo-assets') as HTMLScriptElement | null
const { files = {}, groups = {} }: AssetManifest =
  manifestElement?.type === 'application/json' && manifestElement.textContent
    ? JSON.parse(manifestElement.textContent)
    : {}
const paths = Object.keys(files)

function assetUrl(path: string): string {
  const hash = files[path]?.[0]
  return hash ? '/play/' + hash + path : path
}

function assetSize(path: string): number | undefined {
  return files[path]?.[1]
}

function assetGroup(name: string): string[] | undefined {
  if (Object.hasOwn(groups, name)) return groups[name]!.map((index) => paths[index]!)
}

type ReportProgress = (loaded: number, total: number) => void

interface AssetLoader {
  retain(paths: Iterable<string>): void
  select(paths: Iterable<string>, report?: ReportProgress): void
  read(path: string): Promise<Blob> | undefined
  clear(force?: boolean): void
}

interface LoaderOptions {
  size?: (path: string) => number | undefined
  url?: (path: string) => string
  request?: (url: string, init: RequestInit) => Promise<Response>
}

interface Transfer {
  path: string
  size: number
  loaded: number
  controller: AbortController
  demand: boolean
  started: boolean
  settled: boolean
  ready: Promise<Blob>
  resolve: (blob: Blob) => void
  reject: (reason: unknown) => void
}

let currentLoader: AssetLoader | undefined

function bindAssetLoader(loader: AssetLoader) {
  currentLoader = loader
  return (force?: boolean) => {
    if (currentLoader === loader) currentLoader = undefined
    loader.clear(force)
  }
}

function createTransfer(path: string, size: number, demand: boolean): Transfer {
  // Queue entries can be read or cancelled before they acquire a download slot.
  let resolve!: Transfer['resolve']
  let reject!: Transfer['reject']
  const ready = new Promise<Blob>((accept, fail) => {
    resolve = accept
    reject = fail
  })
  return {
    path,
    size,
    demand,
    loaded: 0,
    started: false,
    settled: false,
    controller: new AbortController(),
    ready,
    resolve,
    reject,
  }
}

function createAssetLoader({
  size = assetSize,
  url = assetUrl,
  request = fetch,
}: LoaderOptions = {}): AssetLoader {
  const entries = new Map<string, Transfer>()
  let planned = new Set<string>()
  let onProgress: ReportProgress | undefined
  let playing = false
  let active = 0

  function progress() {
    if (!onProgress) return
    let loaded = 0
    let total = 0
    for (const item of entries.values()) {
      loaded += item.loaded
      total += item.size
    }
    onProgress(loaded, total)
  }

  async function transfer(item: Transfer): Promise<Blob> {
    const {
      path,
      controller: { signal },
    } = item
    const chunks: BlobPart[] = []

    for (let attempt = 0; ; attempt++) {
      signal.throwIfAborted()
      const offset = item.loaded
      const resume = offset > 0 && offset < item.size
      try {
        const response = await request(url(path), {
          signal,
          priority: playing || item.demand ? 'auto' : 'low',
          cache: attempt ? 'no-store' : 'force-cache',
          headers: resume ? { Range: 'bytes=' + offset + '-' } : {},
        })
        if (!response.ok) {
          const error = new Error('Asset unavailable: ' + path + ' (' + response.status + ')')
          throw Object.assign(error, { status: response.status })
        }
        if (response.status === 206) {
          const expected = 'bytes ' + offset + '-' + (item.size - 1) + '/' + item.size
          if (!resume || response.headers.get('Content-Range') !== expected) {
            chunks.length = item.loaded = 0
            await response.body?.cancel()
            throw new Error('Unexpected content range for ' + path)
          }
        } else {
          // When a server ignores Range, replace the partial download.
          chunks.length = item.loaded = 0
        }
        const reader = response.body!.getReader()
        try {
          for (;;) {
            const { value, done } = await reader.read()
            if (done) break
            chunks.push(value)
            item.loaded += value.byteLength
            progress()
          }
        } finally {
          reader.releaseLock()
        }
        if (item.loaded !== item.size) throw new Error('Incomplete asset: ' + path)
        return new Blob(chunks, { type: response.headers.get('Content-Type') || '' })
      } catch (error) {
        signal.throwIfAborted()
        const status = (error as { status?: number }).status
        if (attempt >= 3 || (status !== undefined && status < 500 && status !== 408 && status !== 429)) {
          throw error
        }
        await new Promise((resolve) => setTimeout(resolve, 250 * 2 ** attempt))
      }
    }
  }

  // Leave two slots free for an actual class preview while the gallery is
  // speculating. A confirmed battle and real reads can use all four.
  function pump() {
    while (active < 4) {
      let next: Transfer | undefined
      for (const item of entries.values()) {
        if (item.started) continue
        next ??= item
        if (item.demand) {
          next = item
          break
        }
      }
      if (!next || (!playing && !next.demand && active >= 2)) return
      next.started = true
      active++
      transfer(next)
        .then(next.resolve, next.reject)
        .finally(() => {
          next.settled = true
          if (!playing && !planned.has(next.path) && entries.get(next.path) === next) {
            entries.delete(next.path)
          }
          active--
          pump()
        })
    }
  }

  function enqueue(path: string, demand = false) {
    let item = entries.get(path)
    if (!item) {
      const bytes = size(path)
      if (!bytes) return
      item = createTransfer(path, bytes, demand)
      item.ready.catch(() => {
        if (entries.get(path) === item) entries.delete(path)
      })
      entries.set(path, item)
    }
    if (demand) item.demand = true
    if (!item.started) pump()
    return item.ready
  }

  function retain(keep: Set<string>, force = false) {
    planned = keep
    for (const [path, item] of entries) {
      if (keep.has(path) || (item.demand && !item.settled && !force)) continue
      entries.delete(path)
      if (item.settled) continue
      item.controller.abort()
      if (!item.started) item.reject(item.controller.signal.reason)
    }
  }

  return {
    retain(paths) {
      retain(new Set(paths))
    },
    select(paths, report) {
      playing = !!report
      onProgress = undefined
      const keep = new Set(paths)
      retain(keep)
      for (const path of keep) enqueue(path)
      pump()
      onProgress = report
      progress()
    },
    read(path) {
      // A preview can read the new outfit during the debounce window, before
      // select() starts the rest of the downloads. Share that first request.
      if (playing || planned.has(path) || entries.has(path)) return enqueue(path, true)
    },
    clear(force = false) {
      onProgress = undefined
      playing = false
      // In-flight reads that survive retain() drop their entry upon settlement.
      retain(new Set(), force)
    },
  }
}

async function fetchAsset(path: string, signal?: AbortSignal): Promise<Response> {
  signal?.throwIfAborted()
  const pending = currentLoader?.read(path)
  if (!pending) return fetch(assetUrl(path), { signal })
  if (!signal) return new Response(await pending)

  // Cancelling one consumer must not cancel a shared preload.
  let abort!: () => void
  const cancelled = new Promise<never>((_, reject) => {
    abort = () => reject(signal.reason)
    signal.addEventListener('abort', abort, { once: true })
  })
  try {
    return new Response(await Promise.race([pending, cancelled]))
  } finally {
    signal.removeEventListener('abort', abort)
  }
}

async function loadTexture<T>(loader: { loadAsync(url: string): Promise<T> }, path: string): Promise<T> {
  const pending = currentLoader?.read(path)
  if (!pending) return loader.loadAsync(assetUrl(path))
  const blobUrl = URL.createObjectURL(await pending)
  try {
    return await loader.loadAsync(blobUrl)
  } catch {
    return loader.loadAsync(assetUrl(path))
  } finally {
    URL.revokeObjectURL(blobUrl)
  }
}

// The pack header and byte planes store little-endian values.
const DWG1 = 0x31475744
const GEOMETRY_TAG = 0xa107c6bd
const DWP1 = 0x31505744
const DWP2 = 0x32505744

function signedDelta(source: Uint8Array, at: number, stride: number, width: number): number {
  let encoded = source[at]! | (source[at + stride]! << 8)
  if (width === 4) {
    encoded |= (source[at + 2 * stride]! << 16) | (source[at + 3 * stride]! << 24)
  }
  return (encoded >>> 1) ^ -(encoded & 1)
}

function decodeGeometry(data: ArrayBuffer): ArrayBuffer {
  const header = new DataView(data)
  if (
    data.byteLength < 8 ||
    header.getUint32(0, true) !== DWG1 ||
    header.getUint32(4, true) !== GEOMETRY_TAG
  ) {
    return data
  }
  if (data.byteLength < 16) throw new RangeError('Incomplete geometry header')
  const size = header.getUint32(8, true)
  const ranges = header.getUint32(12, true)
  const start = 16 + 12 * ranges
  if (!ranges || start + size !== data.byteLength) throw new RangeError('Invalid geometry size')

  const source = new Uint8Array(data, start)
  // Preserve unencoded bytes between index and vertex ranges.
  const output = new DataView(data.slice(start))
  let previousEnd = 0
  for (let range = 16; range < start; range += 12) {
    const offset = header.getUint32(range, true)
    const count = header.getUint32(range + 4, true)
    const components = header.getUint16(range + 8, true)
    const width = header.getUint16(range + 10, true)
    const end = offset + width * count
    if (
      offset < previousEnd ||
      !count ||
      !components ||
      count % components ||
      (width !== 2 && width !== 4) ||
      end > size
    ) {
      throw new RangeError('Invalid geometry range')
    }
    previousEnd = end

    let cursor = offset
    for (let axis = 0; axis < components; axis++) {
      let value = 0
      for (let index = axis; index < count; index += components) {
        value = (value + signedDelta(source, cursor++, count, width)) | 0
        if (width === 4) output.setUint32(offset + 4 * index, value, true)
        else output.setUint16(offset + 2 * index, value, true)
      }
    }
  }
  return output.buffer
}

function decodePoses(data: ArrayBuffer): ArrayBuffer {
  const header = new DataView(data)
  if (data.byteLength < 4) return data
  const version = header.getUint32(0, true)
  if (version !== DWP1 && version !== DWP2) return data
  if (data.byteLength < 12) throw new RangeError('Incomplete pose header')
  const channels = header.getUint32(4, true)
  const count = header.getUint32(8, true)
  if (!channels || data.byteLength !== 12 + count * 4) throw new RangeError('Invalid pose data')

  const source = new Uint8Array(data)
  const output = new DataView(new ArrayBuffer(count * 4))
  let cursor = 12
  for (let channel = 0; channel < Math.min(channels, count); channel++) {
    // Samples are encoded as changes in velocity, separately for each channel.
    let value = 0
    let velocity = 0
    for (let index = channel; index < count; index += channels) {
      velocity = (velocity + signedDelta(source, cursor++, count, 4)) | 0
      value = (value + velocity) | 0
      output.setUint32(index * 4, value, true)
    }
  }

  if (version === DWP2) {
    // DWP2 stores fixed-point values with an explicit sentinel for negative zero.
    const fixed = new Int32Array(output.buffer)
    const floats = new Float32Array(output.buffer)
    for (let index = 0; index < count; index++) {
      const value = fixed[index]!
      floats[index] = value === -2147483648 ? -0 : value / 16384
    }
  }
  return output.buffer
}

const useWebP = false
const assetRoot = (import.meta as ImportMeta & { assetRoot?: string }).assetRoot || '/assets/'
const texturePath = (name: string) => assetRoot + name + (useWebP ? '.webp' : '.jpg')

async function fetchGameAsset(name: string, signal?: AbortSignal): Promise<Response> {
  const response = await fetchAsset(assetRoot + name, signal)
  if (!response.ok) throw new Error('Asset unavailable: ' + name)
  return response
}

async function readJson<T = unknown>(name: string, signal?: AbortSignal): Promise<T> {
  return (await fetchGameAsset(name + '.json', signal)).json()
}

async function readBinary(name: string, signal?: AbortSignal): Promise<ArrayBuffer> {
  const response = await fetchGameAsset(name + '.pack', signal)
  const poses =
    (name.startsWith('cast/') && name.endsWith('.poses')) ||
    (name.startsWith('motions/') && name.endsWith('.bin'))
  return unpackAsset(response, poses)
}

async function unpackAsset(response: Response, poses?: boolean): Promise<ArrayBuffer> {
  const stream = response.body!.pipeThrough(new DecompressionStream('gzip'))
  const data = await new Response(stream).arrayBuffer()
  return poses ? decodePoses(data) : decodeGeometry(data)
}

// Keep the public module interface shared by the original game modules.
export {
  assetUrl,
  assetUrl as a,
  assetSize,
  assetSize as b,
  assetGroup,
  assetGroup as c,
  bindAssetLoader,
  bindAssetLoader as d,
  createAssetLoader,
  createAssetLoader as e,
  fetchAsset,
  fetchAsset as f,
  loadTexture,
  loadTexture as g,
  useWebP,
  useWebP as h,
  assetRoot,
  assetRoot as i,
  texturePath,
  texturePath as j,
  fetchGameAsset,
  fetchGameAsset as k,
  readJson,
  readJson as l,
  readBinary,
  readBinary as m,
  unpackAsset,
  unpackAsset as n,
}
