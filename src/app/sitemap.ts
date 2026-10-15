import type { MetadataRoute } from "next";
import posts from "@/data/posts.json";

// Required for the `build:sites` static export (output: "export").
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bencch.com";

  // Static routes
  const staticRoutes = [
    "",
    "/eor",
    "/global-payroll",
    "/workforce-intelligence",
    "/consulting",
    "/startups",
    "/talent",
    "/blog",
    "/pricing",
    "/get-started",

    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Dynamic blog routes
  const blogRoutes = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    // Ideally we would use post.date, but we'll default to now for simplicity
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}

