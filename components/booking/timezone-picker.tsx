"use client"

import { useMemo, useState } from "react"
import { Check, ChevronDown } from "lucide-react"
import { rawTimeZones, timeZonesNames } from "@vvo/tzdb"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { isTimeZone, offsetOnDate } from "@/lib/timezone"

const quickZones = [
  ["IST", "Asia/Kolkata"], ["ET", "America/New_York"], ["PT", "America/Los_Angeles"],
  ["UK", "Europe/London"], ["CET", "Europe/Berlin"], ["GST", "Asia/Dubai"],
]

const zonesByName = new Map(rawTimeZones.map(zone => [zone.name, zone]))
const zonesByAlias = new Map(rawTimeZones.flatMap(zone => zone.group.map(alias => [alias, zone] as const)))
const knownZones = new Set(timeZonesNames)
const nameForDisplay = (name: string) => name.replaceAll("_", " ")
const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()

export function preferredBookingZone(timeZone: string): string {
  const name = knownZones.has(timeZone) ? timeZone : zonesByAlias.get(timeZone)?.name ?? timeZone
  return isTimeZone(name) ? name : timeZone
}

function zoneLabel(name: string) {
  return name === "UTC" ? name : nameForDisplay(name.split("/").at(-1) ?? name)
}

function offsetLabel(offset: string) {
  return offset === "+00:00" ? "UTC" : `UTC${offset}`
}

function matchesOffset(offset: string, query: string) {
  const match = query.replace(/\s/g, "").match(/^(?:utc|gmt)?([+-])(\d{1,2})(?::(\d{0,2})|(\d{2}))?$/i)
  if (!match) return false
  const [, sign, hours, minutes, compactMinutes] = match
  const prefix = `${sign}${hours.padStart(2, "0")}:${minutes ?? compactMinutes ?? ""}`
  return offset.startsWith(prefix) || (offset === "+00:00" && prefix === "-00:00")
}

export function TimezonePicker({ timeZone, date, onChange, disabled }: {
  timeZone: string; date: string; onChange: (zone: string) => void; disabled: boolean
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")

  const supportedZones = useMemo(() => {
    const browserZones = Intl.supportedValuesOf?.("timeZone") ?? []
    return [...new Set(["UTC", ...timeZonesNames, ...browserZones.map(preferredBookingZone)])].filter(isTimeZone)
  }, [])

  const options = useMemo(() => {
    if (!open) return []
    return [...new Set([timeZone, ...supportedZones])].map(name => {
      const entry = zonesByName.get(name) ?? zonesByAlias.get(name)
      const label = zoneLabel(name)
      const searchText = normalize([
        name, nameForDisplay(name), entry?.countryName, entry?.countryCode, entry?.alternativeName,
        entry?.abbreviation, ...(entry?.mainCities.map(nameForDisplay) ?? []),
        ...(name === entry?.name ? entry.group.map(nameForDisplay) : []),
      ].filter(Boolean).join(" "))
      return { name, label, country: entry?.countryName, offset: offsetOnDate(date, name), searchText }
    }).sort((a, b) => a.label.localeCompare(b.label) || a.name.localeCompare(b.name))
  }, [date, open, supportedZones, timeZone])

  const search = normalize(query.trim())
  const results = options.filter(option => /^[\s]*(?:utc|gmt)?\s*[+-]/i.test(search)
    ? matchesOffset(option.offset, search)
    : search.split(/\s+/).every(term => option.searchText.includes(term)))

  function select(name: string) {
    setOpen(false)
    setQuery("")
    if (name !== timeZone) onChange(name)
  }

  return <div className="booking-timezone">
    <label id="booking-zone-label" htmlFor="booking-zone-trigger">Time zone</label>
    <Popover open={open} onOpenChange={value => { setOpen(value); if (!value) setQuery("") }}>
      <PopoverTrigger asChild>
        <button id="booking-zone-trigger" className="booking-zone-trigger" type="button" disabled={disabled}
          aria-labelledby="booking-zone-label booking-zone-value">
          <span id="booking-zone-value">{zoneLabel(timeZone)} · {offsetLabel(offsetOnDate(date, timeZone))}</span>
          <ChevronDown aria-hidden="true" size={15} />
        </button>
      </PopoverTrigger>
      <PopoverContent className="booking-zone-popover" align="start" aria-label="Choose a time zone"
        onOpenAutoFocus={event => { event.preventDefault(); event.currentTarget && (event.currentTarget as HTMLElement).querySelector("input")?.focus() }}>
        <Command shouldFilter={false} label="Search time zones">
          <CommandInput placeholder="Search city, country or UTC offset" value={query} onValueChange={setQuery} />
          <CommandList>
            <CommandEmpty>No matching time zones.</CommandEmpty>
            {results.map(option => <CommandItem key={option.name} value={option.name} onSelect={() => select(option.name)}>
              <span><strong>{option.label}</strong><small>{option.country ?? nameForDisplay(option.name)}</small></span>
              <span className="booking-zone-offset">{offsetLabel(option.offset)}</span>
              {timeZone === option.name && <Check aria-label="Current time zone" />}
            </CommandItem>)}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
    <div className="booking-zone-pills">
      {quickZones.map(([label, name]) => <button type="button" key={name} aria-pressed={timeZone === name}
        disabled={disabled} onClick={() => select(name)}>
        {label} <span>({offsetLabel(offsetOnDate(date, name))})</span>
      </button>)}
    </div>
  </div>
}
