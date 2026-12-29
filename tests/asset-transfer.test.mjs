import test from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { resolve } from 'node:path'
import { gameModule } from './game-module.mjs'

const assets = suffix => gameModule('core/assets.ts', 'chunk-NMHYYV6G.js', undefined, suffix)
const { d: bindLoader, e: createLoader, f: fetchAsset, n: unpackAsset } = await assets()
const assetRoot = process.env.DUSKWARD_BASELINE || process.env.DUSKWARD_DIST || 'public'

const options = { timeout: 12000 }
const path = '/assets/cast/boss.poses.pack'
const payload = 'abcdef'
const bytes = s => new TextEncoder().encode(s)
const base = { 'Content-Type': 'application/octet-stream', 'Accept-Ranges': 'bytes', ETag: '"test-1"' }
const response = (data = payload, status = 200, extra = {}) =>
  new Response(bytes(data), { status, headers: { ...base, 'Content-Length': String(data.length), ...extra } })

// All requests go to this stub. Request normalizes the Headers/array/object variants.
function simulate(answer, paths = [path]) {
  const calls = [], progress = []
  const loader = createLoader({
    size: p => paths.includes(p) ? payload.length : undefined,
    url: p => 'https://example.invalid/play/0123456789abcdef' + p,
    request: async (url, init) => {
      const req = new Request(url, init)
      calls.push(req)
      req.signal.throwIfAborted()
      return answer(req, calls.length)
    },
  })
  loader.select(paths, (loaded, total) => progress.push([loaded, total]))
  return { loader, calls, progress }
}

test('正常传输逐步报告进度，读取结果为完整 Blob', options, async () => {
  const { loader, progress, calls } = simulate(() => {
    const parts = ['ab', 'c', 'def']
    return new Response(new ReadableStream({
      pull(controller) {
        controller.enqueue(bytes(parts.shift()))
        if (!parts.length) controller.close()
      },
    }, {highWaterMark: 0}), { headers: { ...base, 'Content-Length': '6' } })
  })
  const blob = await loader.read(path)
  assert.ok(blob instanceof Blob)
  assert.equal(await blob.text(), payload)
  assert.equal(calls.length, 1)
  assert.ok(progress.some(([n]) => n > 0 && n < 6), JSON.stringify(progress))
  assert.deepEqual(progress.at(-1), [6, 6])
  progress.forEach(([n, total], i) => {
    assert.equal(total, 6)
    assert.ok(n >= (progress[i - 1]?.[0] ?? 0) && n <= total)
  })
})

test('预取和按需加载共享最多四个下载槽，读取响应体期间不释放槽', options, async () => {
  const paths = Array.from({length: 13}, (_, i) => '/assets/cast/test-' + i + '.pack')
  let active = 0, peak = 0
  const { loader, calls, progress } = simulate(() => {
    active++
    peak = Math.max(peak, active)
    return new Response(new ReadableStream({
      async pull(controller) {
        await delay(15)
        controller.enqueue(bytes(payload))
        active--
        controller.close()
      },
    }, {highWaterMark: 0}), { headers: { ...base, 'Content-Length': '6' } })
  }, paths)
  const results = await Promise.all(paths.map(async p => (await loader.read(p)).text()))
  assert.deepEqual(results, paths.map(() => payload))
  assert.equal(active, 0)
  assert.ok(peak >= 1 && peak <= 4, 'peak active requests = ' + peak)
  assert.equal(calls.length, paths.length)
  assert.equal(new Set(calls.map(req => req.url)).size, paths.length)
  assert.deepEqual(progress.at(-1), [paths.length * 6, paths.length * 6])
})

function interrupted() {
  let sent = false
  return new Response(new ReadableStream({
    pull(controller) {
      if (sent) return controller.error(new TypeError('network error'))
      sent = true
      controller.enqueue(bytes('ab'))
    },
  }, {highWaterMark: 0}), {headers: { ...base, 'Content-Length': '6' }})
}

for (const status of [206, 200]) {
  test(status === 206 ? '中断后从第 2 字节续传，拼接正确的 206' : '服务器忽略 Range 返回 200，丢弃旧片段并采用完整响应', options, async () => {
    const { loader, calls, progress } = simulate((req, attempt) => {
      if (attempt === 1) return interrupted()
      if (attempt > 2) return response('unexpected third request', 404)
      if (status === 206) return response('cdef', 206, { 'Content-Range': 'bytes 2-5/6' })
      return response()
    })
    const blob = await loader.read(path)
    assert.deepEqual(calls.map(req => req.headers.get('range')), [null, 'bytes=2-'])
    assert.equal(new URL(calls[1].url).pathname, new URL(calls[0].url).pathname)
    assert.ok(blob instanceof Blob)
    assert.equal(blob.size, 6)
    assert.equal(await blob.text(), payload)
    assert.ok(progress.every(([loaded, total]) => loaded <= total))
    assert.deepEqual(progress.at(-1), [6, 6])
  })
}

test('预取转按需后收到 404 也不重试', options, async () => {
  const {loader, calls} = simulate(() => response('not found', 404))
  await assert.rejects(loader.read(path))
  assert.equal(calls.length, 1)
})

