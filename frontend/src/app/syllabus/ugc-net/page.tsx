"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Layers,
  FileText,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { ALL_EXAM_SYLLABI, type ExamSyllabusRecord } from "@/data/examSyllabusCatalog";

function extractSubjectCode(title: string): string {
  const match = title.match(/\(Code\s*0*(\d+)\)/i);
  if (!match) return "NET";
  return `CODE ${match[1].padStart(2, "0")}`;
}

function getTopicCount(item: ExamSyllabusRecord): number {
  let count = 0;
  for (const paper of item.metadata.papers) {
    for (const unit of paper.units) {
      count += unit.topics.length;
    }
  }
  return count;
}

export default function UgcNetSyllabusHubPage() {
  const [query, setQuery] = useState("");
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});

  const { paperOneRecord, subjectRecords } = useMemo(() => {
    let p1: ExamSyllabusRecord | null = null;
    const seenCodes = new Set<string>();
    const subjects: ExamSyllabusRecord[] = [];

    for (const item of ALL_EXAM_SYLLABI) {
      const t = item.title.toLowerCase();
      if (!t.includes("ugc net")) continue;

      if (t.includes("paper 1") || t.includes("code 00")) {
        p1 = item;
        continue;
      }

      const codeKey = t.includes("ugc net education")
        ? "code-09"
        : extractSubjectCode(item.title).toLowerCase();

      if (seenCodes.has(codeKey)) continue;
      seenCodes.add(codeKey);
      subjects.push(item);
    }

    subjects.sort((a, b) => {
      const ca = parseInt(extractSubjectCode(a.title).replace(/\D/g, "") || "999", 10);
      const cb = parseInt(extractSubjectCode(b.title).replace(/\D/g, "") || "999", 10);
      return ca - cb;
    });

    return { paperOneRecord: p1, subjectRecords: subjects };
  }, []);

  useEffect(() => {
    const map: Record<string, number> = {};
    const allTargets = paperOneRecord ? [paperOneRecord, ...subjectRecords] : subjectRecords;
    for (const item of allTargets) {
      try {
        const raw = window.localStorage.getItem(`sarjom_syllabus_progress_${item.id}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            map[item.id] = parsed.length;
          }
        }
      } catch {
        // ignore storage error
      }
    }
    setProgressMap(map);
  }, [paperOneRecord, subjectRecords]);

  const filteredSubjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return subjectRecords;
    return subjectRecords.filter((item) => {
      const code = extractSubjectCode(item.title).toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        code.includes(q) ||
        code.replace("code ", "").includes(q)
      );
    });
  }, [subjectRecords, query]);

  const p1Topics = paperOneRecord ? getTopicCount(paperOneRecord) : 49;
  const p1Done = paperOneRecord ? progressMap[paperOneRecord.id] || 0 : 0;
  const p1Pct = p1Topics > 0 ? Math.min(100, Math.round((p1Done / p1Topics) * 100)) : 0;

  return (
    <div className="min-h-screen bg-background pb-24 text-text-primary transition-colors">
      {/* HERO HEADER */}
      <header className="relative overflow-hidden border-b border-border bg-surface/85 px-4 py-10 shadow-xs sm:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(18,107,61,0.10),transparent_65%)]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <Link
            href="/syllabus"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-extrabold text-text-secondary transition hover:border-[#126b3d] hover:text-[#126b3d]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Exam Syllabi</span>
          </Link>

          <h1 className="mt-4 text-2xl font-black tracking-tight text-text-primary sm:text-4xl">
            UGC NET / JRF Complete Syllabus Hub
          </h1>
          <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-text-secondary sm:text-[15px]">
            Common Paper 1 (Teaching &amp; Research Aptitude) plus subject-wise Paper 2 syllabus checklists across {subjectRecords.length} NTA UGC NET disciplines.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        {/* MANDATORY COMMON PAPER 1 CARD */}
        {paperOneRecord && (
          <section className="rounded-2xl border-2 border-[#126b3d]/40 bg-surface p-5 shadow-xs sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#126b3d] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                    MANDATORY FOR ALL SUBJECTS · CODE 00
                  </span>
                  <span className="rounded-md border border-border bg-background px-2.5 py-0.5 text-[11px] font-bold text-text-secondary">
                    10 Units • 50 Questions • 100 Marks
                  </span>
                  {p1Pct > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-extrabold text-[#126b3d] dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {p1Pct}% Completed
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-black text-text-primary sm:text-xl">
                  Paper 1: General Paper on Teaching &amp; Research Aptitude
                </h2>
                <p className="text-xs text-text-secondary sm:text-sm">
                  Common foundation paper across all UGC NET subjects covering Teaching, Research, Comprehension, Communication, Reasoning, DI, ICT, Environment, and Higher Education.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <Link
                  href={`/syllabus/${encodeURIComponent(paperOneRecord.slug || paperOneRecord.id)}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#126b3d] px-5 py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#0e5731]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Open Paper 1 Tracker</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* PAPER 2 SUBJECT SEARCH & FILTER BAR */}
        <div className="mt-7 rounded-2xl border border-border bg-surface p-3.5 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Paper 2 by subject name or NTA code (e.g., Economics, 01, Santali, 95, History, Oriya)..."
                className="w-full rounded-xl border border-border bg-background py-2.5 pr-9 pl-10 text-xs font-medium text-text-primary outline-none transition focus:border-[#126b3d] sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-text-secondary hover:bg-surface hover:text-text-primary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-text-secondary">
                <Sparkles className="h-3 w-3 text-[#126b3d] dark:text-emerald-400" />
                Quick:
              </span>
              {["Economics", "Santali", "Oriya", "Political Science", "History", "Education"].map(
                (tag) => {
                  const active = query.trim().toLowerCase() === tag.toLowerCase();
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setQuery(active ? "" : tag)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                        active
                          ? "border-[#126b3d] bg-[#126b3d] text-white"
                          : "border-border bg-background text-text-secondary hover:border-emerald-600 hover:text-text-primary"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                },
              )}
            </div>
          </div>
        </div>

        {/* 3-COLUMN PAPER 2 SUBJECT CARDS */}
        {filteredSubjects.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-surface p-12 text-center">
            <h3 className="text-base font-extrabold text-text-primary">
              No matching UGC NET subject found
            </h3>
            <p className="mt-1 text-xs text-text-secondary">
              Try searching by subject name or two-digit NTA subject code.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-xl bg-[#126b3d] px-4 py-2 text-xs font-extrabold text-white"
            >
              Show All Subjects
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredSubjects.map((item) => {
              const codeBadge = extractSubjectCode(item.title);
              const cleanTitle = item.title
                .replace(/^UGC NET\s*/i, "")
                .replace(/\s*\(Code\s*0*\d+\)/i, "")
                .replace(/\s*—\s*JRF\s*&\s*Assistant\s*Professor/i, "")
                .trim();
              const paperCount = item.metadata.papers.length;
              const topicCount = getTopicCount(item);
              const doneCount = progressMap[item.id] || 0;
              const pct =
                topicCount > 0 ? Math.min(100, Math.round((doneCount / topicCount) * 100)) : 0;
              const slugOrId = item.slug || item.id;

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-600/60 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#126b3d] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                        {codeBadge}
                      </span>
                      <span className="text-[11px] font-bold text-text-secondary">
                        Paper 1 + Paper 2
                      </span>
                    </div>

                    <div className="mt-3 min-h-[54px]">
                      <h3 className="line-clamp-2 text-base font-extrabold leading-snug text-text-primary transition-colors group-hover:text-[#126b3d] dark:group-hover:text-emerald-400">
                        <Link href={`/syllabus/${encodeURIComponent(slugOrId)}`}>
                          {cleanTitle}
                        </Link>
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-text-secondary">
                        National Testing Agency (NTA)
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-2">
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/80 px-3 py-2 text-xs font-bold text-text-primary">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-[#126b3d] dark:text-emerald-400" />
                        {paperCount} {paperCount === 1 ? "Paper" : "Papers"}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-[#126b3d] dark:text-emerald-400" />
                        {topicCount} Topics
                      </span>
                      {pct > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-extrabold text-[#126b3d] dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {pct}%
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/syllabus/${encodeURIComponent(slugOrId)}`}
                      className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#126b3d] px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0e5731]"
                    >
                      <span>Open Subject Syllabus</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
