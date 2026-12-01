import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { resolveExamRankScope } from "@/lib/examRankScope";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

type StoredAttempt = {
  id: string;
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

function computeRanking(attempts: StoredAttempt[], currentAttempt: StoredAttempt | null) {
  // Keep best attempt per candidate (by userId or candidateName) for fair ranking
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

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("content")
    .select("id, title, metadata, created_at")
    .eq("content_type", "mock_attempt").contains("metadata", { paperId })
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const rows: StoredAttempt[] = (data ?? [])
    .map((row: Record<string, unknown>) => {
      const m = (row.metadata as Record<string, unknown>) || {};
      return {
        id: String(row.id),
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
    })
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
    const paperTitle = String(body?.paperTitle || "SARJOM Mock Test").trim();
    const exam = String(body?.exam || "General Exam").trim();
    const rawName = String(body?.candidateName || "").trim();
    const candidateName = rawName || "Candidate";
    const userId = body?.userId ? String(body.userId).trim() : null;
    const netScore = Number(Number(body?.netScore ?? 0).toFixed(2));
    const maxMarks = Math.max(1, Number(body?.maxMarks ?? 100));
    const accuracy = Math.max(0, Math.min(100, Number(body?.accuracy ?? 0)));
    const timeSeconds = Math.max(1, Math.round(Number(body?.timeSeconds ?? 60)));

    const attemptId = randomUUID();
    const submittedAt = new Date().toISOString();

    const attemptPayload: StoredAttempt = {
      id: attemptId,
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
      title: `${exam} - ${paperTitle}`,
      description: `${candidateName} scored ${netScore}/${maxMarks}`,
      status: "published",
      metadata: attemptPayload,
    });

    if (insertError) {
      return NextResponse.json({ success: false, error: insertError.message }, { status: 500 });
    }

    const { data: allData } = await supabase
      .from("content")
      .select("id, title, metadata, created_at")
      .eq("content_type", "mock_attempt").contains("metadata", { paperId })
      .order("created_at", { ascending: false })
      .limit(500);

    const matchingAttempts: StoredAttempt[] = (allData ?? [])
      .map((row: Record<string, unknown>) => {
        const m = (row.metadata as Record<string, unknown>) || {};
        return {
          id: String(row.id),
          paperId: String(m.paperId || ""),
          paperTitle: String(m.paperTitle || row.title || ""),
          exam: String(m.exam || ""),
          candidateName: String(m.candidateName || "Candidate"),
          userId: m.userId ? String(m.userId) : null,
          netScore: Number(m.netScore ?? 0),
          maxMarks: Number(m.maxMarks ?? 100),
          accuracy: Number(m.accuracy ?? 0),
          timeSeconds: Number(m.timeSeconds ?? 0),
          submittedAt: String(m.submittedAt || row.created_at || submittedAt),
        };
      })
      .filter((item) => item.paperId === paperId);

    const scope = resolveExamRankScope(exam);
    const ranking = computeRanking(matchingAttempts, attemptPayload);

    return NextResponse.json(
      {
        success: true,
        scope,
        ...ranking,
      },
      { status: 200 }
    );
  } catch (e) {
    return NextResponse.json(
      { success: false, error: e instanceof Error ? e.message : "Could not record mock rank." },
      { status: 500 }
    );
  }
}