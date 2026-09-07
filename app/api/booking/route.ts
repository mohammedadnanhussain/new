import { NextResponse } from "next/server"
import { Resend } from "resend"
import { bookingDetailsSchema } from "@/lib/validations/booking"
import { SLOT_MINUTES } from "@/lib/booking"
import { isSlotFree, createBookingEvent } from "@/lib/google-calendar"

const resend = new Resend(process.env.RESEND_API_KEY)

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
      html: `
        <table>
          <tr><td><strong>Name</strong></td><td>${name}</td></tr>
          <tr><td><strong>Email</strong></td><td>${email}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${phone}</td></tr>
          <tr><td><strong>When</strong></td><td>${when} (${timeZone})</td></tr>
          ${eventLink ? `<tr><td><strong>Calendar</strong></td><td><a href="${eventLink}">${eventLink}</a></td></tr>` : ""}
        </table>
      `,
    })
    if (error) console.error("Booking owner-notification email failed:", error)
  } catch (err) {
    console.error("Booking owner-notification email error:", err)
  }
}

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

    await notifyOwner({ name, email, phone, timeZone, start, eventLink: event.htmlLink })

    return NextResponse.json({ success: true, eventId: event.eventId }, { status: 200 })
  } catch (err) {
    console.error("Booking creation error:", err)
    return NextResponse.json({ success: false, message: "Failed to create booking" }, { status: 502 })
  }
}
