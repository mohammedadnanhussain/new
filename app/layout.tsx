import type React from "react"
import type { Metadata } from "next"
import { Suspense } from "react"
import "./globals.css"
import { PageTransition } from "@/components/page-transition"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/google-tag-manager"
import { Dancing_Script, Caveat } from "next/font/google"
import Aurora from "@/components/aurora-loader"

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://asscale.com"),
  title: "AI Automation Agency | AI Agents, Voice Agents & Custom Software | AS Scale",
  description:
    "AS Scale is an AI automation agency that builds websites, AI agents, AI voice agents, workflow automation, and custom software to help businesses automate operations and scale faster.",
  keywords: ["AI Automation Agency", "Websites", "AI Agents", "Voice Agents", "Custom Software", "Workflow Automation", "AS Scale"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI Automation Agency | AS Scale",
    description: "AS Scale is an AI automation agency that builds websites, AI agents, AI voice agents, workflow automation, and custom software to help businesses automate operations and scale faster.",
    type: "website",
    url: "https://asscale.com",
    siteName: "AS Scale",
    images: [
      {
        url: "/logo.webp",
        alt: "AS Scale",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "AI Automation Agency | AS Scale",
    description: "AS Scale is an AI automation agency that builds websites, AI agents, AI voice agents, workflow automation, and custom software to help businesses automate operations and scale faster.",
    images: ["/logo.webp"],
  },
  generator: "v0.app",
  icons: {
    icon: "/siteicon.webp",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="llms.txt" href="/llms.txt" type="text/plain" />
      </head>
      <body className={`font-sans antialiased ${dancingScript.variable} ${caveat.variable} bg-black min-h-screen text-white relative`}>
        <GoogleTagManagerNoScript />
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
          <Aurora colorStops={["#475569", "#64748b", "#475569"]} amplitude={1.2} blend={0.6} speed={0.8} />
        </div>
        <div className="relative z-10">
          <Suspense fallback={null}>
            <PageTransition>{children}</PageTransition>
          </Suspense>
          <SpeedInsights />
        </div>
        <GoogleTagManager />
      </body>
    </html>
  )
}
