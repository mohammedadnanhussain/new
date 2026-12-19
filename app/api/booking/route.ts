import { guardApi, guardAction, readJsonBody } from "@/lib/api-security"
import { reserveSlot, releaseReservation } from "@/lib/api-state"
import { NextResponse } from "next/server"
import { Resend } from "resend"
import { bookingDetailsSchema } from "@/lib/validations/booking"
import { SLOT_MS, isBookableSlot } from "@/lib/booking"
import { isSlotFree, createBookingEvent, logCalendarError } from "@/lib/google-calendar"

const resend = new Resend(process.env.RESEND_API_KEY)

const slotTaken = () => NextResponse.json({ success: false, code: "SLOT_TAKEN" }, { status: 409 })

// Google Calendar doesn't email the organizer for their own event — only
// invited attendees get a notification. Without this, a booking landing on
// the calendar is easy to miss, so we send a direct heads-up the same way
// the contact form already does. Best-effort: never lets a failure here
// change the booking's success response, since the calendar event (the
// thing that actually matters) is already created by the time this runs.
async function notifyOwner({
  name,
  email,
  phone,
  timeZone,
  start,
  eventLink,
}: {
  name: string
  email: string
  phone: string
  timeZone: string
  start: Date
  eventLink: string | null | undefined
}) {
  const when = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(start)

  try {
    const { error } = await resend.emails.send({
      from: `AS Scale Booking <${process.env.CONTACT_FROM_EMAIL}>`,
      to: [process.env.CONTACT_TO_EMAIL!],
      replyTo: email,
      subject: `New booking: ${name} — ${when}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone or WhatsApp: ${phone}`,
        `When: ${when} (${timeZone})`,
        ...(eventLink ? [`Calendar: ${eventLink}`] : []),
      ].join("\n"),
    })
    if (error) console.error("Booking owner-notification email failed")
  } catch {
    console.error("Booking owner-notification email failed")
  }
}

export async function POST(request: Request) {
  const rejected = await guardApi(request, "booking", 10)
  if (rejected) return rejected
  let body: unknown
  try {
    body = await readJsonBody(request)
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
  const startMs = start.getTime()
  const now = new Date()
  if (startMs <= now.getTime()) return slotTaken()
  if (!isBookableSlot(start, timeZone, now)) {
    return NextResponse.json({ success: false, message: "Choose an available time within the booking window" }, { status: 400 })
  }
  const end = new Date(startMs + SLOT_MS)

  const limited = guardAction("booking", 30)
  if (limited) return limited
  let reservation: string | null = null
  let creationStarted = false

  try {
    reservation = reserveSlot(start, end)
    if (!reservation) return slotTaken()
    const free = await isSlotFree(start, end)
    if (!free || startMs <= Date.now()) return slotTaken()

    creationStarted = true
    const event = await createBookingEvent({
      eventId: reservation,
      slot: { startUtc: start.toISOString(), endUtc: end.toISOString(), label: "" },
      name,
      email,
      phone,
      timeZone,
    })

    releaseReservation(reservation)
    reservation = null
    await notifyOwner({ name, email, phone, timeZone, start, eventLink: event.htmlLink })

    return NextResponse.json({ success: true, eventId: event.eventId }, { status: 200 })
  } catch (err) {
    logCalendarError("Booking creation failed", err)
    return NextResponse.json({ success: false, message: "Failed to create booking" }, { status: 502 })
  } finally {
    // An interrupted insert may still succeed at Google. Keep only its slot
    // reserved rather than expiring a global lock and risking a double booking.
    if (reservation && !creationStarted) releaseReservation(reservation)
  }
}
