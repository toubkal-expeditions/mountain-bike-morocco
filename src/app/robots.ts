import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Keep Next's CSS and JavaScript crawlable so search engines can render
      // each page as users see it. The private API routes do not need crawling.
      disallow: ["/api/"],
    },
    sitemap: "https://mountain-bike-morocco.com/sitemap.xml",
    host: "https://mountain-bike-morocco.com",
  };
}
