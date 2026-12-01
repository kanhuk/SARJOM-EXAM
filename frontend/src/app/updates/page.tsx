"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarClock,
  User,
  FileText,
  Sparkles,
} from "lucide-react";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
  type ExamStateGroup,
  type ExamUpdateItem,
  type ExamUpdateKind,
} from "@/data/examUpdatesCatalog";

const UPDATE_KINDS: Array<{ id: "ALL" | ExamUpdateKind; label: string; code: string }> = [
  { id: "ALL", label: "All Updates & Guides", code: "ALL" },
  { id: "Admit Card", label: "Admit Cards & Hall Tickets", code: "HALL" },
  { id: "Notification", label: "Recruitment Notifications", code: "JOB" },
  { id: "Exam Calendar", label: "Exam Dates & Schedules", code: "DATE" },
  { id: "Result", label: "Results & Cut-Offs", code: "RES" },
  { id: "Strategy Guide", label: "Syllabus & Strategy Guides", code: "PREP" },
];

export default function ExamUpdatesHubPage() {
  const [liveItems, setLiveItems] = useState<ExamUpdateItem[]>(() => getLatestExamUpdatesSorted(EXAM_UPDATES_CATALOG));

  useEffect(() => {
    let active = true;
    fetch("/api/updates", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.updates) && data.updates.length > 0) {
          setLiveItems(data.updates);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const allSorted = useMemo(() => getLatestExamUpdatesSorted(liveItems), [liveItems]);
  const [selectedKind, setSelectedKind] = useState<"ALL" | ExamUpdateKind>("ALL");
  const [selectedState, setSelectedState] = useState<"All" | ExamStateGroup>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const kindCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: allSorted.length };
    for (const item of allSorted) {
      counts[item.kind] = (counts[item.kind] || 0) + 1;
    }
    return counts;
  }, [allSorted]);

  const filteredUpdates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allSorted.filter((item) => {
      if (selectedKind !== "ALL" && item.kind !== selectedKind) return false;
      if (selectedState !== "All" && item.state !== selectedState) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.examTag.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q)
      );
    });
  }, [allSorted, selectedKind, selectedState, searchQuery]);

  return (
    <div className="min-h-screen bg-background pb-24 text-text-primary transition-colors">
      {/* HERO HEADER */}
      <div className="relative overflow-hidden border-b border-border bg-surface/85 px-4 py-12 shadow-sm sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(18,107,61,0.10),transparent_65%)]" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO HOME</span>
          </Link>

          <h1 className="text-3xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
            Exam Notifications, Admit Cards &amp; Study Guides
          </h1>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Official recruitment notifications, admit card download links, exam schedules, results, and detailed preparation roadmaps for Odisha, Jharkhand, and Central Government exams.
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-border bg-background/90 px-5 py-2.5 shadow-sm">
            <div className="flex items-center gap-2">
              <Bell className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              <span className="text-xs font-bold text-text-primary">
                {allSorted.length} Official Updates &amp; Guides
              </span>
            </div>
            <span className="text-border">|</span>
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              <span className="text-xs font-bold text-text-primary">
                Complete Exam Pattern, Vacancy Tables &amp; Study Plans
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SPLIT-RAIL UPDATES EXPLORER */}
      <div className="mx-auto mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT CATEGORY RAIL */}
          <aside
            aria-label="Update categories"
            className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0 xl:col-span-3"
          >
            {UPDATE_KINDS.map((k) => {
              const count = kindCounts[k.id] || 0;
              const isSelected = selectedKind === k.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setSelectedKind(k.id)}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                    isSelected
                      ? "border-[#126b3d] bg-[#126b3d] text-white shadow-sm"
                      : "border-border bg-surface text-text-primary hover:border-emerald-600/60"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-extrabold tracking-wider ${
                        isSelected
                          ? "!bg-white/20 !text-white"
                          : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {k.code}
                    </span>
                    <span className="text-xs font-bold sm:text-[13px]">{k.label}</span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isSelected
                        ? "!bg-black/25 !text-white"
                        : "bg-background text-text-secondary"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* RIGHT SEARCH + STATE TABS + ARTICLE CARDS */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-3.5 shadow-sm md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search notifications, admit cards, OPSC, OSSC, JSSC, UGC NET..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none transition placeholder:text-text-secondary focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["All", "Odisha", "Jharkhand", "All India"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedState(st)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                      selectedState === st
                        ? "bg-[#126b3d] text-white shadow-sm"
                        : "border border-border bg-background text-text-secondary hover:border-emerald-600 hover:text-text-primary"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredUpdates.length === 0 ? (
                <div className="col-span-full rounded-2xl border border-border bg-surface py-16 text-center">
                  <p className="text-sm font-semibold text-text-secondary">
                    No matching updates found. Try clearing your search or selecting &ldquo;All Updates &amp; Guides&rdquo;.
                  </p>
                </div>
              ) : (
                filteredUpdates.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-600/60 hover:shadow-md"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                            {item.state}
                          </span>
                          <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-300">
                            {item.examTag} · {item.kind}
                          </span>
                        </div>
                      </div>

                      <h2 className="mt-3 text-base font-extrabold leading-snug text-text-primary transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        <Link href={`/exams/updates/${item.slug}`}>{item.title}</Link>
                      </h2>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-text-secondary">
                        <Link
                          href={`/authors/${item.authorId}`}
                          className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                        >
                          <User className="h-3 w-3" />
                          <span>{item.authorName}</span>
                        </Link>
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="h-3 w-3" />
                          <span>{item.publishedOn}</span>
                        </span>
                      </div>

                      <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-text-secondary">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-3.5 text-xs font-bold">
                      <Link
                        href={`/exams/updates/${item.slug}`}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#126b3d] px-3 py-2 text-white shadow-sm transition hover:bg-[#059669]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Read Full Guide</span>
                      </Link>
                      <Link
                        href={`/syllabus/${item.syllabusSlug}`}
                        className="rounded-xl border border-border bg-background px-2.5 py-2 text-text-primary transition hover:border-emerald-600"
                      >
                        Syllabus
                      </Link>
                      <Link
                        href={`/pyq?exam=${encodeURIComponent(item.pyqQuery)}`}
                        className="rounded-xl border border-border bg-background px-2.5 py-2 text-text-primary transition hover:border-emerald-600"
                      >
                        PYQs
                      </Link>
                      <Link
                        href={`/mock-test?exam=${encodeURIComponent(item.examTag)}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-border bg-background px-2.5 py-2 text-text-primary transition hover:border-emerald-600"
                      >
                        <span>Mock</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
