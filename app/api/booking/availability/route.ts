import { guardApi } from "@/lib/api-security"
import { getReservedRanges } from "@/lib/api-state"
import { NextResponse } from "next/server"
import { availabilityQuerySchema } from "@/lib/validations/booking"
import { getAvailableDates, getBookingWindow, getZonedDayRangeUtc, generateAvailableSlots, moveMonth } from "@/lib/booking"
import { getBusyRanges, logCalendarError } from "@/lib/google-calendar"
import { addDays, startOfLocalDay } from "@/lib/timezone"

export async function GET(request: Request) {
  const rejected = await guardApi(request, "availability", 120)
  if (rejected) return rejected
  const { searchParams } = new URL(request.url)
  const parsed = availabilityQuerySchema.safeParse({
    date: searchParams.get("date") ?? undefined,
    month: searchParams.get("month") ?? undefined,
    timeZone: searchParams.get("timeZone"),
  })
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: "Supply a valid date or month and time zone" }, { status: 400 })
  }

  const { date, month, timeZone } = parsed.data
  const now = new Date()
  const { today, lastDate } = getBookingWindow(now, timeZone)

  try {
    if (month) {
      if (month < today.slice(0, 7) || month > lastDate.slice(0, 7)) {
        return NextResponse.json({ success: true, openDates: [] })
      }

      const firstDate = month === today.slice(0, 7) ? today : `${month}-01`
      const finalDate = month === lastDate.slice(0, 7) ? lastDate : addDays(`${moveMonth(month, 1)}-01`, -1)
      const rangeStart = startOfLocalDay(firstDate, timeZone)
      const rangeEnd = startOfLocalDay(addDays(finalDate, 1), timeZone)
      const busy = [...await getBusyRanges(rangeStart, rangeEnd), ...getReservedRanges(rangeStart, rangeEnd)]
      const openDates = getAvailableDates(firstDate, finalDate, timeZone, busy, new Date())
      return NextResponse.json({ success: true, openDates })
    }

    if (!date || date < today || date > lastDate) return NextResponse.json({ success: true, slots: [] })
    const range = getZonedDayRangeUtc(date, timeZone)
    if (range.dayStartUtc >= range.dayEndUtc) return NextResponse.json({ success: true, slots: [] })

    const busy = [...await getBusyRanges(range.dayStartUtc, range.dayEndUtc), ...getReservedRanges(range.dayStartUtc, range.dayEndUtc)]
    const slots = generateAvailableSlots({ ...range, timeZone, busy })
    return NextResponse.json({ success: true, slots })
  } catch (error) {
    logCalendarError("Booking availability failed", error)
    return NextResponse.json({ success: false, message: "Failed to load availability" }, { status: 502 })
  }
}
