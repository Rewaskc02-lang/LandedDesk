import type { NextConfig } from "next"

const config: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "quoteproof-eight\\.vercel\\.app" }],
      destination: "https://landeddesk.vercel.app/:path*",
      permanent: true,
    }]
  },
}

export default config
