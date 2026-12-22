"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, FileText, BookOpen, CheckSquare, Calculator, ArrowUpRight } from "lucide-react";
import type { ALL_EXAM_SYLLABI as ExamSyllabiType } from "@/data/examSyllabusCatalog";
import type { ALL_PYQ_DATASETS as PyqDatasetsType } from "@/data/pyqMasterRegistry";

export default function GlobalCommandSearch() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [syllabi, setSyllabi] = useState<typeof ExamSyllabiType>([]);
  const [pyqDatasets, setPyqDatasets] = useState<typeof PyqDatasetsType>([]);
  const [loaded, setLoaded] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    const onOpenEvent = () => setOpen(true);
    window.addEventListener("sarjom:open-search", onOpenEvent);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("sarjom:open-search", onOpenEvent);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [open]);

  const filteredPyqPapers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return pyqDatasets.filter(
      (ds) =>
        ds.examName.toLowerCase().includes(q) ||
        ds.paper.toLowerCase().includes(q) ||
        String(ds.year).includes(q)
    ).slice(0, 6);
  }, [query]);

  const filteredExams = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return syllabi.slice(0, 8);
    return syllabi.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.conductingBody.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [query]);

  if (pathname.startsWith("/admin") || pathname.startsWith("/site-editing")) {
    return null;
  }

  return (
    <>
      

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ duration: 0.16 }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#d6e8da] bg-surface shadow-2xl dark:border-emerald-900/60 dark:bg-[#0d1c16]"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-slate-800">
                <Search className="h-4 w-4 text-[#176b3c] dark:text-emerald-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 57+ exams (e.g., OPSC ASO, Police SI, OSSC CGL, UPSC)..."
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-3">
                {/* Quick Utility Shortcut */}
                <Link
                  href="/tools"
                  onClick={() => setOpen(false)}
                  className="mb-3 flex items-center justify-between rounded-2xl border border-[#d6e8da] bg-[#f4faf5] px-4 py-2.5 text-xs font-extrabold text-[#176b3c] transition-colors hover:bg-[#e6f4ea] dark:border-emerald-900/50 dark:bg-[#091510] dark:text-emerald-300"
                >
                  <span className="inline-flex items-center gap-2">
                    <Calculator className="h-4 w-4" />
                    Age Eligibility, Negative Marking &amp; Revision Calculators
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {filteredPyqPapers.length > 0 && (
                  <div className="mb-3">
                    <div className="px-2 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Verified PYQ Papers ({filteredPyqPapers.length})
                    </div>
                    <div className="space-y-1">
                      {filteredPyqPapers.map((ds) => (
                        <Link
                          key={`${ds.examName}-${ds.year}-${ds.paper}`}
                          href={`/pyq?exam=${encodeURIComponent(ds.examName)}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-xl border border-emerald-200/70 bg-emerald-50/50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-emerald-100/70 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-slate-100"
                        >
                          <span>{ds.examName} ({ds.year}) — {ds.paper}</span>
                          <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                            {ds.questions.length} Qs →
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="px-2 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  {query.trim() ? `Matching Exams (${filteredExams.length})` : "Popular Examinations"}
                </div>

                {filteredExams.length === 0 ? (
                  <div className="py-8 text-center text-xs font-semibold text-slate-500">
                    No matching exam found for &ldquo;{query}&rdquo;.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {filteredExams.map((exam) => {
                      const slug = exam.slug || exam.id;
                      return (
                        <div
                          key={exam.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-transparent px-3.5 py-2.5 transition-colors hover:border-[#d6e8da] hover:bg-[#f7fcf8] dark:hover:border-emerald-900/40 dark:hover:bg-[#091510]"
                        >
                          <div>
                            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                              {exam.title}
                            </div>
                            <div className="text-[11px] font-semibold text-slate-500">
                              {exam.conductingBody} · {exam.category}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <Link
                              href={`/exams/details?id=${encodeURIComponent(exam.id)}`}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-surface px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
                            >
                              <FileText className="h-3 w-3" /> Blueprint
                            </Link>
                            <Link
                              href={`/syllabus/${encodeURIComponent(slug)}`}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#176b3c] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#125630]"
                            >
                              <BookOpen className="h-3 w-3" /> Syllabus
                            </Link>
                            <Link
                              href={`/pyq?exam=${encodeURIComponent(exam.title)}`}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-surface px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
                            >
                              <CheckSquare className="h-3 w-3" /> PYQ
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
