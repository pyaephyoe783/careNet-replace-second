import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "10.10.1.87",  // ✅ သင့် server IP
        port: "8080",
        pathname: "/**",  // ✅ image path
      },
    ],
  },
};

export default nextConfig;
