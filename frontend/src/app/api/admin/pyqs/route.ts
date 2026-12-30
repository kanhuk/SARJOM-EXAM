import { revalidatePath } from "next/cache";
import { invalidatePyqBankCache } from "@/lib/notes-pyq-sync";
import { randomUUID } from "node:crypto";
let _pyqImportSeq = 0;
import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { ALL_PYQ_DATASETS } from "@/data/pyqMasterRegistry";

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

const LOCAL_PYQ_STORE = path.join(process.cwd(), "src", "data", "adminSavedPyqs.json");

function readLocalSavedPyqs(): Array<Record<string, unknown>> {
  try {
    if (!fs.existsSync(LOCAL_PYQ_STORE)) return [];
    const raw = fs.readFileSync(LOCAL_PYQ_STORE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalSavedPyqs(rows: Array<Record<string, unknown>>) {
  if (process.env.ALLOW_LOCAL_PYQ_MIRROR !== "true") return;
  try {
    const existing = readLocalSavedPyqs();
    const map = new Map<string, Record<string, unknown>>();
    for (const item of existing) {
      if (item && typeof item.id === "string") map.set(item.id, item);
    }
    for (const row of rows) {
      if (row && typeof row.id === "string") map.set(row.id, row);
    }
    fs.mkdirSync(path.dirname(LOCAL_PYQ_STORE), { recursive: true });
    fs.writeFileSync(LOCAL_PYQ_STORE, JSON.stringify(Array.from(map.values()), null, 2), "utf8");
  } catch {
    // Ignore read-only filesystem in serverless prod
  }
}

function deleteLocalSavedPyq(id: string) {
  if (process.env.ALLOW_LOCAL_PYQ_MIRROR !== "true") return;
  try {
    const existing = readLocalSavedPyqs().filter((x) => String(x.id) !== id);
    fs.mkdirSync(path.dirname(LOCAL_PYQ_STORE), { recursive: true });
    fs.writeFileSync(LOCAL_PYQ_STORE, JSON.stringify(existing, null, 2), "utf8");
  } catch {
    // Ignore
  }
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
      return cleanExp || `Correct: Option ${correctLetter} ("${cleanOpt}") is the verified answer.`;
    }
    return `Incorrect: "${cleanOpt}" does not satisfy the factual or analytical criteria here; Option ${correctLetter} ("${correctOpt}") is correct.`;
  });
}

function normalizeQuestionPayload(raw: Record<string, unknown>) {
  const question = typeof raw.question === "string" ? raw.question.trim() : "";
  const question_or = typeof raw.question_or === "string" && raw.question_or.trim() ? raw.question_or.trim() : undefined;
  const imageUrl = typeof raw.imageUrl === "string" && raw.imageUrl.trim() ? raw.imageUrl.trim() : undefined;
  const options = Array.isArray(raw.options)
    ? raw.options.map((o: unknown) => String(o ?? "").trim())
    : [];
  const rawOptionsOr = Array.isArray(raw.options_or)
    ? raw.options_or.map((o: unknown) => String(o ?? "").trim())
    : [];
  const options_or = rawOptionsOr.length === 4 && rawOptionsOr.some((o: unknown) => o) ? rawOptionsOr : undefined;

  const answerIndex = Number(raw.answerIndex ?? raw.correctAnswer ?? 0);
  const examName = typeof raw.examName === "string" && raw.examName.trim() ? raw.examName.trim() : "OPSC ASO";
  const year = typeof raw.year === "string" && raw.year.trim() ? raw.year.trim() : "2022";
  const paper = typeof raw.paper === "string" && raw.paper.trim() ? raw.paper.trim() : "Paper 1";
  const subject = typeof raw.subject === "string" && raw.subject.trim() ? raw.subject.trim() : "General Awareness";
  const topic = typeof raw.topic === "string" && raw.topic.trim() ? raw.topic.trim() : "General";
  const subtopic = typeof raw.subtopic === "string" ? raw.subtopic.trim() : typeof raw.subTopic === "string" ? raw.subTopic.trim() : "";
  const explanation = typeof raw.explanation === "string" ? raw.explanation.trim() : "";

  if (!question) throw new Error("Question text is required.");
  if (options.length < 4 || options.some((o: unknown) => !o)) {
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
    ...(question_or ? { question_or } : {}),
    ...(imageUrl ? { imageUrl } : {}),
    options,
    ...(options_or ? { options_or } : {}),
    answerIndex,
    examName,
    year,
    paper,
    subject,
    topic,
    ...(subtopic ? { subtopic } : {}),
    explanation,
    optionExplanations,
  };
}

