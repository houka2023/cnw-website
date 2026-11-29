import path from "node:path";
import type { NextConfig } from "next";

// Published at https://houka2023.github.io/cnw-website/version-a/
const basePath = process.env.BASE_PATH ?? "/cnw-website/version-a";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // This app lives inside the main site's repo; keep its own folder as the root.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
