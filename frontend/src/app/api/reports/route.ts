import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabaseRest() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "").replace(/\/+$/, "");
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  return { url, key };
}

export async function POST(request: NextRequest) {
  const { url, key } = getSupabaseRest();
  if (!url || !key) {
    return NextResponse.json({ success: false, error: "Supabase credentials missing." }, { status: 500 });
  }

  try {
    const body = await request.json();
    const questionId = String(body?.questionId ?? body?.id ?? "").trim();
    const questionText = String(body?.questionText ?? body?.question ?? "").trim();
    const issueType = String(body?.issueType ?? body?.reason ?? "General Issue").trim();
    const comment = String(body?.comment ?? body?.details ?? "").trim();
    const examName = String(body?.examName ?? body?.exam ?? "General Exam").trim();
    const subject = String(body?.subject ?? "General").trim();

    if (!questionId && !questionText) {
      return NextResponse.json({ success: false, error: "Question details required." }, { status: 400 });
    }

    const id = `report-${randomUUID()}`;
    const now = new Date().toISOString();

    const headers: Record<string, string> = {
      apikey: key,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    };
    if (key.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${key}`;
    }

    const payload = {
      id,
      content_type: "question_report",
      title: `${issueType}: ${questionText.slice(0, 120) || questionId}`,
      description: comment || issueType,
      category: "REPORT",
      status: "pending",
      created_at: now,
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
    };

    const res = await fetch(`${url}/rest/v1/content`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ success: false, error: errText || "Failed to save report." }, { status: 500 });
    }

    return NextResponse.json({ success: true, id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Invalid report payload." },
      { status: 400 }
    );
  }
}
