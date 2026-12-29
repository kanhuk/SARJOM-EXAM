import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { callSarjomAiJson, cleanEditorialText, clipAiInput, scrubPiiText } from "@/lib/sarjom-ai";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface AiSection {
  heading?: unknown;
  body?: unknown;
  keyPoints?: unknown;
  trapNote?: unknown;
  matchKeywords?: unknown;
}

interface AiNoteDraft {
  summary?: unknown;
  sections?: unknown;
}

export async function POST(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const subject = cleanEditorialText(clipAiInput(body.subject, 80));
  const chapter = cleanEditorialText(clipAiInput(body.chapter, 120));
  const topic = cleanEditorialText(clipAiInput(body.topic, 140));
  const language = body.language === "or" ? "or" : body.language === "bilingual" ? "bilingual" : "en";
  const sources = Array.isArray(body.sources) ? body.sources.map((s) => cleanEditorialText(String(s))).filter(Boolean) : [];
  const rawSourcesText = scrubPiiText(clipAiInput(body.rawSourcesText, 12000));

  if (!topic && rawSourcesText.length < 25) {
    return NextResponse.json({ success: false, error: "Provide a topic or paste source notes." }, { status: 400 });
  }

  const containsOdia = language === "or" || /[\u0B00-\u0B7F]/.test([subject, chapter, topic, rawSourcesText].join(" "));

  const systemInstruction = [
    "You are a senior exam-notes editor for Sarjom Exam merging multiple books/notes into one exam-ready topic.",
    "Return strictly valid JSON with no extra keys.",
    "RULES:",
    "1. Deduplicate overlapping points across sources; keep facts, articles, formulas, rules, and exceptions crisp.",
    "2. Include trapNote for common examiner traps in each section.",
    "3. Include 2-4 matchKeywords per section so PYQs can be linked accurately.",
    containsOdia
      ? "4. ODIA LOCK: Write summary, headings, body, and trapNote in natural Odia (with English terms in parentheses if bilingual)."
      : "4. Keep clear Indian competitive-exam terminology (UPSC, OPSC, OSSC, OSSSC, Police SI).",
  ].join("\n");

  const userPrompt = [
    `Subject: ${subject || "General"}`,
    `Chapter: ${chapter || "Core"}`,
    `Topic: ${topic}`,
    `Language mode: ${language}`,
    sources.length ? `Sources: ${sources.join(", ")}` : "",
    rawSourcesText ? `Merged source notes:\n${rawSourcesText}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  const ai = await callSarjomAiJson<AiNoteDraft>({
    systemInstruction,
    userPrompt,
    temperature: 0.2,
    maxOutputTokens: 2000,
    timeoutMs: 35000,
    rateLimitKey: "draft-note",
    rateLimitMax: 15,
    rateLimitWindowMs: 60_000,
    responseSchema: {
      type: "OBJECT",
      properties: {
        summary: { type: "STRING" },
        sections: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              heading: { type: "STRING" },
              body: { type: "STRING" },
              keyPoints: { type: "ARRAY", items: { type: "STRING" } },
              trapNote: { type: "STRING" },
              matchKeywords: { type: "ARRAY", items: { type: "STRING" } },
            },
            required: ["heading", "body"],
          },
        },
      },
      required: ["summary", "sections"],
    },
  });

  if (!ai.ok) {
    return NextResponse.json({ success: false, error: ai.error }, { status: ai.status });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  let pyqCandidates: Array<{ id: string; label: string; exam: string; text: string }> = [];

  if (supabaseUrl && serviceKey) {
    const sb = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
    const { data } = await sb
      .from("contents")
      .select("id,title,metadata")
      .eq("content_type", "pyq")
      .eq("status", "published")
      .limit(250);

    pyqCandidates = (data || []).map((r) => {
      const m = (r.metadata || {}) as Record<string, unknown>;
      const exam = String(m.examName || "PYQ");
      const year = String(m.year || "");
      const qText = String(m.question || r.title || "");
      return {
        id: String(r.id),
        exam,
        label: `PYQ · ${exam}${year ? ` ${year}` : ""}`.trim(),
        text: qText.toLowerCase(),
      };
    });
  }

  const rawSections = Array.isArray(ai.data?.sections) ? (ai.data?.sections as AiSection[]) : [];
  const sections = rawSections.slice(0, 8).map((sec, idx) => {
    const heading = cleanEditorialText(String(sec.heading || `Section ${idx + 1}`));
    let secBody = cleanEditorialText(String(sec.body || ""));
    const keywords = Array.isArray(sec.matchKeywords)
      ? sec.matchKeywords.map((k) => String(k).toLowerCase().trim()).filter((k) => k.length >= 3)
      : [];

    const matched = pyqCandidates
      .filter((p) => keywords.some((kw) => p.text.includes(kw) || p.label.toLowerCase().includes(kw)))
      .slice(0, 2);

    const pyqRefs = matched.map((m) => ({
      pyqId: m.id,
      label: m.label,
      exam: m.exam,
    }));

    if (pyqRefs.length > 0 && !secBody.includes("[[pyq:")) {
      const tokens = pyqRefs.map((r) => `[[pyq:${r.pyqId}|${r.label}]]`).join(" ");
      secBody = `${secBody} ${tokens}`;
    }

    return {
      id: `sec-${idx + 1}`,
      heading,
      body: secBody,
      keyPoints: Array.isArray(sec.keyPoints)
        ? sec.keyPoints.map((kp) => cleanEditorialText(String(kp))).filter(Boolean).slice(0, 6)
        : [],
      trapNote: cleanEditorialText(String(sec.trapNote || "")),
      pyqRefs,
    };
  });

  return NextResponse.json({
    success: true,
    data: {
      summary: cleanEditorialText(String(ai.data?.summary || "")),
      sections,
    },
  });
}