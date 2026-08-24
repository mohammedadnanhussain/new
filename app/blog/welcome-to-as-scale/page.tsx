import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import Head from "next/head"
import { CALENDAR_BOOKING_URL } from "@/lib/constants"

export const metadata = {
  title: "Welcome to AS Scale | AI Automation, AI Agents & Custom AI Solutions",
  description: "Welcome to AS Scale. We help businesses automate repetitive work with AI, AI Agents, Voice AI, workflow automation, and custom software.",
  keywords: "Welcome to AS Scale, AI Automation Company, AI Automation Services, AI Agents, AI Voice Agents, Workflow Automation, Business Automation, AI Solutions, AI Consulting, Intelligent Automation, Custom Software Development, AI Agency, AI Workflow Automation",
  alternates: { canonical: "/blog/welcome-to-as-scale" },
}

export default function WelcomeArticle() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://asscale.com/#organization",
        "name": "AS Scale",
        "url": "https://asscale.com",
        "description": "Helping businesses automate repetitive work with AI and scale through intelligent automation."
      },
      {
        "@type": "WebSite",
        "@id": "https://asscale.com/#website",
        "url": "https://asscale.com",
        "name": "AS Scale",
        "publisher": {
          "@id": "https://asscale.com/#organization"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://asscale.com/blog/welcome-to-as-scale#webpage",
        "url": "https://asscale.com/blog/welcome-to-as-scale",
        "name": "Welcome to AS Scale | AI Automation, AI Agents & Custom AI Solutions",
        "isPartOf": {
          "@id": "https://asscale.com/#website"
        }
      },
      {
        "@type": "AboutPage",
        "@id": "https://asscale.com/blog/welcome-to-as-scale#aboutpage",
        "url": "https://asscale.com/blog/welcome-to-as-scale",
        "name": "About AS Scale",
        "mainEntity": {
          "@id": "https://asscale.com/#organization"
        }
      },
      {
        "@type": "Person",
        "@id": "https://asscale.com/#person",
        "name": "Mohammed Adnan Hussain",
        "jobTitle": "Founder",
        "worksFor": {
          "@id": "https://asscale.com/#organization"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/blog/welcome-to-as-scale#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://asscale.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blog",
            "item": "https://asscale.com/blog"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Welcome to AS Scale"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://asscale.com/blog/welcome-to-as-scale#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is AI Automation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AI Automation combines artificial intelligence with automated workflows to perform repetitive business tasks with minimal human intervention."
            }
          },
          {
            "@type": "Question",
            "name": "What are AI Agents?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AI Agents are intelligent software systems capable of understanding information, responding naturally, performing tasks, and assisting customers or employees."
            }
          },
          {
            "@type": "Question",
            "name": "How can AI help my business?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AI improves productivity, reduces costs, automates repetitive work, enhances customer experiences, and enables businesses to scale more efficiently."
            }
          },
          {
            "@type": "Question",
            "name": "Does AS Scale build custom solutions?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Every solution is tailored to the unique goals, workflows, and operational requirements of each client."
            }
          },
          {
            "@type": "Question",
            "name": "Can you integrate with our existing software?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Absolutely. We specialize in integrating AI with your current business tools and workflows, ensuring a smooth transition without disrupting operations."
            }
          }
        ]
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <div className="min-h-screen flex flex-col text-white font-sans selection:bg-white/20 bg-transparent">
        <GlassmorphismNav />
        
        <main className="flex-grow pt-40 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)] pointer-events-none" />
          
          <article className="max-w-[800px] mx-auto relative z-10">
            {/* Header */}
            <div className="mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-8 tracking-wider" style={{ backgroundColor: "#111317", borderColor: "rgba(255,255,255,0.08)", color: "#A1A6B2" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> COMPANY NEWS
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#FFFFFF] leading-tight mb-8">
                Welcome to AS Scale: Your Trusted Partner in AI Automation, AI Agents & Intelligent Business Growth
              </h1>
            </div>

            {/* Content */}
            <div className="space-y-8 text-[18px] leading-[1.8]" style={{ color: "#A1A6B2" }}>
              <p className="text-[20px] text-white/90 font-medium">
                Helping Businesses Automate Repetitive Work with AI and Scale Through Intelligent Automation
              </p>
              
              <p>
                Artificial intelligence is no longer a concept reserved for the future—it is transforming the way businesses operate today. Companies across every industry are looking for smarter ways to improve efficiency, reduce costs, serve customers faster, and stay ahead of the competition. Yet, despite the growing adoption of AI, many businesses struggle with one important question:
              </p>
              
              <p className="text-[20px] italic font-semibold text-white">
                "How can we use AI to solve real business problems?"
              </p>
              
              <p>
                At <strong>AS Scale</strong>, that question is at the heart of everything we do.
              </p>

              <p>
                We believe AI should not be complicated. It should not require businesses to completely change how they operate, nor should it be implemented simply because it is the latest trend. Instead, AI should solve practical challenges, eliminate repetitive work, enhance customer experiences, and create measurable business value.
              </p>

              <p>
                That belief is what inspired the creation of <strong>AS Scale</strong>.
              </p>

              <div className="p-8 my-10 rounded-[20px] bg-[#111317] border border-white/10 shadow-lg text-center">
                <p className="text-[22px] font-medium text-white italic">
                  "Helping businesses automate repetitive work with AI and scale through intelligent automation."
                </p>
              </div>

              <p>
                Whether you're a startup looking to automate your first workflow, a growing company aiming to improve operational efficiency, or an established enterprise seeking intelligent automation solutions, AS Scale provides the expertise and technology to help you succeed.
              </p>

              <hr className="border-white/10 my-16" />

              <h2 className="text-3xl font-semibold text-white mt-16 mb-6">The Story Behind AS Scale</h2>
              
              <p>
                Every successful company begins with a purpose, and AS Scale was built on the desire to solve one of the biggest challenges facing modern businesses—inefficiency.
              </p>

              <p>
                Across industries, businesses invest countless hours in repetitive tasks such as responding to customer inquiries, managing leads, entering data, generating reports, scheduling appointments, following up with prospects, and coordinating internal operations. These activities are necessary, but they often consume valuable time that could be spent on innovation, strategic planning, and business growth.
              </p>

              <p>
                At the same time, artificial intelligence has advanced rapidly. Powerful AI models can now understand language, analyze information, automate workflows, answer customer questions, generate insights, and assist employees around the clock.
              </p>

              <p>
                Despite these advancements, many organizations remain uncertain about how to adopt AI effectively. They often face challenges such as:
              </p>

              <ul className="list-disc pl-6 space-y-3">
                <li>Unclear AI strategies</li>
                <li>Disconnected software systems</li>
                <li>Complex implementation processes</li>
                <li>High development costs</li>
                <li>Lack of technical expertise</li>
                <li>Difficulty measuring return on investment (ROI)</li>
              </ul>

              <p>
                AS Scale was created to bridge this gap.
              </p>

              <p>
                Our goal is to make AI practical, accessible, and focused on delivering tangible business outcomes rather than unnecessary complexity. We work closely with organizations to identify automation opportunities, develop tailored AI solutions, and integrate them seamlessly into existing operations.
              </p>

              <p className="font-semibold text-white">We don't believe in technology for technology's sake.</p>
              <p className="font-semibold text-white">We believe in technology that helps businesses grow.</p>

              <hr className="border-white/10 my-16" />

              <h2 className="text-3xl font-semibold text-white mt-16 mb-6">Meet the Founder: Mohammed Adnan Hussain</h2>

              <p>
                Behind AS Scale is <strong>Mohammed Adnan Hussain</strong>, a passionate technology enthusiast, entrepreneur, and final-year Computer Science & Engineering (CSE) student who is committed to helping businesses unlock the power of artificial intelligence.
              </p>

              <p>
                While pursuing his engineering degree, Mohammed developed a strong interest in solving business challenges through technology. His journey extended beyond academics into practical fields such as:
              </p>

              <ul className="list-disc pl-6 space-y-3">
                <li>Digital Marketing</li>
                <li>Search Engine Optimization (SEO)</li>
                <li>Performance Marketing fundamentals</li>
                <li>Artificial Intelligence</li>
                <li>AI Agents</li>
                <li>Workflow Automation</li>
                <li>Business Process Optimization</li>
                <li>Intelligent Software Systems</li>
              </ul>

              <p>
                Over the past <strong>1.2 years</strong>, Mohammed has explored how AI can transform business operations. Through his experience, he observed that organizations—regardless of their size—often lose valuable time and resources due to repetitive manual processes and disconnected workflows.
              </p>

              <p>
                Rather than seeing AI as merely another technological advancement, he viewed it as an opportunity to help businesses work smarter. This vision became the foundation of AS Scale.
              </p>

              <p>
                Mohammed founded AS Scale with one clear objective:
              </p>

              <p className="text-[20px] font-semibold text-white italic">
                "To help businesses solve real operational problems using intelligent AI automation."
              </p>

              <p>His philosophy is straightforward:</p>

              <div className="p-8 my-10 rounded-[20px] bg-[#111317] border border-white/10 shadow-lg text-center">
                <p className="text-[22px] font-medium text-white italic">
                  "Technology should simplify business, not complicate it."
                </p>
              </div>

              <p>
                Every solution delivered by AS Scale is built around understanding a client's unique challenges, designing practical automation strategies, and delivering measurable business results.
              </p>

              <p>The company's vision is captured in a simple promise:</p>

              <p className="text-[22px] font-semibold text-white text-center mt-8">Scale Your Business With Us.</p>

              <hr className="border-white/10 my-16" />

              <h2 className="text-3xl font-semibold text-white mt-16 mb-6">What Makes AS Scale Different?</h2>

              <p>
                The AI industry is growing rapidly, but many providers focus primarily on technology rather than business outcomes. At AS Scale, we take a different approach.
              </p>

              <p>Before recommending any solution, we seek to understand:</p>

              <ul className="list-disc pl-6 space-y-3">
                <li>What processes consume the most time?</li>
                <li>Where are employees performing repetitive work?</li>
                <li>Which workflows create operational bottlenecks?</li>
                <li>How can customer experiences be improved?</li>
                <li>What measurable improvements can automation deliver?</li>
              </ul>

              <p>
                Instead of offering generic automation packages, we design solutions tailored to each organization's goals, workflows, and long-term growth strategy. Our success is measured not by the number of automations we build, but by the value those automations create.
              </p>

              <hr className="border-white/10 my-16" />

              <h2 className="text-3xl font-semibold text-white mt-16 mb-10">Our Services</h2>

              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-medium text-white mb-4">AI Automation</h3>
                  <p>
                    Repetitive tasks reduce productivity, increase operational costs, and limit business growth. Our AI Automation solutions eliminate manual work by automating routine processes across departments. Whether it is managing customer inquiries, processing information, generating reports, or coordinating internal operations, automation allows teams to focus on strategic and creative work.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-white mb-4">AI Agents</h3>
                  <p>
                    AI Agents represent the next generation of business automation. Unlike traditional automation tools that follow predefined rules, AI Agents can understand context, interpret information, make decisions within defined boundaries, and interact naturally with customers and employees.
                  </p>
                  <ul className="list-disc pl-6 mt-4 space-y-2">
                    <li>Customer support</li>
                    <li>Sales qualification</li>
                    <li>Lead nurturing</li>
                    <li>Internal knowledge management</li>
                    <li>Document analysis</li>
                    <li>Task coordination</li>
                    <li>Information retrieval</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-white mb-4">AI Voice Agents</h3>
                  <p>
                    Customer communication is evolving beyond traditional call centers. Our AI Voice Agents can answer incoming calls, schedule appointments, qualify leads, provide product information, respond to common questions, and support customers twenty-four hours a day.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-white mb-4">Workflow Automation</h3>
                  <p>
                    Modern businesses rely on multiple applications to manage operations. When these systems operate independently, employees often waste time transferring information manually. Workflow Automation connects these systems, enabling data to move automatically between platforms.
                  </p>
                  <ul className="list-disc pl-6 mt-4 space-y-2">
                    <li>CRM automation</li>
                    <li>Lead routing</li>
                    <li>Sales notifications</li>
                    <li>Email workflows</li>
                    <li>Internal approvals</li>
                    <li>Invoice processing</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-white mb-4">Custom Software Development</h3>
                  <p>
                    No two businesses operate in exactly the same way. When existing software cannot meet specific requirements, AS Scale develops custom business applications tailored to unique operational needs.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-white mb-4">Business Integrations</h3>
                  <p>
                    Technology delivers its greatest value when systems work together. We integrate AI with the tools your business already uses, including CRM platforms, Google Workspace, WhatsApp, Slack, email services, APIs, databases, and other business applications.
                  </p>
                </div>
              </div>

              <hr className="border-white/10 my-16" />

              <h2 className="text-3xl font-semibold text-white mt-16 mb-6">Our Approach</h2>

              <p>Every engagement at AS Scale follows a structured process designed to maximize business value.</p>

              <div className="space-y-6 mt-8">
                <div>
                  <strong className="text-white block mb-2">Understand the Business</strong>
                  <p>We begin by learning about your organization, processes, challenges, and objectives.</p>
                </div>
                <div>
                  <strong className="text-white block mb-2">Identify Opportunities</strong>
                  <p>Next, we analyze workflows to identify where AI can improve efficiency, reduce costs, and eliminate repetitive work.</p>
                </div>
                <div>
                  <strong className="text-white block mb-2">Design the Solution</strong>
                  <p>Our team develops an automation strategy tailored to your business requirements.</p>
                </div>
                <div>
                  <strong className="text-white block mb-2">Implementation</strong>
                  <p>We build, integrate, and test the solution to ensure seamless operation.</p>
                </div>
                <div>
                  <strong className="text-white block mb-2">Optimization</strong>
                  <p>After deployment, we continuously evaluate performance and refine workflows to maximize results.</p>
                </div>
              </div>

              <hr className="border-white/10 my-16" />

              <h2 className="text-3xl font-semibold text-white mt-16 mb-6">Industries We Support</h2>

              <p>Artificial intelligence has applications across virtually every industry. Our solutions are suitable for:</p>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <ul className="list-disc pl-6 space-y-2">
                  <li>Small Businesses</li>
                  <li>Startups</li>
                  <li>Marketing Agencies</li>
                  <li>Healthcare Organizations</li>
                  <li>Educational Institutions</li>
                  <li>Real Estate Companies</li>
                </ul>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Financial Services</li>
                  <li>E-commerce Businesses</li>
                  <li>Manufacturing</li>
                  <li>Professional Service Firms</li>
                  <li>Technology Companies</li>
                  <li>Enterprises</li>
                </ul>
              </div>

              <hr className="border-white/10 my-16" />

              <h2 className="text-3xl font-semibold text-white mt-16 mb-6">Frequently Asked Questions</h2>

              <div className="space-y-8 mt-8">
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">What is AI Automation?</h3>
                  <p>AI Automation combines artificial intelligence with automated workflows to perform repetitive business tasks with minimal human intervention.</p>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">What are AI Agents?</h3>
                  <p>AI Agents are intelligent software systems capable of understanding information, responding naturally, performing tasks, and assisting customers or employees.</p>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">How can AI help my business?</h3>
                  <p>AI improves productivity, reduces costs, automates repetitive work, enhances customer experiences, and enables businesses to scale more efficiently.</p>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">Does AS Scale build custom solutions?</h3>
                  <p>Yes. Every solution is tailored to the unique goals, workflows, and operational requirements of each client.</p>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">Can you integrate with our existing software?</h3>
                  <p>Absolutely. We specialize in integrating AI with your current business tools and workflows, ensuring a smooth transition without disrupting operations.</p>
                </div>
              </div>

              <div className="mt-20 p-10 rounded-[24px] bg-gradient-to-br from-[#111317] to-[#0A0C10] border border-white/10 text-center shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Scale Your Business?</h2>
                <p className="mb-8">
                  Let's discuss your business goals, identify automation opportunities, and design intelligent solutions that save time, improve efficiency, reduce costs, and support long-term growth.
                </p>
                <a
                  href={CALENDAR_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-colors"
                >
                  Book a Free Consultation
                </a>
              </div>

            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  )
}
