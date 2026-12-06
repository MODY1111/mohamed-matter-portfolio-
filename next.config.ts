import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
  },
  // Lets the phone (reached via the LAN IP) load dev-mode JS/HMR
  // resources instead of Next.js blocking them as cross-origin.
  allowedDevOrigins: ["192.168.100.176"],
  // Sitt case-study deck is a static page in public/sitt/
  async rewrites() {
    return [{ source: "/sitt", destination: "/sitt/index.html" }];
  },
};

export default nextConfig;
