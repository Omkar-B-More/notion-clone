import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "files.edgestore.dev"
    ]
  },
  allowedDevOrigins: ['192.168.1.43'],
};

export default nextConfig;