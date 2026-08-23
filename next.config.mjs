/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Without this, Next 15's workspace-root auto-detection finds an unrelated
  // package-lock.json in the user's home directory (several levels above this
  // project) and nests the standalone build under that path instead of
  // producing a flat .next/standalone/. Pinning it here matches Next's own
  // suggested fix for the "inferred your workspace root" warning.
  outputFileTracingRoot: import.meta.dirname,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
