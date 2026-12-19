const assert = require('node:assert/strict')
const { fork } = require('node:child_process')
const { mkdtempSync, readFileSync, rmSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join, resolve } = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')

function loadState() {
  const file = resolve('lib/api-state.ts')
  const compiled = ts.transpileModule(readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, target: ts.ScriptTarget.ES2022 } }).outputText
  const exports = {}
  vm.runInNewContext(compiled, { exports, require: name => name === 'server-only' ? {} : require(name), process, Date, console }, { filename: file })
  return exports
}

if (process.argv[2] === '--worker') {
  const state = loadState()
  const action = process.argv[3]
  const start = new Date(Date.now() + 86400_000)
  start.setUTCHours(12, 0, 0, 0)
  const end = new Date(start.getTime() + 15 * 60_000)
  let result
  if (action === 'rate') result = Array.from({ length: 4 }, () => state.consumeRateLimit('client:a', 10))
  if (action === 'reserve') result = state.reserveSlot(start, end)
  if (action === 'ranges') result = state.getReservedRanges(start, end)
  if (action === 'other-slot') result = state.reserveSlot(new Date(end), new Date(end.getTime() + 15 * 60_000))
  if (action === 'rollover') {
    const now = Date.now()
    result = [state.consumeRateLimit('first', 1, now), state.consumeRateLimit('first', 1, now), state.consumeRateLimit('second', 1, now), state.consumeRateLimit('first', 1, now + 60_000)]
  }
  if (action === 'crash') {
    state.consumeRateLimit('client:a', 10)
    const db = new (require('better-sqlite3'))(join(process.env.API_STATE_DIR, 'state.sqlite'))
    db.exec("BEGIN IMMEDIATE; UPDATE rate_limits SET count = 999 WHERE key = 'client:a'")
    process.send('locked')
    setInterval(() => {}, 1000)
  } else {
    process.send(result, () => process.exit(0))
  }
} else {
  const { test } = require('node:test')
  function worker(directory, action) {
    return new Promise((resolveWorker, reject) => {
      const child = fork(__filename, ['--worker', action], { env: { ...process.env, API_STATE_DIR: directory }, silent: true })
      let result, errors = ''
      child.stderr.on('data', chunk => { errors += chunk })
      child.on('message', value => { result = value })
      child.on('error', reject)
      child.on('exit', code => code === 0 ? resolveWorker(result) : reject(new Error(errors || `worker exit ${code}`)))
    })
  }
  async function isolated(run) {
    const directory = mkdtempSync(join(tmpdir(), 'as-scale-state-test-'))
    try { await run(directory) } finally { rmSync(directory, { recursive: true, force: true }) }
  }
  test('client budgets are independent and reset at the next minute', () => isolated(async directory => {
    assert.deepEqual(await worker(directory, 'rollover'), [true, false, true, true])
  }))
  test('concurrent workers cannot exceed a client budget', () => isolated(async directory => {
    const results = await Promise.all(Array.from({ length: 4 }, () => worker(directory, 'rate')))
    assert.equal(results.flat().filter(Boolean).length, 10)
  }))
  test('only one concurrent overlapping booking reservation succeeds', () => isolated(async directory => {
    const results = await Promise.all(Array.from({ length: 4 }, () => worker(directory, 'reserve')))
    assert.equal(results.filter(Boolean).length, 1)
    assert.ok(await worker(directory, 'other-slot'), 'abandoned reservation must not block another slot')
    assert.equal((await worker(directory, 'ranges')).length, 1, 'pending slot survives worker restart and is hidden from availability')
  }))
  test('killed worker releases SQLite lock and rolls back uncommitted writes', () => isolated(async directory => {
    const child = fork(__filename, ['--worker', 'crash'], { env: { ...process.env, API_STATE_DIR: directory }, silent: true })
    await new Promise((resolveLocked, reject) => {
      child.once('error', reject)
      child.once('message', value => value === 'locked' ? resolveLocked() : reject(new Error('Unexpected worker state')))
      child.once('exit', () => reject(new Error('Worker exited before acquiring transaction')))
    })
    const exited = new Promise(resolveExit => child.once('exit', resolveExit))
    child.kill('SIGKILL')
    await exited
    const values = await worker(directory, 'rate')
    assert.equal(values.filter(Boolean).length, 4, 'stale write lock or uncommitted count survived crash')
  }))
}
