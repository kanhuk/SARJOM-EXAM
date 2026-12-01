import { NextResponse } from "next/server";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
  type ExamStateGroup,
  type ExamUpdateItem,
  type ExamUpdateKind,
} from "@/data/examUpdatesCatalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const merged = new Map<string, ExamUpdateItem>();
  for (const item of EXAM_UPDATES_CATALOG) {
    merged.set(item.slug, item);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "").replace(/\/+$/, "");
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();

  if (url && key) {
    try {
      const headers: Record<string, string> = { apikey: key };
      if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;

      const res = await fetch(`${url}/rest/v1/exam_updates?select=*&order=created_at.desc`, {
        headers,
        cache: "no-store",
      });
      if (res.ok) {
        const rows = (await res.json()) as Array<Record<string, unknown>>;
        rows.forEach((r, idx) => {
          if (typeof r.title !== "string" || !r.title.trim()) return;
          const slug = String(r.slug || `update-${idx}`);
          const base = merged.get(slug);
          merged.set(slug, {
            id: String(r.id || base?.id || slug),
            slug,
            state: (r.state as ExamStateGroup) || base?.state || "Odisha",
            examTag: String(r.exam_tag || base?.examTag || "OSSC"),
            kind: (r.kind as ExamUpdateKind) || base?.kind || "Notification",
            title: String(r.title),
            shortNotice: typeof r.short_notice === "string" ? r.short_notice : base?.shortNotice,
            authorId: String(r.author_id || base?.authorId || "sarjom-editorial-desk"),
            authorName: String(r.author_name || base?.authorName || "SARJOM Editorial Desk"),
            publishedOn: String(r.published_on || base?.publishedOn || "December 01, 2026 09:00 PM IST"),
            metaDescription: String(r.meta_description || r.summary || base?.metaDescription || ""),
            summary: String(r.summary || base?.summary || ""),
            syllabusSlug: String(r.syllabus_slug || base?.syllabusSlug || "ossc-cgl"),
            pyqQuery: String(r.pyq_query || base?.pyqQuery || ""),
            officialPortalLabel: String(r.official_portal_label || base?.officialPortalLabel || "Official Portal"),
            officialPortalUrl: String(r.official_portal_url || base?.officialPortalUrl || "https://sarjomexam.in"),
            noticeImageUrl: typeof r.notice_image_url === "string" ? r.notice_image_url : base?.noticeImageUrl,
            noticeImageCaption: typeof r.notice_image_caption === "string" ? r.notice_image_caption : base?.noticeImageCaption,
            overview: Array.isArray(r.overview) ? (r.overview as string[]) : base?.overview ?? [],
            examHighlights: Array.isArray(r.exam_highlights) ? (r.exam_highlights as string[]) : base?.examHighlights ?? [],
            patternNotes: Array.isArray(r.pattern_notes) ? (r.pattern_notes as string[]) : base?.patternNotes ?? [],
            syllabusPoints: Array.isArray(r.syllabus_points) ? (r.syllabus_points as string[]) : base?.syllabusPoints ?? [],
            preparationPlan: Array.isArray(r.preparation_plan) ? (r.preparation_plan as string[]) : base?.preparationPlan ?? [],
            faqs: Array.isArray(r.faqs) ? (r.faqs as ExamUpdateItem["faqs"]) : base?.faqs ?? [],
          });
        });
      }
    } catch {
      // Fallback to catalog
    }
  }

  return NextResponse.json(
    { success: true, updates: getLatestExamUpdatesSorted(Array.from(merged.values())) },
    { headers: { "Cache-Control": "no-store" } }
  );
}
