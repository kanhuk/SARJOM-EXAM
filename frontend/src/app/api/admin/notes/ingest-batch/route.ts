import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSession } from "@/lib/admin-session";
import type { NoteSectionItem } from "@/lib/notes-dedup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type BatchFile = {
  mimeType: string;
  data: string;
};

type BatchInput = {
  mode: "sarjom-ai" | "photo" | "pdf-2page";
  batchLabel: string;
  subject: string;
  chapter?: string;
  topic?: string;
  subTopic?: string;
  promptOrText?: string;
  files?: BatchFile[];
};

function extractJsonObject(raw: string): { sections?: unknown[] } {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const tryParse = (text: string): { sections?: unknown[] } | null => {
    try {
      const parsed = JSON.parse(text) as unknown;
      if (Array.isArray(parsed)) return { sections: parsed };
      if (parsed && typeof parsed === "object") {
        return parsed as { sections?: unknown[] };
      }
      return null;
    } catch {
      return null;
    }
  };

  const direct = tryParse(cleaned);
  if (direct) return direct;

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start !== -1 && end > start) {
    const fixed = cleaned.slice(start, end + 1).replace(/,\s*([}\]])/g, "$1");
    const parsedSlice = tryParse(fixed);
    if (parsedSlice) return parsedSlice;
  }

  const salvaged: unknown[] = [];
  const targetDepth = cleaned.trimStart().startsWith("[") ? 0 : 1;
  let depth = 0;
  let inString = false;
  let escaped = false;
  let objStart = -1;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === "{") {
      if (depth === targetDepth) objStart = i;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === targetDepth && objStart !== -1) {
        const candidate = cleaned.slice(objStart, i + 1).replace(/,\s*([}\]])/g, "$1");
        try {
          const item = JSON.parse(candidate) as Record<string, unknown>;
          if (item && typeof item === "object" && (item.heading || item.body)) {
            salvaged.push(item);
          }
        } catch {
          // Skip malformed object
        }
        objStart = -1;
      }
    }
  }

  return { sections: salvaged };
}

export async function POST(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  try {
    const payload = (await req.json()) as BatchInput;
    const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "").trim();

    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "GEMINI_API_KEY is not configured in .env.local" },
        { status: 500 }
      );
    }

    const manualChapter = (payload.chapter || "").trim();
    const manualTopic = (payload.topic || "").trim();
    const manualSubTopic = (payload.subTopic || "").trim();

    const parts: Array<Record<string, unknown>> = [
      {
        text: [
          "You are Sarjom AI Notes Engine for Indian competitive exams (UPSC, OPSC, OSSC, OSSSC, SSC).",
          `Mode: ${payload.mode} | Batch: ${payload.batchLabel}`,
          `Subject: ${payload.subject}`,
          `Hint Chapter: ${manualChapter || "Auto-detect from content"}`,
          `Hint Topic: ${manualTopic || "Auto-detect from content"}`,
          `Hint SubTopic: ${manualSubTopic || "Auto-detect from content"}`,
          "IMPORTANT AUTO-GROUPING RULES:",
          "- For EVERY extracted section, accurately fill chapter, topic, and subTopic based on the actual content.",
          "- If the pages/text cover MULTIPLE chapters or MULTIPLE topics, tag each section with its exact own chapter and topic name so they can be separated into distinct topic cards.",
          "- Keep chapter and topic names clean, concise, and consistent across sections belonging to the same topic (e.g. 'Constitutional Framework', 'Fundamental Rights', 'Indus Valley Civilization').",
          "- Extract high-yield, exam-focused, bullet-dense notes and common exam traps. Return STRICT JSON ONLY.",
          payload.promptOrText ? `Instructions / Source Text:\n${payload.promptOrText}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      },
    ];

    for (const file of (payload.files ?? []).slice(0, 2)) {
      if (file?.mimeType && file?.data) {
        parts.push({
          inline_data: {
            mime_type: file.mimeType,
            data: file.data,
          },
        });
      }
    }

    const primaryModel = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
    const modelsToTry = Array.from(
      new Set([
        primaryModel,
        "gemini-3.5-flash-lite",
        "gemini-3.5-flash",
        "gemini-3.6-flash",
        "gemini-2.5-flash",
      ])
    );

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    let modelName = primaryModel;
    let res: Response | null = null;
    let lastErrText = "";
    let succeeded = false;

    for (let round = 0; round < 2 && !succeeded; round++) {
      if (round > 0) {
        await sleep(2500 * round);
      }

      for (const candidate of modelsToTry) {
        modelName = candidate;
        const attemptRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(candidate)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts }],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.2,
                maxOutputTokens: 8192,
                responseSchema: {
                  type: "OBJECT",
                  properties: {
                    sections: {
                      type: "ARRAY",
                      items: {
                        type: "OBJECT",
                        properties: {
                          id: { type: "STRING" },
                          chapter: { type: "STRING" },
                          topic: { type: "STRING" },
                          subTopic: { type: "STRING" },
                          heading: { type: "STRING" },
                          body: { type: "STRING" },
                          trapNote: { type: "STRING" },
                        },
                        required: ["id", "chapter", "topic", "subTopic", "heading", "body"],
                      },
                    },
                  },
                  required: ["sections"],
                },
              },
            }),
          }
        );

        if (attemptRes.ok) {
          res = attemptRes;
          succeeded = true;
          console.log(`[ingest-batch] OK using model: ${candidate} (round ${round + 1})`);
          break;
        }

        lastErrText = await attemptRes.text().catch(() => "");
        res = attemptRes;
        console.warn(`[ingest-batch] ${candidate} failed (${attemptRes.status})`);

        if (attemptRes.status === 404) {
          continue;
        }
        if (attemptRes.status === 429 || attemptRes.status >= 500) {
          await sleep(1200);
          continue;
        }
        round = 99;
        break;
      }
    }

    if (!res || !res.ok) {
      return NextResponse.json(
        {
          success: false,
          error: `Sarjom AI batch error (${res?.status || 502}): ${lastErrText.slice(0, 320) || "Model unavailable"}`,
        },
        { status: res?.status || 502 }
      );
    }

    const geminiJson = (await res.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const rawText = (geminiJson.candidates?.[0]?.content?.parts ?? [])
      .map((p) => p.text || "")
      .join("\n")
      .trim();

    const parsed = extractJsonObject(rawText);
    const rawSections = Array.isArray(parsed.sections) ? parsed.sections : [];

    const sections: NoteSectionItem[] = rawSections
      .map((rawItem, idx): NoteSectionItem | null => {
        if (!rawItem || typeof rawItem !== "object") return null;
        const item = rawItem as Record<string, unknown>;
        const heading = String(item.heading || "").trim();
        const body = String(item.body || "").trim();
        if (!heading && !body) return null;

        const detectedChapter = String(item.chapter || manualChapter || "General").trim();
        const detectedTopic = String(
          item.topic || manualTopic || item.subTopic || heading || payload.subject
        ).trim();
        const detectedSubTopic = String(item.subTopic || manualSubTopic || "").trim();
        const trapNote = String(item.trapNote || "").trim();

        return {
          id: String(item.id || `s-${Date.now()}-${idx + 1}`).trim(),
          chapter: detectedChapter,
          topic: detectedTopic,
          subTopic: detectedSubTopic,
          heading: heading || detectedTopic,
          body,
          ...(trapNote ? { trapNote } : {}),
        };
      })
      .filter((s): s is NoteSectionItem => s !== null);

    return NextResponse.json({
      success: true,
      model: modelName,
      sections,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Batch ingestion failed.",
      },
      { status: 500 }
    );
  }
}