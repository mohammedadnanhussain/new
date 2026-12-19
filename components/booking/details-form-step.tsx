"use client"

import { useEffect, useRef, useState } from "react"
import type { UseFormReturn } from "react-hook-form"
import type { BookingContactValues } from "@/lib/validations/booking"

type Props = {
  form: UseFormReturn<BookingContactValues>
  startUtc: string
  timeZone: string
  when: string
  onBack: () => void
  onSuccess: () => void
  onSlotTaken: () => void
}

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", maxLength: 120 },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", maxLength: 254, hint: "We’ll send your calendar invite here." },
  { name: "phone", label: "Phone or WhatsApp number", type: "tel", autoComplete: "tel", maxLength: 40, hint: "Include your international country code, such as +91 or +1." },
] as const

export function DetailsFormStep({ form, startUtc, timeZone, when, onBack, onSuccess, onSlotTaken }: Props) {
  const title = useRef<HTMLHeadingElement>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = form
  const [serverError, setServerError] = useState("")

  useEffect(() => { title.current?.focus() }, [])

  const onSubmit = handleSubmit(async values => {
    setServerError("")
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, timeZone, startUtc }),
      })

      if (response.status === 409) {
        onSlotTaken()
        return
      }

      const result = await response.json()
      if (response.ok && result.success) onSuccess()
      else setServerError(result.message ?? "Could not confirm the booking. Please try again.")
    } catch {
      setServerError("Connection error. Please try again.")
    }
  })

  return <form className="booking-details" onSubmit={onSubmit} method="post" noValidate aria-labelledby="booking-details-title">
    <h4 id="booking-details-title" ref={title} tabIndex={-1}>Your details</h4>
    <div className="booking-details-summary">
      <p>{when}</p>
      <button type="button" onClick={onBack} disabled={isSubmitting}>Change time</button>
    </div>
    {fields.map(field => {
      const id = `booking-${field.name}`
      const hint = "hint" in field ? field.hint : undefined
      const error = errors[field.name]?.message
      const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ")
      return <div className="booking-details-field" key={field.name}>
        <label htmlFor={id}>{field.label} <span aria-hidden="true">*</span></label>
        <input id={id} type={field.type} autoComplete={field.autoComplete} maxLength={field.maxLength}
          required readOnly={isSubmitting} aria-invalid={!!error} aria-describedby={describedBy || undefined} {...register(field.name)} />
        {hint && <p id={`${id}-hint`}>{hint}</p>}
        {error && <p id={`${id}-error`} className="booking-details-error" role="alert">{error}</p>}
      </div>
    })}
    <button className="booking-confirm" type="submit" disabled={isSubmitting}>{isSubmitting ? "Confirming…" : "Confirm booking"}</button>
    {serverError && <p className="booking-details-error" role="alert">{serverError}</p>}
  </form>
}
