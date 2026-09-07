"use client"

import { Calendar } from "@/components/ui/calendar"
import { listTimezones } from "@/lib/timezone"
import { BOOKING_HORIZON_DAYS } from "@/lib/booking"
import { ArrowRight } from "lucide-react"

const timezones = listTimezones()

type Props = {
  date: string | null
  onDateChange: (date: string) => void
  timeZone: string
  onTimezoneChange: (timeZone: string) => void
  onContinue: () => void
}

function toDateKey(d: Date) {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function DateTimezoneStep({ date, onDateChange, timeZone, onTimezoneChange, onContinue }: Props) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const horizonEnd = new Date(today.getTime() + BOOKING_HORIZON_DAYS * 24 * 60 * 60 * 1000)

  const selectedDate = date ? new Date(`${date}T00:00:00`) : undefined

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Your timezone</label>
        <select
          value={timeZone}
          onChange={(e) => onTimezoneChange(e.target.value)}
          className="w-full px-4 py-3.5 rounded-xl text-base text-white outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
          style={{ backgroundColor: "#16181D" }}
        >
          {timezones.map((tz) => (
            <option key={tz} value={tz}>
              {tz.replace(/_/g, " ")}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Pick a date</label>
        <div
          className="rounded-xl p-2 sm:p-4 border border-white/10 inline-block w-full sm:w-auto"
          style={{
            backgroundColor: "#16181D",
            // Re-skin the shadcn calendar's oklch design tokens (an unused
            // green --primary elsewhere in the app) to the site's actual
            // white/hex card language, scoped to this wrapper only.
            ["--primary" as string]: "#ffffff",
            ["--primary-foreground" as string]: "#000000",
            ["--accent" as string]: "rgba(255,255,255,0.08)",
            ["--accent-foreground" as string]: "#ffffff",
            ["--border" as string]: "rgba(255,255,255,0.12)",
            ["--background" as string]: "#16181D",
            ["--muted-foreground" as string]: "#71717a",
          }}
        >
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(d) => d && onDateChange(toDateKey(d))}
            disabled={{ before: today, after: horizonEnd }}
            className="w-full"
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Bookable up to {BOOKING_HORIZON_DAYS} days ahead.
        </p>
      </div>

      <button
        type="button"
        onClick={onContinue}
        disabled={!date}
        className="w-full py-4 px-8 rounded-xl font-semibold text-black bg-white hover:bg-slate-200 active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-white/10 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Continue <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  )
}
