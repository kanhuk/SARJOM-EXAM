"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarClock,
  User,
  FileText,
  Sparkles,
  Filter,
} from "lucide-react";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
  type ExamStateGroup,
  type ExamUpdateItem,
  type ExamUpdateKind,
} from "@/data/examUpdatesCatalog";

const UPDATE_KINDS: Array<{ id: "ALL" | ExamUpdateKind; label: string }> = [
  { id: "ALL", label: "All Categories" },
  { id: "Admit Card", label: "Admit Cards & Hall Tickets" },
  { id: "Notification", label: "Recruitment Notifications" },
  { id: "Exam Calendar", label: "Exam Dates & Schedules" },
  { id: "Result", label: "Results & Cut-Offs" },
  { id: "Strategy Guide", label: "Syllabus & Strategy Guides" },
];

export default function ExamUpdatesHubPage() {
  const [liveItems, setLiveItems] = useState<ExamUpdateItem[]>(() =>
    getLatestExamUpdatesSorted(EXAM_UPDATES_CATALOG),
  );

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

  const hasActiveFilter =
    selectedKind !== "ALL" || selectedState !== "All" || searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-background pb-24 text-text-primary transition-colors">
      {/* HERO HEADER */}
      <div className="relative overflow-hidden border-b border-border bg-surface/85 px-4 py-10 shadow-xs sm:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(18,107,61,0.10),transparent_65%)]" />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-text-primary sm:text-4xl lg:text-[40px]">
            Exam Notifications, Admit Cards &amp; Study Guides
          </h1>
          <p className="mx-auto mt-3 max-w-5xl text-sm leading-relaxed text-text-secondary sm:text-[15px] lg:whitespace-nowrap">
            Latest recruitment notices, admit cards, exam dates, results, and study roadmaps for Odisha, Jharkhand, and Central exams.
          </p>
        </div>
      </div>

      {/* UNIFIED CLEAN FILTER TOOLBAR + FULL-WIDTH 3-COLUMN GRID */}
      <main className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        {/* Unified Filter Bar (Search + Category Dropdown + State Tabs) */}
        <div className="rounded-2xl border border-border bg-surface p-3.5 shadow-xs">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notifications, admit cards, OPSC, OSSC, OUSSSC, JPSC..."
                className="w-full rounded-xl border border-border bg-background py-2.5 pr-9 pl-10 text-xs font-medium text-text-primary outline-none transition focus:border-[#126b3d] sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-text-secondary hover:bg-surface hover:text-text-primary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Clean Category Dropdown */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64 lg:w-60">
                <Filter className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#126b3d] dark:text-emerald-400" />
                <select
                  aria-label="Filter by category"
                  value={selectedKind}
                  onChange={(e) => setSelectedKind(e.target.value as "ALL" | ExamUpdateKind)}
                  className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-background py-2.5 pr-8 pl-9 text-xs font-extrabold text-text-primary outline-none transition focus:border-[#126b3d]"
                >
                  {UPDATE_KINDS.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.label} ({kindCounts[k.id] || 0})
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] font-bold text-text-secondary">
                  ▼
                </span>
              </div>
            </div>

            {/* State Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(["All", "Odisha", "Jharkhand", "All India"] as const).map((st) => {
                const active = selectedState === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedState(st)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                      active
                        ? "bg-[#126b3d] text-white shadow-2xs"
                        : "border border-border bg-background text-text-secondary hover:border-emerald-600 hover:text-text-primary"
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

{hasActiveFilter && (
            <div className="mt-2.5 flex justify-end border-t border-border/70 pt-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setSelectedKind("ALL");
                  setSelectedState("All");
                  setSearchQuery("");
                }}
                className="font-bold text-[#126b3d] hover:underline dark:text-emerald-400"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* 3-Column Editorial Update Cards */}
        {filteredUpdates.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-surface p-12 text-center">
            <h2 className="text-base font-extrabold text-text-primary">No matching updates found</h2>
            <p className="mt-1 text-xs text-text-secondary">
              Try clearing your search term or switching back to All Categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedKind("ALL");
                setSelectedState("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-xl bg-[#126b3d] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0e5731]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredUpdates.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-600/60 hover:shadow-md"
              >
                <div>
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-[#126b3d] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                      {item.state}
                    </span>
                    <span className="rounded-md border border-emerald-600/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      {item.examTag} · {item.kind}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="mt-3 text-base font-extrabold leading-snug text-text-primary transition-colors group-hover:text-[#126b3d] dark:group-hover:text-emerald-400">
                    <Link href={`/exams/updates/${encodeURIComponent(item.slug)}`}>
                      {item.title}
                    </Link>
                  </h2>

                  {/* Author & Date */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-text-secondary">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3 w-3 text-[#126b3d] dark:text-emerald-400" />
                      {item.authorName}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarClock className="h-3 w-3 text-text-secondary" />
                      {item.publishedOn}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>
                </div>

                {/* Clean Zero-Overflow Action Footer */}
                <div className="mt-5 space-y-2 border-t border-border pt-3.5">
                  <Link
                    href={`/exams/updates/${encodeURIComponent(item.slug)}`}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#126b3d] px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0e5731]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Read Complete Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <div className="grid grid-cols-3 gap-1.5">
                    <Link
                      href={`/syllabus/${encodeURIComponent(item.syllabusSlug)}`}
                      className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                    >
                      Syllabus
                    </Link>
                    <Link
                      href={`/pyq?q=${encodeURIComponent(item.pyqQuery || item.examTag)}`}
                      className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                    >
                      PYQs
                    </Link>
                    <Link
                      href={`/mock-test?exam=${encodeURIComponent(item.examTag)}`}
                      className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                    >
                      Mock Test
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
