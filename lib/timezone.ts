// Timezone utilities for the booking flow. Uses native Intl APIs only — no
// date-fns-tz dependency. date-fns (already a dependency) stays limited to
// pure calendar-arithmetic/display formatting elsewhere in the app; all
// actual timezone conversion for booking lives here.

const FALLBACK_TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Moscow",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Dhaka",
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland",
]

/** Best-effort detection of the visitor's IANA timezone. Client-side only. */
export function detectTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
  } catch {
    return "UTC"
  }
}

/** Full list of IANA timezones for the picker, with a small fallback for older browsers. */
export function listTimezones(): string[] {
  try {
    // @ts-expect-error -- supportedValuesOf isn't in older TS lib.d.ts targets yet
    if (typeof Intl.supportedValuesOf === "function") {
      // @ts-expect-error -- see above
      const zones = Intl.supportedValuesOf("timeZone") as string[]
      if (zones?.length) return zones
    }
  } catch {
    // fall through to the static list
  }
  return FALLBACK_TIMEZONES
}

/** Returns a zone's current UTC offset in minutes (e.g. IST -> 330). */
function getTimezoneOffsetMinutes(date: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
  const parts = dtf.formatToParts(date)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  // Treat the zone-local wall-clock reading as if it were UTC, then diff
  // against the true UTC instant to recover the zone's offset.
  const asUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
    get("second"),
  )
  return (asUtc - date.getTime()) / 60000
}

/**
 * Converts a wall-clock date + time (as typed/selected by the customer in
 * their own timezone) into the equivalent UTC instant.
 */
export function zonedTimeToUtc(dateStr: string, timeStr: string, timeZone: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number)
  const [hour, minute] = timeStr.split(":").map(Number)
  // First guess: treat the wall-clock reading as UTC, then correct by the
  // zone's offset at that instant (a second pass handles the rare case where
  // the offset itself changes across a DST boundary within the correction).
  const naiveUtc = Date.UTC(year, month - 1, day, hour, minute, 0)
  const offset1 = getTimezoneOffsetMinutes(new Date(naiveUtc), timeZone)
  const corrected = naiveUtc - offset1 * 60000
  const offset2 = getTimezoneOffsetMinutes(new Date(corrected), timeZone)
  if (offset2 !== offset1) {
    return new Date(naiveUtc - offset2 * 60000)
  }
  return new Date(corrected)
}

export type ZonedParts = {
  date: string // YYYY-MM-DD
  time: string // HH:mm (24h)
  label: string // e.g. "9:00 AM"
}

/** Renders a UTC instant as wall-clock date/time in the given timezone. */
export function utcToZonedParts(date: Date, timeZone: string): ZonedParts {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
  const parts = dtf.formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  const label = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date)
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    time: `${get("hour")}:${get("minute")}`,
    label,
  }
}
