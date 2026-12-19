import { addDays, formatSlotTime, localDate, startOfLocalDay } from "@/lib/timezone"

export const BOOKING_HORIZON_DAYS = 90
export const SLOT_MINUTES = 15
export const SLOT_MS = SLOT_MINUTES * 60_000

export type BusyRange = { start: string; end: string }
export type SlotCandidate = { startUtc: string; label: string; showOffset?: boolean }

export function getBookingWindow(now: Date, timeZone: string) {
  const today = localDate(now, timeZone)
  return { today, lastDate: addDays(today, BOOKING_HORIZON_DAYS) }
}

export function getZonedDayRangeUtc(date: string, timeZone: string) {
  return {
    dayStartUtc: startOfLocalDay(date, timeZone),
    dayEndUtc: startOfLocalDay(addDays(date, 1), timeZone),
  }
}

export function moveMonth(month: string, months: number): string {
  const date = new Date(`${month}-01T00:00:00Z`)
  date.setUTCMonth(date.getUTCMonth() + months)
  return date.toISOString().slice(0, 7)
}

export function isBookableSlot(start: Date, timeZone: string, now: Date): boolean {
  const date = localDate(start, timeZone)
  const { today, lastDate } = getBookingWindow(now, timeZone)
  const { dayStartUtc, dayEndUtc } = getZonedDayRangeUtc(date, timeZone)
  const startMs = start.getTime()
  return startMs > now.getTime() && date >= today && date <= lastDate &&
    (startMs - dayStartUtc.getTime()) % SLOT_MS === 0 && startMs + SLOT_MS <= dayEndUtc.getTime()
}

function* availableStarts({ dayStartUtc, dayEndUtc, busy, now }: {
  dayStartUtc: Date; dayEndUtc: Date; busy: BusyRange[]; now: Date
}) {
  const busyRanges = busy.map(({ start, end }) => [Date.parse(start), Date.parse(end)])
  for (let start = dayStartUtc.getTime(); start + SLOT_MS <= dayEndUtc.getTime(); start += SLOT_MS) {
    if (start <= now.getTime()) continue
    if (busyRanges.some(([busyStart, busyEnd]) => start < busyEnd && start + SLOT_MS > busyStart)) continue
    yield new Date(start).toISOString()
  }
}

export function getAvailableDates(firstDate: string, lastDate: string, timeZone: string, busy: BusyRange[], now: Date) {
  const openDates: string[] = []
  for (let date = firstDate; date <= lastDate; date = addDays(date, 1)) {
    const starts = availableStarts({ ...getZonedDayRangeUtc(date, timeZone), busy, now })
    if (!starts.next().done) openDates.push(date)
  }
  return openDates
}

export function generateAvailableSlots({ dayStartUtc, dayEndUtc, timeZone, busy, now = new Date() }: {
  dayStartUtc: Date; dayEndUtc: Date; timeZone: string; busy: BusyRange[]; now?: Date
}): SlotCandidate[] {
  const repeatedHours = dayEndUtc.getTime() - dayStartUtc.getTime() > 86_400_000
  return Array.from(availableStarts({ dayStartUtc, dayEndUtc, busy, now }), startUtc => ({
    startUtc,
    label: formatSlotTime(startUtc, timeZone, true, repeatedHours),
    ...(repeatedHours && { showOffset: true }),
  }))
}
