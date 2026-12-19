import { guardApi, guardAction, readJsonBody } from "@/lib/api-security"
import { NextResponse } from "next/server"
import { Resend } from "resend"
import { contactAuditSchema, contactFormSchema } from "@/lib/validations/contact"

const resend = new Resend(process.env.RESEND_API_KEY)

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]!)
}

export async function POST(request: Request) {
  const rejected = await guardApi(request, "contact", 10)
  if (rejected) return rejected
  let body: unknown
  try {
    body = await readJsonBody(request)
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request body" }, { status: 400 })
  }

  const isAudit = typeof body === "object" && body !== null && "fullName" in body
  const parsed = isAudit ? contactAuditSchema.safeParse(body) : contactFormSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const limited = guardAction("contact", 60)
  if (limited) return limited
  const values = parsed.data
  const { email, phone } = values
  const details = "fullName" in values
    ? [["Full Name",values.fullName],["Organization / Practice",values.organization || "-"],["Email",email],["Phone",phone || "-"],["Architectural Challenges",values.challenges.join("; ")],["Custom Requirements",values.scope || "-"]]
    : [["First Name",values.firstName],["Last Name",values.lastName],["Email",email],["Phone",phone || "-"],["Message",values.message]]

  try {
    const { data, error } = await resend.emails.send({
      from: `AS Scale Contact Form <${process.env.CONTACT_FROM_EMAIL}>`,
      to: [process.env.CONTACT_TO_EMAIL!],
      replyTo: email,
      subject: "New Contact Form Submission - AS Scale",
      html: `<table>${details.map(([label,value])=>`<tr><td><strong>${label}</strong></td><td>${escapeHtml(value)}</td></tr>`).join("")}</table>`,
    })

    if (error) {
      return NextResponse.json({ success: false, message: "Failed to send message" }, { status: 502 })
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 })
  } catch {
    return NextResponse.json({ success: false, message: "Unexpected server error" }, { status: 500 })
  }
}
