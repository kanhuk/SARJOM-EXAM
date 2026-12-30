import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import {
  mergeSectionLists,
  planNoteMerge,
  type NoteDocLike,
  type NoteSectionItem,
} from "@/lib/notes-dedup";
import { autoSyncSectionsWithPyqsAsync } from "@/lib/notes-pyq-sync";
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

function rowToDocLike(row: Record<string, unknown>): NoteDocLike {
  const m = (row.metadata && typeof row.metadata === "object"
    ? row.metadata
    : {}) as Record<string, unknown>;
  return {
    id: String(row.id || ""),
    slug: String(m.slug || row.id || ""),
    subject: String(m.subject || "Miscellaneous"),
    chapter: String(m.chapter || "General"),
    topic: String(m.topic || row.title || ""),
    subTopic: String(m.subTopic || m.subtopic || ""),
    summary: String(m.summary || row.description || ""),
    sections: Array.isArray(m.sections) ? (m.sections as NoteSectionItem[]) : [],
  };
}

export async function GET(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: true, notes: [] });

  const { data, error } = await supabase
    .from("content")
    .select("id,title,description,status,metadata,created_at")
    .eq("content_type", "study_note")
    .order("created_at", { ascending: false })
    .limit(1000);

  if (error) {
    console.error("[api/admin/notes GET]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    notes: (data || []).map((row) => {
      const meta = (row.metadata && typeof row.metadata === "object"
        ? row.metadata
        : {}) as Record<string, unknown>;
      return {
        id: row.id,
        title: row.title,
        status: row.status,
        metadata: meta,
        updatedAt: typeof meta.updatedAt === "string" ? meta.updatedAt : row.created_at,
      };
    }),
  });
}

