import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Mail, Phone } from "lucide-react"
import { CALENDAR_BOOKING_URL } from "@/lib/constants"

export const metadata = {
  title: "Terms & Conditions | Using the AS Scale Website and Services",
  description:
    "The terms and conditions governing your use of the AS Scale website and our AI automation services — acceptable use, enquiries and engagements, intellectual property, disclaimers, and limitation of liability.",
  keywords:
    "AS Scale Terms and Conditions, Terms of Use, Website Terms, AI Automation Agency Terms, Service Agreement, Acceptable Use, Limitation of Liability",
  alternates: { canonical: "/terms" },
}

const LAST_UPDATED = "August 23, 2026"

const CONTACT_EMAIL = "mohammedadnanhussain@asscale.com"
const CONTACT_PHONE = "+91 93906 24977"
const CONTACT_PHONE_HREF = "tel:+919390624977"

// A paragraph may carry a single inline link: put the token {link} in `text`
// where the anchor should appear, and give `link` its href and label.
type Block =
  | { type: "p"; text: string; link?: { href: string; label: string } }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }

type TermsSection = {
  id: string
  heading: string
  blocks: Block[]
}

// Kept deliberately accurate to what this website actually does: it publishes
// information, hosts a blog, and accepts enquiries through a contact form.
// It sells nothing, takes no payments, and has no user accounts. If that
// changes, these terms must change with it.
const termsSections: TermsSection[] = [
  {
    id: "acceptance",
    heading: "1. Acceptance of These Terms",
    blocks: [
      {
        type: "p",
        text: "These Terms & Conditions (“Terms”) govern your access to and use of the AS Scale website at asscale.com (the “Website”) and any information, content, or enquiry facility made available through it. AS Scale (“we”, “us”, or “our”) is an AI automation agency that helps businesses automate repetitive work and scale through intelligent systems.",
      },
      {
        type: "p",
        text: "By accessing, browsing, or using this Website, or by submitting an enquiry through it, you confirm that you have read and agree to be bound by these Terms. If you do not agree with any part of them, please do not use the Website.",
      },
      {
        type: "p",
        text: "If you are using this Website on behalf of a company or other organisation, you confirm that you have the authority to accept these Terms on its behalf, and “you” refers to that organisation.",
      },
    ],
  },
  {
    id: "the-website",
    heading: "2. What This Website Does",
    blocks: [
      {
        type: "p",
        text: "It is worth being clear about the scope of this Website so there is no confusion about what you are agreeing to. This Website:",
      },
      {
        type: "list",
        items: [
          "Publishes information about AS Scale and the services we offer.",
          "Hosts articles and other written content on our blog.",
          "Provides a contact form through which you can send us an enquiry.",
        ],
      },
      {
        type: "p",
        text: "This Website does not sell products, process payments, or take orders. It has no user accounts, logins, or subscriptions, and there is nothing on it to purchase. Any commercial relationship with AS Scale begins with a conversation, not a checkout.",
      },
    ],
  },
  {
    id: "our-services",
    heading: "3. Our Services",
    blocks: [
      {
        type: "p",
        text: "AS Scale designs and builds intelligent automation for businesses. The service areas described on this Website include:",
      },
      {
        type: "list",
        items: [
          "AI automation solutions and strategy",
          "Autonomous AI agents",
          "AI voice receptionists and voice agents",
          "Cross-platform workflow automation",
          "Custom AI software development",
          "Business systems integration and website development",
        ],
      },
      {
        type: "p",
        text: "Descriptions of these services on the Website are provided for general information. They are indicative of what we do, not a fixed specification, and the exact scope of any work we carry out for you will be set out in a separate written proposal or agreement.",
      },
    ],
  },
  {
    id: "enquiries-and-engagements",
    heading: "4. Enquiries, Proposals, and Engagements",
    blocks: [
      {
        type: "p",
        text: "Nothing on this Website constitutes a binding offer to provide services, and no contract is formed simply because you submit the contact form or book a call with us. Submitting an enquiry starts a conversation; it does not commit either of us to anything.",
      },
      {
        type: "p",
        text: "Any engagement between you and AS Scale will be governed by a separate written agreement, proposal, statement of work, or quotation agreed between us. That document will set out the scope of work, deliverables, timelines, fees, payment terms, and ownership of what we build. Where anything in such an agreement conflicts with these Terms, that agreement takes precedence for the work it covers.",
      },
      {
        type: "p",
        text: "Pricing, timelines, and outcomes discussed informally — in an email, on a call, or on this Website — are estimates given in good faith and are not binding until confirmed in a written agreement. We reserve the right to decline any enquiry or project.",
      },
      {
        type: "p",
        text: "When you contact us, you agree to provide accurate and complete information, and not to impersonate any other person or organisation.",
      },
    ],
  },
  {
    id: "acceptable-use",
    heading: "5. Acceptable Use of the Website",
    blocks: [
      {
        type: "p",
        text: "You may use this Website for lawful purposes only. You agree not to:",
      },
      {
        type: "list",
        items: [
          "Use the Website in any way that breaches applicable law or regulation, or that is fraudulent or has a fraudulent purpose or effect.",
          "Submit false, misleading, abusive, defamatory, obscene, or unlawful content through the contact form.",
          "Use the contact form to send unsolicited marketing, spam, chain messages, or bulk enquiries.",
          "Attempt to gain unauthorised access to the Website, the server on which it is stored, or any connected system or database.",
          "Introduce viruses, trojans, worms, logic bombs, or any other material that is malicious or technologically harmful.",
          "Attack the Website via a denial-of-service attack or any similar means.",
          "Scrape, harvest, or systematically extract content or data from the Website by automated means without our prior written consent.",
          "Reproduce, duplicate, copy, resell, or otherwise exploit any part of the Website for commercial purposes without our permission.",
        ],
      },
      {
        type: "p",
        text: "We may suspend or restrict access to the Website, in whole or in part, where we reasonably believe these Terms have been breached, and may report serious breaches to the relevant authorities.",
      },
    ],
  },
  {
    id: "intellectual-property",
    heading: "6. Intellectual Property",
    blocks: [
      {
        type: "p",
        text: "All content on this Website — including text, graphics, logos, the AS Scale name and branding, page design, layout, code, illustrations, and blog articles — is owned by AS Scale or used under licence, and is protected by applicable intellectual property laws.",
      },
      {
        type: "p",
        text: "You may view, download, and print pages from this Website for your own personal or internal business reference. You may not republish, redistribute, sell, or commercially exploit our content, or use it to train machine learning or AI models, without our prior written permission. Where you quote or reference our content, please attribute it to AS Scale.",
      },
      {
        type: "p",
        text: "Ownership of anything we build for you as a client — code, workflows, automations, or other deliverables — is governed by the written agreement covering that work, not by these Terms.",
      },
    ],
  },
  {
    id: "ai-disclaimer",
    heading: "7. Nature of AI and Automation Services",
    blocks: [
      {
        type: "p",
        text: "We build systems that use artificial intelligence, and we think you should understand what that means before relying on them. AI systems are probabilistic, not deterministic: they can produce inaccurate, incomplete, or unexpected output, and their behaviour can change as underlying models and third-party platforms are updated.",
      },
      {
        type: "p",
        text: "Because of this, AI-driven systems we design are intended to support and augment human decision-making, not to replace human judgement or oversight in matters of consequence. You remain responsible for reviewing output before relying on it in legal, financial, medical, safety-critical, or similarly sensitive contexts, and for ensuring that your use of any system we build complies with the laws and regulations that apply to your business.",
      },
      {
        type: "p",
        text: "Any results, efficiency gains, cost savings, or return on investment described on this Website are illustrative examples of what automation can achieve. They are not guarantees, forecasts, or promises of the results you will obtain, which depend on your own processes, data, and circumstances.",
      },
    ],
  },
  {
    id: "third-party",
    heading: "8. Third-Party Services and Links",
    blocks: [
      {
        type: "p",
        text: "This Website relies on third-party providers for hosting, email delivery, and performance measurement, and the solutions we build commonly integrate with third-party platforms such as CRMs, calendars, messaging tools, and AI model providers.",
      },
      {
        type: "p",
        text: "Those services are operated by independent companies under their own terms and pricing. We do not control them, and we are not responsible for their availability, performance, changes to their APIs or pricing, or any interruption they cause. Where a solution we build depends on such a service, your use of it is also subject to that provider's terms.",
      },
      {
        type: "p",
        text: "Any links from this Website to external sites are provided for convenience only and do not imply endorsement. We are not responsible for the content of any external site.",
      },
    ],
  },
  {
    id: "disclaimer",
    heading: "9. Disclaimer of Warranties",
    blocks: [
      {
        type: "p",
        text: "This Website and its content are provided on an “as is” and “as available” basis. While we take reasonable care to keep the information on it accurate and current, we make no representations or warranties of any kind, express or implied, as to its accuracy, completeness, reliability, or fitness for any particular purpose.",
      },
      {
        type: "p",
        text: "Content on this Website — including blog articles — is general information about AI and automation. It is not professional, legal, financial, or technical advice, and you should not act on it without appropriate advice tailored to your situation.",
      },
      {
        type: "p",
        text: "We do not warrant that the Website will be available uninterrupted, secure, or error-free, or that it will be free of viruses or other harmful components. Access may be suspended, withdrawn, or restricted at any time without notice.",
      },
    ],
  },
  {
    id: "liability",
    heading: "10. Limitation of Liability",
    blocks: [
      {
        type: "p",
        text: "To the fullest extent permitted by applicable law, AS Scale shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of profits, revenue, business, goodwill, data, or anticipated savings, arising out of or in connection with your use of — or inability to use — this Website or its content.",
      },
      {
        type: "p",
        text: "Our total aggregate liability arising from your use of this Website shall not exceed a sum equal to the amount, if any, you have paid to AS Scale in respect of the Website. Liability arising from services we deliver under a written agreement is governed by the limitation of liability set out in that agreement.",
      },
      {
        type: "p",
        text: "Nothing in these Terms excludes or limits our liability for fraud, fraudulent misrepresentation, death or personal injury caused by our negligence, or any other liability that cannot lawfully be excluded or limited.",
      },
    ],
  },
  {
    id: "indemnity",
    heading: "11. Indemnity",
    blocks: [
      {
        type: "p",
        text: "You agree to indemnify and hold harmless AS Scale and its personnel against any claims, losses, liabilities, damages, costs, and reasonable legal expenses arising from your breach of these Terms, your misuse of this Website, or your violation of any applicable law or the rights of any third party.",
      },
    ],
  },
  {
    id: "privacy",
    heading: "12. Privacy",
    blocks: [
      {
        type: "p",
        text: "Our handling of personal data is described in our {link}, which forms part of these Terms. It explains what we collect through the contact form, the small number of service providers involved, the fact that this Website maintains no customer database, and your rights under India's Digital Personal Data Protection Act, 2023 and the GDPR.",
        link: { href: "/privacy", label: "Privacy Policy" },
      },
    ],
  },
  {
    id: "changes-and-law",
    heading: "13. Changes, Severability, and Governing Law",
    blocks: [
      {
        type: "p",
        text: "We may revise these Terms from time to time to reflect changes to our services, our tools, or the law. The current version is always the one published on this page, and the “Last updated” date above tells you when it last changed. Continuing to use the Website after a change means you accept the revised Terms.",
      },
      {
        type: "p",
        text: "If any provision of these Terms is found to be invalid or unenforceable, that provision will be limited or removed to the minimum extent necessary, and the remaining provisions will continue in full force.",
      },
      {
        type: "p",
        text: "A failure by us to enforce any right under these Terms is not a waiver of that right.",
      },
      {
        type: "p",
        text: "AS Scale operates from India. These Terms and any dispute arising from them or from your use of this Website are governed by the laws of India, and the courts of India shall have exclusive jurisdiction. Before commencing any formal proceedings, we ask that you contact us so we can try to resolve the matter directly.",
      },
    ],
  },
]

