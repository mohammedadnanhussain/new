import Link from "next/link"
import { DocumentLayout } from "@/components/document-layout"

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
  },
  {
    href: "/services",
    title: "Services",
    description: "AI agents, voice agents, workflow automation, and custom software.",
  },
  {
    href: "/about-us",
    title: "About Us",
    description: "The story behind AS Scale and how every engagement works.",
  },
  {
    href: "/blog",
    title: "Blog",
    description: "Practical writing on AI automation and business operations.",
  },
  {
    href: "/contact-us",
    title: "Contact Us",
    description: "Book a free consultation and map your automation opportunities.",
  },
]

export default function NotFound() {
  return (
    <DocumentLayout>
      <p>404</p>
      <h1>Page not found</h1>
      <p>The link may have changed. You can continue to one of these pages.</p>
      <ul>
        {popularPages.map(({ href, title, description }) => (
          <li key={href}><Link href={href}>{title}</Link> &mdash; {description}</li>
        ))}
      </ul>
    </DocumentLayout>
  )
}
