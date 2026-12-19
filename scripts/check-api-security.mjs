import assert from "node:assert/strict"

const base = new URL(process.argv[2] || "http://127.0.0.1:3104")
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname), "Run only against an isolated local server")

const clients = new Map()
const trustedProxy = process.argv.includes("--trusted-proxy")
const clientIps = new Map()
async function check(path, expected, options = {}, client = "reader-a") {
  const headers = new Headers(options.headers)
  if (trustedProxy) {
    if (!clientIps.has(client)) clientIps.set(client, `198.51.100.${clientIps.size + 1}`)
    headers.set("x-real-ip", clientIps.get(client))
  }
  if (clients.has(client)) headers.set("Cookie", clients.get(client))
  const response = await fetch(new URL(path, base), { ...options, headers, signal: AbortSignal.timeout(10_000) })
  const cookie = response.headers.getSetCookie().find(value => value.startsWith("as-scale-client="))
  if (cookie) clients.set(client, cookie.split(";")[0])
  assert.equal(response.status, expected, `${path}: expected ${expected}, received ${response.status}`)
  assert.ok(response.headers.get("cache-control")?.includes("no-store"), `${path}: must not cache API responses`)
  const body = await response.text()
  assert.ok(!/stack|GOOGLE_OAUTH|RESEND_API_KEY|node_modules/.test(body), `${path}: internal details in response`)
  return response
}

for (const path of ["/api/contact", "/api/booking"]) {
  const post = (body, headers = {}) => ({ method: "POST", headers: { "Content-Type": "application/json", ...headers }, body })
  await check(path, 403, post("{}", { Origin: "https://untrusted.example" }))
  await check(path, 415, post("{}", { "Content-Type": "text/plain" }))
  await check(path, 405)
  await check(path, 400, post("{"))
  await check(path, 400, post("{}"))
  await check(path, 400, post(JSON.stringify({ message: "x".repeat(17_000) })))
  // Only invalid payloads: no external email or calendar side effects.
  // Use fresh API_STATE_DIR and do not browse this server before running.
  for (let i = 0; i < 7; i++) await check(path, 400, post("{}"))
  const limited = await check(path, 429, post("{}"))
  assert.ok(Number(limited.headers.get("retry-after")) > 0, `${path}: Retry-After required`)
  await check(path, 400, post("{}"), "reader-b")
  await check(path, 400, post("{}", { "x-forwarded-for": "198.51.100.1" }), "reader-c")
  console.log(`PASS ${path}: one reader's rejected requests do not block another`)
  console.log(`PASS ${path}: origin, content type, method, JSON, schema, body limit, rate limit, caching`)
}
await check("/api/booking/availability?timeZone=invalid&date=not-a-date", 400)
await check("/api/booking/availability", 405, { method: "POST" })
console.log("PASS availability validation and method restrictions")
