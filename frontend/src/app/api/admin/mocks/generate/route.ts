import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { loadPyqBankFromSupabase } from "@/lib/notes-pyq-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "").trim();
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function hasOdiaScript(text: string): boolean {
  return /[\u0B00-\u0B7F]/.test(String(text || ""));
}

function normQ(s: string): string {
  return String(s || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[^\p{L}\p{N} ]+/gu, " ")
    .trim();
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase service key missing." }, { status: 500 });
  }

  try {
    const body = (await request.json()) as {
      action?: "generate" | "audit";
      questions?: Array<Record<string, unknown>>;
      subject?: string;
      topic?: string;
      yearFrom?: number;
      yearTo?: number;
      count?: number;
      subtopic?: string;
      preferBilingual?: boolean;
      odiaOnly?: boolean;
      englishOnly?: boolean;
    };

    if (body.action === "audit" && Array.isArray(body.questions)) {
      const seen = new Set<string>();
      let duplicateCount = 0;
      let missingOptionsCount = 0;
      let missingExplanationCount = 0;
      let bilingualCount = 0;

      for (const q of body.questions) {
        const text = String(q.question || "").trim();
        const key = normQ(text);
        if (key) {
          if (seen.has(key)) duplicateCount++;
          else seen.add(key);
        }
        const opts = Array.isArray(q.options) ? q.options : [];
        if (opts.length !== 4 || opts.some((o) => !String(o ?? "").trim())) {
          missingOptionsCount++;
        }
        const optExps = Array.isArray(q.optionExplanations) ? q.optionExplanations : [];
        const hasExp =
          String(q.explanation || "").trim().length > 0 ||
          (optExps.length === 4 && optExps.every((x) => String(x ?? "").trim().length > 0));
        if (!hasExp) missingExplanationCount++;
        if (String(q.question_or || "").trim()) bilingualCount++;
      }

      return NextResponse.json({
        success: true,
        quality: {
          total: body.questions.length,
          duplicateCount,
          missingOptionsCount,
          missingExplanationCount,
          bilingualCount,
          readyToPublish: duplicateCount === 0 && missingOptionsCount === 0,
        },
      });
    }

    const count = Math.min(Math.max(Number(body.count ?? 25) || 25, 1), 300);
    const subtopicFilter = String(body.subtopic || "").trim().toLowerCase();
    const odiaOnly = Boolean(body.odiaOnly);
    const englishOnly = Boolean(body.englishOnly);
    const subjFilter = String(body.subject || "").trim().toLowerCase();
    const topicFilter = String(body.topic || "").trim().toLowerCase();
    const yearFrom = Number(body.yearFrom || 0) || 0;
    const yearTo = Number(body.yearTo || 0) || 0;
    const preferBilingual = Boolean(body.preferBilingual);

    const bankRes = await loadPyqBankFromSupabase(supabase);
    const candidates = bankRes.bank.filter((item) => {
      if (subjFilter && subjFilter !== "all" && item.subject.toLowerCase() !== subjFilter) return false;
      if (topicFilter && !item.topic.toLowerCase().includes(topicFilter)) return false;
      const yr = Number((item.year || "").match(/\d{4}/)?.[0] || 0);
      if (yearFrom && yr && yr < yearFrom) return false;
      if (yearTo && yr && yr > yearTo) return false;
      return true;
    });

    // Fetch full metadata for top sampled IDs (bounded up to count * 3)
    const seenSig = new Set<string>();
    const uniqueCandidates = candidates.filter((c) => {
      const sig = normQ(c.question);
      if (!sig || seenSig.has(sig)) return false;
      seenSig.add(sig);
      return true;
    });

    // Deterministic spread across pool so drafts don't always pick identical top rows
    const langFiltered = odiaOnly
      ? uniqueCandidates.filter((c) => hasOdiaScript(c.question) || hasOdiaScript(String((c as unknown as Record<string, unknown>).question_or || "")))
      : englishOnly
        ? uniqueCandidates.filter((c) => !hasOdiaScript(c.question))
        : uniqueCandidates;
    const pool = langFiltered.length > 0 ? langFiltered : ((odiaOnly || englishOnly) ? [] : bankRes.bank);
    const step = Math.max(1, Math.floor(pool.length / Math.min(pool.length, count * 2)));
    const pickedIds: string[] = [];
    for (let i = 0; i < pool.length && pickedIds.length < Math.min(count * 2, 240); i += step) {
      pickedIds.push(pool[i].id);
    }

    const { data: fullRows, error: fullErr } = await supabase
      .from("content")
      .select("id,title,metadata")
      .eq("content_type", "pyq")
      .in("id", pickedIds);
    if (fullErr) throw new Error(fullErr.message);

    const rowMap = new Map((fullRows || []).map((r) => [String(r.id), r]));
    const drafted: Array<Record<string, unknown>> = [];
    const seenDraftQ = new Set<string>();
    let missingExplanationCount = 0;
    let bilingualCount = 0;

    const ordered = [...pickedIds].sort((a, b) => {
      if (!preferBilingual) return 0;
      const ma = ((rowMap.get(a)?.metadata || {}) as Record<string, unknown>);
      const mb = ((rowMap.get(b)?.metadata || {}) as Record<string, unknown>);
      const ba = String(ma.question_or || "").trim() ? 1 : 0;
      const bb = String(mb.question_or || "").trim() ? 1 : 0;
      return bb - ba;
    });

    for (const id of ordered) {
      if (drafted.length >= count) break;
      const row = rowMap.get(id);
      if (!row) continue;
      const m = (row.metadata && typeof row.metadata === "object" ? row.metadata : {}) as Record<string, unknown>;
      const rawQ = String(m.question || row.title || "").trim();
      const qOr = String(m.question_or || "").trim();
      const hasQOr = hasOdiaScript(qOr);
      const hasQRaw = hasOdiaScript(rawQ);
      if (odiaOnly && !hasQOr && !hasQRaw) continue;
      if (englishOnly && hasQRaw) continue;
      const qText = odiaOnly && hasQOr && !hasQRaw ? qOr : rawQ;
      const sig = normQ(qText);
      if (!qText || !sig || seenDraftQ.has(sig)) continue;
      const opts = Array.isArray(m.options) ? m.options.map((o) => String(o ?? "").trim()) : [];
      if (opts.length !== 4 || opts.some((o) => !o)) continue;

      seenDraftQ.add(sig);
      const hasBilingual = Boolean(qOr);
      if (hasBilingual) bilingualCount++;
      const optExps = Array.isArray(m.optionExplanations) ? m.optionExplanations : [];
      const hasExp =
        String(m.explanation || "").trim().length > 0 ||
        (optExps.length === 4 && optExps.every((x) => String(x ?? "").trim().length > 0));
      if (!hasExp) missingExplanationCount++;

      drafted.push({
        id: String(row.id),
        question: qText,
        ...(hasBilingual ? { question_or: qOr } : {}),
        options: opts,
        ...(Array.isArray(m.options_or) && m.options_or.length === 4 ? { options_or: m.options_or } : {}),
        correctIndex: Number(m.answerIndex ?? m.correctAnswer ?? 0),
        subject: String(m.subject || "General Studies"),
        topic: String(body.topic || m.topic || "General").trim(),
        ...(String(body.subtopic || m.subtopic || "").trim()
          ? { subtopic: String(body.subtopic || m.subtopic || "").trim() }
          : {}),
        explanation: String(m.explanation || ""),
        ...(optExps.length === 4 ? { optionExplanations: optExps } : {}),
      });
    }

    return NextResponse.json({
      success: true,
      bankCount: bankRes.count,
      matchedPoolCount: candidates.length,
      questions: drafted,
      quality: {
        total: drafted.length,
        duplicateCount: 0,
        missingOptionsCount: 0,
        missingExplanationCount,
        bilingualCount,
        readyToPublish: drafted.length > 0,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Auto-generate failed." },
      { status: 500 }
    );
  }
}
