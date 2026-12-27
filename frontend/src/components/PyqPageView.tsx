"use client";
import { ALL_PYQ_DATASETS } from "../data/pyqMasterRegistry";
import PyqExplorer from "./PyqExplorer";

const REGISTRY_QUESTIONS: Question[] = ALL_PYQ_DATASETS.flatMap((ds) =>
  (ds.questions || []).map((q: any, idx: number) => {
    const m = q.metadata || {};
    const ans =
      typeof m.answerIndex === "number"
        ? m.answerIndex
        : typeof q.answerIndex === "number"
          ? q.answerIndex
          : typeof q.correctAnswer === "number"
            ? q.correctAnswer
            : 0;
    return {
      id: q.id || `${ds.examName}-${ds.year}-${ds.paper}-${idx + 1}`,
      title: q.title || m.question || q.question || "",
      metadata: {
        ...m,
        examName: ds.examName,
        year: String(ds.year || ""),
        paper: ds.paper,
        subject: m.subject || q.subject || ds.paper,
        topic: m.topic || q.topic || "",
        question: m.question || q.question || "",
        options: m.options || q.options || [],
      imageUrl: q.imageUrl,
        answerIndex: ans,
        explanation: m.explanation || q.explanation || "",
        optionExplanations: m.optionExplanations || q.optionExplanations || [],
      },
    };
  })
) as Question[];


/* DEDUP_UPSC_2023_CARD */
function dedupePaperCards<T extends { exam?: string; year?: string; paper?: string; questionsCount?: number }>(list: T[]): T[] {
  if (!Array.isArray(list)) return list;
  const map = new Map<string, T>();
  for (const item of list) {
    const key = `${String(item?.exam || "").toLowerCase().trim()}|${String(item?.year || "").trim()}|${String(item?.paper || "").toLowerCase().replace(/[^a-z0-9]/g, "")}`;
    const prev = map.get(key);
    if (!prev || Number(item?.questionsCount || 0) >= Number(prev?.questionsCount || 0)) {
      map.set(key, item);
    }
  }
  return Array.from(map.values());
}
import { resolveCanonicalTopic } from "@/lib/pyqTopicNormalizer";
import { upscCse2026Paper1Questions } from "@/data/upscCse2026Paper1";
import { upscCse2025Paper1Questions } from "@/data/upscCse2025Paper1";
import { getDistractorReason } from "../utils/distractorExplanation";




import "@/app/homepage-premium.css";

import { Suspense, useEffect, useMemo, useState, useRef } from "react";

import { useSearchParams } from "next/navigation";

import { getContent } from "@/lib/api";

import { supabase } from "@/lib/supabase";

type Question = {

  id: string;

  title: string;

  metadata: {

    examName?: string;

    subject?: string;

    topic?: string;

    year?: string;

    paper?: string;

    passage?: string;

    passage_or?: string;

    question: string;

    question_or?: string;

    options: string[];

    options_or?: string[];

    answerIndex: number;

    explanation?: string;

  };

};



type PaperCard = {

  id: string;

  exam: string;

  title: string;

  subject: string;

  category: "pyq" | "subject" | "topic";

  year: string;

  paper: string;

  shift: string;

  questionsCount: number;

  durationMinutes: number;

  marksPerQuestion: number;

  negativeMark: number;

  expectedCutoffPercent: number;

  isBilingual?: boolean;

  topicTag?: string;

};



type MistakeRecord = {

  questionId: string;

  paperId: string;

  paperTitle: string;

  exam: string;

  subject: string;

  topic: string;

  userAnswer: number;

  correctAnswer: number;

  timestamp: string;

};



type QuestionReport = {

  id: string;

  questionId: string;

  questionText: string;

  examName: string;

  paperTitle: string;

  subject: string;

  topic: string;

  issueType: string;

  comment: string;

  timestamp: string;

};



