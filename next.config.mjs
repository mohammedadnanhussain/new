/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Without this, Next 15's workspace-root auto-detection finds an unrelated
  // package-lock.json in the user's home directory (several levels above this
  // project) and nests the standalone build under that path instead of
  // producing a flat .next/standalone/. Pinning it here matches Next's own
  // suggested fix for the "inferred your workspace root" warning.
  outputFileTracingRoot: import.meta.dirname,
  // googleapis/google-auth-library (Calendar API client, app/api/booking/*)
  // and libphonenumber-js weren't getting traced into
  // .next/standalone/node_modules at all under default bundling — this tells
  // Next to require() them from real node_modules at runtime instead of
  // trying to bundle/trace them away, which is what actually makes the
  // standalone output (what Hostinger deploys) include their files.
  serverExternalPackages: ["googleapis", "google-auth-library", "libphonenumber-js"],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // Everything except the content-hashed /_next/static and /_next/image
        // assets, which are safe (and meant) to cache for a year.
        source: "/((?!_next/static|_next/image).*)",
        headers: [
          {
            // Hostinger's CDN caches HTML with whatever Cache-Control the origin
            // sends and does not purge on deploy. Each build replaces the
            // previous build's hashed JS/CSS files on disk, so an edge holding
            // onto old HTML past a deploy serves pages that reference asset
            // files which no longer exist (404s, fully unstyled/non-interactive
            // page). A short s-maxage means every edge revalidates against the
            // origin within about a minute of any deploy instead of holding a
            // stale page for up to a year.
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=60, stale-while-revalidate=86400",
          },
        ],
      },
    ]
  },
}

export default nextConfig
