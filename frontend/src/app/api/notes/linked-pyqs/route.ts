import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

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

function norm(v: unknown): string {
  return String(v || "")
    .toLowerCase()
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const subject = norm(searchParams.get("subject"));
  const topic = norm(searchParams.get("topic"));
  const subtopic = norm(searchParams.get("subtopic") || searchParams.get("subTopic"));
  const limit = Math.min(20, Math.max(1, Number(searchParams.get("limit") || 8)));

  if (!subject && !topic) {
    return NextResponse.json(
      { success: true, totalCount: 0, matchLevel: "none", examBreakdown: {}, questions: [] },
      { status: 200 }
    );
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: "Database unavailable", totalCount: 0, questions: [] },
      { status: 200 }
    );
  }

  try {
    // Query matching subject rows from Supabase content table
    let query = supabase
      .from("content")
      .select("id,title,metadata")
      .eq("content_type", "pyq")
      .eq("status", "published");

    if (searchParams.get("subject")?.trim()) {
      query = query.ilike("metadata->>subject", searchParams.get("subject")!.trim());
    }

    const { data, error } = await query.limit(1000);
    if (error) {
      return NextResponse.json(
        { success: false, error: error.message, totalCount: 0, questions: [] },
        { status: 200 }
      );
    }

    const rows = data || [];
    const exactMatches: typeof rows = [];
    const topicMatches: typeof rows = [];

    for (const r of rows) {
      const m = (r.metadata && typeof r.metadata === "object" ? r.metadata : {}) as Record<string, unknown>;
      const rTopic = norm(m.topic);
      const rSub = norm(m.subtopic || m.subTopic);

      const topicOk = topic && (rTopic === topic || rTopic.includes(topic) || topic.includes(rTopic));
      const subOk = subtopic && (rSub === subtopic || rSub.includes(subtopic) || subtopic.includes(rSub));

      if (topicOk && subOk) exactMatches.push(r);
      else if (topicOk) topicMatches.push(r);
    }

    let pool: typeof rows = [];
    let matchLevel: "subtopic" | "topic" | "subject" | "none" = "none";

    if (subtopic) {
      pool = exactMatches;
      matchLevel = exactMatches.length > 0 ? "subtopic" : "none";
    } else if (topic) {
      const strictTopic = exactMatches.length > 0 ? exactMatches : topicMatches;
      pool = strictTopic;
      matchLevel = strictTopic.length > 0 ? "topic" : "none";
    } else if (rows.length > 0) {
      pool = rows;
      matchLevel = "subject";
    }

    // Sort newest exam year first
    pool.sort((a, b) => {
      const ya = Number((a.metadata as Record<string, unknown>)?.year || 0);
      const yb = Number((b.metadata as Record<string, unknown>)?.year || 0);
      return yb - ya;
    });

    const examBreakdown: Record<string, number> = {};
    for (const r of pool) {
      const m = (r.metadata || {}) as Record<string, unknown>;
      const ex = String(m.examName || "Other").trim();
      examBreakdown[ex] = (examBreakdown[ex] || 0) + 1;
    }

    const questions = pool.slice(0, limit).map((r) => {
      const m = (r.metadata || {}) as Record<string, unknown>;
      return {
        id: r.id,
        examName: String(m.examName || ""),
        year: String(m.year || ""),
        paper: String(m.paper || ""),
        subject: String(m.subject || ""),
        topic: String(m.topic || ""),
        subtopic: String(m.subtopic || m.subTopic || ""),
        question: String(m.question || r.title || ""),
        options: Array.isArray(m.options) ? m.options.map(String) : [],
        answerIndex: typeof m.answerIndex === "number" ? m.answerIndex : 0,
        explanation: String(m.explanation || ""),
      };
    });

    return NextResponse.json(
      {
        success: true,
        matchLevel,
        totalCount: pool.length,
        examBreakdown,
        questions,
      },
      {
        status: 200,
        headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300" },
      }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Failed to load linked PYQs",
        totalCount: 0,
        questions: [],
      },
      { status: 200 }
    );
  }
}