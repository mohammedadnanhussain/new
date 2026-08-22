import Link from "next/link"
import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import { ArrowRight, BookOpen, Home, Mail, Sparkles, Users } from "lucide-react"

export const metadata = {
  title: "Page Not Found | AS Scale",
  description:
    "The page you're looking for doesn't exist. Explore AS Scale's AI automation services, or get in touch.",
  robots: { index: false, follow: true },
}

const popularPages = [
  {
    href: "/",
    title: "Home",
    description: "Start here — how AS Scale automates repetitive work with AI.",
    icon: Home,
  },
  {
    href: "/services",
    title: "Services",
    description: "AI agents, voice agents, workflow automation, and custom software.",
    icon: Sparkles,
  },
  {
    href: "/about-us",
    title: "About Us",
    description: "The story behind AS Scale and how every engagement works.",
    icon: Users,
  },
  {
    href: "/blog",
    title: "Blog",
    description: "Practical writing on AI automation and business operations.",
    icon: BookOpen,
  },
  {
    href: "/contact-us",
    title: "Contact Us",
    description: "Book a free consultation and map your automation opportunities.",
    icon: Mail,
  },
]

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col text-white font-sans selection:bg-white/20 bg-black">
      {/* Static background. The layout's Aurora is a WebGL canvas mounted in an
          effect, so without JS (or WebGL) the page would be flat black. The
          layout wraps children in `relative z-10`, which is its own stacking
          context — this cannot paint behind Aurora, so it stays translucent
          enough for the aurora to read through it when it does render. */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% -10%, rgba(100,116,139,0.28), transparent 60%)," +
            "radial-gradient(ellipse 90% 60% at 50% 110%, rgba(71,85,105,0.20), transparent 65%)",
        }}
      />

      <div className="relative z-10 flex flex-col flex-grow">
        <GlassmorphismNav instantReveal />

        <main className="flex-grow pt-28 sm:pt-36 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)] pointer-events-none" />

          <div className="max-w-[1200px] mx-auto relative z-10">
            {/* Hero */}
            <div className="text-center mb-14 sm:mb-24 mt-4 sm:mt-8 flex flex-col items-center animate-fade-in-up">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                style={{
                  backgroundColor: "#111317",
                  borderColor: "rgba(255,255,255,0.08)",
                  color: "#A1A6B2",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> ERROR 404
              </div>

              <span
                aria-hidden="true"
                className="block text-[80px] sm:text-[120px] md:text-[140px] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-4 sm:mb-6"
              >
                404
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold mb-6 text-[#FFFFFF] tracking-tight leading-tight max-w-[900px]">
                This Page Doesn&apos;t Exist
              </h1>

              <p
                className="text-[15px] sm:text-[17px] md:text-[19px] max-w-[700px] mx-auto leading-relaxed"
                style={{ color: "#A1A6B2" }}
              >
                The link may be broken, the page may have moved, or the address may have been
                mistyped. Here is where to go instead.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mt-8">
                <Link
                  href="/"
                  className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-all hover:scale-105"
                >
                  Back to Home <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 text-white font-semibold hover:bg-white/5 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Popular pages */}
            <div>
              <div className="text-center mb-10 sm:mb-16">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-4 tracking-wider"
                  style={{
                    backgroundColor: "#111317",
                    borderColor: "rgba(255,255,255,0.08)",
                    color: "#A1A6B2",
                  }}
                >
                  POPULAR PAGES
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                  Where You Probably Meant to Go
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
                {popularPages.map((page) => {
                  const Icon = page.icon
                  return (
                    <Link
                      key={page.href}
                      href={page.href}
                      className="group flex flex-col rounded-[24px] p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden"
                      style={{
                        backgroundColor: "#111317",
                        border: "1px solid rgba(255,255,255,0.08)",
                        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
                      }}
                    >
                      <div className="absolute inset-0 bg-[#16181D] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="flex flex-col h-full relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform mb-6">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-[17px] font-semibold text-white mb-2 inline-flex items-center gap-1.5">
                          {page.title}
                          <ArrowRight className="w-4 h-4 text-white/50 transition-transform duration-300 group-hover:translate-x-1" />
                        </h3>
                        <p className="text-[13.5px] text-slate-400 leading-relaxed">
                          {page.description}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </main>

        <Footer animate={false} />
      </div>
    </div>
  )
}
