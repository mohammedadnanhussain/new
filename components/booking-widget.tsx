"use client"

import { useCallback, useEffect, useState } from "react"
import { detectTimezone } from "@/lib/timezone"
import type { SlotCandidate } from "@/lib/booking"
import { DateTimezoneStep } from "@/components/booking/date-timezone-step"
import { SlotPickerStep } from "@/components/booking/slot-picker-step"
import { DetailsFormStep } from "@/components/booking/details-form-step"
import { ConfirmationStep } from "@/components/booking/confirmation-step"

type Step = "date" | "slot" | "details" | "success"

const STEP_LABELS: { key: Step; label: string }[] = [
  { key: "date", label: "Date" },
  { key: "slot", label: "Time" },
  { key: "details", label: "Details" },
]

export function BookingWidget() {
  const [step, setStep] = useState<Step>("date")
  const [date, setDate] = useState<string | null>(null)
  const [timeZone, setTimeZone] = useState<string>("UTC")
  const [slots, setSlots] = useState<SlotCandidate[] | null>(null)
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [slotsError, setSlotsError] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<SlotCandidate | null>(null)
  const [conflictNotice, setConflictNotice] = useState<string | null>(null)

  // Auto-detect only after mount to avoid a server/client render mismatch
  // (the server has no timezone to guess from).
  useEffect(() => {
    setTimeZone(detectTimezone())
  }, [])

  const fetchSlots = useCallback(async (d: string, tz: string) => {
    setSlotsLoading(true)
    setSlotsError(null)
    try {
      const res = await fetch(`/api/booking/availability?date=${d}&timeZone=${encodeURIComponent(tz)}`)
      const json = await res.json()
      if (!res.ok || !json.success) {
        setSlotsError(json.message ?? "Failed to load available times.")
        setSlots([])
        return
      }
      setSlots(json.slots)
    } catch {
      setSlotsError("Network error. Please try again.")
      setSlots([])
    } finally {
      setSlotsLoading(false)
    }
  }, [])

  const handleDateChange = (d: string) => setDate(d)

  const handleTimezoneChange = (tz: string) => {
    setTimeZone(tz)
    if (date && step === "slot") fetchSlots(date, tz)
  }

  const handleContinueFromDate = () => {
    if (!date) return
    setConflictNotice(null)
    setStep("slot")
    fetchSlots(date, timeZone)
  }

  const handleSlotSelect = (slot: SlotCandidate) => {
    setSelectedSlot(slot)
    setStep("details")
  }

  const handleSlotTaken = () => {
    setConflictNotice("That time was just booked by someone else — please pick another.")
    setSelectedSlot(null)
    setStep("slot")
    if (date) fetchSlots(date, timeZone)
  }

  const reset = () => {
    setStep("date")
    setDate(null)
    setSlots(null)
    setSelectedSlot(null)
    setConflictNotice(null)
  }

  return (
    <div
      className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 relative overflow-hidden"
      style={{
        backgroundColor: "#111317",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 20px 50px -10px rgba(0,0,0,0.6)",
      }}
    >
      {step !== "success" && (
        <div className="flex items-center gap-2 mb-8">
          {STEP_LABELS.map((s, i) => {
            const currentIndex = STEP_LABELS.findIndex((x) => x.key === step)
            const isActive = i === currentIndex
            const isDone = i < currentIndex
            return (
              <div key={s.key} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 transition-colors ${
                    isActive || isDone ? "bg-white text-black" : "bg-white/10 text-slate-400"
                  }`}
                >
                  {i + 1}
                </div>
                <span className={`text-sm hidden sm:inline ${isActive ? "text-white" : "text-slate-500"}`}>
                  {s.label}
                </span>
                {i < STEP_LABELS.length - 1 && <div className="flex-1 h-px bg-white/10" />}
              </div>
            )
          })}
        </div>
      )}

      {step === "date" && (
        <DateTimezoneStep
          date={date}
          onDateChange={handleDateChange}
          timeZone={timeZone}
          onTimezoneChange={handleTimezoneChange}
          onContinue={handleContinueFromDate}
        />
      )}

      {step === "slot" && date && (
        <SlotPickerStep
          date={date}
          loading={slotsLoading}
          error={slotsError}
          slots={slots}
          conflictNotice={conflictNotice}
          onSelect={handleSlotSelect}
          onBack={() => setStep("date")}
        />
      )}

      {step === "details" && date && selectedSlot && (
        <DetailsFormStep
          slot={selectedSlot}
          date={date}
          timeZone={timeZone}
          onBack={() => setStep("slot")}
          onSuccess={() => setStep("success")}
          onSlotTaken={handleSlotTaken}
        />
      )}

      {step === "success" && date && selectedSlot && (
        <ConfirmationStep date={date} slotLabel={selectedSlot.label} onReset={reset} />
      )}
    </div>
  )
}
