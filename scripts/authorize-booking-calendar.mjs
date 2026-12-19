import { randomBytes } from "node:crypto"
import { readFileSync, writeFileSync } from "node:fs"
import { createServer } from "node:http"
import { once } from "node:events"
import { parseEnv } from "node:util"
import { google } from "googleapis"

const envFile = new URL("../.env.local", import.meta.url)
const scopes = [
  "https://www.googleapis.com/auth/calendar.events.freebusy",
  "https://www.googleapis.com/auth/calendar.events",
]

async function verifyCalendar(auth, calendarId) {
  const calendar = google.calendar({ version: "v3", auth })
  const now = Date.now()
  const { data } = await calendar.freebusy.query({ requestBody: {
    timeMin: new Date(now).toISOString(),
    timeMax: new Date(now + 86_400_000).toISOString(),
    items: [{ id: calendarId }],
  } }, { timeout: 15_000 })
  const calendars = data.calendars ?? {}
  const entries = Object.values(calendars)
  const result = calendars[calendarId] ?? (entries.length === 1 ? entries[0] : undefined)
  if (!result || result.errors?.length) {
    const reason = result?.errors?.[0].reason
    const detail = reason && /^[a-zA-Z0-9_]+$/.test(reason) ? reason : "calendar missing from response"
    throw new Error(`Google Calendar free/busy check failed (${detail}). Check GOOGLE_CALENDAR_ID and sign in as the calendar owner.`)
  }

  const { data: { accessRole } } = await calendar.events.list({ calendarId, fields: "accessRole", maxResults: 1 }, { timeout: 15_000 })
  if (accessRole !== "owner" && accessRole !== "writer") {
    throw new Error("The authorized Google account does not have permission to create events on the booking calendar.")
  }
}

async function authorize(clientId, clientSecret, calendarId, saveToken) {
  const state = randomBytes(32).toString("hex")
  const server = createServer()
  server.listen(0, "127.0.0.1")
  await once(server, "listening")
  const localUrl = `http://127.0.0.1:${server.address().port}`
  const redirectUri = `${localUrl}/callback`
  const auth = new google.auth.OAuth2(clientId, clientSecret, redirectUri)

  try {
    const { codeVerifier, codeChallenge } = await auth.generateCodeVerifierAsync()
    const consentUrl = auth.generateAuthUrl({
      access_type: "offline",
      prompt: "select_account consent",
      scope: scopes,
      state,
      code_challenge: codeChallenge,
      code_challenge_method: "S256",
    })

    const code = await new Promise((resolve, reject) => {
      const expiration = setTimeout(() => reject(new Error("Authorization timed out. Run the helper again.")), 600_000)
      let accepted = false
      server.on("request", (request, response) => {
        response.setHeader("Cache-Control", "no-store")
        response.setHeader("Referrer-Policy", "no-referrer")
        const url = new URL(request.url, localUrl)
        if (request.method !== "GET") return response.writeHead(405).end()
        if (url.pathname === "/") return response.writeHead(302, { Location: consentUrl }).end()
        if (url.pathname !== "/callback") return response.writeHead(404).end()
        response.setHeader("Content-Type", "text/plain; charset=utf-8")

        if (accepted || url.searchParams.get("state") !== state) {
          return response.writeHead(400).end("This authorization request is invalid or already used.")
        }

        accepted = true
        clearTimeout(expiration)
        const code = url.searchParams.get("code")
        if (!code) {
          response.writeHead(400).end("Google Calendar access was not granted.")
          reject(new Error("Google Calendar access was not granted."))
          return
        }

        response.end("Authorization received. Check the terminal for the Calendar connection result.")
        resolve(code)
      })
      console.log(`Open ${localUrl} in your browser and sign in as the AS Scale booking calendar owner.`)
    })

    const { tokens } = await auth.getToken({ code, codeVerifier })
    if (!tokens.refresh_token) throw new Error("Google did not return an offline refresh token.")
    auth.setCredentials({ refresh_token: tokens.refresh_token })
    await verifyCalendar(auth, calendarId)
    saveToken(tokens.refresh_token)
  } finally {
    server.close()
  }
}

async function main() {
  const settings = parseEnv(readFileSync(envFile, "utf8"))
  const { GOOGLE_OAUTH_CLIENT_ID: clientId, GOOGLE_OAUTH_CLIENT_SECRET: clientSecret, GOOGLE_CALENDAR_ID: calendarId } = settings
  if (!clientId || !clientSecret || !calendarId) {
    throw new Error("Set GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, and GOOGLE_CALENDAR_ID in .env.local first.")
  }

  if (process.argv.includes("--check")) {
    if (!settings.GOOGLE_OAUTH_REFRESH_TOKEN) throw new Error("No GOOGLE_OAUTH_REFRESH_TOKEN in .env.local.")
    const auth = new google.auth.OAuth2(clientId, clientSecret)
    auth.setCredentials({ refresh_token: settings.GOOGLE_OAUTH_REFRESH_TOKEN })
    await verifyCalendar(auth, calendarId)
    console.log("Google Calendar availability is connected.")
    return
  }

  await authorize(clientId, clientSecret, calendarId, token => {
    if (!/^[\w./~+\-=]+$/.test(token)) throw new Error("Google returned an unexpected token format.")
    const existing = readFileSync(envFile, "utf8")
    const eol = existing.includes("\r\n") ? "\r\n" : "\n"
    const tokenLine = `GOOGLE_OAUTH_REFRESH_TOKEN=${token}`
    const pattern = /^[\t ]*(?:export[\t ]+)?GOOGLE_OAUTH_REFRESH_TOKEN[\t ]*=[^\r\n]*/gm
    const matches = existing.match(pattern)?.length ?? 0
    const updated = matches ? existing.replace(pattern, () => tokenLine) : `${existing.trimEnd()}${eol}${tokenLine}${eol}`
    writeFileSync(envFile, updated)
  })
  console.log("Google Calendar availability and write access verified. Refresh token saved in .env.local.")
}

main().catch(error => {
  const responseCode = error.response?.data?.error
  if (responseCode === "invalid_grant" || error.message === "invalid_grant") {
    console.error("Google rejected the authorization (invalid_grant). Run npm run booking:authorize to reconnect.")
  } else if (error.response) {
    console.error(`Google Calendar request failed (HTTP ${error.response.status}). Check the Calendar API, OAuth client, and calendar access.`)
  } else if (error.code === "ENOENT") {
    console.error("Create .env.local and add the Google Calendar settings from .env.example.")
  } else if (error.code) {
    console.error(`Calendar setup failed (${error.code}). Check the local environment and network connection.`)
  } else {
    console.error(error.message)
  }
  process.exitCode = 1
})
