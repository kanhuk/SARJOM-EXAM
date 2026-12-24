import { evaluatePyqQualityGate, buildGapFillPageHints, type PyqQualityReport } from "@/lib/pyqQualityGate";
import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSession } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

type IncomingImage = {
  mimeType: string;
  data: string;
};

type GeminiPart =
  | { text: string }
  | { inline_data: { mime_type: string; data: string } };

type ExtractedQuestion = {
  examName: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  optionExplanations: string[];
};

function cleanNewlines(s: unknown): string {
  if (typeof s !== "string") return "";
  return s.replace(/\\n/g, "\n").replace(/\r\n/g, "\n").trim();
}

function stripOptionPrefix(s: string): string {
  return s.replace(/^\s*\(?[A-Da-d1-4]\)?[.):\-]\s+/, "").trim();
}

function parseJsonFlexible(rawText: string): unknown {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;

  try {
    return JSON.parse(candidate);
  } catch {
    const objStart = candidate.indexOf("{");
    const objEnd = candidate.lastIndexOf("}");
    if (objStart >= 0 && objEnd > objStart) {
      try {
        return JSON.parse(candidate.slice(objStart, objEnd + 1));
      } catch {
        // fall through
      }
    }
    const arrStart = candidate.indexOf("[");
    const arrEnd = candidate.lastIndexOf("]");
    if (arrStart >= 0 && arrEnd > arrStart) {
      try {
        return JSON.parse(candidate.slice(arrStart, arrEnd + 1));
      } catch {
        // fall through
      }
    }
  }
  return null;
}

function letterToIndex(val: string): number | null {
  const up = val.trim().toUpperCase();
  if (/^\(?A\)?$|^1$/.test(up) || up.startsWith("A")) return 0;
  if (/^\(?B\)?$|^2$/.test(up) || up.startsWith("B")) return 1;
  if (/^\(?C\)?$|^3$/.test(up) || up.startsWith("C")) return 2;
  if (/^\(?D\)?$|^4$/.test(up) || up.startsWith("D")) return 3;
  return null;
}

function buildFallbackOptionExplanations(options: string[], answerIndex: number, explanation: string): string[] {
  const correctLetter = String.fromCharCode(65 + answerIndex);
  const correctOpt = options[answerIndex] || "";
  return options.map((opt, idx) => {
    if (idx === answerIndex) {
      return explanation ? `Correct: ${explanation}` : `Correct: Option ${correctLetter} ("${correctOpt}") is the verified answer.`;
    }
    return `Incorrect: "${opt}" does not match the correct criteria; Option ${correctLetter} ("${correctOpt}") is correct.`;
  });
}

function sanitizeQuestions(
  rawList: unknown[],
  defaults: { examName: string; year: string; paper: string; subject: string },
  answerKeyMap: Record<string, string>
): ExtractedQuestion[] {
  const results: ExtractedQuestion[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== "object") continue;
    const r = item as Record<string, unknown>;

    const question = cleanNewlines(r.question);
    if (!question || question.length < 8) continue;

    const rawOpts = Array.isArray(r.options) ? r.options.map((o) => stripOptionPrefix(cleanNewlines(o))) : [];
    if (rawOpts.length < 4 || rawOpts.slice(0, 4).some((o) => !o)) continue;
    const options = rawOpts.slice(0, 4);

    let answerIndex = Number(r.answerIndex ?? r.correctAnswer ?? -1);
    const qNumRaw = r.questionNumber !== undefined && r.questionNumber !== null ? String(r.questionNumber).replace(/[^0-9]/g, "") : "";
    const officialKeyVal = qNumRaw ? answerKeyMap[qNumRaw] : undefined;

    if (officialKeyVal) {
      const locked = letterToIndex(officialKeyVal);
      if (locked !== null) answerIndex = locked;
    }

    if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) {
      const ansStr = String(r.answer ?? r.correctOption ?? "").trim();
      const parsedIdx = letterToIndex(ansStr);
      answerIndex = parsedIdx !== null ? parsedIdx : 0;
    }

    const topic = cleanNewlines(r.topic) || "General";
    let explanation = cleanNewlines(r.explanation);
    if (officialKeyVal && /DROP|GRACE|CANCEL|X/i.test(officialKeyVal) && !/drop|grace|cancel/i.test(explanation)) {
      explanation = `[Official Key Note: Marked ${officialKeyVal}] ${explanation}`.trim();
    }

    const fallbackOptExp = buildFallbackOptionExplanations(options, answerIndex, explanation);
    const rawOptExp = Array.isArray(r.optionExplanations)
      ? r.optionExplanations.map((x) => cleanNewlines(x))
      : [];
    const optionExplanations = [0, 1, 2, 3].map((i) => rawOptExp[i] || fallbackOptExp[i]);

    results.push({
      examName: defaults.examName,
      year: defaults.year,
      paper: defaults.paper,
      subject: defaults.subject,
      topic,
      question,
      options,
      answerIndex,
      explanation: explanation || fallbackOptExp[answerIndex],
      optionExplanations,
    });
  }

  return results;
}

