import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { resolveExamRankScope } from "@/lib/examRankScope";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

type StoredAttempt = {
  id: string;
  clientAttemptId?: string;
  mode?: "MOCK" | "PYQ";
  attemptNumber: number;
  paperId: string;
  paperTitle: string;
  exam: string;
  candidateName: string;
  userId?: string | null;
  netScore: number;
  maxMarks: number;
  accuracy: number;
  timeSeconds: number;
  submittedAt: string;
};

function mapRowToAttempt(row: Record<string, unknown>): StoredAttempt {
  const m = (row.metadata as Record<string, unknown>) || {};
  return {
    id: String(row.id),
    clientAttemptId: m.clientAttemptId ? String(m.clientAttemptId) : undefined,
    mode: m.mode === "PYQ" ? "PYQ" : "MOCK",
    attemptNumber: Math.max(1, Number(m.attemptNumber ?? 1)),
    paperId: String(m.paperId || ""),
    paperTitle: String(m.paperTitle || row.title || ""),
    exam: String(m.exam || ""),
    candidateName: String(m.candidateName || "Candidate"),
    userId: m.userId ? String(m.userId) : null,
    netScore: Number(m.netScore ?? 0),
    maxMarks: Number(m.maxMarks ?? 100),
    accuracy: Number(m.accuracy ?? 0),
    timeSeconds: Number(m.timeSeconds ?? 0),
    submittedAt: String(m.submittedAt || row.created_at || new Date().toISOString()),
  };
}

