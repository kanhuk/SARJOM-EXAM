import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.sarjomexam.in";
  const now = new Date();
  const routes = ["", "/pyq", "/mock-test", "/syllabus", "/exams", "/about", "/contact", "/privacy"];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/pyq" || route === "/mock-test" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/pyq" || route === "/mock-test" ? 0.9 : 0.7,
  }));
}