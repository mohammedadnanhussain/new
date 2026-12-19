import "server-only"
import { google } from "googleapis"
import type { BusyRange, SlotCandidate } from "@/lib/booking"

function getCalendarId(): string {
  const id = process.env.GOOGLE_CALENDAR_ID
  if (!id) throw new Error("GOOGLE_CALENDAR_ID is not set")
  return id
}

let cachedClient: ReturnType<typeof google.calendar> | null = null

// The calendar owner's OAuth credentials allow bookings to invite attendees.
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
  }, { timeout: 10_000 })

  const calendars = res.data.calendars ?? {}
  const entries = Object.values(calendars)
  const result = calendars[calendarId] ?? (entries.length === 1 ? entries[0] : undefined)
  if (!result || result.errors?.length) {
    throw Object.assign(new Error("Calendar free/busy response unavailable"), { code: result?.errors?.[0].reason ?? "FREEBUSY_MISSING_CALENDAR" })
  }

  return (result.busy ?? []).map(({ start, end }) => {
    if (!start || !end || !(Date.parse(start) < Date.parse(end))) throw new Error("Invalid calendar busy range")
    return { start, end }
  })
}

export function logCalendarError(message: string, error: unknown) {
  const failure = error as { code?: unknown; message?: unknown; response?: { status?: unknown } } | null
  const code = failure?.code
  const status = failure?.response?.status
  const reason = failure?.message === "invalid_grant"
    ? "invalid_grant (reauthorize the booking calendar)"
    : typeof code === "string" && /^[a-zA-Z0-9_]+$/.test(code) ? code : undefined
  console.error(message, { status: typeof status === "number" ? status : undefined, reason })
}

/** True if the given [start, end) window overlaps any existing event. */
export async function isSlotFree(start: Date, end: Date): Promise<boolean> {
  const busy = await getBusyRanges(start, end)
  return busy.every((b) => !(start.getTime() < new Date(b.end).getTime() && end.getTime() > new Date(b.start).getTime()))
}

/** Creates the booking event and invites the customer (sendUpdates: "all"). */
export async function createBookingEvent({
  eventId,
  slot,
  name,
  email,
  phone,
  timeZone,
}: {
  eventId: string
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
      id: eventId,
      summary: `AS Scale Call — ${name}`,
      description: "Booked via asscale.com/book-a-call",
      extendedProperties: { private: { bookingPhone: phone, bookingTimeZone: timeZone } },
      start: { dateTime: slot.startUtc },
      end: { dateTime: slot.endUtc },
      attendees: [{ email, displayName: name }],
    },
  }, { timeout: 10_000, retry: false })

  if (!res.data.id) throw new Error("Calendar event ID missing")
  return { eventId: res.data.id, htmlLink: res.data.htmlLink }
}
