import fs from "node:fs";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type MatchType =
  | "exact_subtopic"
  | "exact_subj_subtopic"
  | "topic_subtopic"
  | "exact_topic"
  | "keyword";

export interface PyqCandidate {
  id: string;
  examName: string;
  year: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
}

export interface PyqBankResult {
  bank: PyqCandidate[];
  source: "supabase" | "local-json" | "empty";
  count: number;
  warning?: string;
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
  subTopic: string;
  locked: boolean;
  existingTokens: InlinePyqTokenRef[];
  brokenTokenIds: string[];
  suggestion: {
    pyqId: string;
    label: string;
    score: number;
    reason: string;
    matchType: MatchType;
    matchCount: number;
    question: string;
    pyqSubject: string;
    pyqTopic: string;
    pyqSubtopic: string;
  } | null;
}

const TOKEN_RE = /\[\[pyq:([^|\]]+)\|([^\]]+)\]\]/g;
const CACHE_TTL_MS = 5 * 60 * 1000;
const PAGE_SIZE = 1000;
const CONCURRENCY = 4;

const STOP_WORDS = new Set([
  "this", "that", "with", "from", "have", "were", "been", "into", "only",
  "also", "such", "than", "then", "they", "their", "which", "when", "what",
  "about", "under", "over", "after", "before", "between", "each", "both",
  "other", "more", "some", "most", "there", "these", "those", "will", "would",
  "could", "should", "during", "through", "following", "among", "where",
]);

let cachedBankResult: { at: number; result: PyqBankResult } | null = null;

export function invalidatePyqBankCache(): void {
  cachedBankResult = null;
}

