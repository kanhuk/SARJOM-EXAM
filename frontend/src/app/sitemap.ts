import { TOOL_SEO_CATALOG } from "@/data/toolSeoCatalog";
import type { MetadataRoute } from "next";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.sarjomexam.in";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/syllabus`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/pyq`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/mock-test`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/exams`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/updates`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const syllabusRoutes: MetadataRoute.Sitemap = ALL_EXAM_SYLLABI.map((item) => ({
    url: `${base}/syllabus/${encodeURIComponent(item.slug || item.id)}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const examBlueprintRoutes: MetadataRoute.Sitemap = ALL_EXAM_SYLLABI.map((item) => ({
    url: `${base}/exams/blueprint/${encodeURIComponent(item.slug || item.id)}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  
  const toolSeoUrls = TOOL_SEO_CATALOG.map((tool) => ({
    url: `https://www.sarjomexam.in/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    ...toolSeoUrls,...staticRoutes, ...syllabusRoutes, ...examBlueprintRoutes];
}
