import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: [
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-select",
      "@radix-ui/react-label",
      "lucide-react",
    ],
  },
  async rewrites() {
    return [
      {
        source: "/functions/v1/eleven_tts",
        destination: "/api/tts",
      },
    ];
  },
};

export default nextConfig;
