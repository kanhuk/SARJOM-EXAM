export type NoteSectionItem = {
  id: string;
  heading: string;
  subTopic: string;
  body: string;
  trapNote?: string;
  chapter?: string;
  topic?: string;
};

export type NoteDocLike = {
  id?: string;
  slug: string;
  subject: string;
  chapter: string;
  topic: string;
  subTopic: string;
  summary?: string;
  sections: NoteSectionItem[];
};

export type SectionDecision =
  | {
      action: "SKIP_PUBLISHED";
      reason: string;
      matchedSlug: string;
      matchedHeading?: string;
      sectionId: string;
      similarity: number;
    }
  | {
      action: "APPEND_NEW";
      section: NoteSectionItem;
    }
  | {
      action: "REVIEW_CONFLICT";
      existing: NoteSectionItem;
      incoming: NoteSectionItem;
      similarity: number;
    };

export type MergePlan = {
  status: "NEW_NOTE" | "MERGE_READY" | "PARTIAL_CONFLICT" | "ALL_PUBLISHED";
  targetSlug: string;
  targetNoteId?: string;
  existingChapter?: string;
  existingTopic?: string;
  summary: {
    added: number;
    skipped: number;
    conflicts: number;
  };
  decisions: SectionDecision[];
};

function normalizeText(value: string): string {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenSet(value: string): Set<string> {
  return new Set(
    normalizeText(value)
      .split(" ")
      .filter((w) => w.length > 1)
  );
}

function jaccardSimilarity(a: string, b: string): number {
  const sa = tokenSet(a);
  const sb = tokenSet(b);
  if (!sa.size || !sb.size) return 0;
  let inter = 0;
  for (const t of sa) if (sb.has(t)) inter++;
  const union = new Set([...sa, ...sb]).size;
  return union ? inter / union : 0;
}

// Extract high-signal facts: Articles, Years, Amendments, Numbers
function extractFactTokens(value: string): Set<string> {
  const text = String(value || "").toLowerCase();
  const facts = new Set<string>();
  const matches = text.match(/(?:article\s*\d+[a-z]?|\b(?:1[5-9]\d{2}|20\d{2})\b|\b\d+(?:st|nd|rd|th)\b)/g);
  if (matches) {
    for (const m of matches) facts.add(m.replace(/\s+/g, ""));
  }
  return facts;
}

function factOverlapScore(a: string, b: string): number {
  const fa = extractFactTokens(a);
  const fb = extractFactTokens(b);
  if (!fa.size || !fb.size) return 0;
  let inter = 0;
  for (const f of fa) if (fb.has(f)) inter++;
  return inter / Math.min(fa.size, fb.size);
}

export function findMatchingExistingNote(
  publishedNotes: NoteDocLike[],
  incoming: NoteDocLike
): NoteDocLike | undefined {
  const incSubj = normalizeText(incoming.subject);
  const incTopic = normalizeText(incoming.topic);

  return (
    publishedNotes.find((n) => incoming.id && n.id && n.id === incoming.id) ||
    publishedNotes.find((n) => n.slug && incoming.slug && n.slug === incoming.slug) ||
    publishedNotes.find(
      (n) =>
        normalizeText(n.subject) === incSubj &&
        normalizeText(n.topic) === incTopic
    )
  );
}

export function planNoteMerge(
  publishedNotes: NoteDocLike[],
  incoming: NoteDocLike
): MergePlan {
  const existing = findMatchingExistingNote(publishedNotes, incoming);

  if (!existing) {
    return {
      status: "NEW_NOTE",
      targetSlug: incoming.slug,
      summary: { added: incoming.sections.length, skipped: 0, conflicts: 0 },
      decisions: incoming.sections.map((section) => ({
        action: "APPEND_NEW",
        section,
      })),
    };
  }

  const decisions: SectionDecision[] = [];
  let added = 0;
  let skipped = 0;
  let conflicts = 0;

  for (const inc of incoming.sections) {
    let bestScore = 0;
    let bestSec: NoteSectionItem | null = null;

    for (const ex of existing.sections || []) {
      const hScore = jaccardSimilarity(ex.heading, inc.heading);
      const bScore = jaccardSimilarity(ex.body, inc.body);
      const fScore = factOverlapScore(
        `${ex.heading} ${ex.body}`,
        `${inc.heading} ${inc.body}`
      );
      const exactHeading =
        normalizeText(ex.heading).length > 4 &&
        normalizeText(ex.heading) === normalizeText(inc.heading);

      let score = hScore * 0.32 + bScore * 0.53 + fScore * 0.15;
      if (exactHeading && bScore >= 0.5) score = Math.max(score, 0.85);
      if (exactHeading && score < 0.55) score = Math.max(score, 0.56);

      if (score > bestScore) {
        bestScore = score;
        bestSec = ex;
      }
    }

    if (bestSec && bestScore >= 0.80) {
      skipped++;
      decisions.push({
        action: "SKIP_PUBLISHED",
        reason: `Duplicate of "${bestSec.heading}"`,
        matchedSlug: existing.slug,
        matchedHeading: bestSec.heading,
        sectionId: bestSec.id,
        similarity: Number(bestScore.toFixed(2)),
      });
    } else if (bestSec && bestScore >= 0.48) {
      conflicts++;
      decisions.push({
        action: "REVIEW_CONFLICT",
        existing: bestSec,
        incoming: inc,
        similarity: Number(bestScore.toFixed(2)),
      });
    } else {
      added++;
      decisions.push({ action: "APPEND_NEW", section: inc });
    }
  }

  const status: MergePlan["status"] =
    conflicts > 0
      ? "PARTIAL_CONFLICT"
      : added === 0
      ? "ALL_PUBLISHED"
      : "MERGE_READY";

  return {
    status,
    targetSlug: existing.slug,
    targetNoteId: existing.id,
    existingChapter: existing.chapter,
    existingTopic: existing.topic,
    summary: { added, skipped, conflicts },
    decisions,
  };
}

export function mergeSectionLists(
  existingSections: NoteSectionItem[],
  toAppend: NoteSectionItem[]
): NoteSectionItem[] {
  const existingIds = new Set(existingSections.map((s) => s.id));
  const out = [...existingSections];
  for (const s of toAppend) {
    const id =
      s.id && !existingIds.has(s.id)
        ? s.id
        : `sec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    existingIds.add(id);
    out.push({ ...s, id });
  }
  return out;
}