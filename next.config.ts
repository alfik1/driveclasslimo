import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Lets the dev server work when opened by network address (http://192.168.1.37:3000).
  // If your computer's address changes, change it here and restart the server.
  allowedDevOrigins: ["192.168.1.37", "192.168.*.*", "172.20.10.*"],
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;