function computeRanking(attempts: StoredAttempt[], currentAttempt: StoredAttempt | null) {
  const bestByCandidate = new Map<string, StoredAttempt>();
  for (const item of attempts) {
    const key = item.userId ? `u:${item.userId}` : `n:${item.candidateName.toLowerCase()}:${item.id}`;
    const prev = bestByCandidate.get(key);
    if (
      !prev ||
      item.netScore > prev.netScore ||
      (item.netScore === prev.netScore && item.timeSeconds < prev.timeSeconds)
    ) {
      bestByCandidate.set(key, item);
    }
  }

  const ranked = Array.from(bestByCandidate.values()).sort((a, b) => {
    if (b.netScore !== a.netScore) return b.netScore - a.netScore;
    return a.timeSeconds - b.timeSeconds;
  });

  const totalCandidates = ranked.length;
  let userRank = 1;

  if (currentAttempt) {
    const idx = ranked.findIndex(
      (r) =>
        r.id === currentAttempt.id ||
        (currentAttempt.userId && r.userId === currentAttempt.userId)
    );
    if (idx >= 0) {
      userRank = idx + 1;
    } else {
      const betterCount = ranked.filter(
        (r) =>
          r.netScore > currentAttempt.netScore ||
          (r.netScore === currentAttempt.netScore && r.timeSeconds < currentAttempt.timeSeconds)
      ).length;
      userRank = betterCount + 1;
    }
  }

  const percentile =
    totalCandidates <= 1
      ? 100
      : Number((((totalCandidates - userRank) / (totalCandidates - 1)) * 100).toFixed(2));

  const leaderboard = ranked.slice(0, 10).map((entry, idx) => ({
    rank: idx + 1,
    candidateName: entry.candidateName,
    attemptNumber: entry.attemptNumber,
    netScore: entry.netScore,
    maxMarks: entry.maxMarks,
    accuracy: entry.accuracy,
    timeSeconds: entry.timeSeconds,
    isCurrentUser: Boolean(
      currentAttempt &&
        (entry.id === currentAttempt.id ||
          (currentAttempt.userId && entry.userId === currentAttempt.userId))
    ),
  }));

  return {
    rank: userRank,
    totalCandidates: Math.max(totalCandidates, currentAttempt ? 1 : 0),
    percentile,
    leaderboard,
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const paperId = String(searchParams.get("paperId") || "").trim();
  const exam = String(searchParams.get("exam") || "").trim();
  const userId = String(searchParams.get("userId") || "").trim();

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
  }

  // If userId is provided, return full attempt history with live rank per paper for Candidate Dashboard
  if (userId) {
    const { data, error } = await supabase
      .from("content")
      .select("id, title, metadata, created_at")
      .eq("content_type", "mock_attempt")
      .order("created_at", { ascending: false })
      .limit(1000);

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const allAttempts = (data ?? []).map((r) => mapRowToAttempt(r as Record<string, unknown>));
    const userAttempts = allAttempts.filter((a) => a.userId === userId);

    const enrichedHistory = userAttempts.map((att) => {
      const samePaper = allAttempts.filter((a) => a.paperId === att.paperId);
      const rInfo = computeRanking(samePaper, att);
      return {
        ...att,
        rank: rInfo.rank,
        totalCandidates: rInfo.totalCandidates,
        percentile: rInfo.percentile,
      };
    });

    return NextResponse.json(
      { success: true, attempts: enrichedHistory },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { data, error } = await supabase
    .from("content")
    .select("id, title, metadata, created_at")
    .eq("content_type", "mock_attempt")
    .contains("metadata", paperId ? { paperId } : {})
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const rows: StoredAttempt[] = (data ?? [])
    .map((row) => mapRowToAttempt(row as Record<string, unknown>))
    .filter((item) => {
      if (paperId && item.paperId === paperId) return true;
      if (!paperId && exam && item.exam.toLowerCase() === exam.toLowerCase()) return true;
      return false;
    });

  const scope = resolveExamRankScope(exam || rows[0]?.exam || "");
  const stats = computeRanking(rows, null);

  return NextResponse.json({ success: true, scope, ...stats }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
  }

  try {
    const body = await request.json();
    const paperId = String(body?.paperId || "general-mock").trim();
    const paperTitle = String(body?.paperTitle || "SARJOM Practice Test").trim();
    const exam = String(body?.exam || "General Exam").trim();
    const mode = body?.mode === "PYQ" ? "PYQ" : "MOCK";
    const clientAttemptId = body?.clientAttemptId ? String(body.clientAttemptId).trim() : "";
    const rawName = String(body?.candidateName || "").trim();
    const candidateName = rawName || "Candidate";
    const userId = body?.userId ? String(body.userId).trim() : null;
    const netScore = Number(Number(body?.netScore ?? 0).toFixed(2));
    const maxMarks = Math.max(1, Number(body?.maxMarks ?? 100));
    const accuracy = Math.max(0, Math.min(100, Number(body?.accuracy ?? 0)));
    const timeSeconds = Math.max(1, Math.round(Number(body?.timeSeconds ?? 60)));

    // Fetch existing attempts for this paper to compute attemptNumber and prevent duplicates
    const { data: existingData } = await supabase
      .from("content")
      .select("id, title, metadata, created_at")
      .eq("content_type", "mock_attempt")
      .contains("metadata", { paperId })
      .order("created_at", { ascending: false })
      .limit(500);

    const existingAttempts: StoredAttempt[] = (existingData ?? [])
      .map((row) => mapRowToAttempt(row as Record<string, unknown>))
      .filter((item) => item.paperId === paperId);

    // Idempotency check: if this exact clientAttemptId was already recorded, return existing rank
    if (clientAttemptId) {
      const duplicate = existingAttempts.find((a) => a.clientAttemptId === clientAttemptId);
      if (duplicate) {
        const scope = resolveExamRankScope(exam);
        const ranking = computeRanking(existingAttempts, duplicate);
        return NextResponse.json(
          { success: true, attemptNumber: duplicate.attemptNumber, scope, ...ranking },
          { status: 200 }
        );
      }
    }

    const priorSameUserCount = existingAttempts.filter((a) =>
      userId
        ? a.userId === userId
        : a.candidateName.toLowerCase() === candidateName.toLowerCase()
    ).length;

    const attemptNumber = priorSameUserCount + 1;
    const attemptId = randomUUID();
    const submittedAt = new Date().toISOString();

    const attemptPayload: StoredAttempt = {
      id: attemptId,
      clientAttemptId: clientAttemptId || undefined,
      mode,
      attemptNumber,
      paperId,
      paperTitle,
      exam,
      candidateName,
      userId,
      netScore,
      maxMarks,
      accuracy,
      timeSeconds,
      submittedAt,
    };

    const { error: insertError } = await supabase.from("content").insert({
      id: attemptId,
      content_type: "mock_attempt",
      title: `[${mode} #${attemptNumber}] ${exam} - ${paperTitle}`,
      description: `${candidateName} scored ${netScore}/${maxMarks}`,
      status: "published",
      metadata: attemptPayload,
    });

    if (insertError) {
      return NextResponse.json({ success: false, error: insertError.message }, { status: 500 });
    }

    const updatedAttempts = [attemptPayload, ...existingAttempts];
    const scope = resolveExamRankScope(exam);
    const ranking = computeRanking(updatedAttempts, attemptPayload);

    return NextResponse.json(
      {
        success: true,
        attemptNumber,
        scope,
        ...ranking,
      },
      { status: 200 }
    );
  } catch (e) {
    return NextResponse.json(
      { success: false, error: e instanceof Error ? e.message : "Could not record rank." },
      { status: 500 }
    );
  }
}
