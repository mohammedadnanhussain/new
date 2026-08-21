import { NextResponse } from "next/server"
import { Resend } from "resend"
import { contactFormSchema } from "@/lib/validations/contact"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request body" }, { status: 400 })
  }

  const parsed = contactFormSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const { firstName, lastName, email, phone, message } = parsed.data

  try {
    const { data, error } = await resend.emails.send({
      from: `AS Scale Contact Form <${process.env.CONTACT_FROM_EMAIL}>`,
      to: [process.env.CONTACT_TO_EMAIL!],
      replyTo: email,
      subject: "New Contact Form Submission - AS Scale",
      html: `
        <table>
          <tr><td><strong>First Name</strong></td><td>${firstName}</td></tr>
          <tr><td><strong>Last Name</strong></td><td>${lastName}</td></tr>
          <tr><td><strong>Email</strong></td><td>${email}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${phone || "-"}</td></tr>
          <tr><td><strong>Message</strong></td><td>${message}</td></tr>
        </table>
      `,
    })

    if (error) {
      return NextResponse.json({ success: false, message: "Failed to send message" }, { status: 502 })
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 })
  } catch {
    return NextResponse.json({ success: false, message: "Unexpected server error" }, { status: 500 })
  }
}
