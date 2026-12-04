import type { NextConfig } from "next";

const isProductionBuild = process.env.NODE_ENV === "production";
const isGitHubPagesBuild = isProductionBuild && process.env.VERCEL !== "1";

const nextConfig: NextConfig = {
  // Static export is only needed for production builds (GitHub Pages).
  // Keep the local Next.js dev server in its normal App Router mode.
  output: isProductionBuild ? "export" : undefined,
  trailingSlash: true,
  basePath: isGitHubPagesBuild ? "/my-portfolio" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
