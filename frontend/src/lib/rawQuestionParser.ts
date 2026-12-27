export interface ParsedQuestionItem {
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
  imageUrl?: string;
  needsFigure?: boolean;
}

export function buildAutoOptionExplanations(
  options: string[],
  answerIndex: number,
  explanation: string
): string[] {
  const correctOpt = (options[answerIndex] || "").trim();
  const correctLetter = String.fromCharCode(65 + answerIndex);
  const cleanExp = explanation.replace(/\s+/g, " ").trim();

  return options.map((opt, idx) => {
    const cleanOpt = (opt || "").trim();
    if (idx === answerIndex) {
      return cleanExp || `Correct answer: Option ${correctLetter} ("${cleanOpt}").`;
    }
    if (cleanExp) {
      const lower = cleanExp.charAt(0).toLowerCase() + cleanExp.slice(1);
      return `Incorrect choice (${cleanOpt}): ${lower}`;
    }
    return `Incorrect choice (${cleanOpt}): the verified answer is Option ${correctLetter} ("${correctOpt}").`;
  });
}

export function parseRawExamText(
  rawText: string,
  defaults: { examName: string; year: string; paper: string; subject: string; topic: string }
): ParsedQuestionItem[] {
  const normalized = rawText.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const blocks = normalized
    .split(/\n(?=(?:Q\.?\s*)?\d+[\.\)]\s+)/i)
    .map((b) => b.trim())
    .filter(Boolean);

  const results: ParsedQuestionItem[] = [];

  for (const block of blocks) {
    let answerIndex = 0;
    const ansMatch = block.match(/(?:Ans(?:wer)?|Correct(?:\s*Option)?)\s*[:\-]\s*\(?([A-Da-d1-4])\)?/i);
    if (ansMatch) {
      const token = ansMatch[1].toUpperCase();
      if (token === "A" || token === "1") answerIndex = 0;
      else if (token === "B" || token === "2") answerIndex = 1;
      else if (token === "C" || token === "3") answerIndex = 2;
      else if (token === "D" || token === "4") answerIndex = 3;
    }

    let explanation = "";
    const expMatch = block.match(/(?:Exp(?:lanation)?|Sol(?:ution)?|Note)\s*[:\-]\s*([\s\S]+)$/i);
    if (expMatch) {
      explanation = expMatch[1]
        .replace(/(?:Ans(?:wer)?|Correct(?:\s*Option)?)\s*[:\-]\s*\(?[A-Da-d1-4]\)?.*$/im, "")
        .trim();
    }

    const coreBody = block
      .replace(/(?:Ans(?:wer)?|Correct(?:\s*Option)?)\s*[:\-][\s\S]*$/i, "")
      .replace(/(?:Exp(?:lanation)?|Sol(?:ution)?|Note)\s*[:\-][\s\S]*$/i, "")
      .trim();

    const optRegex = /(?:^|\n|\s)\(?([A-Da-d])[\.\)]\s+([^\n]+?)(?=(?:\s+\(?[B-Db-d][\.\)]\s+|\n\(?[B-Db-d][\.\)]\s+|$))/g;
    const optMap: Record<string, string> = {};
    let firstOptIndex = -1;
    let m: RegExpExecArray | null;

    while ((m = optRegex.exec(coreBody)) !== null) {
      if (firstOptIndex === -1) firstOptIndex = m.index;
      optMap[m[1].toUpperCase()] = m[2].trim();
    }

    const questionText = (firstOptIndex > 0 ? coreBody.slice(0, firstOptIndex) : coreBody)
      .replace(/^(?:Q\.?\s*)?\d+[\.\)]\s*/i, "")
      .trim();

    const options = [optMap.A || "", optMap.B || "", optMap.C || "", optMap.D || ""];
    if (questionText && options.every((o) => o.length > 0)) {
      results.push({
        examName: defaults.examName,
        year: defaults.year,
        paper: defaults.paper,
        subject: defaults.subject,
        topic: defaults.topic,
        question: questionText,
        options,
        answerIndex,
        explanation,
        optionExplanations: buildAutoOptionExplanations(options, answerIndex, explanation),
      ...(() => {
        const imgMatch = block.match(/\[(?:IMAGE|IMG|FIGURE):\s*([^\]]+)\]/i);
        return imgMatch && imgMatch[1] ? { imageUrl: imgMatch[1].trim() } : {};
      })(),
      ...(() => { const m = block.match(/\[(?:IMAGE|IMG|FIGURE):\s*([^\]]+)\]/i); return m?.[1] ? { imageUrl: m[1].trim() } : {}; })(),
      ...(/\[(?:FIGURE|DIAGRAM|CHART)\]/i.test(block) ? { needsFigure: true } : {}),
      });
    }
  }

  return results;
}