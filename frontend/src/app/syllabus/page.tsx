"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  FileText,
  Filter,
} from "lucide-react";
import { ALL_EXAM_SYLLABI, type ExamSyllabusRecord } from "@/data/examSyllabusCatalog";

const QUICK_SEARCH_TAGS = [
  "OPSC ASO",
  "Odisha Police SI",
  "OSSC CGL", "CUET PG",
  "UGC NET Economics",
  "UPSC Civil Services",
  "SSC CGL",
];

const QUERY_SYNONYMS: Record<string, string[]> = {
  cse: ["civil services", "ias", "ips"],
  ias: ["civil services", "cse"],
  si: ["sub-inspector", "sub inspector", "police"],
  aso: ["assistant section officer"],
  cgl: ["combined graduate level"],
  net: ["national eligibility", "ugc"],
};

function getCanonicalExamKey(item: ExamSyllabusRecord): string {
  const t = item.title.toLowerCase();
  if (t.includes("advocate general") || t.includes("ag aso")) return "canonical-opsc-ag-aso";
  if (t.includes("assistant section officer") || t.includes("opsc aso")) return "canonical-opsc-aso-secretariat";
  if (t.includes("odisha civil services") || t.includes("opsc ocs")) return "canonical-opsc-ocs";
  if (t.includes("police sub-inspector") || t.includes("police sub inspector") || t.includes("police si")) return "canonical-odisha-police-si";
  if (t.includes("odisha joint entrance") || t.includes("ojee")) return "canonical-ojee";
  if (t.includes("ugc net education")) return "canonical-ugc-net-education";
  return t
    .replace(/\s*[—–-]\s*syllabus\s*$/i, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function expandQueryTokens(rawQuery: string): string[][] {
  const tokens = rawQuery
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  return tokens.map((tok) => [tok, ...(QUERY_SYNONYMS[tok] || [])]);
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

function normalizeStateBadge(item: ExamSyllabusRecord): string {
  const raw = (item.stateCode || "").trim().toUpperCase();
  if (raw === "OD" || raw === "ODISHA" || /odisha|opsc|ossc|osssc|ousssc|ojee|bseodisha/i.test(item.conductingBody)) {
    return "ODISHA";
  }
  if (raw === "JH" || raw === "JHARKHAND" || /jharkhand|jssc|jpsc/i.test(item.conductingBody)) {
    return "JHARKHAND";
  }
  return "ALL INDIA";
}

function sanitizeDescription(desc: string, title: string): string {
  if (!desc || /Admit Card Out|Advt\.\s*No\./i.test(desc)) {
    return `Complete paper-wise syllabus, unit breakdown, and topic checklist for ${title}.`;
  }
  return desc.trim();
}

export default function SyllabusDirectoryPage() {
  const [query, setQuery] = useState("");
  const [scopeFilter, setScopeFilter] = useState<"ALL" | "ODISHA" | "CENTRAL">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [sortOrder, setSortOrder] = useState<"DEFAULT" | "AZ" | "ZA">("DEFAULT");
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});

  const uniqueCatalog = useMemo(() => {
    const byKey = new Map<string, ExamSyllabusRecord>();
    for (const item of ALL_EXAM_SYLLABI) {
      const key = getCanonicalExamKey(item);
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, item);
      } else {
        const existingScore = getTopicCount(existing) + existing.metadata.papers.length * 5;
        const currentScore = getTopicCount(item) + item.metadata.papers.length * 5;
        if (currentScore > existingScore) {
          byKey.set(key, item);
        }
      }
    }
    const allUnique = Array.from(byKey.values());
    const nonUgc: ExamSyllabusRecord[] = [];
    let ugcCount = 0;

    for (const item of allUnique) {
      if (item.title.toLowerCase().includes("ugc net")) {
        ugcCount += 1;
      } else {
        nonUgc.push(item);
      }
    }

    const masterUgcCard: ExamSyllabusRecord = {
      id: "ugc-net",
      slug: "ugc-net",
      title: `UGC NET / JRF (Paper 1 + ${Math.max(1, ugcCount - 1)} Subjects)`,
      category: "NTA UGC NET & JRF",
      conductingBody: "National Testing Agency (NTA)",
      stateCode: "ALL INDIA",
      description:
        "Mandatory Common Paper 1 (Teaching & Research Aptitude) plus subject-wise Paper 2 checklists across Economics, Santali, Oriya, Political Science, History, and all NTA codes.",
      metadata: {
        papers: [
          {
            name: "Paper 1 (Common) + Paper 2 (Subject)",
            units: [
              {
                title: "All UGC NET Units",
                topics: Array.from({ length: 20 }, (_, i) => `Unit ${i + 1}`),
              },
            ],
          },
        ],
      },
    } as ExamSyllabusRecord;

    // Insert Master UGC NET Hub Card right after OPSC AG ASO (index 4)
    const insertIdx = Math.min(4, nonUgc.length);
    nonUgc.splice(insertIdx, 0, masterUgcCard);
    return nonUgc;
  }, []);

  useEffect(() => {
    const map: Record<string, number> = {};
    for (const item of uniqueCatalog) {
      try {
        const raw = window.localStorage.getItem(`sarjom_syllabus_progress_${item.id}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            map[item.id] = parsed.length;
          }
        }
      } catch {
        // ignore storage errors
      }
    }
    setProgressMap(map);
  }, [uniqueCatalog]);

  const scopedList = useMemo(() => {
    return uniqueCatalog.filter((item) => {
      const isOdisha = normalizeStateBadge(item) === "ODISHA";
      if (scopeFilter === "ODISHA") return isOdisha;
      if (scopeFilter === "CENTRAL") return !isOdisha;
      return true;
    });
  }, [uniqueCatalog, scopeFilter]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of scopedList) {
      const catLabel = item.category === "Odisha" ? "Odisha State Exams" : item.category;
      counts.set(catLabel, (counts.get(catLabel) || 0) + 1);
    }
    return [
      { label: "All Categories", value: "ALL", count: scopedList.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        value: label,
        count,
      })),
    ];
  }, [scopedList]);

  const filteredRecords = useMemo(() => {
    const tokenGroups = expandQueryTokens(query);

    const list = scopedList.filter((item) => {
      const normalizedCat = item.category === "Odisha" ? "Odisha State Exams" : item.category;
      if (selectedCategory !== "ALL" && normalizedCat !== selectedCategory) return false;
      if (tokenGroups.length === 0) return true;

      const haystack = [
        item.title,
        item.conductingBody,
        normalizedCat,
        item.description,
        ...item.metadata.papers.flatMap((p) => [
          p.name,
          ...p.units.flatMap((u) => [u.title, ...u.topics]),
        ]),
      ]
        .join(" ")
        .toLowerCase();

      return tokenGroups.every((group) => group.some((tok) => haystack.includes(tok)));
    });

    if (sortOrder === "AZ") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortOrder === "ZA") {
      return [...list].sort((a, b) => b.title.localeCompare(a.title));
    }
    return list;
  }, [scopedList, selectedCategory, query, sortOrder]);

  const hasActiveFilter =
    selectedCategory !== "ALL" ||
    scopeFilter !== "ALL" ||
    sortOrder !== "DEFAULT" ||
    query.trim().length > 0;

  return (
    <div className="min-h-screen bg-background pb-24 text-text-primary transition-colors">
      {/* HERO HEADER (MATCHING /EXAMS & /UPDATES) */}
      <header className="relative overflow-hidden border-b border-border bg-surface/85 px-4 py-10 shadow-xs sm:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(18,107,61,0.10),transparent_65%)]" />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-text-primary sm:text-4xl lg:text-[40px]">
            Complete Exam Syllabus &amp; Subject Breakdown
          </h1>
          <p className="mx-auto mt-3 max-w-5xl text-sm leading-relaxed text-text-secondary sm:text-[15px] lg:whitespace-nowrap">
            Track unit-by-unit completion, check paper-wise marking schemes, and print official A4 syllabus checklists.
          </p>
        </div>
      </header>

      {/* UNIFIED FILTER TOOLBAR + 3-COLUMN GRID */}
      <main className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-3.5 shadow-xs">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by exam name, commission, paper, or syllabus topic..."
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

            {/* Category Dropdown */}
            <div className="relative sm:w-60">
              <Filter className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#126b3d] dark:text-emerald-400" />
              <select
                aria-label="Filter by syllabus category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-background py-2.5 pr-8 pl-9 text-xs font-extrabold text-text-primary outline-none transition focus:border-[#126b3d]"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label} ({cat.count})
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] font-bold text-text-secondary">
                ▼
              </span>
            </div>

            {/* Sort Dropdown */}
            <div className="relative sm:w-44">
              <select
                aria-label="Sort syllabi"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "DEFAULT" | "AZ" | "ZA")}
                className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-background py-2.5 pr-8 pl-3.5 text-xs font-extrabold text-text-primary outline-none transition focus:border-[#126b3d]"
              >
                <option value="DEFAULT">Sort: Recommended</option>
                <option value="AZ">Sort: A to Z</option>
                <option value="ZA">Sort: Z to A</option>
              </select>
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] font-bold text-text-secondary">
                ▼
              </span>
            </div>

            {/* Scope Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "ALL", label: "All" },
                { id: "ODISHA", label: "Odisha" },
                { id: "CENTRAL", label: "All India" },
              ].map((tab) => {
                const active = scopeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setScopeFilter(tab.id as "ALL" | "ODISHA" | "CENTRAL");
                      setSelectedCategory("ALL");
                    }}
                    className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                      active
                        ? "bg-[#126b3d] text-white shadow-2xs"
                        : "border border-border bg-background text-text-secondary hover:border-emerald-600 hover:text-text-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Popular Quick Tags + Conditional Reset */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-text-secondary">
                <Sparkles className="h-3 w-3 text-[#126b3d] dark:text-emerald-400" />
                Popular:
              </span>
              {QUICK_SEARCH_TAGS.map((tag) => {
                const active = query.trim().toLowerCase() === tag.toLowerCase();
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(active ? "" : tag)}
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition ${
                      active
                        ? "border-[#126b3d] bg-[#126b3d] text-white"
                        : "border-border bg-background text-text-secondary hover:border-emerald-600 hover:text-text-primary"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setScopeFilter("ALL");
                  setSelectedCategory("ALL");
                  setSortOrder("DEFAULT");
                }}
                className="text-xs font-bold text-[#126b3d] hover:underline dark:text-emerald-400"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* 3-COLUMN SYLLABUS DIRECTORY GRID */}
        {filteredRecords.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-surface p-12 text-center">
            <h2 className="text-base font-extrabold text-text-primary">
              No matching syllabus found
            </h2>
            <p className="mt-1 text-xs text-text-secondary">
              Try clearing your search term or switching back to All Categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setScopeFilter("ALL");
                setSelectedCategory("ALL");
                setSortOrder("DEFAULT");
              }}
              className="mt-4 rounded-xl bg-[#126b3d] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0e5731]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecords.map((item) => {
              const cleanTitle = item.title
                .replace(/\s*[—–-]\s*Syllabus\s*$/i, "")
                .replace(/\s*2025\s*\(CGLRE Specialist\)/i, " (CGLRE)")
                .replace(/^OPSC Assistant Section Officer \(Advocate General\).*$/i, "OPSC Assistant Section Officer (AG Office)")
                .trim();
              const stateLabel = normalizeStateBadge(item);
              const categoryLabel =
                item.category === "Odisha" ? "Odisha State Exams" : item.category;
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
                      <span className="truncate text-[11px] font-extrabold uppercase tracking-wider text-[#126b3d] dark:text-emerald-400">
                        {categoryLabel}
                      </span>
                    </div>

                    <div className="mt-3 min-h-[64px]">
                      <h2 className="line-clamp-2 text-base font-extrabold leading-snug text-text-primary transition-colors group-hover:text-[#126b3d] dark:group-hover:text-emerald-400">
                        <Link href={`/syllabus/${encodeURIComponent(slugOrId)}`}>
                          {cleanTitle}
                        </Link>
                      </h2>
                      <p className="mt-1 truncate text-xs font-semibold text-text-secondary">
                        {item.conductingBody}
                      </p>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-text-secondary">
                      {sanitizeDescription(item.description, cleanTitle)}
                    </p>
                  </div>

                  <div className="mt-4 pt-3">
                    {/* Papers & Topics Metrics */}
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/80 px-3 py-2 text-xs font-bold text-text-primary">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-[#126b3d] dark:text-emerald-400" />
                        {item.id === "ugc-net" ? "Paper 1 + 2" : `${paperCount} ${paperCount === 1 ? "Paper" : "Papers"}`}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-[#126b3d] dark:text-emerald-400" />
                        {item.id === "ugc-net" ? "55+ Subjects" : `${topicCount} Topics`}
                      </span>
                      {pct > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-extrabold text-[#126b3d] dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {pct}%
                        </span>
                      )}
                    </div>

                    {pct > 0 && (
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                        <div
                          className="h-full rounded-full bg-[#126b3d] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}

                    {/* Symmetrical Action Footer */}
                    <div className="mt-3.5 space-y-2 border-t border-border pt-3.5">
                      <Link
                        href={`/syllabus/${encodeURIComponent(slugOrId)}`}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#126b3d] px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0e5731]"
                      >
                        <span>{item.id === "ugc-net" ? "Explore All UGC NET Subjects" : "Open Syllabus & Tracker"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <div className="grid grid-cols-3 gap-1.5">
                        <Link
                          href={`/exams/details?id=${encodeURIComponent(slugOrId)}`}
                          className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                        >
                          Cut-Offs
                        </Link>
                        <Link
                          href={`/pyq?q=${encodeURIComponent(cleanTitle)}`}
                          className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                        >
                          PYQs
                        </Link>
                        <Link
                          href={`/mock-test?exam=${encodeURIComponent(cleanTitle)}`}
                          className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                        >
                          Mock Test
                        </Link>
                      </div>
                    </div>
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
