"use client";
import { getDistractorReason } from "../utils/distractorExplanation";




import "@/app/homepage-premium.css";

import { Suspense, useEffect, useMemo, useState, useRef } from "react";

import { useSearchParams } from "next/navigation";

import { getContent } from "@/lib/api";

import { supabase } from "@/lib/supabase";

import { odishaPoliceSi2023Paper1Questions } from "@/data/odishaPoliceSi2023Paper1";

import { odishaPoliceSi2023Paper2Questions } from "@/data/odishaPoliceSi2023Paper2";
import { opscAgAso2025Paper1Questions } from "@/data/opscAgAso2025Paper1";
import { opscAso2022Paper1Questions } from "@/data/opscAso2022Paper1";
import { opscAso2019Paper1Questions } from "@/data/opscAso2019Paper1";
import { opscAso2019Paper2Questions } from "@/data/opscAso2019Paper2";
import { opscAso2019Paper3Questions } from "@/data/opscAso2019Paper3";
import { opscAso2022Paper2Questions } from "@/data/opscAso2022Paper2";
import { opscAso2022Paper3Questions } from "@/data/opscAso2022Paper3";
import { opscAgAso2025Paper2Questions } from "@/data/opscAgAso2025Paper2";
import { opscAgAso2025Paper3Questions } from "@/data/opscAgAso2025Paper3";
import { osscCgl2022Shift1Questions } from "@/data/osscCgl2022Shift1";
import { osscCgl2022Shift2Questions } from "@/data/osscCgl2022Shift2";
import { osscCgl2022Oct19Shift1Questions } from "@/data/osscCgl2022Oct19Shift1";
import { osscCgl2022Oct19Shift2Questions } from "@/data/osscCgl2022Oct19Shift2";
import { osscCgl2022Oct20Shift1Questions } from "@/data/osscCgl2022Oct20Shift1";
import { osscCgl2022Oct20Shift2Questions } from "@/data/osscCgl2022Oct20Shift2";
import { osscCgl2022Oct15Shift1Questions } from "@/data/osscCgl2022Oct15Shift1";
import { osscCgl2022Oct15Shift2Questions } from "@/data/osscCgl2022Oct15Shift2";
import { osscCgl2022Oct17Shift1Questions } from "@/data/osscCgl2022Oct17Shift1";
import { osscCgl2022Oct17Shift2Questions } from "@/data/osscCgl2022Oct17Shift2";
import { osscCgl2022Oct13Shift1Questions } from "@/data/osscCgl2022Oct13Shift1";
import { osscCgl2022Oct13Shift2Questions } from "@/data/osscCgl2022Oct13Shift2";
import { osscCgl2022Oct14Shift1Questions } from "@/data/osscCgl2022Oct14Shift1";
import { osscCgl2022Oct14Shift2Questions } from "@/data/osscCgl2022Oct14Shift2";
import { osscCgl2022Oct12Shift1Questions } from "@/data/osscCgl2022Oct12Shift1";
import { osscCgl2022Oct12Shift2Questions } from "@/data/osscCgl2022Oct12Shift2";
import { osscCgl2022Oct11Shift1Questions } from "@/data/osscCgl2022Oct11Shift1";
import { osscCgl2022Oct11Shift2Questions } from "@/data/osscCgl2022Oct11Shift2";
import { osscCgl2023May14Questions } from "@/data/osscCgl2023May14";
import { osscCgl2023MainsMathQuestions } from "@/data/osscCgl2023MainsMath";
import { osscCgl2023MainsGkQuestions } from "@/data/osscCgl2023MainsGk";
import { osscCgl2023MainsOdiaEngQuestions } from "@/data/osscCgl2023MainsOdiaEng";
import { osscCgl2024June23Questions } from "@/data/osscCgl2024June23";
import { osscCgl2024MainsGsQuestions } from "@/data/osscCgl2024MainsGs";
import { osscCgl2024MainsMathQuestions } from "@/data/osscCgl2024MainsMath";
import { osscCgl2024MainsLangQuestions } from "@/data/osscCgl2024MainsLang";
import { osscCgl2024Oct20Questions } from "@/data/osscCgl2024Oct20";
import { osscCgl2025MainsGsQuestions } from "@/data/osscCgl2025MainsGs";
import { osscCgl2025MainsLangQuestions } from "@/data/osscCgl2025MainsLang";
import { osscCgl2025MainsMathQuestions } from "@/data/osscCgl2025MainsMath";
import { osscCgl2026Apr19Questions } from "@/data/osscCgl2026Apr19";
import { osscCgl2026MainsCompQuestions } from "@/data/osscCgl2026MainsComp";
import { osscCgl2026MainsLangQuestions } from "@/data/osscCgl2026MainsLang";
import { osscCgl2026MainsMathQuestions } from "@/data/osscCgl2026MainsMath";
import { osscCgl2026MainsGsQuestions } from "@/data/osscCgl2026MainsGs";
import { ossscRi2021ComputerQuestions } from "@/data/ossscRi2021Computer";
import { ossscRi2021OdiaQuestions } from "@/data/ossscRi2021Odia";
import { ossscRi2021EnglishQuestions } from "@/data/ossscRi2021English";
import { ossscRi2021MathQuestions } from "@/data/ossscRi2021Math";
import { ossscRi2026May28Questions } from "@/data/ossscRi2026May28";
import { ossscRi2021GkQuestions } from "@/data/ossscRi2021Gk";
import { ossscRi2026Jun05Questions } from "@/data/ossscRi2026Jun05";
import { cuetPgSociology2023Shift3Questions } from "@/data/cuetPgSociology2023Shift3";
import { cuetPgSociology2026Shift2Questions } from "@/data/cuetPgSociology2026Shift2";
import { cuetPgSociology2024Shift1Questions } from "@/data/cuetPgSociology2024Shift1";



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
  { id: "ossc-cgl-2022-shift1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 18 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "Shift 1", shift: "18 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-shift2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 18 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "Shift 2", shift: "18 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "Shift 1 - Mathematics", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "Shift 1 - Reasoning", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "Shift 1 - Odia Language", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "Shift 1 - English", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "Shift 1 - General Knowledge", shift: "18 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 1 Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "Shift 1 - Computer Awareness", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "Shift 2 - Mathematics", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "Shift 2 - Reasoning", shift: "18 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "Shift 2 - Odia Language", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "Shift 2 - English", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "Shift 2 - General Knowledge", shift: "18 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 Shift 2 Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "Shift 2 - Computer Awareness", shift: "18 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 19 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "19 Oct 2022 Shift 1", shift: "19 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Mathematics", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Reasoning", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Odia Language", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - English", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - General Knowledge", shift: "19 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 1 - Computer Awareness", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 19 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "19 Oct 2022 Shift 2", shift: "19 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Mathematics", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Reasoning", shift: "19 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Odia Language", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - English", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - General Knowledge", shift: "19 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-19oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (19 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "19 Oct 2022 Shift 2 - Computer Awareness", shift: "19 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 20 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "20 Oct 2022 Shift 1", shift: "20 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Mathematics", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Reasoning", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Odia Language", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - English", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - General Knowledge", shift: "20 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 1 - Computer Awareness", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 20 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "20 Oct 2022 Shift 2", shift: "20 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Mathematics", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Reasoning", shift: "20 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Odia Language", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - English", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - General Knowledge", shift: "20 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-20oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (20 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "20 Oct 2022 Shift 2 - Computer Awareness", shift: "20 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 15 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "15 Oct 2022 Shift 1", shift: "15 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Mathematics", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Reasoning", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Odia Language", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - English", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - General Knowledge", shift: "15 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 1 - Computer Awareness", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 15 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "15 Oct 2022 Shift 2", shift: "15 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Mathematics", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Reasoning", shift: "15 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Odia Language", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - English", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - General Knowledge", shift: "15 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-15oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (15 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "15 Oct 2022 Shift 2 - Computer Awareness", shift: "15 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 17 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "17 Oct 2022 Shift 1", shift: "17 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Mathematics", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Reasoning", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Odia Language", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - English", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - General Knowledge", shift: "17 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 1 - Computer Awareness", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 17 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "17 Oct 2022 Shift 2", shift: "17 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Mathematics", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Reasoning", shift: "17 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Odia Language", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - English", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - General Knowledge", shift: "17 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-17oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (17 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "17 Oct 2022 Shift 2 - Computer Awareness", shift: "17 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 13 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "13 Oct 2022 Shift 1", shift: "13 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Mathematics", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Reasoning", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Odia Language", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - English", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - General Knowledge", shift: "13 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 1 - Computer Awareness", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 13 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "13 Oct 2022 Shift 2", shift: "13 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Mathematics", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Reasoning", shift: "13 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Odia Language", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - English", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - General Knowledge", shift: "13 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-13oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (13 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "13 Oct 2022 Shift 2 - Computer Awareness", shift: "13 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 14 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "14 Oct 2022 Shift 1", shift: "14 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Mathematics", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Reasoning", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Odia Language", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - English", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - General Knowledge", shift: "14 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 1 - Computer Awareness", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 14 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "14 Oct 2022 Shift 2", shift: "14 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Mathematics", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Reasoning", shift: "14 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Odia Language", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - English", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - General Knowledge", shift: "14 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-14oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (14 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "14 Oct 2022 Shift 2 - Computer Awareness", shift: "14 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 12 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "12 Oct 2022 Shift 1", shift: "12 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Mathematics", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Reasoning", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Odia Language", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - English", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - General Knowledge", shift: "12 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 1 - Computer Awareness", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 12 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "12 Oct 2022 Shift 2", shift: "12 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Mathematics", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Reasoning", shift: "12 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Odia Language", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - English", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - General Knowledge", shift: "12 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-12oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (12 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "12 Oct 2022 Shift 2 - Computer Awareness", shift: "12 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 11 Oct 2022 (Shift 1 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "11 Oct 2022 Shift 1", shift: "11 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Mathematics", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Reasoning", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Odia Language", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - English", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - General Knowledge", shift: "11 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s1-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 1) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 1 - Computer Awareness", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-full", exam: "OSSC CGL", title: "OSSC CGL 2021 Official Paper: 11 Oct 2022 (Shift 2 Full Paper)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2022", paper: "11 Oct 2022 Shift 2", shift: "11 Oct 2022 Official", questionsCount: 200, durationMinutes: 180, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-math", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Mathematics Official PYQ Set", subject: "Mathematics", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Mathematics", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-reas", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Reasoning", shift: "11 Oct 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-odia", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Odia Language", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-eng", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) English Language Official PYQ Set", subject: "English", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - English", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-gk", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) General Knowledge Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - General Knowledge", shift: "11 Oct 2022 Official", questionsCount: 40, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2022-11oct-s2-comp", exam: "OSSC CGL", title: "OSSC CGL 2022 (11 Oct 2022 Shift 2) Computer Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2022", paper: "11 Oct 2022 Shift 2 - Computer Awareness", shift: "11 Oct 2022 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 75, isBilingual: false },
  { id: "ossc-cgl-2023-14may-full", exam: "OSSC CGL", title: "OSSC CGL 2022-23 Official Paper: 14 May 2023 (Full Paper - 150 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2023", paper: "14 May 2023 Official", shift: "14 May 2023 Official", questionsCount: 150, durationMinutes: 150, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2023-14may-math", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Arithmetic Official PYQ Set", subject: "Mathematics", category: "subject", year: "2023", paper: "14 May 2023 Official - Mathematics", shift: "14 May 2023 Official", questionsCount: 45, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2023-14may-reas", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Logical Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2023", paper: "14 May 2023 Official - Reasoning", shift: "14 May 2023 Official", questionsCount: 36, durationMinutes: 36, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2023-14may-comp", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Computer & Internet Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2023", paper: "14 May 2023 Official - Computer Awareness", shift: "14 May 2023 Official", questionsCount: 21, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2023-14may-gk", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Current Affairs & GK Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2023", paper: "14 May 2023 Official - General Knowledge", shift: "14 May 2023 Official", questionsCount: 18, durationMinutes: 18, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2023-14may-di", exam: "OSSC CGL", title: "OSSC CGL 2023 (14 May 2023) Data Interpretation Official PYQ Set", subject: "Data Interpretation", category: "subject", year: "2023", paper: "14 May 2023 Official - Data Interpretation", shift: "14 May 2023 Official", questionsCount: 30, durationMinutes: 31, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2023-mains-math", exam: "OSSC CGL", title: "OSSC CGL 2023 Mains Official Paper: Mathematics (100 Qs - Set A)", subject: "Mathematics", category: "pyq", year: "2023", paper: "2023 Mains Mathematics Official", shift: "2023 Mains Official", questionsCount: 100, durationMinutes: 120, marksPerQuestion: 2, negativeMark: 0.25, expectedCutoffPercent: 60, isBilingual: false },
  { id: "ossc-cgl-2023-mains-gs", exam: "OSSC CGL", title: "OSSC CGL 2023 Mains Official Paper: General Studies (Constitution, Economy, History & Environment)", subject: "General Knowledge", category: "pyq", year: "2023", paper: "2023 Mains General Studies Official", shift: "2023 Mains Official", questionsCount: 34, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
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
  { id: "ossc-cgl-2024-mains-eng", exam: "OSSC CGL", title: "OSSC CGL 2024 (01 Sep 2024) Mains General English Official PYQ Set", subject: "English", category: "subject", year: "2024", paper: "2024 Mains Language Official - English", shift: "2024 Mains Official", questionsCount: 40, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-mains-odia", exam: "OSSC CGL", title: "OSSC CGL 2024 (01 Sep 2024) Mains Odia Language Official PYQ Set", subject: "Odia Language", category: "subject", year: "2024", paper: "2024 Mains Language Official - Odia Language", shift: "2024 Mains Official", questionsCount: 40, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-full", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Official Paper: 20 Oct 2024 (Full Paper - 150 Qs)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2024", paper: "20 Oct 2024 Official", shift: "20 Oct 2024 Official", questionsCount: 150, durationMinutes: 150, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-math", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Arithmetic Official PYQ Set", subject: "Mathematics", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Mathematics", shift: "20 Oct 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-di", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Data Interpretation Official PYQ Set", subject: "Data Interpretation", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Data Interpretation", shift: "20 Oct 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-reas", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Logical Reasoning Official PYQ Set", subject: "Reasoning", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Reasoning", shift: "20 Oct 2024 Official", questionsCount: 30, durationMinutes: 30, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-gk", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Current Events & GK Official PYQ Set", subject: "General Knowledge", category: "subject", year: "2024", paper: "20 Oct 2024 Official - General Knowledge", shift: "20 Oct 2024 Official", questionsCount: 40, durationMinutes: 40, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2024-20oct-comp", exam: "OSSC CGL", title: "OSSC CGL 2024-25 (20 Oct 2024) Computer & Internet Awareness Official PYQ Set", subject: "Computer Awareness", category: "subject", year: "2024", paper: "20 Oct 2024 Official - Computer Awareness", shift: "20 Oct 2024 Official", questionsCount: 20, durationMinutes: 20, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "ossc-cgl-2025-mains-gs", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains Official Paper: General Studies (100 Qs - Set B, Revised Key)", subject: "General Knowledge", category: "pyq", year: "2025", paper: "2025 Mains General Studies Official", shift: "2025 Mains Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 62, isBilingual: false },
  { id: "ossc-cgl-2025-mains-lang-full", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains Official Paper: Language (Odia & General English - 80 Qs, Revised Key)", subject: "All Subjects (Full Shift)", category: "pyq", year: "2025", paper: "2025 Mains Language Official", shift: "2025 Mains Official", questionsCount: 80, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "ossc-cgl-2025-mains-odia", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains Odia Language Official PYQ Set (40 Qs)", subject: "Odia Language", category: "subject", year: "2025", paper: "2025 Mains Language Official - Odia Language", shift: "2025 Mains Official", questionsCount: 40, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "ossc-cgl-2025-mains-eng", exam: "OSSC CGL", title: "OSSC CGL 2024-25 Mains General English Official PYQ Set (40 Qs)", subject: "English", category: "subject", year: "2025", paper: "2025 Mains Language Official - English", shift: "2025 Mains Official", questionsCount: 40, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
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
  { id: "opsc-aso-2022-p2-reasoning", exam: "OPSC ASO", title: "OPSC ASO 2022 Reasoning & Mental Ability Official PYQ Set (Paper 2A)", subject: "Reasoning & Aptitude", category: "subject", year: "2022", paper: "Paper 2", shift: "27 Aug 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
    { id: "opsc-aso-2022-p3-combined", exam: "OPSC ASO", title: "OPSC ASO 2022 Official Paper 3: English & Odia Language (Series A)", subject: "Language Core", category: "pyq", year: "2022", paper: "Paper 3", shift: "27 Aug 2022 Official", questionsCount: 200, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
  { id: "opsc-aso-2022-p3-english", exam: "OPSC ASO", title: "OPSC ASO 2022 English Language Official PYQ Set (Paper 3A)", subject: "English Language", category: "subject", year: "2022", paper: "Paper 3", shift: "27 Aug 2022 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
    { id: "opsc-aso-2019-p1-gs", exam: "OPSC ASO", title: "OPSC ASO 2019 Official Paper 1: General Awareness (Series B)", subject: "General Awareness", category: "pyq", year: "2019", paper: "Paper 1", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
    { id: "opsc-aso-2019-p2-combined", exam: "OPSC ASO", title: "OPSC ASO 2019 Official Paper 2: Reasoning & Mathematics (Series B)", subject: "Reasoning & Mathematics", category: "pyq", year: "2019", paper: "Paper 2", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 66, isBilingual: false },
  { id: "opsc-aso-2019-p2-reasoning", exam: "OPSC ASO", title: "OPSC ASO 2019 Reasoning & Mental Ability Official PYQ Set (Paper 2A)", subject: "Reasoning & Aptitude", category: "subject", year: "2019", paper: "Paper 2", shift: "20 Jan 2019 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
    { id: "opsc-aso-2019-p3-combined", exam: "OPSC ASO", title: "OPSC ASO 2019 Official Paper 3: English & Odia Language (Series B)", subject: "Language Core", category: "pyq", year: "2019", paper: "Paper 3", shift: "20 Jan 2019 Official", questionsCount: 200, durationMinutes: 120, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 66, isBilingual: false },
  { id: "opsc-aso-2019-p3-english", exam: "OPSC ASO", title: "OPSC ASO 2019 English Language Official PYQ Set (Paper 3A)", subject: "English Language", category: "subject", year: "2019", paper: "Paper 3", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "opsc-aso-2019-p3-odia", exam: "OPSC ASO", title: "OPSC ASO 2019 Odia Language Official PYQ Set (Paper 3B)", subject: "Odia Language", category: "subject", year: "2019", paper: "Paper 3", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 70, isBilingual: false },
  { id: "opsc-aso-2019-p2-mathematics", exam: "OPSC ASO", title: "OPSC ASO 2019 Mathematics Official PYQ Set (Paper 2B)", subject: "Mathematics", category: "subject", year: "2019", paper: "Paper 2", shift: "20 Jan 2019 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "opsc-aso-2019-p1-gs-subject", exam: "OPSC ASO", title: "OPSC ASO 2019 General Awareness Official PYQ Set (Paper 1)", subject: "General Awareness", category: "subject", year: "2019", paper: "Paper 1", shift: "20 Jan 2019 Official", questionsCount: 100, durationMinutes: 90, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 65, isBilingual: false },
  { id: "opsc-aso-2022-p3-odia", exam: "OPSC ASO", title: "OPSC ASO 2022 Odia Language Official PYQ Set (Paper 3B)", subject: "Odia Language", category: "subject", year: "2022", paper: "Paper 3", shift: "27 Aug 2022 Official", questionsCount: 100, durationMinutes: 60, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 72, isBilingual: false },
  { id: "opsc-aso-2022-p2-mathematics", exam: "OPSC ASO", title: "OPSC ASO 2022 Mathematics Official PYQ Set (Paper 2B)", subject: "Mathematics", category: "subject", year: "2022", paper: "Paper 2", shift: "27 Aug 2022 Official", questionsCount: 50, durationMinutes: 45, marksPerQuestion: 1, negativeMark: 0.25, expectedCutoffPercent: 68, isBilingual: false },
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

  { 

    id: "opsi-2019-p1-official", 

    exam: "Odisha Police SI", 

    title: "Paper 1: English & Odia", 

    subject: "General English and Odia Language", 

    category: "pyq", 

    year: "2019", 

    paper: "Paper 1", 

    shift: "Exam 30 Oct 2022", 

    questionsCount: 100, 

    durationMinutes: 90,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 66,

    isBilingual: false

  },

  { 

    id: "opsi-2019-p2-official", 

    exam: "Odisha Police SI", 

    title: "Paper 2: General Studies", 

    subject: "General Studies, Reasoning & Computer Literacy", 

    category: "pyq", 

    year: "2019", 

    paper: "Paper 2", 

    shift: "Exam 30 Oct 2022", 

    questionsCount: 200, 

    durationMinutes: 180,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 62,

    isBilingual: true

  },

  { 

    id: "opsi-2019-p3-official", 

    exam: "Odisha Police SI", 

    title: "Odisha Police SI CPSE 2019 Paper 3 Technical Physics & Chemistry", 

    subject: "Physics and Chemistry Technical Paper", 

    category: "pyq", 

    year: "2019", 

    paper: "Paper 3", 

    shift: "Technical Session", 

    questionsCount: 200, 

    durationMinutes: 180,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 60,

    isBilingual: false

  },

  // 2018 PAPERS (EXAM HELD ON 06 JULY 2022)

  { 

    id: "opsi-2018-p1-06july", 

    exam: "Odisha Police SI", 

    title: "Paper 1: English & Odia (Shift 1)", 

    subject: "General English and Odia Comprehension", 

    category: "pyq", 

    year: "2018", 

    paper: "Paper 1", 

    shift: "Shift 1 • 06 Jul 22", 

    questionsCount: 100, 

    durationMinutes: 90,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 65,

    isBilingual: false

  },

  { 

    id: "opsi-2018-p2-06july", 

    exam: "Odisha Police SI", 

    title: "Paper 2: General Studies (Shift 2)", 

    subject: "General Studies, Mental Ability & Computer Literacy", 

    category: "pyq", 

    year: "2018", 

    paper: "Paper 2", 

    shift: "Shift 2 • 06 Jul 22", 

    questionsCount: 200, 

    durationMinutes: 180,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 62,

    isBilingual: true

  },

  // 2018 PAPERS (EXAM HELD ON 02 JULY 2022)

  { 

    id: "opsi-2018-p1-02july", 

    exam: "Odisha Police SI", 

    title: "Paper 1: English & Odia (Shift 1)", 

    subject: "General English and Odia Comprehension", 

    category: "pyq", 

    year: "2018", 

    paper: "Paper 1", 

    shift: "Shift 1 • 02 Jul 22", 

    questionsCount: 100, 

    durationMinutes: 90,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 65,

    isBilingual: false

  },

  { 

    id: "opsi-2018-p2-02july", 

    exam: "Odisha Police SI", 

    title: "Paper 2: General Studies (Shift 2)", 

    subject: "General Studies, Reasoning & Computer Literacy", 

    category: "pyq", 

    year: "2018", 

    paper: "Paper 2", 

    shift: "Shift 2 • 02 Jul 22", 

    questionsCount: 200, 

    durationMinutes: 180,

    marksPerQuestion: 1,

    negativeMark: 0.25,

    expectedCutoffPercent: 62,

    isBilingual: true

  },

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

  {

    id: "opsi-2019-p1-q1",

    title: "ସ୍ବାଧୀନତାର ନାମ ଗ୍ରହଣ କରିବାର ଅଧିକାର",

    metadata: {

      examName: "Odisha Police SI",

      subject: "Odia Language",

      topic: "Odia Comprehension",

      year: "2019",

      paper: "Paper 1",

      question: "ସ୍ବାଧୀନତାର ନାମ ଗ୍ରହଣ କରିବାର ଅଧିକାର କେଉଁ ବ୍ୟକ୍ତିର ରହିଛି?",

      options: [

        "ପାର୍ଥିବ ସୁଖ ସମୃଦ୍ଧି - ସଂସାରରେ ଯଶ ଓ ସୁଖ୍ୟାତି ଥିବା ବ୍ୟକ୍ତି ।",

        "ବିବେକର ଆଦେଶ ଓ ଈଶ୍ବରଙ୍କ ସତ୍ୟକୁ ଗ୍ରହଣ କରୁଥିବା ବ୍ୟକ୍ତି ।",

        "ଜନ ସାଧାରଣଙ୍କ ପ୍ରଶଂସା ଯାହା ନିକଟରେ ଅଧିକ ମୂଲ୍ୟବାନ ବ୍ୟକ୍ତି ।",

        "ସଂସାରର ଦୁଃଖକଷ୍ଟରେ ଭୟାତୁର ବ୍ୟକ୍ତି ।"

      ],

      answerIndex: 1,

      explanation: "Official Key: Option B (ବିବେକର ଆଦେଶ ଓ ଈଶ୍ବରଙ୍କ ସତ୍ୟକୁ ଗ୍ରହଣ କରୁଥିବା ବ୍ୟକ୍ତି)।"

    }

  },

  {

    id: "opsi-2019-p2-q1",

    title: "Father of Green Revolution in India",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General Studies",

      topic: "Indian Agriculture",

      year: "2019",

      paper: "Paper 2",

      question: "Who is known as 'Indian Father of Green Revolution'?",

      question_or: "ଭାରତରେ 'ସବୁଜ ବିପ୍ଳବର ଜନକ' ଭାବରେ କିଏ ପରିଚିତ?",

      options: [

        "M. S. Swaminathan",

        "M. K. Narayanaswami",

        "H. K. Firodia",

        "P. N. Mehra"

      ],

      options_or: [

        "ଏମ୍. ଏସ୍. ସ୍ୱାମୀନାଥନ୍",

        "ଏମ୍. କେ. ନାରାୟଣସ୍ୱାମୀ",

        "ଏଚ୍. କେ. ଫିରୋଦିଆ",

        "ପି. ଏନ୍. ମେହେରା"

      ],

      answerIndex: 0,

      explanation: "Official Key: Option A (M. S. Swaminathan led the Green Revolution in India)."

    }

  },

  // 2018 PAPERS (06 JULY 2022 SHIFT 1 - PAPER 1)

  {

    id: "opsi-2018-06july-p1-q1",

    title: "Homi Bhabha childhood behavior",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General English",

      topic: "Reading Comprehension",

      year: "2018",

      paper: "Paper 1",

      question: "As a child, Homi was:",

      options: [

        "lazy",

        "unhealthy",

        "overactive for his age",

        "difficult to handle"

      ],

      answerIndex: 2,

      explanation: "Official Key: Option C (overactive for his age). As stated in the passage: Homi had a super active brain and slept much less than children of his age."

    }

  },

  {

    id: "opsi-2018-06july-p1-q12",

    title: "Antonym of Venal",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General English",

      topic: "Vocabulary",

      year: "2018",

      paper: "Paper 1",

      question: "Choose the option that is opposite in meaning to the word - Venal:",

      options: [

        "vicious",

        "corrupt",

        "venial",

        "noble"

      ],

      answerIndex: 3,

      explanation: "Official Key: Option D (noble). Venal means open to bribery or corrupt; its antonym is noble or honorable."

    }

  },

  {

    id: "opsi-2018-06july-p1-q27",

    title: "Person who does not believe in God",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General English",

      topic: "One Word Substitution",

      year: "2018",

      paper: "Paper 1",

      question: "What is a person who does not believe in God called?",

      options: [

        "Atheist",

        "Ascetic",

        "Lunatic",

        "Anarchist"

      ],

      answerIndex: 0,

      explanation: "Official Key: Option A (Atheist). A person who does not believe in the existence of God or gods is an atheist."

    }

  },

  {

    id: "opsi-2018-06july-p1-q28",

    title: "Hit the sack meaning",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General English",

      topic: "Idioms & Phrases",

      year: "2018",

      paper: "Paper 1",

      question: "'Hit the sack' means:",

      options: [

        "Go to bed or go to sleep",

        "Box the bag",

        "Hit the potato sack with a stick",

        "Throw the sack to the floor"

      ],

      answerIndex: 0,

      explanation: "Official Key: Option A (Go to bed or go to sleep). It is an informal idiom meaning to prepare for sleep."

    }

  },

  {

    id: "opsi-2018-06july-p1-q73",

    title: "Look two bulls are fighting translation",

    metadata: {

      examName: "Odisha Police SI",

      subject: "Odia Language",

      topic: "Translation",

      year: "2018",

      paper: "Paper 1",

      question: "Look, two bulls are fighting. ସଠିକ ଅନୁବାଦ ଚିହ୍ନାଅ:",

      options: [

        "ଦେଖ ଦୁଇଟା ଷଣ୍ଢ ଲଢେଇ କରୁଛନ୍ତି|",

        "ଦୁଇଟା ଷଣ୍ଢ ଲଢେଇ କରୁଥିଲେ।",

        "ଦେଖ ଦୁଇଟା ବଳଦ ଲଢେଇ କରିଥିଲେ|",

        "ଦେଖ ଦୁଇଟା ଗାଈ ଲଢେଇ କରୁଛନ୍ତି|"

      ],

      answerIndex: 0,

      explanation: "Official Key: Option A (ଦେଖ ଦୁଇଟା ଷଣ୍ଢ ଲଢେଇ କରୁଛନ୍ତି|)."

    }

  },

  {

    id: "opsi-2018-06july-p1-q94",

    title: "ଯିଏ ବିଧାନ କରେ ଏକ ପଦରେ ପ୍ରକାଶ",

    metadata: {

      examName: "Odisha Police SI",

      subject: "Odia Language",

      topic: "Odia Byakarana",

      year: "2018",

      paper: "Paper 1",

      question: "ଏକ ପଦରେ ପ୍ରକାଶ କର : ଯିଏ ବିଧାନ କରେ",

      options: [

        "ଇଶ୍ୱର",

        "ବିଧାୟକ",

        "ବିଧାତା",

        "ପଣ୍ଡିତ"

      ],

      answerIndex: 2,

      explanation: "Official Key: Option C (ବିଧାତା). ଯିଏ ବିଧାନ କରେ ତାକୁ ବିଧାତା କୁହାଯାଏ।"

    }

  },

  // 2018 PAPERS (06 JULY 2022 SHIFT 2 - PAPER 2)

  {

    id: "opsi-2018-06july-p2-q1",

    title: "UN Year of 2016",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General Studies",

      topic: "Current Affairs & International Years",

      year: "2018",

      paper: "Paper 2",

      question: "UN year of 2016 was celebrated as:",

      question_or: "ମିଳିତ ଜାତିସଂଘ ଦ୍ୱାରା ୨୦୧୬ ବର୍ଷ କେଉଁ ଭାବରେ ପାଳନ କରାଯାଇଥିଲା?",

      options: [

        "International year of pulses",

        "International year of water",

        "International year of health",

        "International year of millets"

      ],

      options_or: [

        "ଅନ୍ତର୍ଜାତୀୟ ଡାଲି ଜାତୀୟ ଶସ୍ୟ ବର୍ଷ",

        "ଅନ୍ତର୍ଜାତୀୟ ଜଳ ବର୍ଷ",

        "ଅନ୍ତର୍ଜାତୀୟ ସ୍ୱାସ୍ଥ୍ୟ ବର୍ଷ",

        "ଅନ୍ତର୍ଜାତୀୟ ମାଣ୍ଡିଆ ବର୍ଷ"

      ],

      answerIndex: 0,

      explanation: "Official Key: Option A (International year of pulses). The 68th UN General Assembly declared 2016 as the International Year of Pulses."

    }

  },

  {

    id: "opsi-2018-06july-p2-q40",

    title: "Google website classification",

    metadata: {

      examName: "Odisha Police SI",

      subject: "Computer Literacy",

      topic: "Internet & IT",

      year: "2018",

      paper: "Paper 2",

      question: "Google (www.google.com) is a:",

      question_or: "ଗୁଗୁଲ୍ (www.google.com) ଏକ:",

      options: [

        "Search Engine",

        "Name in Math",

        "Directory of image",

        "Chat service on web"

      ],

      options_or: [

        "ସର୍ଚ୍ଚ ଇଞ୍ଜିନ୍",

        "ଗାଣିତିକ ନାମ",

        "ଚିତ୍ର ଡିରେକ୍ଟୋରୀ",

        "ୱେବ୍ ଚାଟ୍ ସେବା"

      ],

      answerIndex: 0,

      explanation: "Official Key: Option A (Search Engine). Google is the world's most widely used internet search engine."

    }

  },

  {

    id: "opsi-2018-06july-p2-q55",

    title: "Constitutional Advisor to Constituent Assembly",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General Studies",

      topic: "Indian Polity",

      year: "2018",

      paper: "Paper 2",

      question: "Who was the Constitutional Advisor to the Constituent Assembly of India?",

      question_or: "ଭାରତର ସମ୍ବିଧାନ ପ୍ରଣୟନ ସଭାର ସାମ୍ବିଧାନିକ ପରାମର୍ଶଦାତା କିଏ ଥିଲେ?",

      options: [

        "Dr. Rajendra Prasad",

        "Dr. B. R. Ambedkar",

        "Sir B. N. Rau",

        "Shri K. M. Munshi"

      ],

      options_or: [

        "ଡକ୍ଟର ରାଜେନ୍ଦ୍ର ପ୍ରସାଦ",

        "ଡକ୍ଟର ବି. ଆର୍. ଆମ୍ବେଦକର",

        "ସାର୍ ବି. ଏନ୍. ରାଓ",

        "ଶ୍ରୀ କେ. ଏମ୍. ମୁନ୍ସୀ"

      ],

      answerIndex: 2,

      explanation: "Official Key: Option C (Sir B. N. Rau). Sir Benegal Narsing Rau was appointed as the Constitutional Advisor to the Constituent Assembly in 1946."

    }

  },

  {

    id: "opsi-2018-06july-p2-q85",

    title: "Non-contact force of attraction between two bodies",

    metadata: {

      examName: "Odisha Police SI",

      subject: "General Studies",

      topic: "General Science - Physics",

      year: "2018",

      paper: "Paper 2",

      question: "_____ is defined as the non-contact force of attraction between any two bodies in the universe.",

      question_or: "ବିଶ୍ୱ ବ୍ରହ୍ମାଣ୍ଡରେ ଯେକୌଣସି ଦୁଇଟି ବସ୍ତୁ ମଧ୍ୟରେ ଥିବା ଅଣ-ସ୍ପର୍ଶ ଆକର୍ଷଣ ବଳକୁ କ'ଣ କୁହାଯାଏ?",

      options: [

        "Motion",

        "Gravitation",

        "Reduction",

        "None of these"

      ],

      options_or: [

        "ଗତି",

        "ମାଧ୍ୟାକର୍ଷଣ",

        "ବିଜାରଣ",

        "ଏଥିମଧ୍ୟରୁ କୌଣସିଟି ନୁହେଁ"

      ],

      answerIndex: 1,

      explanation: "Official Key: Option B (Gravitation). Gravitational force is a non-contact attractive force between any two masses in the universe."

    }

  }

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

    <Suspense fallback={<div className="min-h-screen bg-[#07090E] px-6 py-16 text-center text-slate-300"><p className="text-lg font-semibold text-white min-h-[2.5rem] leading-snug">Previous Year Questions (PYQ) Practice</p><p className="mt-2 text-sm text-slate-400 min-h-[2.5rem] leading-snug">Timed practice sets, syllabus wise questions, and exam archives for competitive exam preparation.</p></div>}>

      <PyqContentInner defaultExam={defaultExam} allowedExams={allowedExams} />

    </Suspense>

  );

}



function PyqContentInner({ defaultExam, allowedExams }: { defaultExam?: string; allowedExams?: string[] } = {}) {

  const params = useSearchParams();



  const localOdishaSiQuestions: Question[] = [
  ...osscCgl2022Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct19Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "19 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct19Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `19 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct19Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "19 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct19Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `19 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct20Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "20 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct20Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `20 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct20Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "20 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct20Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `20 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct15Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "15 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct15Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `15 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct15Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "15 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct15Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `15 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct17Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "17 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct17Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `17 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct17Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "17 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct17Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `17 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct13Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "13 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct13Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `13 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct13Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "13 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct13Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `13 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct14Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "14 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct14Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `14 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct14Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "14 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct14Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `14 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct12Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "12 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct12Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `12 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct12Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "12 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct12Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `12 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct11Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "11 Oct 2022 Shift 1",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct11Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `11 Oct 2022 Shift 1 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct11Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: "11 Oct 2022 Shift 2",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2022Oct11Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2022",
      paper: `11 Oct 2022 Shift 2 - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2023May14Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2023",
      paper: "14 May 2023 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2023May14Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2023",
      paper: `14 May 2023 Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2023MainsMathQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2023",
      paper: "2023 Mains Mathematics Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2023MainsGkQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2023",
      paper: "2023 Mains General Studies Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2023MainsOdiaEngQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2023",
      paper: "2023 Mains Odia & English Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2023MainsOdiaEngQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2023",
      paper: `2023 Mains Odia & English Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024June23Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: "23 June 2024 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024June23Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: `23 June 2024 Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024MainsGsQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: "2024 Mains General Studies Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024MainsMathQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: "2024 Mains Mathematics Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024MainsLangQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: "2024 Mains Language Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024MainsLangQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: `2024 Mains Language Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024Oct20Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: "20 Oct 2024 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2024Oct20Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2024",
      paper: `20 Oct 2024 Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2025MainsGsQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2025",
      paper: "2025 Mains General Studies Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2025MainsLangQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2025",
      paper: "2025 Mains Language Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2025MainsLangQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2025",
      paper: `2025 Mains Language Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2025MainsMathQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2025",
      paper: "2025 Mains Mathematics Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026Apr19Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: "19 April 2026 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026Apr19Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: `19 April 2026 Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026MainsCompQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: "2026 Mains Computer Skill Test Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026MainsCompQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: "2026 Mains Computer Skill Test Official - Computer Awareness",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026MainsLangQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: "2026 Mains Language Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026MainsLangQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: `2026 Mains Language Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026MainsMathQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: "2026 Mains Mathematics Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...osscCgl2026MainsGsQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSC CGL",
      year: "2026",
      paper: "2026 Mains General Studies Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021ComputerQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-II Computer Test Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021ComputerQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-II Computer Test Official - Computer Awareness",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021OdiaQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-II Odia Language Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021OdiaQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-II Odia Language Official - Odia Language",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021EnglishQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-II General English Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021EnglishQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-II General English Official - English",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...[...ossscRi2021EnglishQuestions, ...ossscRi2021ComputerQuestions, ...ossscRi2021OdiaQuestions].map((item) => ({
    id: `${item.id}-p2full`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-II Complete Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021MathQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-I Mathematics Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021MathQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-I Mathematics Official - Mathematics",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2026May28Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2026",
      paper: "28 May 2026 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2026May28Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2026",
      paper: `28 May 2026 Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021GkQuestions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-I General Awareness Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2021GkQuestions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-I General Awareness Official - General Knowledge",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...[...ossscRi2021GkQuestions, ...ossscRi2021MathQuestions].map((item) => ({
    id: `${item.id}-p1full`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2021",
      paper: "2021 Paper-I Complete Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2026Jun05Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2026",
      paper: "05 June 2026 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...ossscRi2026Jun05Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "OSSSC RI",
      year: "2026",
      paper: `05 June 2026 Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...cuetPgSociology2023Shift3Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "CUET PG",
      year: "2023",
      paper: "30 June 2023 Shift 3 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...cuetPgSociology2023Shift3Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "CUET PG",
      year: "2023",
      paper: `30 June 2023 Shift 3 Official - ${item.subject}`,
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...cuetPgSociology2026Shift2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "CUET PG",
      year: "2026",
      paper: "19 March 2026 Shift 2 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...cuetPgSociology2026Shift2Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "CUET PG",
      year: "2026",
      paper: "19 March 2026 Shift 2 Official - Sociology",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...cuetPgSociology2024Shift1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "CUET PG",
      year: "2024",
      paper: "14 March 2024 Shift 1 Official",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...cuetPgSociology2024Shift1Questions.map((item) => ({
    id: `${item.id}-subj`,
    title: item.question,
    metadata: {
      examName: "CUET PG",
      year: "2024",
      paper: "14 March 2024 Shift 1 Official - Sociology",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAso2019Paper3Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC ASO",
      year: "2019",
      paper: "Paper 3",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAso2019Paper2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC ASO",
      year: "2019",
      paper: "Paper 2",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAso2019Paper1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC ASO",
      year: "2019",
      paper: "Paper 1",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAso2022Paper3Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC ASO",
      year: "2022",
      paper: "Paper 3",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAso2022Paper2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC ASO",
      year: "2022",
      paper: "Paper 2",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAso2022Paper1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC ASO",
      year: "2022",
      paper: "Paper 1",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAgAso2025Paper2Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC AG ASO",
      year: "2025",
      paper: "Paper 2",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAgAso2025Paper1Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC AG ASO",
      year: "2025",
      paper: "Paper 1",
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),
  ...opscAgAso2025Paper3Questions.map((item) => ({
    id: item.id,
    title: item.question,
    metadata: {
      examName: "OPSC AG ASO",
      year: "2025",
      paper: "Paper 3",
      passage: item.passage,
      question: item.question,
      options: item.options,
      answerIndex: item.correctAnswer,
      subject: item.subject,
      topic: item.topic,
      explanation: item.explanation,
      optionExplanations: item.optionExplanations,
    },
  })),

  ...odishaPoliceSi2023Paper1Questions.map((item) => ({

    id: item.id,

    title: item.question,

    metadata: {

      examName: "Odisha Police SI",

      year: "2023",

      paper: "Paper 1",

      question: item.question,

      options: item.options,

      answerIndex: item.correctAnswer,

      subject: item.subject,

      topic: item.topic,

      explanation: item.explanation,
      optionExplanations: item.optionExplanations,

    },

  })),

  ...odishaPoliceSi2023Paper2Questions.map((item) => ({

    id: item.id,

    title: item.question,

    metadata: {

      examName: "Odisha Police SI",

      year: "2023",

      paper: "Paper 2",

      question: item.question,

      options: item.options,

      answerIndex: item.correctAnswer,

      subject: item.subject,

      topic: item.topic,

      explanation: item.explanation,
      optionExplanations: item.optionExplanations,

    },

  })),

];



const [openDistractorIds, setOpenDistractorIds] = useState<Record<string, boolean>>({});
  const [questions, setQuestions] = useState<Question[]>([

    ...fallbackExtractedQuestions.filter((item) => !(

      item.metadata.examName?.toLowerCase() === "odisha police si" &&

      item.metadata.year === "2023" &&

      ["paper 1", "paper 2"].includes(item.metadata.paper?.toLowerCase() || "")

    )),

    ...localOdishaSiQuestions,

  ]);

      const catalogExamNames = useMemo<string[]>(

    () => Array.from(new Set(["OSSC CGL", "CUET PG", "Odisha Police SI", "OPSC AG ASO", "OPSC ASO", "OPSC OCS", ...curatedCatalog.map((item) => item.exam)])),

    []

  );



  const availableExams = useMemo<string[]>(() => {
    if (!allowedExams || allowedExams.length === 0) return catalogExamNames;
    const mapped = allowedExams
      .map((rawName) => resolveCanonicalExamName(rawName, catalogExamNames))
      .filter(Boolean);
    return Array.from(new Set([...mapped, ...catalogExamNames]));
  }, [allowedExams, catalogExamNames]);



  const initialResolvedExam = useMemo(() => {

    const rawInitial = defaultExam || params.get("exam") || "Odisha Police SI";

    const resolved = resolveCanonicalExamName(rawInitial, catalogExamNames);

    if (allowedExams && allowedExams.length > 0) {

      return availableExams.find((e) => e.toLowerCase() === resolved.toLowerCase()) || availableExams[0] || resolved;

    }

    return resolved;

  }, [defaultExam, params, catalogExamNames, allowedExams, availableExams]);



  const [selectedExam, setSelectedExam] = useState<string>(initialResolvedExam);



  useEffect(() => {

    setSelectedExam(initialResolvedExam);

  }, [initialResolvedExam]);

  const [examSearch, setExamSearch] = useState("");

  const [examDropdownOpen, setExamDropdownOpen] = useState(false);



  const [activeTab, setActiveTab] = useState<"pyq" | "subject" | "topic">("pyq");

  const [selectedYear, setSelectedYear] = useState<string>("All");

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

  const [selectedIssueType, setSelectedIssueType] = useState("Incorrect answer key");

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

        if (!data?.user) {

          setMistakesHistory([]);

          try {

            localStorage.removeItem("sarjom_mistakes_history");

          } catch {}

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

      subject: q.metadata.subject || "General",

      topic: q.metadata.topic || "Core",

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

    return curatedCatalog.filter((item) => item.exam.toLowerCase() === selectedExam.toLowerCase());

  }, [selectedExam]);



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

      if (activeTab === "pyq" && selectedYear !== "All" && item.year !== selectedYear) return false;

      if ((activeTab === "subject" || activeTab === "topic") && selectedSubjectFilter !== "All" && !item.subject.toLowerCase().includes(selectedSubjectFilter.toLowerCase())) return false;

      return true;

    });

  }, [currentExamCatalog, activeTab, selectedYear, selectedSubjectFilter]);



  const activeQuestions = useMemo(() => {

    if (!activePaper) return questions;



    if (activePaper.id.startsWith("smart-quiz-mistake-")) {

      const targetPaperId = activePaper.id.slice("smart-quiz-mistake-".length);

      const targetIds = new Set(

        mistakesHistory

          .filter((m) => m.paperId === targetPaperId)

          .map((m) => m.questionId)

      );



      return questions.filter((question) => targetIds.has(question.id));

    }



    return questions.filter((item) => {

      const matchExam = item.metadata.examName

        ? item.metadata.examName.toLowerCase() === activePaper.exam.toLowerCase()

        : false;

      const matchYear = activePaper.year

        ? item.metadata.year === activePaper.year

        : true;

      const matchPaper = activePaper.paper

        ? item.metadata.paper?.toLowerCase() === activePaper.paper.toLowerCase()

        : true;



      return matchExam && matchYear && matchPaper;

    });

  }, [questions, activePaper, mistakesHistory]);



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

    const target = curatedCatalog.find((c) => c.id === pendingTest.paperId) || curatedCatalog[0];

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

    <div className={mode === "cbt" || mode === "tutor" ? "fixed inset-0 z-[9999] h-screen w-screen overflow-hidden bg-[#07090E] text-slate-100" : "min-h-screen w-full bg-background text-text-primary transition-colors py-6 px-4 sm:px-6"}>

      <div className={mode === "cbt" || mode === "tutor" ? "h-full w-full flex flex-col" : "max-w-[1380px] mx-auto"}>

        

        {/* VIEW 1: CATALOGUE */}

        {mode === "catalog" && activeToolView === "catalog" && (

          <>

            {pendingTest && (

              <div className="mb-6 rounded-2xl border border-amber-400/30 bg-[#0E1626] p-4 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/20 text-[#78350F] text-base">

                    ⏳

                  </span>

                  <div>

                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-400">

                      Resume Incomplete Test

                    </span>

                    <h3 className="text-sm font-bold text-white mt-0.5">

                      {pendingTest.paperTitle}

                    </h3>

                    <p className="font-mono text-[11px] text-text-secondary mt-0.5 min-h-[2.5rem] leading-snug">

                      {pendingTest.exam} • Attempted {Object.keys(pendingTest.savedAnswers || {}).length} Questions • {pendingTest.dateStr}

                    </p>

                  </div>

                </div>



                <div className="flex items-center gap-2.5">

                  <button

                    type="button"

                    onClick={dismissPendingTest}

                    className="rounded-xl border border-white/10 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-400 hover:text-white"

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

            <div className="grid grid-cols-4 gap-3">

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

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-relaxed dark:text-slate-400 min-h-[2.5rem] leading-snug">Your pinned tricky questions</p>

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

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-relaxed dark:text-slate-400 min-h-[2.5rem] leading-snug">Re-attempt wrong questions by paper</p>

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

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-relaxed dark:text-slate-400 min-h-[2.5rem] leading-snug">Review wrong & skipped queries</p>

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

                  <p className="font-mono text-[11px] text-slate-600 mt-1 leading-relaxed dark:text-slate-400 min-h-[2.5rem] leading-snug">Strong, average & weak areas</p>

                </div>

              </button>

            </div>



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

                    <span>{selectedExam}</span>

                    <span className="text-xs text-text-secondary">▼</span>

                  </button>



                  {examDropdownOpen && (

                    <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-xl border border-white/20 bg-slate-950 p-2 shadow-2xl">

                      <input

                        type="text"

                        value={examSearch}

                        onChange={(e) => setExamSearch(e.target.value)}

                        placeholder="Search exam..."

                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-emerald-500 dark:focus:border-amber-400"

                        autoFocus

                      />

                      <div className="mt-2 max-h-56 space-y-1 overflow-y-auto">

                        {availableExams.filter((ex) => !examSearch.trim() || ex.toLowerCase().includes(examSearch.trim().toLowerCase())).map((exam) => (

                          <button

                            key={exam}

                            type="button"

                            onClick={() => {

                              setSelectedExam(exam);

                              setExamDropdownOpen(false);

                              setExamSearch("");

                            }}

                            className={`w-full rounded-lg px-3 py-1.5 text-left text-xs font-semibold ${

                              selectedExam === exam ? "bg-[#00DDB0]/15 text-emerald-600 dark:text-amber-400" : "text-slate-300 hover:bg-slate-900"

                            }`}

                          >

                            {exam}

                          </button>

                        ))}

                      </div>

                    </div>

                  )}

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

                {["All", "2025", "2024", "2023", "2022", "2019", "2018"].map((yr) => (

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

                {displayCards.map((card) => (

                  <div

                    key={card.id}

                    data-pyq-card="paper"

                    className="group flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-white p-5 text-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.03),0_12px_28px_-8px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/90 hover:shadow-[0_6px_16px_rgba(15,23,42,0.05),0_18px_34px_-10px_rgba(5,150,105,0.14)] dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:shadow-[0_10px_26px_-8px_rgba(2,6,23,0.45)]"

                  >

                    <div>

                      <div className="flex items-start justify-between gap-2">

                        <span className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg border border-emerald-600/20 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300">

                          {card.paper} • {card.year}

                        </span>

                        <span className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg bg-slate-100 border border-slate-200/80 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400">

                          {card.shift}

                        </span>

                      </div>



                      <h3 className="mt-3.5 text-[15px] font-extrabold text-slate-900 tracking-tight leading-snug  overflow-hidden no-scrollbar dark:text-white">

                        {card.title}

                      </h3>



                      <p className="mt-1.5 font-mono text-[11px] font-medium text-slate-500  dark:text-slate-400 min-h-[2.5rem] leading-snug">

                        {card.subject}

                      </p>



                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] font-medium text-slate-600 border-t border-slate-100 pt-3 dark:text-slate-400 dark:border-slate-800">

                        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">📝 {card.questionsCount} Qs</span>

                        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">⏱ {card.durationMinutes} Mins</span>

                        {card.isBilingual && <span className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 text-emerald-800 font-bold dark:bg-emerald-500/15 dark:border-emerald-500/25 dark:text-emerald-300">🌐 Odia/Eng</span>}

                      </div>

                    </div>



                    <div className="mt-4.5 flex items-center gap-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">

                      <button

                        type="button"

                        onClick={() => triggerInstructions(card, "cbt")}

                        className="flex-1 rounded-xl bg-[#059669] py-2.5 text-center font-mono text-[11px] font-bold text-white shadow-[0_3px_10px_-2px_rgba(5,150,105,0.35)] transition-all duration-150 hover:bg-[#047857] hover:shadow-[0_6px_14px_-2px_rgba(5,150,105,0.42)]"

                      >

                        CBT Mode

                      </button>

                      <button

                        type="button"

                        onClick={() => triggerInstructions(card, "tutor")}

                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-center font-mono text-[11px] font-bold text-slate-700 transition-all duration-150 hover:border-emerald-600/40 hover:bg-emerald-50/70 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"

                      >

                        Tutor Mode

                      </button>

                    </div>

                  </div>

                ))}

              </div>

            </section>

          </>

        )}



        {/* VIEW: SMART QUIZ HUB */}

        {mode === "catalog" && activeToolView === "smart-quiz-hub" && (

          <div className="py-2 space-y-6">

            <div>

              <button

                type="button"

                onClick={() => setActiveToolView("catalog")}

                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 hover:border-emerald-500 dark:hover:border-amber-400 hover:text-white transition"

              >

                Back to Practice

              </button>

            </div>



            <div>

              <h2 className="text-3xl font-black text-white">Smart Quiz Hub</h2>

              <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

                Reattempt questions you got wrong across previous tests, grouped by examination paper.

              </p>

            </div>



            {mistakesGroupedByPaper.length === 0 ? (

              <div className="rounded-2xl border border-border bg-surface p-12 text-center">

                <span className="text-4xl">🌟</span>

                <h3 className="text-base font-bold text-white mt-3">No Mistakes Recorded Yet</h3>

                <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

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

              <div className="grid gap-4 sm:grid-cols-2">

                {mistakesGroupedByPaper.map((g) => (

                  <div

                    key={g.paperId}

                    className="rounded-2xl border border-danger/35 bg-surface p-6 text-text-primary shadow-xl flex flex-col justify-between"

                  >

                    <div>

                      <div className="flex items-center justify-between">

                        <span className="rounded-full bg-red-500/20 border border-red-500/30 px-3 py-0.5 font-mono text-[11px] font-bold text-red-300">

                          {g.count} Mistakes to Fix

                        </span>

                        <span className="font-mono text-xs text-text-secondary">{g.exam}</span>

                      </div>

                      <h3 className="mt-3.5 text-base font-bold text-white leading-snug">{g.paperTitle}</h3>

                      <p className="mt-1.5 font-mono text-xs text-text-secondary min-h-[2.5rem] leading-snug">

                        Targeted drill containing only your previously incorrect attempts.

                      </p>

                    </div>



                    <div className="mt-6 pt-4 border-t border-white/10">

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

                        className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 py-2.5 font-mono text-xs font-bold text-white transition hover:opacity-90 shadow-md"

                      >

                        Start Smart Quiz ({g.count} Questions)

                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        )}



        {/* VIEW: MEMORY HEATMAP */}

        {mode === "catalog" && activeToolView === "heatmap-page" && (

          <div className="py-2 space-y-6">

            <div>

              <button

                type="button"

                onClick={() => setActiveToolView("catalog")}

                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 hover:border-emerald-500 dark:hover:border-amber-400 hover:text-white transition"

              >

                Back to Practice

              </button>

            </div>



            <div>

              <h2 className="text-3xl font-black text-white">Memory Heatmap</h2>

              <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

                Based on your latest answer to every question you have attempted.

              </p>

            </div>



            <div className="grid gap-4 lg:grid-cols-[340px_1fr]">

              <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl">

                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">

                  OVERALL ACCURACY

                </span>

                <div className="mt-2 text-4xl font-black text-white">

                  {heatmapMetrics.overallAcc}%

                </div>

                <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

                  {heatmapMetrics.totalCorrect} of {heatmapMetrics.totalAttempted} questions correct

                </p>



                <div className="mt-6 space-y-3 font-mono text-xs border-t border-white/10 pt-4">

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2">

                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />

                      <span>Strong topics</span>

                    </div>

                    <span className="font-bold text-white">{heatmapMetrics.strongCount}</span>

                  </div>

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2">

                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />

                      <span>Average topics</span>

                    </div>

                    <span className="font-bold text-white">{heatmapMetrics.avgCount}</span>

                  </div>

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2">

                      <span className="h-2.5 w-2.5 rounded-full bg-red-500" />

                      <span>Weak topics</span>

                    </div>

                    <span className="font-bold text-white">{heatmapMetrics.weakCount}</span>

                  </div>

                </div>

              </div>



              <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">

                    <span>◎</span>

                    <span>Focus next</span>

                  </div>

                  <div className="mt-4 rounded-xl border border-red-500/30 bg-red-950/20 p-4 flex flex-wrap items-center justify-between gap-4">

                    <div className="border-l-4 border-red-500 pl-3">

                      <h4 className="text-base font-bold text-white">{heatmapMetrics.focusTopic.name}</h4>

                      <p className="font-mono text-xs text-text-secondary mt-0.5 min-h-[2.5rem] leading-snug">

                        {heatmapMetrics.focusTopic.subject} • {heatmapMetrics.focusTopic.accuracy}% Accuracy

                      </p>

                    </div>

                  </div>

                </div>



                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-text-secondary">

                  <span>Priority algorithm suggests revision for sub 50% accuracy areas.</span>

                </div>

              </div>

            </div>



            <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl">

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">

                <div>

                  <h3 className="text-lg font-bold text-white">Topics you have attempted</h3>

                  <p className="font-mono text-xs text-text-secondary mt-0.5 min-h-[2.5rem] leading-snug">

                    {heatmapMetrics.topicsData.length} topics across subjects

                  </p>

                </div>

              </div>



              <div className="mt-6 space-y-4">

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                  {heatmapMetrics.topicsData.map((item) => {

                    let cellStyle = "border-red-500/30 bg-red-950/20 text-red-300";

                    if (item.accuracy >= 70) cellStyle = "border-emerald-500/30 bg-emerald-950/20 text-emerald-300";

                    else if (item.accuracy >= 50) cellStyle = "border-amber-400/30 bg-amber-950/20 text-amber-300";



                    return (

                      <div

                        key={item.name}

                        className={`rounded-xl border p-4 flex flex-col justify-between transition hover:scale-[1.01] ${cellStyle}`}

                      >

                        <div>

                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">

                            {item.subject}

                          </span>

                          <h4 className="mt-1 text-sm font-bold text-white">{item.name}</h4>

                        </div>

                        <div className="mt-4 flex items-end justify-between font-mono">

                          <span className="text-2xl font-black">{item.accuracy}%</span>

                          <span className="text-xs text-text-secondary">{item.questions} Questions</span>

                        </div>

        </div>

                    );

                  })}

                </div>

              </div>

            </div>

          </div>

        )}



        {/* VIEW: MY BOOKMARKS FULL PAGE */}

        {mode === "catalog" && activeToolView === "bookmarks-page" && (

          <div className="py-2 space-y-6">

            <div>

              <button

                type="button"

                onClick={() => setActiveToolView("catalog")}

                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 hover:border-emerald-500 dark:hover:border-amber-400 hover:text-white transition"

              >

                Back to Practice

              </button>

            </div>



            <div>

              <h2 className="text-3xl font-black text-white">Bookmarks</h2>

              <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

                {bookmarkedIds.length} saved questions across tests

              </p>

            </div>



            {bookmarkedIds.length === 0 ? (

              <div className="rounded-2xl border border-border bg-surface p-12 text-center">

                <span className="text-4xl">🔖</span>

                <h3 className="text-base font-bold text-white mt-3">No Bookmarks Saved Yet</h3>

                <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

                  Click the Bookmark button while attempting any examination to pin questions for quick revision here.

                </p>

                <button

                  type="button"

                  onClick={() => setActiveToolView("catalog")}

                  className="mt-6 rounded-xl bg-[#00DDB0] px-5 py-2.5 font-mono text-xs font-bold text-slate-950"

                >

                  Start Practicing

                </button>

              </div>

            ) : (

              <div className="space-y-4">

                {questions

                  .filter((q) => bookmarkedIds.includes(q.id))

                  .map((item, i) => (

                    <div key={item.id} className="rounded-2xl border border-border bg-surface p-6 shadow-xl">

                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3 font-mono text-xs">

                        <div className="flex items-center gap-2">

                          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300 font-bold">Q{i + 1}</span>

                          <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-indigo-300">{item.metadata.subject}</span>

                          <span className="text-slate-400">{item.metadata.topic}</span>

                        </div>

                        <button

                          type="button"

                          onClick={() => toggleBookmark(item.id)}

                          className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-[#78350F] hover:bg-amber-400/20"

                        >

                          ★ Bookmarked

                        </button>

                      </div>



                      <p className="mt-4 text-base font-semibold text-white leading-relaxed min-h-[2.5rem] leading-snug">

                        {item.metadata.question}

                      </p>



                      <div className="mt-4 grid gap-2 sm:grid-cols-2 font-mono text-xs">

                        {item.metadata.options.map((opt, oIdx) => (

                          <div

                            key={`${item.id}-bm-opt-${oIdx}`}

                            className={`rounded-lg border p-3 ${

                              oIdx === item.metadata.answerIndex

                                ? "border-emerald-500 bg-emerald-500/15 text-emerald-200 font-bold"

                                : "border-white/5 bg-slate-950/40 text-slate-400"

                            }`}

                          >

                            <span>{String.fromCharCode(65 + oIdx)}. {opt}</span>

                            {oIdx === item.metadata.answerIndex && <span className="ml-2 text-emerald-400">✓ Correct</span>}

                          </div>

                        ))}

                      </div>



                      <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4 font-mono text-xs text-slate-300">

                        <p className="font-bold text-emerald-400 mb-1 min-h-[2.5rem] leading-snug">Explanation and Concept:</p>

                        <p className="font-sans text-sm text-slate-300 leading-relaxed min-h-[2.5rem] leading-snug">

                          {item.metadata.explanation || "Official key verified by examination authorities."}

                        </p>

                      </div>

                    </div>

                  ))}

              </div>

            )}

          </div>

        )}



        {/* VIEW: ADMIN REPORTS DESK */}

        {mode === "catalog" && activeToolView === "admin-reports" && (

          <div className="py-2 space-y-6">

            <div>

              <button

                type="button"

                onClick={() => setActiveToolView("catalog")}

                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 hover:border-emerald-500 dark:hover:border-amber-400 hover:text-white transition"

              >

                Back to Practice

              </button>

            </div>



            <div>

              <h2 className="text-3xl font-black text-white">Question Reports Desk</h2>

              <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

                Issues flagged by candidates during tests organized by exam, paper, subject and topic.

              </p>

            </div>



            {reportsList.length === 0 ? (

              <div className="rounded-2xl border border-border bg-surface p-12 text-center">

                <span className="text-4xl">🚩</span>

                <h3 className="text-base font-bold text-white mt-3">No Issues Reported</h3>

                <p className="font-mono text-xs text-text-secondary mt-1 min-h-[2.5rem] leading-snug">

                  Candidate reports submitted during live tests will show up here for fast error correction.

                </p>

              </div>

            ) : (

              <div className="space-y-4">

                {reportsList.map((rep) => (

                  <div key={rep.id} className="rounded-2xl border border-warning/35 bg-surface p-5 shadow-xl">

                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-xs">

                      <div className="flex items-center gap-2">

                        <span className="rounded bg-red-500/20 px-2 py-0.5 font-bold text-red-300">

                          {rep.issueType}

                        </span>

                        <span className="text-slate-300">{rep.examName}</span>

                        <span className="text-slate-500">•</span>

                        <span className="text-slate-400">{rep.subject}</span>

                      </div>

                      <span className="text-slate-400 text-[11px]">{rep.timestamp}</span>

                    </div>



                    <div className="mt-3">

                      <p className="font-mono text-xs text-text-secondary min-h-[2.5rem] leading-snug">Reported Question:</p>

                      <p className="mt-1 text-sm font-semibold text-white min-h-[2.5rem] leading-snug">{rep.questionText}</p>

                    </div>



                    {rep.comment && (

                      <div className="mt-3 rounded-xl border border-white/5 bg-slate-950/60 p-3 font-mono text-xs text-amber-300">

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

          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-surface p-6 sm:p-10 text-white shadow-2xl space-y-6">

            <div className="border-b border-white/10 pb-4">

              <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-400">

                Examination Instructions

              </span>

              <h2 className="text-2xl font-black text-white mt-1">{activePaper.title}</h2>

              <p className="font-mono text-xs text-text-secondary mt-0.5 min-h-[2.5rem] leading-snug">

                {activePaper.exam} • {activePaper.paper} • {activePaper.shift}

              </p>

            </div>



            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">

              <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3.5">

                <span className="text-slate-400 block">Total Questions</span>

                <span className="text-lg font-bold text-white mt-1 block">{activePaper.questionsCount}</span>

              </div>

              <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3.5">

                <span className="text-slate-400 block">Total Duration</span>

                <span className="text-lg font-bold text-white mt-1 block">{activePaper.durationMinutes} Minutes</span>

              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5">

                <span className="text-emerald-400 block">Correct Answer</span>

                <span className="text-lg font-bold text-emerald-300 mt-1 block">+{activePaper.marksPerQuestion} Mark</span>

              </div>

              <div className="rounded-xl border border-red-500/30 bg-red-950/20 p-3.5">

                <span className="text-red-400 block">Negative Mark</span>

                <span className="text-lg font-bold text-red-300 mt-1 block">-{activePaper.negativeMark} Mark</span>

              </div>

            </div>



            <div className="rounded-xl border border-white/10 bg-slate-900/80 p-5 space-y-3 font-mono text-xs">

              <span className="font-bold text-slate-300 uppercase tracking-wider block">

                Question Palette Color Codes

              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300">

                <div className="flex items-center gap-3">

                  <span className="h-6 w-6 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-slate-950 text-[11px] flex-shrink-0">1</span>

                  <span><strong>Answered</strong>: You have selected an answer.</span>

                </div>

                <div className="flex items-center gap-3">

                  <span className="h-6 w-6 rounded-lg bg-red-500 flex items-center justify-center font-bold text-white text-[11px] flex-shrink-0">2</span>

                  <span><strong>Not Answered</strong>: You have visited but not answered.</span>

                </div>

                <div className="flex items-center gap-3">

                  <span className="h-6 w-6 rounded-lg bg-purple-600 flex items-center justify-center font-bold text-white text-[11px] flex-shrink-0">3</span>

                  <span><strong>Review Later</strong>: Marked for later review.</span>

                </div>

                <div className="flex items-center gap-3">

                  <span className="h-6 w-6 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-slate-400 text-[11px] flex-shrink-0">4</span>

                  <span><strong>Not Visited</strong>: Not visited yet.</span>

                </div>

              </div>

            </div>



            <div className="border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-4">

              <label className="flex items-center gap-3 cursor-pointer">

                <input

                  type="checkbox"

                  checked={instructionsAccepted}

                  onChange={(e) => setInstructionsAccepted(e.target.checked)}

                  className="h-4 w-4 rounded border-white/20 bg-slate-900 text-emerald-600 dark:text-amber-400 focus:ring-0"

                />

                <span className="font-mono text-xs text-slate-300">

                  I have read and understood all the instructions and confirm to proceed.

                </span>

              </label>



              <div className="flex items-center gap-3">

                <button

                  type="button"

                  onClick={() => setMode("catalog")}

                  className="rounded-xl border border-white/10 bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-slate-400 hover:text-white"

                >

                  Back

                </button>

                <button

                  type="button"

                  onClick={() => { enterBrowserFullscreen(); launchExamSession(); }}

                  disabled={!instructionsAccepted}

                  className="rounded-xl bg-[#00DDB0] px-6 py-2.5 font-mono text-xs font-bold text-slate-950 disabled:opacity-40 shadow-lg hover:bg-[#00f2c3] transition"

                >

                  I am ready to begin

                </button>

              </div>

            </div>

          </div>

        )}



        {/* VIEW 3: CBT CONSOLE */}

        {(mode === "cbt" || mode === "tutor") && (

          <div className="fixed inset-0 z-[9999] h-screen w-screen overflow-hidden flex flex-col bg-[#07090E] text-slate-100 select-none">

            {reportSuccessToast && (

              <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 rounded-xl border border-emerald-500/50 bg-emerald-950/90 px-4 py-2 font-mono text-xs text-emerald-300 shadow-2xl">

                Report submitted successfully to review desk.

              </div>

            )}



            <header className="w-full h-14 border-b border-white/10 bg-[#0B0F19] px-4 sm:px-6 flex items-center justify-between flex-shrink-0 z-20">

              <div className="flex items-center gap-3 min-w-0">

                <div className="flex items-center gap-2 flex-shrink-0">

                  <span className="h-2.5 w-2.5 rounded-full bg-[#00DDB0] animate-pulse" />

                  <span className="font-mono text-sm font-black tracking-wider text-white">SARJOM <span className="font-semibold text-primary">EXAM</span></span>

                </div>

                <span className="text-slate-600 hidden sm:inline">|</span>

                <span className="font-mono text-xs text-slate-300 font-semibold ">

                  {activePaper?.title}

                </span>

                {mode === "tutor" && (

                  <span className="rounded bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2 py-0.5 font-mono text-[10px] font-bold">

                    TUTOR MODE

                  </span>

                )}

              </div>



              <div className="flex items-center gap-3 flex-shrink-0">

                {activePaper?.isBilingual && (

                  <div className="flex items-center rounded-lg border border-white/15 bg-slate-900/80 p-0.5 font-mono text-xs font-bold">

                    <button

                      type="button"

                      onClick={() => setExamLanguage("en")}

                      className={`px-2.5 py-1 rounded-md transition ${examLanguage === "en" ? "bg-[#00DDB0] text-slate-950" : "text-slate-400 hover:text-white"}`}

                    >

                      EN

                    </button>

                    <button

                      type="button"

                      onClick={() => setExamLanguage("or")}

                      className={`px-2.5 py-1 rounded-md transition ${examLanguage === "or" ? "bg-[#00DDB0] text-slate-950" : "text-slate-400 hover:text-white"}`}

                    >

                      ଓଡ଼ିଆ

                    </button>

                  </div>

                )}



                {syncStatus === "synced" && (

                  <span className="hidden md:inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">

                    ✓ Saved

                  </span>

                )}

                <div className="flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1 font-mono text-xs font-bold text-emerald-600 dark:text-amber-400">

                  <span>⏱</span>

                  <span>{fmt(seconds)}</span>

                </div>

                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition ${
                    isPaused
                      ? "border-amber-400 bg-amber-400/20 text-amber-300 hover:bg-amber-400/30"
                      : "border-white/15 bg-slate-900 text-slate-200 hover:border-amber-400/60 hover:text-white"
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

              <div className="flex-1 min-w-0 flex flex-col overflow-y-auto px-5 pt-5 pb-24 sm:px-8 sm:pt-8 sm:pb-24">

                {q ? (

                  <div className="max-w-4xl w-full mx-auto flex flex-col flex-1 justify-between">

                    <div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">

                        <div className="flex items-center gap-3">

                          <span className="font-mono text-xs font-black text-emerald-600 dark:text-amber-400">

                            Question {current + 1} of {activeQuestions.length}

                          </span>

                          <span className="rounded bg-indigo-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-300">

                            {q.metadata?.subject}

                          </span>

                          <span className="font-mono text-[11px] text-text-secondary">

                            +{marksPerQ} / -{negPerQ}

                          </span>

                          <span className="font-mono text-[11px] text-text-secondary bg-white/5 px-2 py-0.5 rounded">

                            Time: {questionTimes[q.id] || 0}s

                          </span>

                        </div>



                        <div className="flex flex-wrap items-center gap-2">

                          {(q.metadata?.question_or || (q.metadata?.options_or && q.metadata.options_or.length > 0)) && (

                            <div className="flex items-center rounded-lg border border-white/15 bg-slate-900 p-0.5 font-mono text-[11px] font-bold">

                              <button

                                type="button"

                                onClick={() => setQuestionLang((prev) => ({ ...prev, [q.id]: "en" }))}

                                className={`px-2 py-0.5 rounded transition ${activeQLang === "en" ? "bg-[#00DDB0] text-slate-950" : "text-slate-400 hover:text-white"}`}

                              >

                                EN

                              </button>

                              <button

                                type="button"

                                onClick={() => setQuestionLang((prev) => ({ ...prev, [q.id]: "or" }))}

                                className={`px-2 py-0.5 rounded transition ${activeQLang === "or" ? "bg-[#00DDB0] text-slate-950" : "text-slate-400 hover:text-white"}`}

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

                                : "border-white/10 bg-slate-900 text-slate-300 hover:border-amber-400/60"

                            }`}

                          >

                            <span>{bookmarkedIds.includes(q.id) ? "★" : "☆"}</span>

                            <span>{bookmarkedIds.includes(q.id) ? "Bookmarked" : "Bookmark"}</span>

                          </button>



                          <button

                            type="button"

                            onClick={() => setReportModalOpen(true)}

                            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-slate-300 hover:border-red-400 hover:text-red-300 transition"

                          >

                            <span>⚑</span>

                            <span>Report</span>

                          </button>

                        </div>

                      </div>



                      {(activeQLang === "or" ? q.metadata?.passage_or || q.metadata?.passage : q.metadata?.passage) && (

                        <div className="mt-4 rounded-xl border border-indigo-500/30 bg-[#0B1322] p-4 sm:p-5">

                          <div className="mb-2 flex items-center justify-between gap-2">

                            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-300">

                              {q.metadata?.topic || "Reading Comprehension"} Passage

                            </span>

                            <span className="font-mono text-[10px] text-text-secondary">

                              Read carefully before answering

                            </span>

                          </div>

                          <div className="max-h-52 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-200 whitespace-pre-line">

                            {examLanguage === "or"

                              ? q.metadata?.passage_or || q.metadata?.passage

                              : q.metadata?.passage}

                          </div>

                        </div>

                      )}



                      <div className="mt-5 text-base sm:text-lg font-medium text-slate-100 leading-relaxed font-sans whitespace-pre-line">

                        {activeQuestionText}

                      </div>



                      <div className="mt-6 space-y-3">

                        {options.map((opt, i) => {

                          const isChecked = answers[q.id] === i;

                          const isCorrect = i === q.metadata.answerIndex;

                          const isTutorMode = mode === "tutor";

                          const hasAnswered = answers[q.id] !== undefined;



                          let btnStyle = "border-white/10 bg-[#0B0F19] text-slate-300 hover:border-white/30";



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

                              className={`w-full rounded-xl border p-4 text-left transition flex items-start gap-3 ${btnStyle}`}

                            >

                              <span className="h-6 w-6 rounded-full border border-white/20 flex items-center justify-center font-mono text-xs text-slate-300 flex-shrink-0">

                                {String.fromCharCode(65 + i)}

                              </span>

                              <div className="flex-1 flex items-center justify-between">

                                <span className="text-sm sm:text-base leading-relaxed">{opt}</span>

                                {isTutorMode && hasAnswered && isCorrect && (

                                  <span className="text-emerald-400 font-mono text-xs font-bold ml-2">Correct</span>

                                )}

                                {isTutorMode && hasAnswered && isChecked && !isCorrect && (

                                  <span className="text-red-400 font-mono text-xs font-bold ml-2">Your Choice</span>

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

                            <div className="pt-3 border-t border-white/10 font-mono text-xs space-y-2 animate-in fade-in duration-150">

                              <div className="flex items-center gap-2 text-emerald-400 font-bold">

                                <span>Official Answer:</span>

                                <span className="rounded bg-emerald-500/20 px-2 py-0.5">

                                  Option {String.fromCharCode(65 + q.metadata.answerIndex)}

                                </span>

                              </div>

                              <p className="font-sans text-xs text-slate-300 leading-relaxed pt-1 min-h-[2.5rem] leading-snug">

                                <strong>Explanation:</strong> {q.metadata.explanation || "Official question key verified by examination authorities."}

                              </p>

                            </div>

                          )}

                        </div>

                      )}

                    </div>



                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">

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

                          className="rounded-xl border border-white/10 bg-slate-900 px-4 py-2 font-mono text-xs font-bold text-slate-300 hover:text-white disabled:opacity-30"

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

                          className="rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2 font-mono text-xs font-bold text-slate-400 hover:text-white"

                        >

                          Clear

                        </button>

                        <button

                          type="button"

                          onClick={() => setReview((old) => old.includes(q.id) ? old.filter((id) => id !== q.id) : [...old, q.id])}

                          className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition ${

                            review.includes(q.id)

                              ? "border-purple-400 bg-purple-500/20 text-purple-300"

                              : "border-white/10 bg-slate-900 text-slate-300"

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

                    <h3 className="text-lg font-bold text-white">

                      {activeQuestions.length === 0 ? "No Matching Questions Available" : "Question Not Available"}

                    </h3>

                    <p className="mt-2 max-w-lg text-sm text-slate-400 min-h-[2.5rem] leading-snug">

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



              <aside className="hidden lg:flex w-80 flex-shrink-0 border-l border-white/10 bg-[#090D16] flex-col justify-between p-4 overflow-hidden">

                <div className="flex flex-col h-full overflow-hidden">

                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex-shrink-0">

                    Question Palette

                  </h4>



                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400 mb-4 flex-shrink-0">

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

                      <span className="h-2.5 w-2.5 rounded bg-slate-700" />

                      <span>Total ({activeQuestions.length})</span>

                    </div>

                  </div>



                  <div className="flex-1 overflow-y-auto pr-1">

                    <div className="grid grid-cols-5 gap-2">

                      {activeQuestions.map((item, i) => {

                        const isCurrent = current === i;

                        const isAns = answers[item.id] !== undefined;

                        const isRev = review.includes(item.id);



                        let bg = "bg-slate-800 text-slate-400 hover:bg-slate-700";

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



                <div className="pt-3 border-t border-white/10 flex-shrink-0 mt-3">

                  <button

                    type="button"

                    onClick={() => submitAttempt()}

                    className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 py-2.5 font-mono text-xs font-bold text-white transition hover:opacity-90"

                  >

                    Finish Test

                  </button>

                </div>

              </aside>

            </div>



            {/* MOBILE BOTTOM-SHEET QUESTION PALETTE */}

            {mobilePaletteOpen && (

              <div className="fixed inset-0 z-[10000] flex flex-col justify-end bg-black/75 backdrop-blur-sm lg:hidden">

                <div className="max-h-[78vh] w-full rounded-t-3xl border-t border-white/15 bg-[#090D16] p-5 text-white shadow-2xl flex flex-col">

                  <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-700" />

                  <div className="flex items-center justify-between border-b border-white/10 pb-3">

                    <div>

                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">

                        Question Palette

                      </h4>

                      <p className="font-mono text-[11px] text-slate-400 min-h-[2.5rem] leading-snug">

                        Answered {answered} • Unanswered {unanswered} • Review {review.length}

                      </p>

                    </div>

                    <button

                      type="button"

                      onClick={() => setMobilePaletteOpen(false)}

                      className="rounded-lg border border-white/10 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300"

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



                        let bg = "bg-slate-800 text-slate-400";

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



                  <div className="mt-4 border-t border-white/10 pt-3">

                    <button

                      type="button"

                      onClick={() => {

                        setMobilePaletteOpen(false);

                        submitAttempt(true);

                      }}

                      className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 py-3 font-mono text-xs font-bold text-white"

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

                <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0D1322] p-6 text-white shadow-2xl">

                  <div className="flex items-center justify-between border-b border-white/10 pb-3">

                    <h3 className="text-base font-extrabold text-white">Submit Examination?</h3>

                    <button

                      type="button"

                      onClick={() => setSubmitModalOpen(false)}

                      className="rounded-lg px-2 py-1 font-mono text-xs text-slate-400 hover:bg-white/10 hover:text-white"

                    >

                      ✕

                    </button>

                  </div>



                  <p className="mt-3 text-xs leading-relaxed text-slate-300 min-h-[2.5rem] leading-snug">

                    Review your attempt summary before final submission. Wrong answers will automatically be saved to your Mistakes Notebook and Smart Quiz.

                  </p>



                  <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">

                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3">

                      <span className="text-emerald-400 block text-[11px]">Answered</span>

                      <span className="text-xl font-black text-white mt-0.5 block">{answered}</span>

                    </div>

                    <div className="rounded-xl border border-red-500/30 bg-red-950/30 p-3">

                      <span className="text-red-400 block text-[11px]">Not Answered</span>

                      <span className="text-xl font-black text-white mt-0.5 block">{unanswered}</span>

                    </div>

                    <div className="rounded-xl border border-purple-500/30 bg-purple-950/30 p-3">

                      <span className="text-purple-300 block text-[11px]">Marked for Review</span>

                      <span className="text-xl font-black text-white mt-0.5 block">{review.length}</span>

                    </div>

                    <div className="rounded-xl border border-white/10 bg-slate-900/70 p-3">

                      <span className="text-slate-400 block text-[11px]">Time Remaining</span>

                      <span className="text-xl font-black text-emerald-600 dark:text-amber-400 mt-0.5 block">{fmt(seconds)}</span>

                    </div>

                  </div>



                  <div className="mt-5 flex items-center justify-end gap-2.5 border-t border-white/10 pt-4">

                    <button

                      type="button"

                      onClick={() => setSubmitModalOpen(false)}

                      className="rounded-xl border border-white/15 bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-slate-300 hover:text-white"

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



            {reportModalOpen && (reportTargetQuestion || q) && (

              <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm">

                <div className="w-full max-w-[420px] rounded-2xl border border-white/15 bg-[#0D1322] p-5 text-white shadow-2xl">

                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">

                    <div className="flex items-center gap-2">

                      <span className="text-amber-400 text-sm">⚠️</span>

                      <h3 className="font-bold text-sm text-white">Report Question {current + 1}</h3>

                    </div>

                    <button

                      type="button"

                      onClick={() => setReportModalOpen(false)}

                      className="h-6 w-6 rounded-lg font-mono text-xs text-text-secondary hover:bg-white/10 hover:text-white flex items-center justify-center transition"

                    >

                      ✕

                    </button>

                  </div>



                  <p className="mt-2 font-mono text-[11px] text-text-secondary leading-snug min-h-[2.5rem] leading-snug">

                    Issues go directly to our admin review desk. Your test progress is safe.

                  </p>



                  <div className="mt-3">

                    <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-amber-400 uppercase tracking-wider block mb-1.5">

                      Select Issue:

                    </span>



                    <div className="space-y-1.5 max-h-[30vh] overflow-y-auto pr-1">

                      {[

                        { title: "Incorrect answer key", desc: "The marked correct option looks wrong." },

                        { title: "Unclear or ambiguous question", desc: "Wording is confusing or has multiple interpretations." },

                        { title: "Formatting display issue", desc: "Broken text, font problem, or layout overlap." },

                        { title: "Wrong topic section", desc: "Question tagged under the wrong syllabus area." },

                        { title: "Duplicate question", desc: "This question appeared earlier in the test." },

                        { title: "Other issue", desc: "Any other problem worth flagging." }

                      ].map((issue) => (

                        <label

                          key={issue.title}

                          onClick={() => setSelectedIssueType(issue.title)}

                          className={`flex items-start gap-2.5 rounded-xl border p-2.5 cursor-pointer transition ${

                            selectedIssueType === issue.title

                              ? "border-[#00DDB0] bg-[#00DDB0]/10"

                              : "border-white/5 bg-slate-950/40 hover:border-white/15"

                          }`}

                        >

                          <input

                            type="radio"

                            name="issueType"

                            checked={selectedIssueType === issue.title}

                            onChange={() => setSelectedIssueType(issue.title)}

                            className="mt-0.5 h-3 w-3 text-emerald-600 dark:text-amber-400 focus:ring-0"

                          />

                          <div className="min-w-0">

                            <p className="text-xs font-semibold text-white leading-tight min-h-[2.5rem] leading-snug">{issue.title}</p>

                            <p className="font-mono text-[10px] text-text-secondary mt-0.5  min-h-[2.5rem] leading-snug">{issue.desc}</p>

                          </div>

                        </label>

                      ))}

                    </div>

                  </div>



                  <div className="mt-3">

                    <span className="font-mono text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">

                      Additional Note optional:

                    </span>

                    <textarea

                      value={reportComment}

                      onChange={(e) => setReportComment(e.target.value)}

                      placeholder="Write your observation here"

                      rows={2}

                      className="w-full rounded-xl border border-white/10 bg-slate-950/80 p-2 text-xs text-white outline-none focus:border-emerald-500 dark:focus:border-amber-400 resize-none"

                    />

                  </div>



                  <div className="mt-4 flex items-center justify-end gap-2 border-t border-white/10 pt-3">

                    <button

                      type="button"

                      onClick={() => setReportModalOpen(false)}

                      className="rounded-xl border border-white/10 bg-slate-900 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-400 hover:text-white"

                    >

                      Cancel

                    </button>

                    <button

                      type="button"

                      onClick={handleReportSubmit}

                      className="rounded-xl bg-[#00DDB0] px-4 py-1.5 font-mono text-xs font-bold text-slate-950 transition hover:bg-[#00f2c3]"

                    >

                      Submit Report

                    </button>

                  </div>

                </div>

              </div>

            )}

          </div>

        )}



        {/* VIEW 4: EVALUATION DASHBOARD */}

        {mode === "result" && (

          <div className="py-2 space-y-6">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <button

                type="button"

                onClick={() => setMode("catalog")}

                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 hover:border-emerald-500 dark:hover:border-amber-400 hover:text-white transition"

              >

                Back to Practice

              </button>



              <button

                type="button"

                onClick={() => window.print()}

                className="inline-flex items-center gap-2 rounded-xl border border-[#00DDB0]/40 bg-[#00DDB0]/15 px-4 py-2 font-mono text-xs font-bold text-emerald-600 dark:text-amber-400 hover:bg-[#00DDB0] hover:text-slate-950 transition shadow-lg"

              >

                <span>📄</span>

                <span>Download Mistakes Sheet PDF</span>

              </button>

            </div>



            <div>

              <div className="flex items-center gap-3">

                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-amber-400 uppercase tracking-wider">

                  Exam Evaluation and Pace Analysis

                </span>

                <span className="rounded-full bg-indigo-500/20 border border-indigo-500/30 px-3 py-0.5 font-mono text-xs font-bold text-indigo-300">

                  Attempt {attemptsCount}

                </span>

              </div>

              <h1 className="w-full text-center text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white my-2">Session Summary</h1>

              <p className="font-mono text-xs text-text-secondary mt-0.5 min-h-[2.5rem] leading-snug">

                {activePaper?.title} • {activePaper?.shift || "Official Mode"}

              </p>

            </div>



            <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl space-y-5">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">

                <div>

                  <h3 className="text-base font-bold text-white">Cut off and Comparative Standing</h3>

                  <p className="font-mono text-xs text-text-secondary mt-0.5 min-h-[2.5rem] leading-snug">

                    Estimated based on official benchmark scores and peer performance.

                  </p>

                </div>



                <div className="flex items-center gap-2">

                  <span className={`px-3 py-1 rounded-xl font-mono text-xs font-bold border ${

                    scorePercent >= cutoffPercent

                      ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"

                      : scorePercent >= cutoffPercent - 8

                      ? "bg-amber-400/20 border-amber-400/40 text-amber-300"

                      : "bg-red-500/20 border-red-500/40 text-red-300"

                  }`}>

                    {scorePercent >= cutoffPercent ? "Expected Qualified Above Cut off" : scorePercent >= cutoffPercent - 8 ? "Borderline Score" : "Below Expected Cut off"}

                  </span>

                </div>

              </div>



              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">

                <div className="rounded-xl border border-white/5 bg-slate-900/60 p-4">

                  <span className="text-slate-400 block">Your Net Score</span>

                  <span className="text-2xl font-black text-white mt-1 block">{netScore.toFixed(2)}</span>

                  <span className="text-[11px] text-slate-500">out of {totalMaxMarks} marks</span>

                </div>



                <div className="rounded-xl border border-white/5 bg-slate-900/60 p-4">

                  <span className="text-slate-400 block">Expected Cut off</span>

                  <span className="text-2xl font-black text-amber-400 mt-1 block">{cutoffMarks}</span>

                  <span className="text-[11px] text-slate-500">{cutoffPercent}% benchmark score</span>

                </div>



                <div className="rounded-xl border border-white/5 bg-slate-900/60 p-4">

                  <span className="text-slate-400 block">Percentile</span>

                  <span className="text-2xl font-black text-emerald-600 dark:text-amber-400 mt-1 block">{percentile}%</span>

                  <span className="text-[11px] text-slate-500">higher than {percentile}% students</span>

                </div>



                <div className="rounded-xl border border-white/5 bg-slate-900/60 p-4">

                  <span className="text-slate-400 block">Estimated Rank</span>

                  <span className="text-2xl font-black text-indigo-300 mt-1 block">Rank {estimatedRank}</span>

                  <span className="text-[11px] text-slate-500">among 14500 peers</span>

                </div>

              </div>

            </div>



            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">

              <div className="rounded-2xl border border-emerald-500/30 bg-[#0F1D1F] p-4">

                <p className="font-mono text-[11px] text-emerald-400 min-h-[2.5rem] leading-snug">Correct</p>

                <p className="font-mono text-2xl font-black text-emerald-400 mt-1 min-h-[2.5rem] leading-snug">

                  {correct} <span className="text-xs text-emerald-500/70 font-normal">/ {activeQuestions.length}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-red-500/30 bg-[#1D1217] p-4">

                <p className="font-mono text-[11px] text-red-400 min-h-[2.5rem] leading-snug">Incorrect</p>

                <p className="font-mono text-2xl font-black text-red-400 mt-1 min-h-[2.5rem] leading-snug">

                  {incorrect} <span className="text-xs text-red-500/70 font-normal">/ {activeQuestions.length}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface p-4">

                <p className="font-mono text-[11px] text-text-secondary min-h-[2.5rem] leading-snug">Skipped</p>

                <p className="font-mono text-2xl font-black text-slate-300 mt-1 min-h-[2.5rem] leading-snug">

                  {unanswered} <span className="text-xs text-slate-500 font-normal">/ {activeQuestions.length}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface p-4">

                <p className="font-mono text-[11px] text-text-secondary min-h-[2.5rem] leading-snug">Accuracy</p>

                <p className="font-mono text-2xl font-black text-white mt-1 min-h-[2.5rem] leading-snug">

                  {answered ? Math.round((correct / answered) * 100) : 0}%

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface p-4">

                <p className="font-mono text-[11px] text-text-secondary min-h-[2.5rem] leading-snug">Score</p>

                <p className="font-mono text-2xl font-black text-white mt-1 min-h-[2.5rem] leading-snug">

                  {netScore.toFixed(2)} <span className="text-xs text-slate-500 font-normal">/ {totalMaxMarks}</span>

                </p>

              </div>



              <div className="rounded-2xl border border-border bg-surface p-4">

                <p className="font-mono text-[11px] text-text-secondary min-h-[2.5rem] leading-snug">Time spent</p>

                <p className="font-mono text-2xl font-black text-emerald-600 dark:text-amber-400 mt-1 min-h-[2.5rem] leading-snug">

                  {fmt((activePaper?.durationMinutes || 90) * 60 - seconds)}

                </p>

              </div>

            </div>



            {/* FULL SOLUTIONS */}

            <div className="rounded-2xl border border-border bg-surface p-6 space-y-6">

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">

                <div>

                  <h3 className="text-xl font-bold text-white">Solutions and Explanations</h3>

                  <p className="font-mono text-xs text-text-secondary mt-0.5 min-h-[2.5rem] leading-snug">

                    Review each question with verified official answer key and logic.

                  </p>

                </div>



                <div className="flex items-center gap-2">

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("all")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "all" ? "bg-[#00DDB0] text-slate-950 font-bold" : "bg-slate-900 text-slate-400"

                    }`}

                  >

                    All ({activeQuestions.length})

                  </button>

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("correct")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "correct" ? "bg-emerald-500 text-white font-bold" : "bg-slate-900 text-slate-400"

                    }`}

                  >

                    Correct ({correct})

                  </button>

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("incorrect")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "incorrect" ? "bg-red-500 text-white font-bold" : "bg-slate-900 text-slate-400"

                    }`}

                  >

                    Incorrect ({incorrect})

                  </button>

                  <button

                    type="button"

                    onClick={() => setSolutionFilter("skipped")}

                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${

                      solutionFilter === "skipped" ? "bg-amber-400 text-slate-950 font-bold" : "bg-slate-900 text-slate-400"

                    }`}

                  >

                    Skipped ({unanswered})

                  </button>

                </div>

              </div>



<div className="space-y-6">

  {pageSlice.map(({ item, originalIdx }) => {

    const userAns = answers[item.id];

    const isRight = userAns === item.metadata.answerIndex;

    const isSkipped = userAns === undefined;

    const boxClass = isRight ? "rounded-2xl border border-emerald-500/30 bg-[#0C1717] p-6 transition" : isSkipped ? "rounded-2xl border border-white/10 bg-[#0A0F1A] p-6 transition" : "rounded-2xl border border-red-500/30 bg-[#1A1015] p-6 transition";

    const badgeClass = isRight ? "px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300" : isSkipped ? "px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400" : "px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-300";

    return (

      <div key={`sol-${item.id}`} className={boxClass}>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">

          <div className="flex items-center gap-2 font-mono text-xs">

            <span className="font-bold text-emerald-600 dark:text-amber-400">Question {originalIdx + 1}</span>

            <span className={badgeClass}>{isRight ? "CORRECT" : isSkipped ? "SKIPPED" : "INCORRECT"}</span>

            <span className="text-slate-400">{item.metadata.subject} • {item.metadata.topic}</span>

          </div>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => toggleBookmark(item.id)} className="font-mono text-xs text-amber-300 hover:underline flex items-center gap-1">
              <span>{bookmarkedIds.includes(item.id) ? "★ Saved" : "☆ Bookmark"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReportTargetQuestion(item);
                setSelectedIssueType("Incorrect answer key");
                setReportComment("");
                setReportModalOpen(true);
              }}
              className="rounded-lg border border-white/10 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300 transition hover:border-red-400/50 hover:text-red-300 flex items-center gap-1"
            >
              <span>⚑</span>
              <span>Report</span>
            </button>
          </div>

        </div>

        <p className="mt-4 text-base font-semibold text-white leading-relaxed whitespace-pre-line min-h-[2.5rem] leading-snug">{item.metadata.question}</p>

        <div className="mt-5 space-y-2 font-mono text-xs">

          {item.metadata.options.map((opt, oIdx) => {

            const isCorrectKey = oIdx === item.metadata.answerIndex;

            const isYourChoice = oIdx === userAns;

            const optClass = isCorrectKey ? "border-emerald-500 bg-emerald-500/15 text-emerald-200 font-bold ring-1 ring-emerald-500/40" : isYourChoice && !isCorrectKey ? "border-red-500 bg-red-500/15 text-red-200 font-bold" : "border-white/5 bg-slate-950/40 text-slate-400";

            return (

              <div key={`sol-opt-${item.id}-${oIdx}`} className={`rounded-xl border p-3 flex items-center justify-between ${optClass}`}>

                <span>{String.fromCharCode(65 + oIdx)}. {opt}</span>

                {isCorrectKey && <span className="text-emerald-400 font-bold">Official Key</span>}

                {isYourChoice && !isCorrectKey && <span className="text-red-400 font-bold">Your Choice</span>}

              </div>

            );

          })}

        </div>

        <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4 font-mono text-xs text-slate-300">

          <p className="font-bold text-emerald-400 mb-1 min-h-[2.5rem] leading-snug">Verified Explanation:</p>

          <p className="font-sans text-xs leading-relaxed text-slate-200 min-h-[2.5rem] leading-snug">{item.metadata.explanation || "Official answer key verified by examination authorities."}</p>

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
              <div className="mt-4 border-t border-emerald-500/15 pt-3">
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
                      ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                      : "border-white/10 bg-slate-900/90 text-rose-300 hover:border-rose-400/40 hover:bg-rose-500/10"
                  }`}
                >
                  <span>Why Other Options Are Incorrect</span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">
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
                              ? "border-red-500/40 bg-red-950/25 text-red-200"
                              : "border-white/5 bg-slate-950/50 text-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold">
                            <span className={isPickedWrong ? "text-red-300" : "text-slate-200"}>
                              Option {letter}: {optText}
                            </span>
                            {isPickedWrong && (
                              <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] text-red-300">
                                Your Choice
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-sans text-xs leading-relaxed text-slate-300">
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

  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-xs">

    <button type="button" disabled={safePage <= 1} onClick={() => setSolutionPage((p) => Math.max(1, p - 1))} className="rounded-xl border border-white/10 bg-slate-900 px-4 py-2 font-bold text-slate-300 hover:text-white disabled:opacity-40">← Previous 10</button>

    <div className="flex flex-wrap items-center gap-1.5">

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (<button key={`sol-page-${pageNum}`} type="button" onClick={() => setSolutionPage(pageNum)} className={`h-8 w-8 rounded-lg font-bold transition ${pageNum === safePage ? "bg-[#00DDB0] text-slate-950" : "bg-slate-900 text-slate-400 hover:text-white"}`}>{pageNum}</button>))}

    </div>

    <button type="button" disabled={safePage >= totalPages} onClick={() => setSolutionPage((p) => Math.min(totalPages, p + 1))} className="rounded-xl border border-white/10 bg-slate-900 px-4 py-2 font-bold text-slate-300 hover:text-white disabled:opacity-40">Next 10 →</button>

  </div>

)}

            </div>

          </div>

        )}

      </div>

      </div>

  );

}







export default PyqPage;

