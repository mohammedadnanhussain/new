// Server-only Google Calendar API access for the booking flow. Never import
// this from a client component — it reads service-account secrets.
import "server-only"
import { google } from "googleapis"
import type { BusyRange, SlotCandidate } from "@/lib/booking"

function getCalendarId(): string {
  const id = process.env.GOOGLE_CALENDAR_ID
  if (!id) throw new Error("GOOGLE_CALENDAR_ID is not set")
  return id
}

let cachedClient: ReturnType<typeof google.calendar> | null = null

// Auth is a real Google account (OAuth refresh token), not a bare service
// account: a bare service account cannot invite attendees / send calendar
// invites (Google returns "cannot invite attendees without Domain-Wide
// Delegation of Authority"), which this flow relies on as the customer's
// only confirmation. The refresh token was captured once via a local
// authorization script — see the implementation plan for how to regenerate
// it if it's ever revoked.
function getCalendarClient() {
  if (cachedClient) return cachedClient

  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET
  const refreshToken = process.env.GOOGLE_OAUTH_REFRESH_TOKEN
  if (!clientId) throw new Error("GOOGLE_OAUTH_CLIENT_ID is not set")
  if (!clientSecret) throw new Error("GOOGLE_OAUTH_CLIENT_SECRET is not set")
  if (!refreshToken) throw new Error("GOOGLE_OAUTH_REFRESH_TOKEN is not set")

  const auth = new google.auth.OAuth2(clientId, clientSecret)
  auth.setCredentials({ refresh_token: refreshToken })

  cachedClient = google.calendar({ version: "v3", auth })
  return cachedClient
}

/** Busy ranges on the shared calendar within [timeMin, timeMax). */
export async function getBusyRanges(timeMin: Date, timeMax: Date): Promise<BusyRange[]> {
  const calendar = getCalendarClient()
  const calendarId = getCalendarId()

  const res = await calendar.freebusy.query({
    requestBody: {
      timeMin: timeMin.toISOString(),
      timeMax: timeMax.toISOString(),
      items: [{ id: calendarId }],
    },
  })

  const busy = res.data.calendars?.[calendarId]?.busy ?? []
  return busy
    .filter((b): b is { start: string; end: string } => !!b.start && !!b.end)
    .map((b) => ({ start: b.start, end: b.end }))
}

/** True if the given [start, end) window overlaps any existing event. */
export async function isSlotFree(start: Date, end: Date): Promise<boolean> {
  const busy = await getBusyRanges(start, end)
  return busy.every((b) => !(start.getTime() < new Date(b.end).getTime() && end.getTime() > new Date(b.start).getTime()))
}

/** Creates the booking event and invites the customer (sendUpdates: "all"). */
export async function createBookingEvent({
  slot,
  name,
  email,
  phone,
  timeZone,
}: {
  slot: SlotCandidate & { endUtc: string }
  name: string
  email: string
  phone: string
  timeZone: string
}): Promise<{ eventId: string; htmlLink: string | null | undefined }> {
  const calendar = getCalendarClient()
  const calendarId = getCalendarId()

  const res = await calendar.events.insert({
    calendarId,
    sendUpdates: "all",
    requestBody: {
      summary: `AS Scale Call — ${name}`,
      description: `Booked via asscale.com/book-a-call\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCustomer timezone: ${timeZone}`,
      start: { dateTime: slot.startUtc },
      end: { dateTime: slot.endUtc },
      attendees: [{ email, displayName: name }],
    },
  })

  return { eventId: res.data.id!, htmlLink: res.data.htmlLink }
}
