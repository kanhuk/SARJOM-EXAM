import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/site-editing", "/api/"],
      },
    ],
    sitemap: "https://www.sarjomexam.in/sitemap.xml",
  };
}