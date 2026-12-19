import { Temporal } from "@js-temporal/polyfill"

export function detectTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
}

export function isTimeZone(value: string): boolean {
  if (!/^[a-z][a-z0-9_+/-]*$/i.test(value)) return false
  try {
    new Intl.DateTimeFormat("en", { timeZone: value })
    return true
  } catch {
    return false
  }
}

export function localDate(instant: Date, timeZone: string): string {
  return Temporal.Instant.fromEpochMilliseconds(instant.getTime())
    .toZonedDateTimeISO(timeZone).toPlainDate().toString()
}

export function addDays(date: string, days: number): string {
  return Temporal.PlainDate.from(date).add({ days }).toString()
}

export function startOfLocalDay(date: string, timeZone: string): Date {
  const start = Temporal.PlainDate.from(date).toZonedDateTime(timeZone)
  return new Date(start.epochMilliseconds)
}

export function offsetOnDate(date: string, timeZone: string): string {
  return Temporal.PlainDate.from(date)
    .toPlainDateTime({ hour: 12 }).toZonedDateTime(timeZone).offset
}

export function formatSlotTime(startUtc: string, timeZone: string, hour12: boolean, includeOffset = false): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: hour12 ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: hour12 ? "h12" : "h23",
    timeZoneName: includeOffset ? "shortOffset" : undefined,
  }).format(new Date(startUtc))
}
