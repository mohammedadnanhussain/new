import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { CALENDAR_BOOKING_URL } from "@/lib/constants"
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  GitBranch,
  Quote,
  Repeat,
  TrendingUp,
  Users,
} from "lucide-react"

export const metadata = {
  title: "About Us | The AI Automation Agency Built to Simplify Business | AS Scale",
  description:
    "Learn the story behind AS Scale, meet founder Mohammed Adnan Hussain, and see how we design practical AI automation that solves real operational problems for businesses.",
  keywords:
    "About AS Scale, AI Automation Agency, Mohammed Adnan Hussain, AS Scale Founder, AI Automation Company, AI Agents, Workflow Automation, Business Process Automation, Intelligent Automation, AI Consulting",
  alternates: { canonical: "/about-us" },
}

// FOUNDER PHOTO — 800x800, 48KB.
// NOTE: next.config.mjs sets images.unoptimized, so this file ships at its original
// weight with no resizing. Keep any replacement square and under ~150KB.
// Set to null to fall back to the monogram placeholder.
const founderPhotoSrc: string | null = "/images/founder-mohammed-adnan-hussain.jpg"

const adoptionBlockers = [
  "Unclear AI strategies",
  "Disconnected software systems",
  "Complex implementation processes",
  "High development costs",
  "Lack of technical expertise",
  "Difficulty measuring return on investment (ROI)",
]

const founderSkills = [
  "Digital Marketing",
  "SEO",
  "Performance Marketing",
  "Artificial Intelligence",
  "AI Agents",
  "Workflow Automation",
  "Business Process Optimization",
  "Intelligent Software Systems",
]

const differentiators = [
  {
    icon: Clock,
    question: "What processes consume the most time?",
    detail: "We audit where the hours actually go before proposing a single automation.",
  },
  {
    icon: Repeat,
    question: "Where are employees performing repetitive work?",
    detail: "Manual, rules-based work is the fastest path to measurable ROI.",
  },
  {
    icon: GitBranch,
    question: "Which workflows create operational bottlenecks?",
    detail: "Bottlenecks between disconnected systems are usually the real problem.",
  },
  {
    icon: Users,
    question: "How can customer experiences be improved?",
    detail: "Faster responses and 24/7 availability compound into retention.",
  },
  {
    icon: TrendingUp,
    question: "What measurable improvements can automation deliver?",
    detail: "If we cannot measure the gain, we do not recommend the build.",
  },
]

const approachSteps = [
  {
    number: "01",
    title: "Understand the Business",
    description: "We begin by learning about your organization, processes, challenges, and objectives.",
  },
  {
    number: "02",
    title: "Identify Opportunities",
    description:
      "Next, we analyze workflows to identify where AI can improve efficiency, reduce costs, and eliminate repetitive work.",
  },
  {
    number: "03",
    title: "Design the Solution",
    description: "Our team develops an automation strategy tailored to your business requirements.",
  },
  {
    number: "04",
    title: "Implementation",
    description: "We build, integrate, and test the solution to ensure seamless operation.",
  },
  {
    number: "05",
    title: "Optimization",
    description:
      "After deployment, we continuously evaluate performance and refine workflows to maximize results.",
  },
]

const industries = [
  "Small Businesses",
  "Startups",
  "Marketing Agencies",
  "Healthcare Organizations",
  "Educational Institutions",
  "Real Estate Companies",
  "Financial Services",
  "E-commerce Businesses",
  "Manufacturing",
  "Professional Service Firms",
  "Technology Companies",
  "Enterprises",
]

