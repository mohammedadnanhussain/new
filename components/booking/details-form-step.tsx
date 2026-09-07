"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeft, Loader2, CalendarCheck } from "lucide-react"
import { bookingDetailsSchema, type BookingDetailsValues } from "@/lib/validations/booking"
import type { SlotCandidate } from "@/lib/booking"

type Props = {
  slot: SlotCandidate
  date: string
  timeZone: string
  onBack: () => void
  onSuccess: () => void
  onSlotTaken: () => void
}

export function DetailsFormStep({ slot, date, timeZone, onBack, onSuccess, onSlotTaken }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingDetailsValues>({
    resolver: zodResolver(bookingDetailsSchema),
    defaultValues: { timeZone, startUtc: slot.startUtc },
  })

  const [serverError, setServerError] = useState<string | null>(null)

  const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null)
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, timeZone, startUtc: slot.startUtc }),
      })
      const json = await res.json()

      if (res.status === 409) {
        onSlotTaken()
        return
      }

      if (!res.ok || !json.success) {
        setServerError(json.message ?? "Something went wrong. Please try again.")
        return
      }

      onSuccess()
    } catch {
      setServerError("Network error. Please try again.")
    }
  })

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <CalendarCheck className="w-5 h-5 text-slate-400" />
          <span className="font-semibold">
            {formattedDate} at {slot.label}
          </span>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" /> Change time
        </button>
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
          Full Name <span className="text-white/60">*</span>
        </label>
        <input
          type="text"
          id="name"
          placeholder="John Doe"
          autoComplete="name"
          {...register("name")}
          className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
          style={{ backgroundColor: "#16181D" }}
        />
        {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
          Email Address <span className="text-white/60">*</span>
        </label>
        <input
          type="email"
          id="email"
          placeholder="john@example.com"
          autoComplete="email"
          inputMode="email"
          {...register("email")}
          className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
          style={{ backgroundColor: "#16181D" }}
        />
        {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>}
        <p className="mt-1.5 text-xs text-slate-500">Your calendar invite will be sent here.</p>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
          Phone Number <span className="text-white/60">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          placeholder="+1 555 000 0000"
          autoComplete="tel"
          inputMode="tel"
          {...register("phone")}
          className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
          style={{ backgroundColor: "#16181D" }}
        />
        {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone.message}</p>}
        <p className="mt-1.5 text-xs text-slate-500">Include your country code.</p>
      </div>

      <div className="pt-2 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-8 rounded-xl font-semibold text-black bg-white hover:bg-slate-200 active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-white/10 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              Confirming... <Loader2 className="w-4 h-4 animate-spin" />
            </>
          ) : (
            "Confirm Booking"
          )}
        </button>
        {serverError && <p className="text-sm text-center text-red-400">{serverError}</p>}
      </div>
    </form>
  )
}
