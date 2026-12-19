import "server-only"
import { createHash, randomUUID } from "node:crypto"
import { isIP } from "node:net"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { consumeRateLimit } from "@/lib/api-state"

// All workers on this host must use the same writable directory. Multiple
// hosts need a shared transactional store or rate limiting at the gateway.
function rateResponse(key: string, limit: number) {
  if (!consumeRateLimit(key, limit)) return NextResponse.json({ success: false, message: "Too many requests. Please try again shortly." }, { status: 429, headers: { "Retry-After": String(60 - Math.floor(Date.now() / 1000) % 60) } })
  return null
}

// Call only after schema validation: malformed requests cannot use the shared
// outbound email/calendar budget. Gateway bot protection is still necessary.
export function guardAction(key: string, limit: number) {
  try { return rateResponse(`action:${key}`, limit) } catch {
    return NextResponse.json({ success: false, message: "Service temporarily unavailable" }, { status: 503 })
  }
}

export async function guardApi(request: Request, key: string, limit: number) {
  if (request.method === "POST") {
    const origin = request.headers.get("origin")
    const allowed = new Set(["https://asscale.com", "https://www.asscale.com"])
    if (process.env.NODE_ENV !== "production") allowed.add(new URL(request.url).origin)
    if (origin && !allowed.has(origin)) return NextResponse.json({ success: false, message: "Origin not allowed" }, { status: 403 })
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return NextResponse.json({ success: false, message: "JSON required" }, { status: 415 })
    }
  }
  try {
    let identity: string
    const trustedHeader = process.env.API_TRUSTED_IP_HEADER
    if (trustedHeader) {
      if (!["x-real-ip", "cf-connecting-ip"].includes(trustedHeader)) throw new Error("Unsupported trusted proxy header")
      const ip = request.headers.get(trustedHeader)?.trim()
      if (!ip || !isIP(ip)) throw new Error("Missing trusted proxy identity")
      identity = `ip:${ip}`
    } else {
      // No arbitrary forwarded headers are trusted. Cookie fallback isolates
      // normal readers; it is not a substitute for gateway bot/IP limits.
      const jar = await cookies()
      let id = jar.get("as-scale-client")?.value
      if (!id || !/^[a-f0-9-]{36}$/.test(id)) {
        id = randomUUID()
        jar.set("as-scale-client", id, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 86400 })
      }
      identity = `session:${id}`
    }
    const client = createHash("sha256").update(identity).digest("hex")
    return rateResponse(`client:${key}:${client}`, limit)
  } catch {
    return NextResponse.json({ success: false, message: "Service temporarily unavailable" }, { status: 503 })
  }
  return null
}

export async function readJsonBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader()
  if (!reader) throw new Error("Missing body")
  const chunks: Uint8Array[] = []
  let size = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 16_384) { await reader.cancel(); throw new Error("Body too large") }
      chunks.push(value)
    }
  } finally { reader.releaseLock() }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"))
}
