import type { Metadata } from "next"
import Link from "next/link"
import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { Footer } from "@/components/footer"
import { ReceptionistArticle } from "./article"

const title = "AI Receptionist for Small Business: The Complete Guide"
const description = "Learn how an AI receptionist for small business answers calls, books appointments, and hands off urgent requests. Compare options, costs, and setup steps."
const path = "/blog/ai-receptionist-for-small-business"
const image = "/images/blog/ai-receptionist-for-small-business/ai-receptionist-for-small-business-featured.webp"
const imageAlt = "AI receptionist for small business shown as a phone with a voice wave and calendar"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    title,
    description,
    url: path,
    images: [{ url: image, alt: imageAlt, width: 1200, height: 720 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
}

export default function ReceptionistGuidePage() {
  const site = "https://asscale.com"
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: site + path,
    image: site + image,
    author: { "@type": "Person", name: "Mohammed Adnan Hussain" },
    publisher: { "@type": "Organization", name: "AS Scale", url: site },
  }
  return (
    <div className="min-h-screen text-white">
      <GlassmorphismNav />
      <main className="mx-auto max-w-[840px] px-5 pb-24 pt-36 leading-relaxed sm:px-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <Link href="/blog" className="inline-block pb-4 text-emerald-300 hover:underline">&larr; All articles</Link>
        <ReceptionistArticle />
      </main>
      <Footer />
    </div>
  )
}
