export interface PyqQualityReport {
  passed: boolean;
  issues: string[];
  hasDuplicateOptionExp: boolean;
  hasReasoningLeak: boolean;
  isTruncated: boolean;
}

export function evaluatePyqQualityGate(item: Record<string, unknown>): PyqQualityReport {
  const issues: string[] = [];
  const qText = String(item.question ?? "").trim();
  const options = Array.isArray(item.options) ? item.options.map((o) => String(o ?? "").trim()) : [];
  const ans = Number(item.answerIndex ?? -1);
  const exp = String(item.explanation ?? "").trim();
  const optExp = Array.isArray(item.optionExplanations) ? item.optionExplanations.map((o) => String(o ?? "").trim()) : [];

  const qNum = Number(item.questionNumber ?? 0);
  if (!Number.isInteger(qNum) || qNum < 1) issues.push("missing_questionNumber");
  if (qText.length < 25) issues.push("short_question");
  if (options.length !== 4 || options.some((o) => !o)) issues.push("invalid_options");
  if (!Number.isInteger(ans) || ans < 0 || ans > 3) issues.push("invalid_answerIndex");
  if (exp.length < 50) issues.push("short_explanation");

  const hasOptExp = optExp.length > 0;
  const normOptExp = optExp
    .map((s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())
    .filter(Boolean);
  const hasDuplicateOptionExp =
    hasOptExp && (optExp.length !== 4 || normOptExp.length !== 4 || new Set(normOptExp).size < 4);
  if (hasDuplicateOptionExp) issues.push("duplicate_optionExplanations");

  const combined = exp + (hasOptExp ? " " + optExp.join(" ") : "");
  const hasReasoningLeak = /\b(wait,|let'?s verify|let'?s check|according to the image|verify upsc key)\b/i.test(combined);
  if (hasReasoningLeak) issues.push("reasoning_leak");

  const isTruncated = /(?:statements?|pairs?|following|which of the|consider the)$/i.test(qText) || /(?:statements?|and|or|of|the|with)$/i.test(exp);
  if (isTruncated) issues.push("truncated_text");

  return { passed: issues.length === 0, issues, hasDuplicateOptionExp, hasReasoningLeak, isTruncated };
}

export function buildGapFillPageHints(missingNumbers: number[], totalPages: number, questionsPerPage = 3): number[] {
  const pages = new Set<number>();
  for (const qn of missingNumbers) {
    const est = Math.max(1, Math.min(totalPages, Math.ceil(qn / questionsPerPage)));
    pages.add(Math.max(1, est - 1));
    pages.add(est);
    pages.add(Math.min(totalPages, est + 1));
  }
  return Array.from(pages).sort((a, b) => a - b);
}
