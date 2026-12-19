/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  output: 'standalone',
  poweredByHeader: false,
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
  serverExternalPackages: ["googleapis", "google-auth-library", "libphonenumber-js", "better-sqlite3"],
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Documents receive the stricter per-request policy in middleware.
          { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" },
          ...(process.env.NODE_ENV === "production" ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
        ],
      },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
      {
        source: "/api/booking/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
      {
        // Everything except the content-hashed /_next/static and /_next/image
        // assets, which are safe (and meant) to cache for a year.
        source: "/((?!_next/static|_next/image|api(?:/|$)).*)",
        headers: [
          {
            // HTML contains a per-request CSP nonce. Keep it out of shared and
            // browser caches; content-hashed static assets retain long caching.
            key: "Cache-Control",
            value: "private, no-store",
          },
        ],
      },
    ]
  },
}

export default nextConfig
