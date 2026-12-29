import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Visitors Guide's old address
  redirects() {
    return [{ source: "/explore", destination: "/visitors-guide", permanent: true }];
  },
};

export default nextConfig;
