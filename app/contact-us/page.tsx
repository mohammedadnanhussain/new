import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Mail, Phone } from "lucide-react"

export const metadata = {
  title: "Contact Us | AI Automation & Custom Solutions | AS Scale",
  description: "Get in touch with AS Scale. We help businesses automate operations with AI Agents, Voice AI, workflow automation, and custom software.",
  keywords: "Contact AS Scale, AI Automation Agency Contact, AI Consulting, Hire AI Developers, Mohammed Adnan Hussain",
  alternates: { canonical: "/contact-us" },
}

export default function ContactUsPage() {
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
        "@type": "ContactPage",
        "@id": "https://asscale.com/contact-us#webpage",
        "url": "https://asscale.com/contact-us",
        "name": "Contact Us | AS Scale",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/contact-us#breadcrumb",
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
            "name": "Contact Us",
            "item": "https://asscale.com/contact-us",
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

            <div className="max-w-[900px] mx-auto relative z-10">
              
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
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> GET IN TOUCH
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold mb-6 text-[#FFFFFF] tracking-tight leading-tight">
                  Contact Us
                </h1>

                <p className="text-[15px] sm:text-[17px] md:text-[19px] max-w-[650px] mx-auto leading-relaxed text-slate-400">
                  Ready to transform your business with AI? Send us a message and our team will get back to you within 24 hours.
                </p>
              </div>

              {/* 1. Top Section: Two Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
                {/* Card 1: E-mail */}
                <div
                  className="relative rounded-2xl p-6 overflow-hidden flex items-start gap-4 transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    backgroundColor: "#111317",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)",
                  }}
                >
                  {/* Bottom Ambient Glow Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-80" />
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-white/5 blur-xl pointer-events-none" />

                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">E-mail</h3>
                    <a
                      href="mailto:mohammedadnanhussain@asscale.com"
                      className="inline-flex items-center min-h-[44px] text-base font-semibold text-white hover:text-slate-300 transition-colors break-all"
                    >
                      mohammedadnanhussain@asscale.com
                    </a>
                  </div>
                </div>

                {/* Card 2: Phone */}
                <div
                  className="relative rounded-2xl p-6 overflow-hidden flex items-start gap-4 transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    backgroundColor: "#111317",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)",
                  }}
                >
                  {/* Bottom Ambient Glow Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-80" />
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-white/5 blur-xl pointer-events-none" />

                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">Phone</h3>
                    <a
                      href="tel:+919390624977"
                      className="inline-flex items-center min-h-[44px] text-base font-semibold text-white hover:text-slate-300 transition-colors"
                    >
                      +91 93906 24977
                    </a>
                  </div>
                </div>
              </div>

              {/* 2. Form Container & Fields */}
              <div
                className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 relative overflow-hidden"
                style={{
                  backgroundColor: "#111317",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 20px 50px -10px rgba(0,0,0,0.6)",
                }}
              >
                <ContactForm />
              </div>

            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  )
}
