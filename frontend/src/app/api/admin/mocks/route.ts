import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { MOCK_CATALOG } from "@/data/mockCatalog";
import { buildAutoOptionExplanations } from "@/lib/rawQuestionParser";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const { data, error } = await supabase
    .from("content")
    .select("*")
    .eq("content_type", "mock")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  const dbRecords = data ?? [];
  const seenKeys = new Set(
    dbRecords.map((r: { id: string; title?: string; metadata?: { exam?: string; title?: string } }) =>
      `${String(r.metadata?.exam || "").trim().toLowerCase()}::${String(r.metadata?.title || r.title || "").trim().toLowerCase()}`
    )
  );
  const dbIds = new Set(dbRecords.map((r: { id: string }) => r.id));

  const catalogRecords = MOCK_CATALOG.filter((m) => {
    if (dbIds.has(m.id)) return false;
    const key = `${String(m.exam || "").trim().toLowerCase()}::${String(m.title || "").trim().toLowerCase()}`;
    if (seenKeys.has(key)) return false;
    seenKeys.add(key);
    return true;
  }).map((m) => ({
    id: m.id,
    title: m.title,
    description: m.subtitle,
    source: "catalog",
    metadata: m,
  }));

  return NextResponse.json({ success: true, records: [...dbRecords, ...catalogRecords] }, { status: 200 });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  try {
    const body = await request.json();
    const title = String(body?.title ?? "").trim();
    const exam = String(body?.exam ?? "Odisha Police SI").trim();
    const subtitle = String(body?.subtitle ?? "Full CBT Mock Practice Set").trim();
    const tab = ["full", "subject", "chapter", "topic"].includes(body?.tab) ? body.tab : "full";
    const subject = String(body?.subject ?? "General Studies").trim();
    const chapter = String(body?.chapter ?? "Mixed Practice").trim();
    const topic = String(body?.topic ?? "Full Syllabus").trim();
    const durationMinutes = Math.max(5, Number(body?.durationMinutes ?? 60));
    const positiveMarks = Number(body?.positiveMarks ?? 1);
    const negativeMarks = Number(body?.negativeMarks ?? 0.25);
    const rawQuestions = Array.isArray(body?.questions) ? body.questions : [];

    if (!title) return NextResponse.json({ success: false, error: "Mock test title is required." }, { status: 400 });
    if (rawQuestions.length === 0) {
      return NextResponse.json({ success: false, error: "At least 1 question is required for a Mock Test." }, { status: 400 });
    }

    const questions = rawQuestions.map((q: Record<string, unknown>, idx: number) => {
      const options = Array.isArray(q.options) ? q.options.map((o) => String(o ?? "").trim()) : [];
      const optionsOr = Array.isArray(q.options_or) ? q.options_or.map((o) => String(o ?? "").trim()) : undefined;
      const correctIndex = Number(q.correctIndex ?? q.correctAnswer ?? q.answerIndex ?? 0);
      const explanation = String(q.explanation ?? "").trim();
      const rawOptExp = Array.isArray(q.optionExplanations)
        ? q.optionExplanations.map((x) => String(x ?? "").trim())
        : [];
      const autoExp = buildAutoOptionExplanations(options, correctIndex, explanation);
      return {
        id: String(q.id || `mock-q-${idx + 1}-${randomUUID().slice(0, 6)}`),
        subject: String(q.subject || subject),
        chapter: String(q.chapter || chapter),
        topic: String(q.topic || topic),
        year: String(q.year || "2026"),
        question: String(q.question || "").trim(),
        ...(q.question_or ? { question_or: String(q.question_or).trim() } : {}),
        options,
        ...(optionsOr && optionsOr.length === 4 ? { options_or: optionsOr } : {}),
        correctIndex,
        explanation,
        optionExplanations: [0, 1, 2, 3].map((i) => rawOptExp[i] || autoExp[i]),
      };
    });

    const isBilingual = questions.some((q: { question_or?: string; options_or?: string[] }) => Boolean(q.question_or || q.options_or));
    const id = typeof body?.id === "string" && body.id.trim() ? body.id.trim() : `mock-${randomUUID()}`;
    const now = new Date().toISOString();

    const row = {
      id,
      content_type: "mock",
      title,
      description: subtitle,
      status: "published",
      metadata: {
        exam,
        code: `MOCK ${questions.length}Q`,
        year: "2026",
        sessionLabel: tab === "full" ? "Full Mock Test" : `${tab.toUpperCase()} Mock`,
        tab,
        title,
        subtitle,
        subject,
        chapter,
        topic,
        questionsCount: questions.length,
        durationMinutes,
        positiveMarks,
        negativeMarks,
        cutOffScore: Math.round(questions.length * positiveMarks * 0.65),
        isBilingual,
        questions,
      },
    };

    const { error } = await supabase.from("content").upsert(row, { onConflict: "id" });
    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });

    return NextResponse.json({ success: true, record: row }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Mock creation failed." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();
  if (!id) return NextResponse.json({ success: false, error: "Mock ID required." }, { status: 400 });

  const { error } = await supabase.from("content").delete().eq("id", id).eq("content_type", "mock");
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  return NextResponse.json({ success: true }, { status: 200 });
}
