import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Mail, Phone } from "lucide-react"

export const metadata = {
  title: "Privacy Policy | How AS Scale Collects and Protects Your Data",
  description:
    "Read the AS Scale privacy policy: what personal data we collect through this website, how contact form submissions are handled, the third-party services we rely on, and your rights under India's DPDP Act and the GDPR.",
  keywords:
    "AS Scale Privacy Policy, Data Protection, DPDP Act 2023, GDPR, Personal Data, Contact Form Data, Cookies, Data Retention, AI Automation Agency Privacy",
  alternates: { canonical: "/privacy" },
}

const LAST_UPDATED = "August 23, 2026"

const CONTACT_EMAIL = "mohammedadnanhussain@asscale.com"
const CONTACT_PHONE = "+91 93906 24977"
const CONTACT_PHONE_HREF = "tel:+919390624977"

type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }

type PolicySection = {
  id: string
  heading: string
  blocks: Block[]
}

// Every claim below is true of the current codebase. The contact form emails
// submissions through Resend (app/api/contact/route.ts) and writes to no
// database; the telemetry is Vercel Speed Insights plus a Google Tag Manager
// container (components/google-tag-manager.tsx), both mounted in
// app/layout.tsx. If any of that changes — including which tags are published
// inside the GTM container — this page must change with it.
const policySections: PolicySection[] = [
  {
    id: "introduction",
    heading: "1. Introduction",
    blocks: [
      {
        type: "p",
        text: "AS Scale (“AS Scale”, “we”, “us”, or “our”) is an AI automation agency that helps businesses automate repetitive work and scale through intelligent systems. We take the privacy of everyone who visits our website seriously, and we would rather tell you exactly what happens to your information than hide it behind boilerplate.",
      },
      {
        type: "p",
        text: "This Privacy Policy explains what personal data we collect through asscale.com, why we collect it, who processes it on our behalf, and what rights you have over it. It applies to this website and to enquiries you send us through it. It does not cover any third-party website we may link to.",
      },
      {
        type: "p",
        text: "By using this website or submitting our contact form, you agree to the practices described in this policy.",
      },
    ],
  },
  {
    id: "information-we-collect",
    heading: "2. Information We Collect",
    blocks: [
      {
        type: "h3",
        text: "Information you give us directly",
      },
      {
        type: "p",
        text: "When you submit the contact form on our website, we collect only the fields on that form:",
      },
      {
        type: "list",
        items: [
          "First name and last name",
          "Email address",
          "Phone number (optional — the form works without it)",
          "The message you write to us",
        ],
      },
      {
        type: "p",
        text: "If you contact us by email or phone instead, we receive whatever information you choose to include in that message.",
      },
      {
        type: "h3",
        text: "Information collected automatically",
      },
      {
        type: "list",
        items: [
          "Performance and usage telemetry collected by Vercel Speed Insights — page load timings, approximate location at country level, browser and device type. This is aggregated performance data used to keep the site fast; it is not used to build a profile of you.",
          "Standard web server logs kept by our hosting provider, which may include your IP address, the pages requested, and timestamps. These are ordinary operational records.",
          "Measurement data collected through Google Tag Manager, which we use to load and manage the measurement tags running on this site. Depending on the tags active in our container, this may include the pages you visit, the referring website, and general information about your browser and device. Section 6 explains this in more detail.",
        ],
      },
      {
        type: "h3",
        text: "What we do not collect",
      },
      {
        type: "p",
        text: "We do not collect payment card details, bank or financial information, government identifiers, health information, or any other special category or sensitive personal data through this website. We do not sell the data described above, and we do not use it to build advertising profiles or to target you across other websites.",
      },
    ],
  },
  {
    id: "how-we-use-information",
    heading: "3. How We Use Your Information",
    blocks: [
      {
        type: "p",
        text: "We use the information described above for a short and specific list of purposes:",
      },
      {
        type: "list",
        items: [
          "To read and respond to the enquiry you sent us.",
          "To discuss your requirements, prepare proposals, and deliver services if you decide to work with us.",
          "To follow up on an ongoing conversation or existing client relationship.",
          "To monitor and improve the performance, reliability, and security of this website.",
          "To meet any legal or regulatory obligation that applies to us.",
        ],
      },
      {
        type: "p",
        text: "We do not use your contact details to send marketing newsletters or promotional campaigns, and we do not add you to a mailing list because you filled in the contact form.",
      },
      {
        type: "h3",
        text: "Legal basis for processing",
      },
      {
        type: "p",
        text: "Under India's Digital Personal Data Protection Act, 2023, we process your personal data on the basis of the consent you give when you voluntarily submit the contact form, and for the legitimate uses permitted by that Act. For visitors in the EU, EEA, or UK, our legal bases under the GDPR are your consent and our legitimate interest in responding to business enquiries and maintaining a secure, functioning website. Where we process data to perform a contract with you, that is our basis for doing so.",
      },
    ],
  },
  {
    id: "storage-and-retention",
    heading: "4. Storage and Retention",
    blocks: [
      {
        type: "p",
        text: "This is worth stating plainly: this website does not maintain a customer database. When you submit the contact form, your message is transmitted by email through our email delivery provider and arrives in our business inbox. Nothing is written to a database, CRM, or data warehouse by the website itself.",
      },
      {
        type: "p",
        text: "That means your enquiry is retained in our email inbox for as long as it is needed — to answer your question, to serve you as a client, or to keep a record of a business relationship. Once an enquiry is closed and there is no ongoing relationship or legal reason to keep it, we delete it. If you would like us to delete your enquiry sooner, ask us and we will.",
      },
      {
        type: "p",
        text: "Performance telemetry and server logs are retained by the respective providers according to their own retention schedules and are not linked back to your enquiry.",
      },
    ],
  },
  {
    id: "sharing-and-third-parties",
    heading: "5. Sharing and Third-Party Services",
    blocks: [
      {
        type: "p",
        text: "We do not sell, rent, trade, or otherwise share your personal data with advertisers, data brokers, or any third party for their own marketing purposes. Ever.",
      },
      {
        type: "p",
        text: "We do rely on a small number of service providers to operate this website. Each one processes data only to provide its service to us:",
      },
      {
        type: "list",
        items: [
          "Resend — delivers contact form submissions to our inbox as email. Your form contents pass through this service in transit.",
          "Vercel Speed Insights — collects the aggregated website performance telemetry described in Section 2.",
          "Google (Google Tag Manager) — loads and manages the measurement tags running on this website. Google processes the request data needed to serve the container and to operate whichever tags we have published inside it.",
          "Hostinger — hosts this website and maintains the associated server logs.",
        ],
      },
      {
        type: "p",
        text: "We may also disclose information where we are legally required to do so — for example in response to a valid legal process, or to establish, exercise, or defend a legal claim, or to protect the safety and rights of AS Scale or others.",
      },
    ],
  },
  {
    id: "cookies",
    heading: "6. Cookies and Tracking",
    blocks: [
      {
        type: "p",
        text: "This website uses Google Tag Manager. Tag Manager is a container: it does not measure anything by itself, it loads the measurement tags we choose to publish into it. Those tags, and any cookies or similar identifiers they set in your browser, are what actually collect data — so what is set depends on which tags are live in our container at the time you visit.",
      },
      {
        type: "p",
        text: "We use it for measurement — understanding how people find and move through this site so we can improve it. We do not use it to sell your data or to build an advertising profile of you. Your browser will also still make the ordinary technical requests needed to load and display pages, and our hosting and performance providers process those requests as described above.",
      },
      {
        type: "p",
        text: "You can control this yourself. Most browsers let you block or delete cookies through their settings, and browser-level tracking protection or an ad blocker will generally stop the container from loading at all. The site works normally either way. If we introduce tags that require your prior consent under the law that applies to you, we will ask for that consent properly and update this policy before doing so.",
      },
    ],
  },
  {
    id: "your-rights",
    heading: "7. Your Rights",
    blocks: [
      {
        type: "h3",
        text: "If you are in India — Digital Personal Data Protection Act, 2023",
      },
      {
        type: "list",
        items: [
          "The right to access a summary of the personal data we hold about you and how it is being processed.",
          "The right to correct inaccurate or misleading data, and to complete or update incomplete data.",
          "The right to have your personal data erased once it is no longer needed for the purpose it was collected for.",
          "The right to withdraw the consent you gave, at any time and as easily as you gave it.",
          "The right to nominate another individual to exercise these rights on your behalf in the event of your death or incapacity.",
          "The right to grievance redressal — raise a complaint with us first, and escalate to the Data Protection Board of India if you are not satisfied with our response.",
        ],
      },
      {
        type: "h3",
        text: "If you are in the EU, EEA, or UK — GDPR and UK GDPR",
      },
      {
        type: "list",
        items: [
          "The right of access to your personal data and to receive a copy of it.",
          "The right to rectification of inaccurate or incomplete data.",
          "The right to erasure (the “right to be forgotten”).",
          "The right to restrict processing in certain circumstances.",
          "The right to data portability — to receive your data in a structured, machine-readable format.",
          "The right to object to processing based on our legitimate interests.",
          "The right to withdraw consent at any time, without affecting processing already carried out.",
          "The right to lodge a complaint with your local supervisory authority.",
        ],
      },
      {
        type: "h3",
        text: "International transfers",
      },
      {
        type: "p",
        text: "Some of the service providers listed in Section 5 operate servers outside India and outside the EEA. Where your personal data is transferred internationally, we rely on those providers' own safeguards and contractual commitments to keep it protected to the standard described in this policy.",
      },
      {
        type: "p",
        text: "To exercise any of these rights, contact us using the details in Section 11. We will respond within a reasonable period, and we will not charge you for making a request.",
      },
    ],
  },
  {
    id: "data-security",
    heading: "8. Data Security",
    blocks: [
      {
        type: "p",
        text: "This website is served over HTTPS, so information you submit through the contact form is encrypted in transit. Enquiries arrive in an access-controlled business inbox, and access to that inbox and to our hosting infrastructure is limited to authorised personnel.",
      },
      {
        type: "p",
        text: "We should be honest about the limits of this: no method of transmission over the internet and no method of electronic storage is completely secure. We take reasonable and appropriate measures to protect your information, but we cannot guarantee absolute security. Please avoid sending confidential or sensitive information through a website contact form.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    heading: "9. Children's Privacy",
    blocks: [
      {
        type: "p",
        text: "Our services are intended for businesses and are not directed at children. We do not knowingly collect personal data from anyone under the age of 18. If you believe a child has submitted personal data to us, contact us and we will delete it promptly.",
      },
    ],
  },
  {
    id: "changes",
    heading: "10. Changes to This Policy",
    blocks: [
      {
        type: "p",
        text: "We may update this Privacy Policy as our services, tools, or legal obligations change. When we do, we will revise the “Last updated” date shown at the top of this page and publish the new version here. Significant changes will be described clearly rather than slipped in quietly. We encourage you to review this page occasionally.",
      },
    ],
  },
]

export default function PrivacyPolicyPage() {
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
        "@type": "WebPage",
        "@id": "https://asscale.com/privacy#webpage",
        "url": "https://asscale.com/privacy",
        "name": "Privacy Policy | How AS Scale Collects and Protects Your Data",
        "description":
          "The AS Scale privacy policy: what personal data we collect through this website, how contact form submissions are handled, the third-party services we rely on, and your rights under India's DPDP Act and the GDPR.",
        "isPartOf": {
          "@id": "https://asscale.com/#website",
        },
        "about": {
          "@id": "https://asscale.com/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/privacy#breadcrumb",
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
            "name": "Privacy Policy",
            "item": "https://asscale.com/privacy",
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

            {/* Narrower than the marketing pages — this is single-column reading copy. */}
            <div className="max-w-[900px] mx-auto relative z-10">

              {/* Hero Section */}
              <div className="text-center mb-12 sm:mb-16 mt-4 sm:mt-8 flex flex-col items-center animate-fade-in-up">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                  style={{
                    backgroundColor: "#111317",
                    borderColor: "rgba(255,255,255,0.08)",
                    color: "#A1A6B2",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span>
                  PRIVACY POLICY
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold mb-6 text-[#FFFFFF] tracking-tight leading-tight max-w-[800px]">
                  Your Data, Handled Simply and Transparently
                </h1>
                <p
                  className="text-[15px] sm:text-[17px] md:text-[19px] max-w-[700px] mx-auto leading-relaxed"
                  style={{ color: "#A1A6B2" }}
                >
                  We collect very little, we store none of it in a database, and we never sell any of it. This page explains exactly what happens to the information you share with AS Scale.
                </p>
                <p className="mt-6 text-sm text-slate-400">Last updated: {LAST_UPDATED}</p>
              </div>

              {/* Policy Sections */}
              <div className="space-y-5 sm:space-y-6">
                {policySections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="rounded-[24px] p-6 sm:p-8 md:p-10"
                    style={{
                      backgroundColor: "#111317",
                      border: "1px solid rgba(255,255,255,0.08)",
                      boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
                    }}
                  >
                    <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 tracking-tight">
                      {section.heading}
                    </h2>
                    <div
                      className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed"
                      style={{ color: "#A1A6B2" }}
                    >
                      {section.blocks.map((block, index) => {
                        if (block.type === "h3") {
                          return (
                            <h3
                              key={index}
                              className="text-[17px] font-semibold text-white pt-2"
                            >
                              {block.text}
                            </h3>
                          )
                        }

                        if (block.type === "list") {
                          return (
                            <ul
                              key={index}
                              className="list-disc pl-5 space-y-2 marker:text-white/30"
                            >
                              {block.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )
                        }

                        return <p key={index}>{block.text}</p>
                      })}
                    </div>
                  </section>
                ))}

                {/* Contact section — rendered inline rather than as data because it
                    carries real mailto/tel links and an internal route. */}
                <section
                  id="contact"
                  className="rounded-[24px] p-6 sm:p-8 md:p-10"
                  style={{
                    backgroundColor: "#111317",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
                  }}
                >
                  <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 tracking-tight">
                    11. Contact and Grievance Redressal
                  </h2>
                  <div
                    className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed"
                    style={{ color: "#A1A6B2" }}
                  >
                    <p>
                      If you have a question about this policy, want to exercise any of the rights in Section 7, or wish to raise a complaint about how we have handled your personal data, please get in touch. Data protection requests and grievances are handled directly by Mohammed Adnan Hussain, Founder of AS Scale.
                    </p>
                    <div className="flex flex-col gap-3 pt-1">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="inline-flex items-center gap-3 min-h-[44px] text-white hover:text-slate-300 transition-colors break-all"
                      >
                        <Mail className="w-4 h-4 shrink-0 text-white/50" />
                        {CONTACT_EMAIL}
                      </a>
                      <a
                        href={CONTACT_PHONE_HREF}
                        className="inline-flex items-center gap-3 min-h-[44px] text-white hover:text-slate-300 transition-colors"
                      >
                        <Phone className="w-4 h-4 shrink-0 text-white/50" />
                        {CONTACT_PHONE}
                      </a>
                    </div>
                    <p>
                      You can also reach us through our{" "}
                      <Link
                        href="/contact-us"
                        className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
                      >
                        contact page
                      </Link>
                      . We aim to acknowledge every data protection request promptly and resolve it within a reasonable period.
                    </p>
                    <p>
                      AS Scale operates from India. This Privacy Policy is governed by the laws of India, including the Digital Personal Data Protection Act, 2023, without prejudice to the rights available to visitors under the GDPR and UK GDPR as set out in Section 7.
                    </p>
                  </div>
                </section>
              </div>

              {/* CTA Section */}
              <div className="mt-12 sm:mt-16 p-6 sm:p-10 md:p-14 rounded-[24px] sm:rounded-[32px] bg-gradient-to-br from-[#111317] to-[#0A0C10] border border-white/10 text-center relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                    Questions About Your Data?
                  </h2>
                  <p className="text-[15px] sm:text-[16px] text-slate-300 mb-8 leading-relaxed">
                    Ask us anything about how we handle your information — or tell us about the work you want automated. Either way, we will get back to you.
                  </p>
                  <div className="flex justify-center">
                    <Link
                      href="/contact-us"
                      className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-all hover:scale-105"
                    >
                      Get in Touch <ArrowRight className="w-5 h-5" />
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
