import "server-only"
import Database from "better-sqlite3"
import { mkdirSync, chmodSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { randomUUID } from "node:crypto"

let database: Database.Database | undefined

function state() {
  if (database) return database
  const directory = process.env.API_STATE_DIR || join(tmpdir(), "as-scale-api")
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  const path = join(directory, "state.sqlite")
  const db = new Database(path, { timeout: 1000 })
  try {
    chmodSync(path, 0o600)
    db.exec(`
      CREATE TABLE IF NOT EXISTS rate_limits (
        key TEXT PRIMARY KEY, minute INTEGER NOT NULL, count INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS reservations (
        id TEXT PRIMARY KEY, start INTEGER NOT NULL, end INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS reservation_range ON reservations(start, end);
    `)
    database = db
    return db
  } catch (error) {
    db.close()
    throw error
  }
}

// Transactions contain local synchronous work only. SQLite/OS releases locks
// on process exit; no lock file expiry can race an active network request.
export function consumeRateLimit(key: string, limit: number, now = Date.now()) {
  const db = state()
  const minute = Math.floor(now / 60_000)
  return db.transaction(() => {
    db.prepare("DELETE FROM rate_limits WHERE minute < ?").run(minute)
    const row = db.prepare("SELECT count FROM rate_limits WHERE key = ? AND minute = ?").get(key, minute) as { count: number } | undefined
    if ((row?.count ?? 0) >= limit) return false
    db.prepare("INSERT INTO rate_limits(key, minute, count) VALUES (?, ?, 1) ON CONFLICT(key) DO UPDATE SET minute = excluded.minute, count = count + 1").run(key, minute)
    return true
  }).immediate()
}

export function reserveSlot(start: Date, end: Date): string | null {
  const db = state()
  return db.transaction(() => {
    db.prepare("DELETE FROM reservations WHERE end <= ?").run(Date.now())
    const overlap = db.prepare("SELECT id FROM reservations WHERE start < ? AND end > ? LIMIT 1").get(end.getTime(), start.getTime())
    if (overlap) return null
    const id = randomUUID().replace(/-/g, "") // Valid Google Calendar event ID.
    db.prepare("INSERT INTO reservations(id, start, end) VALUES (?, ?, ?)").run(id, start.getTime(), end.getTime())
    return id
  }).immediate()
}

export function releaseReservation(id: string) {
  state().prepare("DELETE FROM reservations WHERE id = ?").run(id)
}

export function getReservedRanges(start: Date, end: Date) {
  const rows = state().prepare("SELECT start, end FROM reservations WHERE start < ? AND end > ?").all(end.getTime(), start.getTime()) as { start: number; end: number }[]
  return rows.map(row => ({ start: new Date(row.start).toISOString(), end: new Date(row.end).toISOString() }))
}
