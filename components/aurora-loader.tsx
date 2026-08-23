"use client"

import dynamic from "next/dynamic"

// Aurora renders nothing meaningful server-side (an empty div until its
// WebGL effect mounts), so keeping it out of the SSR/hydration payload
// entirely removes its module and the ogl dependency from the initial
// render's critical path.
const Aurora = dynamic(() => import("@/components/Aurora"), { ssr: false })

export default Aurora
