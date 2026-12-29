import test from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { e as createLoader } from '../play/chunk-NMHYYV6G.js'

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
