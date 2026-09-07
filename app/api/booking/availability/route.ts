import { NextResponse } from "next/server"
import { availabilityQuerySchema } from "@/lib/validations/booking"
import { getZonedDayRangeUtc, generateAvailableSlots, BOOKING_HORIZON_DAYS } from "@/lib/booking"
import { getBusyRanges } from "@/lib/google-calendar"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const parsed = availabilityQuerySchema.safeParse({
    date: searchParams.get("date"),
    timeZone: searchParams.get("timeZone"),
  })

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const { date, timeZone } = parsed.data

  let dayStartUtc: Date
  let dayEndUtc: Date
  try {
    ;({ dayStartUtc, dayEndUtc } = getZonedDayRangeUtc(date, timeZone))
  } catch {
    return NextResponse.json({ success: false, message: "Invalid date or timezone" }, { status: 400 })
  }

  const horizonEnd = new Date(Date.now() + BOOKING_HORIZON_DAYS * 24 * 60 * 60 * 1000)
  if (dayStartUtc > horizonEnd) {
    return NextResponse.json({ success: true, slots: [] }, { status: 200 })
  }

  try {
    const busy = await getBusyRanges(dayStartUtc, dayEndUtc)
    const slots = generateAvailableSlots({ dayStartUtc, dayEndUtc, timeZone, busy })
    return NextResponse.json({ success: true, slots }, { status: 200 })
  } catch (err) {
    console.error("Booking availability error:", err)
    return NextResponse.json({ success: false, message: "Failed to load availability" }, { status: 502 })
  }
}
