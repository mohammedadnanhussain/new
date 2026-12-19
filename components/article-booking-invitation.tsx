"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { ArrowUpRight, BadgeCheck, Gauge, Network, X } from "lucide-react"
import styles from "./article-booking-invitation.module.css"

const SESSION_KEY = "as-scale:article-booking-invitation:shown"
const READING_MS = 30_000
let shownInMemory = false

function alreadyShown() {
  if (shownInMemory) return true
  try { return sessionStorage.getItem(SESSION_KEY) === "1" } catch { return false }
}

export function ArticleBookingInvitation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px)")
    const update = () => setDesktop(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    setOpen(false)
    if (alreadyShown()) return
    const article = document.querySelector("main article")
    if (!article) return

    let elapsed = 0
    let visibleSince: number | null = document.visibilityState === "visible" ? performance.now() : null
    let reachedHalf = false
    let stopped = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const readingTime = () => elapsed + (visibleSince === null ? 0 : performance.now() - visibleSince)

    const cleanup = () => {
      stopped = true
      clearTimeout(timer)
      window.removeEventListener("scroll", checkProgress)
      window.removeEventListener("resize", checkProgress)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      observer?.disconnect()
    }

    function maybeShow() {
      if (stopped || document.visibilityState !== "visible" || !reachedHalf || readingTime() < READING_MS) return
      if (!alreadyShown()) {
        shownInMemory = true
        try { sessionStorage.setItem(SESSION_KEY, "1") } catch { /* Memory fallback for restricted storage. */ }
        setOpen(true)
      }
      cleanup()
    }

    function checkProgress() {
      const rect = article!.getBoundingClientRect()
      if (rect.height > 0 && window.innerHeight >= rect.top + rect.height / 2) reachedHalf = true
      maybeShow()
    }

    function scheduleTimer() {
      clearTimeout(timer)
      if (visibleSince !== null && readingTime() < READING_MS) {
        timer = setTimeout(() => { maybeShow(); scheduleTimer() }, Math.max(1, READING_MS - readingTime()))
      }
    }

    function onVisibilityChange() {
      if (visibleSince !== null) elapsed += performance.now() - visibleSince
      visibleSince = document.visibilityState === "visible" ? performance.now() : null
      checkProgress()
      scheduleTimer()
    }

    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(checkProgress)
    observer?.observe(article)
    window.addEventListener("scroll", checkProgress, { passive: true })
    window.addEventListener("resize", checkProgress)
    document.addEventListener("visibilitychange", onVisibilityChange)
    checkProgress()
    if (!stopped) scheduleTimer()
    return cleanup
  }, [pathname])

  if (!open) return null

  return (
    <Dialog.Root open={open} onOpenChange={setOpen} modal={desktop}>
    <Dialog.Portal>
    {desktop && <Dialog.Overlay className={styles.backdrop} />}
    <Dialog.Content className={styles.card} data-article-booking-invitation="" aria-modal={desktop || undefined}
      onOpenAutoFocus={event => {
        event.preventDefault()
        if (desktop) (event.target as HTMLElement).focus({ preventScroll: true })
      }}
      onCloseAutoFocus={event => { if (!desktop) event.preventDefault() }}
      onInteractOutside={event => { if (!desktop) event.preventDefault() }}>
      <div className={styles.topline}>
        <span className={styles.badge}><span className={styles.beacon} aria-hidden="true" />15-min free call</span>
        <Dialog.Close asChild><button type="button" className={styles.close} aria-label="Close free call invitation"><X size={16} aria-hidden="true" /></button></Dialog.Close>
      </div>
      <div className={styles.copy}>
        <Dialog.Title asChild><h2 className={styles.title}>Want to see how AI can work for your business?</h2></Dialog.Title>
        <Dialog.Description asChild><p className={styles.description}>Book a <strong>free 15-minute call</strong> with our team to talk through your workflow<span className={styles.mobileCopy}> and get your questions answered.</span><span className={styles.desktopCopy}>, answer your questions, and see how we can help.</span></p></Dialog.Description>
      </div>
      <ul className={styles.features} aria-label="What we can discuss">
        <li><Gauge size={18} aria-hidden="true" />Latency Audit</li>
        <li><Network size={18} aria-hidden="true" />EHR / SIP Mapping</li>
      </ul>
      <div className={styles.actions}>
        <Link className={styles.book} href="/book-a-call" onClick={() => setOpen(false)}>Book Call — 15 Min Free <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <p className={styles.reassurance}><BadgeCheck size={14} aria-hidden="true" /><span>Zero sales pitch <span aria-hidden="true">·</span> Direct engineer access</span></p>
      </div>
    </Dialog.Content>
    </Dialog.Portal>
    </Dialog.Root>
  )
}
