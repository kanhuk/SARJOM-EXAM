"use client";

import "@/app/homepage-premium.css";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import { getContent } from "@/lib/api";
import {
  ALL_EXAM_SYLLABI,
  type ExamSyllabusRecord,
  type SyllabusPaper,
} from "@/data/examSyllabusCatalog";

const QUICK_SEARCH_TAGS = [
  "OPSC ASO",
  "Odisha Police SI",
  "OSSC CGL",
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

function expandQueryTokens(rawQuery: string): string[][] {
  const tokens = rawQuery
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  return tokens.map((tok) => {
    const extras = QUERY_SYNONYMS[tok] || [];
    return [tok, ...extras];
  });
}

function normalizeRecord(raw: Record<string, unknown>, fallbackIndex: number): ExamSyllabusRecord {
  const id = String(raw.id || raw.slug || `syllabus-${fallbackIndex}`);
  const catalogMatch = ALL_EXAM_SYLLABI.find(
    (c) => c.id === id || c.title.toLowerCase() === String(raw.title || "").toLowerCase(),
  );

  const rawMeta =
    raw.metadata && typeof raw.metadata === "object"
      ? (raw.metadata as Record<string, unknown>)
      : undefined;

  const papers: SyllabusPaper[] = Array.isArray(rawMeta?.papers)
    ? (rawMeta.papers as SyllabusPaper[])
    : catalogMatch?.metadata.papers ?? [
        {
          name: "Core Syllabus",
          description: String(raw.description || catalogMatch?.description || ""),
          units: [
            {
              title: String(rawMeta?.subject || raw.category || "General Syllabus"),
              topics:
                Array.isArray(rawMeta?.topics) && rawMeta.topics.length > 0
                  ? rawMeta.topics.map(String)
                  : ["Core Concepts", "Key Chapters"],
            },
          ],
        },
      ];

  return {
    id,
    slug: String(raw.slug || catalogMatch?.slug || id),
    contentType: "syllabus",
    title: String(raw.title || catalogMatch?.title || "Syllabus"),
    description: String(raw.description || catalogMatch?.description || ""),
    category: String(raw.category || catalogMatch?.category || "General"),
    stateCode: String(raw.stateCode || raw.state_code || catalogMatch?.stateCode || "ALL INDIA"),
    conductingBody: String(
      raw.conductingBody || rawMeta?.conductingBody || catalogMatch?.conductingBody || "Official Board",
    ),
    qualification: typeof raw.qualification === "string" ? raw.qualification : catalogMatch?.qualification,
    officialUrl:
      typeof raw.officialUrl === "string"
        ? raw.officialUrl
        : typeof raw.official_url === "string"
          ? raw.official_url
          : catalogMatch?.officialUrl,
    updatedAt: String(raw.updatedAt || raw.updated_at || catalogMatch?.updatedAt || "2026-11-01"),
    stages: Array.isArray(raw.stages) ? (raw.stages as string[]) : catalogMatch?.stages ?? [],
    highYieldFocus: [],
    pyqTopicHint:
      typeof raw.pyqTopicHint === "string"
        ? raw.pyqTopicHint
        : catalogMatch?.pyqTopicHint || String(raw.title || ""),
    pattern: [],
    metadata: {
      examId: String(rawMeta?.examId || catalogMatch?.metadata.examId || id),
      examName: String(rawMeta?.examName || catalogMatch?.metadata.examName || raw.title || "Exam"),
      subject: String(rawMeta?.subject || catalogMatch?.metadata.subject || "General Studies"),
      conductingBody: String(
        rawMeta?.conductingBody || catalogMatch?.conductingBody || "Official Board",
      ),
      papers,
    },
  };
}

export default function SyllabusPage() {
  const [records, setRecords] = useState<ExamSyllabusRecord[]>(ALL_EXAM_SYLLABI);
  const [query, setQuery] = useState("");
  const [scopeFilter, setScopeFilter] = useState<"ALL" | "ODISHA" | "CENTRAL">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedExamId, setSelectedExamId] = useState<string>(ALL_EXAM_SYLLABI[0]?.id || "");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadSyllabus() {
      try {
        const response = await getContent("syllabus");
        if (!cancelled && Array.isArray(response.records) && response.records.length > 0) {
          const normalized = response.records.map((r, idx) =>
            normalizeRecord(r as Record<string, unknown>, idx),
          );
          const mergedMap = new Map<string, ExamSyllabusRecord>();
          for (const item of ALL_EXAM_SYLLABI) {
            mergedMap.set(item.id, item);
          }
          for (const item of normalized) {
            mergedMap.set(item.id, {
              ...(mergedMap.get(item.id) || item),
              ...item,
              metadata: {
                ...(mergedMap.get(item.id)?.metadata || item.metadata),
                ...item.metadata,
              },
            });
          }
          setRecords(Array.from(mergedMap.values()));
        }
      } catch {
        // Keep catalog records
      }
    }

    loadSyllabus();
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const r of records) {
      const clean = r.category?.trim();
      if (!clean) continue;
      const key = clean.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push(clean);
      }
    }
    return ["ALL", ...list];
  }, [records]);

  const filteredRecords = useMemo(() => {
    const tokenGroups = expandQueryTokens(query);

    return records.filter((item) => {
      const isOdisha =
        item.stateCode.toUpperCase() === "ODISHA" ||
        item.stateCode.toUpperCase() === "OD" ||
        /\bodisha\b|\bopsc\b|\bossc\b|\bosssc\b/i.test(
          `${item.title} ${item.category} ${item.conductingBody}`,
        );

      if (scopeFilter === "ODISHA" && !isOdisha) return false;
      if (scopeFilter === "CENTRAL" && isOdisha) return false;

      if (
        selectedCategory !== "ALL" &&
        item.category.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }

      if (tokenGroups.length === 0) return true;

      const paperText = item.metadata.papers
        .map(
          (p) =>
            `${p.name} ${p.units.map((u) => `${u.title} ${u.topics.join(" ")}`).join(" ")}`,
        )
        .join(" ");

      const haystack = `${item.title} ${item.description} ${item.conductingBody} ${item.category} ${item.stateCode} ${paperText}`.toLowerCase();

      return tokenGroups.every((group) => group.some((variant) => haystack.includes(variant)));
    });
  }, [records, query, scopeFilter, selectedCategory]);

  useEffect(() => {
    if (filteredRecords.length === 0) return;
    const stillExists = filteredRecords.some((item) => item.id === selectedExamId);
    if (!stillExists) {
      setSelectedExamId(filteredRecords[0].id);
    }
  }, [filteredRecords, selectedExamId]);

  const activeExam = useMemo(() => {
    if (filteredRecords.length === 0) return null;
    return filteredRecords.find((item) => item.id === selectedExamId) || filteredRecords[0];
  }, [filteredRecords, selectedExamId]);

  function handleQuickTag(tag: string) {
    const isSame = query.trim().toLowerCase() === tag.toLowerCase();
    setScopeFilter("ALL");
    setSelectedCategory("ALL");
    setQuery(isSame ? "" : tag);
  }

  return (
    <div className="sarjom-viewport">
      <div className="sarjom-canvas">
        <header className="relative z-20 border-b border-border pb-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-accent uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              SARJOM SYLLABUS DIRECTORY
            </span>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">
              Official Syllabus &amp; Curriculum
            </h1>

            <p className="mx-auto mt-2 max-w-xl text-sm text-text-secondary">
              Explore paper-wise exam patterns, unit breakdowns, and verified syllabus topics across State and Central examinations.
            </p>

            {/* Pro-Level Search Box using native site theme tokens */}
            <div className="mt-6">
              <div className="group relative z-20 mx-auto flex w-full max-w-2xl items-center rounded-2xl border border-border bg-surface px-4 py-3 shadow-sm transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <Search className="h-5 w-5 shrink-0 text-text-secondary transition-colors group-focus-within:text-accent" />
                <input
                  ref={searchInputRef}
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search exam, commission, paper, or syllabus topic..."
                  aria-label="Search official syllabus"
                  className="w-full bg-transparent px-3 text-sm font-medium text-text-primary placeholder:text-text-secondary focus:outline-none"
                />
                {query.trim().length > 0 && (
                  <span className="mr-2 shrink-0 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
                    {filteredRecords.length} found
                  </span>
                )}
                {query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="rounded-lg p-1 text-text-secondary transition hover:bg-background hover:text-text-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <kbd className="hidden shrink-0 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-semibold text-text-secondary sm:inline-block">
                    /
                  </kbd>
                )}
              </div>

              {/* Quick Search Suggestions */}
              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-secondary">
                  <Sparkles className="h-3 w-3 text-accent" />
                  Popular:
                </span>
                {QUICK_SEARCH_TAGS.map((tag) => {
                  const isTagActive = query.trim().toLowerCase() === tag.toLowerCase();
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleQuickTag(tag)}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                        isTagActive
                          ? "border-primary bg-primary font-semibold text-slate-950"
                          : "border-border bg-surface text-text-secondary hover:border-text-primary hover:text-text-primary"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Scope + Category Filter Bar */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="inline-flex rounded-xl border border-border bg-surface p-1">
              {[
                { id: "ALL", label: "All Examinations" },
                { id: "ODISHA", label: "Odisha State" },
                { id: "CENTRAL", label: "Central / All India" },
              ].map((tab) => {
                const active = scopeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setScopeFilter(tab.id as "ALL" | "ODISHA" | "CENTRAL")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-text-primary text-surface"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      active
                        ? "border-text-primary bg-text-primary text-surface"
                        : "border-border bg-surface text-text-secondary hover:border-text-primary hover:text-text-primary"
                    }`}
                  >
                    {cat === "ALL" ? "All Categories" : cat}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <section className="mt-6">
          {filteredRecords.length === 0 || !activeExam ? (
            <div className="rounded-xl border border-border bg-surface p-10 text-center">
              <h2 className="text-base font-bold text-text-primary">No matching syllabus found</h2>
              <p className="mt-1 text-sm text-text-secondary">
                Try clearing your search query or switching back to All Examinations.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setScopeFilter("ALL");
                  setSelectedCategory("ALL");
                }}
                className="mt-4 rounded-lg bg-text-primary px-4 py-2 text-xs font-semibold text-surface transition hover:opacity-90"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <aside className="lg:col-span-4">
                <div className="rounded-xl border border-border bg-surface p-3">
                  <div className="mb-2 flex items-center justify-between px-2 py-1 text-xs font-semibold text-text-secondary">
                    <span>EXAMS ({filteredRecords.length})</span>
                    <span>{selectedCategory === "ALL" ? "ALL" : selectedCategory}</span>
                  </div>
                  <div className="max-h-[72vh] space-y-1.5 overflow-y-auto pr-1">
                    {filteredRecords.map((item) => {
                      const isSelected = item.id === activeExam.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedExamId(item.id)}
                          className={`w-full rounded-lg border px-3 py-2.5 text-left transition ${
                            isSelected
                              ? "border-text-primary bg-text-primary text-surface"
                              : "border-border bg-surface text-text-primary hover:border-text-primary"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] opacity-80">
                            <span className="font-semibold">{item.category}</span>
                            <span>{item.stateCode}</span>
                          </div>
                          <div className="mt-1 text-xs font-semibold leading-snug">
                            {item.title}
                          </div>
                          <div className="mt-0.5 truncate text-[11px] opacity-75">
                            {item.conductingBody}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-8">
                <article className="rounded-xl border border-border bg-surface p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
                        <span className="font-semibold text-text-primary">{activeExam.category}</span>
                        <span>•</span>
                        <span>{activeExam.stateCode}</span>
                        <span>•</span>
                        <span>{activeExam.conductingBody}</span>
                      </div>
                      <h2 className="mt-1.5 text-xl font-bold text-text-primary sm:text-2xl">
                        {activeExam.title}
                      </h2>
                      <p className="mt-1.5 text-sm text-text-secondary">
                        {activeExam.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href="/pyq"
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text-primary transition hover:border-text-primary"
                      >
                        PYQ Practice
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/mock-test"
                        className="rounded-lg bg-primary px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:opacity-90"
                      >
                        CBT Mock Test
                      </Link>
                      <Link
                        href={`/syllabus/${activeExam.slug || activeExam.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text-primary transition hover:border-text-primary"
                      >
                        Full Syllabus Page
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {activeExam.qualification && (
                    <div className="mt-4 rounded-lg border border-border px-3.5 py-2.5 text-xs text-text-secondary">
                      <span className="font-semibold text-text-primary">Eligibility: </span>
                      {activeExam.qualification}
                    </div>
                  )}

                  {activeExam.stages && activeExam.stages.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-xs font-semibold tracking-wider text-text-secondary uppercase">
                        Selection Stages
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {activeExam.stages.map((stage) => (
                          <span
                            key={stage}
                            className="rounded-md border border-border px-2.5 py-1 text-xs text-text-primary"
                          >
                            {stage}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 space-y-5">
                    {activeExam.metadata.papers.map((paper, pIdx) => (
                      <div
                        key={`${paper.name}-${pIdx}`}
                        className="rounded-lg border border-border p-4"
                      >
                        <h3 className="text-sm font-bold text-text-primary">{paper.name}</h3>
                        {paper.description && (
                          <p className="mt-1 text-xs text-text-secondary">
                            {paper.description}
                          </p>
                        )}
                        <div className="mt-3 space-y-3">
                          {paper.units.map((unit, uIdx) => (
                            <div key={`${unit.title}-${uIdx}`}>
                              <div className="text-xs font-semibold text-text-primary">
                                {unit.title}
                              </div>
                              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-text-secondary">
                                {unit.topics.map((topic, tIdx) => (
                                  <li key={`${tIdx}-${topic.slice(0, 20)}`}>{topic}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}