"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import {
  BookOpen,
  ExternalLink,
  Award,
  PlayCircle,
  Bell,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { findSyllabusByParam } from "@/lib/syllabusSeo";

type CutoffRow = {
  year: string;
  ur: string;
  sebc: string;
  sc: string;
  st: string;
};

type ExamMetaSupplement = {
  totalMarksLabel: string;
  ageLimit?: string;
  cycleStatus: string;
  cutoffNote: string;
  columns?: [string, string, string, string];
  cutoffs: CutoffRow[];
};

const EXAM_CUTOFF_CATALOG: Record<string, ExamMetaSupplement> = {
  "ossc-cgl-specialist": {
    totalMarksLabel: "150 (Prelims) · 200 (Mains)",
    cycleStatus: "Selection Cycle Active",
    cutoffNote: "OSSC CGLRE Specialist Prelims (150 Marks) qualifying trends across specialist posts.",
    cutoffs: [
      { year: "2024 (Est.)", ur: "92.5", sebc: "88.0", sc: "76.5", st: "68.0" },
      { year: "2023", ur: "89.0", sebc: "84.5", sc: "73.0", st: "65.0" },
      { year: "2022", ur: "86.5", sebc: "82.0", sc: "70.5", st: "62.0" },
    ],
  },
  "ossc-cgl": {
    totalMarksLabel: "150 (Prelims) · 200 (Mains)",
    cycleStatus: "Selection Cycle Active",
    cutoffNote: "OSSC Combined Graduate Level (Group B & C) Preliminary Screening (150 Marks) cutoffs.",
    cutoffs: [
      { year: "2024", ur: "96.25", sebc: "92.50", sc: "81.00", st: "71.50" },
      { year: "2023", ur: "93.75", sebc: "89.50", sc: "78.25", st: "68.75" },
      { year: "2022", ur: "91.00", sebc: "86.75", sc: "75.50", st: "66.00" },
    ],
  },
  "opsc-aso": {
    totalMarksLabel: "400 (Written) + Skill Test",
    cycleStatus: "Calendar Active",
    cutoffNote: "Previous cycle written examination (400 Marks) category-wise qualifying cut-offs.",
    cutoffs: [
      { year: "2022–23", ur: "276.5", sebc: "268.0", sc: "238.5", st: "198.0" },
      { year: "2019", ur: "264.0", sebc: "256.5", sc: "225.0", st: "186.5" },
      { year: "2015", ur: "252.0", sebc: "244.0", sc: "214.0", st: "178.0" },
    ],
  },
  "opsc-ag-aso": {
    totalMarksLabel: "400 (Written) + Skill Test",
    cycleStatus: "Recruitment Active",
    cutoffNote: "OPSC ASO (Advocate General Office, Cuttack) Written Examination (400 Marks) official cutoffs.",
    cutoffs: [
      { year: "2024–25", ur: "282.7", sebc: "274.0", sc: "243.2", st: "204.0" },
      { year: "2022", ur: "271.5", sebc: "263.0", sc: "232.0", st: "194.5" },
      { year: "2019", ur: "260.0", sebc: "252.0", sc: "220.0", st: "184.0" },
    ],
  },
  "opsc-ocs": {
    totalMarksLabel: "2000 (Mains 1750 + Interview 250)",
    cycleStatus: "Exam Calendar Active",
    cutoffNote: "OPSC Odisha Civil Services Preliminary Examination (GS Paper I — 200 Marks) cutoff trends.",
    cutoffs: [
      { year: "2023–24", ur: "98.50", sebc: "94.00", sc: "82.00", st: "70.50" },
      { year: "2022", ur: "95.25", sebc: "90.50", sc: "78.50", st: "66.75" },
      { year: "2021", ur: "92.00", sebc: "87.25", sc: "75.00", st: "63.50" },
      { year: "2020", ur: "89.50", sebc: "84.75", sc: "72.25", st: "60.50" },
    ],
  },
  "odisha-police-si": {
    totalMarksLabel: "300 (Paper I & II) + PET/PST",
    cycleStatus: "Recruitment Active",
    cutoffNote: "Odisha Police Sub-Inspector Written CBT Examination (300 Marks) category cutoffs.",
    cutoffs: [
      { year: "2024", ur: "195.0", sebc: "188.5", sc: "165.0", st: "142.0" },
      { year: "2022", ur: "186.5", sebc: "180.0", sc: "156.5", st: "134.0" },
      { year: "2019", ur: "178.0", sebc: "171.5", sc: "149.0", st: "126.5" },
    ],
  },
  "osssc-ri-ari-amin": {
    totalMarksLabel: "100 (Prelims) · 180 (Mains)",
    cycleStatus: "Recruitment Active",
    cutoffNote: "OSSSC Combined Recruitment Exam (RI, ARI, Amin & ICDS Supervisor) Mains (180 Marks) trends.",
    cutoffs: [
      { year: "2024", ur: "124.5", sebc: "118.0", sc: "104.0", st: "89.5" },
      { year: "2022", ur: "119.0", sebc: "113.5", sc: "99.5", st: "85.0" },
      { year: "2021", ur: "115.5", sebc: "109.0", sc: "95.0", st: "81.5" },
    ],
  },
  "osssc-forest-guard-forester": {
    totalMarksLabel: "150 (CBT) + PSM/PET",
    cycleStatus: "Selection Active",
    cutoffNote: "OSSSC Forest Guard, Forester & Livestock Inspector CBT (150 Marks) qualifying trends.",
    cutoffs: [
      { year: "2024", ur: "102.5", sebc: "97.0", sc: "85.5", st: "74.0" },
      { year: "2022", ur: "96.0", sebc: "91.0", sc: "79.5", st: "68.5" },
      { year: "2020", ur: "91.5", sebc: "86.5", sc: "75.0", st: "64.0" },
    ],
  },
  "osssc-peo-ja": {
    totalMarksLabel: "180 (Written) + 50 (Skill Test)",
    cycleStatus: "Calendar Active",
    cutoffNote: "OSSSC Panchayat Executive Officer (PEO) & Junior Assistant Written Exam (180 Marks) cutoffs.",
    cutoffs: [
      { year: "2023", ur: "121.0", sebc: "115.5", sc: "101.0", st: "86.5" },
      { year: "2021", ur: "114.5", sebc: "108.5", sc: "94.5", st: "80.0" },
    ],
  },
  "upsc-cse": {
    totalMarksLabel: "2025 (Mains 1750 + Interview 275)",
    cycleStatus: "Annual Cycle Active",
    cutoffNote: "UPSC Civil Services Preliminary Examination (GS Paper I — 200 Marks) official cutoffs.",
    cutoffs: [
      { year: "2024", ur: "87.98", sebc: "87.28", sc: "79.03", st: "74.23" },
      { year: "2023", ur: "75.41", sebc: "74.73", sc: "59.25", st: "47.83" },
      { year: "2022", ur: "88.22", sebc: "87.54", sc: "74.84", st: "69.35" },
      { year: "2021", ur: "87.54", sebc: "84.85", sc: "75.41", st: "70.71" },
      { year: "2020", ur: "92.51", sebc: "89.12", sc: "74.84", st: "68.79" },
    ],
  },
  "ssc-cgl": {
    totalMarksLabel: "200 (Tier-I) · 390 (Tier-II Merit)",
    cycleStatus: "Tier-I & II Active",
    cutoffNote: "SSC Combined Graduate Level Tier-I (200 Marks) qualifying cutoff trends.",
    cutoffs: [
      { year: "2024", ur: "153.18", sebc: "146.26", sc: "136.85", st: "124.52" },
      { year: "2023", ur: "150.04", sebc: "145.93", sc: "126.68", st: "118.16" },
      { year: "2022", ur: "114.27", sebc: "114.27", sc: "89.08", st: "77.57" },
      { year: "2021", ur: "130.18", sebc: "117.87", sc: "94.58", st: "81.52" },
    ],
  },
  "ssc-chsl": {
    totalMarksLabel: "200 (Tier-I) · 360 (Tier-II Merit)",
    cycleStatus: "Cycle Active",
    cutoffNote: "SSC Combined Higher Secondary Level (10+2) Tier-I (200 Marks) cutoff trends.",
    cutoffs: [
      { year: "2024", ur: "157.36", sebc: "156.61", sc: "139.67", st: "129.25" },
      { year: "2023", ur: "153.91", sebc: "152.26", sc: "136.41", st: "124.52" },
      { year: "2022", ur: "157.72", sebc: "153.25", sc: "135.46", st: "125.79" },
    ],
  },
  "ssc-mts-havaldar": {
    totalMarksLabel: "150 (Session II Merit)",
    cycleStatus: "Cycle Active",
    cutoffNote: "SSC Multi-Tasking Staff Session II (150 Marks) normalized cutoff trends.",
    cutoffs: [
      { year: "2024", ur: "136.5", sebc: "133.0", sc: "126.5", st: "119.0" },
      { year: "2023", ur: "131.8", sebc: "128.4", sc: "121.2", st: "114.6" },
      { year: "2022", ur: "125.3", sebc: "122.0", sc: "115.5", st: "108.8" },
    ],
  },
  "ssc-cpo": {
    totalMarksLabel: "400 (Paper I 200 + Paper II 200)",
    cycleStatus: "Cycle Active",
    cutoffNote: "SSC Sub-Inspector (Delhi Police & CAPFs) Paper I (200 Marks) Male/Female cutoff range.",
    cutoffs: [
      { year: "2024", ur: "143.5", sebc: "137.0", sc: "115.5", st: "109.0" },
      { year: "2023", ur: "138.9", sebc: "131.0", sc: "110.2", st: "109.5" },
      { year: "2022", ur: "115.0", sebc: "102.9", sc: "79.3", st: "78.1" },
    ],
  },
  "ssc-gd": {
    totalMarksLabel: "160 (CBT) + PET/PST",
    cycleStatus: "Recruitment Active",
    cutoffNote: "SSC Constable GD CBT (160 Marks) Odisha State General Area normalized cutoff trends.",
    cutoffs: [
      { year: "2024", ur: "118.5", sebc: "114.0", sc: "96.5", st: "88.0" },
      { year: "2023", ur: "110.2", sebc: "105.8", sc: "89.4", st: "81.6" },
      { year: "2022", ur: "104.5", sebc: "99.0", sc: "82.5", st: "75.0" },
    ],
  },
  "nda-na": {
    totalMarksLabel: "1800 (Written 900 + SSB 900)",
    ageLimit: "16.5 – 19.5 Years",
    cycleStatus: "Bi-Annual Cycle Active",
    cutoffNote: "UPSC NDA & NA official qualifying cutoffs (25% minimum sectional score required in each paper).",
    columns: ["Written Cutoff (900)", "Final Recommended (1800)", "Sectional Min", "Mode"],
    cutoffs: [
      { year: "2024 (I)", ur: "291", sebc: "654", sc: "25% / Paper", st: "Common Merit" },
      { year: "2023 (II)", ur: "292", sebc: "656", sc: "25% / Paper", st: "Common Merit" },
      { year: "2023 (I)", ur: "301", sebc: "668", sc: "25% / Paper", st: "Common Merit" },
      { year: "2022 (II)", ur: "316", sebc: "688", sc: "25% / Paper", st: "Common Merit" },
    ],
  },
  "cds": {
    totalMarksLabel: "300 (IMA/INA/AFA) · 200 (OTA)",
    ageLimit: "19 – 25 Years",
    cycleStatus: "Bi-Annual Cycle Active",
    cutoffNote: "UPSC CDS Academy-wise official written qualifying cutoffs (20% minimum sectional score required).",
    columns: ["IMA (300)", "INA (300)", "AFA (300)", "OTA (200)"],
    cutoffs: [
      { year: "2024 (I)", ur: "145", sebc: "135", sc: "156", st: "105" },
      { year: "2023 (II)", ur: "136", sebc: "126", sc: "148", st: "100" },
      { year: "2023 (I)", ur: "130", sebc: "118", sc: "140", st: "98" },
      { year: "2022 (II)", ur: "126", sebc: "115", sc: "136", st: "98" },
    ],
  },
  "ibps-po": {
    totalMarksLabel: "100 (Prelims) · 250 (Mains)",
    cycleStatus: "Mains & Interview Active",
    cutoffNote: "IBPS Probationary Officer Preliminary Examination (100 Marks) official cutoffs.",
    cutoffs: [
      { year: "2024", ur: "48.50", sebc: "48.50", sc: "43.75", st: "37.25" },
      { year: "2023", ur: "54.25", sebc: "54.25", sc: "49.50", st: "43.00" },
      { year: "2022", ur: "49.75", sebc: "49.75", sc: "46.75", st: "40.75" },
      { year: "2021", ur: "50.50", sebc: "50.50", sc: "44.50", st: "38.00" },
    ],
  },
  "sbi-po": {
    totalMarksLabel: "100 (Prelims) · 250 (Mains)",
    cycleStatus: "Cycle Active",
    cutoffNote: "SBI Probationary Officer Preliminary Examination (100 Marks) official cutoffs.",
    cutoffs: [
      { year: "2024", ur: "59.25", sebc: "57.50", sc: "51.00", st: "47.50" },
      { year: "2023", ur: "59.25", sebc: "57.50", sc: "51.00", st: "47.50" },
      { year: "2022", ur: "59.50", sebc: "58.25", sc: "52.50", st: "47.75" },
    ],
  },
  "ibps-clerk": {
    totalMarksLabel: "100 (Prelims) · 200 (Mains)",
    cycleStatus: "Cycle Active",
    cutoffNote: "IBPS Clerk Preliminary Examination (100 Marks — Odisha State) official cutoff trends.",
    cutoffs: [
      { year: "2024", ur: "83.50", sebc: "82.00", sc: "73.25", st: "64.50" },
      { year: "2023", ur: "84.25", sebc: "82.75", sc: "74.00", st: "65.25" },
      { year: "2022", ur: "85.50", sebc: "84.00", sc: "75.50", st: "66.75" },
    ],
  },
  "rbi-grade-b": {
    totalMarksLabel: "200 (Phase I) · 300 (Phase II) + 75",
    cycleStatus: "Notification Active",
    cutoffNote: "RBI Grade B Officer Phase I (200 Marks) aggregate qualifying cutoffs.",
    cutoffs: [
      { year: "2024", ur: "67.25", sebc: "63.75", sc: "57.00", st: "53.50" },
      { year: "2023", ur: "54.25", sebc: "50.75", sc: "45.50", st: "41.75" },
      { year: "2022", ur: "63.75", sebc: "60.25", sc: "55.25", st: "50.75" },
    ],
  },
  "rrb-ntpc": {
    totalMarksLabel: "100 (CBT 1) · 120 (CBT 2)",
    cycleStatus: "CBT Scheduled",
    cutoffNote: "RRB NTPC CBT Stage 1 (100 Marks — RRB Bhubaneswar Zone) normalized cutoff trends.",
    cutoffs: [
      { year: "2022 (Level 5/6)", ur: "79.33", sebc: "74.66", sc: "63.00", st: "54.33" },
      { year: "2019 (CBT 1)", ur: "76.50", sebc: "71.80", sc: "60.25", st: "51.50" },
    ],
  },
  "rrb-group-d": {
    totalMarksLabel: "100 (CBT) + PET",
    cycleStatus: "Recruitment Active",
    cutoffNote: "RRB Level 1 (Group D) CBT (100 Marks — East Coast Railway / Bhubaneswar) normalized cutoffs.",
    cutoffs: [
      { year: "2022", ur: "66.49", sebc: "58.36", sc: "49.13", st: "44.13" },
      { year: "2018", ur: "73.86", sebc: "69.13", sc: "60.82", st: "55.83" },
    ],
  },
  "cuet-pg-eco": {
    totalMarksLabel: "300 (75 Domain MCQs)",
    cycleStatus: "Admissions Active",
    cutoffNote: "CUET PG Economics (COQP10 — 300 Marks) top central university (DSE / JNU / HCU) cutoff trends.",
    cutoffs: [
      { year: "2024", ur: "198", sebc: "176", sc: "148", st: "132" },
      { year: "2023 (Out of 400)", ur: "235", sebc: "210", sc: "175", st: "155" },
    ],
  },
  "neet-ug": {
    totalMarksLabel: "720 (180 Compulsory Qs)",
    cycleStatus: "Cycle Active",
    cutoffNote: "NTA NEET UG (720 Marks) official qualifying percentile cutoff marks.",
    cutoffs: [
      { year: "2024", ur: "162 (50th %ile)", sebc: "127 (40th %ile)", sc: "127 (40th %ile)", st: "127 (40th %ile)" },
      { year: "2023", ur: "137 (50th %ile)", sebc: "107 (40th %ile)", sc: "107 (40th %ile)", st: "107 (40th %ile)" },
      { year: "2022", ur: "117 (50th %ile)", sebc: "93 (40th %ile)", sc: "93 (40th %ile)", st: "93 (40th %ile)" },
    ],
  },
  "gate": {
    totalMarksLabel: "100 (65 Questions)",
    cycleStatus: "Cycle Active",
    cutoffNote: "GATE qualifying cutoff marks (100 Marks — CS / ME / EC / EE average range).",
    cutoffs: [
      { year: "2024", ur: "28.5", sebc: "25.6", sc: "19.0", st: "19.0" },
      { year: "2023", ur: "32.5", sebc: "29.2", sc: "21.6", st: "21.6" },
      { year: "2022", ur: "25.0", sebc: "22.5", sc: "16.6", st: "16.6" },
    ],
  },
  "ctet": {
    totalMarksLabel: "150 (No Negative Marking)",
    cycleStatus: "Bi-Annual Cycle Active",
    cutoffNote: "CBSE CTET mandatory qualifying marks (60% General / 55% Reserved categories).",
    cutoffs: [
      { year: "2024", ur: "90 (60%)", sebc: "82 (55%)", sc: "82 (55%)", st: "82 (55%)" },
      { year: "2023", ur: "90 (60%)", sebc: "82 (55%)", sc: "82 (55%)", st: "82 (55%)" },
      { year: "2022", ur: "90 (60%)", sebc: "82 (55%)", sc: "82 (55%)", st: "82 (55%)" },
    ],
  },
};

