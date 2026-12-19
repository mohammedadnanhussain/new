"use client"

import { CheckCircle2 } from "lucide-react"

type Props = {
  date: string
  slotLabel: string
  onReset: () => void
}

export function ConfirmationStep({ date, slotLabel, onReset }: Props) {
  const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="booking-confirmation text-center py-6 space-y-4" role="status">
      <div className="mx-auto w-14 h-14 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
        <CheckCircle2 className="w-7 h-7 text-emerald-400" />
      </div>
      <h3 className="text-lg font-bold text-zinc-900">You&apos;re booked!</h3>
      <p className="text-zinc-600 max-w-sm mx-auto">
        Your call is confirmed for {formattedDate} at {slotLabel}. A Google Calendar invite is on
        its way to your email — accept it to add the call to your own calendar.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md font-medium text-zinc-900 border border-zinc-200 hover:bg-zinc-50 transition-colors"
      >
        Book another call
      </button>
    </div>
  )
}
