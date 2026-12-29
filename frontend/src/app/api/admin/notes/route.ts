import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    ""
  )
    .replace(/^[\uFEFF\s]+|[\s]+$/g, "");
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
    .limit(300);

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
  const subject = String(body.subject || "General Studies").trim();
  const chapter = String(body.chapter || "General").trim();
  const topic = String(body.topic || "").trim();
  const subTopic = String(body.subTopic || "").trim();
  const summary = String(body.summary || "").trim();
  const status = body.status === "published" ? "published" : "draft";

  if (!topic) {
    return NextResponse.json({ success: false, error: "Topic title is required." }, { status: 400 });
  }

  const slug = String(body.slug || `${subject}-${chapter}-${topic}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const nowIso = new Date().toISOString();

  const metadata = {
    slug,
    subject,
    chapter,
    topic,
    subTopic,
    examTags: Array.isArray(body.examTags) ? body.examTags : [],
    language: body.language || "en",
    summary,
    sources: Array.isArray(body.sources) ? body.sources : [],
    sections: Array.isArray(body.sections) ? body.sections : [],
    updatedAt: nowIso,
  };

  const description = summary || `${subject} · ${chapter} · ${topic}`;
  const title = `${subject}: ${topic}`;
  const existingId = typeof body.id === "string" && body.id.trim() ? body.id.trim() : "";

  const query = existingId
    ? supabase
        .from("content")
        .update({ title, description, status, metadata })
        .eq("id", existingId)
        .eq("content_type", "study_note")
        .select("id,title,description,status,metadata,created_at")
        .single()
    : supabase
        .from("content")
        .insert({
          id: `note-${randomUUID()}`,
          content_type: "study_note",
          title,
          description,
          status,
          metadata,
        })
        .select("id,title,description,status,metadata,created_at")
        .single();

  const { data, error } = await query;
  if (error) {
    console.error("[api/admin/notes POST]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Could not save note." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, note: data });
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