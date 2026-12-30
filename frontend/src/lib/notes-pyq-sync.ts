import fs from "node:fs";
import path from "node:path";

export interface PyqCandidate {
  id: string;
  examName: string;
  year: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
}

export interface InlinePyqTokenRef {
  id: string;
  label: string;
  raw: string;
  question?: string;
}

export interface SyncSectionLike {
  id?: string;
  heading?: string;
  subTopic?: string;
  body?: string;
  manualOverride?: boolean;
}

export interface SectionSyncPreview {
  sectionIndex: number;
  sectionId: string;
  heading: string;
  locked: boolean;
  existingTokens: InlinePyqTokenRef[];
  brokenTokenIds: string[];
  suggestion: {
    pyqId: string;
    label: string;
    score: number;
    reason: string;
    question: string;
  } | null;
}

const TOKEN_RE = /\[\[pyq:([^|\]]+)\|([^\]]+)\]\]/g;
const STOP_WORDS = new Set([
  "this", "that", "with", "from", "have", "were", "been", "into", "only",
  "also", "such", "than", "then", "they", "their", "which", "when", "what",
  "about", "under", "over", "after", "before", "between", "each", "both",
]);

export function extractInlineTokens(body = ""): InlinePyqTokenRef[] {
  const out: InlinePyqTokenRef[] = [];
  for (const m of body.matchAll(TOKEN_RE)) {
    out.push({ id: m[1].trim(), label: m[2].trim(), raw: m[0] });
  }
  return out;
}

export function upsertInlineToken(
  body: string,
  action: "add" | "replace" | "remove",
  opts: { pyqId?: string; label?: string; targetId?: string }
): string {
  const clean = body.replace(/\s*\[\[pyq:[^\]]+\]\]/g, (raw) => {
    const id = raw.match(/\[\[pyq:([^|\]]+)/)?.[1]?.trim();
    if (action === "remove" && id === opts.targetId) return "";
    if (action === "replace" && id === opts.targetId) return "";
    return raw;
  });

  if (action === "remove") return clean.trimEnd();
  if (!opts.pyqId) return clean;
  const label = (opts.label || "PYQ").trim();
  const token = `[[pyq:${opts.pyqId}|${label}]]`;
  return `${clean.trimEnd()} ${token}`.trim();
}

export function loadPyqBank(): PyqCandidate[] {
  const candidates: PyqCandidate[] = [];
  const jsonPath = path.join(process.cwd(), "src/data/adminSavedPyqs.json");

  if (fs.existsSync(jsonPath)) {
    const raw = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    const rows = Array.isArray(raw) ? raw : Array.isArray(raw?.questions) ? raw.questions : [];
    for (const q of rows) {
      const m = (q?.metadata || q || {}) as Record<string, unknown>;
      const id = String(q?.id || m.id || "").trim();
      if (!id) continue;
      candidates.push({
        id,
        examName: String(m.examName || m.exam || "PYQ").trim(),
        year: String(m.year || "").trim(),
        subject: String(m.subject || "").trim(),
        topic: String(m.topic || "").trim(),
        subtopic: String(m.subtopic || m.subTopic || "").trim(),
        question: String(q?.question || m.question || "").trim(),
      });
    }
  }
  return candidates;
}

export function searchPyqBank(query: string, bank: PyqCandidate[], limit = 12) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: Array<{ item: PyqCandidate; score: number }> = [];

  for (const item of bank) {
    const hay = `${item.id} ${item.examName} ${item.year} ${item.subject} ${item.topic} ${item.subtopic} ${item.question}`.toLowerCase();
    let score = 0;
    if (item.id.toLowerCase() === q) score += 20;
    if (hay.includes(q)) score += 8;
    for (const t of terms) {
      if (hay.includes(t)) score += 2;
    }
    if (score > 0) scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ item }) => ({
    id: item.id,
    label: `PYQ · ${item.examName} ${item.year}`.trim(),
    examName: item.examName,
    year: item.year,
    subject: item.subject,
    topic: item.topic,
    question: item.question,
  }));
}

