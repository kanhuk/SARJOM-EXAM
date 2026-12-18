"use client";

import Link from "next/link";
import { Award, BookOpen, ExternalLink, PlayCircle, Printer } from "lucide-react";

type SyllabusHeroHeaderProps = {
  conductingBody?: string;
  cleanExamTitle: string;
  cleanDescription: string;
  officialUrl?: string;
  slugOrId: string;
  pyqTopicHint?: string;
};

export function SyllabusHeroHeader({
  conductingBody,
  cleanExamTitle,
  cleanDescription,
  officialUrl,
  slugOrId,
  pyqTopicHint,
}: SyllabusHeroHeaderProps) {
  const displayTitle = cleanExamTitle.replace(/^OUSSSC\s+/i, "");

  return (
    <header className="rounded-2xl border border-[#d6e8da] bg-white p-4 shadow-xs dark:border-emerald-900/50 dark:bg-[#0d1c16] sm:p-5">
      <div className="grid grid-cols-1 items-start gap-2 sm:grid-cols-[1fr_auto_1fr]">
        <span className="justify-self-start text-xs font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-400">
          {conductingBody}
        </span>
        <h1 className="text-center text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          {displayTitle}
        </h1>
        <span aria-hidden="true" className="hidden justify-self-end sm:inline-block" />
      </div>

      <p className="mt-1.5 text-center text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
        {cleanDescription}
      </p>

      <div className="no-print mt-3.5 flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#176b3c] px-3 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#125530]"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Save Syllabus PDF</span>
        </button>
        <Link
          href={`/exams/details?id=${encodeURIComponent(slugOrId)}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
        >
          <Award className="h-3.5 w-3.5 text-[#176b3c]" />
          <span>Exam Details</span>
        </Link>
        <Link
          href={`/pyq?q=${encodeURIComponent(pyqTopicHint || cleanExamTitle)}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#176b3c]" />
          <span>Practice PYQs</span>
        </Link>
        <Link
          href={`/mock-test?exam=${encodeURIComponent(cleanExamTitle)}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-slate-800 transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
        >
          <PlayCircle className="h-3.5 w-3.5 text-[#176b3c]" />
          <span>Attempt Mock Test</span>
        </Link>
        {officialUrl && (
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-transparent px-3 py-2 text-xs font-extrabold text-[#176b3c] transition hover:border-[#d6e8da] hover:bg-[#f4fbf6] dark:text-emerald-400 dark:hover:bg-emerald-950/60"
          >
            <span>Official Portal</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </header>
  );
}
