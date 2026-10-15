import type { MetadataRoute } from "next";

// Required for the `build:sites` static export (output: "export").
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bencch.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