function tokenize(input: string): Set<string> {
  return new Set(
    input
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !STOP_WORDS.has(w))
  );
}

export function previewNotePyqSync(params: {
  subject: string;
  topic: string;
  sections: SyncSectionLike[];
  bank: PyqCandidate[];
  threshold?: number;
  usedIds?: Set<string>;
}): { previews: SectionSyncPreview[]; bankIds: Set<string> } {
  const threshold = params.threshold ?? 4;
  const usedIds = params.usedIds ?? new Set<string>();
  const bankMap = new Map(params.bank.map((b) => [b.id, b]));
  const subjLow = params.subject.trim().toLowerCase();
  const topicLow = params.topic.trim().toLowerCase();

  const previews: SectionSyncPreview[] = params.sections.map((sec, idx) => {
    const body = String(sec.body || "");
    const existingTokens = extractInlineTokens(body).map((t) => ({
      ...t,
      question: bankMap.get(t.id)?.question || "",
    }));
    const brokenTokenIds = existingTokens
      .filter((t) => !bankMap.has(t.id))
      .map((t) => t.id);

    const locked = Boolean(sec.manualOverride);
    let suggestion: SectionSyncPreview["suggestion"] = null;

    if (!locked && existingTokens.length === 0) {
      const secTokens = tokenize(
        `${params.subject} ${params.topic} ${sec.subTopic || ""} ${sec.heading || ""} ${body}`
      );
      let best: { pyq: PyqCandidate; score: number; reason: string } | null = null;

      for (const pyq of params.bank) {
        let score = 0;
        const reasons: string[] = [];

        if (subjLow && pyq.subject.toLowerCase() === subjLow) {
          score += 2;
          reasons.push("subject");
        }
        if (topicLow && pyq.topic.toLowerCase().includes(topicLow)) {
          score += 3;
          reasons.push("topic");
        }
        const pyqTokens = tokenize(`${pyq.topic} ${pyq.subtopic} ${pyq.question}`);
        let overlap = 0;
        for (const w of secTokens) if (pyqTokens.has(w)) overlap++;
        score += Math.min(overlap, 6);
        if (overlap > 0) reasons.push(`${overlap} keywords`);
        if (usedIds.has(pyq.id)) score -= 2;

        if (score >= threshold && (!best || score > best.score)) {
          best = { pyq, score, reason: reasons.join(" + ") };
        }
      }

      if (best) {
        usedIds.add(best.pyq.id);
        suggestion = {
          pyqId: best.pyq.id,
          label: `PYQ · ${best.pyq.examName} ${best.pyq.year}`.trim(),
          score: best.score,
          reason: best.reason,
          question: best.pyq.question,
        };
      }
    }

    return {
      sectionIndex: idx,
      sectionId: String(sec.id || `sec-${idx}`),
      heading: String(sec.heading || `Section ${idx + 1}`),
      locked,
      existingTokens,
      brokenTokenIds,
      suggestion,
    };
  });

  return { previews, bankIds: new Set(bankMap.keys()) };
}

export function autoSyncSectionsWithPyqs<T extends SyncSectionLike>(params: {
  subject: string;
  topic: string;
  sections: T[];
  threshold?: number;
}): { sections: T[]; syncedCount: number } {
  try {
    const bank = loadPyqBank();
    if (bank.length === 0 || params.sections.length === 0) {
      return { sections: params.sections, syncedCount: 0 };
    }
    const cloned = params.sections.map((s) => ({ ...s }));
    const { previews } = previewNotePyqSync({
      subject: params.subject,
      topic: params.topic,
      sections: cloned,
      bank,
      threshold: params.threshold ?? 4,
    });
    let syncedCount = 0;
    for (const p of previews) {
      if (!p.locked && p.suggestion) {
        cloned[p.sectionIndex].body = upsertInlineToken(
          String(cloned[p.sectionIndex].body || ""),
          "add",
          { pyqId: p.suggestion.pyqId, label: p.suggestion.label }
        );
        syncedCount++;
      }
    }
    return { sections: cloned, syncedCount };
  } catch {
    return { sections: params.sections, syncedCount: 0 };
  }
}
