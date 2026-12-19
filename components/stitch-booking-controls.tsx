"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { BOOKING_HORIZON_DAYS, SLOT_MINUTES, getBookingWindow, moveMonth, type SlotCandidate } from "@/lib/booking"
import { addDays, detectTimezone, formatSlotTime, localDate } from "@/lib/timezone"
import { bookingContactSchema, type BookingContactValues } from "@/lib/validations/booking"
import { DetailsFormStep } from "@/components/booking/details-form-step"
import { ConfirmationStep } from "@/components/booking/confirmation-step"
import { TimezonePicker, preferredBookingZone } from "@/components/booking/timezone-picker"
import { WHATSAPP_URL } from "@/lib/whatsapp"

const parts = ["timezone", "calendar", "slots"] as const
type Part = typeof parts[number]
type Targets = Record<Part, Element | null>
type Availability = { openDates: string[]; slots: SlotCandidate[] }
type AvailabilityResult<T> = { key: string; data?: T; failed?: true }

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const dateFromKey = (date: string) => new Date(`${date}T12:00:00Z`)
const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" })
const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" })

function useAvailability<K extends keyof Availability>(name: K, query: string, refresh: number) {
  const key = `${query}:${refresh}`
  const [state, setState] = useState<AvailabilityResult<Availability[K]>>()

  useEffect(() => {
    if (!query) return
    const controller = new AbortController()
    fetch(`/api/booking/availability?${query}`, { signal: controller.signal, cache: "no-store" })
      .then(async response => {
        const result = await response.json()
        if (!response.ok || !result.success || !Array.isArray(result[name])) throw new Error("Availability request failed")
        if (!controller.signal.aborted) setState({ key, data: result[name] })
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ key, failed: true })
      })
    return () => controller.abort()
  }, [key, name, query])

  return {
    loading: !!query && state?.key !== key,
    failed: state?.key === key && !!state.failed,
    data: state?.key === key ? state.data : undefined,
  }
}

function AvailabilityError({ onRetry }: { onRetry: () => void }) {
  return <div className="booking-availability-error">
    <p role="status">Calendar availability could not be loaded.</p>
    <button className="booking-retry" type="button" onClick={onRetry}>Retry availability</button>
    <a href={WHATSAPP_URL}>Book with us on WhatsApp</a>
  </div>
}

