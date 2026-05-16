import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cnw-website",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
