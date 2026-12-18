import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, Clock } from "lucide-react"

export const metadata = {
  title: "Blog | AS Scale",
  description: "Stay updated with expert insights, AI tutorials, automation strategies, business growth tips, and real-world implementation guides.",
  alternates: { canonical: "/blog" },
}

const blogPosts = [
  {
    id: 2,
    title: "AI Receptionist for Small Business: The Complete Guide",
    excerpt: "See how an AI receptionist answers calls, books appointments, and fits into a small business.",
    date: "Dec 18, 2026",
    readTime: "8 min read",
    category: "Voice AI",
    slug: "/blog/ai-receptionist-for-small-business",
    image: "/images/blog/ai-receptionist-for-small-business/ai-receptionist-for-small-business-featured.webp",
    imageAlt: "AI receptionist for small business shown as a phone with a voice wave and calendar",
  },
  {
    id: 1,
    title: "Welcome to AS Scale: Your Trusted Partner in AI Automation, AI Agents & Intelligent Business Growth",
    excerpt: "Discover how AS Scale helps businesses automate repetitive work with AI, AI Agents, Voice AI, workflow automation, and custom software.",
    date: "Jul 22, 2026",
    readTime: "5 min read",
    category: "Featured Article",
    slug: "/blog/welcome-to-as-scale",
  },
]

export default function BlogPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://asscale.com/#organization",
        name: "AS Scale",
        url: "https://asscale.com",
        logo: "https://asscale.com/logo.webp",
      },
      {
        "@type": "WebSite",
        "@id": "https://asscale.com/#website",
        url: "https://asscale.com",
        name: "AS Scale",
        publisher: { "@id": "https://asscale.com/#organization" },
      },
      {
        "@type": "CollectionPage",
        "@id": "https://asscale.com/blog#webpage",
        url: "https://asscale.com/blog",
        name: "Blog | AS Scale",
        description:
          "Stay updated with expert insights, AI tutorials, automation strategies, business growth tips, and real-world implementation guides.",
        isPartOf: { "@id": "https://asscale.com/#website" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://asscale.com/blog#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://asscale.com" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://asscale.com/blog" },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col text-white font-sans selection:bg-white/20 bg-transparent">
        <div className="relative z-10 flex flex-col flex-grow">
        <GlassmorphismNav />

        <main className="flex-grow pt-36 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)] pointer-events-none" />

          <div className="max-w-[1200px] mx-auto relative z-10">
            {/* Hero Section */}
            <div className="text-center mb-16 mt-8 flex flex-col items-center animate-fade-in-up">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-6 tracking-wider"
                style={{
                  backgroundColor: "#111317",
                  borderColor: "rgba(255,255,255,0.08)",
                  color: "#A1A6B2",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span> OUR BLOG
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-[56px] font-semibold mb-6 text-[#FFFFFF] tracking-tight leading-tight">
                Insights, Guides & AI Automation Trends
              </h1>

              <p className="text-[17px] md:text-[19px] max-w-[700px] mx-auto leading-relaxed" style={{ color: "#A1A6B2" }}>
                Stay updated with expert insights, AI tutorials, automation strategies, business growth tips, and real-world implementation guides.
              </p>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Link
                  key={post.id}
                  href={post.slug}
                  className="group flex flex-col rounded-[24px] p-6 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden block"
                  style={{
                    backgroundColor: "#111317",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
                  }}
                >
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#16181D] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex flex-col h-full relative z-10">
                    {/* Category & Date */}
                    <div className="flex items-center justify-between gap-2 text-[12px] font-medium mb-5" style={{ color: "#A1A6B2" }}>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/10 text-white">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 opacity-70" />
                        <span>{post.date}</span>
                      </div>
                    </div>

                    {post.image && (
                      <Image
                        src={post.image}
                        alt={post.imageAlt ?? ""}
                        width={1200}
                        height={720}
                        className="mb-5 w-full rounded-xl"
                      />
                    )}
                    {/* Title */}
                    <h2 className="text-[20px] font-semibold leading-[1.35] mb-4 text-[#FFFFFF] group-hover:text-white transition-colors">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-[14.5px] leading-[1.6] mb-8 flex-grow line-clamp-3" style={{ color: "#A1A6B2" }}>
                      {post.excerpt}
                    </p>

                    {/* Read More Link */}
                    <div className="inline-flex items-center gap-2 text-[14px] font-semibold mt-auto text-white group-hover:translate-x-1 transition-transform">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </main>

        <Footer />
      </div>
      </div>
    </>
  )
}