export default function AboutUsPage() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://asscale.com/#organization",
        "name": "AS Scale",
        "url": "https://asscale.com",
        "logo": "https://asscale.com/logo.webp",
        "description":
          "AS Scale helps businesses automate repetitive work with AI and scale through intelligent automation, delivering AI agents, voice AI, workflow automation, and custom software.",
        "founder": {
          "@id": "https://asscale.com/#person",
        },
        "slogan": "Scale Your Business With Us.",
      },
      {
        "@type": "WebSite",
        "@id": "https://asscale.com/#website",
        "url": "https://asscale.com",
        "name": "AS Scale",
        "publisher": {
          "@id": "https://asscale.com/#organization",
        },
      },
      {
        "@type": "AboutPage",
        "@id": "https://asscale.com/about-us#webpage",
        "url": "https://asscale.com/about-us",
        "name": "About Us | The AI Automation Agency Built to Simplify Business | AS Scale",
        "description":
          "Learn about AS Scale, the story behind the company, founder Mohammed Adnan Hussain, our approach to AI automation, and the industries we serve.",
        "isPartOf": {
          "@id": "https://asscale.com/#website",
        },
        "mainEntity": {
          "@id": "https://asscale.com/#organization",
        },
      },
      {
        "@type": "Person",
        "@id": "https://asscale.com/#person",
        "name": "Mohammed Adnan Hussain",
        "jobTitle": "Founder",
        "image": "https://asscale.com/images/founder-mohammed-adnan-hussain.jpg",
        "description":
          "Founder of AS Scale, a technology entrepreneur and final-year Computer Science & Engineering student focused on helping businesses solve real operational problems using intelligent AI automation.",
        "worksFor": {
          "@id": "https://asscale.com/#organization",
        },
        "knowsAbout": [
          "Artificial Intelligence",
          "AI Agents",
          "Workflow Automation",
          "Business Process Optimization",
          "Intelligent Software Systems",
          "Digital Marketing",
          "Search Engine Optimization",
          "Performance Marketing",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/about-us#breadcrumb",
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
            "name": "About Us",
            "item": "https://asscale.com/about-us",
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
      <div className="min-h-screen flex flex-col text-white font-sans selection:bg-white/20 bg-transparent">
        <div className="relative z-10 flex flex-col flex-grow">
          <GlassmorphismNav />

          <main className="flex-grow pt-28 sm:pt-36 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto relative z-10">

              {/* Hero Section */}
              <div className="text-center mb-14 sm:mb-24 mt-4 sm:mt-8 flex flex-col items-center animate-fade-in-up">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                  style={{
                    backgroundColor: "#111317",
                    borderColor: "rgba(255,255,255,0.08)",
                    color: "#A1A6B2",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> ABOUT AS SCALE
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold mb-6 text-[#FFFFFF] tracking-tight leading-tight max-w-[900px]">
                  We Help Businesses Automate Repetitive Work and Scale With AI
                </h1>

                <p className="text-[15px] sm:text-[17px] md:text-[19px] max-w-[700px] mx-auto leading-relaxed" style={{ color: "#A1A6B2" }}>
                  AS Scale was built on one belief — technology should simplify business, not complicate it. We design practical AI automation that solves real operational problems and delivers measurable results.
                </p>
              </div>

              {/* Meet the Founder */}
              <div className="mb-20 sm:mb-32">
                <div className="text-center mb-10 sm:mb-16">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                    style={{
                      backgroundColor: "#111317",
                      borderColor: "rgba(255,255,255,0.08)",
                      color: "#A1A6B2",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> MEET THE FOUNDER
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                    Mohammed Adnan Hussain
                  </h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-[16px]">Founder, AS Scale.</p>
                </div>

                <div
                  className="rounded-[24px] p-6 sm:p-8 md:p-10 relative overflow-hidden"
                  style={{
                    backgroundColor: "#111317",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr] gap-6 sm:gap-10 items-start">
                    {/* Photo / placeholder — the wrapper owns the box so swapping in
                        the real photo causes no layout shift. */}
                    <div className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] md:w-[220px] md:h-[220px] lg:w-[260px] lg:h-[260px] mx-auto md:mx-0 shrink-0">
                      {founderPhotoSrc ? (
                        <Image
                          src={founderPhotoSrc}
                          alt="Mohammed Adnan Hussain, Founder of AS Scale"
                          width={800}
                          height={800}
                          className="w-full h-full rounded-[20px] object-cover border border-white/10"
                        />
                      ) : (
                        <div
                          className="w-full h-full rounded-[20px] border border-dashed border-white/20 bg-white/[0.03] flex flex-col items-center justify-center text-center px-4"
                          aria-label="Founder photo placeholder"
                        >
                          <span className="text-[34px] sm:text-[40px] font-semibold text-white/70 tracking-tight">
                            MA
                          </span>
                          <span className="mt-2 text-[11px] uppercase tracking-wider text-slate-500">
                            Photo coming soon
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Bio */}
                    <div className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed" style={{ color: "#A1A6B2" }}>
                      <p>
                        Behind AS Scale is <strong className="text-white">Mohammed Adnan Hussain</strong> — a technology enthusiast, entrepreneur, and final-year Computer Science &amp; Engineering (CSE) student committed to helping businesses unlock the power of artificial intelligence.
                      </p>
                      <p>
                        While pursuing his engineering degree, his interest moved beyond academics into solving real business challenges with technology.
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {founderSkills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <p>
                        Over the past <strong className="text-white">1.2 years</strong>, he has explored how AI transforms business operations, and observed that organisations of every size lose time and resources to repetitive manual processes and disconnected workflows.
                      </p>

                      <p className="text-[17px] sm:text-[19px] font-semibold text-white italic border-l-2 border-white/20 pl-4">
                        "To help businesses solve real operational problems using intelligent AI automation."
                      </p>
                    </div>
                  </div>
                </div>

                {/* Philosophy */}
                <div className="max-w-3xl mx-auto mt-8 sm:mt-10">
                  <div className="p-6 sm:p-8 rounded-[20px] bg-[#111317] border border-white/10 shadow-lg text-center">
                    <Quote className="w-6 h-6 mx-auto mb-4 text-white/30" />
                    <p className="text-[18px] sm:text-[22px] font-medium text-white italic">
                      "Technology should simplify business, not complicate it."
                    </p>
                  </div>
                </div>

                <p className="text-[20px] sm:text-[22px] font-semibold text-white text-center mt-8">
                  Scale Your Business With Us.
                </p>
              </div>

              {/* Our Story */}
              <div className="mb-20 sm:mb-32">
                <div className="text-center mb-10 sm:mb-16">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                    style={{
                      backgroundColor: "#111317",
                      borderColor: "rgba(255,255,255,0.08)",
                      color: "#A1A6B2",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> OUR STORY
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                    Built to Solve One Problem: Inefficiency
                  </h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-[16px]">
                    Every successful company begins with a purpose. AS Scale began with a problem worth solving.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
                  {/* Narrative */}
                  <div>
                    <div className="space-y-5 text-[15px] sm:text-[16px] leading-relaxed" style={{ color: "#A1A6B2" }}>
                      <p>
                        Across industries, businesses invest countless hours in repetitive tasks — responding to customer inquiries, managing leads, entering data, generating reports, scheduling appointments and coordinating internal operations. These activities are necessary, but they consume time that could be spent on innovation and growth.
                      </p>
                      <p>
                        At the same time, AI has advanced rapidly. Modern models can understand language, analyse information, automate workflows and assist employees around the clock. Yet most organisations still remain uncertain about how to adopt AI effectively.
                      </p>
                      <p>
                        AS Scale was created to bridge that gap — to make AI practical, accessible, and focused on tangible business outcomes rather than unnecessary complexity.
                      </p>
                    </div>

                    <div className="mt-6 pl-4 sm:pl-5 border-l-2 border-white/20 space-y-1">
                      <p className="text-[16px] sm:text-[17px] font-semibold text-white">
                        We don't believe in technology for technology's sake.
                      </p>
                      <p className="text-[16px] sm:text-[17px] font-semibold text-white">
                        We believe in technology that helps businesses grow.
                      </p>
                    </div>
                  </div>

                  {/* Adoption blockers card */}
                  <div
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
                        <AlertTriangle className="w-6 h-6" />
                      </div>

                      <h3 className="text-[17px] font-semibold text-white mb-2">Why AI adoption stalls</h3>
                      <p className="text-[13.5px] text-slate-400 leading-relaxed mb-6">
                        The six blockers we hear most often.
                      </p>

                      <div className="space-y-3">
                        {adoptionBlockers.map((blocker) => (
                          <div key={blocker} className="flex items-start gap-2.5 text-[14px]" style={{ color: "#D1D5DB" }}>
                            <CheckCircle2 className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                            <span>{blocker}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mission Quote */}
              <div className="mb-20 sm:mb-32">
                <div className="max-w-3xl mx-auto">
                  <div className="p-6 sm:p-8 rounded-[20px] bg-[#111317] border border-white/10 shadow-lg text-center">
                    <Quote className="w-6 h-6 mx-auto mb-4 text-white/30" />
                    <p className="text-[18px] sm:text-[22px] font-medium text-white italic">
                      "Helping businesses automate repetitive work with AI and scale through intelligent automation."
                    </p>
                  </div>
                  <p className="text-center text-[13px] tracking-wider uppercase text-slate-500 mt-4">
                    Our Mission
                  </p>
                </div>
              </div>

              {/* What Makes Us Different */}
              <div className="mb-20 sm:mb-32">
                <div className="text-center mb-10 sm:mb-16">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                    style={{
                      backgroundColor: "#111317",
                      borderColor: "rgba(255,255,255,0.08)",
                      color: "#A1A6B2",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> OUR APPROACH TO AI
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                    What Makes AS Scale Different
                  </h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-[16px]">
                    The AI industry moves fast, and many providers lead with technology. We lead with the business outcome. Before recommending any solution, we ask five questions.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
                  {differentiators.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.question}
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
                          <h3 className="text-[17px] font-semibold text-white mb-2">{item.question}</h3>
                          <p className="text-[13.5px] text-slate-400 leading-relaxed">{item.detail}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <p
                  className="text-center text-[14.5px] leading-relaxed max-w-3xl mx-auto mt-8 sm:mt-10"
                  style={{ color: "#A1A6B2" }}
                >
                  Instead of generic automation packages, we design solutions around each organisation's goals, workflows and long-term growth strategy. Our success is measured not by the number of automations we build, but by the value those automations create.
                </p>
              </div>

              {/* Our Approach */}
              <div className="mb-20 sm:mb-32">
                <div className="text-center mb-10 sm:mb-16">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-4 tracking-wider"
                    style={{
                      backgroundColor: "#111317",
                      borderColor: "rgba(255,255,255,0.08)",
                      color: "#A1A6B2",
                    }}
                  >
                    HOW WE WORK
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                    How Every Engagement Works
                  </h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-[16px]">
                    A structured process designed to maximise business value at every stage.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
                  {approachSteps.map((step) => (
                    <div
                      key={step.number}
                      className="p-6 rounded-[20px] bg-[#111317] border border-white/10 flex flex-col relative"
                    >
                      <span className="text-3xl font-bold text-white/30 mb-4 font-mono">{step.number}</span>
                      <h3 className="text-[17px] font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-[13.5px] text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Industries We Serve */}
              <div className="mb-20 sm:mb-32">
                <div className="text-center mb-10 sm:mb-16">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-4 tracking-wider"
                    style={{
                      backgroundColor: "#111317",
                      borderColor: "rgba(255,255,255,0.08)",
                      color: "#A1A6B2",
                    }}
                  >
                    WHO WE WORK WITH
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                    Industries We Serve
                  </h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-[16px]">
                    AI has applications in virtually every industry. These are the sectors we work with most.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto">
                  {industries.map((industry) => (
                    <span
                      key={industry}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-[13px] sm:text-[14px] font-medium"
                      style={{
                        backgroundColor: "#111317",
                        borderColor: "rgba(255,255,255,0.08)",
                        color: "#A1A6B2",
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span>
                      {industry}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Section */}
              <div className="p-6 sm:p-10 md:p-14 rounded-[24px] sm:rounded-[32px] bg-gradient-to-br from-[#111317] to-[#0A0C10] border border-white/10 text-center relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                    Ready to Scale Your Business With Us?
                  </h2>
                  <p className="text-[15px] sm:text-[16px] text-slate-300 mb-8 leading-relaxed">
                    Let's discuss your goals, identify automation opportunities, and design intelligent solutions that save time, reduce costs, and support long-term growth.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                    <a
                      href={CALENDAR_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-all hover:scale-105"
                    >
                      Book a Free Consultation <ArrowRight className="w-5 h-5" />
                    </a>
                    <Link
                      href="/services"
                      className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 text-white font-semibold hover:bg-white/5 transition-all"
                    >
                      Explore Our Services
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  )
}
