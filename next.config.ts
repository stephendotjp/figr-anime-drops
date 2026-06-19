import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A lockfile exists in a parent directory; pin the tracing root to this app.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