async function callGemini(apiKey: string, parts: GeminiPart[]) {
  const primaryModel = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const modelsToTry = Array.from(
    new Set([primaryModel, "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3.6-flash"])
  );

  let modelName = primaryModel;
  let geminiRes: Response | null = null;
  let lastErrTxt = "";

  for (const candidate of modelsToTry) {
    modelName = candidate;
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(candidate)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (res.ok) {
      geminiRes = res;
      break;
    }

    lastErrTxt = await res.text().catch(() => "");
    if (res.status === 404 || res.status === 429 || res.status >= 500) {
      geminiRes = res;
      continue;
    }
    geminiRes = res;
    break;
  }

  if (!geminiRes || !geminiRes.ok) {
    const code = geminiRes ? geminiRes.status : 503;
    return {
      ok: false as const,
      status: code >= 400 && code < 600 ? code : 502,
      error: `Gemini extract failed (${code}, model: ${modelName}): ${lastErrTxt.slice(0, 220)}`,
    };
  }

  const geminiJson = (await geminiRes.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const resParts = geminiJson.candidates?.[0]?.content?.parts || [];
  const textOut = resParts.map((p) => p.text || "").join("\n").trim();
  return { ok: true as const, modelName, textOut };
}

type ParsedPyqCandidate = Record<string, unknown>;

export interface ExtractionCoverageAudit {
  expectedTotal: number;
  extractedCount: number;
  cancelledCount: number;
  missingNumbers: number[];
  duplicateNumbers: number[];
  truncatedItems: number[];
  isComplete: boolean;
}

function extractQuestionNumber(raw: ParsedPyqCandidate, fallbackIndex: number): number {
  const qNum = Number(raw.questionNumber);
  if (Number.isInteger(qNum) && qNum >= 1 && qNum <= 200) return qNum;
  const text = String(raw.question ?? "");
  const m =
    text.match(/(?:^|\n)\s*(?:Q\.?\s*)?(\d{1,3})[.)\s:-]/i) ||
    text.match(/\bQ\.?\s*(\d{1,3})\b/i);
  if (m) {
    const n = Number(m[1]);
    if (n >= 1 && n <= 200) return n;
  }
  return fallbackIndex + 1;
}

