import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import { BookingWidget } from "@/components/booking-widget"

export const metadata = {
  title: "Book a Call | AS Scale — AI Automation & Custom Solutions",
  description:
    "Book a free strategy call with AS Scale. Pick a time that works for you and we'll show you how AI Agents, Voice AI, and workflow automation can scale your business.",
  keywords: "Book a Call AS Scale, Free Strategy Call, AI Automation Consultation, Book AI Consulting Call",
  alternates: { canonical: "/book-a-call" },
}

export default function BookACallPage() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://asscale.com/#organization",
        "name": "AS Scale",
        "url": "https://asscale.com",
        "logo": "https://asscale.com/logo.webp",
      },
      {
        "@type": "WebPage",
        "@id": "https://asscale.com/book-a-call#webpage",
        "url": "https://asscale.com/book-a-call",
        "name": "Book a Call | AS Scale",
        "description":
          "Book a free strategy call with AS Scale to discuss AI Agents, Voice AI, and workflow automation for your business.",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/book-a-call#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://asscale.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Book a Call",
            "item": "https://asscale.com/book-a-call",
          },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <div className="min-h-screen flex flex-col text-white font-sans selection:bg-purple-500/20 bg-transparent">
        <div className="relative z-10 flex flex-col flex-grow">
          <GlassmorphismNav />

          <main className="flex-grow pt-28 sm:pt-36 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background radial glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)] pointer-events-none" />

            <div className="max-w-[600px] mx-auto relative z-10">
              {/* Header */}
              <div className="text-center mb-10 sm:mb-16 mt-4 sm:mt-8 flex flex-col items-center animate-fade-in-up">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                  style={{
                    backgroundColor: "#111317",
                    borderColor: "rgba(255,255,255,0.08)",
                    color: "#A1A6B2",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> BOOK A CALL
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold mb-6 text-[#FFFFFF] tracking-tight leading-tight">
                  Book a Free Strategy Call
                </h1>

                <p className="text-[15px] sm:text-[17px] md:text-[19px] max-w-[500px] mx-auto leading-relaxed text-slate-400">
                  Pick a time that works for you. We'll walk through your workflows and show you
                  exactly where AI can save time and scale your business.
                </p>
              </div>

              <BookingWidget />
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  )
}
