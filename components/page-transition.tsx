"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isAnimating, setIsAnimating] = useState(false)
  const isFirstRender = useRef(true)

  useEffect(() => {
    // Server already painted this content at opacity-100 — don't re-hide it
    // on first mount, only on actual route changes.
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    setIsAnimating(true)
    const timer = setTimeout(() => {
      setIsAnimating(false)
    }, 50)

    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <div className={`transition-opacity duration-500 ease-in-out ${isAnimating ? "opacity-0" : "opacity-100"}`}>
      {children}
    </div>
  )
}
