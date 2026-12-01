import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";

export type SarjomExamRecord = {
  id: string;
  title: string;
  name: string;
  category: string;
  conductingBody: string;
  contentType: "exam";
  status: "published";
  metadata: {
    name: string;
    category: string;
    conductingBody: string;
    papers: typeof ALL_EXAM_SYLLABI[number]["metadata"]["papers"];
  };
};

const EXAM_CATALOGUE: SarjomExamRecord[] = ALL_EXAM_SYLLABI.map((item) => ({
  id: item.id,
  title: item.metadata.examName || item.title,
  name: item.metadata.examName || item.title,
  category: item.category,
  conductingBody: item.conductingBody,
  contentType: "exam",
  status: "published",
  metadata: {
    name: item.metadata.examName || item.title,
    category: item.category,
    conductingBody: item.conductingBody,
    papers: item.metadata.papers,
  },
}));

export async function listExams(): Promise<SarjomExamRecord[]> {
  return EXAM_CATALOGUE;
}

export async function saveExam(exam: any) {
  return exam;
}

export default { listExams, saveExam };