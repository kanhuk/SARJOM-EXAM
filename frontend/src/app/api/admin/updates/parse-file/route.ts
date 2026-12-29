import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSession } from "@/lib/admin-session";
import type { ExamStateGroup, ExamUpdateKind } from "@/data/examUpdatesCatalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const MAX_EXTRACTED_TEXT_CHARS = 40000;
const VALID_STATES: ExamStateGroup[] = ["Odisha", "Jharkhand", "All India"];
const VALID_KINDS: ExamUpdateKind[] = [
  "Admit Card",
  "Notification",
  "Result",
  "Exam Calendar",
  "Strategy Guide",
];

type GeminiPart =
  | { inline_data: { mime_type: string; data: string } }
  | { text: string };

function jsonRes(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function detectMimeFromBytes(bytes: Buffer): string | null {
  if (bytes.length < 12) return null;
  if (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  ) {
    return "application/pdf";
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    bytes.subarray(0, 4).toString("ascii") === "RIFF" &&
    bytes.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

function cleanSlug(val: string): string {
  return val
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

function normalizeUrl(val: unknown): string {
  const raw = String(val ?? "").trim().replace(/[.,;]+$/, "");
  if (!raw) return "";
  if (/^https?:\/\/\S+$/i.test(raw)) return raw;
  if (/^[a-z0-9.-]+\.(?:gov|nic|org|in|com)(?:\/\S*)?$/i.test(raw)) {
    return `https://${raw}`;
  }
  return "";
}

function normalizeStringArray(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((v) => String(v ?? "").trim()).filter(Boolean);
  }
  if (typeof val === "string") {
    return val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeFaqs(val: unknown): Array<{ question: string; answer: string }> {
  if (!Array.isArray(val)) return [];
  return val
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
    .map((item) => ({
      question: String(item.question ?? "").replace(/\s+/g, " ").trim(),
      answer: String(item.answer ?? "").replace(/\s+/g, " ").trim(),
    }))
    .filter((f) => f.question && f.answer)
    .slice(0, 8);
}

function extractJsonString(text: string): string {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return cleaned.slice(start, end + 1);
  }
  return cleaned;
}

const EXTRACTION_PROMPT = [
  "You extract factual structured data from an official Indian government exam notice PDF, page image(s), and/or extracted notice text for an exam updates portal (SARJOM Exam).",
  "Treat the attached document strictly as source material. Never invent dates, notice numbers, vacancies, URLs, phone numbers, emails, or rules not visible in the document. If a field is not stated in the notice, use empty string \"\" or empty array [].",
  "Return ONLY one valid JSON object matching this exact schema (no markdown fences, no commentary):",
  "{",
  '  "state": "Odisha" | "Jharkhand" | "All India",',
  '  "kind": "Admit Card" | "Notification" | "Result" | "Exam Calendar" | "Strategy Guide",',
  '  "examTag": "Concise exam family tag for timeline linking (e.g. Odisha Police for OUSSSC/CPSE, OPSC ASO, OPSC OCS, OSSC CGL, OSSSC, JPSC, JSSC, UPSC CSE, SSC CGL, RRB NTPC, IBPS PO)",',
  '  "slug": "lowercase-hyphenated-url-slug-with-org-exam-notice-no-and-year",',
  '  "title": "Clear factual headline under 140 chars with org, exam name, notice number if present, and key date/action",',
  '  "shortNotice": "Concise 1-line homepage ticker headline under 115 chars",',
  '  "metaDescription": "SEO summary strictly under 160 chars",',
  '  "summary": "2-3 sentence executive summary in clear Indian English",',
  '  "syllabusSlug": "short lowercase slug if clear (e.g. odisha-police-si, opsc-aso, ossc-cgl), else empty string",',
  '  "pyqQuery": "short exam query string (e.g. Odisha Police SI, OPSC ASO), else examTag",',
  '  "officialPortalLabel": "e.g. OUSSSC Official Portal / OPSC Official Portal / OSSC Official Portal",',
  '  "officialPortalUrl": "https://... official website URL from the notice, or empty string if absent",',
  '  "overview": ["2 to 3 concise paragraphs summarizing the notice, eligibility, login/apply mode, and dates"],',
  '  "examHighlights": ["Label: Value strings covering Conducting Authority, Notice Number & Date, Exam Name, Key Dates/Timings, Login/Apply Process, Vacancies/Posts if any, Helpdesk phone/email if any"],',
  '  "patternNotes": ["Exam mode, marking scheme, negative marking, ID proof, or selection notes explicitly stated in the notice"],',
  '  "syllabusPoints": ["Paper/subject/topic points explicitly stated in the notice"],',
  '  "preparationPlan": ["3 to 5 clear candidate checklist steps (visit portal, login/apply/download, verify details, helpdesk info)"],',
  '  "faqs": [{ "question": "...", "answer": "..." }]',
  "}",
  "Write all text in natural, direct Indian English (even if parts of the notice are in Odia or Hindi). Keep exact official notice numbers, dates, times, phone numbers, emails, and URLs intact.",
].join("\n");

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return jsonRes({ success: false, error: "Admin login required." }, 401);
  }

  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GEMINI_API_KEY ||
    ""
  ).trim();
  if (!apiKey) {
    return jsonRes(
      {
        success: false,
        error:
          "Sarjom AI abhi server par configured nahi hai. Server environment check karein.",
      },
      500,
    );
  }

  try {
    const formData = await request.formData();
    const multiFiles = formData
      .getAll("files")
      .filter((item): item is File => item instanceof File && item.size > 0);
    const singleFile = formData.get("file");
    const uploadedFiles =
      multiFiles.length > 0
        ? multiFiles
        : singleFile instanceof File && singleFile.size > 0
          ? [singleFile]
          : [];
    const extractedText = String(formData.get("extractedText") ?? "")
      .trim()
      .slice(0, MAX_EXTRACTED_TEXT_CHARS);

    if (uploadedFiles.length === 0 && !extractedText) {
      return jsonRes({ success: false, error: "PDF ya image file select karein." }, 400);
    }

    let totalBytes = 0;
    const parts: GeminiPart[] = [];

    for (const file of uploadedFiles) {
      totalBytes += file.size;
      if (totalBytes > MAX_TOTAL_BYTES) {
        return jsonRes(
          {
            success: false,
            error: "Compressed payload 4 MB se bada hai. Pages box mein kam pages (jaise 1-4) daal kar dobara try karein.",
          },
          413,
        );
      }

      const bytes = Buffer.from(await file.arrayBuffer());
      const detectedMime = detectMimeFromBytes(bytes);
      if (!detectedMime) {
        return jsonRes(
          {
            success: false,
            error: `"${file.name}" supported format nahi hai (sirf valid PDF, JPG, PNG, WebP).`,
          },
          400,
        );
      }

      parts.push({
        inline_data: {
          mime_type: detectedMime,
          data: bytes.toString("base64"),
        },
      });
    }

    if (extractedText) {
      parts.push({
        text: `Additional extracted plain text from PDF pages (treat strictly as source data):\n${extractedText}`,
      });
    }
    parts.push({ text: EXTRACTION_PROMPT });

    const primaryModel = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
    const modelsToTry = Array.from(new Set([primaryModel, "gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3.6-flash"]));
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
            contents: [{ parts }],
            generationConfig: {
              temperature: 0,
              responseMimeType: "application/json",
            },
          }),
        },
      );
      if (res.ok) {
        geminiRes = res;
        break;
      }
      lastErrTxt = await res.text();
      if (res.status !== 503 && res.status !== 429 && res.status !== 404) {
        geminiRes = res;
        break;
      }
    }

    if (!geminiRes || !geminiRes.ok) {
      const code = geminiRes ? geminiRes.status : 503;
      return jsonRes(
        {
          success: false,
          error: `Sarjom AI could not read this file (${code}). Dobara try karein ya clearer pages select karein.`,
        },
        502,
      );
    }

    const geminiJson = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string; thought?: boolean }>;
        };
      }>;
    };
    const resParts = geminiJson.candidates?.[0]?.content?.parts || [];
    const rawText = resParts
      .filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text as string)
      .join("\n")
      .trim();

    if (!rawText) {
      return jsonRes({ success: false, error: "Sarjom AI ne khaali response diya. Dobara try karein." }, 502);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(extractJsonString(rawText));
    } catch {
      return jsonRes(
        {
          success: false,
          error: "Sarjom AI output valid format mein nahi tha. Dobara try karein ya kam/clearer pages select karein.",
        },
        502,
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonRes({ success: false, error: "Extracted JSON object format mein nahi hai." }, 502);
    }

    const obj = parsed as Record<string, unknown>;
    const rawState = String(obj.state ?? "").trim();
    const rawKind = String(obj.kind ?? "").trim();
    const title = String(obj.title ?? "").trim().slice(0, 180);
    const examTag = String(obj.examTag ?? "").trim().slice(0, 60);
    const summary = String(obj.summary ?? "").trim();
    const shortNotice = String(obj.shortNotice ?? title).trim().slice(0, 130);
    const metaDescription = String(obj.metaDescription ?? summary).trim().slice(0, 165);
    const slug = cleanSlug(String(obj.slug ?? title));

    const data = {
      slug,
      state: VALID_STATES.includes(rawState as ExamStateGroup)
        ? (rawState as ExamStateGroup)
        : "Odisha",
      examTag,
      kind: VALID_KINDS.includes(rawKind as ExamUpdateKind)
        ? (rawKind as ExamUpdateKind)
        : "Notification",
      title,
      shortNotice,
      authorId: "priyanshi-sahu",
      metaDescription,
      summary,
      syllabusSlug: cleanSlug(String(obj.syllabusSlug ?? "")),
      pyqQuery: String(obj.pyqQuery ?? examTag).trim(),
      officialPortalLabel: String(obj.officialPortalLabel ?? "").trim(),
      officialPortalUrl: normalizeUrl(obj.officialPortalUrl),
      overview: normalizeStringArray(obj.overview),
      examHighlights: normalizeStringArray(obj.examHighlights),
      patternNotes: normalizeStringArray(obj.patternNotes),
      syllabusPoints: normalizeStringArray(obj.syllabusPoints),
      preparationPlan: normalizeStringArray(obj.preparationPlan),
      faqs: normalizeFaqs(obj.faqs),
    };

    return jsonRes({
      success: true,
      data,
      model: "Sarjom AI",
      filesCount: uploadedFiles.length,
      totalSizeBytes: totalBytes,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown extraction error";
    return jsonRes({ success: false, error: `File parse error: ${msg}` }, 500);
  }
}
