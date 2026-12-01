import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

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

export async function POST(request: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
  }

  try {
    const body = await request.json();
    const questionId = String(body?.questionId ?? "").trim();
    const questionText = String(body?.questionText ?? "").trim();
    const issueType = String(body?.issueType ?? "General Issue").trim();
    const comment = String(body?.comment ?? "").trim();
    const examName = String(body?.examName ?? "Unknown Exam").trim();
    const subject = String(body?.subject ?? "General").trim();

    if (!questionId && !questionText) {
      return NextResponse.json({ success: false, error: "Question details required." }, { status: 400 });
    }

    const id = `report-${randomUUID()}`;
    const now = new Date().toISOString();

    const { error } = await supabase.from("content").insert({
      id,
      content_type: "question_report",
      title: `${issueType}: ${questionText.slice(0, 120) || questionId}`,
      description: comment || issueType,
      category: "REPORT",
      status: "pending",
      updated_at: now,
      metadata: {
        questionId,
        questionText,
        issueType,
        comment,
        examName,
        subject,
        reportStatus: "pending",
        createdAt: now,
      },
    });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: "Invalid report payload." }, { status: 400 });
  }
}