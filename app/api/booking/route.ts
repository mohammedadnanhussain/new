import { NextResponse } from "next/server"
import { bookingDetailsSchema } from "@/lib/validations/booking"
import { SLOT_MINUTES } from "@/lib/booking"
import { isSlotFree, createBookingEvent } from "@/lib/google-calendar"

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request body" }, { status: 400 })
  }

  const parsed = bookingDetailsSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const { name, email, phone, timeZone, startUtc } = parsed.data

  const start = new Date(startUtc)
  if (start.getTime() <= Date.now()) {
    return NextResponse.json({ success: false, message: "That time has already passed" }, { status: 400 })
  }
  const end = new Date(start.getTime() + SLOT_MINUTES * 60 * 1000)

  try {
    // Re-check immediately before inserting to narrow the double-booking
    // race window — the Calendar API has no atomic check-and-insert, so this
    // is a best-effort guard, not a full guarantee. See implementation plan.
    const free = await isSlotFree(start, end)
    if (!free) {
      return NextResponse.json({ success: false, code: "SLOT_TAKEN" }, { status: 409 })
    }

    const event = await createBookingEvent({
      slot: { startUtc: start.toISOString(), endUtc: end.toISOString(), label: "" },
      name,
      email,
      phone,
      timeZone,
    })

    return NextResponse.json({ success: true, eventId: event.eventId }, { status: 200 })
  } catch (err) {
    console.error("Booking creation error:", err)
    return NextResponse.json({ success: false, message: "Failed to create booking" }, { status: 502 })
  }
}
