import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { odishaPoliceSi2023Paper1Questions } from "@/data/odishaPoliceSi2023Paper1";
import { odishaPoliceSi2023Paper2Questions } from "@/data/odishaPoliceSi2023Paper2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

function buildFallbackOptionExplanations(
  options: string[],
  answerIndex: number,
  explanation: string
): string[] {
  const correctOpt = (options[answerIndex] || "").trim();
  const correctLetter = String.fromCharCode(65 + answerIndex);
  const cleanExp = explanation.replace(/\s+/g, " ").trim();

  return options.map((opt, idx) => {
    const cleanOpt = (opt || "").trim();
    if (idx === answerIndex) {
      return cleanExp || `Correct answer: Option ${correctLetter} ("${cleanOpt}").`;
    }
    if (cleanExp) {
      const lowerExp = cleanExp.charAt(0).toLowerCase() + cleanExp.slice(1);
      return `Incorrect choice (${cleanOpt}): ${lowerExp}`;
    }
    return `Incorrect choice (${cleanOpt}): the verified answer is Option ${correctLetter} ("${correctOpt}").`;
  });
}

function normalizeQuestionPayload(raw: Record<string, unknown>) {
  const question = typeof raw.question === "string" ? raw.question.trim() : "";
  const options = Array.isArray(raw.options)
    ? raw.options.map((o) => String(o ?? "").trim())
    : [];
  const answerIndex = Number(raw.answerIndex ?? raw.correctAnswer ?? 0);
  const examName = typeof raw.examName === "string" && raw.examName.trim() ? raw.examName.trim() : "Odisha Police SI";
  const year = typeof raw.year === "string" && raw.year.trim() ? raw.year.trim() : "2024";
  const paper = typeof raw.paper === "string" && raw.paper.trim() ? raw.paper.trim() : "Paper 1";
  const subject = typeof raw.subject === "string" && raw.subject.trim() ? raw.subject.trim() : "General Studies";
  const topic = typeof raw.topic === "string" && raw.topic.trim() ? raw.topic.trim() : "General";
  const explanation = typeof raw.explanation === "string" ? raw.explanation.trim() : "";

  if (!question) throw new Error("Question text is required.");
  if (options.length < 4 || options.some((o) => !o)) {
    throw new Error("All 4 options (A, B, C, D) are required.");
  }
  if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) {
    throw new Error("Correct answer index must be 0, 1, 2, or 3.");
  }

  const rawOptExp = Array.isArray(raw.optionExplanations)
    ? raw.optionExplanations.map((x) => String(x ?? "").trim())
    : [];

  const autoFilled = buildFallbackOptionExplanations(options, answerIndex, explanation);
  const optionExplanations = [0, 1, 2, 3].map((i) => rawOptExp[i] || autoFilled[i]);

  return {
    question,
    options,
    answerIndex,
    examName,
    year,
    paper,
    subject,
    topic,
    explanation,
    optionExplanations,
  };
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase credentials missing." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("content")
    .select("*")
    .eq("content_type", "pyq")
    .order("updated_at", { ascending: false })
    .limit(200);

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const dbRecords = data ?? [];
  const dbIds = new Set(dbRecords.map((r: { id: string }) => r.id));

  const staticRecords = [
    ...odishaPoliceSi2023Paper1Questions.map((q) => ({
      id: q.id,
      title: q.question,
      source: "catalog",
      metadata: {
        question: q.question,
        options: q.options,
        answerIndex: Number((q as unknown as Record<string, unknown>).answerIndex ?? q.correctAnswer ?? 0),
        examName: "Odisha Police SI",
        year: "2023",
        paper: "Paper 1",
        subject: q.subject,
        topic: q.topic,
        explanation: q.explanation,
        optionExplanations: q.optionExplanations ?? [],
      },
    })),
    ...odishaPoliceSi2023Paper2Questions.map((q) => ({
      id: q.id,
      title: q.question,
      source: "catalog",
      metadata: {
        question: q.question,
        options: q.options,
        answerIndex: Number((q as unknown as Record<string, unknown>).answerIndex ?? q.correctAnswer ?? 0),
        examName: "Odisha Police SI",
        year: "2023",
        paper: "Paper 2",
        subject: q.subject,
        topic: q.topic,
        explanation: q.explanation,
        optionExplanations: q.optionExplanations ?? [],
      },
    })),
  ].filter((item) => !dbIds.has(item.id));

  return NextResponse.json({ success: true, records: [...dbRecords, ...staticRecords] }, { status: 200 });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase credentials missing." }, { status: 500 });
  }

  try {
    const body = await request.json();
    const items = Array.isArray(body?.items) ? body.items : [body];
    if (items.length === 0 || items.length > 200) {
      return NextResponse.json({ success: false, error: "Provide between 1 and 200 questions." }, { status: 400 });
    }

    const now = new Date().toISOString();
    const rows = items.map((item: Record<string, unknown>) => {
      const normalized = normalizeQuestionPayload(item);
      const id = typeof item.id === "string" && item.id.trim() ? item.id.trim() : `pyq-${randomUUID()}`;
      return {
        id,
        content_type: "pyq",
        title: normalized.question,
        description: normalized.explanation || `${normalized.examName} (${normalized.year}) - ${normalized.subject}`,
        category: "PYQ",
        status: "published",
        updated_at: now,
        metadata: {
          ...normalized,
          verified: true,
        },
      };
    });

    const { data, error } = await supabase.from("content").upsert(rows, { onConflict: "id" }).select();
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, count: rows.length, records: data ?? rows }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to save question.";
    return NextResponse.json({ success: false, error: msg }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase credentials missing." }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ success: false, error: "Question ID is required." }, { status: 400 });
  }

  const { error } = await supabase.from("content").delete().eq("id", id).eq("content_type", "pyq");
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}