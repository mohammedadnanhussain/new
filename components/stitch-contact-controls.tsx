"use client"

import { useEffect, useRef } from "react"
import { contactAuditSchema, contactChallenges } from "@/lib/validations/contact"

export function StitchContactControls() {
  const marker = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = marker.current?.closest(".stitch-page")
    if (!root) return
    const controller = new AbortController()
    const forms = [...root.querySelectorAll<HTMLFormElement>("[data-contact-form]")]
    const pending = new Set<HTMLFormElement>()
    const buttons = new Map<HTMLButtonElement, string>()
    for (const form of forms) {
      const button = form.querySelector<HTMLButtonElement>('[type="submit"]')
      if (button) { buttons.set(button, button.innerHTML); button.disabled = false }
    }

    function click(event: Event) {
      const pill = (event.target as Element).closest<HTMLElement>("[data-contact-challenge]")
      if (!pill) return
      pill.setAttribute("aria-pressed", String(pill.getAttribute("aria-pressed") !== "true"))
      const form = pill.closest("form")
      if (pill.dataset.contactChallenge === "5" && pill.getAttribute("aria-pressed") === "true") {
        form?.querySelector<HTMLElement>('[name="scope"]')?.focus()
      }
    }

    function input(event: Event) {
      const field = event.target
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return
      field.removeAttribute("aria-invalid")
      const counter = field.form?.querySelector("[data-contact-counter]")
      if (field.name === "scope" && counter) counter.textContent = `${field.value.length}/120`
    }

    async function submit(event: Event) {
      const form = event.target
      if (!(form instanceof HTMLFormElement) || !form.hasAttribute("data-contact-form")) return
      event.preventDefault()
      if (pending.has(form)) return
      const status = form.querySelector<HTMLElement>("[data-contact-status]")!
      const field = (name: string) => form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)
      form.querySelectorAll("[aria-invalid]").forEach(element => element.removeAttribute("aria-invalid"))
      const values = Object.fromEntries(new FormData(form))
      const challenges = [...form.querySelectorAll<HTMLElement>('[data-contact-challenge][aria-pressed="true"]')]
        .map(pill => contactChallenges[Number(pill.dataset.contactChallenge)])
      const parsed = contactAuditSchema.safeParse({ ...values, challenges })
      status.dataset.state = "error"
      if (!parsed.success) {
        const issue = parsed.error.issues[0]
        status.textContent = issue.message
        const invalid = field(String(issue.path[0])) || form.querySelector<HTMLElement>("[data-contact-challenge]")
        invalid?.setAttribute("aria-invalid", "true")
        invalid?.focus()
        return
      }
      const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!
      pending.add(form)
      button.disabled = true
      button.textContent = "Sending…"
      form.setAttribute("aria-busy", "true")
      status.dataset.state = "pending"
      status.textContent = "Sending your request…"
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
          signal: controller.signal,
        })
        const result = await response.json()
        if (!response.ok || !result.success) throw new Error(result.message || "Your request could not be sent. Please try again or contact us directly.")
        status.dataset.state = "success"
        status.textContent = "Thanks — your request has been sent. We’ll get back to you within 24 hours."
        form.reset()
        form.querySelectorAll("[data-contact-challenge]").forEach(pill => pill.setAttribute("aria-pressed", "false"))
        const counter = form.querySelector("[data-contact-counter]")
        if (counter) counter.textContent = "0/120"
      } catch (error) {
        if (controller.signal.aborted) return
        status.dataset.state = "error"
        status.textContent = error instanceof Error ? error.message : "Connection error. Please try again."
      } finally {
        pending.delete(form)
        if (!controller.signal.aborted) {
          button.disabled = false
          button.innerHTML = buttons.get(button) || "Submit form"
          form.removeAttribute("aria-busy")
        }
      }
    }

    root.addEventListener("click", click)
    root.addEventListener("input", input)
    root.addEventListener("submit", submit)
    return () => {
      controller.abort()
      root.removeEventListener("click", click)
      root.removeEventListener("input", input)
      root.removeEventListener("submit", submit)
    }
  }, [])

  return <div hidden ref={marker} />
}