function createServiceSupabase(): SupabaseClient | null {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "").trim();
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export function normTag(value: string): string {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[!"#$%&'()*+,\-./:;<=>?@[\]^_{|}~\u2018\u2019\u201C\u201D\u2013\u2014]/g, " ")
    .replace(/[\x60\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(input: string): Set<string> {
  return new Set(
    normTag(input)
      .split(" ")
      .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
  );
}

function yearNum(y: string): number {
  const m = String(y || "").match(/\d{4}/);
  return m ? Number(m[0]) : 0;
}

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
  if (action === "add" && opts.pyqId && body.includes(`[[pyq:${opts.pyqId}|`)) {
    return body.trimEnd();
  }
  const clean = body.replace(/\s*\[\[pyq:[^\]]+\]\]/g, (raw) => {
    const id = raw.match(/\[\[pyq:([^|\]]+)/)?.[1]?.trim();
    if ((action === "remove" || action === "replace") && id === opts.targetId) return "";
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
  if (!fs.existsSync(jsonPath)) return candidates;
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
  return candidates;
}

export async function loadPyqBankFromSupabase(
  supabaseArg?: SupabaseClient | null,
  opts?: { forceRefresh?: boolean }
): Promise<PyqBankResult> {
  if (!opts?.forceRefresh && cachedBankResult && Date.now() - cachedBankResult.at < CACHE_TTL_MS) {
    return cachedBankResult.result;
  }

  const supabase = supabaseArg || createServiceSupabase();
  if (supabase) {
    try {
      const { count, error: countErr } = await supabase
        .from("content")
        .select("id", { count: "exact", head: true })
        .eq("content_type", "pyq");

      if (countErr) throw new Error(countErr.message);

      if (typeof count === "number" && count > 0) {
        const selectCols =
          "id,title,exam_name:metadata->>examName,exam:metadata->>exam,year:metadata->>year,subject:metadata->>subject,topic:metadata->>topic,subtopic:metadata->>subtopic,question:metadata->>question";
        const totalPages = Math.ceil(count / PAGE_SIZE);
        const candidates: PyqCandidate[] = [];

        for (let p = 0; p < totalPages; p += CONCURRENCY) {
          const batch = Array.from(
            { length: Math.min(CONCURRENCY, totalPages - p) },
            (_, idx) => p + idx
          );
          const responses = await Promise.all(
            batch.map((pageIdx) => {
              const from = pageIdx * PAGE_SIZE;
              return supabase
                .from("content")
                .select(selectCols)
                .eq("content_type", "pyq")
                .order("id", { ascending: true })
                .range(from, from + PAGE_SIZE - 1);
            })
          );

          for (const res of responses) {
            if (res.error) throw new Error(res.error.message);
            const rows = (res.data || []) as unknown as Array<Record<string, unknown>>;
            for (const r of rows) {
              const id = String(r.id || "").trim();
              if (!id) continue;
              candidates.push({
                id,
                examName: String(r.exam_name || r.exam || "PYQ").trim(),
                year: String(r.year || "").trim(),
                subject: String(r.subject || "").trim(),
                topic: String(r.topic || "").trim(),
                subtopic: String(r.subtopic || "").trim(),
                question: String(r.question || r.title || "").trim(),
              });
            }
          }
        }

        if (candidates.length > 0) {
          const result: PyqBankResult = {
            bank: candidates,
            source: "supabase",
            count: candidates.length,
          };
          cachedBankResult = { at: Date.now(), result };
          return result;
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Supabase PYQ fetch failed";
      const local = loadPyqBank();
      return {
        bank: local,
        source: local.length > 0 ? "local-json" : "empty",
        count: local.length,
        warning: `Supabase fallback (${msg})`,
      };
    }
  }

  const local = loadPyqBank();
  const fallback: PyqBankResult = {
    bank: local,
    source: local.length > 0 ? "local-json" : "empty",
    count: local.length,
    warning: local.length > 0 ? "Using local JSON fallback" : "No PYQ bank found",
  };
  if (local.length > 0) cachedBankResult = { at: Date.now(), result: fallback };
  return fallback;
}

export function searchPyqBank(query: string, bank: PyqCandidate[], limit = 15) {
  const qRaw = query.trim().toLowerCase();
  const qNorm = normTag(query);
  if (!qRaw && !qNorm) return [];
  const terms = qNorm.split(" ").filter(Boolean);
  const scored: Array<{ item: PyqCandidate; score: number }> = [];

  for (const item of bank) {
    const rawHay = `${item.id} ${item.examName} ${item.year} ${item.subject} ${item.topic} ${item.subtopic} ${item.question}`.toLowerCase();
    const normHay = normTag(rawHay);
    let score = 0;
    if (item.id.toLowerCase() === qRaw) score += 30;
    if (qNorm && normTag(item.subtopic) === qNorm) score += 18;
    if (qNorm && normTag(item.topic) === qNorm) score += 14;
    if (rawHay.includes(qRaw) || (qNorm && normHay.includes(qNorm))) score += 8;
    for (const t of terms) {
      if (normHay.includes(t)) score += 2;
    }
    if (score > 0) scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || yearNum(b.item.year) - yearNum(a.item.year));
  return scored.slice(0, limit).map(({ item }) => ({
    id: item.id,
    label: `PYQ · ${item.examName} ${item.year}`.trim(),
    examName: item.examName,
    year: item.year,
    subject: item.subject,
    topic: item.topic,
    subtopic: item.subtopic,
    question: item.question,
  }));
}

function buildIndexes(bank: PyqCandidate[]) {
  const bankMap = new Map<string, PyqCandidate>();
  const byExactTriple = new Map<string, PyqCandidate[]>();
  const bySubjSubtopic = new Map<string, PyqCandidate[]>();
  const bySubjTopic = new Map<string, PyqCandidate[]>();
  const bySubj = new Map<string, PyqCandidate[]>();

  const push = (map: Map<string, PyqCandidate[]>, key: string, item: PyqCandidate) => {
    const list = map.get(key);
    if (list) list.push(item);
    else map.set(key, [item]);
  };

  for (const item of bank) {
    bankMap.set(item.id, item);
    const s = normTag(item.subject);
    const t = normTag(item.topic);
    const sub = normTag(item.subtopic);
    if (s) push(bySubj, s, item);
    if (s && t) push(bySubjTopic, `${s}|${t}`, item);
    if (s && sub) push(bySubjSubtopic, `${s}|${sub}`, item);
    if (s && t && sub) push(byExactTriple, `${s}|${t}|${sub}`, item);
  }

  return { bankMap, byExactTriple, bySubjSubtopic, bySubjTopic, bySubj };
}

function pickBestCandidate(
  pool: PyqCandidate[],
  secTokens: Set<string>,
  subTokens: Set<string>,
  usedIds: Set<string>
): { pyq: PyqCandidate; overlap: number; subOverlap: number } {
  let best = pool[0];
  let bestRank = -1;
  let bestOverlap = 0;
  let bestSubOverlap = 0;

  for (const pyq of pool) {
    const pyqTokens = tokenize(`${pyq.topic} ${pyq.subtopic} ${pyq.question}`);
    const pyqSubTokens = tokenize(pyq.subtopic);
    let overlap = 0;
    for (const w of secTokens) if (pyqTokens.has(w)) overlap++;
    let subOverlap = 0;
    for (const w of subTokens) if (pyqSubTokens.has(w)) subOverlap++;

    const unusedBonus = usedIds.has(pyq.id) ? 0 : 12;
    const rank = unusedBonus + subOverlap * 5 + Math.min(overlap, 6) * 2 + yearNum(pyq.year) / 10000;
    if (rank > bestRank) {
      best = pyq;
      bestRank = rank;
      bestOverlap = overlap;
      bestSubOverlap = subOverlap;
    }
  }

  return { pyq: best, overlap: bestOverlap, subOverlap: bestSubOverlap };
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
  const idx = buildIndexes(params.bank);
  const ns = normTag(params.subject);
  const nt = normTag(params.topic);

  const previews: SectionSyncPreview[] = params.sections.map((sec, i) => {
    const body = String(sec.body || "");
    const rawSubTopic = String(sec.subTopic || "").trim();
    const nsub = normTag(rawSubTopic);
    const existingTokens = extractInlineTokens(body).map((t) => ({
      ...t,
      question: idx.bankMap.get(t.id)?.question || "",
    }));
    const brokenTokenIds = existingTokens
      .filter((t) => !idx.bankMap.has(t.id))
      .map((t) => t.id);

    const locked = Boolean(sec.manualOverride);
    let suggestion: SectionSyncPreview["suggestion"] = null;

    if (!locked && existingTokens.length === 0) {
      const secTokens = tokenize(`${params.topic} ${rawSubTopic} ${sec.heading || ""} ${body}`);
      const subTokens = tokenize(rawSubTopic);

      const triplePool = ns && nt && nsub ? idx.byExactTriple.get(`${ns}|${nt}|${nsub}`) : undefined;
      const subjSubPool = ns && nsub ? idx.bySubjSubtopic.get(`${ns}|${nsub}`) : undefined;
      const topicPool = ns && nt ? idx.bySubjTopic.get(`${ns}|${nt}`) : undefined;
      const subjPool = ns ? idx.bySubj.get(ns) : undefined;

      if (triplePool && triplePool.length > 0) {
        const picked = pickBestCandidate(triplePool, secTokens, subTokens, usedIds);
        usedIds.add(picked.pyq.id);
        suggestion = {
          pyqId: picked.pyq.id,
          label: `PYQ · ${picked.pyq.examName} ${picked.pyq.year}`.trim(),
          score: 100 + Math.min(picked.overlap, 6),
          reason: "Subject + Topic + Subtopic",
          matchType: "exact_subtopic",
          matchCount: triplePool.length,
          question: picked.pyq.question,
          pyqSubject: picked.pyq.subject,
          pyqTopic: picked.pyq.topic,
          pyqSubtopic: picked.pyq.subtopic,
        };
      } else if (subjSubPool && subjSubPool.length > 0) {
        const picked = pickBestCandidate(subjSubPool, secTokens, subTokens, usedIds);
        usedIds.add(picked.pyq.id);
        suggestion = {
          pyqId: picked.pyq.id,
          label: `PYQ · ${picked.pyq.examName} ${picked.pyq.year}`.trim(),
          score: 85 + Math.min(picked.overlap, 6),
          reason: "Subject + Subtopic",
          matchType: "exact_subj_subtopic",
          matchCount: subjSubPool.length,
          question: picked.pyq.question,
          pyqSubject: picked.pyq.subject,
          pyqTopic: picked.pyq.topic,
          pyqSubtopic: picked.pyq.subtopic,
        };
      } else if (topicPool && topicPool.length > 0) {
        const subRefined = nsub
          ? topicPool.filter((q) => {
              const qs = normTag(q.subtopic);
              return qs && (qs.includes(nsub) || nsub.includes(qs));
            })
          : [];
        const activePool = subRefined.length > 0 ? subRefined : topicPool;
        const picked = pickBestCandidate(activePool, secTokens, subTokens, usedIds);
        usedIds.add(picked.pyq.id);
        const hasSubBoost = subRefined.length > 0 || picked.subOverlap > 0;
        suggestion = {
          pyqId: picked.pyq.id,
          label: `PYQ · ${picked.pyq.examName} ${picked.pyq.year}`.trim(),
          score: (hasSubBoost ? 70 : 55) + Math.min(picked.overlap, 6),
          reason: hasSubBoost ? "Topic + Subtopic" : "Subject + Topic",
          matchType: hasSubBoost ? "topic_subtopic" : "exact_topic",
          matchCount: activePool.length,
          question: picked.pyq.question,
          pyqSubject: picked.pyq.subject,
          pyqTopic: picked.pyq.topic,
          pyqSubtopic: picked.pyq.subtopic,
        };
      } else if (subjPool && subjPool.length > 0) {
        let best: { pyq: PyqCandidate; score: number; overlap: number } | null = null;
        let matchingCount = 0;
        for (const pyq of subjPool) {
          const pyqTokens = tokenize(`${pyq.topic} ${pyq.subtopic} ${pyq.question}`);
          let overlap = 0;
          for (const w of secTokens) if (pyqTokens.has(w)) overlap++;
          const score = Math.min(overlap, 8) + (nt && normTag(pyq.topic).includes(nt) ? 3 : 0);
          if (score >= threshold) {
            matchingCount++;
            const rank = score + (usedIds.has(pyq.id) ? 0 : 1.5);
            if (!best || rank > best.score) {
              best = { pyq, score: rank, overlap };
            }
          }
        }
        if (best) {
          usedIds.add(best.pyq.id);
          suggestion = {
            pyqId: best.pyq.id,
            label: `PYQ · ${best.pyq.examName} ${best.pyq.year}`.trim(),
            score: Math.round(best.score),
            reason: `${best.overlap} keywords (same subject)`,
            matchType: "keyword",
            matchCount: matchingCount,
            question: best.pyq.question,
            pyqSubject: best.pyq.subject,
            pyqTopic: best.pyq.topic,
            pyqSubtopic: best.pyq.subtopic,
          };
        }
      }
    }

    return {
      sectionIndex: i,
      sectionId: String(sec.id || `sec-${i}`),
      heading: String(sec.heading || `Section ${i + 1}`),
      subTopic: rawSubTopic,
      locked,
      existingTokens,
      brokenTokenIds,
      suggestion,
    };
  });

  return { previews, bankIds: new Set(idx.bankMap.keys()) };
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

export async function autoSyncSectionsWithPyqsAsync<T extends SyncSectionLike>(params: {
  subject: string;
  topic: string;
  sections: T[];
  threshold?: number;
  supabase?: SupabaseClient | null;
}): Promise<{ sections: T[]; syncedCount: number; bankSource: string }> {
  try {
    const bankRes = await loadPyqBankFromSupabase(params.supabase);
    if (bankRes.bank.length === 0 || params.sections.length === 0) {
      return { sections: params.sections, syncedCount: 0, bankSource: bankRes.source };
    }
    const cloned = params.sections.map((s) => ({ ...s }));
    const { previews } = previewNotePyqSync({
      subject: params.subject,
      topic: params.topic,
      sections: cloned,
      bank: bankRes.bank,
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
    return { sections: cloned, syncedCount, bankSource: bankRes.source };
  } catch {
    return { sections: params.sections, syncedCount: 0, bankSource: "error" };
  }
}
