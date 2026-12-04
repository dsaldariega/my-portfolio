import type { NextConfig } from "next";

const isGitHubPagesBuild =
  process.env.NODE_ENV === "production" && process.env.VERCEL !== "1";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPagesBuild ? "/my-portfolio" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
