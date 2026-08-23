import type { MetadataRoute } from "next"

// Served at /robots.txt. The Sitemap URL below must stay in sync with
// app/sitemap.ts — if the canonical domain ever changes, change both.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // POST-only contact endpoint; nothing to index.
      // Note: /_next/ is deliberately NOT disallowed — crawlers need the CSS
      // and JS bundles to render pages correctly.
      disallow: ["/api/"],
    },
    sitemap: "https://asscale.com/sitemap.xml",
  }
}