function sanitizeParsedPyqItem(raw: ParsedPyqCandidate, fallbackIndex: number) {
  const rawQuestion = String(raw.question ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/^[\s,\]]+/, "")
    .trim();
  const questionNumber = extractQuestionNumber(raw, fallbackIndex);

  const answerText = String(raw.answer ?? raw.officialAnswer ?? raw.explanation ?? "");
  const isCancelled =
    Boolean(raw.isCancelled) ||
    /cancelled by upsc|marks awarded to all|dropped|non-scoring|grace/i.test(answerText) ||
    /cancelled by upsc|marks awarded to all/i.test(rawQuestion);

  const options = Array.isArray(raw.options)
    ? raw.options.map((o) => String(o ?? "").trim()).filter(Boolean).slice(0, 4)
    : [];
  while (options.length < 4) options.push(`Option ${String.fromCharCode(65 + options.length)}`);

  const rawIdx = Number(raw.answerIndex ?? raw.correctAnswer ?? 0);
  const answerIndex = Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx <= 3 ? rawIdx : 0;

  const cleanNote = (s: string) =>
    s
      .replace(/\b(wait,|let'?s verify|let'?s check|verify upsc key|according to the image|let's trust)[^.?!]*[.?!]?/gi, "")
      .replace(/^(none\s*:\s*incorrect|all four statements[^:]*:)/i, "Incorrect:")
      .replace(/\s{2,}/g, " ")
      .trim();

  const explanation = cleanNote(String(raw.explanation ?? ""));
  const rawOptExp = Array.isArray(raw.optionExplanations) ? raw.optionExplanations : [];
  const optionExplanations = options.map((_, i) => {
    const existing = cleanNote(String(rawOptExp[i] ?? ""));
    if (existing) {
      if (i !== answerIndex && !/^incorrect\b/i.test(existing)) return `Incorrect: ${existing}`;
      return existing;
    }
    return i === answerIndex ? "Correct option." : "Incorrect option.";
  });

  const isTruncated =
    rawQuestion.length < 35 ||
    /[:\-?,]\s*$/.test(rawQuestion) ||
    explanation.endsWith("Statements") ||
    explanation.length < 15;

  return {
    ...raw,
    questionNumber,
    isCancelled,
    scoringPolicy: isCancelled ? "grace" : "standard",
    isTruncated,
    question: rawQuestion,
    options,
    answerIndex,
    correctAnswer: answerIndex,
    explanation,
    optionExplanations,
  };
}

function sanitizeParsedPyqBatch(items: unknown): Array<Record<string, unknown>> {
  if (!Array.isArray(items)) return [];
  const byNum = new Map<number, Record<string, unknown>>();
  items.forEach((entry, idx) => {
    if (!entry || typeof entry !== "object") return;
    const cleaned = sanitizeParsedPyqItem(entry as ParsedPyqCandidate, idx);
    const num = Number(cleaned.questionNumber);
    const existing = byNum.get(num);
    if (!existing) {
      byNum.set(num, cleaned);
      return;
    }
    // Keep the richer / non-truncated entry instead of blindly dropping
    const existingScore =
      String(existing.question ?? "").length +
      String(existing.explanation ?? "").length -
      (existing.isTruncated ? 500 : 0);
    const nextScore =
      String(cleaned.question ?? "").length +
      String(cleaned.explanation ?? "").length -
      (cleaned.isTruncated ? 500 : 0);
    if (nextScore > existingScore) {
      byNum.set(num, cleaned);
    }
  });
  return Array.from(byNum.values()).sort(
    (a, b) => Number(a.questionNumber ?? 0) - Number(b.questionNumber ?? 0)
  );
}

function buildExtractionCoverageAudit(
  items: Array<Record<string, unknown>>,
  expectedTotal = 100
): ExtractionCoverageAudit {
  const seen = new Map<number, number>();
  const truncatedItems: number[] = [];
  let cancelledCount = 0;

  for (const item of items) {
    const num = Number(item.questionNumber ?? 0);
    if (num >= 1 && num <= expectedTotal) {
      seen.set(num, (seen.get(num) ?? 0) + 1);
    }
    if (item.isCancelled) cancelledCount++;
    if (item.isTruncated && num > 0) truncatedItems.push(num);
  }

  const missingNumbers: number[] = [];
  const duplicateNumbers: number[] = [];
  for (let n = 1; n <= expectedTotal; n++) {
    const count = seen.get(n) ?? 0;
    if (count === 0) missingNumbers.push(n);
    if (count > 1) duplicateNumbers.push(n);
  }

  return {
    expectedTotal,
    extractedCount: items.length,
    cancelledCount,
    missingNumbers,
    duplicateNumbers,
    truncatedItems,
    isComplete: missingNumbers.length === 0 && truncatedItems.length === 0,
  };
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Unauthorized admin session." }, { status: 401 });
  }

  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GEMINI_API_KEY ||
    ""
  ).trim();

  if (!apiKey) {
    return NextResponse.json(
      {
        success: false,
        error: "GEMINI_API_KEY configured nahi hai. Ise frontend/.env.local (local) aur Vercel Environment Variables (live) mein add karein.",
      },
      { status: 500 }
    );
  }

  try {
    const body = (await request.json()) as {
      mode?: "questions" | "answer_key";
      images?: IncomingImage[];
      pageRangeLabel?: string;
      examName?: string;
      year?: string;
      paper?: string;
      subject?: string;
      answerKey?: Record<string, string>;
      setHint?: string;
    };

    const mode = body?.mode === "answer_key" ? "answer_key" : "questions";
    const images = Array.isArray(body?.images) ? body.images : [];
    const maxImgs = mode === "answer_key" ? 6 : 4;

    if (images.length === 0 || images.length > maxImgs) {
      return NextResponse.json(
        { success: false, error: `Send between 1 and ${maxImgs} page images per batch.` },
        { status: 400 }
      );
    }

    if (mode === "answer_key") {
      const setNote = body?.setHint?.trim()
        ? `If the answer key table has multiple booklet series (Set A/B/C/D), extract ONLY for series "${body.setHint.trim()}".`
        : "If the answer key has a single series, extract all question numbers. If multiple series exist without a clear default, extract Set A.";

      const akPrompt = [
        "You are an official exam answer key reader.",
        "Extract EVERY question number and its official correct option letter (A, B, C, D, or DROP/GRACE if marked X/Dropped/Cancelled) from these answer key pages.",
        setNote,
        "Return ONLY a valid JSON object with shape: " + JSON.stringify({ answerKey: { "1": "B", "2": "A", "3": "D" } }) + ".",
        'Keys must be plain numeric strings ("1", "2", ...). Values must be uppercase letters A/B/C/D (or DROP/GRACE).',
      ].join("\n");

      const parts: GeminiPart[] = [{ text: akPrompt }];
      for (const img of images) {
        if (!img?.data || !img?.mimeType) continue;
        parts.push({ inline_data: { mime_type: img.mimeType, data: img.data } });
      }

      const res = await callGemini(apiKey, parts);
      if (!res.ok) {
        return NextResponse.json({ success: false, error: res.error }, { status: res.status });
      }

      const parsed = parseJsonFlexible(res.textOut) as Record<string, unknown> | null;
      const rawMap =
        parsed && typeof parsed === "object" && parsed.answerKey && typeof parsed.answerKey === "object"
          ? (parsed.answerKey as Record<string, unknown>)
          : parsed && typeof parsed === "object"
            ? parsed
            : {};

      const answerKey: Record<string, string> = {};
      for (const [k, v] of Object.entries(rawMap)) {
        const numKey = String(k).replace(/[^0-9]/g, "");
        const val = String(v ?? "").trim().toUpperCase();
        if (numKey && val) answerKey[numKey] = val;
      }

      return NextResponse.json({
        success: true,
        model: res.modelName,
        count: Object.keys(answerKey).length,
        answerKey,
      });
    }

    const defaults = {
      examName: String(body?.examName || "UPSC CSE").trim() || "UPSC CSE",
      year: String(body?.year || "2025").trim() || "2025",
      paper: String(body?.paper || "Paper-1").trim() || "Paper-1",
      subject: String(body?.subject || "General Studies").trim() || "General Studies",
    };

    const answerKeyMap: Record<string, string> = {};
    if (body?.answerKey && typeof body.answerKey === "object") {
      for (const [k, v] of Object.entries(body.answerKey)) {
        const nk = String(k).replace(/[^0-9]/g, "");
        if (nk && typeof v === "string" && v.trim()) {
          answerKeyMap[nk] = v.trim().toUpperCase();
        }
      }
    }

    const hasOfficialKey = Object.keys(answerKeyMap).length > 0;
    const promptLines = [
      `You are an expert Indian competitive exam PYQ digitizer for ${defaults.examName} (${defaults.year} ${defaults.paper}).`,
      `Extract ALL complete multiple-choice questions visible in these page images (${body?.pageRangeLabel || "pages"}).`,
      'Return ONLY a valid JSON object with shape: { "questions": [ ... ] }.',
      "Each question object MUST have exact keys:",
      "- questionNumber: integer (the printed question number on the page, e.g. 1, 2, 15).",
      '- topic: string formatted as "Subject > Subtopic" (e.g., "Indian Polity > Parliament", "Indian Economy > Banking").',
      "- question: string with full exact question stem, numbered statements, and any match/pair tables formatted cleanly using single newline characters (\\n). Do NOT include the question number prefix like 'Q12.' or '12.'.",
      "- options: array of exactly 4 strings [A, B, C, D] without '(a)' or '(A)' prefixes.",
      "- answerIndex: integer 0, 1, 2, or 3 (0=A, 1=B, 2=C, 3=D).",
      "- explanation: string (2-3 crisp, factually accurate sentences explaining the concept and why the correct answer holds. NEVER write placeholders like 'Option B is correct per key').",
      "- optionExplanations: array of exactly 4 strings (one per option A-D starting with 'Correct:' for answerIndex and 'Incorrect:' for the other three).",
      "Rules:",
      "1. Preserve every table row (e.g., I. Botswana : Diamond) accurately from the image; never leave table rows blank.",
      "2. Skip incomplete fragments cut off across pages if options are missing.",
      "3. Fix obvious OCR spacing/punctuation artifacts cleanly without altering facts.",
    ];

    if (hasOfficialKey) {
      promptLines.push(
        "4. STRICT OFFICIAL ANSWER KEY PROVIDED: Match each question's printed questionNumber against the JSON map below and STRICTLY set answerIndex, explanation, and optionExplanations to match this official key. If a question is marked DROP/GRACE/X in the key, note that clearly in explanation.",
        `OFFICIAL_ANSWER_KEY_MAP: ${JSON.stringify(answerKeyMap)}`
      );
    }

    const parts: GeminiPart[] = [{ text: promptLines.join("\n") }];
    for (const img of images) {
      if (!img?.data || !img?.mimeType) continue;
      parts.push({ inline_data: { mime_type: img.mimeType, data: img.data } });
    }

    const res = await callGemini(apiKey, parts);
    if (!res.ok) {
      return NextResponse.json({ success: false, error: res.error }, { status: res.status });
    }

    const parsed = parseJsonFlexible(res.textOut);
    const rawItems = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === "object" && Array.isArray((parsed as { questions?: unknown[] }).questions)
        ? (parsed as { questions: unknown[] }).questions
        : [];

    const questions = sanitizeQuestions(rawItems, defaults, answerKeyMap);

    return NextResponse.json({
      success: true,
      model: res.modelName,
      count: questions.length,
      rawCount: rawItems.length,
      questions,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Failed to parse PYQ PDF batch.",
      },
      { status: 500 }
    );
  }
}
