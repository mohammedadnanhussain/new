"use client"

import { useEffect, useRef } from "react"

export function MobileMenuControls() {
  const marker = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = marker.current?.closest(".stitch-page")
    const drawer = root?.querySelector<HTMLElement>("#mobile-nav-drawer")
    const toggle = root?.querySelector<HTMLElement>("#mobile-menu-open-btn")
    if (!root || !drawer || !toggle) return
    const previousOverflow = document.body.style.overflow
    const breakpoint = matchMedia("(max-width: 767px)")

    function setOpen(open: boolean, restoreFocus = true) {
      drawer!.classList.toggle("hidden", !open)
      drawer!.setAttribute("aria-hidden", String(!open))
      drawer!.querySelector("#mobile-nav-panel")?.classList.toggle("translate-x-full", !open)
      drawer!.querySelector("#mobile-nav-backdrop")?.classList.toggle("opacity-0", !open)
      toggle!.setAttribute("aria-expanded", String(open))
      document.body.style.overflow = open ? "hidden" : previousOverflow
      if (open) drawer!.querySelector<HTMLElement>("button")?.focus()
      else if (restoreFocus) toggle!.focus()
    }

    function click(event: Event) {
      if (!(event.target instanceof Element)) return
      if (event.target.closest("#mobile-menu-open-btn")) setOpen(true)
      else if (event.target.closest("#mobile-menu-close-btn, #mobile-nav-backdrop")) setOpen(false)
      else if (event.target.closest("#mobile-nav-drawer a")) setOpen(false, false)
    }
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape" && toggle!.getAttribute("aria-expanded") === "true") setOpen(false)
    }
    function resize() {
      if (!breakpoint.matches && toggle!.getAttribute("aria-expanded") === "true") setOpen(false, false)
    }
    root.addEventListener("click", click)
    document.addEventListener("keydown", keydown)
    breakpoint.addEventListener("change", resize)
    return () => {
      root.removeEventListener("click", click)
      document.removeEventListener("keydown", keydown)
      breakpoint.removeEventListener("change", resize)
      if (toggle.getAttribute("aria-expanded") === "true") document.body.style.overflow = previousOverflow
    }
  }, [])

  return <span hidden ref={marker}/>
}
