import { TOOL_SEO_CATALOG } from "@/data/toolSeoCatalog";
import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";

export const revalidate = 3600;

async function getDynamicSyllabi() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return ALL_EXAM_SYLLABI;

  try {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await supabase
      .from("content")
      .select("id, slug, updated_at, metadata")
      .in("type", ["syllabus", "exam_syllabus"])
      .limit(1000);

    if (error || !data || data.length === 0) return ALL_EXAM_SYLLABI;

    const seen = new Set<string>();
    const combined: Array<{ id: string; slug?: string; updatedAt?: string }> = [];

    for (const row of data) {
      const slug = String(row.slug || row.metadata?.slug || row.id);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      combined.push({
        id: String(row.id),
        slug,
        updatedAt: row.updated_at || row.metadata?.updatedAt,
      });
    }

    for (const item of ALL_EXAM_SYLLABI) {
      const slug = String(item.slug || item.id);
      if (!seen.has(slug)) {
        seen.add(slug);
        combined.push(item);
      }
    }

    return combined;
  } catch {
    return ALL_EXAM_SYLLABI;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.sarjomexam.in";
  const now = new Date();
  const syllabi = await getDynamicSyllabi();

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

  const syllabusRoutes: MetadataRoute.Sitemap = syllabi.map((item) => ({
    url: `${base}/syllabus/${encodeURIComponent(item.slug || item.id)}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const examBlueprintRoutes: MetadataRoute.Sitemap = syllabi.map((item) => ({
    url: `${base}/exams/blueprint/${encodeURIComponent(item.slug || item.id)}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const toolSeoUrls = TOOL_SEO_CATALOG.map((tool) => ({
    url: `https://www.sarjomexam.in/tools/${tool.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    ...toolSeoUrls,
    ...staticRoutes,
    ...syllabusRoutes,
    ...examBlueprintRoutes,
  ];
}
