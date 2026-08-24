"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

// The gradient that stands in for the shader lives here rather than only inside
// Aurora.tsx, so it still paints on mobile where that chunk is never loaded.
import "./Aurora.css"

// Aurora renders nothing meaningful server-side (an empty div until its
// WebGL effect mounts), so keeping it out of the SSR/hydration payload
// entirely removes its module and the ogl dependency from the initial
// render's critical path.
const Aurora = dynamic(() => import("@/components/Aurora"), { ssr: false })

export default function AuroraLoader(props: Record<string, unknown>) {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    // Phones keep the static gradient, so there is no reason to download and
    // parse the WebGL chunk on the device least able to afford it.
    if (window.matchMedia("(max-width: 768px)").matches) return
    setEnabled(true)
  }, [])

  if (!enabled) return <div className="aurora-container" />

  return <Aurora {...props} />
}
