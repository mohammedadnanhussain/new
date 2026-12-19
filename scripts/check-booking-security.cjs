const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { mkdtempSync, readFileSync, rmSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join, resolve } = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')

function load(file, mocks = {}) {
  const compiled = ts.transpileModule(readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, target: ts.ScriptTarget.ES2022 } }).outputText
  const exports = {}
  vm.runInNewContext(compiled, { exports, require: name => name === 'server-only' ? {} : mocks[name] ?? require(name), process, Date, console, Request }, { filename: file })
  return exports
}

if (process.argv[2] === '--worker') {
  ;(async () => {
    const state = load(resolve('lib/api-state.ts'))
    let mode = 'success', creates = 0, notifications = 0
    const route = load(resolve('app/api/booking/route.ts'), {
      '@/lib/api-security': { guardApi: async () => null, guardAction: () => null, readJsonBody: request => request.json() },
      '@/lib/api-state': state,
      '@/lib/validations/booking': { bookingDetailsSchema: { safeParse: data => ({ success: true, data }) } },
      '@/lib/booking': { SLOT_MS: 900_000, isBookableSlot: () => true },
      '@/lib/google-calendar': {
        isSlotFree: async () => { if (mode === 'freebusy-error') throw new Error('offline'); return true },
        createBookingEvent: async values => {
          creates++
          assert.match(values.eventId, /^[a-f0-9]{32}$/)
          if (mode === 'insert-error') throw new Error('ambiguous timeout')
          return { eventId: values.eventId }
        },
        logCalendarError: () => {},
      },
      resend: { Resend: class { emails = { send: async () => { notifications++; return {} } } } },
    })
    const start = new Date(Date.now() + 86400_000)
    const end = new Date(start.getTime() + 900_000)
    function request(date = start) {
      return new Request('http://localhost/api/booking', { method: 'POST', body: JSON.stringify({ name: 'Local test', email: 'test@example.com', phone: '+12025550123', timeZone: 'UTC', startUtc: date.toISOString() }) })
    }
    const scenario = process.argv[3]
    if (scenario === 'concurrent') {
      const responses = await Promise.all([route.POST(request()), route.POST(request())])
      assert.deepEqual(responses.map(r => r.status).sort(), [200, 409])
      assert.equal(creates, 1)
      assert.equal(notifications, 1)
      assert.equal(state.getReservedRanges(start, end).length, 0)
    }
    if (scenario === 'before-insert') {
      mode = 'freebusy-error'
      assert.equal((await route.POST(request())).status, 502)
      assert.equal(state.getReservedRanges(start, end).length, 0)
      mode = 'success'
      assert.equal((await route.POST(request())).status, 200)
    }
    if (scenario === 'uncertain-insert') {
      mode = 'insert-error'
      assert.equal((await route.POST(request())).status, 502)
      assert.equal(state.getReservedRanges(start, end).length, 1)
      assert.equal((await route.POST(request())).status, 409)
      mode = 'success'
      assert.equal((await route.POST(request(end))).status, 200)
      assert.equal(creates, 2, 'blocked retry must not reach Google')
    }
  })().catch(error => { console.error(error); process.exitCode = 1 })
} else {
  const { test } = require('node:test')
  for (const scenario of ['concurrent', 'before-insert', 'uncertain-insert']) {
    test(`booking reservation safety: ${scenario}`, () => {
      const directory = mkdtempSync(join(tmpdir(), 'as-scale-booking-test-'))
      try {
        const result = spawnSync(process.execPath, [__filename, '--worker', scenario], { env: { ...process.env, API_STATE_DIR: directory }, encoding: 'utf8', timeout: 15_000 })
        assert.equal(result.status, 0, result.stderr || result.error?.message)
      } finally { rmSync(directory, { recursive: true, force: true }) }
    })
  }
}