export function StitchBookingControls() {
  const marker = useRef<HTMLDivElement>(null)
  const slotHeading = useRef<HTMLHeadingElement>(null)
  const focusSlotHeading = useRef(false)
  const [targets, setTargets] = useState<Targets | null>(null)
  const [now, setNow] = useState<Date | null>(null)
  const [timeZone, setTimeZone] = useState("UTC")
  const [viewMonth, setViewMonth] = useState("")
  const [date, setDate] = useState<string | null>(null)
  const [hour12, setHour12] = useState(true)
  const [selected, setSelected] = useState<SlotCandidate | null>(null)
  const [notice, setNotice] = useState("")
  const [refreshMonth, setRefreshMonth] = useState(0)
  const [refreshDay, setRefreshDay] = useState(0)
  const [confirmation, setConfirmation] = useState<{ date: string; time: string } | null>(null)
  const form = useForm<BookingContactValues>({
    resolver: zodResolver(bookingContactSchema),
    defaultValues: { name: "", email: "", phone: "" },
  })
  const { isSubmitting } = form.formState

  useEffect(() => {
    const root = marker.current?.closest(".stitch-page")
    if (!root) return
    root.querySelectorAll("[data-booking-part] > .booking-placeholder").forEach(element => element.remove())
    const breakpoint = matchMedia("(max-width: 767px)")
    function refreshTargets() {
      const scope = root?.querySelector(breakpoint.matches ? ".stitch-mobile" : ".stitch-desktop")
      setTargets(Object.fromEntries(parts.map(part => [part, scope?.querySelector(`[data-booking-part="${part}"]`) ?? null])) as Targets)
    }
    setNow(new Date())
    setTimeZone(preferredBookingZone(detectTimezone()))
    refreshTargets()
    breakpoint.addEventListener("change", refreshTargets)
    const timer = window.setInterval(() => setNow(new Date()), 60_000)
    return () => { breakpoint.removeEventListener("change", refreshTargets); clearInterval(timer) }
  }, [])

  useEffect(() => {
    if (!selected && focusSlotHeading.current) {
      focusSlotHeading.current = false
      slotHeading.current?.focus()
    }
  }, [selected])

  const { today, lastDate } = now ? getBookingWindow(now, timeZone) : { today: "", lastDate: "" }
  const firstMonth = today.slice(0, 7)
  const lastMonth = lastDate.slice(0, 7)
  const month = viewMonth >= firstMonth ? viewMonth : firstMonth
  const activeDate = date && date >= today && date <= lastDate ? date : null
  const zoneQuery = `timeZone=${encodeURIComponent(timeZone)}`
  const monthly = useAvailability("openDates", month ? `month=${month}&${zoneQuery}` : "", refreshMonth)
  const daily = useAvailability("slots", activeDate ? `date=${activeDate}&${zoneQuery}` : "", refreshDay)

  function clearSelection() {
    setDate(null)
    setSelected(null)
    setNotice("")
    setConfirmation(null)
  }

  function changeZone(zone: string) {
    clearSelection()
    setTimeZone(zone)
    setViewMonth(localDate(new Date(), zone).slice(0, 7))
  }

  function changeMonth(step: number) {
    clearSelection()
    setViewMonth(moveMonth(month, step))
  }

  function chooseDate(value: string) {
    if (activeDate === value && !confirmation) return
    setNotice("")
    setConfirmation(null)
    setSelected(null)
    setDate(value)
  }

  function changeTime() {
    focusSlotHeading.current = true
    setSelected(null)
  }

  function refreshAvailability() {
    setRefreshMonth(value => value + 1)
    setRefreshDay(value => value + 1)
  }

  if (!now || !targets) return <><div hidden ref={marker} /></>

  const first = dateFromKey(`${month}-01`)
  const nextMonth = dateFromKey(`${moveMonth(month, 1)}-01`)
  const days = (nextMonth.getTime() - first.getTime()) / 86_400_000
  const cellCount = Math.ceil((first.getUTCDay() + days) / 7) * 7
  const gridStart = addDays(`${month}-01`, -first.getUTCDay())
  const openDates = new Set(monthly.data)
  const slots = daily.data?.filter(slot => Date.parse(slot.startUtc) > now.getTime()) ?? []
  const dateLabel = activeDate ? dateFormatter.format(dateFromKey(activeDate)) : "Available times"
  const label = (slot: SlotCandidate) => formatSlotTime(slot.startUtc, timeZone, hour12, slot.showOffset)
  const timeLabel = selected ? `${label(selected)} (${timeZone.replaceAll("_", " ")})` : ""

  const timezoneView = <TimezonePicker timeZone={timeZone} date={activeDate || today} onChange={changeZone} disabled={isSubmitting} />

  const calendarView = <div className="booking-calendar" aria-busy={monthly.loading}>
    <div className="booking-month-heading">
      <h3>{monthFormatter.format(first)}</h3>
      <div>
        <button type="button" aria-label="Previous month" disabled={isSubmitting || month <= firstMonth} onClick={() => changeMonth(-1)}>‹</button>
        <button type="button" aria-label="Next month" disabled={isSubmitting || month >= lastMonth} onClick={() => changeMonth(1)}>›</button>
      </div>
    </div>
    <div className="booking-day-labels" aria-hidden="true">{dayNames.map(day => <span key={day}>{day}</span>)}</div>
    <div className="booking-date-grid" role="group" aria-label="Choose a call date">
      {Array.from({ length: cellCount }, (_, index) => {
        const value = addDays(gridStart, index)
        const outside = value.slice(0, 7) !== month
        const disabled = isSubmitting || outside || value < today || value > lastDate || !openDates.has(value)
        return <button key={value} type="button" disabled={disabled} data-outside={outside} aria-pressed={activeDate === value}
          aria-current={value === today ? "date" : undefined} aria-label={dateFormatter.format(dateFromKey(value))} onClick={() => chooseDate(value)}>
          {Number(value.slice(-2))}{value === today && <span className="booking-today-dot" aria-hidden="true" />}
        </button>
      })}
    </div>
    <div className="booking-calendar-note">
      {monthly.failed ? <AvailabilityError onRetry={() => setRefreshMonth(value => value + 1)} /> : <p role="status">
        {monthly.loading ? "Checking calendar availability…" : openDates.size === 0 ? "No available dates this month." : `Book up to ${BOOKING_HORIZON_DAYS} days ahead.`}
      </p>}
    </div>
  </div>

  const slotView = <div className="booking-slot-panel" aria-busy={daily.loading}>
    <div className="booking-slot-heading">
      <div><h3 ref={slotHeading} tabIndex={-1}>{dateLabel}</h3><p>{SLOT_MINUTES}-minute calls</p></div>
      <div className="booking-format" role="group" aria-label="Time format">
        <button type="button" aria-pressed={hour12} onClick={() => setHour12(true)}>12h</button>
        <button type="button" aria-pressed={!hour12} onClick={() => setHour12(false)}>24h</button>
      </div>
    </div>
    {confirmation ? <ConfirmationStep date={confirmation.date} slotLabel={confirmation.time} onReset={clearSelection} /> : activeDate && selected ? (
      <DetailsFormStep form={form} startUtc={selected.startUtc} timeZone={timeZone} when={`${dateLabel} · ${timeLabel}`}
        onBack={changeTime}
        onSuccess={() => {
          setConfirmation({ date: activeDate, time: timeLabel })
          setSelected(null)
          form.reset()
          refreshAvailability()
        }}
        onSlotTaken={() => {
          changeTime()
          setNotice("That time is no longer available. Please choose another time.")
          refreshAvailability()
        }} />
    ) : <>
      <div className="booking-slot-status">
        {notice && <p role="status">{notice}</p>}
        {daily.failed ? <AvailabilityError onRetry={refreshAvailability} /> : <p role="status">
          {!activeDate ? "Select an available date." : daily.loading ? "Checking available times…" : slots.length ? `${slots.length} times available` : "No times left for this date. Choose another date."}
        </p>}
      </div>
      {activeDate && slots.length > 0 && <div className="booking-slot-list" role="group" aria-label="Available call times">
        {slots.map(slot => <button key={slot.startUtc} type="button" className="booking-time-slot" disabled={isSubmitting}
          onClick={() => { setNotice(""); setSelected(slot) }}><span>{label(slot)}</span></button>)}
      </div>}
    </>}
  </div>

  const views = { timezone: timezoneView, calendar: calendarView, slots: slotView }
  return <><div hidden ref={marker} />{parts.map(part => {
    const target = targets[part]
    return target ? createPortal(views[part], target, part) : null
  })}</>
}
