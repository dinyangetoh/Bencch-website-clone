import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the normal Next.js server build; export only for the optional Sites preview.
  ...(process.env.BENCCH_STATIC_EXPORT === "1" ? { output: "export" as const } : {}),
};

export default nextConfig;
