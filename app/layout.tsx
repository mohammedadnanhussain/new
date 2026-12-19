import type React from "react"
import type { Metadata } from "next"
import { Suspense } from "react"
import "./globals.css"
import { PageTransition } from "@/components/page-transition"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/google-tag-manager"
import { Space_Grotesk, Inter } from "next/font/google"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { headers } from "next/headers"

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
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
        url: "/as-scale-logo.png",
        alt: "AS Scale",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "AI Automation Agency | AS Scale",
    description: "AS Scale is an AI automation agency that builds websites, AI agents, AI voice agents, workflow automation, and custom software to help businesses automate operations and scale faster.",
    images: ["/as-scale-logo.png"],
  },
  icons: {
    icon: [
      { url: "/as-scale-favicon.png", type: "image/png", sizes: "1024x1024" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64 128x128" },
    ],
    apple: "/apple-icon.png",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const nonce = (await headers()).get("x-nonce") || undefined
  return (
    <html lang="en">
      <head>
        <link rel="llms.txt" href="/llms.txt" type="text/plain" />
      </head>
      <body className={`font-sans antialiased ${headingFont.variable} ${bodyFont.variable} bg-white min-h-screen text-zinc-900 relative`}>
        <GoogleTagManagerNoScript />
        <div className="relative z-10">
          <Suspense fallback={null}>
            <PageTransition>{children}</PageTransition>
          </Suspense>
          <SpeedInsights />
        </div>
        <WhatsAppButton />
        <GoogleTagManager nonce={nonce} />
      </body>
    </html>
  )
}