export default function TermsAndConditionsPage() {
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
        "@id": "https://asscale.com/terms#webpage",
        "url": "https://asscale.com/terms",
        "name": "Terms & Conditions | Using the AS Scale Website and Services",
        "description":
          "The terms and conditions governing your use of the AS Scale website and our AI automation services — acceptable use, enquiries and engagements, intellectual property, disclaimers, and limitation of liability.",
        "isPartOf": {
          "@id": "https://asscale.com/#website",
        },
        "about": {
          "@id": "https://asscale.com/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/terms#breadcrumb",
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
            "name": "Terms & Conditions",
            "item": "https://asscale.com/terms",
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
                  TERMS &amp; CONDITIONS
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold mb-6 text-[#FFFFFF] tracking-tight leading-tight max-w-[800px]">
                  The Ground Rules, Written Plainly
                </h1>
                <p
                  className="text-[15px] sm:text-[17px] md:text-[19px] max-w-[700px] mx-auto leading-relaxed"
                  style={{ color: "#A1A6B2" }}
                >
                  These terms cover how you may use the AS Scale website and what you can expect from us. No hidden clauses, no fine print designed to be skimmed past.
                </p>
                <p className="mt-6 text-sm text-slate-400">Last updated: {LAST_UPDATED}</p>
              </div>

              {/* Terms Sections */}
              <div className="space-y-5 sm:space-y-6">
                {termsSections.map((section) => (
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

                        if (block.link) {
                          const [before, after] = block.text.split("{link}")
                          return (
                            <p key={index}>
                              {before}
                              <Link
                                href={block.link.href}
                                className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
                              >
                                {block.link.label}
                              </Link>
                              {after}
                            </p>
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
                    14. Contact Us
                  </h2>
                  <div
                    className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed"
                    style={{ color: "#A1A6B2" }}
                  >
                    <p>
                      If anything in these Terms is unclear, or you need to raise a concern about the Website or our services, please get in touch. Enquiries are handled by Mohammed Adnan Hussain, Founder of AS Scale.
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
                      .
                    </p>
                  </div>
                </section>
              </div>

              {/* CTA Section */}
              <div className="mt-12 sm:mt-16 p-6 sm:p-10 md:p-14 rounded-[24px] sm:rounded-[32px] bg-gradient-to-br from-[#111317] to-[#0A0C10] border border-white/10 text-center relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                    Ready to Talk Specifics?
                  </h2>
                  <p className="text-[15px] sm:text-[16px] text-slate-300 mb-8 leading-relaxed">
                    Terms out of the way — let&apos;s discuss the work. Tell us what you want automated and we will map out what is possible.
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
                      href="/privacy"
                      className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 text-white font-semibold hover:bg-white/5 transition-all"
                    >
                      Read Our Privacy Policy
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
