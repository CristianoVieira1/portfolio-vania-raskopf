import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_ACTIONS === "true" ? "/portfolio-vania-raskopf" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.GITHUB_ACTIONS === "true" ? "/portfolio-vania-raskopf" : "",
  },
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
