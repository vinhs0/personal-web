import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output is for the Docker image; Vercel builds the server itself.
  output: process.env.VERCEL ? undefined : "standalone",
};

export default nextConfig;
