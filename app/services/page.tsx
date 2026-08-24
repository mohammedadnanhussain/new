import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { CALENDAR_BOOKING_URL } from "@/lib/constants"
import { 
  Bot, 
  Mic, 
  Cpu, 
  Workflow, 
  Code2, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Clock, 
  BarChart3, 
  ShieldCheck 
} from "lucide-react"

export const metadata = {
  title: "Services | AI Automation, AI Agents & Custom Software | AS Scale",
  description: "Explore AS Scale's AI automation services: AI Agents, AI Voice Receptionists, Workflow Automation, Custom Software, and Seamless Business Integrations.",
  keywords: "AI Services, AI Automation, AI Agents, AI Voice Agents, Workflow Automation, Custom Software Development, Business Integrations, AS Scale",
  alternates: { canonical: "/services" },
}

const services = [
  {
    id: "ai-automation",
    icon: Cpu,
    title: "AI Automation Solutions",
    badge: "Process Efficiency",
    description: "Eliminate repetitive manual tasks, streamline operations, and boost team productivity with custom AI workflow automation.",
    features: [
      "Automated data entry & processing",
      "AI-powered document extraction",
      "Automated report generation",
      "Internal operational coordination",
    ],
  },
  {
    id: "ai-agents",
    icon: Bot,
    title: "Autonomous AI Agents",
    badge: "24/7 Digital Workforce",
    description: "Intelligent AI agents designed to handle customer inquiries, qualify leads, and perform multi-step tasks contextually.",
    features: [
      "Instant 24/7 customer support",
      "Automated lead qualification",
      "Internal knowledge base search",
      "Document analysis & summary",
    ],
  },
  {
    id: "voice-ai",
    icon: Mic,
    title: "AI Voice Receptionists",
    badge: "Voice Automation",
    description: "Human-like conversational AI voice agents that handle incoming phone calls, schedule appointments, and qualify prospects.",
    features: [
      "24/7 call answering & triage",
      "Automated appointment booking",
      "Lead intake & CRM recording",
      "Custom voice persona & scripts",
    ],
  },
  {
    id: "workflow-automation",
    icon: Workflow,
    title: "Cross-Platform Workflow Automation",
    badge: "System Sync",
    description: "Connect your disjointed software tools so data flows automatically between CRM, Email, Slack, and Google Workspace.",
    features: [
      "CRM & Sales pipeline automation",
      "Automated lead notifications",
      "Client onboarding workflows",
      "Automated invoice & billing triggers",
    ],
  },
  {
    id: "custom-software",
    icon: Code2,
    title: "Custom AI Software Development",
    badge: "Tailored Engineering",
    description: "Tailored business software, internal dashboards, and AI web applications built specifically for your unique operational needs.",
    features: [
      "Custom internal management portals",
      "AI analytics & performance dashboards",
      "Custom web & SaaS applications",
      "Scalable API-driven architecture",
    ],
  },
  {
    id: "business-integrations",
    icon: Layers,
    title: "Seamless Business Integrations",
    badge: "Ecosystem Enhancement",
    description: "Enhance your existing software stack with AI capabilities without forcing your team to switch to new platforms.",
    features: [
      "WhatsApp & Slack AI integration",
      "HubSpot & Salesforce automation",
      "Google Workspace & Outlook sync",
      "Custom API & database connectors",
    ],
  },
]

const processSteps = [
  {
    number: "01",
    title: "Discovery & Workflow Audit",
    description: "We analyze your current operations to uncover time-consuming bottlenecks and high-ROI automation opportunities.",
  },
  {
    number: "02",
    title: "Custom Solution Architecture",
    description: "Our engineers design a tailored AI automation strategy and technical blueprint built around your specific business goals.",
  },
  {
    number: "03",
    title: "Development & AI Training",
    description: "We build your AI agents, custom software, and workflows, training them on your brand data and operational guidelines.",
  },
  {
    number: "04",
    title: "Integration & Testing",
    description: "We connect your new AI systems directly into your existing software tools and rigorously test for accuracy and speed.",
  },
  {
    number: "05",
    title: "Deployment & Ongoing Optimization",
    description: "Your AI automation goes live, and we continuously monitor performance to maximize ROI and business scalability.",
  },
]