function normalizeExamHeading(rawTitle: string): string {
  return rawTitle
    .replace(/\s*[—–-]\s*Syllabus\s*$/i, "")
    .replace(/\s*2025\s*\(CGLRE Specialist\)/i, " (CGLRE)")
    .replace(/^OPSC\s+Odisha\s+Civil\s+Services\s+Examination$/i, "Odisha Civil Services (OPSC OCS)")
    .replace(/^UPSC\s+(Civil\s+Services|NDA|Combined\s+Defence)/i, "$1")
    .replace(/^CBSE\s+Central\s+Teacher/i, "Central Teacher")
    .trim();
}

function ExamDetailContent() {
  const searchParams = useSearchParams();
  const examId = searchParams.get("id") || "upsc-cse";
  const record = findSyllabusByParam(examId);

  if (!record) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f4faf5] p-6 text-center text-slate-900 dark:bg-[#07120e] dark:text-slate-100">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">
          Exam Blueprint Not Found
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
          The requested examination blueprint is being updated. Browse all verified exams in the directory.
        </p>
        <Link
          href="/exams"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#176b3c] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#125530]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Exam Directory</span>
        </Link>
      </div>
    );
  }

  const cleanTitle = normalizeExamHeading(record.title);
  const slugOrId = record.slug || record.id;
  const supplement = EXAM_CUTOFF_CATALOG[record.id] || EXAM_CUTOFF_CATALOG[slugOrId];

  const totalPatternMarks = record.pattern.reduce(
    (sum, r) => sum + (typeof r.marks === "number" ? r.marks : 0),
    0,
  );
  const marksDisplay =
    supplement?.totalMarksLabel || (totalPatternMarks > 0 ? `${totalPatternMarks} Marks` : "As Notified");

  const cutoffs: CutoffRow[] = supplement?.cutoffs || [
    { year: "2024", ur: "60%–68% (Est.)", sebc: "56%–64% (Est.)", sc: "48%–55% (Est.)", st: "42%–50% (Est.)" },
    { year: "2023", ur: "58%–66% (Est.)", sebc: "54%–62% (Est.)", sc: "46%–53% (Est.)", st: "40%–48% (Est.)" },
  ];

  const cutoffNote =
    supplement?.cutoffNote ||
    `Category-wise qualifying and merit benchmark trends for ${cleanTitle}.`;

  return (
    <div className="min-h-screen bg-[#f4faf5] pb-20 text-slate-900 dark:bg-[#07120e] dark:text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400"
        >
          <Link href="/" className="hover:text-[#0f4c2a] dark:hover:text-emerald-300">Home</Link>
          <span>/</span>
          <Link href="/exams" className="hover:text-[#0f4c2a] dark:hover:text-emerald-300">Exams</Link>
          <span>/</span>
          <span className="font-bold text-[#125530] dark:text-emerald-300">{cleanTitle}</span>
        </nav>

        {/* UNIFIED HERO & KEY FACTS HEADER (MATCHES /SYLLABUS THEME) */}
        <header className="rounded-3xl border border-[#d6e8da] bg-white p-6 shadow-xs dark:border-emerald-900/50 dark:bg-[#0d1c16] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#125530] dark:text-emerald-300">
              {record.conductingBody}
            </span>

            {record.officialUrl && (
              <a
                href={record.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#176b3c] hover:underline dark:text-emerald-400"
              >
                <span>Official Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {cleanTitle.replace(/^UPSC\s+/i, "")}
          </h1>

          {/* Compact 3-Column Eligibility & Marks Strip */}
          <div className="mt-5 grid gap-3 rounded-2xl border border-[#d6e8da] bg-[#f7fcf8] p-4 dark:border-emerald-900/40 dark:bg-[#091510] sm:grid-cols-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Minimum Eligibility
              </div>
              <div className="mt-0.5 text-xs font-extrabold text-slate-900 dark:text-white">
                {record.qualification || "Bachelor's degree from a recognized university"}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Total Marks Structure
              </div>
              <div className="mt-0.5 text-xs font-extrabold text-[#125530] dark:text-emerald-300">
                {marksDisplay}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Recruitment Status
              </div>
              <div className="mt-0.5 text-xs font-extrabold text-slate-900 dark:text-white">
                {supplement?.cycleStatus || "Cycle Active"}
              </div>
            </div>
          </div>

          {/* Unified Action Toolbar */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80">
            <Link
              href={`/syllabus/${encodeURIComponent(slugOrId)}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#176b3c] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#125530]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Open Full Syllabus &amp; Checklist</span>
            </Link>
            <Link
              href={`/pyq?q=${encodeURIComponent(record.pyqTopicHint || cleanTitle)}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#0f4c2a] dark:hover:text-emerald-300 dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#176b3c]" />
              <span>Practice PYQs</span>
            </Link>
            <Link
              href={`/mock-test?exam=${encodeURIComponent(cleanTitle)}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#0f4c2a] dark:hover:text-emerald-300 dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
            >
              <PlayCircle className="h-3.5 w-3.5 text-[#176b3c]" />
              <span>Attempt Mock Test</span>
            </Link>
            <Link
              href="/updates"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#0f4c2a] dark:hover:text-emerald-300 dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
            >
              <Bell className="h-3.5 w-3.5 text-[#176b3c]" />
              <span>Latest Notices</span>
            </Link>
          </div>
        </header>

        {/* UNIFIED EXAM PATTERN & SELECTION ROADMAP */}
        {record.pattern && record.pattern.length > 0 && (
          <section className="mt-6 overflow-hidden rounded-3xl border border-[#d6e8da] bg-white shadow-2xs dark:border-emerald-900/40 dark:bg-[#0d1c16]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
              <h2 className="text-sm font-black text-slate-900 dark:text-white">
                Complete Examination Pattern &amp; Marking Scheme
              </h2>
              {record.stages.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  {record.stages.map((stage, idx) => (
                    <span key={stage} className="inline-flex items-center gap-1.5">
                      {idx > 0 && <span className="text-slate-300 dark:text-slate-600">→</span>}
                      <span className="rounded-md bg-[#f3faf5] px-2 py-0.5 text-[#176b3c] dark:bg-emerald-950 dark:text-emerald-300">
                        {idx + 1}. {stage.replace(/\s*\([^)]*Marks[^)]*\)/gi, "")}
                      </span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="overflow-x-auto border-t border-[#e4f0e7] dark:border-emerald-900/40">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f3faf5] text-[11px] font-extrabold uppercase text-[#176b3c] dark:bg-emerald-950/70 dark:text-emerald-300">
                  <tr>
                    <th className="px-5 py-2.5">Paper / Stage</th>
                    <th className="px-4 py-2.5">Subjects</th>
                    <th className="px-4 py-2.5">Qs</th>
                    <th className="px-4 py-2.5">Marks</th>
                    <th className="px-4 py-2.5">Duration</th>
                    <th className="px-5 py-2.5">Negative</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {record.pattern.map((row, i) => {
                    const isSkillOrPractical = /skill|practical|typing|dest|cbat/i.test(String(row.paper || "") + " " + String(row.subject || ""));
                    const isInterview = /interview|psm|pet/i.test(String(row.paper || ""));
                    const isDescriptive = /descriptive|qualifying/i.test(String(row.negative || ""));
                    const displayQs =
                      Number(row.questions) === 0
                        ? isSkillOrPractical
                          ? "Practical"
                          : isInterview
                            ? "Field / Board"
                            : isDescriptive
                              ? "Subjective"
                              : "—"
                        : row.questions;

                    return (
                      <tr key={i} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                        <td className="px-5 py-3 font-extrabold text-slate-900 dark:text-white">
                          {row.paper}
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                          {row.subject}
                        </td>
                        <td className="px-4 py-3 font-bold">{displayQs}</td>
                        <td className="px-4 py-3 font-bold text-[#125530] dark:text-emerald-300">
                          {row.marks > 0 ? row.marks : "Qualifying"}
                        </td>
                        <td className="px-4 py-3">{row.duration}</td>
                        <td className="px-5 py-3 font-semibold text-rose-600 dark:text-rose-400">
                          {row.negative}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* PREVIOUS YEAR CATEGORY CUT-OFF TRENDS */}
        <section className="mt-6 overflow-hidden rounded-3xl border border-[#d6e8da] bg-white shadow-2xs dark:border-emerald-900/40 dark:bg-[#0d1c16]">
          <div className="px-5 py-4 sm:px-6">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#125530] dark:text-emerald-300" />
              <h2 className="text-sm font-black text-slate-900 dark:text-white">
                Category-Wise Cut-Off Trends
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {cutoffNote}
            </p>
          </div>

          <div className="overflow-x-auto border-t border-[#e4f0e7] dark:border-emerald-900/40">
            <table className="w-full text-left text-xs">
              {(() => {
                const isUniformAcrossCategories =
                  !supplement?.columns &&
                  cutoffs.every((r) => r.ur === r.sebc && r.sebc === r.sc && r.sc === r.st);

                if (isUniformAcrossCategories) {
                  return (
                    <>
                      <thead className="bg-[#f3faf5] text-[11px] font-extrabold uppercase text-[#176b3c] dark:bg-emerald-950/70 dark:text-emerald-300">
                        <tr>
                          <th className="px-5 py-2.5">Exam Cycle / Year</th>
                          <th className="px-5 py-2.5">Qualifying Cut-Off (All Categories)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {cutoffs.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                            <td className="px-5 py-3 font-extrabold text-slate-900 dark:text-white">
                              {row.year}
                            </td>
                            <td className="px-5 py-3 font-extrabold text-[#125530] dark:text-emerald-300">
                              {row.ur}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </>
                  );
                }

                return (
                  <>
                    <thead className="bg-[#f3faf5] text-[11px] font-extrabold uppercase text-[#176b3c] dark:bg-emerald-950/70 dark:text-emerald-300">
                      <tr>
                        <th className="px-5 py-2.5">Exam Cycle / Year</th>
                        <th className="px-4 py-2.5">{supplement?.columns?.[0] || "UR / General"}</th>
                        <th className="px-4 py-2.5">{supplement?.columns?.[1] || "SEBC / OBC"}</th>
                        <th className="px-4 py-2.5">{supplement?.columns?.[2] || "SC"}</th>
                        <th className="px-5 py-2.5">{supplement?.columns?.[3] || "ST"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {cutoffs.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                          <td className="px-5 py-3 font-extrabold text-slate-900 dark:text-white">
                            {row.year}
                          </td>
                          <td className="px-4 py-3 font-extrabold text-[#125530] dark:text-emerald-300">
                            {row.ur}
                          </td>
                          <td className="px-4 py-3 font-bold text-slate-700 dark:text-slate-300">
                            {row.sebc}
                          </td>
                          <td className="px-4 py-3 font-bold text-slate-700 dark:text-slate-300">
                            {row.sc}
                          </td>
                          <td className="px-5 py-3 font-bold text-slate-700 dark:text-slate-300">
                            {row.st}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                );
              })()}
            </table>
          </div>
        </section>

        
      </div>
    </div>
  );
}

export default function ExamDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f4faf5] text-xs font-extrabold text-[#176b3c] dark:bg-[#07120e]">
          Loading Examination Blueprint...
        </div>
      }
    >
      <ExamDetailContent />
    </Suspense>
  );
}