const curatedCatalog: PaperCard[] = [
    { id: "upsc-cse-2026-p1-full", exam: "UPSC CSE", title: "UPSC CSE Paper-1 2026", subject: "General Studies", category: "pyq", year: "2026", paper: "Paper-1", shift: "", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.66, expectedCutoffPercent: 45, isBilingual: false },
  { id: "upsc-cse-2026-csat-full", exam: "UPSC CSE", title: "UPSC CSE CSAT Paper-2 2026", subject: "CSAT", category: "pyq", year: "2026", paper: "CSAT (Paper 2)", shift: "", questionsCount: 80, durationMinutes: 120, marksPerQuestion: 2.5, negativeMark: 0.833, expectedCutoffPercent: 33, isBilingual: false },
  { id: "upsc-cse-2025-p1-full", exam: "UPSC CSE", title: "UPSC CSE Paper-1 2025", subject: "General Studies", category: "pyq", year: "2025", paper: "Paper-1", shift: "", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.66, expectedCutoffPercent: 45, isBilingual: false },
  { id: "upsc-cse-2025-csat-full", exam: "UPSC CSE", title: "UPSC CSE CSAT Paper-2 2025", subject: "CSAT", category: "pyq", year: "2025", paper: "CSAT (Paper 2)", shift: "", questionsCount: 80, durationMinutes: 120, marksPerQuestion: 2.5, negativeMark: 0.833, expectedCutoffPercent: 33, isBilingual: false },
  { id: "upsc-cse-2024-p1-full", exam: "UPSC CSE", title: "UPSC CSE Paper-1 2024", subject: "General Studies", category: "pyq", year: "2024", paper: "GS Paper 1", shift: "Series B Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.666, expectedCutoffPercent: 45, isBilingual: false },
  { id: "upsc-cse-2024-csat-full", exam: "UPSC CSE", title: "UPSC CSE CSAT Paper-2 2024", subject: "CSAT", category: "pyq", year: "2024", paper: "CSAT (Paper 2)", shift: "Series A Official", questionsCount: 80, durationMinutes: 120, marksPerQuestion: 2.5, negativeMark: 0.833, expectedCutoffPercent: 33, isBilingual: false },
  { id: "upsc-cse-2020-p1-full", exam: "UPSC CSE", title: "UPSC CSE Paper-1 2020", subject: "General Studies", category: "pyq", year: "2020", paper: "GS Paper 1", shift: "Series B Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.666, expectedCutoffPercent: 45, isBilingual: false },
  { id: "upsc-cse-2023-csat-full", exam: "UPSC CSE", title: "UPSC CSE CSAT Paper-2 2023", subject: "CSAT", category: "pyq", year: "2023", paper: "CSAT (Paper 2)", shift: "", questionsCount: 80, durationMinutes: 120, marksPerQuestion: 2.5, negativeMark: 0.833, expectedCutoffPercent: 33, isBilingual: false },
  { id: "upsc-cse-2023-p1-full", exam: "UPSC CSE", title: "UPSC CSE Paper-1 2023", subject: "General Studies", category: "pyq", year: "2023", paper: "Paper-1", shift: "", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.66, expectedCutoffPercent: 45, isBilingual: false },
  { id: "ugc-net-gp-2026-p1-full", exam: "UGC NET", title: "UGC NET June 2026 Paper I (General Paper)", subject: "Paper I", category: "pyq", year: "2026", paper: "Paper I (General Paper)", shift: "June 2026 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-gp-2025-jun-p1-full", exam: "UGC NET", title: "UGC NET June 2025 Paper I (General Paper)", subject: "Paper I", category: "pyq", year: "2025", paper: "Paper I (June 2025)", shift: "29 June 2025 Shift 2 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: true },
  { id: "ugc-net-econ-2025-jun-p2-full", exam: "UGC NET", title: "UGC NET June 2025 Economics Paper II", subject: "Economics", category: "pyq", year: "2025", paper: "Economics Paper II (June 2025)", shift: "29 June 2025 Shift 2 Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: true },
  { id: "ugc-net-gp-2025-dec-p1-full", exam: "UGC NET", title: "UGC NET Dec 2025 Paper I (General Paper)", subject: "Paper I", category: "pyq", year: "2025", paper: "Paper I (Dec 2025)", shift: "07 Jan 2026 Shift 1 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2025-dec-p2-full", exam: "UGC NET", title: "UGC NET Dec 2025 Economics Paper II", subject: "Economics", category: "pyq", year: "2025", paper: "Economics Paper II (Dec 2025)", shift: "07 Jan 2026 Shift 1 Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-public", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Public Economics", subject: "Public Economics", category: "topic", year: "2026", paper: "Paper II - Public Economics", shift: "June 2026 Official", questionsCount: 6, durationMinutes: 15, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-indian-econ", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Indian Economy", subject: "Indian Economy", category: "topic", year: "2026", paper: "Paper II - Indian Economy", shift: "June 2026 Official", questionsCount: 18, durationMinutes: 30, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-money", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Money and Banking", subject: "Money and Banking", category: "topic", year: "2026", paper: "Paper II - Money and Banking", shift: "June 2026 Official", questionsCount: 4, durationMinutes: 15, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-growth", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Growth and Development Economics", subject: "Growth and Development Economics", category: "topic", year: "2026", paper: "Paper II - Growth and Development Economics", shift: "June 2026 Official", questionsCount: 10, durationMinutes: 20, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-macro", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Macro Economics", subject: "Macro Economics", category: "topic", year: "2026", paper: "Paper II - Macro Economics", shift: "June 2026 Official", questionsCount: 13, durationMinutes: 25, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-stats", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Statistics and Econometrics", subject: "Statistics and Econometrics", category: "topic", year: "2026", paper: "Paper II - Statistics and Econometrics", shift: "June 2026 Official", questionsCount: 10, durationMinutes: 20, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-micro", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Micro Economics", subject: "Micro Economics", category: "topic", year: "2026", paper: "Paper II - Micro Economics", shift: "June 2026 Official", questionsCount: 18, durationMinutes: 30, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-intl", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - International Economics", subject: "International Economics", category: "topic", year: "2026", paper: "Paper II - International Economics", shift: "June 2026 Official", questionsCount: 11, durationMinutes: 22, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-env", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Environmental Economics and Demography", subject: "Environmental Economics and Demography", category: "topic", year: "2026", paper: "Paper II - Environmental Economics and Demography", shift: "June 2026 Official", questionsCount: 7, durationMinutes: 15, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ugc-net-econ-2026-p2-s-math", exam: "UGC NET", title: "UGC NET Economics June 2026 Paper II - Mathematical Economics", subject: "Mathematical Economics", category: "topic", year: "2026", paper: "Paper II - Mathematical Economics", shift: "June 2026 Official", questionsCount: 3, durationMinutes: 15, marksPerQuestion: 2, negativeMark: 0, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2022-shift1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 18 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "Shift 1", shift: "18 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-shift2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 18 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "Shift 2", shift: "18 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "Shift 1 - Mathematics", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "Shift 1 - Reasoning", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "Shift 1 - Odia Language", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "Shift 1 - English", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "Shift 1 - General Knowledge", shift: "18 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "Shift 1 - Computer Awareness", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "Shift 2 - Mathematics", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "Shift 2 - Reasoning", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "Shift 2 - Odia Language", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "Shift 2 - English", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "Shift 2 - General Knowledge", shift: "18 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "Shift 2 - Computer Awareness", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 19 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "19 Oct 2022 Shift 1", shift: "19 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Mathematics", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Reasoning", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Odia Language", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - English", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - General Knowledge", shift: "19 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Computer Awareness", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 19 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "19 Oct 2022 Shift 2", shift: "19 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Mathematics", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Reasoning", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Odia Language", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - English", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - General Knowledge", shift: "19 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Computer Awareness", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 20 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "20 Oct 2022 Shift 1", shift: "20 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Mathematics", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Reasoning", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Odia Language", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - English", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - General Knowledge", shift: "20 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Computer Awareness", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 20 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "20 Oct 2022 Shift 2", shift: "20 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Mathematics", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Reasoning", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Odia Language", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - English", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - General Knowledge", shift: "20 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Computer Awareness", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 15 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "15 Oct 2022 Shift 1", shift: "15 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Mathematics", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Reasoning", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Odia Language", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - English", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - General Knowledge", shift: "15 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Computer Awareness", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 15 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "15 Oct 2022 Shift 2", shift: "15 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Mathematics", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Reasoning", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Odia Language", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - English", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - General Knowledge", shift: "15 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Computer Awareness", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 17 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "17 Oct 2022 Shift 1", shift: "17 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Mathematics", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Reasoning", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Odia Language", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - English", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - General Knowledge", shift: "17 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Computer Awareness", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 17 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "17 Oct 2022 Shift 2", shift: "17 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Mathematics", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Reasoning", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Odia Language", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - English", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - General Knowledge", shift: "17 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Computer Awareness", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 13 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "13 Oct 2022 Shift 1", shift: "13 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Mathematics", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Reasoning", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Odia Language", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - English", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - General Knowledge", shift: "13 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Computer Awareness", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 13 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "13 Oct 2022 Shift 2", shift: "13 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Mathematics", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Reasoning", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Odia Language", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - English", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - General Knowledge", shift: "13 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Computer Awareness", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 14 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "14 Oct 2022 Shift 1", shift: "14 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Mathematics", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Reasoning", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Odia Language", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - English", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - General Knowledge", shift: "14 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Computer Awareness", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 14 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "14 Oct 2022 Shift 2", shift: "14 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Mathematics", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Reasoning", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Odia Language", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - English", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - General Knowledge", shift: "14 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Computer Awareness", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 12 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "12 Oct 2022 Shift 1", shift: "12 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Mathematics", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Reasoning", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Odia Language", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - English", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - General Knowledge", shift: "12 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Computer Awareness", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 12 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "12 Oct 2022 Shift 2", shift: "12 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Mathematics", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Reasoning", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Odia Language", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - English", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - General Knowledge", shift: "12 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Computer Awareness", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 11 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "11 Oct 2022 Shift 1", shift: "11 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Mathematics", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Reasoning", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Odia Language", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - English", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - General Knowledge", shift: "11 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Computer Awareness", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 11 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "11 Oct 2022 Shift 2", shift: "11 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Mathematics", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Reasoning", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Odia Language", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - English", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - General Knowledge", shift: "11 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Computer Awareness", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2023-14may-full", exam: "OSSC CGL", title: "OSSC CGL 2022-23 Official Paper: 14 May 2023 (Full Paper - 150 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2023", paper: "14 May 2023 Official", shift: "14 May 2023 Official", questionsCount: 150, durationMinutes: 150, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2023-14may-math", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Arithmetic Official PYQ Set", subject: "Mathematics", category: "subject", year: "2023", paper: "14 May 2023 Official - Mathematics", shift: "14 May 2023 Official", questionsCount: 45, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2023-14may-reas", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Logical Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2023", paper: "14 May 2023 Official - Reasoning", shift: "14 May 2023 Official", questionsCount: 36, durationMinutes: 36, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2023-14may-comp", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Computer & Internet Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2023", paper: "14 May 2023 Official - Computer Awareness", shift: "14 May 2023 Official", questionsCount: 21, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2023-14may-gk", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Current Affairs & GK Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2023", paper: "14 May 2023 Official - General Knowledge", shift: "14 May 2023 Official", questionsCount: 18, durationMinutes: 18, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2023-14may-di", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Data Interpretation Official PYQ Set", subject: "Data Interpretation", category: "subject", year: "2023", paper: "14 May 2023 Official - Data Interpretation", shift: "14 May 2023 Official", questionsCount: 30, durationMinutes: 31, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2023-mains-math", exam: "OSSC CGL", title: "OSSC CGL 2023 Mains Official Paper: Mathematics (100 Qs - Set A)", subject: "Mathematics", category: "pyq", year: "2023", paper: "2023 Mains Mathematics Official", shift: "2023 Mains Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.25, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2023-mains-gs", exam: "OSSC CGL", title: "OSSC CGL 2023 Mains Official Paper: General Studies (Constitution, Economy, History & Environment)", subject: "General Knowledge", category: "pyq", year: "2023", paper: "2023 Mains General Studies Official", shift: "2023 Mains Official", questionsCount: 34, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2023-mains-lang-full", exam: "OSSC CGL", title: "OSSC CGL 2023 Mains Official Paper-I & II: Odia & General English (30 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2023", paper: "2023 Mains Odia & English Official", shift: "2023 Mains Official", questionsCount: 30, durationMinutes: 40, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2023-mains-odia", exam: "OSSC CGL", title: "OSSC CGL 2023 Mains Paper-I: Odia Language Official Practice Set", subject: "Odia Language", category: "subject", year: "2023", paper: "2023 Mains Odia & English Official - Odia Language", shift: "2023 Mains Official", questionsCount: 15, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2023-mains-eng", exam: "OSSC CGL", title: "OSSC CGL 2023 Mains Paper-II: General English Official Practice Set", subject: "English", category: "subject", year: "2023", paper: "2023 Mains Odia & English Official - English", shift: "2023 Mains Official", questionsCount: 15, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-23jun-full", exam: "OSSC CGL", title: "OSSC CGL 2023-24 Official Paper: 23 June 2024 (Full Paper - 150 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2024", paper: "23 June 2024 Official", shift: "23 June 2024 Official", questionsCount: 150, durationMinutes: 150, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2024-23jun-gk", exam: "OSSC CGL", title: "OSSC CGL 2024 (23 June 2024) Current Affairs & GK Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2024", paper: "23 June 2024 Official - General Knowledge", shift: "23 June 2024 Official", questionsCount: 40, durationMinutes: 40, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2024-23jun-di", exam: "OSSC CGL", title: "OSSC CGL 2024 (23 June 2024) Data Interpretation Official PYQ Set", subject: "Data Interpretation", category: "subject", year: "2024", paper: "23 June 2024 Official - Data Interpretation", shift: "23 June 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-23jun-reas", exam: "OSSC CGL", title: "OSSC CGL 2024 (23 June 2024) Logical Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2024", paper: "23 June 2024 Official - Reasoning", shift: "23 June 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2024-23jun-math", exam: "OSSC CGL", title: "OSSC CGL 2024 (23 June 2024) Arithmetic Official PYQ Set", subject: "Mathematics", category: "subject", year: "2024", paper: "23 June 2024 Official - Mathematics", shift: "23 June 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-23jun-comp", exam: "OSSC CGL", title: "OSSC CGL 2024 (23 June 2024) Computer & Internet Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2024", paper: "23 June 2024 Official - Computer Awareness", shift: "23 June 2024 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2024-mains-gs", exam: "OSSC CGL", title: "OSSC CGL 2023-24 Mains Official Paper: General Studies (100 Qs - Set A, 01 Sep 2024)", subject: "General Knowledge", category: "pyq", year: "2024", paper: "2024 Mains General Studies Official", shift: "2024 Mains Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 62, isBilingual: false },
  { id: "ossc-cgl-2024-mains-math", exam: "OSSC CGL", title: "OSSC CGL 2023-24 Mains Official Paper: Mathematics (100 Qs - Set A, 31 Aug 2024)", subject: "Mathematics", category: "pyq", year: "2024", paper: "2024 Mains Mathematics Official", shift: "2024 Mains Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2024-mains-lang-full", exam: "OSSC CGL", title: "OSSC CGL 2023-24 Mains Official Paper: Language (English & Odia - 80 Qs, 01 Sep 2024)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2024", paper: "2024 Mains Language Official", shift: "2024 Mains Official", questionsCount: 80, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2024-mains-eng", exam: "OSSC CGL", title: "OSSC CGL 2024 (01 Sep 2024) Mains General English Official PYQ Set", subject: "English", category: "subject", year: "2024", paper: "2024 Mains Language Official - English", shift: "2024 Mains Official", questionsCount: 40, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-mains-odia", exam: "OSSC CGL", title: "OSSC CGL 2024 (01 Sep 2024) Mains Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2024", paper: "2024 Mains Language Official - Odia Language", shift: "2024 Mains Official", questionsCount: 40, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-full", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Official Paper: 20 Oct 2024 (Full Paper - 150 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2024", paper: "20 Oct 2024 Official", shift: "20 Oct 2024 Official", questionsCount: 150, durationMinutes: 150, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-math", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Arithmetic Official PYQ Set", subject: "Mathematics", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Mathematics", shift: "20 Oct 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-di", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Data Interpretation Official PYQ Set", subject: "Data Interpretation", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Data Interpretation", shift: "20 Oct 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-reas", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Logical Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Reasoning", shift: "20 Oct 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-gk", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Current Events & GK Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2024", paper: "20 Oct 2024 Official - General Knowledge", shift: "20 Oct 2024 Official", questionsCount: 40, durationMinutes: 40, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-comp", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Computer & Internet Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Computer Awareness", shift: "20 Oct 2024 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2025-mains-gs", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains Official Paper: General Studies (100 Qs - Set B, Revised Key)", subject: "General Knowledge", category: "pyq", year: "2025", paper: "2025 Mains General Studies Official", shift: "2025 Mains Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 62, isBilingual: false },
  { id: "ossc-cgl-2025-mains-lang-full", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains Official Paper: Language (Odia & General English - 80 Qs, Revised Key)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2025", paper: "2025 Mains Language Official", shift: "2025 Mains Official", questionsCount: 80, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2025-mains-odia", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains Odia Language Official PYQ Set (40 Qs)", subject: "Odia Language", category: "subject", year: "2025", paper: "2025 Mains Language Official - Odia Language", shift: "2025 Mains Official", questionsCount: 40, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2025-mains-eng", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains General English Official PYQ Set (40 Qs)", subject: "English", category: "subject", year: "2025", paper: "2025 Mains Language Official - English", shift: "2025 Mains Official", questionsCount: 40, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2025-mains-math", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains Official Paper: Mathematics (100 Qs - Set A, Final Key)", subject: "Mathematics", category: "pyq", year: "2025", paper: "2025 Mains Mathematics Official", shift: "2025 Mains Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2026-19apr-full", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Official Paper: 19 April 2026 (Full Paper - 150 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2026", paper: "19 April 2026 Official", shift: "19 April 2026 Official", questionsCount: 150, durationMinutes: 150, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2026-19apr-math", exam: "OSSC CGL", title: "OSSC CGL 2025-26 (19 April 2026) Arithmetic Official PYQ Set (25 Qs)", subject: "Mathematics", category: "subject", year: "2026", paper: "19 April 2026 Official - Mathematics", shift: "19 April 2026 Official", questionsCount: 25, durationMinutes: 25, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2026-19apr-di", exam: "OSSC CGL", title: "OSSC CGL 2025-26 (19 April 2026) Data Interpretation Official PYQ Set (15 Qs)", subject: "Data Interpretation", category: "subject", year: "2026", paper: "19 April 2026 Official - Data Interpretation", shift: "19 April 2026 Official", questionsCount: 15, durationMinutes: 15, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2026-19apr-reas", exam: "OSSC CGL", title: "OSSC CGL 2025-26 (19 April 2026) Logical Reasoning Official PYQ Set (25 Qs)", subject: "Reasoning", category: "subject", year: "2026", paper: "19 April 2026 Official - Reasoning", shift: "19 April 2026 Official", questionsCount: 25, durationMinutes: 25, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2026-19apr-ca", exam: "OSSC CGL", title: "OSSC CGL 2025-26 (19 April 2026) Current Affairs Official PYQ Set (35 Qs)", subject: "Current Affairs", category: "subject", year: "2026", paper: "19 April 2026 Official - Current Affairs", shift: "19 April 2026 Official", questionsCount: 35, durationMinutes: 35, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2026-19apr-comp", exam: "OSSC CGL", title: "OSSC CGL 2025-26 (19 April 2026) Computer & Internet Awareness Official PYQ Set (20 Qs)", subject: "Computer Awareness", category: "subject", year: "2026", paper: "19 April 2026 Official - Computer Awareness", shift: "19 April 2026 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2026-19apr-odisha", exam: "OSSC CGL", title: "OSSC CGL 2025-26 (19 April 2026) Odisha GK, History & Culture Official PYQ Set (30 Qs)", subject: "General Knowledge", category: "subject", year: "2026", paper: "19 April 2026 Official - General Knowledge", shift: "19 April 2026 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2026-mains-comp", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Mains Official Paper: Computer Skill Test (50 Qs)", subject: "Computer Awareness", category: "pyq", year: "2026", paper: "2026 Mains Computer Skill Test Official", shift: "2026 Mains Official", questionsCount: 50, durationMinutes: 50, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2026-mains-comp-subj", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Mains Computer Skill Test Official PYQ Set (50 Qs)", subject: "Computer Awareness", category: "subject", year: "2026", paper: "2026 Mains Computer Skill Test Official - Computer Awareness", shift: "2026 Mains Official", questionsCount: 50, durationMinutes: 50, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2026-mains-lang-full", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Mains Official Paper: Odia & English (100 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2026", paper: "2026 Mains Language Official", shift: "2026 Mains Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2026-mains-odia", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Mains Odia Language Official PYQ Set (50 Qs)", subject: "Odia Language", category: "subject", year: "2026", paper: "2026 Mains Language Official - Odia Language", shift: "2026 Mains Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2026-mains-eng", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Mains General English Official PYQ Set (50 Qs)", subject: "English", category: "subject", year: "2026", paper: "2026 Mains Language Official - English", shift: "2026 Mains Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2026-mains-math", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Mains Official Paper: Mathematics (100 Qs - 07 July 2026)", subject: "Mathematics", category: "pyq", year: "2026", paper: "2026 Mains Mathematics Official", shift: "2026 Mains Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2026-mains-gs", exam: "OSSC CGL", title: "OSSC CGL 2025-26 Mains Official Paper: General Studies (100 Qs - 08 July 2026)", subject: "General Knowledge", category: "pyq", year: "2026", paper: "2026 Mains General Studies Official", shift: "2026 Mains Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 62, isBilingual: false },
  { id: "osssc-ri-2021-comp", exam: "OSSSC RI", title: "OSSSC Revenue Inspector (RI) 2021 Official Paper-II: Computer Test (25 Qs / 50 Marks)", subject: "Computer Awareness", category: "pyq", year: "2021", paper: "2021 Paper-II Computer Test Official", shift: "29 Aug 2021 Official", questionsCount: 25, durationMinutes: 30, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 65, isBilingual: false },
  { id: "osssc-ri-2021-comp-subj", exam: "OSSSC RI", title: "OSSSC RI 2021 Computer Test Official PYQ Set (25 Qs)", subject: "Computer Awareness", category: "subject", year: "2021", paper: "2021 Paper-II Computer Test Official - Computer Awareness", shift: "29 Aug 2021 Official", questionsCount: 25, durationMinutes: 30, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 65, isBilingual: false },
  { id: "osssc-ri-2021-odia", exam: "OSSSC RI", title: "OSSSC Revenue Inspector (RI) 2021 Official Paper-II: Odia Language (25 Qs / 50 Marks)", subject: "Odia Language", category: "pyq", year: "2021", paper: "2021 Paper-II Odia Language Official", shift: "29 Aug 2021 Official", questionsCount: 25, durationMinutes: 30, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 68, isBilingual: false },
  { id: "osssc-ri-2021-odia-subj", exam: "OSSSC RI", title: "OSSSC RI 2021 Odia Language Official PYQ Set (25 Qs)", subject: "Odia Language", category: "subject", year: "2021", paper: "2021 Paper-II Odia Language Official - Odia Language", shift: "29 Aug 2021 Official", questionsCount: 25, durationMinutes: 30, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 68, isBilingual: false },
  { id: "osssc-ri-2021-paper2-full", exam: "OSSSC RI", title: "OSSSC Revenue Inspector (RI) 2021 Complete Paper-II Official (100 Qs / 200 Marks: English, Computer & Odia)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2021", paper: "2021 Paper-II Complete Official", shift: "29 Aug 2021 Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 66, isBilingual: false },
  { id: "osssc-ri-2021-eng", exam: "OSSSC RI", title: "OSSSC Revenue Inspector (RI) 2021 Official Paper-II: General English (50 Qs / 100 Marks)", subject: "English", category: "pyq", year: "2021", paper: "2021 Paper-II General English Official", shift: "29 Aug 2021 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 66, isBilingual: false },
  { id: "osssc-ri-2021-eng-subj", exam: "OSSSC RI", title: "OSSSC RI 2021 General English Official PYQ Set (50 Qs)", subject: "English", category: "subject", year: "2021", paper: "2021 Paper-II General English Official - English", shift: "29 Aug 2021 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 66, isBilingual: false },
  { id: "osssc-ri-2021-math", exam: "OSSSC RI", title: "OSSSC Revenue Inspector (RI) 2021 Official Paper-I: Mathematics (50 Qs / 100 Marks)", subject: "Mathematics", category: "pyq", year: "2021", paper: "2021 Paper-I Mathematics Official", shift: "29 Aug 2021 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 64, isBilingual: false },
  { id: "osssc-ri-2021-math-subj", exam: "OSSSC RI", title: "OSSSC RI 2021 Mathematics Official PYQ Set (50 Qs)", subject: "Mathematics", category: "subject", year: "2021", paper: "2021 Paper-I Mathematics Official - Mathematics", shift: "29 Aug 2021 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 64, isBilingual: false },
  { id: "osssc-ri-2026-28may-full", exam: "OSSSC RI", title: "OSSSC RI / CRE 2025 Official Paper: 28 May 2026 (Full Paper - 100 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2026", paper: "28 May 2026 Official", shift: "28 May 2026 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 64, isBilingual: false },
  { id: "osssc-ri-2026-28may-math", exam: "OSSSC RI", title: "OSSSC RI (28 May 2026) Mathematics Official PYQ Set (20 Qs)", subject: "Mathematics", category: "subject", year: "2026", paper: "28 May 2026 Official - Mathematics", shift: "28 May 2026 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "osssc-ri-2026-28may-gs", exam: "OSSSC RI", title: "OSSSC RI (28 May 2026) General Studies Official PYQ Set (20 Qs)", subject: "General Knowledge", category: "subject", year: "2026", paper: "28 May 2026 Official - General Knowledge", shift: "28 May 2026 Official", questionsCount: 20, durationMinutes: 15, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 64, isBilingual: false },
  { id: "osssc-ri-2026-28may-eng", exam: "OSSSC RI", title: "OSSSC RI (28 May 2026) General English Official PYQ Set (20 Qs)", subject: "English", category: "subject", year: "2026", paper: "28 May 2026 Official - English", shift: "28 May 2026 Official", questionsCount: 20, durationMinutes: 15, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "osssc-ri-2026-28may-odia", exam: "OSSSC RI", title: "OSSSC RI (28 May 2026) Odia Language Official PYQ Set (15 Qs)", subject: "Odia Language", category: "subject", year: "2026", paper: "28 May 2026 Official - Odia Language", shift: "28 May 2026 Official", questionsCount: 15, durationMinutes: 15, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "osssc-ri-2026-28may-comp", exam: "OSSSC RI", title: "OSSSC RI (28 May 2026) Computer Awareness Official PYQ Set (15 Qs)", subject: "Computer Awareness", category: "subject", year: "2026", paper: "28 May 2026 Official - Computer Awareness", shift: "28 May 2026 Official", questionsCount: 15, durationMinutes: 12, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "osssc-ri-2026-28may-reas", exam: "OSSSC RI", title: "OSSSC RI (28 May 2026) Logical Reasoning Official PYQ Set (10 Qs)", subject: "Reasoning", category: "subject", year: "2026", paper: "28 May 2026 Official - Reasoning", shift: "28 May 2026 Official", questionsCount: 10, durationMinutes: 13, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "osssc-ri-2021-paper1-full", exam: "OSSSC RI", title: "OSSSC Revenue Inspector (RI) 2021 Complete Paper-I Official (100 Qs / 200 Marks: General Awareness & Mathematics)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2021", paper: "2021 Paper-I Complete Official", shift: "29 Aug 2021 Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 64, isBilingual: false },
  { id: "osssc-ri-2021-gk", exam: "OSSSC RI", title: "OSSSC Revenue Inspector (RI) 2021 Official Paper-I: General Awareness (50 Qs / 100 Marks)", subject: "General Knowledge", category: "pyq", year: "2021", paper: "2021 Paper-I General Awareness Official", shift: "29 Aug 2021 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 65, isBilingual: false },
  { id: "osssc-ri-2021-gk-subj", exam: "OSSSC RI", title: "OSSSC RI 2021 General Awareness Official PYQ Set (50 Qs)", subject: "General Knowledge", category: "subject", year: "2021", paper: "2021 Paper-I General Awareness Official - General Knowledge", shift: "29 Aug 2021 Official", questionsCount: 50, durationMinutes: 60, marksPerQuestion: 2, negativeMark: 0.5, expectedCutoffPercent: 65, isBilingual: false },
  { id: "osssc-ri-2026-05jun-full", exam: "OSSSC RI", title: "OSSSC RI / CRE 2025 Official Paper: 05 June 2026 (Full Paper - 100 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2026", paper: "05 June 2026 Official", shift: "05 June 2026 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 64, isBilingual: false },
  { id: "osssc-ri-2026-05jun-math", exam: "OSSSC RI", title: "OSSSC RI (05 June 2026) Mathematics Official PYQ Set (20 Qs)", subject: "Mathematics", category: "subject", year: "2026", paper: "05 June 2026 Official - Mathematics", shift: "05 June 2026 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "osssc-ri-2026-05jun-gs", exam: "OSSSC RI", title: "OSSSC RI (05 June 2026) General Studies Official PYQ Set (20 Qs)", subject: "General Knowledge", category: "subject", year: "2026", paper: "05 June 2026 Official - General Knowledge", shift: "05 June 2026 Official", questionsCount: 20, durationMinutes: 15, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 64, isBilingual: false },
  { id: "osssc-ri-2026-05jun-eng", exam: "OSSSC RI", title: "OSSSC RI (05 June 2026) General English Official PYQ Set (20 Qs)", subject: "English", category: "subject", year: "2026", paper: "05 June 2026 Official - English", shift: "05 June 2026 Official", questionsCount: 20, durationMinutes: 15, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "osssc-ri-2026-05jun-odia", exam: "OSSSC RI", title: "OSSSC RI (05 June 2026) Odia Language Official PYQ Set (15 Qs)", subject: "Odia Language", category: "subject", year: "2026", paper: "05 June 2026 Official - Odia Language", shift: "05 June 2026 Official", questionsCount: 15, durationMinutes: 15, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "osssc-ri-2026-05jun-comp", exam: "OSSSC RI", title: "OSSSC RI (05 June 2026) Computer Awareness Official PYQ Set (15 Qs)", subject: "Computer Awareness", category: "subject", year: "2026", paper: "05 June 2026 Official - Computer Awareness", shift: "05 June 2026 Official", questionsCount: 15, durationMinutes: 12, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "osssc-ri-2026-05jun-reas", exam: "OSSSC RI", title: "OSSSC RI (05 June 2026) Logical Reasoning Official PYQ Set (10 Qs)", subject: "Reasoning", category: "subject", year: "2026", paper: "05 June 2026 Official - Reasoning", shift: "05 June 2026 Official", questionsCount: 10, durationMinutes: 13, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "cuet-pg-soc-2023-s3-full", exam: "CUET PG", title: "CUET-PG Sociology (HUQP22) 2023 Official Paper: 30 June 2023 Shift 3 (100 Qs / 400 Marks)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2023", paper: "30 June 2023 Shift 3 Official", shift: "30 June 2023 Shift 3", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },
  { id: "cuet-pg-soc-2023-s3-soc", exam: "CUET PG", title: "CUET-PG Sociology (30 June 2023 Shift 3) Sociology Domain Official PYQ Set (75 Qs)", subject: "Sociology", category: "subject", year: "2023", paper: "30 June 2023 Shift 3 Official - Sociology", shift: "30 June 2023 Shift 3", questionsCount: 75, durationMinutes: 90, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 62, isBilingual: false },
  { id: "cuet-pg-soc-2023-s3-eng", exam: "CUET PG", title: "CUET-PG Sociology (30 June 2023 Shift 3) English Comprehension & Verbal PYQ Set (10 Qs)", subject: "English", category: "subject", year: "2023", paper: "30 June 2023 Shift 3 Official - English", shift: "30 June 2023 Shift 3", questionsCount: 10, durationMinutes: 10, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 65, isBilingual: false },
  { id: "cuet-pg-soc-2023-s3-math", exam: "CUET PG", title: "CUET-PG Sociology (30 June 2023 Shift 3) Quantitative Aptitude PYQ Set (5 Qs)", subject: "Mathematics", category: "subject", year: "2023", paper: "30 June 2023 Shift 3 Official - Mathematics", shift: "30 June 2023 Shift 3", questionsCount: 5, durationMinutes: 8, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },
  { id: "cuet-pg-soc-2023-s3-reas", exam: "CUET PG", title: "CUET-PG Sociology (30 June 2023 Shift 3) Logical Reasoning PYQ Set (5 Qs)", subject: "Reasoning", category: "subject", year: "2023", paper: "30 June 2023 Shift 3 Official - Reasoning", shift: "30 June 2023 Shift 3", questionsCount: 5, durationMinutes: 7, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },
  { id: "cuet-pg-soc-2023-s3-gk", exam: "CUET PG", title: "CUET-PG Sociology (30 June 2023 Shift 3) General Awareness PYQ Set (5 Qs)", subject: "General Knowledge", category: "subject", year: "2023", paper: "30 June 2023 Shift 3 Official - General Knowledge", shift: "30 June 2023 Shift 3", questionsCount: 5, durationMinutes: 5, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },
  { id: "cuet-pg-soc-2026-s2-full", exam: "CUET PG", title: "CUET-PG Sociology 2026 Official Paper: 19 March 2026 Shift 2 (75 Qs / 300 Marks)", subject: "Sociology", category: "pyq", year: "2026", paper: "19 March 2026 Shift 2 Official", shift: "19 March 2026 Shift 2", questionsCount: 75, durationMinutes: 90, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },
  { id: "cuet-pg-soc-2026-s2-subj", exam: "CUET PG", title: "CUET-PG Sociology (19 March 2026 Shift 2) Sociology Domain Official PYQ Set (75 Qs)", subject: "Sociology", category: "subject", year: "2026", paper: "19 March 2026 Shift 2 Official - Sociology", shift: "19 March 2026 Shift 2", questionsCount: 75, durationMinutes: 90, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },
  { id: "cuet-pg-soc-2024-s1-full", exam: "CUET PG", title: "CUET-PG Sociology 2024 Official Paper: 14 March 2024 Shift 1 (75 Qs / 300 Marks)", subject: "Sociology", category: "pyq", year: "2024", paper: "14 March 2024 Shift 1 Official", shift: "14 March 2024 Shift 1", questionsCount: 75, durationMinutes: 105, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },
  { id: "cuet-pg-soc-2024-s1-subj", exam: "CUET PG", title: "CUET-PG Sociology (14 March 2024 Shift 1) Sociology Domain Official PYQ Set (75 Qs)", subject: "Sociology", category: "subject", year: "2024", paper: "14 March 2024 Shift 1 Official - Sociology", shift: "14 March 2024 Shift 1", questionsCount: 75, durationMinutes: 105, marksPerQuestion: 4, negativeMark: 1, expectedCutoffPercent: 60, isBilingual: false },

            { id: "opsc-aso-2022-p1-gs", exam: "OPSC ASO", title: "OPSC ASO 2022 Official Paper 1: General Awareness (Series A)", subject: "General Awareness", category: "pyq", year: "2022", paper: "Paper 1", shift: "27 Aug 2022 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
    { id: "opsc-aso-2022-p2-combined", exam: "OPSC ASO", title: "OPSC ASO 2022 Official Paper 2: Reasoning & Mathematics (Series A)", subject: "Reasoning & Mathematics", category: "pyq", year: "2022", paper: "Paper 2", shift: "27 Aug 2022 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "opsc-aso-2022-p2-reasoning", exam: "OPSC ASO", title: "OPSC ASO 2022 Reasoning & Mental Ability Official PYQ Set (Paper 2A)", subject: "Reasoning & Aptitude", category: "subject", year: "2022", paper: "Paper 2", shift: "27 Aug 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
    { id: "opsc-aso-2022-p3-combined", exam: "OPSC ASO", title: "OPSC ASO 2022 Official Paper 3: English & Odia Language (Series A)", subject: "Language Core", category: "pyq", year: "2022", paper: "Paper 3", shift: "27 Aug 2022 Official", questionsCount: 200, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "opsc-aso-2022-p3-english", exam: "OPSC ASO", title: "OPSC ASO 2022 English Language Official PYQ Set (Paper 3A)", subject: "English Language", category: "subject", year: "2022", paper: "Paper 3", shift: "27 Aug 2022 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
    { id: "opsc-aso-2019-p1-gs", exam: "OPSC ASO", title: "OPSC ASO 2019 Official Paper 1: General Awareness (Series B)", subject: "General Awareness", category: "pyq", year: "2019", paper: "Paper 1", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
    { id: "opsc-aso-2019-p2-combined", exam: "OPSC ASO", title: "OPSC ASO 2019 Official Paper 2: Reasoning & Mathematics (Series B)", subject: "Reasoning & Mathematics", category: "pyq", year: "2019", paper: "Paper 2", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 66, isBilingual: false },
  { id: "opsc-aso-2019-p2-reasoning", exam: "OPSC ASO", title: "OPSC ASO 2019 Reasoning & Mental Ability Official PYQ Set (Paper 2A)", subject: "Reasoning & Aptitude", category: "subject", year: "2019", paper: "Paper 2", shift: "20 Jan 2019 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
    { id: "opsc-aso-2019-p3-combined", exam: "OPSC ASO", title: "OPSC ASO 2019 Official Paper 3: English & Odia Language (Series B)", subject: "Language Core", category: "pyq", year: "2019", paper: "Paper 3", shift: "20 Jan 2019 Official", questionsCount: 200, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 66, isBilingual: false },
  { id: "opsc-aso-2019-p3-english", exam: "OPSC ASO", title: "OPSC ASO 2019 English Language Official PYQ Set (Paper 3A)", subject: "English Language", category: "subject", year: "2019", paper: "Paper 3", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "opsc-aso-2019-p3-odia", exam: "OPSC ASO", title: "OPSC ASO 2019 Odia Language Official PYQ Set (Paper 3B)", subject: "Odia Language", category: "subject", year: "2019", paper: "Paper 3", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "opsc-aso-2019-p2-mathematics", exam: "OPSC ASO", title: "OPSC ASO 2019 Mathematics Official PYQ Set (Paper 2B)", subject: "Mathematics", category: "subject", year: "2019", paper: "Paper 2", shift: "20 Jan 2019 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "opsc-aso-2019-p1-gs-subject", exam: "OPSC ASO", title: "OPSC ASO 2019 General Awareness Official PYQ Set (Paper 1)", subject: "General Awareness", category: "subject", year: "2019", paper: "Paper 1", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "opsc-aso-2022-p3-odia", exam: "OPSC ASO", title: "OPSC ASO 2022 Odia Language Official PYQ Set (Paper 3B)", subject: "Odia Language", category: "subject", year: "2022", paper: "Paper 3", shift: "27 Aug 2022 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "opsc-aso-2022-p2-mathematics", exam: "OPSC ASO", title: "OPSC ASO 2022 Mathematics Official PYQ Set (Paper 2B)", subject: "Mathematics", category: "subject", year: "2022", paper: "Paper 2", shift: "27 Aug 2022 Official", questionsCount: 50, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "opsc-aso-2022-p1-gs-subject", exam: "OPSC ASO", title: "OPSC ASO 2022 General Awareness Official PYQ Set (Paper 1)", subject: "General Awareness", category: "subject", year: "2022", paper: "Paper 1", shift: "27 Aug 2022 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "opsc-ag-aso-2025-p1-gs", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 Official Paper 1: General Awareness (Series A)", subject: "General Awareness", category: "pyq", year: "2025", paper: "Paper 1", shift: "09 Nov 2025 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "opsc-ag-aso-2025-p1-gs-subject", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 General Awareness Official PYQ Set (Paper 1)", subject: "General Awareness", category: "subject", year: "2025", paper: "Paper 1", shift: "09 Nov 2025 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
    { id: "opsc-ag-aso-2025-p2-combined", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 Official Paper 2: Reasoning & Mathematics (Series D)", subject: "Reasoning & Mathematics", category: "pyq", year: "2025", paper: "Paper 2", shift: "09 Nov 2025 Official", questionsCount: 85, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "opsc-ag-aso-2025-p2-reasoning", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 Reasoning & Mental Ability Official PYQ Set (Paper 2A)", subject: "Reasoning & Aptitude", category: "subject", year: "2025", paper: "Paper 2", shift: "09 Nov 2025 Official", questionsCount: 35, durationMinutes: 40, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "opsc-ag-aso-2025-p2-mathematics", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 Mathematics Official PYQ Set (Paper 2B)", subject: "Mathematics", category: "subject", year: "2025", paper: "Paper 2", shift: "09 Nov 2025 Official", questionsCount: 50, durationMinutes: 50, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "opsc-ag-aso-2025-p3-combined", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 Official Paper 3: English & Odia Language (Combined)", subject: "English and Odia Language", category: "pyq", year: "2025", paper: "Paper 3", shift: "09 Nov 2025 Official", questionsCount: 178, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: true },
  { id: "opsc-ag-aso-2025-p3-english", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 English Language Official PYQ Set (Paper 3A)", subject: "English Language", category: "subject", year: "2025", paper: "Paper 3", shift: "09 Nov 2025 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "opsc-ag-aso-2025-p3-odia", exam: "OPSC AG ASO", title: "OPSC AG ASO 2025 Odia Language Official PYQ Set (Paper 3B)", subject: "Odia Language", category: "subject", year: "2025", paper: "Paper 3", shift: "09 Nov 2025 Official", questionsCount: 78, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: true },




// 2023 PAPERS

  {
    id: "opc-2018-written-official",
    exam: "Odisha Police Constable",
    title: "Written Test: Official Paper (Set A)",
    subject: "English, Reasoning, Math, GS & Odia",
    category: "pyq",
    year: "2018",
    paper: "Written Test",
    shift: "2018 Official",
    questionsCount: 35,
    durationMinutes: 120,
    marksPerQuestion: 1,
    negativeMark: 0,
    expectedCutoffPercent: 40,
    isBilingual: true
  },
  {
    id: "opc-2018-sub-eng",
    exam: "Odisha Police Constable",
    title: "General English (2018 Written Test)",
    subject: "General English",
    category: "subject",
    year: "2018",
    paper: "Written Test",
    shift: "2018 Official",
    questionsCount: 7,
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMark: 0,
    expectedCutoffPercent: 40,
    isBilingual: false
  },
  {
    id: "opc-2018-sub-reason",
    exam: "Odisha Police Constable",
    title: "Reasoning & Mental Ability (2018 Written Test)",
    subject: "Reasoning",
    category: "subject",
    year: "2018",
    paper: "Written Test",
    shift: "2018 Official",
    questionsCount: 7,
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMark: 0,
    expectedCutoffPercent: 40,
    isBilingual: false
  },
  {
    id: "opc-2018-sub-qa",
    exam: "Odisha Police Constable",
    title: "Quantitative Aptitude (2018 Written Test)",
    subject: "Quantitative Aptitude",
    category: "subject",
    year: "2018",
    paper: "Written Test",
    shift: "2018 Official",
    questionsCount: 7,
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMark: 0,
    expectedCutoffPercent: 40,
    isBilingual: false
  },
  {
    id: "opc-2018-sub-gs",
    exam: "Odisha Police Constable",
    title: "General Studies & Odisha GK (2018 Written Test)",
    subject: "General Studies",
    category: "subject",
    year: "2018",
    paper: "Written Test",
    shift: "2018 Official",
    questionsCount: 7,
    durationMinutes: 8,
    marksPerQuestion: 1,
    negativeMark: 0,
    expectedCutoffPercent: 40,
    isBilingual: false
  },
  {
    id: "opc-2018-sub-odia",
    exam: "Odisha Police Constable",
    title: "Odia Language & Grammar (2018 Written Test)",
    subject: "Odia Language",
    category: "subject",
    year: "2018",
    paper: "Written Test",
    shift: "2018 Official",
    questionsCount: 7,
    durationMinutes: 8,
    marksPerQuestion: 1,
    negativeMark: 0,
    expectedCutoffPercent: 40,
    isBilingual: true
  },
  {
    id: "opc-2023-written-official",
    exam: "Odisha Police Constable",
    title: "Written Test: Official Paper (Series A)",
    subject: "English, Math, GS, Reasoning, Computer, Situational & Odia",
    category: "pyq",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 100,
    durationMinutes: 120,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: true
  },
  {
    id: "opc-2023-sub-eng",
    exam: "Odisha Police Constable",
    title: "General English (2023 Written Test)",
    subject: "General English",
    category: "subject",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 15,
    durationMinutes: 18,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opc-2023-sub-qa",
    exam: "Odisha Police Constable",
    title: "Quantitative Aptitude (2023 Written Test)",
    subject: "Quantitative Aptitude",
    category: "subject",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 15,
    durationMinutes: 20,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opc-2023-sub-gs",
    exam: "Odisha Police Constable",
    title: "General Studies & Odisha GK (2023 Written Test)",
    subject: "General Studies",
    category: "subject",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 15,
    durationMinutes: 15,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opc-2023-sub-reason",
    exam: "Odisha Police Constable",
    title: "Reasoning & Mental Ability (2023 Written Test)",
    subject: "Reasoning",
    category: "subject",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 15,
    durationMinutes: 20,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opc-2023-sub-comp",
    exam: "Odisha Police Constable",
    title: "Basic Computer Literacy (2023 Written Test)",
    subject: "Basic Computer Literacy",
    category: "subject",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 15,
    durationMinutes: 15,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opc-2023-sub-sa",
    exam: "Odisha Police Constable",
    title: "Situational Awareness (2023 Written Test)",
    subject: "Situational Awareness",
    category: "subject",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 15,
    durationMinutes: 18,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opc-2023-sub-odia",
    exam: "Odisha Police Constable",
    title: "Odia Language & Grammar (2023 Written Test)",
    subject: "Odia Language",
    category: "subject",
    year: "2023",
    paper: "Written Test",
    shift: "26 Feb 2023 Official",
    questionsCount: 10,
    durationMinutes: 14,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: true
  },
  {
    id: "opsi-2016-prelim-official",
    exam: "Odisha Police SI",
    title: "Preliminary Exam: General Awareness, Math, Reasoning & English (Set 2)",
    subject: "General Studies, Math, Reasoning & English",
    category: "pyq",
    year: "2016",
    paper: "Prelim Paper",
    shift: "08 Sept 2019 Official",
    questionsCount: 100,
    durationMinutes: 60,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 66,
    isBilingual: false
  },
  {
    id: "opsi-2016-sub-gs",
    exam: "Odisha Police SI",
    title: "General Studies & Current Affairs (2016 Prelim)",
    subject: "General Studies",
    category: "subject",
    year: "2016",
    paper: "Prelim Paper",
    shift: "08 Sept 2019 Official",
    questionsCount: 64,
    durationMinutes: 40,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 65,
    isBilingual: false
  },
  {
    id: "opsi-2016-sub-qa",
    exam: "Odisha Police SI",
    title: "Quantitative Aptitude & Math (2016 Prelim)",
    subject: "Quantitative Aptitude",
    category: "subject",
    year: "2016",
    paper: "Prelim Paper",
    shift: "08 Sept 2019 Official",
    questionsCount: 13,
    durationMinutes: 15,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opsi-2016-sub-reason",
    exam: "Odisha Police SI",
    title: "Logical Reasoning & Mental Ability (2016 Prelim)",
    subject: "Reasoning",
    category: "subject",
    year: "2016",
    paper: "Prelim Paper",
    shift: "08 Sept 2019 Official",
    questionsCount: 12,
    durationMinutes: 12,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 72,
    isBilingual: false
  },
  {
    id: "opsi-2016-sub-eng",
    exam: "Odisha Police SI",
    title: "English Language & Grammar (2016 Prelim)",
    subject: "English",
    category: "subject",
    year: "2016",
    paper: "Prelim Paper",
    shift: "08 Sept 2019 Official",
    questionsCount: 11,
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opsi-2017-prelim-official",
    exam: "Odisha Police SI",
    title: "Preliminary Exam: General Awareness, Math, Reasoning & English (Set A)",
    subject: "General Studies, Math, Reasoning & English",
    category: "pyq",
    year: "2017",
    paper: "Prelim Paper",
    shift: "CPSE 2017 Official",
    questionsCount: 100,
    durationMinutes: 60,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 65,
    isBilingual: false
  },
  {
    id: "opsi-2017-sub-gs",
    exam: "Odisha Police SI",
    title: "General Studies & Current Affairs (2017 Prelim)",
    subject: "General Studies",
    category: "subject",
    year: "2017",
    paper: "Prelim Paper",
    shift: "CPSE 2017 Official",
    questionsCount: 65,
    durationMinutes: 40,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 64,
    isBilingual: false
  },
  {
    id: "opsi-2017-sub-qa",
    exam: "Odisha Police SI",
    title: "Quantitative Aptitude & Math (2017 Prelim)",
    subject: "Quantitative Aptitude",
    category: "subject",
    year: "2017",
    paper: "Prelim Paper",
    shift: "CPSE 2017 Official",
    questionsCount: 18,
    durationMinutes: 15,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 68,
    isBilingual: false
  },
  {
    id: "opsi-2017-sub-eng",
    exam: "Odisha Police SI",
    title: "English Language & Grammar (2017 Prelim)",
    subject: "English",
    category: "subject",
    year: "2017",
    paper: "Prelim Paper",
    shift: "CPSE 2017 Official",
    questionsCount: 10,
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opsi-2017-sub-reason",
    exam: "Odisha Police SI",
    title: "Logical Reasoning & Mental Ability (2017 Prelim)",
    subject: "Reasoning",
    category: "subject",
    year: "2017",
    paper: "Prelim Paper",
    shift: "CPSE 2017 Official",
    questionsCount: 7,
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 72,
    isBilingual: false
  },
  {
    id: "opsi-2019-p2-official",
    exam: "Odisha Police SI",
    title: "Paper 2: General Studies (Set B)",
    subject: "General Studies, Reasoning, Math & Computer",
    category: "pyq",
    year: "2019",
    paper: "Paper 2",
    shift: "30 Oct 2022 Official",
    questionsCount: 200,
    durationMinutes: 180,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 64,
    isBilingual: false
  },
  {
    id: "opsi-2019-sub-gs",
    exam: "Odisha Police SI",
    title: "General Studies & GK (2019 Paper 2)",
    subject: "General Studies",
    category: "subject",
    year: "2019",
    paper: "Paper 2",
    shift: "30 Oct 2022 Official",
    questionsCount: 100,
    durationMinutes: 90,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 62,
    isBilingual: false
  },
  {
    id: "opsi-2019-sub-reason",
    exam: "Odisha Police SI",
    title: "Logical Reasoning & Mental Ability (2019 Paper 2)",
    subject: "Reasoning",
    category: "subject",
    year: "2019",
    paper: "Paper 2",
    shift: "30 Oct 2022 Official",
    questionsCount: 33,
    durationMinutes: 35,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 68,
    isBilingual: false
  },
  {
    id: "opsi-2019-sub-qa",
    exam: "Odisha Police SI",
    title: "Quantitative Aptitude & Math (2019 Paper 2)",
    subject: "Quantitative Aptitude",
    category: "subject",
    year: "2019",
    paper: "Paper 2",
    shift: "30 Oct 2022 Official",
    questionsCount: 46,
    durationMinutes: 50,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 60,
    isBilingual: false
  },
  {
    id: "opsi-2019-sub-comp",
    exam: "Odisha Police SI",
    title: "Basic Computer Literacy (2019 Paper 2)",
    subject: "Basic Computer Literacy",
    category: "subject",
    year: "2019",
    paper: "Paper 2",
    shift: "30 Oct 2022 Official",
    questionsCount: 21,
    durationMinutes: 20,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 72,
    isBilingual: false
  },
  {
    id: "opsi-2019-p1-official",
    exam: "Odisha Police SI",
    title: "Paper 1: Odia & English (Set B)",
    subject: "Odia Language and English",
    category: "pyq",
    year: "2019",
    paper: "Paper 1",
    shift: "30 Oct 2022 Official",
    questionsCount: 100,
    durationMinutes: 90,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 68,
    isBilingual: false
  },
  {
    id: "opsi-2019-sub-odia",
    exam: "Odisha Police SI",
    title: "Odia Language & Grammar (2019 Paper 1)",
    subject: "Odia Language",
    category: "subject",
    year: "2019",
    paper: "Paper 1",
    shift: "30 Oct 2022 Official",
    questionsCount: 50,
    durationMinutes: 120,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 70,
    isBilingual: false
  },
  {
    id: "opsi-2019-sub-eng",
    exam: "Odisha Police SI",
    title: "English Language & Comprehension (2019 Paper 1)",
    subject: "English",
    category: "subject",
    year: "2019",
    paper: "Paper 1",
    shift: "30 Oct 2022 Official",
    questionsCount: 50,
    durationMinutes: 120,
    marksPerQuestion: 1,
    negativeMark: 0.25,
    expectedCutoffPercent: 66,
    isBilingual: false
  },
  { 

    id: "opsi-2023-p1-official", 

    exam: "Odisha Police SI", 

    title: "Paper 1: English & Odia", 

    subject: "General English and Odia Language", 

    category: "pyq", 

    year: "2023", 

    paper: "Paper 1", 

    shift: "Morning Session", 

    questionsCount: 100, 

    durationMinutes: 90,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 68,

    isBilingual: false

  },

  { 

    id: "opsi-2023-p2-official", 

    exam: "Odisha Police SI", 

    title: "Paper 2: General Studies", 

    subject: "General Studies and Mental Ability", 

    category: "pyq", 

    year: "2023", 

    paper: "Paper 2", 

    shift: "Afternoon Session", 

    questionsCount: 200, 

    durationMinutes: 180,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 64,

    isBilingual: true

  },

  // 2019 PAPERS (HELD ON 30 OCT 2022)

  

  

  

  // 2018 PAPERS (EXAM HELD ON 06 JULY 2022)

  

  

  // 2018 PAPERS (EXAM HELD ON 02 JULY 2022)

  

  

  // SUBJECT MODULES

  {

    id: "opsi-sub-ga-1",

    exam: "Odisha Police SI",

    title: "General Awareness & Odisha Special Module",

    subject: "General Awareness",

    category: "subject",

    year: "2023",

    paper: "Subject Test",

    shift: "Core Module",

    questionsCount: 60,

    durationMinutes: 60,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 65,

    isBilingual: true

  },

  {

    id: "opsi-sub-rs-1",

    exam: "Odisha Police SI",

    title: "Logical Reasoning & Mental Ability Module",

    subject: "Reasoning",

    category: "subject",

    year: "2023",

    paper: "Subject Test",

    shift: "Core Module",

    questionsCount: 50,

    durationMinutes: 50,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 70,

    isBilingual: true

  },

  {

    id: "opsi-sub-qa-1",

    exam: "Odisha Police SI",

    title: "Quantitative Aptitude & Math Module",

    subject: "Mathematics",

    category: "subject",

    year: "2023",

    paper: "Subject Test",

    shift: "Core Module",

    questionsCount: 50,

    durationMinutes: 60,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 65,

    isBilingual: true

  },

  {

    id: "opsi-sub-lang-1",

    exam: "Odisha Police SI",

    title: "English & Odia Language Comprehensive Module",

    subject: "Language Core",

    category: "subject",

    year: "2023",

    paper: "Subject Test",

    shift: "Core Module",

    questionsCount: 50,

    durationMinutes: 50,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 70,

    isBilingual: false

  },

  // TOPIC DRILLS

  {

    id: "opsi-top-polity",

    exam: "Odisha Police SI",

    title: "Indian Constitution & Polity Drill",

    subject: "General Awareness",

    category: "topic",

    year: "2023",

    paper: "Topic Drill",

    shift: "Topic Session",

    questionsCount: 35,

    durationMinutes: 35,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 75,

    isBilingual: true

  },

  {

    id: "opsi-top-odisha",

    exam: "Odisha Police SI",

    title: "Odisha History, Geography & Culture Drill",

    subject: "General Awareness",

    category: "topic",

    year: "2023",

    paper: "Topic Drill",

    shift: "Topic Session",

    questionsCount: 40,

    durationMinutes: 40,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 70,

    isBilingual: true

  },

  {

    id: "opsi-top-reason",

    exam: "Odisha Police SI",

    title: "Coding-Decoding & Series Drill",

    subject: "Reasoning",

    category: "topic",

    year: "2023",

    paper: "Topic Drill",

    shift: "Topic Session",

    questionsCount: 30,

    durationMinutes: 30,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 75,

    isBilingual: true

  },

  {

    id: "opsi-top-odia",

    exam: "Odisha Police SI",

    title: "Odia Byakarana & Yuktakkhar Drill",

    subject: "Language Core",

    category: "topic",

    year: "2023",

    paper: "Topic Drill",

    shift: "Topic Session",

    questionsCount: 35,

    durationMinutes: 35,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 75,

    isBilingual: false

  }

];

const ALL_REGISTRY_EXAMS: string[] = Array.from(
  new Set([
    ...ALL_PYQ_DATASETS.map((ds) => String(ds.examName || "").trim()).filter(Boolean),
    ...curatedCatalog.map((c) => String(c.exam || "").trim()).filter(Boolean),
  ])
).sort((a, b) => a.localeCompare(b));


/* AUTO_REGISTRY_CARDS_ENABLED */
(() => {
  const normKey = (s: string) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const existingKeys = new Set(
    curatedCatalog.map((c: any) => `${normKey(c.exam)}|${normKey(c.year)}|${normKey(c.paper)}`)
  );
  for (const ds of ALL_PYQ_DATASETS as any[]) {
    const key = `${normKey(ds.examName)}|${normKey(ds.year)}|${normKey(ds.paper)}`;
    if (existingKeys.has(key)) continue;
    // Skip if an existing card already covers this exam + year + paper (e.g. legacy long titles)
    const alreadyCovered = curatedCatalog.some((c: any) => {
      if (normKey(c.exam) !== normKey(ds.examName)) return false;
      if (normKey(c.year) !== normKey(ds.year)) return false;
      const cp = normKey(c.paper);
      const dp = normKey(ds.paper);
      return cp === dp || cp.includes(dp) || dp.includes(cp);
    });
    if (alreadyCovered) continue;

    const meta = ds.cardMeta || {};
    const qCount = Array.isArray(ds.questions) ? ds.questions.length : 0;
    const slug = `${ds.examName}-${ds.year}-${ds.paper}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    curatedCatalog.push({
      id: meta.id || `auto-${slug}`,
      exam: ds.examName,
      title: meta.title || `${ds.examName} ${ds.paper} (${ds.year})`,
      subject: meta.subject || ds.questions?.[0]?.subject || ds.paper,
      category: "pyq",
      year: String(ds.year || ""),
      paper: ds.paper,
      shift: meta.shift || "",
      questionsCount: qCount,
      durationMinutes: meta.durationMinutes ?? (qCount >= 150 ? 150 : qCount >= 100 ? 120 : 60),
      marksPerQuestion: meta.marksPerQuestion ?? 1,
      negativeMark: meta.negativeMark ?? 0.25,
      expectedCutoffPercent: meta.expectedCutoffPercent ?? 50,
      isBilingual: meta.isBilingual ?? false,
    });
    existingKeys.add(key);
  }
})();




const fallbackExtractedQuestions: Question[] = [

  // 2023 PAPERS

  {

    id: "opsi-2023-p1-q1",

    title: "Why was the narrator technically not a prisoner",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General English",

      topic: "Reading Comprehension",

      year: "2023",

      paper: "Paper 1",

      question: "Why was the narrator technically not a prisoner?",

      options: [

        "because he was a criminal",

        "because he had not committed a crime",

        "because he was not formally charged",

        "because he was a political activist"

      ],

      answerIndex: 2,

      explanation: "Technically, I was not imprisoned but merely in custody because I was not formally charged."

    }

  },

  {

    id: "opsi-2023-p2-q1",

    title: "Not true about Leprosy",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General Studies",

      topic: "General Science",

      year: "2023",

      paper: "Paper 2",

      question: "Which of the following is NOT true about the disease Leprosy?",

      question_or: "କୁଷ୍ଠ ରୋଗ ସମ୍ବନ୍ଧରେ ନିମ୍ନଲିଖିତ ମଧ୍ୟରୁ କେଉଁଟି ସତ୍ୟ ନୁହେଁ?",

      options: [

        "It is caused by a virus",

        "The disease spreads only after a long and close contact with the patient",

        "Its symptoms occur after more than one year of the entry of bacteria into the body",

        "All of the above"

      ],

      options_or: [

        "ଏହା ଏକ ଭୂତାଣୁ virus ଦ୍ୱାରା ହୋଇଥାଏ",

        "ରୋଗୀ ସହିତ ଦୀର୍ଘ ଦିନର ନିକଟ ସମ୍ପର୍କ ପରେ ହିଁ ଏହି ରୋଗ ବ୍ୟାପିଥାଏ",

        "ଶରୀରରେ ବ୍ୟାକ୍ଟେରିଆ ପ୍ରବେଶ କରିବାର ଏକ ବର୍ଷ ପରେ ଏହାର ଲକ୍ଷଣ ଦେଖାଯାଏ",

        "ଉପରୋକ୍ତ ସମସ୍ତ"

      ],

      answerIndex: 0,

      explanation: "Leprosy is caused by Mycobacterium leprae, which is a bacterium, not a virus."

    }

  },

  // 2019 PAPERS

  

  

  // 2018 PAPERS (06 JULY 2022 SHIFT 1 - PAPER 1)

  

  

  

  

  

  

  // 2018 PAPERS (06 JULY 2022 SHIFT 2 - PAPER 2)

  

  

  

  

];



function resolveCanonicalExamName(rawName: string, catalogExams: string[]): string {

  const cleaned = rawName.trim();

  if (!cleaned) return "";

  const lower = cleaned.toLowerCase();



  const exact = catalogExams.find((e) => e.toLowerCase() === lower);

  if (exact) return exact;



  if (lower.includes("police") && (lower.includes("si") || lower.includes("sub-inspector") || lower.includes("sub inspector"))) {

    return catalogExams.find((e) => e.toLowerCase() === "odisha police si") || "Odisha Police SI";

  }

  if (lower.includes("ag aso") || (lower.includes("auditor") && lower.includes("aso"))) {

    return catalogExams.find((e) => e.toLowerCase() === "opsc ag aso") || "OPSC AG ASO";
    if (lower.includes("ossc cgl")) return catalogExams.find((e) => e.toLowerCase() === "ossc cgl") || "OSSC CGL", "CUET PG";

  }

  if (lower.includes("aso") || lower.includes("assistant section officer")) {

    return catalogExams.find((e) => e.toLowerCase() === "opsc aso") || "OPSC ASO";

  }

  if (lower.includes("ocs") || lower.includes("odisha civil service")) {

    return catalogExams.find((e) => e.toLowerCase() === "opsc ocs") || "OPSC OCS";

  }

  if (lower.includes("aee") && lower.includes("civil")) {

    return catalogExams.find((e) => e.toLowerCase().includes("aee")) || "OPSC AEE Civil";

  }

  if (lower.includes("cpse") || lower.includes("combined police")) {

    return catalogExams.find((e) => e.toLowerCase().includes("cpse")) || "OUSSSC CPSE";

  }



  const partial = catalogExams.find(

    (e) => e.toLowerCase().includes(lower) || lower.includes(e.toLowerCase())

  );

  return partial || cleaned;

}



function PyqPage({ defaultExam, allowedExams }: { defaultExam?: string; allowedExams?: string[] } = {}) {

  return (

    <Suspense fallback={<div className="min-h-screen bg-background px-6 py-16 text-center text-text-secondary"><p className="text-lg font-semibold text-text-primary leading-snug">Previous Year Questions (PYQ) Practice</p><p className="mt-2 text-sm text-text-secondary leading-snug">Timed practice sets, syllabus wise questions, and exam archives for competitive exam preparation.</p></div>}>

      <PyqContentInner defaultExam={defaultExam} allowedExams={allowedExams} />

    </Suspense>

  );

}



function PyqContentInner({ defaultExam, allowedExams }: { defaultExam?: string; allowedExams?: string[] } = {}) {

  const params = useSearchParams();



  const localOdishaSiQuestions: Question[] = [];



const [openDistractorIds, setOpenDistractorIds] = useState<Record<string, boolean>>({});
  const [questions, setQuestions] = useState<Question[]>([
    ...REGISTRY_QUESTIONS,
    ...fallbackExtractedQuestions.filter((item) => !(
      item.metadata.examName?.toLowerCase() === "odisha police si" &&
      ["2023", "2019", "2017", "2016"].includes(item.metadata.year || "") &&
      ["paper 1", "paper 2", "prelim paper"].includes(item.metadata.paper?.toLowerCase() || "")
    ))
  ]);

  useEffect(() => {
    let active = true;
    return () => {
      active = false;
    };
  }, []);

  const mergedCatalog = useMemo<PaperCard[]>(() => {
    const existingKeys = new Set(
      curatedCatalog
        .filter((item) => item.category === "pyq")
        .map((item) => `${item.exam.trim().toLowerCase()}::${item.year.trim()}::${item.paper.trim().toLowerCase()}`)
    );

    const groups = new Map<
      string,
      { exam: string; year: string; paper: string; count: number; subjects: Set<string>; bilingual: boolean }
    >();

    for (const q of questions) {
      const exam = String(q.metadata?.examName || "").trim();
      const year = String(q.metadata?.year || "").trim();
      const paper = String(q.metadata?.paper || "").trim();
      if (!exam || !year || !paper) continue;

      const key = `${exam.toLowerCase()}::${year}::${paper.toLowerCase()}`;
      if (existingKeys.has(key)) continue;

      const cur = groups.get(key) || {
        exam,
        year,
        paper,
        count: 0,
        subjects: new Set<string>(),
        bilingual: false,
      };
      cur.count += 1;
      if (q.metadata?.subject) cur.subjects.add(String(q.metadata.subject));
      if (q.metadata?.question_or) cur.bilingual = true;
      groups.set(key, cur);
    }

    const autoCards: PaperCard[] = Array.from(groups.entries()).map(([key, g], idx) => {
      const subjList = Array.from(g.subjects);
      return {
        id: `auto-${idx}-${key.replace(/[^a-z0-9]+/g, "-")}`,
        exam: g.exam,
        title: `${g.exam} ${g.year}: ${g.paper}`,
        subject: subjList.length > 1 ? "All Subjects (Full Paper)" : subjList[0] || "General Studies",
        category: "pyq",
        year: g.year,
        paper: g.paper,
        shift: "",
        questionsCount: g.count,
        durationMinutes: Math.max(30, Math.round(g.count * 0.9)),
        marksPerQuestion: 1,
        negativeMark: 0.25,
        expectedCutoffPercent: 65,
        isBilingual: g.bilingual,
      };
    });

    return [...autoCards, ...curatedCatalog];
  }, [questions]);

  const catalogExamNames = useMemo<string[]>(
    () =>
      Array.from(
        new Set([
          "OPSC OCS",
          ...mergedCatalog.map((item) => item.exam),
        ])
      ),
    [mergedCatalog]
  );



  const availableExams = useMemo<string[]>(() => {
    if (!allowedExams || allowedExams.length === 0) return catalogExamNames;
    const mapped = allowedExams
      .map((rawName) => resolveCanonicalExamName(rawName, catalogExamNames))
      .filter(Boolean);
    return Array.from(new Set([...mapped, ...catalogExamNames]));
  }, [allowedExams, catalogExamNames]);



  const initialResolvedExam = useMemo(() => {

    const rawInitial = (defaultExam || params.get("exam") || "").trim();

    if (!rawInitial) return "";
    const resolved = resolveCanonicalExamName(rawInitial, catalogExamNames);
    if (allowedExams && allowedExams.length > 0) {
      return availableExams.find((e) => e.toLowerCase() === resolved.toLowerCase()) || "";
    }
    return resolved;

  }, [defaultExam, params, catalogExamNames, allowedExams, availableExams]);



  const [selectedExam, setSelectedExam] = useState<string>(initialResolvedExam);



  useEffect(() => {

    setSelectedExam(initialResolvedExam);

  }, [initialResolvedExam]);

  const [examSearch, setExamSearch] = useState("");
  const [workspaceMode, setWorkspaceMode] = useState<"explorer" | "papers">("explorer");

  const [examDropdownOpen, setExamDropdownOpen] = useState(false);



  const [activeTab, setActiveTab] = useState<"pyq" | "subject" | "topic">("pyq");

  const [selectedYear, setSelectedYear] = useState<string>("All");

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams();
    if (selectedExam && selectedExam !== "All") qs.set("exam", selectedExam);
    if (selectedYear && selectedYear !== "All") qs.set("year", selectedYear);
    if (!qs.toString()) return;
    void fetch(`/api/pyqs?${qs.toString()}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.success || !Array.isArray(data.records) || data.records.length === 0) return;
        setQuestions((prev) => {
          const seen = new Set(prev.map((q) => String(q.id)));
          const merged = [...prev];
          for (const rec of data.records) {
            if (rec?.id && rec?.metadata?.question && !seen.has(String(rec.id))) {
              seen.add(String(rec.id));
              merged.push({
                id: String(rec.id),
                title: rec.title || rec.metadata.question,
                metadata: rec.metadata,
              } as Question);
            }
          }
          return merged;
        });
      })
      .catch(() => {});
    return () => { active = false; };
  }, [selectedExam, selectedYear]);

  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>("All");



  const [mode, setMode] = useState<"catalog" | "instructions" | "cbt" | "tutor" | "result">("catalog");

  const [activePaper, setActivePaper] = useState<PaperCard | null>(null);

  const [targetPracticeType, setTargetPracticeType] = useState<"cbt" | "tutor">("cbt");

  const [instructionsAccepted, setInstructionsAccepted] = useState(false);



  const [examLanguage, setExamLanguage] = useState<"en" | "or">("en");

  const [questionLang, setQuestionLang] = useState<Record<string, "en" | "or">>({});

  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  const [solutionPage, setSolutionPage] = useState(1);

  const SOLUTIONS_PER_PAGE = 10;

  const [syncStatus, setSyncStatus] = useState<"idle" | "saving" | "synced">("idle");



  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});

  const activeQRef = useRef<string>("");



  const [answers, setAnswers] = useState<Record<string, number>>({});

  const [review, setReview] = useState<string[]>([]);

  const [current, setCurrent] = useState(0);

  const [seconds, setSeconds] = useState(0);

  const [isPaused, setIsPaused] = useState(false);

  const [submitted, setSubmitted] = useState(false);



  const [attemptsCount, setAttemptsCount] = useState<number>(1);



  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const [activeToolView, setActiveToolView] = useState<"catalog" | "bookmarks-page" | "heatmap-page" | "smart-quiz-hub" | "admin-reports">("catalog");

  const [solutionFilter, setSolutionFilter] = useState<"all" | "correct" | "incorrect" | "skipped">("all");



  const [mistakesHistory, setMistakesHistory] = useState<MistakeRecord[]>([]);



  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportTargetQuestion, setReportTargetQuestion] = useState<any>(null);

  const [selectedIssueType, setSelectedIssueType] = useState("Wrong Answer Key");

    const [reportIssueType, setReportIssueType] = useState("Wrong Answer Key");
  const [reportComment, setReportComment] = useState("");

  const [reportsList, setReportsList] = useState<QuestionReport[]>([]);

  const [reportSuccessToast, setReportSuccessToast] = useState(false);

  const [mistakesNotice, setMistakesNotice] = useState("");



  const [pendingTest, setPendingTest] = useState<{

    paperId: string;

    paperTitle: string;

    exam: string;

    savedAnswers: Record<string, number>;

    savedSeconds: number;

    savedCurrent: number;

    savedReview: string[];

    savedQuestionTimes: Record<string, number>;

    dateStr: string;

  } | null>(null);



  useEffect(() => {

    if (mode === "cbt" || mode === "tutor") {

      document.body.style.overflow = "hidden";

      document.documentElement.style.overflow = "hidden";

    } else {

      document.body.style.overflow = "";

      document.documentElement.style.overflow = "";

    }

    return () => {

      document.body.style.overflow = "";

      document.documentElement.style.overflow = "";

    };

  }, [mode]);



  useEffect(() => {

    let active = true;

    try {

    try {

      const uploadedRaw = localStorage.getItem("sarjom_uploaded_pyqs");

      if (uploadedRaw) {

        const uploadedCards = JSON.parse(uploadedRaw);

        if (Array.isArray(uploadedCards) && uploadedCards.length > 0) {

          const mappedUploaded: Question[] = uploadedCards

            .filter((c: any) => c?.metadata?.question)

            .map((c: any, idx: number) => ({

              id: String(c.id || `uploaded-pyq-${idx}`),

              title: String(c.title || c.metadata.question),

              metadata: {

                examName: c.metadata.examName || c.exam || "General",

                subject: c.metadata.subject || c.subject || "General",

                topic: c.metadata.topic || "Uploaded PYQ",

                year: c.metadata.year || "2026",

                paper: c.metadata.paper || "Practice Set",

                question: String(c.metadata.question),

                question_or: c.metadata.question_or,

                options: Array.isArray(c.metadata.options) ? c.metadata.options : [],

                options_or: Array.isArray(c.metadata.options_or) ? c.metadata.options_or : undefined,

                answerIndex: Number(c.metadata.answerIndex ?? 0),

                explanation: c.metadata.explanation,

              },

            }));

          if (mappedUploaded.length > 0) {

            setQuestions((prev) => {

              const map = new Map(prev.map((item) => [item.id, item]));

              mappedUploaded.forEach((item) => map.set(item.id, item));

              return Array.from(map.values());

            });

          }

        }

      }

    } catch {}

      const savedBm = localStorage.getItem("sarjom_my_bookmarks");

      if (savedBm) setBookmarkedIds(JSON.parse(savedBm));



      const savedTest = localStorage.getItem("sarjom_incomplete_test");

      if (savedTest) setPendingTest(JSON.parse(savedTest));



      const savedMistakes = localStorage.getItem("sarjom_mistakes_history");

      if (savedMistakes) setMistakesHistory(JSON.parse(savedMistakes));

      supabase.auth.getUser().then(({ data }) => {
        if (!data?.user && !localStorage.getItem("sarjom_mistakes_history")) {
          setMistakesHistory([]);
        }
      }).catch(() => {});



      const savedReps = localStorage.getItem("sarjom_admin_reports");

      if (savedReps) setReportsList(JSON.parse(savedReps));

    } catch {}



    void supabase.auth.getUser().then(({ data }) => {

      if (!active || !data?.user?.user_metadata) return;

      const meta = data.user.user_metadata as Record<string, any>;

      if (meta.sarjom_test_state && !localStorage.getItem("sarjom_incomplete_test")) {

        setPendingTest(meta.sarjom_test_state);

        try {

          localStorage.setItem("sarjom_incomplete_test", JSON.stringify(meta.sarjom_test_state));

        } catch {}

      }

      if (Array.isArray(meta.sarjom_bookmarks) && meta.sarjom_bookmarks.length > 0) {
        setBookmarkedIds((prev) => {
          const mergedBm = Array.from(new Set([...prev, ...(meta.sarjom_bookmarks as string[])]));
          try {
            localStorage.setItem("sarjom_my_bookmarks", JSON.stringify(mergedBm));
          } catch {}
          return mergedBm;
        });
      }

      if (Array.isArray(meta.sarjom_mistakes_history) && meta.sarjom_mistakes_history.length > 0) {

        setMistakesHistory((prev) => {

          const map = new Map(prev.map((m) => [m.questionId, m]));

          meta.sarjom_mistakes_history.forEach((m: MistakeRecord) => map.set(m.questionId, m));

          const merged = Array.from(map.values());

          try {

            localStorage.setItem("sarjom_mistakes_history", JSON.stringify(merged));

          } catch {}

          return merged;

        });

      }

    });



    return () => {

      active = false;

    };

  }, []);



  // sarjom_bookmarks_hydrate_effect
  useEffect(() => {
    if (activeToolView !== "bookmarks-page" || bookmarkedIds.length === 0) return;
    const existingIds = new Set(questions.map((q) => String(q.id)));
    const missingIds = Array.from(new Set(bookmarkedIds.map((id) => String(id).trim()).filter((id) => id && !existingIds.has(id))));
    if (missingIds.length === 0) return;

    let active = true;
    void fetch("/api/pyqs/by-ids", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({ ids: missingIds }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.success || !Array.isArray(data.records) || data.records.length === 0) return;
        const wanted = new Set(bookmarkedIds.map((id) => String(id)));
        setQuestions((prev) => {
          const seen = new Set(prev.map((q) => String(q.id)));
          const merged = [...prev];
          for (const rec of data.records) {
            const recId = String(rec?.id || "");
            if (recId && wanted.has(recId) && rec?.metadata?.question && !seen.has(recId)) {
              seen.add(recId);
              merged.push({
                id: recId,
                title: rec.title || rec.metadata.question,
                metadata: rec.metadata,
              } as Question);
            }
          }
          return merged;
        });
      })
      .catch(() => {});

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeToolView, bookmarkedIds]);
  function toggleBookmark(questionId: string) {

    setBookmarkedIds((prev) => {

      const updated = prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId];

      try {

        localStorage.setItem("sarjom_my_bookmarks", JSON.stringify(updated));

      } catch {}

      return updated;

    });

  }



  function handleReportSubmit() {
    const targetQ = reportTargetQuestion || q;
    if (!targetQ || !activePaper) return;

    const newReport: QuestionReport = {

      id: `rep-${Date.now()}`,

      questionId: targetQ.id,

      questionText: targetQ.metadata?.question || "",

      examName: activePaper.exam,

      paperTitle: activePaper.title,

      subject: targetQ.metadata?.subject || "General",
      topic: targetQ.metadata?.topic || "Core",

      issueType: selectedIssueType,

      comment: reportComment.trim(),

      timestamp: new Date().toLocaleString("en-IN")

    };



    const updated = [newReport, ...reportsList];

    setReportsList(updated);

    try {

      localStorage.setItem("sarjom_admin_reports", JSON.stringify(updated)); void fetch("/api/reports", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newReport) }).catch(() => {});

    } catch {}



    setReportModalOpen(false);
    setReportTargetQuestion(null);

    setReportComment("");

    setReportSuccessToast(true);

    setTimeout(() => setReportSuccessToast(false), 3000);

  }



  useEffect(() => {

    let active = true;

    getContent("pyq")

      .then((response) => {

        const records = Array.isArray(response.records) ? response.records : [];

        if (active && records.length > 0) {

          const parsed = records.map((r: any) => ({

            id: r.id,

            title: r.title || r.metadata?.question,

            metadata: r.metadata

          })).filter((q: any) => q.metadata?.question);

          if (parsed.length > 0) {

            setQuestions((prev) => {

              const byId = new Map(prev.map((item) => [item.id, item]));

              parsed.forEach((item: Question) => byId.set(item.id, item));

              return Array.from(byId.values());

            });

          }

        }

      })

      .catch(() => {})

      .finally(() => {});



    return () => { active = false; };

  }, []);



  useEffect(() => {

    if ((mode === "cbt" || mode === "tutor") && activePaper && !submitted) {

      const payload = {

        paperId: activePaper.id,

        paperTitle: activePaper.title,

        exam: activePaper.exam,

        savedAnswers: answers,

        savedSeconds: seconds,

        savedCurrent: current,

        savedReview: review,

        savedQuestionTimes: questionTimes,

        dateStr: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })

      };

      try {

        localStorage.setItem("sarjom_incomplete_test", JSON.stringify(payload));

      } catch {}



      const syncTimer = window.setTimeout(async () => {

        try {

          const { data } = await supabase.auth.getSession();

          if (!data.session) return;

          setSyncStatus("saving");

          await supabase.auth.updateUser({

            data: { sarjom_test_state: payload }

          });

          setSyncStatus("synced");

        } catch {

          setSyncStatus("idle");

        }

      }, 4000);



      return () => window.clearTimeout(syncTimer);

    }

  }, [answers, seconds, current, review, mode, activePaper, submitted, questionTimes]);



  useEffect(() => {

    if (mode !== "cbt" || submitted || isPaused) return;

    const timer = window.setInterval(() => {

      setSeconds((s) => {

        if (s <= 1) {

          window.clearInterval(timer);

          submitAttempt(false);

          return 0;

        }

        return s - 1;

      });



      if (activeQRef.current) {

        setQuestionTimes((prev) => ({

          ...prev,

          [activeQRef.current]: (prev[activeQRef.current] || 0) + 1

        }));

      }

    }, 1000);

    return () => window.clearInterval(timer);

  }, [mode, submitted, isPaused]);



  const currentExamCatalog = useMemo(() => {

    return mergedCatalog
      .filter((item) => !selectedExam || item.exam.toLowerCase() === selectedExam.toLowerCase())
      .sort((a, b) => {
        const aTop = /paper i|general paper/i.test(`${a.paper} ${a.title}`) ? 0 : 1;
        const bTop = /paper i|general paper/i.test(`${b.paper} ${b.title}`) ? 0 : 1;
        return aTop - bTop;
      });

  }, [mergedCatalog, selectedExam]);



  const counts = useMemo(() => {

    return {

      pyq: currentExamCatalog.filter((x) => x.category === "pyq").length,

      subject: currentExamCatalog.filter((x) => x.category === "subject").length,

      topic: currentExamCatalog.filter((x) => x.category === "topic").length,

    };

  }, [currentExamCatalog]);



  const displayCards = useMemo(() => {

    return currentExamCatalog.filter((item) => {
      if (item.category !== activeTab) return false;
      if (activeTab === "pyq" && selectedYear !== "All" && String(item.year) !== String(selectedYear)) return false;
      if (selectedSubjectFilter !== "All") {
        const hay = `${item.subject || ""} ${item.paper || ""} ${item.title || ""}`.toLowerCase();
        const sub = selectedSubjectFilter.toLowerCase();
        if (sub === "paper i") {
          if (!/paper\s*(i|1)\b|general paper/i.test(hay)) return false;
        } else if (!hay.includes(sub)) {
          return false;
        }
      }
      return true;
    });
  }, [currentExamCatalog, activeTab, selectedYear, selectedSubjectFilter]);

  const availableExamYears = useMemo<string[]>(() => {
    const years = Array.from(
      new Set(
        currentExamCatalog
          .filter((item: any) => item.category === activeTab)
          .map((item: any) => String(item.year || "").trim())
          .filter((y: string) => /^\d{4}$/.test(y))
      )
    ).sort((a: string, b: string) => Number(b) - Number(a));
    return ["All", ...years];
  }, [currentExamCatalog, activeTab]);

  const availableExamSubjects = useMemo<string[]>(() => {
    if (selectedExam.toLowerCase() === "ugc net") {
      const extra = new Set<string>();
      for (const item of currentExamCatalog as any[]) {
        const hay = `${item.paper || ""} ${item.title || ""} ${item.subject || ""}`;
        for (const s of [
          "History",
          "Political Science",
          "Sociology",
          "Geography",
          "Commerce",
          "English",
          "Psychology",
          "Education",
          "Philosophy",
          "Law",
          "Computer Science",
        ]) {
          if (new RegExp(`\\b${s}\\b`, "i").test(hay)) extra.add(s);
        }
      }
      return ["All", "Paper I", "Economics", ...Array.from(extra).sort((a, b) => a.localeCompare(b))];
    }
    const found = new Set<string>();
    for (const item of currentExamCatalog as any[]) {
      if (item.subject && !/^all subjects/i.test(String(item.subject).trim())) {
        found.add(String(item.subject).trim());
      }
    }
    return ["All", ...Array.from(found).sort((a, b) => a.localeCompare(b))];
  }, [currentExamCatalog, selectedExam]);

  const activeQuestions = useMemo<typeof questions>(() => {
    if (!activePaper) return questions;

    const norm = (s?: string) => (s || "").toLowerCase().trim();
    const pExam = norm(activePaper.exam);
    const pYear = norm(activePaper.year);
    const pPaper = norm(activePaper.paper);
    const pSubj = norm(activePaper.subject);
    const isAllSubj = !pSubj || pSubj.includes("all subject") || pSubj.includes("full shift");

    const matchesSubject = (qSubj: string) => {
      if (isAllSubj) return true;
      if (!qSubj) return false;
      if (pSubj.includes(qSubj) || qSubj.includes(pSubj)) return true;
      const parts = pSubj.split(/\band\b|,|&|\//).map((x) => x.trim()).filter(Boolean);
      return parts.some((part) => qSubj.includes(part) || part.includes(qSubj));
    };

    const canonPaperTokens = (s: string) => {
      const cleaned = norm(s)
        .replace(/mains([a-z]+)/g, "mains $1")
        .replace(/([a-z])(\d)/g, "$1 $2")
        .replace(/(\d)([a-z])/g, "$1 $2")
        .replace(/\b(official|complete|exam|test|prelims?|sociology)\b/g, " ")
        .replace(/\b20\d\d\b/g, " ")
        .replace(/paper[\s-]*iii\b/g, " paper3 ")
        .replace(/paper[\s-]*ii\b/g, " paper2 ")
        .replace(/paper[\s-]*i\b/g, " paper1 ")
        .replace(/paper[\s-]*([123])\b/g, " paper$1 ")
        .replace(/shift[\s-]*([123])\b/g, " shift$1 ")
        .replace(/\bs([123])\b/g, " shift$1 ")
        .replace(/\bmathematics\b/g, " math ")
        .replace(/\b(general\s+studies|general\s+awareness|gs|gk)\b/g, " gs ")
        .replace(/\b(odia\s*&\s*english|odiaeng|language)\b/g, " lang ")
        .replace(/\bcomputer(\s+skill)?\b/g, " comp ")
        .replace(/\b(january|jan)\b/g, " jan ")
        .replace(/\b(february|feb)\b/g, " feb ")
        .replace(/\b(march|mar)\b/g, " mar ")
        .replace(/\b(april|apr)\b/g, " apr ")
        .replace(/\b(june|jun)\b/g, " jun ")
        .replace(/\b(july|jul)\b/g, " jul ")
        .replace(/\b(august|aug)\b/g, " aug ")
        .replace(/\b(september|sep|sept)\b/g, " sep ")
        .replace(/\b(october|oct)\b/g, " oct ")
        .replace(/\b(november|nov)\b/g, " nov ")
        .replace(/\b(december|dec)\b/g, " dec ")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
      return [...new Set(cleaned.split(/\s+/).filter(Boolean).map((t) => (/^\d+$/.test(t) ? String(Number(t)) : t)))];
    };
    const pPaperToks = canonPaperTokens(pPaper);
    const isMonthTok = (t: string) => /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)$/.test(t);
    const isDateOrShift = (t: string) => /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|shift[123]|paper[123]|\d+)$/.test(t);
    const matchesPaper = (qPaper: string) => {
      if (!pPaper) return true;
      if (!qPaper) return false;
      if (qPaper === pPaper) return true;
      const qToks = canonPaperTokens(qPaper);
      if (pPaperToks.length === 0 || qToks.length === 0) {
        return qPaper.includes(pPaper) || pPaper.includes(qPaper);
      }
      const pSet = new Set(pPaperToks);
      const qSet = new Set(qToks);
      // OSSSC RI 2021 Complete Paper-I (GK+Math) & Paper-II (English+Computer+Odia)
      if (pExam === "osssc ri" && pYear === "2021") {
        if (pSet.size === 1 && pSet.has("paper1")) return qSet.has("gs") || qSet.has("math");
        if (pSet.size === 1 && pSet.has("paper2")) return qSet.has("english") || qSet.has("comp") || qSet.has("odia");
      }
      // Prevent generic "Shift 1"/"Shift 2" from leaking into dated shift cards (e.g., OSSC CGL 2022 19 Oct Shift 1)
      if ([...pSet].some(isMonthTok) && qSet.size === 1 && /^shift[123]$/.test([...qSet][0]) && /^shift[\s-]*[123]$/.test(norm(qPaper))) {
        return false;
      }
      if (pSet.size === qSet.size && [...pSet].every((t) => qSet.has(t))) return true;
      if ([...qSet].every((t) => pSet.has(t))) return true;
      if ([...pSet].every((t) => qSet.has(t))) {
        const extraSensitive = [...qSet].filter((t) => !pSet.has(t) && isDateOrShift(t));
        if (extraSensitive.length === 0) return true;
      }
      return false;
    };

    const matchesExam = (qExam: string) => {
      if (!pExam) return true;
      if (!qExam) return false;
      return qExam === pExam || qExam.includes(pExam) || pExam.includes(qExam);
    };

    // 1. Strict match: exam + year + paper + subject
    let pool = questions.filter((item) => {
      const m = item.metadata || {};
      const qExam = norm(m.examName);
      const qYear = norm(m.year);
      const qPaper = norm(m.paper);
      const qSubj = norm(m.subject);
      return (
        matchesExam(qExam) &&
        (!pYear || qYear === pYear) &&
        matchesPaper(qPaper) &&
        matchesSubject(qSubj)
      );
    });

    // 1b. Fallback for full-paper PYQ cards: exam + year + paper (ignore broad subject label)
    if (pool.length === 0 && activePaper.category === "pyq" && pYear) {
      pool = questions.filter((item) => {
        const m = item.metadata || {};
        const qExam = norm(m.examName);
        const qYear = norm(m.year);
        const qPaper = norm(m.paper);
        return (
          matchesExam(qExam) &&
          qYear === pYear &&
          matchesPaper(qPaper)
        );
      });
    }
    const isStrictPyq = activePaper.category === "pyq";
    // 2. Fallback disabled for PYQ cards to prevent cross-paper leakage
    if (!isStrictPyq) {
      // 2. Fallback: exam + subject (ignore paper/year mismatch)
      if (pool.length === 0) {
        pool = questions.filter((item) => {
          const m = item.metadata || {};
          return matchesExam(norm(m.examName)) && matchesSubject(norm(m.subject));
        });
      }
  
      // 3. Fallback: exam only
      if (pool.length === 0 && pExam) {
        pool = questions.filter((item) => matchesExam(norm(item.metadata?.examName)));
      }
  
      const isCsatCard = pSubj.includes("csat") || pPaper.includes("csat") || pPaper.includes("paper 2") || pPaper.includes("paper-2");
      const isGs1Card = pPaper.includes("paper 1") || pPaper.includes("gs paper 1") || pSubj.includes("gs");
      if (isCsatCard && pool.length > 0) {
        const strictCsat = pool.filter((item) => {
          const m = item.metadata || {};
          const tag = (norm(m.subject) + " " + norm(m.paper) + " " + norm(item.id));
          return tag.includes("csat") || tag.includes("paper 2") || tag.includes("paper-2");
        });
        if (strictCsat.length > 0) pool = strictCsat;
      } else if (isGs1Card && pool.length > 0) {
        const strictGs = pool.filter((item) => {
          const m = item.metadata || {};
          const tag = (norm(m.subject) + " " + norm(m.paper) + " " + norm(item.id));
          return !tag.includes("csat");
        });
        if (strictGs.length > 0) pool = strictGs;
      }
      }

    const isCsatCardFinal = pSubj.includes("csat") || pPaper.includes("csat") || pPaper.includes("paper 2") || pPaper.includes("paper-2");
    const finalPool = pool.length > 0 ? pool : (isStrictPyq ? [] : questions);
    if (activePaper.questionsCount > 0 && finalPool.length > activePaper.questionsCount) {
      return finalPool.slice(0, activePaper.questionsCount);
    }
    return finalPool;
  }, [questions, activePaper]);



  const q = activeQuestions[current];



  useEffect(() => {

    if (q) activeQRef.current = q.id;

  }, [q]);



  const activeQLang: "en" | "or" = q ? (questionLang[q.id] ?? examLanguage) : examLanguage;



  const options = useMemo(() => {

    if (!q) return [];

    if (activeQLang === "or" && q.metadata?.options_or && q.metadata.options_or.length > 0) {

      return q.metadata.options_or;

    }

    return q.metadata?.options || [];

  }, [q, activeQLang]);



  const activeQuestionText = useMemo(() => {

    if (!q) return "";

    if (activeQLang === "or" && q.metadata?.question_or) {

      return q.metadata.question_or;

    }

    return q.metadata?.question || "";

  }, [q, activeQLang]);



  const filteredSolutions = useMemo(() => {

    return activeQuestions

      .map((item, originalIdx) => ({ item, originalIdx }))

      .filter(({ item }) => {

        const userAns = answers[item.id];

        const isRight = userAns === item.metadata.answerIndex;

        const isSkipped = userAns === undefined;

        if (solutionFilter === "correct") return isRight;

        if (solutionFilter === "incorrect") return !isRight && !isSkipped;

        if (solutionFilter === "skipped") return isSkipped;

        return true;

      });

  }, [activeQuestions, answers, solutionFilter]);



  const totalPages = Math.max(1, Math.ceil(filteredSolutions.length / SOLUTIONS_PER_PAGE));

  const safePage = Math.min(solutionPage, totalPages);

  const pageSlice = useMemo(

    () => filteredSolutions.slice((safePage - 1) * SOLUTIONS_PER_PAGE, safePage * SOLUTIONS_PER_PAGE),

    [filteredSolutions, safePage]

  );

  const sectionBreakdown = useMemo(() => {

    const map: Record<string, { subject: string; total: number; correct: number; incorrect: number; skipped: number; timeSec: number }> = {};

    activeQuestions.forEach((item) => {

      const sub = item.metadata.subject || "General";

      if (!map[sub]) {

        map[sub] = { subject: sub, total: 0, correct: 0, incorrect: 0, skipped: 0, timeSec: 0 };

      }

      map[sub].total += 1;

      map[sub].timeSec += questionTimes[item.id] || 0;

      const ans = answers[item.id];

      if (ans === undefined) map[sub].skipped += 1;

      else if (ans === item.metadata.answerIndex) map[sub].correct += 1;

      else map[sub].incorrect += 1;

    });

    return Object.values(map);

  }, [activeQuestions, answers, questionTimes]);



  const answered = Object.keys(answers).filter((id) => activeQuestions.some((item) => item.id === id)).length;

  const correct = activeQuestions.filter((item) => answers[item.id] === item.metadata.answerIndex).length;

  const incorrect = activeQuestions.filter((item) => answers[item.id] !== undefined && answers[item.id] !== item.metadata.answerIndex).length;

  const unanswered = activeQuestions.length - answered;

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;



  const marksPerQ = activePaper?.marksPerQuestion || 1;

  const negPerQ = activePaper?.negativeMark || 0.25;

  const totalMaxMarks = activeQuestions.length * marksPerQ;

  const netScore = Math.max(0, correct * marksPerQ - incorrect * negPerQ);

  const scorePercent = totalMaxMarks > 0 ? (netScore / totalMaxMarks) * 100 : 0;

  const cutoffPercent = activePaper?.expectedCutoffPercent || 60;

  const cutoffMarks = (totalMaxMarks * (cutoffPercent / 100)).toFixed(1);



  const percentile = Math.min(99.6, Math.max(12.5, scorePercent * 1.08 + (correct > 0 ? 8 : 0))).toFixed(1);

  const totalEstimatedCandidates = 14500;

  const estimatedRank = Math.max(1, Math.round(totalEstimatedCandidates * (1 - parseFloat(percentile) / 100)));



  const mistakesGroupedByPaper = useMemo(() => {

    const groups: Record<string, { paperId: string; paperTitle: string; exam: string; count: number }> = {};

    mistakesHistory.forEach((m) => {

      if (!groups[m.paperId]) {

        groups[m.paperId] = {

          paperId: m.paperId,

          paperTitle: m.paperTitle,

          exam: m.exam,

          count: 0

        };

      }

      groups[m.paperId].count += 1;

    });

    return Object.values(groups);

  }, [mistakesHistory]);



  const heatmapMetrics = useMemo(() => {

    const qMap = new Map(questions.map((item) => [item.id, item]));

    const latestByQ = new Map<string, { isCorrect: boolean; subject: string; topic: string }>();

    Object.entries(answers).forEach(([qId, ansIdx]) => {

      const item = qMap.get(qId);

      if (!item) return;

      latestByQ.set(qId, { isCorrect: ansIdx === item.metadata.answerIndex, subject: item.metadata.subject || "General", topic: item.metadata.topic || "Core" });

    });

    mistakesHistory.forEach((m) => {

      if (!latestByQ.has(m.questionId)) {

        const item = qMap.get(m.questionId);

        latestByQ.set(m.questionId, { isCorrect: false, subject: m.subject || item?.metadata.subject || "General", topic: m.topic || item?.metadata.topic || "Core" });

      }

    });

    const topicAgg = new Map<string, { name: string; subject: string; correct: number; total: number }>();

    latestByQ.forEach((rec) => {

      const key = rec.subject + "::" + rec.topic;

      const cur = topicAgg.get(key) || { name: rec.topic, subject: rec.subject, correct: 0, total: 0 };

      cur.total += 1;

      if (rec.isCorrect) cur.correct += 1;

      topicAgg.set(key, cur);

    });

    const topicsData = Array.from(topicAgg.values()).map((d) => {

      const accuracy = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;

      const status = accuracy >= 70 ? "strong" : accuracy >= 50 ? "average" : "weak";

      return { name: d.name, subject: d.subject, accuracy, questions: d.total, status };

    });

    const totalAttempted = latestByQ.size;

    const totalCorrect = Array.from(latestByQ.values()).filter((v) => v.isCorrect).length;

    const overallAcc = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

    const strongCount = topicsData.filter((t) => t.accuracy >= 70).length;

    const avgCount = topicsData.filter((t) => t.accuracy >= 50 && t.accuracy < 70).length;

    const weakCount = topicsData.filter((t) => t.accuracy < 50).length;

    const focusTopic = topicsData.find((t) => t.status === "weak") || topicsData[0] || { name: "Attempt a test to unlock focus topic", subject: selectedExam, accuracy: 0, questions: 0, status: "weak" };

    return { overallAcc, totalAttempted, totalCorrect, strongCount, avgCount, weakCount, topicsData, focusTopic };

  }, [questions, answers, mistakesHistory, selectedExam]);



    const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  const [pendingAuthAction, setPendingAuthAction] = useState<{

    paper: PaperCard;

    type: "cbt" | "tutor";

  } | null>(null);



  useEffect(() => {

    let active = true;

    void supabase.auth.getSession().then(({ data }) => {

      if (active) setCurrentUserId(data.session?.user?.id ?? null);

    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {

      if (!active) return;

      const uid = session?.user?.id ?? null;

      setCurrentUserId(uid);

      if (uid && pendingAuthAction) {

        const nextAction = pendingAuthAction;

        setPendingAuthAction(null);

        setActivePaper(nextAction.paper);

        setMode(nextAction.type);

        setInstructionsAccepted(false);

        setInstructionsAccepted(true);

      }

    });

    return () => {

      active = false;

      sub.subscription.unsubscribe();

    };

  }, [pendingAuthAction]);



  async function requireAuthForPyq(paper: PaperCard, type: "cbt" | "tutor"): Promise<boolean> {

    const { data } = await supabase.auth.getSession();

    const uid = data.session?.user?.id ?? currentUserId;

    if (uid) return true;

    setPendingAuthAction({ paper, type });

    window.dispatchEvent(new CustomEvent("sarjom:auth-modal", { detail: "login" }));

    return false;

  }

  async   function openAuthModalForMode(paper: PaperCard, mode: "cbt" | "tutor") {

    setPendingAuthAction({ paper, type: mode });

    setInstructionsAccepted(false);

    window.dispatchEvent(new CustomEvent("sarjom:auth-modal", { detail: "login" }));

  }



  async function guardModeClick(paper: PaperCard, mode: "cbt" | "tutor"): Promise<boolean> {

    const { data } = await supabase.auth.getSession();

    const uid = data.session?.user?.id ?? currentUserId;

    if (uid) return true;

    openAuthModalForMode(paper, mode);

    return false;

  }

  async function triggerInstructions(paper: PaperCard, type: "cbt" | "tutor") {

    const ok = await guardModeClick(paper, type);

    if (!ok) return;

    const allowed = await requireAuthForPyq(paper, type);

    if (!allowed) return;

    setActivePaper(paper);

    setTargetPracticeType(type);

    setInstructionsAccepted(false);

    setExamLanguage("en");

    setMode("instructions");

  }



  async function launchExamSession() {

    const { data } = await supabase.auth.getSession();

    if (!data.session?.user?.id && !currentUserId) {

      window.dispatchEvent(new CustomEvent("sarjom:auth-modal", { detail: "login" }));

      return;

    }

    if (!instructionsAccepted || !activePaper) return;

    

    try {

      const storedAttempts = JSON.parse(localStorage.getItem("sarjom_paper_attempts") || "{}");

      const nextAttempt = (storedAttempts[activePaper.id] || 0) + 1;

      storedAttempts[activePaper.id] = nextAttempt;

      localStorage.setItem("sarjom_paper_attempts", JSON.stringify(storedAttempts));

      setAttemptsCount(nextAttempt);

    } catch {

      setAttemptsCount(1);

    }



    setAnswers({});

    setReview([]);

    setShowExplanation({});

    setQuestionTimes({});

    setCurrent(0);

    setSeconds(activePaper.durationMinutes * 60);

    setIsPaused(false);

    setSubmitted(false);

    setMode(targetPracticeType);

  }



  function enterBrowserFullscreen() {
    try {
      if (typeof document !== "undefined" && !document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      }
    } catch {}
  }

  function exitBrowserFullscreen() {
    try {
      if (typeof document !== "undefined" && document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch {}
  }

  useEffect(() => {
    if (mode !== "cbt" && mode !== "tutor") {
      exitBrowserFullscreen();
    }
  }, [mode]);

  function resumePendingTest() {

    if (!pendingTest) return;

    const target = mergedCatalog.find((c) => c.id === pendingTest.paperId) || mergedCatalog[0];

    setActivePaper(target);

    setAnswers(pendingTest.savedAnswers || {});

    setSeconds(pendingTest.savedSeconds || target.durationMinutes * 60);

    setCurrent(pendingTest.savedCurrent || 0);

    setReview(pendingTest.savedReview || []);

    setQuestionTimes(pendingTest.savedQuestionTimes || {});

    setShowExplanation({});

    setIsPaused(false);

    setSubmitted(false);

    setMode("cbt"); enterBrowserFullscreen();

  }



  function dismissPendingTest() {

    try {

      localStorage.removeItem("sarjom_incomplete_test");

    } catch {}

    setPendingTest(null);

  }



  function finalizeSubmission() {

    setSubmitModalOpen(false);

    setMobilePaletteOpen(false);

    setSolutionPage(1);

    setSubmitted(true);

    setMode("result");



    let updatedMistakesSnapshot: MistakeRecord[] | null = null;



    if (activePaper) {

      const newRecords: MistakeRecord[] = [];

      activeQuestions.forEach((item) => {

        const userChoice = answers[item.id];

        if (userChoice !== undefined && userChoice !== item.metadata.answerIndex) {

          newRecords.push({

            questionId: item.id,

            paperId: activePaper.id,

            paperTitle: activePaper.title,

            exam: activePaper.exam,

            subject: item.metadata.subject || "General",

            topic: item.metadata.topic || "Core",

            userAnswer: userChoice,

            correctAnswer: item.metadata.answerIndex,

            timestamp: new Date().toISOString().split("T")[0]

          });

        }

      });



      const masteredIds = new Set<string>();
      activeQuestions.forEach((item) => {
        const userChoice = answers[item.id];
        if (userChoice !== undefined && userChoice === item.metadata.answerIndex) {
          masteredIds.add(item.id);
        }
      });

      if (newRecords.length > 0 || masteredIds.size > 0) {

        setMistakesHistory((prev) => {

          const existing = new Set(prev.map((m) => m.questionId));

          const updated = [...prev, ...newRecords.filter((m) => !existing.has(m.questionId))];

          updatedMistakesSnapshot = updated;

          try {

            localStorage.setItem("sarjom_mistakes_history", JSON.stringify(updated));

          } catch {}

          return updated;

        });

      }

    }



    try {

      localStorage.removeItem("sarjom_incomplete_test");

    } catch {}

    setPendingTest(null);



    void supabase.auth.getSession().then(({ data }) => {

      if (!data.session) return;

      const updatePayload: Record<string, any> = { sarjom_test_state: null };

      if (updatedMistakesSnapshot) {

        updatePayload.sarjom_mistakes_history = updatedMistakesSnapshot.slice(-200);

      }

      void supabase.auth.updateUser({ data: updatePayload });

    });

  }



  function submitAttempt(requireConfirmation = true) {

    if (requireConfirmation) {

      setSubmitModalOpen(true);

      return;

    }

    finalizeSubmission();

  }



  return (

    <div className={mode === "cbt" || mode === "tutor" ? "fixed inset-0 z-[9999] h-screen w-screen overflow-hidden bg-background text-text-primary transition-colors" : "min-h-screen w-full bg-background text-text-primary transition-colors py-6 px-4 sm:px-6"}>

      <div className={mode === "cbt" || mode === "tutor" ? "h-full w-full flex flex-col" : "max-w-[1380px] mx-auto"}>

        

        {/* VIEW 1: CATALOGUE */}

        {mode === "catalog" && activeToolView === "catalog" && (

          <>

            {pendingTest && (

              <div className="mb-6 rounded-2xl border border-amber-300/80 bg-amber-50/80 p-4 text-text-primary shadow-sm dark:border-amber-400/30 dark:bg-[#0E1626] dark:text-white flex flex-wrap items-center justify-between gap-4">

                <div className="flex flex-wrap items-center gap-1.5">

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/20 text-[#78350F] dark:text-amber-300 text-base">

                    ⏳

                  </span>

                  <div>

                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">

                      Resume Incomplete Test

                    </span>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {pendingTest?.paperTitle || "Incomplete Test"}
                    </h3>

                    <p className="font-mono text-[11px] text-text-secondary mt-0.5 leading-snug">

                      {pendingTest.exam} • Attempted {Object.keys(pendingTest.savedAnswers || {}).length} Questions • {pendingTest.dateStr}

                    </p>

                  </div>

                </div>



                <div className="flex items-center gap-2.5">

                  <button

                    type="button"

                    onClick={dismissPendingTest}

                    className="rounded-xl border border-border bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-text-secondary hover:text-text-primary dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:text-white transition"

                  >

                    Discard

                  </button>

                  <button

                    type="button"

                    onClick={resumePendingTest}

                    className="rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-1.5 font-mono text-xs font-black text-slate-950 transition hover:brightness-110 shadow-md"

                  >

                    Resume Test

                  </button>

                </div>

              </div>

            )}



                                    {/* TOP 4 REVISION PILLARS */}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">

              <button

                type="button"

                data-pyq-feature="rose"

                onClick={() => setActiveToolView("bookmarks-page")}

                className="group relative overflow-hidden rounded-[18px] border border-rose-200/80 border-l-4 border-l-rose-400 bg-gradient-to-br from-[#FFE4E6]/85 via-[#FFF1F2]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(225,29,72,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#FFE4E6] hover:via-[#FFF1F2] hover:to-[#FFF8F9] hover:border-rose-300 hover:border-l-rose-500 hover:shadow-[0_14px_30px_-6px_rgba(225,29,72,0.24)] dark:border-rose-500/30 dark:border-l-rose-400 dark:from-rose-950/60 dark:via-rose-950/30 dark:to-slate-900 dark:text-slate-100 flex flex-col justify-between"

              >

                <div className="flex items-center justify-between gap-2">

                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-xl text-rose-700 shadow-xs ring-1 ring-rose-300/70 transition-transform duration-200 group-hover:scale-105 dark:bg-rose-500/20 dark:text-rose-300 dark:ring-rose-400/30">

                    🔖

                  </span>

                  <span className="rounded-full bg-white/85 border border-rose-200/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-rose-800 shadow-2xs dark:bg-rose-500/15 dark:border-rose-400/30 dark:text-rose-200">

                    {bookmarkedIds.length} Saved

                  </span>

                </div>

                <div className="mt-3.5">

                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-rose-900 transition-colors dark:text-slate-100 dark:group-hover:text-rose-300">My Bookmark</h4>

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-snug dark:text-slate-400">Your pinned tricky questions</p>

                </div>

              </button>



              <button

                type="button"

                data-pyq-feature="amber"

                onClick={() => setActiveToolView("smart-quiz-hub")}

                className="group relative overflow-hidden rounded-[18px] border border-amber-200/85 border-l-4 border-l-amber-400 bg-gradient-to-br from-[#FEF3C7]/90 via-[#FFFBEB]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(217,119,6,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#FEF3C7] hover:via-[#FFFBEB] hover:to-[#FFFDF5] hover:border-amber-300 hover:border-l-amber-500 hover:shadow-[0_14px_30px_-6px_rgba(217,119,6,0.24)] dark:border-amber-500/30 dark:border-l-amber-400 dark:from-amber-950/60 dark:via-amber-950/30 dark:to-slate-900 dark:text-slate-100 flex flex-col justify-between"

              >

                <div className="flex items-center justify-between gap-2">

                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-[#78350F] shadow-xs ring-1 ring-amber-300/75 transition-transform duration-200 group-hover:scale-105 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-400/30">

                    ⚡

                  </span>

                  <span className="rounded-full bg-white/85 border border-amber-200/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-900 shadow-2xs dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-200">

                    {mistakesHistory.length} Mistakes

                  </span>

                </div>

                <div className="mt-3.5">

                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-amber-950 transition-colors dark:text-slate-100 dark:group-hover:text-amber-300">Smart Quiz</h4>

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-snug dark:text-slate-400">Re-attempt wrong questions by paper</p>

                </div>

              </button>



              <button

                type="button"

                data-pyq-feature="violet"

                onClick={() => {

                  if (activeQuestions.length > 0) { setMistakesNotice(""); setSubmitted(true); setMode("result"); } else { setMistakesNotice("Complete a practice test first to generate your Mistakes Notebook."); }

                }}

                className="group relative overflow-hidden rounded-[18px] border border-violet-200/85 border-l-4 border-l-violet-400 bg-gradient-to-br from-[#EDE9FE]/85 via-[#F5F3FF]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(124,58,237,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#EDE9FE] hover:via-[#F5F3FF] hover:to-[#FAF8FF] hover:border-violet-300 hover:border-l-violet-500 hover:shadow-[0_14px_30px_-6px_rgba(124,58,237,0.24)] dark:border-violet-500/30 dark:border-l-violet-400 dark:from-violet-950/60 dark:via-violet-950/30 dark:to-slate-900 dark:text-slate-100 flex flex-col justify-between"

              >

                <div className="flex items-center justify-between gap-2">

                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-xl text-violet-800 shadow-xs ring-1 ring-violet-300/75 transition-transform duration-200 group-hover:scale-105 dark:bg-violet-500/20 dark:text-violet-300 dark:ring-violet-400/30">

                    📓

                  </span>

                  <span className="rounded-full bg-white/85 border border-violet-200/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-violet-900 shadow-2xs dark:bg-violet-500/15 dark:border-violet-400/30 dark:text-violet-200">

                    Notebook

                  </span>

                </div>

                <div className="mt-3.5">

                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-violet-950 transition-colors dark:text-slate-100 dark:group-hover:text-violet-300">Mistakes Notebook</h4>

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-snug dark:text-slate-400">Review wrong & skipped queries</p>

                </div>

              </button>



              <button

                type="button"

                data-pyq-feature="sky"

                onClick={() => setActiveToolView("heatmap-page")}

                className="group relative overflow-hidden rounded-[18px] border border-sky-200/85 border-l-4 border-l-sky-400 bg-gradient-to-br from-[#E0F2FE]/85 via-[#F0F9FF]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(2,132,199,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#E0F2FE] hover:via-[#F0F9FF] hover:to-[#F6FBFF] hover:border-sky-300 hover:border-l-sky-500 hover:shadow-[0_14px_30px_-6px_rgba(2,132,199,0.24)] dark:border-sky-500/30 dark:border-l-sky-400 dark:from-sky-950/60 dark:via-sky-950/30 dark:to-slate-900 dark:text-slate-100 flex flex-col justify-between"

              >

                <div className="flex items-center justify-between gap-2">

                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-xl text-sky-800 shadow-xs ring-1 ring-sky-300/75 transition-transform duration-200 group-hover:scale-105 dark:bg-sky-500/20 dark:text-sky-300 dark:ring-sky-400/30">

                    📊

                  </span>

                  <span className="rounded-full bg-white/85 border border-sky-200/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-900 shadow-2xs dark:bg-sky-500/15 dark:border-sky-400/30 dark:text-sky-200">

                    Accuracy Map

                  </span>

                </div>

                <div className="mt-3.5">

                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-950 transition-colors dark:text-slate-100 dark:group-hover:text-sky-300">Memory Heatmap</h4>

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-snug dark:text-slate-400">Strong, average & weak areas</p>

                </div>

              </button>

            </div>



            {/* WORKSPACE_MODE_SWITCH */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-2.5 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWorkspaceMode("explorer")}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                    workspaceMode === "explorer"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-background text-text-secondary border border-border hover:border-emerald-500/50 hover:text-text-primary"
                  }`}
                >
                  Smart Explorer &amp; Mini-Sets
                </button>
                <button
                  type="button"
                  onClick={() => setWorkspaceMode("papers")}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                    workspaceMode === "papers"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-background text-text-secondary border border-border hover:border-emerald-500/50 hover:text-text-primary"
                  }`}
                >
                  Full Official Papers ({counts.pyq})
                </button>
              </div>
              <span className="hidden sm:inline text-[11px] font-medium text-text-secondary pr-2">
                {workspaceMode === "explorer"
                  ? "Filter by Exam, Year, Subject, Topic & Sub-topic ? 25-Q Mini-Sets ? Trend Matrix"
                  : "Complete year-wise official papers in CBT & Tutor mode"}
              </span>
            </div>

            {workspaceMode === "explorer" && (
              <div className="mt-4">
                <PyqExplorer inline initialExam={selectedExam || "All"} bookmarkedIds={bookmarkedIds} onToggleBookmark={toggleBookmark} />
              </div>
            )}

            {workspaceMode === "papers" && (
              <div>
            {/* EXAM SELECTOR BAR */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4 text-text-primary shadow-md relative">

              <div className="flex flex-wrap items-center gap-3">

                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-400">

                  SELECT EXAM:

                </span>



                <div className="relative">

                  <button

                    type="button"

                    onClick={() => setExamDropdownOpen(!examDropdownOpen)}

                    className="flex items-center gap-3 rounded-xl border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-text-primary transition hover:border-emerald-500 dark:hover:border-amber-400"

                  >

                    <span>{selectedExam || "Select Exam"}</span>

                    <span className="text-xs text-text-secondary">▼</span>

                  </button>



                  {examDropdownOpen && (

                    <div className="absolute left-0 top-full z-[9999] mt-2 w-72 sm:w-80 rounded-xl border border-border bg-surface p-2 shadow-2xl">

                      <input

                        type="text"

                        value={examSearch}

                        onChange={(e) => setExamSearch(e.target.value)}

                        placeholder="Search exam..."

                        className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-text-primary outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:border-amber-400"

                        autoFocus

                      />

                      <div className="mt-2 max-h-60 space-y-1 overflow-y-auto pr-0.5">

                        {ALL_REGISTRY_EXAMS.filter((ex) => !examSearch.trim() || ex.toLowerCase().includes(examSearch.trim().toLowerCase())).map((exam) => (

                          <button

                            key={exam}

                            type="button"

                            onClick={() => {

                              setSelectedExam(exam);
                              setSelectedSubjectFilter("All");
                              setSelectedYear("All");
                              setExamDropdownOpen(false);
                              setExamSearch("");

                            }}

                            className={`w-full rounded-lg px-3 py-1.5 text-left text-xs font-semibold ${

                              selectedExam === exam ? "bg-emerald-500/15 text-emerald-900 font-bold ring-1 ring-emerald-500/30 dark:bg-amber-400/15 dark:text-amber-300 dark:ring-amber-400/30" : "text-text-primary hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"

                            }`}

                          >

                            {exam}

                          </button>

                        ))}

                      </div>

                    </div>

                  )}

                </div>
                <div data-testid="TopSelectSubjectDropdown" className="flex items-center gap-2 ml-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-400">
                    SELECT SUBJECT:
                  </span>
                  <select
                    value={selectedSubjectFilter}
                    onChange={(e) => setSelectedSubjectFilter(e.target.value)}
                    className="rounded-xl border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-text-primary outline-none transition hover:border-emerald-500 dark:hover:border-amber-400"
                  >
                    {availableExamSubjects.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub === "All" ? "All Subjects" : sub}
                      </option>
                    ))}
                  </select>
                </div>

              </div>



              <div className="flex items-center gap-4">

                <button

                  type="button"

                  onClick={() => setActiveToolView("admin-reports")}

                  className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-xs font-bold text-[#78350F] hover:bg-amber-400/20"

                >

                  Reports Desk ({reportsList.length})

                </button>

                <div className="font-mono text-xs text-text-secondary">

                  Tests: <span className="font-bold text-emerald-600 dark:text-amber-400">{currentExamCatalog.length}</span>

                </div>

              </div>

            </div>



            {/* MAIN TABS */}

            <div className="mt-6 flex flex-wrap items-center gap-2.5">

              <button

                type="button"

                onClick={() => {

                  setActiveTab("pyq");

                  setSelectedYear("All");

                }}

                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition-all ${

                  activeTab === "pyq"

                    ? "bg-[#00DDB0] text-slate-950 shadow-md"

                    : "bg-surface text-text-secondary hover:text-text-primary border border-border"

                }`}

              >

                Previous Year Papers ({counts.pyq})

              </button>

              <button

                type="button"

                onClick={() => {

                  setActiveTab("subject");

                  setSelectedSubjectFilter("All");

                }}

                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition-all ${

                  activeTab === "subject"

                    ? "bg-[#00DDB0] text-slate-950 shadow-md"

                    : "bg-surface text-text-secondary hover:text-text-primary border border-border"

                }`}

              >

                Subject-wise Tests ({counts.subject})

              </button>

              <button

                type="button"

                onClick={() => {

                  setActiveTab("topic");

                  setSelectedSubjectFilter("All");

                }}

                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition-all ${

                  activeTab === "topic"

                    ? "bg-[#00DDB0] text-slate-950 shadow-md"

                    : "bg-surface text-text-secondary hover:text-text-primary border border-border"

                }`}

              >

                Topic-wise Tests ({counts.topic})

              </button>

            </div>



            {/* SUB FILTERS */}

            {activeTab === "pyq" && (

              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">

                <span className="font-bold text-slate-400 mr-2 uppercase text-[11px]">FILTER BY YEAR:</span>

                {availableExamYears.map((yr) => (

                  <button

                    key={yr}

                    type="button"

                    onClick={() => setSelectedYear(yr)}

                    className={`px-3 py-1 rounded-xl uppercase transition ${

                      selectedYear === yr

                        ? "bg-[#00DDB0]/15 border border-[#00DDB0] text-emerald-600 dark:text-amber-400 font-bold"

                        : "bg-surface border border-border text-text-secondary hover:text-text-primary"

                    }`}

                  >

                    {yr === "All" ? "All Years" : yr}

                  </button>

                ))}

              </div>

            )}



            {(activeTab === "subject" || activeTab === "topic") && (

              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">

                <span className="font-bold text-slate-400 mr-2 uppercase text-[11px]">SELECT SUBJECT:</span>

                {["All", "General Awareness", "Reasoning", "Mathematics", "Language Core"].map((sub) => (

                  <button

                    key={sub}

                    type="button"

                    onClick={() => setSelectedSubjectFilter(sub)}

                    className={`px-3.5 py-1.5 rounded-xl transition ${

                      selectedSubjectFilter === sub

                        ? "bg-[#00DDB0] text-slate-950 font-bold shadow"

                        : "bg-surface border border-border text-text-secondary hover:text-text-primary"

                    }`}

                  >

                    {sub}

                  </button>

                ))}

              </div>

            )}



                        {/* 4 CARDS PER ROW GRID */}

            <section className="mt-6">

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {dedupePaperCards(displayCards).map((card: any) => (

                  <div

                    key={card.id}

                    data-pyq-card="paper"
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-surface p-5 text-slate-900 shadow-sm dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100"

                  >

                    <div>

                      <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[15px] font-extrabold text-slate-900 tracking-tight leading-snug dark:text-white">
                        {(() => {
                          const exam = String(card.exam || "OPSC ASO").trim();
                          const paper = String(card.paper || "").trim();
                          const year = String(card.year || "").trim();
                          return [exam, paper, year].filter(Boolean).join(" ");
                        })()}
                      </h3>
                      {(() => {
                        const cleanDate = String(card.shift || "")
                          .replace(/\b(Official|Live Paper|Official\s*\/\s*Live Paper)\b/gi, "")
                          .replace(/\s*\/\s*/g, " ")
                          .trim();
                        return cleanDate ? (
                          <span className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg bg-slate-100 border border-slate-200/80 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400">
                            {cleanDate}
                          </span>
                        ) : null;
                      })()}
                    </div>



                      <p className="mt-1 text-[12.5px] font-medium text-slate-500 dark:text-slate-400 leading-snug">

                        {(() => {
                          const s = String(card.subject || "").trim();
                          if (/all subjects|full paper/i.test(s)) return "Full Paper";
                          if (/language core|english\s*&\s*odia|odia\s*&\s*english/i.test(s)) return "Odia & English";
                          if (/^english language$/i.test(s)) return "English";
                          if (/reasoning\s*&\s*mathematics/i.test(s)) return "Reasoning & Maths";
                          return s;
                        })()}

                      </p>



                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] font-medium text-slate-600 border-t border-slate-100 pt-3 dark:text-slate-400 dark:border-slate-800">

                        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">📝 {card.questionsCount} Qs</span>

                        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">⏱ {card.durationMinutes} Mins</span>

                        {card.isBilingual && <span className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 text-emerald-800 font-bold dark:bg-emerald-500/15 dark:border-emerald-500/25 dark:text-emerald-300">🌐 Odia/Eng</span>}

                      </div>

                    </div>



                    <div className="mt-4 flex items-center gap-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">

                      <button

                        type="button"

                        onClick={() => triggerInstructions(card, "cbt")}

                        className="flex-1 rounded-xl bg-[#059669] py-2.5 text-center font-mono text-[11px] font-bold text-white shadow-[0_3px_10px_-2px_rgba(5,150,105,0.35)] transition-colors hover:bg-[#047857] "

                      >

                        CBT Mode

                      </button>

                      <button

                        type="button"

                        onClick={() => triggerInstructions(card, "tutor")}

                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-center font-mono text-[11px] font-bold text-slate-700 transition-colors hover:border-emerald-600/40 hover:bg-emerald-50/70 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"

                      >

                        Tutor Mode

                      </button>

                    </div>

                  </div>

                ))}

              </div>

            </section>
              </div>
            )}

          </>

        )}



        {/* VIEW: SMART QUIZ HUB */}

        {mode === "catalog" && activeToolView === "smart-quiz-hub" && (

          <div className="py-1 space-y-4">

            <div className="grid grid-cols-2 items-center gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-3">
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setActiveToolView("catalog")}
                  className="inline-flex items-center rounded-xl border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-text-primary transition hover:border-emerald-500 dark:hover:border-amber-400 whitespace-nowrap"
                >
                  Back to Practice
                </button>
              </div>

              <div className="col-span-2 order-3 text-center md:col-span-1 md:order-none min-w-0">
                <h2 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight leading-tight">
                  Smart Quiz Hub
                </h2>
                <p className="font-mono text-[11px] text-text-secondary mt-0.5 leading-tight">
                  Reattempt questions you got wrong across previous tests, grouped by examination paper.
                </p>
              </div>

              <div className="flex justify-end">
                {mistakesGroupedByPaper.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 font-mono text-[11px] font-bold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 whitespace-nowrap">
                    {mistakesGroupedByPaper.reduce((sum, g) => sum + g.count, 0)} Total Mistakes
                  </span>
                )}
              </div>
            </div>



            {mistakesGroupedByPaper.length === 0 ? (

              <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-sm">

                <span className="text-4xl">🌟</span>

                <h3 className="text-base font-bold text-text-primary mt-3">No Mistakes Recorded Yet</h3>

                <p className="font-mono text-xs text-text-secondary mt-1 max-w-md mx-auto leading-relaxed">

                  Whenever you get a question wrong in any CBT or Tutor practice test, it will automatically appear here.

                </p>

                <button

                  type="button"

                  onClick={() => setActiveToolView("catalog")}

                  className="mt-6 rounded-xl bg-[#00DDB0] px-5 py-2.5 font-mono text-xs font-bold text-slate-950"

                >

                  Browse Exam Papers

                </button>

              </div>

            ) : (

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                {mistakesGroupedByPaper.map((g) => (

                  <div

                    key={g.paperId}

                    className="group rounded-xl border border-border bg-surface p-3.5 text-text-primary shadow-sm flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-md dark:hover:border-rose-500/50"

                  >

                    <div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate max-w-[62%] rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-text-secondary">
                          {g.exam}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 whitespace-nowrap">
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 dark:bg-rose-400" />
                          {g.count} {g.count === 1 ? "Mistake" : "Mistakes"}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-sm font-bold text-text-primary leading-snug line-clamp-2">{g.paperTitle}</h3>


                    </div>



                    <div className="mt-3 pt-2.5 border-t border-border/70 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-text-secondary whitespace-nowrap">
                          {g.count} {g.count === 1 ? "Q" : "Qs"} to review
                        </span>
                        <button

                        type="button"

                        onClick={() => {

                          const quizCard: PaperCard = {

                            id: `smart-quiz-mistake-${g.paperId}`,

                            exam: selectedExam,

                            title: `${g.paperTitle} Mistakes Drill`,

                            subject: "Targeted Mistakes",

                            category: "topic",

                            year: "2026",

                            paper: "Mistake Quiz",

                            shift: "Instant",

                            questionsCount: g.count,

                            durationMinutes: Math.max(5, g.count * 2),

                            marksPerQuestion: 1,

                            negativeMark: 0.25,

                            expectedCutoffPercent: 60,

                            topicTag: "Mistakes"

                          };

                          setActivePaper(quizCard);

                          setAnswers({});

                          setReview([]);

                          setShowExplanation({});

                          setQuestionTimes({});

                          setCurrent(0);

                          setSeconds(quizCard.durationMinutes * 60);

                          setIsPaused(false);

                          setSubmitted(false);

                          setActiveToolView("catalog");

                          setMode("tutor"); enterBrowserFullscreen();

                        }}

                        className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 font-mono text-[11px] font-bold text-white shadow-xs transition hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-400 dark:hover:text-slate-950 whitespace-nowrap shrink-0"

                      >
                          Start Quiz →
                        </button>

                    </div>

                  </div>

                ))}

              </div>

            )}
          </div>

        )}



        {/* VIEW: MEMORY HEATMAP */}
        {mode === "catalog" && activeToolView === "heatmap-page" && (() => {
          const overallPct = Math.min(100, Math.max(0, Number(heatmapMetrics.overallAcc || 0)));
          const overallBarClass = overallPct >= 70 ? "bg-emerald-500" : overallPct >= 50 ? "bg-amber-500" : "bg-rose-500";
          const overallTextClass = overallPct >= 70 ? "text-emerald-700 dark:text-emerald-400" : overallPct >= 50 ? "text-amber-700 dark:text-amber-400" : "text-rose-700 dark:text-rose-400";
          const formatHeatmapTopic = (subjectInput: string | undefined, rawName: string | undefined) => {
            const raw = String(rawName || "").trim();
            const tag = resolveCanonicalTopic(subjectInput, raw);
            const topicVal = String(tag.topic || "").trim();
            const subVal = String(tag.subTopic || "").trim();
            if (topicVal && topicVal !== "Uncategorized") {
              return [topicVal, subVal].filter(Boolean).join(" \u203A ");
            }
            return raw.replace(/\s*(?:->|>)\s*/g, " \u203A ");
          };
          const focusAcc = Math.min(100, Math.max(0, Number(heatmapMetrics.focusTopic.accuracy || 0)));
          const focusTone = focusAcc >= 70
            ? { box: "border-emerald-200 bg-emerald-50/75 dark:border-emerald-500/30 dark:bg-emerald-950/25", bar: "border-l-emerald-500", pct: "text-emerald-700 bg-emerald-500/15 border-emerald-500/30 dark:text-emerald-300" }
            : focusAcc >= 50
            ? { box: "border-amber-200 bg-amber-50/75 dark:border-amber-400/30 dark:bg-amber-950/25", bar: "border-l-amber-500", pct: "text-amber-700 bg-amber-500/15 border-amber-500/30 dark:text-amber-300" }
            : { box: "border-rose-200 bg-rose-50/75 dark:border-red-500/30 dark:bg-red-950/25", bar: "border-l-rose-500", pct: "text-rose-700 bg-rose-500/15 border-rose-500/30 dark:text-red-300" };
          const focusLabel = formatHeatmapTopic(heatmapMetrics.focusTopic.subject, heatmapMetrics.focusTopic.name);

          return (
            <div className="py-1 space-y-4">
              <div className="grid grid-cols-2 items-center gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-3">
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => setActiveToolView("catalog")}
                    className="inline-flex items-center rounded-xl border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-text-primary transition hover:border-emerald-500 dark:hover:border-amber-400 whitespace-nowrap"
                  >
                    Back to Practice
                  </button>
                </div>

                <div className="col-span-2 order-3 text-center md:col-span-1 md:order-none min-w-0">
                  <h2 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight leading-tight">
                    Memory Heatmap
                  </h2>
                  <p className="font-mono text-[11px] text-text-secondary mt-0.5 leading-tight">
                    Based on your latest answer to every question you have attempted.
                  </p>
                </div>

                <div className="flex justify-end">
                  <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold text-text-secondary whitespace-nowrap">
                    {heatmapMetrics.topicsData.length} {heatmapMetrics.topicsData.length === 1 ? "Topic" : "Topics"}
                  </span>
                </div>
              </div>

              <div className="grid gap-3.5 lg:grid-cols-[320px_1fr]">
                <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                      Overall Accuracy
                    </span>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <span className={`text-3xl sm:text-4xl font-black tracking-tight ${overallTextClass}`}>
                        {overallPct}%
                      </span>
                      <span className="font-mono text-[11px] text-text-secondary">
                        {heatmapMetrics.totalCorrect} / {heatmapMetrics.totalAttempted} correct
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                      <div className={`h-full rounded-full transition-all ${overallBarClass}`} style={{ width: `${overallPct}%` }} />
                    </div>
                  </div>

                  <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-border pt-3 font-mono text-xs">
                    <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-1.5 dark:border-emerald-500/25 dark:bg-emerald-950/25">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                        <span>Strong</span>
                      </div>
                      <div className="mt-0.5 text-sm font-black text-text-primary">{heatmapMetrics.strongCount}</div>
                    </div>
                    <div className="rounded-lg border border-amber-200/80 bg-amber-50/70 px-2.5 py-1.5 dark:border-amber-400/25 dark:bg-amber-950/25">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                        <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                        <span>Average</span>
                      </div>
                      <div className="mt-0.5 text-sm font-black text-text-primary">{heatmapMetrics.avgCount}</div>
                    </div>
                    <div className="rounded-lg border border-rose-200/80 bg-rose-50/70 px-2.5 py-1.5 dark:border-red-500/25 dark:bg-red-950/25">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-rose-700 dark:text-red-300">
                        <span className="h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                        <span>Weak</span>
                      </div>
                      <div className="mt-0.5 text-sm font-black text-text-primary">{heatmapMetrics.weakCount}</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      <span>{"\u25CE"}</span>
                      <span>Focus Next</span>
                    </div>
                    <div className={`mt-2.5 rounded-xl border border-l-4 p-3.5 flex flex-wrap items-center justify-between gap-3 ${focusTone.box} ${focusTone.bar}`}>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                          {heatmapMetrics.focusTopic.subject}
                        </span>
                        <h4 className="mt-0.5 text-sm sm:text-base font-extrabold text-text-primary leading-snug" title={focusLabel}>
                          {focusLabel}
                        </h4>
                      </div>
                      <span className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-xs font-black whitespace-nowrap ${focusTone.pct}`}>
                        {focusAcc}% Accuracy
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-border pt-2.5 font-mono text-[11px] text-text-secondary">
                    Priority algorithm suggests revision for sub-50% accuracy areas first.
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
                  <div>
                    <h3 className="text-base font-bold text-text-primary leading-tight">Topics you have attempted</h3>
                    <p className="font-mono text-[11px] text-text-secondary mt-0.5 leading-tight">
                      {heatmapMetrics.topicsData.length} {heatmapMetrics.topicsData.length === 1 ? "topic" : "topics"} across subjects
                    </p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[10px] font-semibold text-text-secondary">
                    <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />70%+</span>
                    <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" />50–69%</span>
                    <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" />&lt;50%</span>
                  </div>
                </div>

                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {heatmapMetrics.topicsData.map((item) => {
                    const acc = Math.min(100, Math.max(0, Number(item.accuracy || 0)));
                    let cellStyle = "border-rose-200/90 bg-rose-50/75 text-rose-700 hover:border-rose-300 dark:border-red-500/30 dark:bg-red-950/25 dark:text-red-300";
                    let barStyle = "bg-rose-500 dark:bg-red-400";
                    if (acc >= 70) {
                      cellStyle = "border-emerald-200/90 bg-emerald-50/75 text-emerald-700 hover:border-emerald-300 dark:border-emerald-500/30 dark:bg-emerald-950/25 dark:text-emerald-300";
                      barStyle = "bg-emerald-500 dark:bg-emerald-400";
                    } else if (acc >= 50) {
                      cellStyle = "border-amber-200/90 bg-amber-50/75 text-amber-700 hover:border-amber-300 dark:border-amber-400/30 dark:bg-amber-950/25 dark:text-amber-300";
                      barStyle = "bg-amber-500 dark:bg-amber-400";
                    }
                    const displayTopic = formatHeatmapTopic(item.subject, item.name);
                    return (
                      <div
                        key={item.name}
                        className={`rounded-xl border p-3.5 flex flex-col justify-between transition ${cellStyle}`}
                      >
                        <div>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-text-secondary block truncate">
                            {item.subject}
                          </span>
                          <h4 className="mt-1 text-[13px] font-bold text-text-primary leading-snug line-clamp-2" title={displayTopic}>
                            {displayTopic}
                          </h4>
                        </div>
                        <div className="mt-2.5">
                          <div className="flex items-end justify-between gap-2 font-mono">
                            <span className="text-xl font-black leading-none">{acc}%</span>
                            <span className="text-[11px] font-medium text-text-secondary whitespace-nowrap">
                              {item.questions} {item.questions === 1 ? "Question" : "Questions"}
                            </span>
                          </div>
                          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                            <div className={`h-full rounded-full ${barStyle}`} style={{ width: `${acc}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {/* VIEW: MY BOOKMARKS FULL PAGE */}
        {mode === "catalog" && activeToolView === "bookmarks-page" && (
          <div className="py-1 space-y-4">
            <div className="grid grid-cols-2 items-center gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-3">
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setActiveToolView("catalog")}
                  className="inline-flex items-center rounded-xl border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-text-primary transition hover:border-emerald-500 dark:hover:border-amber-400 whitespace-nowrap"
                >
                  Back to Practice
                </button>
              </div>

              <div className="col-span-2 order-3 text-center md:col-span-1 md:order-none min-w-0">
                <h2 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight leading-tight">
                  Bookmarks
                </h2>
                <p className="font-mono text-[11px] text-text-secondary mt-0.5 leading-tight">
                  {bookmarkedIds.length} saved {bookmarkedIds.length === 1 ? "question" : "questions"} across tests
                </p>
              </div>

              <div className="hidden md:block" />
            </div>

            {bookmarkedIds.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-sm">
                <span className="text-4xl">{"\uD83D\uDD16"}</span>
                <h3 className="text-base font-bold text-text-primary mt-3">No Bookmarks Saved Yet</h3>
                <p className="font-mono text-xs text-text-secondary mt-1 max-w-md mx-auto leading-relaxed">
                  Click the Bookmark button while attempting any examination to pin questions for quick revision here.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveToolView("catalog")}
                  className="mt-5 rounded-xl bg-[#00DDB0] px-5 py-2 font-mono text-xs font-bold text-slate-950 transition hover:brightness-105"
                >
                  Start Practicing
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {bookmarkedIds.map((bmId, i) => {
                  const matchedQ = questions.find((q) => q.id === bmId);
                  const matchedMistake = !matchedQ
                    ? mistakesHistory.find((m) => String(m.questionId) === String(bmId))
                    : undefined;

                  if (matchedQ) {
                    const item = matchedQ;
                    const tag = resolveCanonicalTopic(
                      item.metadata?.subject,
                      item.metadata?.topic,
                      item.metadata?.question
                    );
                    const subjNorm = String(item.metadata?.subject || "").trim().toLowerCase();
                    const topicVal = String(tag.topic || "").trim();
                    const subVal = String(tag.subTopic || "").trim();
                    const showTopic =
                      Boolean(topicVal) &&
                      topicVal !== "Uncategorized" &&
                      topicVal.toLowerCase() !== subjNorm;
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm transition"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5 font-mono text-xs">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <span className="rounded-md bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-200 px-2 py-0.5 font-bold shrink-0">
                              Q{i + 1}
                            </span>
                            {item.metadata.subject && (
                              <span className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 shrink-0">
                                {item.metadata.subject}
                              </span>
                            )}
                            {(showTopic || subVal) && (
                              <span className="inline-flex max-w-full items-center gap-1 text-text-secondary">
                                {showTopic && <span>{topicVal}</span>}
                                {showTopic && subVal && <span className="opacity-50">{"\u203A"}</span>}
                                {subVal && <span className="opacity-90">{subVal}</span>}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(item.id)}
                            className="rounded-lg border border-amber-400/50 bg-amber-50 px-2.5 py-1 font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300 dark:hover:bg-amber-400/20 shrink-0 whitespace-nowrap"
                          >
                            {"\u2605"} Bookmarked
                          </button>
                        </div>

                        <p className="mt-3 text-sm sm:text-base font-semibold text-text-primary leading-relaxed whitespace-pre-line">
                          {item.metadata.question}
                        </p>

                        <div className="mt-3.5 grid gap-2 sm:grid-cols-2 font-mono text-xs">
                          {item.metadata.options.map((opt, oIdx) => {
                            const isCorrect = oIdx === item.metadata.answerIndex;
                            return (
                              <div
                                key={`${item.id}-bm-opt-${oIdx}`}
                                className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${
                                  isCorrect
                                    ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-1 ring-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                                    : "border-border bg-background text-text-secondary dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300"
                                }`}
                              >
                                <span className="leading-snug">
                                  {String.fromCharCode(65 + oIdx)}. {opt}
                                </span>
                                {isCorrect && (
                                  <span className="text-emerald-700 dark:text-emerald-400 font-bold shrink-0 whitespace-nowrap">
                                    {"\u2713"} Correct
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-3.5 rounded-xl border border-emerald-500/25 bg-emerald-50/70 p-3 sm:p-3.5 font-mono text-xs text-text-secondary dark:border-emerald-500/20 dark:bg-emerald-950/20">
                          <p className="font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                            Explanation and Concept:
                          </p>
                          <p className="font-sans text-xs sm:text-[13px] text-text-primary leading-relaxed whitespace-pre-line">
                            {item.metadata.explanation || "Official key verified by examination authorities."}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  if (matchedMistake) {
                    const mistakeMeta = matchedMistake as unknown as {
                      questionText?: string;
                      options?: string[];
                      answerIndex?: number;
                      explanation?: string;
                    };
                    const opts = Array.isArray(mistakeMeta.options) ? mistakeMeta.options : [];
                    return (
                      <div
                        key={bmId}
                        className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm transition"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5 font-mono text-xs">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <span className="rounded-md bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-200 px-2 py-0.5 font-bold shrink-0">
                              Q{i + 1}
                            </span>
                            {matchedMistake.subject && (
                              <span className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 shrink-0">
                                {matchedMistake.subject}
                              </span>
                            )}
                            {matchedMistake.topic && (
                              <span className="text-text-secondary">{matchedMistake.topic}</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(bmId)}
                            className="rounded-lg border border-amber-400/50 bg-amber-50 px-2.5 py-1 font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300 dark:hover:bg-amber-400/20 shrink-0 whitespace-nowrap"
                          >
                            {"\u2605"} Bookmarked
                          </button>
                        </div>
                        <p className="mt-3 text-sm sm:text-base font-semibold text-text-primary leading-relaxed whitespace-pre-line">
                          {mistakeMeta.questionText || `Saved ID: ${bmId}`}
                        </p>
                        {opts.length > 0 && (
                          <div className="mt-3.5 grid gap-2 sm:grid-cols-2 font-mono text-xs">
                            {opts.map((opt, oIdx) => {
                              const isCorrect = oIdx === mistakeMeta.answerIndex;
                              return (
                                <div
                                  key={`${bmId}-m-opt-${oIdx}`}
                                  className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${
                                    isCorrect
                                      ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-1 ring-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                                      : "border-border bg-background text-text-secondary dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300"
                                  }`}
                                >
                                  <span className="leading-snug">
                                    {String.fromCharCode(65 + oIdx)}. {opt}
                                  </span>
                                  {isCorrect && (
                                    <span className="text-emerald-700 dark:text-emerald-400 font-bold shrink-0 whitespace-nowrap">
                                      {"\u2713"} Correct
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                        {mistakeMeta.explanation && (
                          <div className="mt-3.5 rounded-xl border border-emerald-500/25 bg-emerald-50/70 p-3 sm:p-3.5 font-mono text-xs text-text-secondary dark:border-emerald-500/20 dark:bg-emerald-950/20">
                            <p className="font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                              Explanation and Concept:
                            </p>
                            <p className="font-sans text-xs sm:text-[13px] text-text-primary leading-relaxed whitespace-pre-line">
                              {mistakeMeta.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <div
                      key={bmId}
                      className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0 font-mono text-xs">
                        <span className="rounded-md bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-200 px-2 py-0.5 font-bold">
                          Q{i + 1}
                        </span>
                        <span className="ml-2 text-text-primary font-semibold">Saved ID: {bmId}</span>
                        <p className="mt-1 text-[11px] text-text-secondary">
                          Question is not in the currently loaded PYQ set.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(bmId)}
                        className="rounded-lg border border-amber-400/50 bg-amber-50 px-2.5 py-1 font-mono text-xs font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* VIEW: ADMIN REPORTS DESK */}

        {mode === "catalog" && activeToolView === "admin-reports" && (
          <div className="py-1 space-y-4">
            <div className="grid grid-cols-2 items-center gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-3">
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setActiveToolView("catalog")}
                  className="inline-flex items-center rounded-xl border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-text-primary transition hover:border-emerald-500 dark:hover:border-amber-400 whitespace-nowrap"
                >
                  Back to Practice
                </button>
              </div>

              <div className="col-span-2 order-3 text-center md:col-span-1 md:order-none min-w-0">
                <h2 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight leading-tight">
                  Question Reports Desk
                </h2>
                <p className="font-mono text-[11px] text-text-secondary mt-0.5 leading-tight">
                  Issues flagged by candidates during tests, organized by exam, paper, subject, and topic.
                </p>
              </div>

              <div className="flex justify-end">
                <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold text-text-secondary whitespace-nowrap">
                  {reportsList.length} {reportsList.length === 1 ? "Report" : "Reports"}
                </span>
              </div>
            </div>

            {reportsList.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-sm">
                <span className="text-4xl">🚩</span>
                <h3 className="text-base font-bold text-text-primary mt-3">No Issues Reported</h3>
                <p className="font-mono text-xs text-text-secondary mt-1 max-w-md mx-auto leading-relaxed">
                  Candidate reports submitted during live tests will show up here for fast error correction.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {reportsList.map((rep) => (
                  <div key={rep.id} className="rounded-2xl border border-amber-200 dark:border-warning/35 bg-surface p-4 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5 font-mono text-xs">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span className="rounded-md border border-rose-300/70 bg-rose-50 px-2 py-0.5 font-bold text-rose-800 dark:border-red-500/30 dark:bg-red-500/20 dark:text-red-300">
                          {rep.issueType}
                        </span>
                        <span className="font-semibold text-text-primary">{rep.examName}</span>
                        <span className="text-text-secondary">•</span>
                        <span className="text-text-secondary">{rep.subject}</span>
                      </div>
                      <span className="text-text-secondary text-[11px] whitespace-nowrap">{rep.timestamp}</span>
                    </div>

                    <div className="mt-3">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">Reported Question</p>
                      <p className="mt-1 text-sm font-semibold text-text-primary leading-relaxed whitespace-pre-line">{rep.questionText}</p>
                    </div>

                    {rep.comment && (
                      <div className="mt-3 rounded-xl border border-amber-300/70 bg-amber-50/80 p-3 font-mono text-xs text-amber-900 dark:border-amber-400/25 dark:bg-amber-950/25 dark:text-amber-200">
                        Candidate Note: {rep.comment}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}



        {/* VIEW 2: CANDIDATE INSTRUCTIONS SCREEN */}
        {mode === "instructions" && activePaper && (
          <div
            data-admin-static-card="true"
            className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-border bg-surface p-6 text-text-primary shadow-sm sm:p-8"
          >
            <div className="border-b border-border pb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-amber-400">
                Examination Instructions
              </span>
              <h2 className="mt-1 text-2xl font-black text-text-primary">{activePaper.title}</h2>
              <p className="mt-1 font-mono text-xs leading-snug text-text-secondary">
                {activePaper.exam} • {activePaper.paper} • {activePaper.shift}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
              <div className="rounded-xl border border-border bg-background p-3.5">
                <span className="block text-text-secondary">Total Questions</span>
                <span className="mt-1 block text-lg font-black text-text-primary">{activePaper.questionsCount}</span>
              </div>
              <div className="rounded-xl border border-border bg-background p-3.5">
                <span className="block text-text-secondary">Total Duration</span>
                <span className="mt-1 block text-lg font-black text-text-primary">{activePaper.durationMinutes} Minutes</span>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/30">
                <span className="block font-semibold text-emerald-700 dark:text-emerald-400">Correct Answer</span>
                <span className="mt-1 block text-lg font-black text-emerald-800 dark:text-emerald-300">+{activePaper.marksPerQuestion} Mark</span>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 dark:border-rose-500/30 dark:bg-rose-950/30">
                <span className="block font-semibold text-rose-700 dark:text-rose-400">Negative Mark</span>
                <span className="mt-1 block text-lg font-black text-rose-800 dark:text-rose-300">-{activePaper.negativeMark} Mark</span>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-border bg-background p-5 font-mono text-xs">
              <span className="block font-bold uppercase tracking-wider text-text-primary">
                Question Palette Color Codes
              </span>
              <div className="grid grid-cols-1 gap-3 text-text-secondary sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-[11px] font-bold text-white">1</span>
                  <span><strong className="text-text-primary">Answered</strong>: You have selected an answer.</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-rose-600 text-[11px] font-bold text-white">2</span>
                  <span><strong className="text-text-primary">Not Answered</strong>: You have visited but not answered.</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-purple-600 text-[11px] font-bold text-white">3</span>
                  <span><strong className="text-text-primary">Review Later</strong>: Marked for later review.</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-[11px] font-bold text-text-secondary">4</span>
                  <span><strong className="text-text-primary">Not Visited</strong>: Not visited yet.</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 font-mono text-[11px] text-text-secondary">
              <span className="font-bold uppercase tracking-wider text-text-primary mr-1">Shortcuts:</span>
              <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary">1–4</span> Select Option
              <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary ml-2">N / →</span> Next
              <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary ml-2">P / ←</span> Previous
              <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary ml-2">M</span> Mark Review
            </div>

            <div className="space-y-4 border-t border-border pt-4">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={instructionsAccepted}
                  onChange={(e) => setInstructionsAccepted(e.target.checked)}
                  className="h-4 w-4 rounded border-border accent-emerald-600 dark:accent-amber-400"
                />
                <span className="font-mono text-xs font-medium text-text-secondary">
                  I have read and understood all the instructions and confirm to proceed.
                </span>
              </label>

              <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => setMode("catalog")}
                    className="rounded-xl border border-border bg-background px-5 py-2.5 font-mono text-xs font-semibold text-text-secondary transition-colors hover:border-emerald-500 hover:text-text-primary"
                  >
                    Back
                  </button>
                </div>
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => { enterBrowserFullscreen(); launchExamSession(); }}
                    disabled={!instructionsAccepted}
                    className="rounded-xl bg-emerald-600 px-6 py-2.5 font-mono text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    I am ready to begin
                  </button>
                </div>
                <div className="hidden sm:block" />
              </div>
            </div>
          </div>
        )}



        {/* VIEW 3: CBT CONSOLE */}

        {(mode === "cbt" || mode === "tutor") && (

          <div className="fixed inset-0 z-[9999] h-screen w-screen overflow-hidden flex flex-col bg-background text-text-primary select-none transition-colors">

            {reportSuccessToast && (

              <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 rounded-xl border border-emerald-500/50 bg-emerald-950/90 px-4 py-2 font-mono text-xs text-emerald-300 shadow-2xl">

                Report submitted successfully to review desk.

              </div>

            )}



            <header className="w-full h-11 sm:h-12 border-b border-border bg-surface px-3 sm:px-5 flex items-center justify-between flex-shrink-0 z-20 transition-colors">

              <div className="flex items-center gap-3 min-w-0">

                <div className="flex items-center gap-2 flex-shrink-0">

                  <span className="h-2.5 w-2.5 rounded-full bg-[#00DDB0] animate-pulse" />

                  <span className="font-mono text-sm font-black tracking-wider text-text-primary">SARJOM <span className="font-semibold text-primary">EXAM</span></span>

                </div>

                <span className="text-slate-600 hidden sm:inline">|</span>

                <span className="font-mono text-xs text-text-secondary font-semibold truncate">

                  {activePaper?.title}

                </span>

                {q?.metadata?.subject && (
                  <span className="flex-shrink-0 rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold text-indigo-700 dark:text-indigo-300 max-w-[140px] sm:max-w-none truncate">
                    {q.metadata.subject}
                  </span>
                )}

                {mode === "tutor" && (

                  <span className="rounded bg-teal-500/15 text-teal-800 dark:text-teal-300 border border-teal-500/30 px-2 py-0.5 font-mono text-[10px] font-bold">

                    TUTOR MODE

                  </span>

                )}

              </div>



              <div className="flex items-center gap-3 flex-shrink-0">

                {activePaper?.isBilingual && (

                  <div className="flex items-center rounded-lg border border-border bg-surface p-0.5 font-mono text-xs font-bold">

                    <button

                      type="button"

                      onClick={() => setExamLanguage("en")}

                      className={`px-2.5 py-1 rounded-md transition ${examLanguage === "en" ? "bg-[#00DDB0] text-slate-950" : "text-text-secondary hover:text-white"}`}

                    >

                      EN

                    </button>

                    <button

                      type="button"

                      onClick={() => setExamLanguage("or")}

                      className={`px-2.5 py-1 rounded-md transition ${examLanguage === "or" ? "bg-[#00DDB0] text-slate-950" : "text-text-secondary hover:text-white"}`}

                    >

                      ଓଡ଼ିଆ

                    </button>

                  </div>

                )}

                <div className="flex items-center gap-1.5 rounded-lg bg-white/5 border border-border px-3 py-1 font-mono text-xs font-bold text-emerald-600 dark:text-amber-400">

                  <span>⏱</span>

                  <span>{fmt(seconds)}</span>

                </div>

                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition ${
                    isPaused
                      ? "border-amber-400 bg-amber-400/20 text-amber-300 hover:bg-amber-400/30"
                      : "border-border bg-background text-text-primary hover:border-amber-400/60 hover:text-white"
                  }`}
                >
                  <span>{isPaused ? "▶" : "⏸"}</span>
                  <span>{isPaused ? "Resume" : "Pause"}</span>
                </button>

                <button

                  type="button"

                  onClick={() => submitAttempt()}

                  className="rounded-lg bg-[#00DDB0] px-4 py-1.5 font-mono text-xs font-bold text-slate-950 transition hover:bg-[#00f2c3]"

                >

                  Finish Test

                </button>

              </div>

            </header>



            <div className="flex-1 flex min-h-0 overflow-hidden">

              <div className="flex-1 min-w-0 flex flex-col overflow-y-auto px-3 pt-2.5 pb-16 sm:px-6 sm:pt-3 sm:pb-16">

                {q ? (

                  <div className="max-w-4xl w-full mx-auto flex flex-col flex-1 justify-between">

                    <div>

                      <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 md:gap-3"><div className="contents md:flex md:flex-1 md:items-center md:gap-2.5 md:min-w-0 md:overflow-hidden">

                          <span className="font-mono text-xs font-black text-emerald-600 dark:text-amber-400 shrink-0 whitespace-nowrap order-1 md:order-none">

                            Question {current + 1} of {activeQuestions.length}

                          </span>

                          <span className="font-mono text-[11px] text-text-secondary bg-white/5 px-2 py-0.5 rounded shrink-0 whitespace-nowrap order-1 md:order-none">

                            Time: {questionTimes[q.id] || 0}s

                          </span>
                          {/* TOPIC_BREADCRUMB_PILL */}
                          {(() => {
                            const tag = resolveCanonicalTopic(q.metadata?.subject, q.metadata?.topic, q.metadata?.question);
                            const subjNorm = String(q.metadata?.subject || "").trim().toLowerCase();
                            const topicVal = String(tag.topic || "").trim();
                            const subVal = String(tag.subTopic || "").trim();
                            const showTopic = Boolean(topicVal) && topicVal !== "Uncategorized" && topicVal.toLowerCase() !== subjNorm;
                            if (!showTopic && !subVal) return null;
                            const fullLabel = [showTopic ? topicVal : "", subVal].filter(Boolean).join(" \u203A ");
                            return (
                              <div className="order-3 w-full md:order-none md:w-auto md:min-w-0 md:overflow-hidden">
                                <span
                                  title={fullLabel}
                                  className="inline-flex max-w-full items-center gap-1 overflow-hidden whitespace-nowrap rounded border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-semibold text-indigo-700 dark:text-indigo-300"
                                >
                                  {showTopic && (
                                    <span className="shrink-0 max-w-[145px] md:max-w-[160px] truncate">{topicVal}</span>
                                  )}
                                  {showTopic && subVal && (
                                    <span className="shrink-0 opacity-50">{"\u203A"}</span>
                                  )}
                                  {subVal && (
                                    <span className="min-w-0 truncate opacity-90">{subVal}</span>
                                  )}
                                </span>
                              </div>
                            );
                          })()}

                        </div>



                        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-nowrap order-2 ml-auto md:order-none md:ml-0">

                          {(q.metadata?.question_or || (q.metadata?.options_or && q.metadata.options_or.length > 0)) && (

                            <div className="flex items-center rounded-lg border border-border bg-background p-0.5 font-mono text-[11px] font-bold">

                              <button

                                type="button"

                                onClick={() => setQuestionLang((prev) => ({ ...prev, [q.id]: "en" }))}

                                className={`px-2 py-0.5 rounded transition ${activeQLang === "en" ? "bg-[#00DDB0] text-slate-950" : "text-text-secondary hover:text-white"}`}

                              >

                                EN

                              </button>

                              <button

                                type="button"

                                onClick={() => setQuestionLang((prev) => ({ ...prev, [q.id]: "or" }))}

                                className={`px-2 py-0.5 rounded transition ${activeQLang === "or" ? "bg-[#00DDB0] text-slate-950" : "text-text-secondary hover:text-white"}`}

                              >

                                ଓଡ଼ିଆ

                              </button>

                            </div>

                          )}

                          <button

                            type="button"

                            onClick={() => toggleBookmark(q.id)}

                            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-xs font-bold transition ${

                              bookmarkedIds.includes(q.id)

                                ? "border-amber-400 bg-amber-400/20 text-amber-300"

                                : "border-border bg-background text-text-secondary hover:border-amber-400/60"

                            }`}

                          >

                            <span>{bookmarkedIds.includes(q.id) ? "★" : "☆"}</span>

                            <span>{bookmarkedIds.includes(q.id) ? "Bookmarked" : "Bookmark"}</span>

                          </button>



                          <button

                            type="button"

                            onClick={() => setReportModalOpen(true)}

                            className="flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1 font-mono text-xs font-bold text-text-secondary hover:border-red-400 hover:text-red-300 transition"

                          >

                            <span>⚑</span>

                            <span>Report</span>

                          </button>

                        </div>

                      </div>



                      {(activeQLang === "or" ? q.metadata?.passage_or || q.metadata?.passage : q.metadata?.passage) && (

                        <div className="mt-2.5 rounded-xl border border-indigo-500/30 bg-[#0B1322] p-3 sm:p-4">

                          <div className="mb-2 flex items-center justify-between gap-2">

                            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-300">

                              {q.metadata?.topic || "Reading Comprehension"} Passage

                            </span>

                            <span className="font-mono text-[10px] text-text-secondary">

                              Read carefully before answering

                            </span>

                          </div>

                          <div className="max-h-40 overflow-y-auto pr-1 text-xs sm:text-sm leading-snug text-text-primary whitespace-pre-line">

                            {examLanguage === "or"

                              ? q.metadata?.passage_or || q.metadata?.passage

                              : q.metadata?.passage}

                          </div>

                        </div>

                      )}



                      <div className="mt-2.5 text-[14px] sm:text-[15.5px] font-medium text-text-primary leading-snug font-sans whitespace-pre-line">

                        {activeQuestionText}

                      </div>



                      <div className="mt-3.5 space-y-2">

                        {options.map((opt, i) => {

                          const isChecked = answers[q.id] === i;

                          const isCorrect = i === q.metadata.answerIndex;

                          const isTutorMode = mode === "tutor";

                          const hasAnswered = answers[q.id] !== undefined;



                          let btnStyle = "border-border bg-surface text-text-secondary hover:border-white/30";



                          if (isTutorMode && hasAnswered) {

                            if (isCorrect) {

                              btnStyle = "border-emerald-500 bg-emerald-500/15 text-emerald-200 font-bold ring-1 ring-emerald-500/40";

                            } else if (isChecked && !isCorrect) {

                              btnStyle = "border-red-500 bg-red-500/15 text-red-200 font-bold";

                            }

                          } else if (isChecked) {

                            btnStyle = "border-[#00DDB0] bg-[#00DDB0]/15 text-white font-semibold ring-1 ring-[#00DDB0]/40";

                          }



                          return (

                            <button

                              key={`${q.id}-${i}`}

                              type="button"

                              onClick={() => setAnswers((old) => ({ ...old, [q.id]: i }))}

                              className={`w-full rounded-lg border px-3 py-2 text-left transition flex items-center gap-2.5 ${btnStyle}`}

                            >

                              <span className="h-5 w-5 rounded-full border border-border flex items-center justify-center font-mono text-[11px] text-text-secondary flex-shrink-0">

                                {String.fromCharCode(65 + i)}

                              </span>

                              <div className="flex-1 flex items-center justify-between">

                                <span className="text-[13.5px] sm:text-sm leading-snug">{opt}</span>

                                {isTutorMode && hasAnswered && isCorrect && (

                                  <span className="text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold ml-2">Correct</span>

                                )}

                                {isTutorMode && hasAnswered && isChecked && !isCorrect && (

                                  <span className="text-rose-700 dark:text-red-400 font-mono text-xs font-bold ml-2">Your Choice</span>

                                )}

                              </div>

                            </button>

                          );

                        })}

                      </div>



                      {mode === "tutor" && (

                        <div className="mt-5 rounded-2xl border border-indigo-500/30 bg-[#0B1322] p-4.5 space-y-3">

                          <div className="flex items-center justify-between">

                            <div className="flex items-center gap-2">

                              <span className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />

                              <span className="font-mono text-xs font-bold text-indigo-300 uppercase tracking-wider">

                                Tutor Mode Answer Key

                              </span>

                            </div>



                            <button

                              type="button"

                              onClick={() => setShowExplanation((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}

                              className="rounded-lg border border-indigo-400/40 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-bold text-indigo-300 hover:bg-indigo-500/20 transition"

                            >

                              {showExplanation[q.id] ? "Hide Solution" : "View Answer and Explanation"}

                            </button>

                          </div>



                          {showExplanation[q.id] && (

                            <div className="pt-3 border-t border-border font-mono text-xs space-y-2 animate-in fade-in duration-150">

                              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold">

                                <span>Official Answer:</span>

                                <span className="rounded bg-emerald-500/20 px-2 py-0.5">

                                  Option {String.fromCharCode(65 + q.metadata.answerIndex)}

                                </span>

                              </div>

                              <p className="font-sans text-xs text-text-secondary leading-relaxed pt-1">

                                <strong>Explanation:</strong> {q.metadata.explanation || "Official question key verified by examination authorities."}

                              </p>

                            </div>

                          )}

                        </div>

                      )}

                    </div>



                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

                      <div className="flex flex-wrap items-center gap-2">

                        <button

                          type="button"

                          onClick={() => setMobilePaletteOpen(true)}

                          className="lg:hidden rounded-xl border border-[#00DDB0]/40 bg-[#00DDB0]/15 px-3 py-2 font-mono text-xs font-bold text-emerald-600 dark:text-amber-400"

                        >

                          Palette ({answered}/{activeQuestions.length})

                        </button>

                        <button

                          type="button"

                          disabled={current === 0}

                          onClick={() => setCurrent((i) => i - 1)}

                          className="rounded-xl border border-border bg-background px-4 py-2 font-mono text-xs font-bold text-text-secondary hover:text-white disabled:opacity-30"

                        >

                          Previous

                        </button>

                        <button

                          type="button"

                          onClick={() => {

                            setAnswers((old) => {

                              const copy = { ...old };

                              delete copy[q.id];

                              return copy;

                            });

                          }}

                          className="rounded-xl border border-border bg-background px-3.5 py-2 font-mono text-xs font-bold text-text-secondary hover:text-white"

                        >

                          Clear

                        </button>

                        <button

                          type="button"

                          onClick={() => setReview((old) => old.includes(q.id) ? old.filter((id) => id !== q.id) : [...old, q.id])}

                          className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition ${

                            review.includes(q.id)

                              ? "border-purple-400 bg-purple-500/20 text-purple-300"

                              : "border-border bg-background text-text-secondary"

                          }`}

                        >

                          {review.includes(q.id) ? "Marked" : "Review Later"}

                        </button>

                      </div>



                      <button

                        type="button"

                        onClick={() => {

                          if (current < activeQuestions.length - 1) {

                            setCurrent((i) => i + 1);

                          } else {

                            submitAttempt(false);

                          }

                        }}

                        className="rounded-xl bg-[#00DDB0] px-7 py-2.5 font-mono text-xs font-black text-slate-950 transition hover:bg-[#00f2c3] shadow-md"

                      >

                        {current === activeQuestions.length - 1 ? "Save and Submit Test" : "Save and Next"}

                      </button>

                    </div>

                  </div>

                ) : (

                  <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center">

                    <h3 className="text-lg font-bold text-text-primary">

                      {activeQuestions.length === 0 ? "No Matching Questions Available" : "Question Not Available"}

                    </h3>

                    <p className="mt-2 max-w-lg text-sm text-text-secondary leading-snug">

                      {activeQuestions.length === 0

                        ? "This paper has no questions matching its current exam, year, paper, or mistake records. No unrelated questions have been substituted."

                        : "The selected question is unavailable. Return to the paper catalogue and try again."}

                    </p>

                    <button

                      type="button"

                      onClick={() => {

                        setMode("catalog");

                        setActiveToolView("catalog");

                        setActivePaper(null);

                      }}

                      className="mt-5 rounded-xl bg-[#00DDB0] px-5 py-2.5 font-mono text-xs font-bold text-slate-950"

                    >

                      Back to Papers

                    </button>

                  </div>

                )}

              </div>



              <aside className="hidden lg:flex w-80 flex-shrink-0 border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex-col justify-between p-4 overflow-hidden">

                <div className="flex flex-col h-full overflow-hidden">

                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-text-secondary mb-3 flex-shrink-0">

                    Question Palette

                  </h4>



                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-text-secondary mb-4 flex-shrink-0">

                    <div className="flex items-center gap-1.5">

                      <span className="h-2.5 w-2.5 rounded bg-emerald-500" />

                      <span>Answered ({answered})</span>

                    </div>

                    <div className="flex items-center gap-1.5">

                      <span className="h-2.5 w-2.5 rounded bg-red-500" />

                      <span>Not Answered ({unanswered})</span>

                    </div>

                    <div className="flex items-center gap-1.5">

                      <span className="h-2.5 w-2.5 rounded bg-purple-500" />

                      <span>Review ({review.length})</span>

                    </div>

                    <div className="flex items-center gap-1.5">

                      <span className="h-2.5 w-2.5 rounded bg-text-secondary/50" />

                      <span>Total ({activeQuestions.length})</span>

                    </div>

                  </div>



                  <div className="flex-1 overflow-y-auto pr-1">

                    <div className="grid grid-cols-5 gap-2">

                      {activeQuestions.map((item, i) => {

                        const isCurrent = current === i;

                        const isAns = answers[item.id] !== undefined;

                        const isRev = review.includes(item.id);



                        let bg = "bg-background text-text-secondary hover:bg-slate-700";

                        if (isAns && isRev) bg = "bg-purple-600 text-white font-bold ring-2 ring-emerald-400";

                        else if (isRev) bg = "bg-purple-600 text-white font-bold";

                        else if (isAns) bg = "bg-emerald-600 text-white font-bold";

                        else if (isCurrent) bg = "bg-red-500 text-white font-bold";



                        return (

                          <button

                            key={item.id}

                            type="button"

                            onClick={() => setCurrent(i)}

                            className={`h-9 rounded-lg font-mono text-xs transition flex items-center justify-center relative ${bg} ${

                              isCurrent ? "ring-2 ring-white" : ""

                            }`}

                          >

                            {i + 1}

                            {bookmarkedIds.includes(item.id) && (

                              <span className="absolute -top-1 -right-1 text-[10px] text-amber-300">★</span>

                            )}

                          </button>

                        );

                      })}

                    </div>

                  </div>

                </div>



                <div className="pt-3 border-t border-border flex-shrink-0 mt-3">

                  <button

                    type="button"

                    onClick={() => submitAttempt()}

                    className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 py-2.5 font-mono text-xs font-bold text-text-primary transition hover:opacity-90"

                  >

                    Finish Test

                  </button>

                </div>

              </aside>

            </div>



            {/* MOBILE BOTTOM-SHEET QUESTION PALETTE */}

            {mobilePaletteOpen && (

              <div className="fixed inset-0 z-[10000] flex flex-col justify-end bg-black/75 backdrop-blur-sm lg:hidden">

                <div className="max-h-[78vh] w-full rounded-t-3xl border-t border-border bg-surface p-5 text-text-primary shadow-2xl flex flex-col transition-colors">

                  <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-border" />

                  <div className="flex items-center justify-between border-b border-border pb-3">

                    <div>

                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-text-primary">

                        Question Palette

                      </h4>

                      <p className="font-mono text-[11px] text-text-secondary leading-snug">

                        Answered {answered} • Unanswered {unanswered} • Review {review.length}

                      </p>

                    </div>

                    <button

                      type="button"

                      onClick={() => setMobilePaletteOpen(false)}

                      className="rounded-lg border border-border bg-background px-3 py-1 font-mono text-xs text-text-secondary"

                    >

                      Close ✕

                    </button>

                  </div>



                  <div className="mt-4 flex-1 overflow-y-auto pr-1">

                    <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">

                      {activeQuestions.map((item, i) => {

                        const isCurrent = current === i;

                        const isAns = answers[item.id] !== undefined;

                        const isRev = review.includes(item.id);



                        let bg = "bg-background text-text-secondary";

                        if (isAns && isRev) bg = "bg-purple-600 text-white font-bold ring-2 ring-emerald-400";

                        else if (isRev) bg = "bg-purple-600 text-white font-bold";

                        else if (isAns) bg = "bg-emerald-600 text-white font-bold";

                        else if (isCurrent) bg = "bg-red-500 text-white font-bold";



                        return (

                          <button

                            key={`mob-pal-${item.id}`}

                            type="button"

                            onClick={() => {

                              setCurrent(i);

                              setMobilePaletteOpen(false);

                            }}

                            className={`h-10 rounded-lg font-mono text-xs flex items-center justify-center relative ${bg} ${

                              isCurrent ? "ring-2 ring-white" : ""

                            }`}

                          >

                            {i + 1}

                            {bookmarkedIds.includes(item.id) && (

                              <span className="absolute -top-1 -right-1 text-[10px] text-amber-300">★</span>

                            )}

                          </button>

                        );

                      })}

                    </div>

                  </div>



                  <div className="mt-4 border-t border-border pt-3">

                    <button

                      type="button"

                      onClick={() => {

                        setMobilePaletteOpen(false);

                        submitAttempt(true);

                      }}

                      className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 py-3 font-mono text-xs font-bold text-text-primary"

                    >

                      Finish &amp; Submit Test

                    </button>

                  </div>

                </div>

              </div>

            )}



            {/* SUBMIT CONFIRMATION MODAL */}

            {submitModalOpen && (

              <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">

                <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-text-primary shadow-2xl">

                  <div className="flex items-center justify-between border-b border-border pb-3">

                    <h3 className="text-base font-extrabold text-text-primary">Submit Examination?</h3>

                    <button

                      type="button"

                      onClick={() => setSubmitModalOpen(false)}

                      className="rounded-lg px-2 py-1 font-mono text-xs text-text-secondary hover:bg-white/10 hover:text-white"

                    >

                      ✕

                    </button>

                  </div>



                  <p className="mt-3 text-xs leading-relaxed text-text-secondary">

                    Review your attempt summary before final submission. Wrong answers will automatically be saved to your Mistakes Notebook and Smart Quiz.

                  </p>



                  <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">

                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/80 p-3 dark:bg-emerald-950/30">

                      <span className="text-emerald-400 block text-[11px]">Answered</span>

                      <span className="text-xl font-black text-text-primary mt-0.5 block">{answered}</span>

                    </div>

                    <div className="rounded-xl border border-rose-500/30 bg-rose-50/80 p-3 dark:border-red-500/30 dark:bg-red-950/30">

                      <span className="text-red-400 block text-[11px]">Not Answered</span>

                      <span className="text-xl font-black text-text-primary mt-0.5 block">{unanswered}</span>

                    </div>

                    <div className="rounded-xl border border-purple-500/30 bg-purple-950/30 p-3">

                      <span className="text-purple-300 block text-[11px]">Marked for Review</span>

                      <span className="text-xl font-black text-text-primary mt-0.5 block">{review.length}</span>

                    </div>

                    <div className="rounded-xl border border-border bg-surface p-3">

                      <span className="text-text-secondary block text-[11px]">Time Remaining</span>

                      <span className="text-xl font-black text-emerald-600 dark:text-amber-400 mt-0.5 block">{fmt(seconds)}</span>

                    </div>

                  </div>



                  <div className="mt-5 flex items-center justify-end gap-2.5 border-t border-border pt-4">

                    <button

                      type="button"

                      onClick={() => setSubmitModalOpen(false)}

                      className="rounded-xl border border-border bg-background px-4 py-2 font-mono text-xs font-semibold text-text-secondary hover:text-white"

                    >

                      Continue Test

                    </button>

                    <button

                      type="button"

                      onClick={finalizeSubmission}

                      className="rounded-xl bg-[#00DDB0] px-5 py-2 font-mono text-xs font-black text-slate-950 transition hover:bg-[#00f2c3]"

                    >

                      Confirm &amp; Submit

                    </button>

                  </div>

                </div>

              </div>

            )}




          </div>

        )}



        {/* VIEW 4: EVALUATION DASHBOARD */}

        {mode === "result" && (

          <div className="py-1 space-y-2.5">

                        <div className="grid grid-cols-2 items-center gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-3">
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setMode("catalog")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-text-primary hover:border-emerald-500 dark:hover:border-amber-400 transition whitespace-nowrap"
                >
                  Back to Practice
                </button>
              </div>

              <div className="col-span-2 order-3 text-center md:col-span-1 md:order-none min-w-0">
                <h1 className="text-lg sm:text-xl font-extrabold text-text-primary tracking-tight leading-tight">
                  Session Summary
                </h1>
                <p className="font-mono text-[11px] text-text-secondary mt-0.5 truncate">
                  {activePaper?.title} • {activePaper?.shift || "Official Mode"}
                  <span className="sm:hidden"> • Attempt {attemptsCount}</span>
                </p>
              </div>

              <div className="flex items-center justify-end gap-1.5 sm:gap-2">
                <span className="hidden sm:inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-300 whitespace-nowrap">
                  Attempt {attemptsCount}
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-bold text-emerald-700 dark:border-[#00DDB0]/40 dark:bg-[#00DDB0]/15 dark:text-[#00DDB0] hover:bg-[#00DDB0] hover:text-slate-950 transition whitespace-nowrap"
                >
                  <span>📄</span>
                  <span className="hidden sm:inline">Download Mistakes Sheet PDF</span>
                  <span className="sm:hidden">PDF</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-end gap-2 px-0.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold border ${
                    scorePercent >= cutoffPercent
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                      : scorePercent >= cutoffPercent - 8
                      ? "bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300"
                      : "animate-pulse bg-rose-500/15 border-rose-500/50 text-rose-700 dark:bg-red-500/20 dark:border-red-500/40 dark:text-red-300"
                  }`}
                >
                  {scorePercent < cutoffPercent - 8 && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600 dark:bg-red-400" />
                    </span>
                  )}
                  {scorePercent >= cutoffPercent
                    ? "Expected Qualified Above Cut off"
                    : scorePercent >= cutoffPercent - 8
                    ? "Borderline Score"
                    : "Below Expected Cut off"}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="rounded-xl border border-border bg-surface px-3.5 py-2.5 shadow-sm">
                  <span className="text-[11px] text-text-secondary block">Your Net Score</span>
                  <span className="text-lg font-black text-text-primary mt-0.5 block">{netScore.toFixed(2)}</span>
                  <span className="text-[10px] text-text-secondary">out of {totalMaxMarks}</span>
                </div>
                <div className="rounded-xl border border-border bg-surface px-3.5 py-2.5 shadow-sm">
                  <span className="text-[11px] text-text-secondary block">Expected Cut off</span>
                  <span className="text-lg font-black text-amber-600 dark:text-amber-400 mt-0.5 block">{cutoffMarks}</span>
                  <span className="text-[10px] text-text-secondary">{cutoffPercent}% benchmark</span>
                </div>
                <div className="rounded-xl border border-border bg-surface px-3.5 py-2.5 shadow-sm">
                  <span className="text-[11px] text-text-secondary block">Percentile</span>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5 block">{percentile}%</span>
                  <span className="text-[10px] text-text-secondary">higher than {percentile}%</span>
                </div>
                <div className="rounded-xl border border-border bg-surface px-3.5 py-2.5 shadow-sm">
                  <span className="text-[11px] text-text-secondary block">Estimated Rank</span>
                  <span className="text-lg font-black text-indigo-600 dark:text-indigo-300 mt-0.5 block">#{estimatedRank}</span>
                  <span className="text-[10px] text-text-secondary">among 14,500 peers</span>
                </div>
              </div>
            </div>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">

              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50 dark:bg-[#0F1D1F] px-3 py-2">

                <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 leading-tight">Correct</p>

                <p className="font-mono text-xl font-black text-emerald-700 dark:text-emerald-400 mt-0.5 leading-tight">

                  {correct} <span className="text-xs text-emerald-600/70 dark:text-emerald-500/70 font-normal">/ {activeQuestions.length}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-rose-500/30 bg-rose-50 dark:border-red-500/30 dark:bg-[#1D1217] px-3 py-2">

                <p className="font-mono text-[11px] text-rose-700 dark:text-red-400 leading-tight">Incorrect</p>

                <p className="font-mono text-xl font-black text-rose-700 dark:text-red-400 mt-0.5 leading-tight">

                  {incorrect} <span className="text-xs text-rose-600/70 dark:text-red-500/70 font-normal">/ {activeQuestions.length}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface px-3 py-2">

                <p className="font-mono text-[11px] text-text-secondary leading-tight">Skipped</p>

                <p className="font-mono text-xl font-black text-text-primary mt-0.5 leading-tight">

                  {unanswered} <span className="text-xs text-slate-500 font-normal">/ {activeQuestions.length}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface px-3 py-2">

                <p className="font-mono text-[11px] text-text-secondary leading-tight">Accuracy</p>

                <p className="font-mono text-xl font-black text-text-primary mt-0.5 leading-tight">

                  {answered ? Math.round((correct / answered) * 100) : 0}%

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface px-3 py-2">

                <p className="font-mono text-[11px] text-text-secondary leading-tight">Score</p>

                <p className="font-mono text-xl font-black text-text-primary mt-0.5 leading-tight">

                  {netScore.toFixed(2)} <span className="text-xs text-slate-500 font-normal">/ {totalMaxMarks}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface px-3 py-2">

                <p className="font-mono text-[11px] text-text-secondary leading-tight">Time spent</p>

                <p className="font-mono text-xl font-black text-emerald-600 dark:text-amber-400 mt-0.5 leading-tight">

                  {fmt((activePaper?.durationMinutes || 90) * 60 - seconds)}

                </p>

              </div>

            </div>



            {/* FULL SOLUTIONS */}

            <div className="rounded-2xl border border-border bg-surface p-3.5 sm:p-4 space-y-3">

              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border pb-2.5">

                <div>

                  <h3 className="text-base font-bold text-text-primary leading-tight">Solutions and Explanations</h3>

                  <p className="font-mono text-[11px] text-text-secondary mt-0.5 leading-tight">

                    Review each question with verified official answer key and logic.

                  </p>

                </div>



                <div className="flex flex-wrap items-center gap-1.5">

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("all")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "all" ? "bg-[#00DDB0] text-slate-950 font-bold" : "border border-border bg-background text-text-secondary hover:text-text-primary dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"

                    }`}

                  >

                    All ({activeQuestions.length})

                  </button>

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("correct")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "correct" ? "bg-emerald-500 text-white font-bold" : "border border-border bg-background text-text-secondary hover:text-text-primary dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"

                    }`}

                  >

                    Correct ({correct})

                  </button>

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("incorrect")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "incorrect" ? "bg-red-500 text-white font-bold" : "border border-border bg-background text-text-secondary hover:text-text-primary dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"

                    }`}

                  >

                    Incorrect ({incorrect})

                  </button>

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("skipped")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "skipped" ? "bg-amber-400 text-slate-950 font-bold" : "border border-border bg-background text-text-secondary hover:text-text-primary dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"

                    }`}

                  >

                    Skipped ({unanswered})

                  </button>

                </div>

              </div>



<div className="space-y-3.5">

  {pageSlice.map(({ item, originalIdx }) => {

    const userAns = answers[item.id];

    const isRight = userAns === item.metadata.answerIndex;

    const isSkipped = userAns === undefined;

    const boxClass = isRight ? "rounded-2xl border border-emerald-500/35 bg-emerald-50/50 dark:border-emerald-500/30 dark:bg-[#0C1717] p-4 sm:p-5 transition" : isSkipped ? "rounded-2xl border border-border bg-background dark:border-white/10 dark:bg-[#0A0F1A] p-4 sm:p-5 transition" : "rounded-2xl border border-rose-500/35 bg-rose-50/50 dark:border-red-500/30 dark:bg-[#1A1015] p-4 sm:p-5 transition";

    const badgeClass = isRight ? "px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300" : isSkipped ? "px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300" : "px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-700 dark:bg-red-500/20 dark:text-red-300";

    return (

      <div key={`sol-${item.id}`} className={boxClass}>

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-2.5">

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs min-w-0">

            <span className="font-bold text-emerald-600 dark:text-amber-400">Question {originalIdx + 1}</span>

            <span className={badgeClass}>{isRight ? "CORRECT" : isSkipped ? "SKIPPED" : "INCORRECT"}</span>

            <span className="text-text-secondary">{item.metadata.subject} • {item.metadata.topic}</span>

          </div>

          <div className="flex items-center gap-2.5 shrink-0 ml-auto">
            <button type="button" onClick={() => toggleBookmark(item.id)} className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-300 hover:underline flex items-center gap-1">
              <span>{bookmarkedIds.includes(item.id) ? "★ Saved" : "☆ Bookmark"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReportTargetQuestion(item);
                setSelectedIssueType("Wrong Answer Key");
                setReportComment("");
                setReportModalOpen(true);
              }}
              className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-text-secondary transition hover:border-rose-400 hover:text-rose-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-red-400/50 dark:hover:text-red-300 flex items-center gap-1"
            >
              <span>⚑</span>
              <span>Report</span>
            </button>
          </div>

        </div>

        <p className="mt-3 text-sm sm:text-base font-semibold text-text-primary leading-relaxed whitespace-pre-line">{item.metadata.question}</p>

        <div className="mt-3.5 space-y-2 font-mono text-xs">

          {item.metadata.options.map((opt, oIdx) => {

            const isCorrectKey = oIdx === item.metadata.answerIndex;

            const isYourChoice = oIdx === userAns;

            const optClass = isCorrectKey ? "border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200 font-bold ring-1 ring-emerald-500/35" : isYourChoice && !isCorrectKey ? "border-rose-500 bg-rose-500/10 text-rose-900 dark:border-red-500 dark:bg-red-500/15 dark:text-red-200 font-bold" : "border-border bg-surface text-text-secondary dark:border-white/5 dark:bg-slate-950/40 dark:text-slate-400";

            return (

              <div key={`sol-opt-${item.id}-${oIdx}`} className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${optClass}`}>

                <span>{String.fromCharCode(65 + oIdx)}. {opt}</span>

                {isCorrectKey && <span className="text-emerald-700 dark:text-emerald-400 font-bold shrink-0 whitespace-nowrap">Official Key</span>}

                {isYourChoice && !isCorrectKey && <span className="text-rose-700 dark:text-red-400 font-bold shrink-0 whitespace-nowrap">Your Choice</span>}

              </div>

            );

          })}

        </div>

        <div className="mt-3.5 rounded-xl border border-emerald-500/25 bg-emerald-500/5 dark:border-emerald-500/20 dark:bg-emerald-950/20 p-3 sm:p-3.5 font-mono text-xs text-text-secondary">

          <p className="font-bold text-emerald-700 dark:text-emerald-400 mb-1">Verified Explanation:</p>

          <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-text-primary">{item.metadata.explanation || "Official answer key verified by examination authorities."}</p>

          {(() => {
            const distractors = item.metadata.options
              .map((optText: string, optIdx: number) => {
                if (optIdx === item.metadata.answerIndex) return null;
                const reason = getDistractorReason({
                  question: item.metadata.question,
                  options: item.metadata.options,
                  correctIndex: item.metadata.answerIndex,
                  wrongIndex: optIdx,
                  explanation: item.metadata.explanation,
                  optionExplanations: (item.metadata as any).optionExplanations,
                  subject: item.metadata.subject,
                  topic: item.metadata.topic,
                });
                if (!reason) return null;
                return { optText, optIdx, reason };
              })
              .filter(Boolean) as Array<{ optText: string; optIdx: number; reason: string }>;

            if (distractors.length === 0) return null;

            const isDistractorOpen = !!openDistractorIds[item.id];

            return (
              <div className="mt-3 border-t border-emerald-500/20 pt-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDistractorIds((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id],
                    }))
                  }
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
                    isDistractorOpen
                      ? "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:border-rose-400/50 dark:bg-rose-500/15 dark:text-rose-200"
                      : "border-border bg-surface text-rose-600 hover:border-rose-400/50 hover:bg-rose-500/10 dark:border-white/10 dark:bg-slate-900/90 dark:text-rose-300"
                  }`}
                >
                  <span>Why Other Options Are Incorrect</span>
                  <span className="rounded bg-rose-500/10 px-1.5 py-0.5 text-[10px] text-rose-700 dark:bg-white/10 dark:text-slate-300">
                    {distractors.length}
                  </span>
                  <span>{isDistractorOpen ? "▴" : "▾"}</span>
                </button>

                {isDistractorOpen && (
                  <div className="mt-3 space-y-2">
                    {distractors.map(({ optText, optIdx, reason }) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const isPickedWrong = optIdx === userAns;
                      return (
                        <div
                          key={`distractor-${item.id}-${optIdx}`}
                          className={`rounded-lg border px-3 py-2 text-xs ${
                            isPickedWrong
                              ? "border-rose-500/35 bg-rose-500/10 text-rose-900 dark:border-red-500/40 dark:bg-red-950/25 dark:text-red-200"
                              : "border-border bg-surface text-text-secondary dark:border-white/5 dark:bg-slate-950/50 dark:text-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold">
                            <span className={isPickedWrong ? "text-rose-700 dark:text-red-300" : "text-text-primary"}>
                              Option {letter}: {optText}
                            </span>
                            {isPickedWrong && (
                              <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] text-rose-700 dark:bg-red-500/20 dark:text-red-300">
                                Your Choice
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-sans text-xs leading-relaxed text-text-secondary">
                            {reason}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}

        </div>

      </div>

    );

  })}

</div>

{totalPages > 1 && (

  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 font-mono text-xs">

    <button type="button" disabled={safePage <= 1} onClick={() => setSolutionPage((p) => Math.max(1, p - 1))} className="rounded-xl border border-border bg-surface px-4 py-2 font-bold text-text-primary hover:border-emerald-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white disabled:opacity-40 transition">← Previous 10</button>

    <div className="flex flex-wrap items-center gap-1.5">

      <span className="rounded-xl border border-border bg-surface px-3 py-1.5 font-mono text-xs font-bold text-text-primary">Page {safePage} of {totalPages}</span>

    </div>

    <button type="button" disabled={safePage >= totalPages} onClick={() => setSolutionPage((p) => Math.min(totalPages, p + 1))} className="rounded-xl border border-border bg-surface px-4 py-2 font-bold text-text-primary hover:border-emerald-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white disabled:opacity-40 transition">Next 10 →</button>

  </div>

)}

            </div>

          </div>

        )}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => {
            setReportModalOpen(false);
            setReportTargetQuestion(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Review Desk
                </p>
                <h3 className="font-mono text-sm font-black text-slate-900 dark:text-slate-100">
                  ⚑ Report Question
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReportModalOpen(false);
                  setReportTargetQuestion(null);
                }}
                className="rounded-lg px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
                <p className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {activePaper?.exam} • {(reportTargetQuestion || q)?.metadata?.subject || "General"}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-700 line-clamp-2 dark:text-slate-200">
                  {(reportTargetQuestion || q)?.metadata?.question || "Selected Question"}
                </p>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Select Issue Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Wrong Answer Key",
                    "Typo / Spelling",
                    "Wrong Explanation",
                    "Incomplete Question",
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedIssueType(type)}
                      className={`rounded-lg border px-2.5 py-2 text-left font-mono text-[11px] font-bold transition ${
                        selectedIssueType === type
                          ? "border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Comment / Details
                </label>
                <textarea
                  value={reportComment}
                  onChange={(e) => setReportComment(e.target.value)}
                  rows={3}
                  placeholder="Write what looks wrong..."
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-900 outline-none focus:border-rose-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setReportModalOpen(false);
                    setReportTargetQuestion(null);
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-mono text-xs font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReportSubmit}
                  className="rounded-xl bg-rose-600 px-4 py-2 font-mono text-xs font-bold text-white transition hover:bg-rose-700"
                >
                  Submit Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      </div>

      </div>

  );

}







export default PyqPage;

