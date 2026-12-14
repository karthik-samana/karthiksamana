import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML in ./out, served by Cloudflare Workers static assets (see wrangler.jsonc).
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
