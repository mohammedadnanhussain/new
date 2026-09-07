import { zonedTimeToUtc } from "@/lib/timezone"

// How far ahead the date picker allows booking. 24/7 availability makes
// "forever" meaningless for a date picker UI — 30 days matches common
// scheduling-tool defaults (Calendly's default window is also 30/60 days).
export const BOOKING_HORIZON_DAYS = 30

// No business-hours window (availability is 24/7) — only real calendar
// conflicts and past times ever block a slot. Slots are back-to-back with no
// buffer between bookings.
export const SLOT_MINUTES = 15

export type BusyRange = { start: string; end: string }

export type SlotCandidate = {
  /** UTC instant, ISO 8601 — what gets submitted back to the booking endpoint. */
  startUtc: string
  /** Human-readable time in the customer's timezone, e.g. "9:00 AM". */
  label: string
}

/**
 * Computes the UTC instant range covering one full calendar day in a given
 * timezone (local midnight -> next local midnight, expressed as UTC).
 */
export function getZonedDayRangeUtc(dateStr: string, timeZone: string) {
  const dayStartUtc = zonedTimeToUtc(dateStr, "00:00", timeZone)
  const dayEndUtc = new Date(dayStartUtc.getTime() + 24 * 60 * 60 * 1000)
  return { dayStartUtc, dayEndUtc }
}

/**
 * Generates every open 15-minute slot for one calendar day in the customer's
 * timezone: all day/night, minus busy ranges from the calendar and minus any
 * slot at or before "now".
 */
export function generateAvailableSlots({
  dayStartUtc,
  dayEndUtc,
  timeZone,
  busy,
  now = new Date(),
}: {
  dayStartUtc: Date
  dayEndUtc: Date
  timeZone: string
  busy: BusyRange[]
  now?: Date
}): SlotCandidate[] {
  const busyRanges = busy.map((b) => ({ start: new Date(b.start).getTime(), end: new Date(b.end).getTime() }))
  const slotMs = SLOT_MINUTES * 60 * 1000
  const slots: SlotCandidate[] = []

  for (let t = dayStartUtc.getTime(); t < dayEndUtc.getTime(); t += slotMs) {
    const slotStart = t
    const slotEnd = t + slotMs

    if (slotStart <= now.getTime()) continue

    const overlapsBusy = busyRanges.some((b) => slotStart < b.end && slotEnd > b.start)
    if (overlapsBusy) continue

    const slotDate = new Date(slotStart)
    const label = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(slotDate)

    slots.push({ startUtc: slotDate.toISOString(), label })
  }

  return slots
}
