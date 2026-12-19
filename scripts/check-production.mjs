import assert from "node:assert/strict"

const base = new URL(process.argv[2] || "http://127.0.0.1:3100")
const paths = ["/", "/about-us", "/services", "/contact-us", "/book-a-call", "/blog", "/blog/ai-receptionist-for-small-business", "/privacy", "/terms", "/robots.txt", "/sitemap.xml"]
const assets = new Set()
const requiredHeaders = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
}
for (const path of paths) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(30_000) })
  assert.equal(response.status, 200, `${path}: expected 200`)
  for (const [header, value] of Object.entries(requiredHeaders)) {
    assert.equal(response.headers.get(header), value, `${path}: ${header}`)
  }
  assert.ok(response.headers.get("content-security-policy")?.includes("frame-ancestors 'none'"), `${path}: CSP`)
  assert.ok(response.headers.get("strict-transport-security")?.includes("max-age="), `${path}: HSTS`)
  const html = await response.text()
  if (response.headers.get("content-type")?.includes("text/html")) {
    const policy = response.headers.get("content-security-policy") || ""
    const scriptPolicy = policy.split(";").find(part => part.trim().startsWith("script-src ")) || ""
    const nonce = scriptPolicy.match(/'nonce-([^']+)'/)?.[1]
    assert.ok(nonce, `${path}: script nonce missing`)
    assert.ok(scriptPolicy.includes("'strict-dynamic'"), `${path}: strict script policy missing`)
    assert.ok(!scriptPolicy.includes("'unsafe-inline'") && !scriptPolicy.includes("'unsafe-eval'"), `${path}: permissive production scripts`)
    assert.ok(response.headers.get("cache-control")?.includes("no-store"), `${path}: nonce-bearing HTML must not be cached`)
    for (const script of html.matchAll(/<script\b([^>]*)>/gi)) {
      assert.ok(script[1].includes(`nonce="${nonce}"`), `${path}: script does not match the response nonce`)
    }
    const second = await fetch(new URL(path, base), { signal: AbortSignal.timeout(30_000) })
    assert.notEqual(second.headers.get("content-security-policy"), policy, `${path}: nonce reused between requests`)
    await second.arrayBuffer()
  }
  for (const match of html.matchAll(/(?:src|href)="([^" ]+)"/g)) {
    if (match[1].startsWith("/_next/static/")) assets.add(match[1])
  }
  console.log(`PASS ${path}`)
}
for (const path of assets) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(30_000) })
  assert.equal(response.status, 200, `Missing build asset: ${path}`)
  await response.arrayBuffer()
}
const missing = await fetch(new URL("/missing-page-production-check", base), { signal: AbortSignal.timeout(30_000) })
assert.equal(missing.status, 404, "Unknown route must return 404")
console.log(`PASS ${assets.size} build assets and 404 handling`)
