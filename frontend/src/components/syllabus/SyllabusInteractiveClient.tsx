"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckSquare,
  Square,
  Printer,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Search,
  Award,
  PlayCircle,
  ChevronsUpDown,
} from "lucide-react";
import type { ExamSyllabusRecord } from "@/data/examSyllabusCatalog";
import { StickyQuickActionDock } from "./StickyQuickActionDock";

function normalizeExamHeading(rawTitle: string): string {
  return rawTitle
    .replace(/\s*[—–-]\s*Syllabus\s*$/i, "")
    .replace(/\s*2025\s*\(CGLRE Specialist\)/i, " (CGLRE)")
    .replace(/^OPSC\s+Odisha\s+Civil\s+Services\s+Examination$/i, "Odisha Civil Services (OPSC OCS)")
    .replace(/^UPSC\s+(Civil\s+Services|NDA|Combined\s+Defence)/i, "$1")
    .replace(/^CBSE\s+Central\s+Teacher/i, "Central Teacher")
    .replace(/^OSSC\s+Odisha\s+/i, "OSSC ")
    .trim();
}

export function SyllabusInteractiveClient({ record }: { record: ExamSyllabusRecord }) {
  const cleanExamTitle = normalizeExamHeading(record.title);

  const cleanDescription =
    !record.description || /Admit Card Out|Advt\.\s*No\./i.test(record.description)
      ? `Stage-wise exam pattern, marking scheme, and interactive topic checklist for ${cleanExamTitle}.`
      : record.description.trim();

  const storageKey = `sarjom_syllabus_progress_${record.id}`;
  const [completedKeys, setCompletedKeys] = useState<string[]>([]);
  const [expandedPapers, setExpandedPapers] = useState<Record<number, boolean>>({});
  const [topicFilter, setTopicFilter] = useState("");
  const [hydrated, setHydrated] = useState(false);

  const allTopicKeys = useMemo(() => {
    const keys: string[] = [];
    record.metadata.papers.forEach((paper, pIdx) => {
      paper.units.forEach((unit, uIdx) => {
        unit.topics.forEach((_, tIdx) => {
          keys.push(`p${pIdx}-u${uIdx}-t${tIdx}`);
        });
      });
    });
    return keys;
  }, [record]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCompletedKeys(parsed.map(String));
      }
    } catch {
      // ignore storage errors
    }
    const initialOpen: Record<number, boolean> = {};
    record.metadata.papers.forEach((_, idx) => {
      initialOpen[idx] = true;
    });
    setExpandedPapers(initialOpen);
    setHydrated(true);
  }, [storageKey, record.metadata.papers]);

  const completedSet = useMemo(() => new Set(completedKeys), [completedKeys]);

  const toggleTopic = (key: string) => {
    setCompletedKeys((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const resetProgress = () => {
    setCompletedKeys([]);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const allExpanded = record.metadata.papers.every((_, idx) => expandedPapers[idx] !== false);
  const toggleAllPapers = () => {
    const nextState: Record<number, boolean> = {};
    record.metadata.papers.forEach((_, idx) => {
      nextState[idx] = !allExpanded;
    });
    setExpandedPapers(nextState);
  };

  const totalTopics = allTopicKeys.length;
  const completedCount = hydrated ? allTopicKeys.filter((k) => completedSet.has(k)).length : 0;
  const percentComplete = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
  const query = topicFilter.trim().toLowerCase();
  const slugOrId = record.slug || record.id;

  return (
    <div className="min-h-screen bg-[#f4faf5] pb-20 text-slate-900 dark:bg-[#07120e] dark:text-slate-100">
      {/* PRINT-ONLY PRO A4 SYLLABUS STYLES */}
      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 12mm 11mm 15mm 11mm;
          @bottom-center {
            content: "Page " counter(page) " of " counter(pages);
            font-size: 8.5pt;
            font-weight: 700;
            color: #176b3c;
          }
        }
        @media print {
          html, body {
            background: #ffffff !important;
            color: #0f172a !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * {
            visibility: hidden !important;
          }
          #sarjom-syllabus-print-root,
          #sarjom-syllabus-print-root * {
            visibility: visible !important;
          }
          #sarjom-syllabus-print-root {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            background: #ffffff !important;
            color: #0f172a !important;
            padding-bottom: 12mm !important;
          }
          .no-print {
            display: none !important;
          }
          .print-only-block {
            display: block !important;
          }
          .print-avoid-break {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .sarjom-syllabus-watermark {
            position: fixed !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
            opacity: 0.1 !important;
            pointer-events: none !important;
            z-index: 0 !important;
          }
          .sarjom-syllabus-footer {
            position: fixed !important;
            bottom: 0 !important;
            left: 0 !important;
            right: 0 !important;
            height: 6.5mm !important;
            border-top: 1.5px solid #176b3c !important;
            background: #ffffff !important;
            padding-top: 2px !important;
            font-size: 8.5pt !important;
            color: #334155 !important;
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            z-index: 9999 !important;
          }
        }
      `}</style>

      <div id="sarjom-syllabus-print-root" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Print Watermark & Footer */}
        <div className="sarjom-syllabus-watermark hidden print-only-block" aria-hidden="true">
          <img
            src="/logo-transparent.png"
            alt=""
            width={280}
            height={280}
            className="h-64 w-64 object-contain"
          />
        </div>
        <div className="sarjom-syllabus-footer hidden">
          <span className="font-black tracking-wide text-[#176b3c]">
            @SARJOM EXAM (Official Syllabus &amp; Exam Pattern)
          </span>
          <a
            href="https://sarjomexam.in"
            className="font-extrabold text-[#176b3c] underline decoration-[#176b3c]/50"
          >
            https://sarjomexam.in
          </a>
        </div>

        {/* Print-Only Masthead */}
        <div className="mb-4 hidden overflow-hidden rounded-xl border-2 border-[#176b3c] bg-white print-only-block">
          <div className="flex items-center justify-between gap-4 border-b border-[#176b3c]/25 bg-[#f2f9f4] px-4 py-2.5">
            <div className="flex items-center gap-3">
              <img
                src="/logo-rounded.png"
                alt="SARJOM EXAM"
                width={48}
                height={48}
                className="h-11 w-11 rounded-full border border-[#176b3c]/25 bg-white object-contain"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-black text-[#124729]">SARJOM EXAM</span>
                  <span className="rounded bg-[#176b3c] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white">
                    OFFICIAL SYLLABUS PDF
                  </span>
                </div>
                <p className="text-[10.5px] font-semibold text-slate-600">
                  {record.conductingBody}
                </p>
              </div>
            </div>
            <div className="text-right text-[10px] text-slate-700">
              <div className="text-xs font-black text-[#176b3c]">sarjomexam.in</div>
              <div>Total Topics: {totalTopics}</div>
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="no-print mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400"
        >
          <Link href="/" className="hover:text-[#176b3c]">Home</Link>
          <span>/</span>
          <Link href="/syllabus" className="hover:text-[#176b3c]">Syllabus</Link>
          <span>/</span>
          <span className="font-bold text-[#176b3c] dark:text-emerald-400">{cleanExamTitle}</span>
        </nav>

        {/* HERO HEADER (ZERO REPETITION) */}
        <header className="rounded-3xl border border-[#d6e8da] bg-white p-6 shadow-xs dark:border-emerald-900/50 dark:bg-[#0d1c16] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-400">
              {record.conductingBody}
            </span>

            {record.officialUrl && (
              <a
                href={record.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print inline-flex items-center gap-1.5 text-xs font-extrabold text-[#176b3c] hover:underline dark:text-emerald-400"
              >
                <span>Official Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {cleanExamTitle}: Syllabus &amp; Exam Pattern
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {cleanDescription}
          </p>

          {/* Action Toolbar */}
          <div className="no-print mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#176b3c] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#125530]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save Syllabus PDF</span>
            </button>
            <Link
              href={`/exams/details?id=${encodeURIComponent(slugOrId)}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
            >
              <Award className="h-3.5 w-3.5 text-[#176b3c]" />
              <span>Exam Details</span>
            </Link>
            <Link
              href={`/pyq?q=${encodeURIComponent(record.pyqTopicHint || cleanExamTitle)}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#176b3c]" />
              <span>Practice PYQs</span>
            </Link>
            <Link
              href={`/mock-test?exam=${encodeURIComponent(cleanExamTitle)}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
            >
              <PlayCircle className="h-3.5 w-3.5 text-[#176b3c]" />
              <span>Attempt Mock Test</span>
            </Link>
          </div>

          {/* Progress Bar (Only visible when user starts ticking topics) */}
          {completedCount > 0 && (
            <div className="no-print mt-5 rounded-2xl border border-[#d6e8da] bg-[#f7fcf8] p-4 dark:border-emerald-900/50 dark:bg-[#091510]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#176b3c] dark:text-emerald-400" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    Your Progress
                  </span>
                  <span className="rounded-md bg-[#176b3c] px-2 py-0.5 text-xs font-black text-white">
                    {completedCount} / {totalTopics} Topics ({percentComplete}%)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-rose-600"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#176b3c] transition-all duration-300"
                  style={{ width: `${percentComplete}%` }}
                />
              </div>
            </div>
          )}
        </header>

        {/* UNIFIED EXAM PATTERN & SELECTION ROADMAP */}
        {record.pattern && record.pattern.length > 0 && (
          <section className="print-avoid-break mt-6 overflow-hidden rounded-3xl border border-[#d6e8da] bg-white shadow-2xs dark:border-emerald-900/40 dark:bg-[#0d1c16]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
              <h2 className="text-sm font-black text-slate-900 dark:text-white">
                Exam Pattern &amp; Marking Scheme
              </h2>
              {record.stages.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  {record.stages.map((stage, idx) => (
                    <span key={stage} className="inline-flex items-center gap-1.5">
                      {idx > 0 && <span className="text-slate-300 dark:text-slate-600">→</span>}
                      <span className="rounded-md bg-[#f3faf5] px-2 py-0.5 text-[#176b3c] dark:bg-emerald-950 dark:text-emerald-300">
                        {idx + 1}. {stage}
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
                    const displayQs = Number(row.questions) === 0 ? (isSkillOrPractical ? "Practical" : isInterview ? "Field / Board" : isDescriptive ? "Subjective" : "—") : row.questions;
                    return (
                      <tr key={i} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                        <td className="px-5 py-3 font-extrabold text-slate-900 dark:text-white">
                          {row.paper}
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                          {row.subject}
                        </td>
                        <td className="px-4 py-3 font-bold">{displayQs}</td>
                        <td className="px-4 py-3 font-bold text-[#176b3c] dark:text-emerald-400">
                          {row.marks}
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

        {/* SYLLABUS SEARCH & EXPAND/COLLAPSE CONTROL BAR */}
        <div className="no-print mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              placeholder="Search any topic inside this syllabus..."
              className="w-full rounded-2xl border border-[#d6e8da] bg-white py-3 pr-4 pl-11 text-xs font-semibold text-slate-800 shadow-2xs outline-none focus:border-[#176b3c] dark:border-emerald-900/50 dark:bg-[#0d1c16] dark:text-slate-100 sm:text-sm"
            />
          </div>

          {record.metadata.papers.length > 1 && (
            <button
              type="button"
              onClick={toggleAllPapers}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-2xl border border-[#d6e8da] bg-white px-4 py-3 text-xs font-extrabold text-slate-700 shadow-2xs transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-emerald-900/50 dark:bg-[#0d1c16] dark:text-slate-200"
            >
              <ChevronsUpDown className="h-3.5 w-3.5" />
              <span>{allExpanded ? "Collapse All" : "Expand All"}</span>
            </button>
          )}
        </div>

        {/* STAGE-WISE CHECKABLE SYLLABUS SECTIONS */}
        <div className="mt-4 space-y-4">
          {record.metadata.papers.map((paper, pIdx) => {
            const paperTopicKeys: string[] = [];
            paper.units.forEach((u, uIdx) => {
              u.topics.forEach((_, tIdx) => {
                paperTopicKeys.push(`p${pIdx}-u${uIdx}-t${tIdx}`);
              });
            });
            const paperDone = paperTopicKeys.filter((k) => completedSet.has(k)).length;
            const isOpen = expandedPapers[pIdx] !== false;

            return (
              <section
                key={pIdx}
                className="overflow-hidden rounded-3xl border border-[#d6e8da] bg-white shadow-2xs dark:border-emerald-900/40 dark:bg-[#0d1c16]"
              >
                <button
                  type="button"
                  onClick={() => setExpandedPapers((prev) => ({ ...prev, [pIdx]: !isOpen }))}
                  className="flex w-full items-center justify-between gap-3 bg-[#f4fbf6] px-5 py-4 text-left dark:bg-[#10241c] sm:px-6"
                >
                  <div>
                    <h2 className="text-base font-black text-slate-900 dark:text-white">
                      {paper.name}
                    </h2>
                    {paper.description && (
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {paper.description.replace(/\s+2025(?=\.)/g, "")}
                      </p>
                    )}
                  </div>
                  <div className="no-print flex shrink-0 items-center gap-2.5">
                    <span className="rounded-lg border border-[#d6e8da] bg-white px-2.5 py-1 text-xs font-extrabold text-[#176b3c] dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {paperDone}/{paperTopicKeys.length} Done
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    )}
                  </div>
                </button>

                <div
                  className={`divide-y divide-slate-100 p-5 dark:divide-slate-800/80 sm:p-6 ${
                    !isOpen ? "hidden print-only-block" : ""
                  }`}
                >
                  {paper.units.map((unit, uIdx) => {
                    const filteredTopics = unit.topics
                      .map((t, tIdx) => ({ text: t, key: `p${pIdx}-u${uIdx}-t${tIdx}` }))
                      .filter(
                        (item) =>
                          !query ||
                          unit.title.toLowerCase().includes(query) ||
                          item.text.toLowerCase().includes(query),
                      );

                    if (filteredTopics.length === 0) return null;

                    const gridColsClass =
                      filteredTopics.length % 2 === 0 ? "sm:grid-cols-2" : "sm:grid-cols-1";

                    return (
                      <div key={uIdx} className="print-avoid-break py-4 first:pt-0 last:pb-0">
                        <h3 className="text-sm font-extrabold text-[#176b3c] dark:text-emerald-400">
                          {unit.title}
                        </h3>

                        <ul className={`mt-3 grid items-stretch gap-2.5 ${gridColsClass}`}>
                          {filteredTopics.map(({ text, key }) => {
                            const checked = completedSet.has(key);
                            return (
                              <li key={key} className="flex">
                                <button
                                  type="button"
                                  onClick={() => toggleTopic(key)}
                                  className={`flex h-full w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-xs transition ${
                                    checked
                                      ? "border-emerald-300 bg-emerald-50/80 text-slate-600 line-through dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-slate-400"
                                      : "border-slate-200/90 bg-slate-50/50 text-slate-800 hover:border-[#176b3c]/50 hover:bg-white dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200"
                                  }`}
                                >
                                  {checked ? (
                                    <CheckSquare className="h-4 w-4 shrink-0 text-[#176b3c] dark:text-emerald-400" />
                                  ) : (
                                    <Square className="h-4 w-4 shrink-0 text-slate-400" />
                                  )}
                                  <span className="font-semibold leading-snug">{text}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    
      <StickyQuickActionDock examTitle={cleanExamTitle} examId={record.id} progressPct={allTopicKeys.length > 0 ? Math.round((completedSet.size / allTopicKeys.length) * 100) : 0} showProgress />
    </div>
  );
}
