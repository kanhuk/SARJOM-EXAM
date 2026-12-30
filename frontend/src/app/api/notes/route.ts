import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { STARTER_NOTES } from "@/lib/notes-pyq";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    ""
  ).replace(/^[\uFEFF\s]+|[\s]+$/g, "");
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const subject = searchParams.get("subject")?.trim().toLowerCase() || "";
  const slug = searchParams.get("slug")?.trim() || "";

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: true, source: "starter", notes: STARTER_NOTES });
  }

  const { data, error } = await supabase
    .from("content")
    .select("id,title,description,metadata,created_at")
    .eq("content_type", "study_note")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(1000);

  if (error) {
    console.error("[api/notes GET]", error);
    return NextResponse.json({ success: true, source: "starter", notes: STARTER_NOTES });
  }

  const dbNotes = (data || [])
    .map((row) => {
      const meta = (row.metadata && typeof row.metadata === "object"
        ? row.metadata
        : {}) as Record<string, unknown>;
      return {
        id: row.id,
        slug: String(meta.slug || row.id),
        subject: String(meta.subject || "General Studies"),
        chapter: String(meta.chapter || "General"),
        topic: String(meta.topic || row.title || ""),
        subTopic: String(meta.subTopic || meta.subtopic || ""),
        examTags: Array.isArray(meta.examTags) ? meta.examTags.map(String) : [],
        language: (meta.language as "en" | "or" | "bilingual") || "en",
        status: "published" as const,
        summary: String(meta.summary || row.description || ""),
        sources: Array.isArray(meta.sources) ? meta.sources.map(String) : [],
        sections: Array.isArray(meta.sections) ? (meta.sections as never[]) : [],
        updatedAt:
          typeof meta.updatedAt === "string" ? meta.updatedAt : String(row.created_at || ""),
      };
    })
    .filter((n) => {
      if (slug && n.slug !== slug && n.id !== slug) return false;
      if (subject && subject !== "all" && n.subject.toLowerCase() !== subject) return false;
      return true;
    });

  const combined =
    dbNotes.length > 0
      ? dbNotes
      : STARTER_NOTES.filter((n) => {
          if (slug && n.slug !== slug && n.id !== slug) return false;
          if (subject && subject !== "all" && n.subject.toLowerCase() !== subject) return false;
          return true;
        });

  return NextResponse.json({
    success: true,
    source: dbNotes.length > 0 ? "database" : "starter",
    notes: combined,
  });
}