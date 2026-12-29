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
  existingChapter?: string;
  summary: {
    added: number;
    skipped: number;
    conflicts: number;
  };
  decisions: SectionDecision[];
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function jaccardSimilarity(a: string, b: string): number {
  const sa = new Set(normalizeText(a).split(" ").filter(Boolean));
  const sb = new Set(normalizeText(b).split(" ").filter(Boolean));
  if (!sa.size || !sb.size) return 0;
  let inter = 0;
  for (const t of sa) if (sb.has(t)) inter++;
  const union = new Set([...sa, ...sb]).size;
  return union ? inter / union : 0;
}

export function planNoteMerge(
  publishedNotes: NoteDocLike[],
  incoming: NoteDocLike
): MergePlan {
  const existing = publishedNotes.find(
    (n) =>
      n.slug === incoming.slug ||
      (normalizeText(n.subject) === normalizeText(incoming.subject) &&
        normalizeText(n.topic) === normalizeText(incoming.topic))
  );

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
      const score = hScore * 0.35 + bScore * 0.65;
      if (score > bestScore) {
        bestScore = score;
        bestSec = ex;
      }
    }

    if (bestSec && bestScore >= 0.85) {
      skipped++;
      decisions.push({
        action: "SKIP_PUBLISHED",
        reason: "Already published in existing note",
        matchedSlug: existing.slug,
        sectionId: bestSec.id,
        similarity: Number(bestScore.toFixed(2)),
      });
    } else if (bestSec && bestScore >= 0.52) {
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
    existingChapter: existing.chapter,
    summary: { added, skipped, conflicts },
    decisions,
  };
}