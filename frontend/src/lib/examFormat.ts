export type ExamPaperMeta = {
  exam?: string;
  title?: string;
  paper?: string;
  year?: string;
  shift?: string;
  exam_date?: string;
};

export function getShortExamTitle(paper?: ExamPaperMeta | null): string {
  if (!paper) return "Select Exam";

  const exam = (paper.exam || "").trim();
  const rawPaper = (paper.paper || "").trim();
  const year = (paper.year || "").trim();

  const paperMatch = rawPaper.match(/paper[\s-]*([ivx]+|\d+)/i);
  const paperToken = paperMatch ? `Paper ${paperMatch[1].toUpperCase()}` : "";

  if (exam && (paperToken || year)) {
    return [exam, paperToken, year].filter(Boolean).join(" ");
  }

  const title = (paper.title || "").trim();
  if (!title) return exam || "Select Exam";

  return title
    .replace(/\s*Official Paper:.*$/i, "")
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getExamDateBadge(
  paper?: ExamPaperMeta | null,
  questionMeta?: { exam_date?: string; year?: string } | null
): string | null {
  const candidates = [
    questionMeta?.exam_date,
    paper?.exam_date,
    paper?.shift,
    questionMeta?.year,
    paper?.year,
  ];

  for (const val of candidates) {
    const clean = (val || "").trim();
    if (clean) return clean;
  }
  return null;
}
