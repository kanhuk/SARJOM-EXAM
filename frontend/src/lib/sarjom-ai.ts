export type JsonSchema = Record<string, unknown>;

export interface ScrubOptions {
  email?: boolean;
  phone?: boolean;
  idTokens?: boolean;
  authTokens?: boolean;
}

export interface SarjomAiRequestOptions {
  systemInstruction: string;
  userPrompt: string;
  responseSchema: JsonSchema;
  temperature?: number;
  maxOutputTokens?: number;
  timeoutMs?: number;
  model?: string;
  scrubPii?: boolean | ScrubOptions;
  rateLimitKey?: string;
  rateLimitMax?: number;
  rateLimitWindowMs?: number;
}

export type SarjomAiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: string };

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const DEFAULT_TIMEOUT_MS = 25000;
const MAX_PROMPT_CHARS = 18000;

const PII_KEY_RE =
  /^(?:student|user|reporter|applicant|admin)?_?(?:name|email|phone|mobile|contact|address|ip|ipaddress|token|password|aadhaar|aadhar|pan|uid|userid|studentid|sessionid)(?:number|no)?$/i;

// Note: In-memory bucket works per server instance (helps prevent accidental burst cost/abuse).
const rateBuckets = new Map<string, number[]>();

export function checkSarjomRateLimit(
  bucketKey: string,
  maxRequests = 30,
  windowMs = 60_000
): { allowed: true } | { allowed: false; retryAfterSec: number } {
  const now = Date.now();
  const prev = rateBuckets.get(bucketKey) || [];
  const active = prev.filter((ts) => now - ts < windowMs);

  if (active.length >= maxRequests) {
    const oldest = active[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateBuckets.set(bucketKey, active);
    return { allowed: false, retryAfterSec };
  }

  active.push(now);
  rateBuckets.set(bucketKey, active);

  if (rateBuckets.size > 200) {
    for (const [k, list] of rateBuckets.entries()) {
      const keep = list.filter((ts) => now - ts < windowMs);
      if (keep.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, keep);
    }
  }
  return { allowed: true };
}

export function stripPiiFields<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const out: Partial<T> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (PII_KEY_RE.test(k)) continue;
    out[k as keyof T] = v as T[keyof T];
  }
  return out;
}

export function scrubPiiText(input: string, opts: ScrubOptions = {}): string {
  const { email = true, phone = true, idTokens = true, authTokens = true } = opts;
  let out = String(input ?? "");
  if (email) {
    out = out.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[email]");
  }
  if (phone) {
    out = out
      .replace(/(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g, "[phone]")
      .replace(/\+91[\s-]?\d{10}\b/g, "[phone]");
  }
  if (idTokens) {
    out = out
      .replace(/\b\d{4}[\s-]\d{4}[\s-]\d{4}\b/g, "[id]")
      .replace(/\b\d{12}\b/g, "[id]")
      .replace(/\b[A-Z]{5}\d{4}[A-Z]\b/g, "[id]");
  }
  if (authTokens) {
    out = out
      .replace(/\bBearer\s+[A-Za-z0-9._-]{16,}\b/gi, "Bearer [redacted]")
      .replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, "[token]");
  }
  return out;
}

export function clipAiInput(value: unknown, maxLen: number): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

export function stripJsonFences(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

export function cleanEditorialText(input: string): string {
  let s = String(input || "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^[\s•*\-]+\s+/, "")
    .replace(/(\d)\s*[–—]\s*(\d)/g, "$1-$2")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,+/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim();

  const roboOpeners: RegExp[] = [
    /^as an ai[^.]*\.\s*/i,
    /^(sure|certainly|here(?:'s| is)[^:]*)[!.,:]\s*/i,
    /^in this context,\s*/i,
    /^it is important to note that\s*/i,
    /^it should be noted that\s*/i,
    /^here,\s*we can see that\s*/i,
    /^as mentioned above,\s*/i,
    /^to summarize,\s*/i,
    /^in summary,\s*/i,
    /^overall,\s*/i,
  ];
  for (const rx of roboOpeners) {
    s = s.replace(rx, "");
  }

  if (s && /^[a-z]/.test(s)) {
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  return s;
}

export async function callSarjomAiJson<T>(
  options: SarjomAiRequestOptions
): Promise<SarjomAiResult<T>> {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error: "Drafting service is not configured on the server yet.",
    };
  }

  if (options.rateLimitKey) {
    const rl = checkSarjomRateLimit(
      options.rateLimitKey,
      options.rateLimitMax ?? 30,
      options.rateLimitWindowMs ?? 60_000
    );
    if (!rl.allowed) {
      return {
        ok: false,
        status: 429,
        error: `Please wait ${rl.retryAfterSec}s before requesting another draft.`,
      };
    }
  }

  const scrubSetting = options.scrubPii ?? true;
  const safePromptRaw = clipAiInput(options.userPrompt, MAX_PROMPT_CHARS);
  const safePrompt =
    scrubSetting === false
      ? safePromptRaw
      : scrubPiiText(safePromptRaw, scrubSetting === true ? {} : scrubSetting);

  if (!safePrompt) {
    return { ok: false, status: 400, error: "Input content is required." };
  }

  const model = (options.model || process.env.SARJOM_AI_MODEL || DEFAULT_MODEL).trim();
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const supportsThinkingOff = /^gemini-2\.5-flash/i.test(model);

  const baseGenerationConfig: Record<string, unknown> = {
    temperature: options.temperature ?? 0.15,
    maxOutputTokens: options.maxOutputTokens ?? 900,
    responseMimeType: "application/json",
    responseSchema: options.responseSchema,
  };

  const callUpstream = async (includeThinkingConfig: boolean) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const generationConfig = includeThinkingConfig
        ? { ...baseGenerationConfig, thinkingConfig: { thinkingBudget: 0 } }
        : baseGenerationConfig;

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      return await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: options.systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: safePrompt }] }],
          generationConfig,
        }),
      });
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    let upstream = await callUpstream(supportsThinkingOff);
    if (!upstream.ok && upstream.status === 400 && supportsThinkingOff) {
      const errPreview = await upstream.clone().text().catch(() => "");
      if (/thinking/i.test(errPreview)) {
        upstream = await callUpstream(false);
      }
    }

    if (!upstream.ok) {
      console.error("[Sarjom AI] Upstream status:", upstream.status);
      return {
        ok: false,
        status: upstream.status === 429 ? 429 : 502,
        error:
          upstream.status === 429
            ? "Drafting rate limit reached. Please retry in a few seconds."
            : "Could not prepare a draft right now. Please try again.",
      };
    }

    const payload = (await upstream.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = payload.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim();

    if (!rawText) {
      return { ok: false, status: 502, error: "Empty draft returned. Please regenerate." };
    }

    try {
      const parsed = JSON.parse(stripJsonFences(rawText)) as T;
      return { ok: true, data: parsed };
    } catch {
      return { ok: false, status: 502, error: "Incomplete draft returned. Please regenerate." };
    }
  } catch (err: unknown) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      status: isAbort ? 504 : 502,
      error: isAbort ? "Request timed out. Please try again." : "Could not reach the drafting service.",
    };
  }
}