import type { MetadataRoute } from "next"

// ─────────────────────────────────────────────────────────────────────────────
// This sitemap is a HAND-CURATED list. Do NOT auto-discover routes from the
// filesystem — what gets indexed is a deliberate decision, not a side effect
// of creating a file.
//
// Before adding a new page or blog post here, ASK the user whether it should
// be included in the sitemap.
// ─────────────────────────────────────────────────────────────────────────────

const baseUrl = "https://asscale.com"

// A fixed date rather than new Date(): a fresh timestamp on every build would
// tell crawlers every page changed when nothing did. Bump this when the site's
// content is meaningfully revised.
const lastModified = new Date("2026-08-23")

type SitemapEntry = {
  path: string
  changeFrequency: "weekly" | "monthly" | "yearly"
  priority: number
}

// Excluded on purpose: /api/* (not a page) and the 404 route, which already
// sets robots: { index: false } in app/not-found.tsx.
const routes: SitemapEntry[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/book-a-call", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/blog/welcome-to-as-scale", changeFrequency: "yearly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, changeFrequency, priority }) => ({
    url: path === "/" ? baseUrl : `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
