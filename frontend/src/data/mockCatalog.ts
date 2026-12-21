import { SYNCED_ADMIN_MOCK_PAPERS } from "./syncedAdminMockBank";
﻿export interface MockQuestionItem {
  id: string;
  subject: string;
  chapter: string;
  topic: string;
  year: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  optionExplanations?: string[];
  options_or?: string[];
  question_or?: string;
}

export interface MockPaperItem {
  id: string;
  exam: string;
  code: string;
  year: string;
  sessionLabel: string;
  tab: "full" | "subject" | "chapter" | "topic";
  title: string;
  subtitle: string;
  subject: string;
  chapter: string;
  topic: string;
  questionsCount: number;
  durationMinutes: number;
  positiveMarks: number;
  negativeMarks: number;
  cutOffScore: number;
  isBilingual: boolean;
  questions: MockQuestionItem[];
}

export type MockPaper = MockPaperItem;
export const MOCK_CATALOG: MockPaperItem[] = [];