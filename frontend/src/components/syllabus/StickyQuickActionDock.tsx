"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlayCircle, CheckSquare, FileText, Printer } from "lucide-react";

export function StickyQuickActionDock({
  examTitle,
  examId,
  progressPct = 0,
  showProgress = false,
}: {
  examTitle: string;
  examId: string;
  progressPct?: number;
  showProgress?: boolean;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 280);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, progressPct)) / 100) * circumference;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 rounded-2xl border border-[#c7e0ce] bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-xl transition-all dark:border-emerald-800/70 dark:bg-[#0d1c16]/95">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {showProgress && (
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
              <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r={radius} fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-200 dark:text-slate-800" />
                <circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="#176b3c"
                  strokeWidth="3"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
              </svg>
              <span className="absolute text-[9px] font-black text-[#176b3c] dark:text-emerald-400">
                {progressPct}%
              </span>
            </div>
          )}
          <div className="truncate text-xs font-black text-slate-900 dark:text-white">
            {examTitle}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href={`/exams/details?id=${encodeURIComponent(examId)}`}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-slate-700 hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
          >
            <FileText className="h-3.5 w-3.5" /> Blueprint
          </Link>
          <Link
            href="/pyq"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-slate-700 hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
          >
            <CheckSquare className="h-3.5 w-3.5" /> Start PYQ
          </Link>
          <Link
            href="/mock-test"
            className="inline-flex items-center gap-1 rounded-xl bg-[#176b3c] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#125630]"
          >
            <PlayCircle className="h-3.5 w-3.5" /> Attempt Mock
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print checklist"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-300"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
