import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Explore became the Visitors Guide in December 2026
  redirects() {
    return [{ source: "/explore", destination: "/visitors-guide", permanent: true }];
  },
};

export default nextConfig;
