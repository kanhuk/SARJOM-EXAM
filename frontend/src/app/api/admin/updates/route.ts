import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSession } from "@/lib/admin-session";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
  type ExamStateGroup,
  type ExamUpdateItem,
  type ExamUpdateKind,
} from "@/data/examUpdatesCatalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function jsonRes(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function getSupabaseHeaders(key: string, extra: Record<string, string> = {}) {
  const headers: Record<string, string> = {
    apikey: key,
    ...extra,
  };
  if (key.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

function getSupabaseAdminConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "").replace(/\/+$/, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return { url, key };
}

function parseLines(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof val === "string") {
    return val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function parseFaqs(val: unknown): Array<{ question: string; answer: string }> {
  if (Array.isArray(val)) {
    return val
      .filter((item) => item && typeof item === "object")
      .map((item) => ({
        question: String((item as Record<string, unknown>).question || "").trim(),
        answer: String((item as Record<string, unknown>).answer || "").trim(),
      }))
      .filter((f) => f.question && f.answer);
  }
  if (typeof val === "string" && val.trim()) {
    return val
      .split(/\r?\n\r?\n/)
      .map((block) => {
        const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        if (lines.length < 2) return null;
        return {
          question: lines[0].replace(/^Q:\s*/i, ""),
          answer: lines.slice(1).join(" ").replace(/^A:\s*/i, ""),
        };
      })
      .filter((x): x is { question: string; answer: string } => x !== null);
  }
  return [];
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return jsonRes({ success: false, error: "Admin login required." }, 401);
  }

  const merged = new Map<string, ExamUpdateItem & { source?: "supabase" | "catalog" }>();
  for (const item of EXAM_UPDATES_CATALOG) {
    merged.set(item.slug, { ...item, source: "catalog" });
  }

  const { url, key } = getSupabaseAdminConfig();
  if (url && key) {
    try {
      const res = await fetch(`${url}/rest/v1/exam_updates?select=*`, {
        headers: getSupabaseHeaders(key),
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
            publishedOn: String(r.published_on || base?.publishedOn || "November 2026"),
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
            source: "supabase",
          });
        });
      }
    } catch {
      // Fall back to catalog items
    }
  }

  const sorted = getLatestExamUpdatesSorted(Array.from(merged.values()));
  return jsonRes({ success: true, updates: sorted });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return jsonRes({ success: false, error: "Admin login required." }, 401);
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title = String(body.title || "").trim();
    if (!title) {
      return jsonRes({ success: false, error: "Headline title is required." }, 400);
    }

    const slug = slugify(String(body.slug || title));
    const examTag = String(body.examTag || "OSSC").trim();
    const state = (["Odisha", "Jharkhand", "All India"].includes(String(body.state))
      ? String(body.state)
      : "Odisha") as ExamStateGroup;
    const kind = (["Admit Card", "Notification", "Result", "Exam Calendar", "Strategy Guide"].includes(String(body.kind))
      ? String(body.kind)
      : "Notification") as ExamUpdateKind;

    const authorId = String(body.authorId || "sarjom-editorial-desk").trim();
    const authorName = authorId === "priyanshi-sahu" ? "Priyanshi Sahu" : "SARJOM Editorial Desk";

    const nowFormatted = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    }).format(new Date()) + " IST";

    const publishedOn = String(body.publishedOn || "").trim() || nowFormatted;
    const summary = String(body.summary || title).trim();
    const metaDescription = String(body.metaDescription || summary).trim().slice(0, 165);
    const shortNotice = String(body.shortNotice || title).trim();
    const syllabusSlug = String(body.syllabusSlug || slugify(examTag) || "ossc-cgl").trim();
    const pyqQuery = String(body.pyqQuery || examTag).trim();
    const officialPortalLabel = String(body.officialPortalLabel || "Official Commission Portal").trim();
    const officialPortalUrl = String(body.officialPortalUrl || "https://sarjomexam.in").trim();

    const overview = parseLines(body.overview);
    const examHighlights = parseLines(body.examHighlights);
    const patternNotes = parseLines(body.patternNotes);
    const syllabusPoints = parseLines(body.syllabusPoints);
    const preparationPlan = parseLines(body.preparationPlan);
    const faqs = parseFaqs(body.faqs);

    const { url, key } = getSupabaseAdminConfig();
    if (!url || !key) {
      return jsonRes({ success: false, error: "Supabase credentials are not configured on server." }, 500);
    }

    const payload = {
      id: String(body.id || randomUUID()),
      slug,
      state,
      exam_tag: examTag,
      kind,
      title,
      short_notice: shortNotice,
      author_id: authorId,
      author_name: authorName,
      published_on: publishedOn,
      meta_description: metaDescription,
      summary,
      syllabus_slug: syllabusSlug,
      pyq_query: pyqQuery,
      official_portal_label: officialPortalLabel,
      official_portal_url: officialPortalUrl,
      overview: overview.length > 0 ? overview : [summary],
      exam_highlights: examHighlights,
      pattern_notes: patternNotes,
      syllabus_points: syllabusPoints,
      preparation_plan: preparationPlan,
      faqs,
    };

    const upsertRes = await fetch(`${url}/rest/v1/exam_updates?on_conflict=slug`, {
      method: "POST",
      headers: getSupabaseHeaders(key, { "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=representation" }),
      body: JSON.stringify(payload),
    });

    if (!upsertRes.ok) {
      const errTxt = await upsertRes.text();
      return jsonRes(
        {
          success: false,
          error: `Supabase exam_updates save failed (${upsertRes.status}): ${errTxt.slice(0, 220)}`,
        },
        500,
      );
    }

    try {
      revalidatePath("/");
      revalidatePath("/updates");
      revalidatePath(`/exams/updates/${slug}`);
    } catch {
      // Ignore revalidation warnings in dev
    }

    return jsonRes({ success: true, slug, message: "Exam update published and synced live!" });
  } catch (error) {
    console.error("Admin update publish failed:", error);
    return jsonRes({ success: false, error: error instanceof Error ? error.message : "Failed to publish update." }, 500);
  }
}

export async function DELETE(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return jsonRes({ success: false, error: "Admin login required." }, 401);
  }

  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug")?.trim();
    if (!slug) {
      return jsonRes({ success: false, error: "Slug is required." }, 400);
    }

    const { url, key } = getSupabaseAdminConfig();
    if (!url || !key) {
      return jsonRes({ success: false, error: "Supabase credentials missing." }, 500);
    }

    const delRes = await fetch(
      `${url}/rest/v1/exam_updates?slug=eq.${encodeURIComponent(slug)}`,
      {
        method: "DELETE",
        headers: getSupabaseHeaders(key),
      },
    );

    if (!delRes.ok) {
      return jsonRes({ success: false, error: "Could not delete record from Supabase." }, 500);
    }

    try {
      revalidatePath("/");
      revalidatePath("/updates");
    } catch {}

    return jsonRes({ success: true });
  } catch {
    return jsonRes({ success: false, error: "Delete operation failed." }, 500);
  }
}
