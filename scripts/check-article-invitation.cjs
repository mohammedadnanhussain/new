const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')

const code = ts.transpileModule(fs.readFileSync('components/article-booking-invitation.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 },
}).outputText

function reader(storage = new Map(), blockedStorage = false) {
  let now = 0, effect, cleanup, nextId = 0, reachedHalf = false
  const states = [], timers = new Map(), listeners = new Map()
  const doc = {
    visibilityState: 'visible', body: {},
    querySelector: () => ({ getBoundingClientRect: () => ({ top: reachedHalf ? -500 : 0, height: 2000 }) }),
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: name => listeners.delete(name),
  }
  const win = { innerHeight: 600, addEventListener: doc.addEventListener, removeEventListener: doc.removeEventListener }
  const exports = {}
  vm.runInNewContext(code, {
    exports, document: doc, window: win,
    performance: { now: () => now },
    sessionStorage: {
      getItem: key => { if (blockedStorage) throw Error('blocked'); return storage.get(key) },
      setItem: (key, value) => { if (blockedStorage) throw Error('blocked'); storage.set(key, value) },
    },
    setTimeout: (fn, ms) => { timers.set(++nextId, { at: now + ms, fn }); return nextId },
    clearTimeout: id => timers.delete(id),
    require: name => {
      if (name === 'react') return { useState: () => [false, value => states.push(value)], useEffect: fn => { effect = fn } }
      if (name === 'next/navigation') return { usePathname: () => '/blog/test' }
      if (name === 'react/jsx-runtime') return {}
      if (name === 'react-dom') return { createPortal: () => null }
      return {}
    },
  })
  const mount = () => { exports.ArticleBookingInvitation(); cleanup = effect() }
  mount()
  return {
    shown: () => states.includes(true),
    half: () => { reachedHalf = true; listeners.get('scroll')?.() },
    visibility: value => { doc.visibilityState = value; listeners.get('visibilitychange')?.() },
    tick: ms => {
      const end = now + ms
      while (true) {
        const pending = [...timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0]
        if (!pending) break
        const [id, timer] = pending; timers.delete(id); now = timer.at; timer.fn()
      }
      now = end
    },
    remount: () => { cleanup?.(); states.length = 0; mount() },
    cleanup: () => cleanup?.(),
    listeners, timers,
  }
}

test('requires both 30 visible seconds and article midpoint', () => {
  const timeFirst = reader(); timeFirst.tick(30_000); assert.equal(timeFirst.shown(), false)
  timeFirst.half(); assert.equal(timeFirst.shown(), true)
  const scrollFirst = reader(); scrollFirst.half(); scrollFirst.tick(29_999); assert.equal(scrollFirst.shown(), false)
  scrollFirst.tick(1); assert.equal(scrollFirst.shown(), true)
})
test('background time is excluded and foreground reading resumes', () => {
  const r = reader(); r.half(); r.tick(10_000); r.visibility('hidden'); r.tick(60_000)
  assert.equal(r.shown(), false); r.visibility('visible'); r.tick(19_999)
  assert.equal(r.shown(), false); r.tick(1); assert.equal(r.shown(), true)
})
test('session suppression survives reload and memory fallback survives navigation', () => {
  const storage = new Map(), first = reader(storage); first.half(); first.tick(30_000)
  const reload = reader(storage); reload.half(); reload.tick(40_000); assert.equal(reload.shown(), false)
  const fallback = reader(new Map(), true); fallback.half(); fallback.tick(30_000)
  assert.equal(fallback.shown(), true); fallback.remount(); fallback.half(); fallback.tick(40_000)
  assert.equal(fallback.shown(), false)
})
test('unmount removes timers and listeners', () => {
  const r = reader(); r.cleanup(); assert.equal(r.timers.size, 0); assert.equal(r.listeners.size, 0)
  r.half(); r.tick(40_000); assert.equal(r.shown(), false)
})