export async function POST(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Database not configured." }, { status: 500 });
  }

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const rawSubject = String(body.subject || "General Studies").trim();
  const rawChapter = String(body.chapter || "").trim();
  const rawTopic = String(body.topic || "").trim();
  const rawSubTopic = String(body.subTopic || body.subtopic || "").trim();
  const summary = String(body.summary || "").trim();
  const status = body.status === "published" ? "published" : "draft";
  const mergeMode = String(body.mergeMode || "auto"); // "auto" | "replace"
  const forceAppendConflicts = Boolean(body.forceAppendConflicts);
  const existingId = typeof body.id === "string" && body.id.trim() ? body.id.trim() : "";

  const incomingSectionsRaw = Array.isArray(body.sections)
    ? (body.sections as NoteSectionItem[])
    : [];

  if (!rawTopic && incomingSectionsRaw.length === 0) {
    return NextResponse.json(
      { success: false, error: "Topic title or sections required." },
      { status: 400 }
    );
  }

  // 1. Canonical Taxonomy Auto-Routing (works regardless of AI / OCR / PDF / Manual source)
  const resolved = resolveCanonicalNoteTaxonomy({
    subject: rawSubject,
    chapter: rawChapter,
    topic: rawTopic,
    subTopic: rawSubTopic,
    sectionHeadings: incomingSectionsRaw.map((s) => s.heading || ""),
    bodySample: incomingSectionsRaw.map((s) => s.body || "").join(" ").slice(0, 700),
    respectExplicitSubject: true,
  });

  const subject = resolved.subject;
  const topic = resolved.topic;
  const subTopic = resolved.subTopic;
  const chapter = rawChapter || topic;
  const slug = buildCanonicalNoteSlug(subject, topic);
  const nowIso = new Date().toISOString();

  const incomingSections: NoteSectionItem[] = incomingSectionsRaw.map((s, idx) => ({
    ...s,
    id: s.id && String(s.id).trim() ? String(s.id).trim() : `sec-${Date.now()}-${idx}-${randomUUID().slice(0, 5)}`,
    heading: String(s.heading || rawTopic || topic).trim(),
    subTopic: String(s.subTopic || subTopic).trim(),
    body: String(s.body || "").trim(),
  }));
    const autoSynced = await autoSyncSectionsWithPyqsAsync({ subject, topic, sections: incomingSections });
    incomingSections.splice(0, incomingSections.length, ...autoSynced.sections);

  const incomingExamTags = Array.isArray(body.examTags) ? body.examTags.map(String) : [];
  const incomingSources = Array.isArray(body.sources) ? body.sources.map(String) : [];

  // 2. Explicit replace/edit mode by existing ID
  if (existingId && mergeMode === "replace") {
    const metadata = {
      slug,
      subject,
      chapter,
      topic,
      subTopic,
      examTags: incomingExamTags,
      language: body.language || "en",
      summary,
      sources: incomingSources,
      sections: incomingSections,
      updatedAt: nowIso,
    };
    const description = summary || `${subject} > ${topic} > ${subTopic}`;
    const title = `${subject}: ${topic}`;

    const { data, error } = await supabase
      .from("content")
      .update({ title, description, status, metadata })
      .eq("id", existingId)
      .eq("content_type", "study_note")
      .select("id,title,description,status,metadata,created_at")
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({
      success: true,
      action: "updated",
      resolvedTaxonomy: resolved,
      note: data,
    });
  }

  // 3. Smart Auto-Route + Auto-Merge against live Supabase study_note rows
  const { data: existingRows } = await supabase
    .from("content")
    .select("id,title,description,status,metadata,created_at")
    .eq("content_type", "study_note")
    .limit(1000);

  const existingDocs = (existingRows || []).map((r) => rowToDocLike(r as Record<string, unknown>));
  const incomingDoc: NoteDocLike = {
    id: existingId || undefined,
    slug,
    subject,
    chapter,
    topic,
    subTopic,
    summary,
    sections: incomingSections,
  };

  const plan = planNoteMerge(existingDocs, incomingDoc);

  // 3A. Matching Master Note already exists -> Smart section-level merge!
  if (plan.status !== "NEW_NOTE" && plan.targetNoteId) {
    const matchedRow = (existingRows || []).find((r) => r.id === plan.targetNoteId);
    const oldMeta = ((matchedRow?.metadata && typeof matchedRow.metadata === "object"
      ? matchedRow.metadata
      : {}) as Record<string, unknown>);
    const oldSections = Array.isArray(oldMeta.sections)
      ? (oldMeta.sections as NoteSectionItem[])
      : [];

    const toAppend: NoteSectionItem[] = [];
    const conflicts: Array<{ existingHeading: string; incomingHeading: string; similarity: number }> = [];

    for (const d of plan.decisions) {
      if (d.action === "APPEND_NEW") {
        toAppend.push(d.section);
      } else if (d.action === "REVIEW_CONFLICT") {
        if (forceAppendConflicts) {
          toAppend.push(d.incoming);
        } else {
          conflicts.push({
            existingHeading: d.existing.heading,
            incomingHeading: d.incoming.heading,
            similarity: d.similarity,
          });
        }
      }
    }

    const mergeReport = {
      targetNoteId: plan.targetNoteId,
      targetSubject: subject,
      targetTopic: topic,
      targetSubTopic: subTopic,
      addedCount: toAppend.length,
      skippedCount: plan.summary.skipped,
      conflictCount: conflicts.length,
      conflicts,
    };

    if (toAppend.length === 0) {
      return NextResponse.json({
        success: true,
        action: conflicts.length > 0 ? "conflict_review" : "duplicate_skipped",
        resolvedTaxonomy: resolved,
        mergeReport,
        note: matchedRow,
      });
    }

    const mergedSections = mergeSectionLists(oldSections, toAppend);
    const mergedTags = Array.from(
      new Set([...(Array.isArray(oldMeta.examTags) ? oldMeta.examTags.map(String) : []), ...incomingExamTags])
    );
    const mergedSources = Array.from(
      new Set([...(Array.isArray(oldMeta.sources) ? oldMeta.sources.map(String) : []), ...incomingSources])
    );

    const nextMeta = {
      ...oldMeta,
      slug,
      subject,
      topic,
      subTopic: String(oldMeta.subTopic || subTopic),
      chapter: String(oldMeta.chapter || chapter),
      examTags: mergedTags,
      sources: mergedSources,
      sections: mergedSections,
      summary: String(oldMeta.summary || summary),
      updatedAt: nowIso,
    };

    const { data, error } = await supabase
      .from("content")
      .update({
        title: `${subject}: ${topic}`,
        description: String(nextMeta.summary || `${subject} > ${topic} > ${subTopic}`),
        status: matchedRow?.status === "published" || status === "published" ? "published" : "draft",
        metadata: nextMeta,
      })
      .eq("id", plan.targetNoteId)
      .eq("content_type", "study_note")
      .select("id,title,description,status,metadata,created_at")
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      action: "merged",
      resolvedTaxonomy: resolved,
      mergeReport,
      note: data,
    });
  }

  // 3B. Brand new canonical Topic Note
  const metadata = {
    slug,
    subject,
    chapter,
    topic,
    subTopic,
    examTags: incomingExamTags,
    language: body.language || "en",
    summary,
    sources: incomingSources,
    sections: incomingSections,
    updatedAt: nowIso,
  };

  const { data, error } = await supabase
    .from("content")
    .insert({
      id: `note-${randomUUID()}`,
      content_type: "study_note",
      title: `${subject}: ${topic}`,
      description: summary || `${subject} > ${topic} > ${subTopic}`,
      status,
      metadata,
    })
    .select("id,title,description,status,metadata,created_at")
    .single();

  if (error) {
    console.error("[api/admin/notes POST]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Could not save note." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    action: "created",
    resolvedTaxonomy: resolved,
    mergeReport: {
      targetNoteId: data.id,
      targetSubject: subject,
      targetTopic: topic,
      targetSubTopic: subTopic,
      addedCount: incomingSections.length,
      skippedCount: 0,
      conflictCount: 0,
      conflicts: [],
    },
    note: data,
  });
}

export async function DELETE(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Database not configured." }, { status: 500 });
  }

  const id = new URL(req.url).searchParams.get("id")?.trim() || "";
  if (!id) {
    return NextResponse.json({ success: false, error: "Note id is required." }, { status: 400 });
  }

  const { error } = await supabase
    .from("content")
    .delete()
    .eq("id", id)
    .eq("content_type", "study_note");

  if (error) {
    console.error("[api/admin/notes DELETE]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}