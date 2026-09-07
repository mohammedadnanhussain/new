"use client"

import { ArrowLeft, Loader2 } from "lucide-react"
import type { SlotCandidate } from "@/lib/booking"

type Props = {
  date: string
  loading: boolean
  error: string | null
  slots: SlotCandidate[] | null
  conflictNotice: string | null
  onSelect: (slot: SlotCandidate) => void
  onBack: () => void
}

export function SlotPickerStep({ date, loading, error, slots, conflictNotice, onSelect, onBack }: Props) {
  const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{formattedDate}</h3>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" /> Change date
        </button>
      </div>

      {conflictNotice && (
        <p className="text-sm text-amber-400 rounded-lg border border-amber-400/20 bg-amber-400/5 px-4 py-3">
          {conflictNotice}
        </p>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-2 py-12 text-slate-400">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading available times...
        </div>
      )}

      {!loading && error && (
        <p className="text-sm text-red-400 text-center py-8">{error}</p>
      )}

      {!loading && !error && slots && slots.length === 0 && (
        <p className="text-sm text-slate-400 text-center py-8">
          No times available this day. Please choose another date.
        </p>
      )}

      {!loading && !error && slots && slots.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[360px] overflow-y-auto pr-1">
          {slots.map((slot) => (
            <button
              key={slot.startUtc}
              type="button"
              onClick={() => onSelect(slot)}
              className="min-h-[44px] px-2 py-2.5 rounded-lg text-sm font-medium text-white border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all duration-150"
              style={{ backgroundColor: "#16181D" }}
            >
              {slot.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