function mapCatalogSet(
  list: Array<Record<string, unknown>>,
  examName: string,
  year: string,
  paper: string
) {
  return list.map((q) => ({
    id: String(q.id),
    title: String(q.question || ""),
    source: "catalog",
    metadata: {
          questionNumber: (q.questionNumber ?? (q.metadata && typeof q.metadata === "object" ? (q.metadata as Record<string, unknown>).questionNumber : null) ?? null),
          isCancelled: Boolean(q.isCancelled ?? (q.metadata && typeof q.metadata === "object" ? (q.metadata as Record<string, unknown>).isCancelled : false) ?? false),
      question: String(q.question || ""),
      ...(q.question_or ? { question_or: String(q.question_or) } : {}),
        ...(q.imageUrl ? { imageUrl: String(q.imageUrl) } : {}),
      options: Array.isArray(q.options) ? q.options : [],
      ...(Array.isArray(q.options_or) ? { options_or: q.options_or } : {}),
      answerIndex: Number(q.answerIndex ?? q.correctAnswer ?? 0),
      examName,
      year,
      paper,
      subject: String(q.subject || "General"),
      topic: String(q.topic || "General"),
      ...(q.subtopic || q.subTopic ? { subtopic: String(q.subtopic || q.subTopic) } : {}),
      explanation: String(q.explanation || ""),
      optionExplanations: Array.isArray(q.optionExplanations) ? q.optionExplanations : [],
    },
  }));
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  const dbRecords: Array<Record<string, unknown>> = [];
  const supabase = getSupabase();

  if (supabase) {
    const pageSize = 1000;
    for (let from = 0; from < 20000; from += pageSize) {
      const { data, error } = await supabase
        .from("content")
        .select("id,title,metadata")
        .eq("content_type", "pyq")
        .order("id", { ascending: true })
        .range(from, from + pageSize - 1);

      if (error || !data || data.length === 0) break;
      dbRecords.push(...data);
      if (data.length < pageSize) break;
    }
  }

  const localSaved = readLocalSavedPyqs();
  const mergedMap = new Map<string, Record<string, unknown>>();
  for (const r of localSaved) mergedMap.set(String(r.id), r);
  for (const r of dbRecords) mergedMap.set(String(r.id), r);
  const mergedDbRecords = Array.from(mergedMap.values());
  const dbIds = new Set(mergedDbRecords.map((r) => String(r.id)));

  const allCatalogRecords = ALL_PYQ_DATASETS.flatMap((ds) =>
    mapCatalogSet(ds.questions as unknown as Array<Record<string, unknown>>, ds.examName, ds.year, ds.paper)
  ).filter((item) => !dbIds.has(String(item.id)));

  return NextResponse.json({ success: true, records: [...mergedDbRecords, ...allCatalogRecords] }, { status: 200 });
}


function validateAndNormalizePyqItem(raw: any) {
  const meta = raw?.metadata && typeof raw.metadata === "object" ? raw.metadata : {};
  const question = String(meta.question ?? raw?.question ?? raw?.title ?? "").trim();
  const options = Array.isArray(meta.options)
    ? meta.options.map((o: unknown) => String(o ?? "").trim())
    : Array.isArray(raw?.options)
      ? raw.options.map((o: unknown) => String(o ?? "").trim())
      : [];

  const ansRaw = meta.answerIndex ?? raw?.answerIndex;
  const answerIndex = Number(ansRaw);

  if (!question) throw new Error("Question text missing.");
  if (options.length !== 4 || options.some((o: unknown) => !o)) {
    throw new Error("Exactly 4 non-empty options are required.");
  }
  if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) {
    throw new Error(`Invalid answerIndex (${ansRaw}). Must be integer 0..3.`);
  }

  const id = String(raw?.id ?? meta?.id ?? `pyq-${randomUUID().slice(0, 8)}`).trim();
  const title = String(raw?.title ?? question).trim();
  const description = String(raw?.description ?? meta?.explanation ?? "").trim();
  const explanation = String(meta?.explanation ?? description).trim();
  const optionExplanations =
    Array.isArray(meta?.optionExplanations) && meta.optionExplanations.length === 4
      ? meta.optionExplanations.map((x: unknown) => String(x ?? "").trim())
      : buildFallbackOptionExplanations(options, answerIndex, explanation);

  return {
    id,
    content_type: "pyq",
    title,
    description,
    metadata: {
      ...meta,
      question,
      options,
      answerIndex,
      explanation,
      optionExplanations,
      verified: true,
    },
  };
}

export async function POST(req: Request) {
  try {
    const supabase = getSupabase();
    if (!supabase) {
      return NextResponse.json({ success: false, error: "Supabase admin client not configured." }, { status: 500 });
    }
    const body = await req.json();
    const items = Array.isArray(body?.items) ? body.items : body ? [body] : [];
    if (items.length === 0 || items.length > 200) {
      return NextResponse.json({ success: false, error: "Provide between 1 and 200 questions." }, { status: 400 });
    }

    const now = new Date().toISOString();
    const rows = items.map((item: Record<string, unknown>) => {
      const normalized = normalizeQuestionPayload(item);
      const id = typeof item.id === "string" && item.id.trim() ? item.id.trim() : `pyq-${Date.now()}-${String(++_pyqImportSeq).padStart(4, "0")}-${randomUUID().slice(0, 6)}`;
      return {
        id,
        content_type: "pyq",
        title: normalized.question,
        description: normalized.explanation || `${normalized.examName} (${normalized.year}) - ${normalized.subject}`,
        status: "published",
        metadata: {
          ...normalized,
          verified: true,
          updatedAt: now,
        },
      };
    });

    const { data, error } = await supabase.from("content").upsert(rows, { onConflict: "id" }).select();
    if (error) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
          hint: "Check SUPABASE_SERVICE_ROLE_KEY and RLS policies on content table.",
        },
        { status: error.message.toLowerCase().includes("row-level security") ? 403 : 500 }
      );
    }

    writeLocalSavedPyqs(rows);
    invalidatePyqBankCache();
    revalidatePath("/"); revalidatePath("/pyq");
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

  deleteLocalSavedPyq(id);
  const { error } = await supabase.from("content").delete().eq("id", id).eq("content_type", "pyq");
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  invalidatePyqBankCache();
  revalidatePath("/"); revalidatePath("/pyq");
  return NextResponse.json({ success: true }, { status: 200 });
}
