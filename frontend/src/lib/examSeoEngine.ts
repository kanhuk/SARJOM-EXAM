import type { ExamSyllabusRecord } from "@/data/examSyllabusCatalog";

export interface CandidateFaqItem {
  question: string;
  answer: string;
}

export function buildCandidateFaqs(record: ExamSyllabusRecord): CandidateFaqItem[] {
  const cleanName = record.title.replace(/\s*[—–-]\s*Syllabus\s*$/i, "").trim();
  const paperSummary = (record.pattern || [])
    .map((p) => `${p.paper} (${p.marks > 0 ? p.marks + " Marks" : "Qualifying"}, ${p.duration})`)
    .join("; ");

  const negativeNotes = Array.from(
    new Set((record.pattern || []).map((p) => p.negative).filter(Boolean))
  ).join(", ");

  const rawPapers = Array.isArray((record as { papers?: Array<{ units?: Array<{ title?: string }> }> }).papers)
    ? (record as { papers?: Array<{ units?: Array<{ title?: string }> }> }).papers!
    : Array.isArray((record as { sections?: Array<{ title?: string }> }).sections)
      ? [{ units: (record as { sections?: Array<{ title?: string }> }).sections }]
      : [];

  const subjectList = Array.from(
    new Set(
      rawPapers.flatMap((p) => (p.units || []).map((u) => u.title || "").filter(Boolean))
    )
  ).slice(0, 6).join(", ");

  return [
    {
      question: `What is the exam pattern and total marks for ${cleanName}?`,
      answer: paperSummary
        ? `${cleanName} conducted by ${record.conductingBody} follows this structure: ${paperSummary}.`
        : `${cleanName} is conducted by ${record.conductingBody} across ${record.stages.join(", ")}.`,
    },
    {
      question: `Is there any negative marking in ${cleanName}?`,
      answer: negativeNotes
        ? `Yes, the marking scheme for ${cleanName} specifies: ${negativeNotes} across respective papers/stages.`
        : `Candidates should check the stage-wise marking table prescribed by ${record.conductingBody}.`,
    },
    {
      question: `What are the main subjects and topics in the ${cleanName} syllabus?`,
      answer: subjectList
        ? `The official syllabus covers ${subjectList}, broken down into topic-wise checklists for systematic preparation.`
        : record.description,
    },
    {
      question: `What is the eligibility and selection process for ${cleanName}?`,
      answer: `Minimum eligibility: ${record.qualification || "As notified by " + record.conductingBody}. Selection stages include: ${record.stages.join(" → ")}.`,
    },
  ];
}