const faqs = [
  {
    question: "How long does it take to implement an AI automation solution?",
    answer: "Most custom AI workflows and AI Agents are deployed within 1 to 3 weeks depending on the complexity of your systems and requirements.",
  },
  {
    question: "Will AI automation replace our existing software stack?",
    answer: "No. We specialize in integrating AI directly into the tools you already use (CRM, Email, WhatsApp, Slack, databases), enhancing your existing systems without disruption.",
  },
  {
    question: "How do AI Voice Agents work for appointment booking?",
    answer: "Our AI Voice Agents connect to your calendar (e.g. Google Calendar, Calendly) and CRM. When a customer calls, the voice AI speaks naturally, checks availability, confirms details, and logs the meeting automatically.",
  },
  {
    question: "Is custom AI software scalable as our business grows?",
    answer: "Absolutely. All solutions built by AS Scale are engineered with modern, cloud-native architecture designed to easily scale with your team and transaction volume.",
  },
]

export default function ServicesPage() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://asscale.com/#organization",
        "name": "AS Scale",
        "url": "https://asscale.com",
        "logo": "https://asscale.com/logo.webp",
        "description": "AS Scale provides AI automation, AI agents, voice AI receptionists, and custom software development to help businesses scale.",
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
        "@type": "WebPage",
        "@id": "https://asscale.com/services#webpage",
        "url": "https://asscale.com/services",
        "name": "Services | AI Automation, AI Agents & Custom Software | AS Scale",
        "isPartOf": {
          "@id": "https://asscale.com/#website",
        },
      },
      {
        "@type": "Person",
        "@id": "https://asscale.com/#person",
        "name": "Mohammed Adnan Hussain",
        "jobTitle": "Founder",
        "worksFor": {
          "@id": "https://asscale.com/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/services#breadcrumb",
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
            "name": "Services",
            "item": "https://asscale.com/services",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://asscale.com/services#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long does it take to implement an AI automation solution?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most custom AI workflows and AI Agents are deployed within 1 to 3 weeks depending on the complexity of your systems and requirements.",
            },
          },
          {
            "@type": "Question",
            "name": "Will AI automation replace our existing software stack?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. We specialize in integrating AI directly into the tools you already use (CRM, Email, WhatsApp, Slack, databases), enhancing your existing systems without disruption.",
            },
          },
          {
            "@type": "Question",
            "name": "How do AI Voice Agents work for appointment booking?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our AI Voice Agents connect to your calendar (e.g. Google Calendar, Calendly) and CRM. When a customer calls, the voice AI speaks naturally, checks availability, confirms details, and logs the meeting automatically.",
            },
          },
          {
            "@type": "Question",
            "name": "Is custom AI software scalable as our business grows?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Absolutely. All solutions built by AS Scale are engineered with modern, cloud-native architecture designed to easily scale with your team and transaction volume.",
            },
          },
        ],
      },
      {
        "@type": "Service",
        "name": "AI Automation Solutions",
        "serviceType": "AI Automation",
        "provider": {
          "@id": "https://asscale.com/#organization",
        },
        "description": "Eliminate repetitive manual tasks, streamline operations, and boost team productivity with custom AI workflow automation.",
      },
      {
        "@type": "Service",
        "name": "Autonomous AI Agents",
        "serviceType": "AI Agents",
        "provider": {
          "@id": "https://asscale.com/#organization",
        },
        "description": "Intelligent AI agents designed to handle customer inquiries, qualify leads, and perform multi-step tasks contextually.",
      },
      {
        "@type": "Service",
        "name": "AI Voice Receptionists",
        "serviceType": "AI Voice Agents",
        "provider": {
          "@id": "https://asscale.com/#organization",
        },
        "description": "Human-like conversational AI voice agents that handle incoming phone calls, schedule appointments, and qualify prospects 24/7.",
      },
      {
        "@type": "Service",
        "name": "Cross-Platform Workflow Automation",
        "serviceType": "Workflow Automation",
        "provider": {
          "@id": "https://asscale.com/#organization",
        },
        "description": "Connect your disjointed software tools so data flows automatically between CRM, Email, Slack, and Google Workspace.",
      },
      {
        "@type": "Service",
        "name": "Custom AI Software Development",
        "serviceType": "Software Development",
        "provider": {
          "@id": "https://asscale.com/#organization",
        },
        "description": "Tailored business software, internal dashboards, and AI web applications built specifically for unique operational needs.",
      },
      {
        "@type": "Service",
        "name": "Seamless Business Integrations",
        "serviceType": "System Integration",
        "provider": {
          "@id": "https://asscale.com/#organization",
        },
        "description": "Enhance your existing software stack with AI capabilities without forcing your team to switch to new platforms.",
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
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> OUR SERVICES
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold mb-6 text-[#FFFFFF] tracking-tight leading-tight max-w-[900px]">
                  Intelligent AI Solutions Built to Scale Your Business
                </h1>

                <p className="text-[15px] sm:text-[17px] md:text-[19px] max-w-[700px] mx-auto leading-relaxed" style={{ color: "#A1A6B2" }}>
                  From autonomous AI agents and voice receptionists to custom workflow automation and software, we help businesses eliminate manual work and boost operational efficiency.
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mb-20 sm:mb-32">
                {services.map((service, index) => {
                  const Icon = service.icon
                  return (
                    <div
                      key={service.id}
                      className="group flex flex-col rounded-[24px] p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden"
                      style={{
                        backgroundColor: "#111317",
                        border: "1px solid rgba(255,255,255,0.08)",
                        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
                      }}
                    >
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-[#16181D] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="flex flex-col h-full relative z-10">
                        {/* Header Badge & Icon */}
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-slate-300">
                            {service.badge}
                          </span>
                        </div>

                        {/* Title & Description */}
                        <h2 className="text-[22px] font-semibold text-white mb-3 leading-snug">
                          {service.title}
                        </h2>
                        <p className="text-[14.5px] leading-relaxed mb-8" style={{ color: "#A1A6B2" }}>
                          {service.description}
                        </p>

                        {/* Features List */}
                        <div className="mt-auto space-y-3 pt-6 border-t border-white/5">
                          {service.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-2 text-[13.5px]" style={{ color: "#D1D5DB" }}>
                              <CheckCircle2 className="w-4 h-4 text-white/70 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Process Section */}
              <div className="mb-20 sm:mb-32">
                <div className="text-center mb-10 sm:mb-16">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-4 tracking-wider" style={{ backgroundColor: "#111317", borderColor: "rgba(255,255,255,0.08)", color: "#A1A6B2" }}>
                    HOW WE WORK
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                    Our 5-Step Automation Framework
                  </h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-[16px]">
                    We follow a structured engineering approach to ensure your AI systems are reliable, secure, and aligned with your revenue goals.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
                  {processSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-[20px] bg-[#111317] border border-white/10 flex flex-col relative"
                    >
                      <span className="text-3xl font-bold text-white/30 mb-4 font-mono">{step.number}</span>
                      <h3 className="text-[17px] font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-[13.5px] text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs Section */}
              <div className="mb-20 sm:mb-32 max-w-3xl mx-auto">
                <div className="text-center mb-8 sm:mb-12">
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">Frequently Asked Questions</h2>
                  <p className="text-slate-400">Everything you need to know about partnering with AS Scale.</p>
                </div>

                <div className="space-y-4 sm:space-y-6">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="p-5 sm:p-6 rounded-[20px] bg-[#111317] border border-white/10">
                      <h3 className="text-[18px] font-semibold text-white mb-3">{faq.question}</h3>
                      <p className="text-[14.5px] text-slate-400 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Section */}
              <div className="p-6 sm:p-10 md:p-14 rounded-[24px] sm:rounded-[32px] bg-gradient-to-br from-[#111317] to-[#0A0C10] border border-white/10 text-center relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                    Ready to Transform Your Business with AI?
                  </h2>
                  <p className="text-[15px] sm:text-[16px] text-slate-300 mb-8 leading-relaxed">
                    Book a free consultation call with our team. We'll analyze your workflows and design a custom AI automation strategy tailored to your business.
                  </p>
                  <a
                    href={CALENDAR_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-all hover:scale-105"
                  >
                    Book a Free Consultation <ArrowRight className="w-5 h-5" />
                  </a>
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
