import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { planNoteMerge, type NoteDocLike, type NoteSectionItem } from "@/lib/notes-dedup";
import {
  buildCanonicalNoteSlug,
  resolveCanonicalNoteTaxonomy,
} from "@/lib/notesTaxonomyRouter";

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

export async function POST(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      publishedNotes?: NoteDocLike[];
      incoming?: NoteDocLike;
    };

    if (!body?.incoming || !Array.isArray(body.incoming.sections)) {
      return NextResponse.json(
        { success: false, error: "Invalid incoming note payload" },
        { status: 400 }
      );
    }

    const resolved = resolveCanonicalNoteTaxonomy({
      subject: body.incoming.subject,
      chapter: body.incoming.chapter,
      topic: body.incoming.topic,
      subTopic: body.incoming.subTopic,
      sectionHeadings: body.incoming.sections.map((s) => s.heading || ""),
      bodySample: body.incoming.sections.map((s) => s.body || "").join(" ").slice(0, 700),
      respectExplicitSubject: true,
    });

    const canonicalIncoming: NoteDocLike = {
      ...body.incoming,
      subject: resolved.subject,
      topic: resolved.topic,
      subTopic: resolved.subTopic,
      slug: buildCanonicalNoteSlug(resolved.subject, resolved.topic),
    };

    let publishedNotes: NoteDocLike[] = body.publishedNotes ?? [];
    if (publishedNotes.length === 0) {
      const supabase = getSupabase();
      if (supabase) {
        const { data } = await supabase
          .from("content")
          .select("id,title,description,metadata")
          .eq("content_type", "study_note")
          .limit(1000);
        publishedNotes = (data || []).map((row) => {
          const m = ((row.metadata && typeof row.metadata === "object" ? row.metadata : {}) as Record<string, unknown>);
          return {
            id: row.id,
            slug: String(m.slug || row.id),
            subject: String(m.subject || "Miscellaneous"),
            chapter: String(m.chapter || "General"),
            topic: String(m.topic || row.title || ""),
            subTopic: String(m.subTopic || m.subtopic || ""),
            summary: String(m.summary || row.description || ""),
            sections: Array.isArray(m.sections) ? (m.sections as NoteSectionItem[]) : [],
          };
        });
      }
    }

    const plan = planNoteMerge(publishedNotes, canonicalIncoming);
    return NextResponse.json({
      success: true,
      plan,
      resolvedTaxonomy: resolved,
      canonicalSlug: canonicalIncoming.slug,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Check failed" },
      { status: 500 }
    );
  }
}