test('clear(true) 取消进行中的读取，既不重试也不触发后续进度', options, async () => {
  const started = Promise.withResolvers()
  const {loader, calls, progress} = simulate(req => new Promise((resolve, reject) => {
    req.signal.addEventListener('abort', () => reject(req.signal.reason), {once: true})
    started.resolve()
  }))
  const pending = loader.read(path)
  const cancelled = assert.rejects(pending, { name: 'AbortError' })
  await started.promise
  const before = progress.length
  loader.clear(true)
  await cancelled
  assert.equal(calls[0].signal.aborted, true)
  assert.equal(calls.length, 1)
  assert.equal(progress.length, before)
})

test('资源组保持清单次序，未登记路径直接回退到原地址', async () => {
  const original = globalThis.document
  const manifest = {
    files: { '/z.pack': ['first', 30], '/a.pack': ['second', 45] },
    groups: { kit: [1, 0] },
  }
  globalThis.document = {
    getElementById: id => id === 'solo-assets'
      ? { type: 'application/json', textContent: JSON.stringify(manifest) }
      : null,
  }
  try {
    const { a: url, b: size, c: group } = await assets('?manifest')
    assert.deepEqual(group('kit'), ['/a.pack', '/z.pack'])
    assert.equal(group('constructor'), undefined)
    assert.equal(url('/a.pack'), '/play/second/a.pack')
    assert.equal(size('/z.pack'), 30)
    assert.equal(url('/other.pack'), '/other.pack')
    assert.equal(size('/other.pack'), undefined)
  } finally {
    if (original === undefined) delete globalThis.document
    else globalThis.document = original
  }
})

test('取消一个读取者不会中断其他读取者共享的下载', options, async () => {
  const download = Promise.withResolvers()
  const { loader, calls } = simulate(() => download.promise)
  const release = bindLoader(loader)
  try {
    const controller = new AbortController()
    const first = fetchAsset(path, controller.signal)
    const second = fetchAsset(path)
    controller.abort()
    await assert.rejects(first, { name: 'AbortError' })
    assert.equal(calls[0].signal.aborted, false)
    download.resolve(response())
    assert.equal(await (await second).text(), payload)
    assert.equal(calls.length, 1)
  } finally {
    release(true)
  }
})

test('损坏的模型和动作头会在解码前报错', async () => {
  const pack = hex => new Response(gzipSync(Buffer.from(hex, 'hex')))
  await assert.rejects(unpackAsset(pack('44574731bdc607a1')), /Incomplete geometry header/)
  await assert.rejects(unpackAsset(pack('44575031'), true), /Incomplete pose header/)
  await assert.rejects(unpackAsset(pack('445750320000000001000000'), true), /Invalid pose data/)
})

// SHA-256 of the decoded bytes from the 53935be release. Each fixture exercises
// a different codec or the plain glTF fallback and runs without a browser.
const samples = [
  ['DWG1', '2e9f7b65ec206ebf/assets/morrow/dynamics.bin.pack',
    'f01c5df52236656e50b0e5059d2e74e096debf8e91a8b1d9a054992b478ea4a5'],
  ['DWP1', 'fcce4815e9181fb0/assets/cast/hands.poses.pack',
    '20f5f3d7bdacaaf5276695f7e941d96b08e2d562a3377479865c65bed2a7b57f'],
  ['DWP2', 'ffb37409a2f9e00c/app/motions/hammer-unreal/ors-moves.pack',
    'aa4564aa392140534860e72e47424e80a7d7454353d7fdb804147651dafee11e'],
  ['glTF', 'ef44cddcdc2a7689/assets/wardrobe/rigs/male-hair-buzzcut.glb.pack',
    'b27db293f390e6ed5e30ab75f5b259c43f7983bac5be48f128852f85649e4321'],
]
for (const [codec, file, expected] of samples) {
  test(codec + ' 解码结果与原版资源字节一致', async () => {
    const packed = await readFile(resolve(assetRoot, 'play', file))
    const data = await unpackAsset(new Response(packed), codec.startsWith('DWP'))
    assert.equal(createHash('sha256').update(new Uint8Array(data)).digest('hex'), expected)
  })
}

test('奥瑞尔主干骨骼标识与实际模型一致', async () => {
  const { lionSpine } = process.env.DUSKWARD_BASELINE
    ? { lionSpine: ['Pelvis', 'Back', 'Chest', 'Neck', 'Head'] }
    : await gameModule('animation/lion-rig.ts')
  const path = '/assets/app/bosses/lion/lion.glb.pack'
  const { files } = JSON.parse(await readFile(new URL('../src/config/solo-assets.json', import.meta.url)))
  const pack = await readFile(resolve(assetRoot, 'play', files[path][0] + path))
  const glb = Buffer.from(await unpackAsset(new Response(pack)))
  assert.equal(glb.toString('ascii', 0, 4), 'glTF')
  const model = JSON.parse(glb.toString('utf8', 20, 20 + glb.readUInt32LE(12)))
  const names = new Set(model.nodes.map(node => node.name))
  for (const joint of lionSpine) assert.ok(names.has(joint), 'Missing joint ' + joint)
})
