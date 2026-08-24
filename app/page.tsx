import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { HeroSection } from "@/components/hero-section"
import { ProblemSolutionSection } from "@/components/problem-solution-section"
import { FeaturesSection } from "@/components/features-section"
import { AITeamSection } from "@/components/ai-team-section"

import { ROICalculatorSection } from "@/components/roi-calculator-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://asscale.com/#organization",
        name: "AS Scale",
        url: "https://asscale.com",
        logo: "https://asscale.com/logo.webp",
        description: "AS Scale is an AI automation agency that builds websites, AI agents, AI voice agents, workflow automation, and custom software to help businesses automate operations and scale faster.",
        sameAs: [],
        knowsAbout: ["AI Automation", "Websites", "AI Agents", "Voice Agents", "Custom Software", "Workflow Automation"],
      },
      {
        "@type": "WebSite",
        "@id": "https://asscale.com/#website",
        url: "https://asscale.com",
        name: "AS Scale",
        publisher: { "@id": "https://asscale.com/#organization" },
      },
      {
        "@type": "WebPage",
        "@id": "https://asscale.com/#webpage",
        url: "https://asscale.com",
        name: "AI Automation Agency | AI Agents, Voice Agents & Custom Software | AS Scale",
        isPartOf: { "@id": "https://asscale.com/#website" },
        about: { "@id": "https://asscale.com/#organization" },
      },
    ],
  }

  return (
    <div className="min-h-screen bg-transparent overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen relative overflow-hidden">
        <div className="relative z-10">
          <GlassmorphismNav />
          <HeroSection />
          <ProblemSolutionSection />
          <FeaturesSection />
          <AITeamSection />

          <ROICalculatorSection />
          <CTASection />
          <Footer />
        </div>
      </main>
    </div>
  )
}
