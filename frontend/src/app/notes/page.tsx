"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import { InlinePyqText } from "@/components/notes/InlinePyqText";
import { LinkedPyqsPanel } from "@/components/notes/LinkedPyqsPanel";
import { STARTER_NOTES, type NoteDocument } from "@/lib/notes-pyq";
import {
  PYQ_SUBJECTS,
  getSubtopicsForTopic,
  getTopicsForSubject,
} from "@/lib/pyqTaxonomy";

const SUBJECT_ALIAS_MAP: Record<string, string> = {
  polity: "Polity & Governance",
  "indian polity": "Polity & Governance",
  economics: "Economy & Agriculture",
  economy: "Economy & Agriculture",
  history: "Modern History",
  "modern india": "Modern History",
  "ancient & medieval": "Ancient History",
  "science & tech": "Science & Technology",
  "international relations": "Int. Relations",
};

function normalizeNoteSubject(raw: string): string {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "Miscellaneous";
  const exact = PYQ_SUBJECTS.find((s) => s.toLowerCase() === trimmed.toLowerCase());
  if (exact) return exact;
  const alias = SUBJECT_ALIAS_MAP[trimmed.toLowerCase()];
  if (alias) return alias;
  return trimmed;
}

const MODULE_LABS: Record<string, { href: string; label: string }> = {
  "Polity & Governance": { href: "/notes/polity", label: "Polity Lab" },
  "Modern History": { href: "/notes/modern-india", label: "Modern India Lab" },
  "Ancient History": { href: "/notes/ancient-medieval", label: "Ancient & Medieval Lab" },
  "Medieval History": { href: "/notes/ancient-medieval", label: "Ancient & Medieval Lab" },
  Geography: { href: "/notes/atlas", label: "Geography Atlas Lab" },
  "Economy & Agriculture": { href: "/notes/economy", label: "Economy Lab" },
  Environment: { href: "/notes/environment", label: "Environment Lab" },
  "Science & Technology": { href: "/notes/defence", label: "Defence & Tech Lab" },
};

function estimateReadMinutes(note: NoteDocument): number {
  const text = [
    note.summary || "",
    ...(note.sections || []).map((s) => `${s.heading} ${s.body} ${s.trapNote || ""}`),
  ].join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

const REVISED_STORAGE_KEY = "sarjom_notes_revised_v1";
const BOOKMARK_STORAGE_KEY = "sarjom_notes_bookmarks_v1";

export default function NotesHubPage() {
  const [notes, setNotes] = useState<NoteDocument[]>(STARTER_NOTES);
  const [source, setSource] = useState<"starter" | "database">("starter");
  const [loading, setLoading] = useState(true);

  // Cascading Subject -> Topic -> Sub-topic state
  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [selectedTopic, setSelectedTopic] = useState<string>("ALL");
  const [selectedSubTopic, setSelectedSubTopic] = useState<string>("ALL");
  const [selectedSlug, setSelectedSlug] = useState<string>(STARTER_NOTES[0]?.slug || "");
  const [search, setSearch] = useState("");

  // Pro reader & study tracker state
  const [revisedSlugs, setRevisedSlugs] = useState<string[]>([]);
  const [bookmarkedSlugs, setBookmarkedSlugs] = useState<string[]>([]);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [rapidRevisionMode, setRapidRevisionMode] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [fontScale, setFontScale] = useState<"sm" | "md" | "lg">("md");

  useEffect(() => {
    try {
      const savedRev = JSON.parse(localStorage.getItem(REVISED_STORAGE_KEY) || "[]");
      if (Array.isArray(savedRev)) setRevisedSlugs(savedRev.map(String));
      const savedBm = JSON.parse(localStorage.getItem(BOOKMARK_STORAGE_KEY) || "[]");
      if (Array.isArray(savedBm)) setBookmarkedSlugs(savedBm.map(String));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/notes", { cache: "no-store" });
        const data = await res.json();
        if (data.success && Array.isArray(data.notes) && data.notes.length > 0) {
          setNotes(data.notes);
          setSource(data.source === "database" ? "database" : "starter");
          setSelectedSlug(data.notes[0].slug);
        }
      } catch {
        setNotes(STARTER_NOTES);
        setSource("starter");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const normalizedNotes = useMemo(() => {
    return notes.map((n) => ({
      ...n,
      normalizedSubject: normalizeNoteSubject(n.subject),
    }));
  }, [notes]);

  const subjectCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const n of normalizedNotes) {
      map.set(n.normalizedSubject, (map.get(n.normalizedSubject) || 0) + 1);
    }
    return map;
  }, [normalizedNotes]);

  const subjects = useMemo(() => {
    const extra = Array.from(subjectCounts.keys()).filter((s) => !PYQ_SUBJECTS.includes(s));
    return [...PYQ_SUBJECTS, ...extra.sort((a, b) => a.localeCompare(b))];
  }, [subjectCounts]);

  const subjectNotes = useMemo(() => {
    if (selectedSubject === "ALL") return normalizedNotes;
    return normalizedNotes.filter((n) => n.normalizedSubject === selectedSubject);
  }, [normalizedNotes, selectedSubject]);

  const topics = useMemo(() => {
    const fromTax = selectedSubject !== "ALL" ? getTopicsForSubject(selectedSubject) : [];
    const fromNotes = new Set<string>();
    subjectNotes.forEach((n) => {
      if (n.topic) fromNotes.add(n.topic);
    });
    const merged = Array.from(new Set([...Array.from(fromNotes), ...fromTax]));
    // Put topics that actually have notes first
    return merged.sort((a, b) => {
      const aHas = fromNotes.has(a) ? 0 : 1;
      const bHas = fromNotes.has(b) ? 0 : 1;
      if (aHas !== bHas) return aHas - bHas;
      return a.localeCompare(b);
    });
  }, [selectedSubject, subjectNotes]);

  const topicNoteCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const n of subjectNotes) {
      if (n.topic) map.set(n.topic, (map.get(n.topic) || 0) + 1);
    }
    return map;
  }, [subjectNotes]);

  const topicNotes = useMemo(() => {
    if (selectedTopic === "ALL") return subjectNotes;
    return subjectNotes.filter((n) => n.topic === selectedTopic);
  }, [subjectNotes, selectedTopic]);

  const subTopics = useMemo(() => {
    const fromTax =
      selectedSubject !== "ALL" && selectedTopic !== "ALL"
        ? getSubtopicsForTopic(selectedSubject, selectedTopic)
        : [];
    const fromNotes = new Set<string>();
    topicNotes.forEach((n) => {
      if (n.subTopic) fromNotes.add(n.subTopic);
      (n.sections || []).forEach((s) => {
        if (s.subTopic) fromNotes.add(s.subTopic);
      });
    });
    const merged = Array.from(new Set([...Array.from(fromNotes), ...fromTax]));
    return merged.sort((a, b) => {
      const aHas = fromNotes.has(a) ? 0 : 1;
      const bHas = fromNotes.has(b) ? 0 : 1;
      if (aHas !== bHas) return aHas - bHas;
      return a.localeCompare(b);
    });
  }, [selectedSubject, selectedTopic, topicNotes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return topicNotes.filter((n) => {
      if (onlyBookmarked && !bookmarkedSlugs.includes(n.slug)) return false;
      if (selectedSubTopic !== "ALL") {
        const matchesDoc = n.subTopic === selectedSubTopic;
        const matchesSec = (n.sections || []).some((s) => s.subTopic === selectedSubTopic);
        if (!matchesDoc && !matchesSec) return false;
      }
      if (!q) return true;
      const hay = [
        n.normalizedSubject,
        n.subject,
        n.chapter,
        n.topic,
        n.subTopic || "",
        n.summary,
        ...(n.sections || []).map((s) => `${s.heading} ${s.subTopic || ""} ${s.body}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [topicNotes, selectedSubTopic, search, onlyBookmarked, bookmarkedSlugs]);

  useEffect(() => {
    if (filtered.length === 0) {
      setSelectedSlug("");
      return;
    }
    if (!filtered.some((n) => n.slug === selectedSlug)) {
      setSelectedSlug(filtered[0].slug);
    }
  }, [filtered, selectedSlug]);

  const activeIndex = filtered.findIndex((n) => n.slug === selectedSlug);
  const activeNote = activeIndex >= 0 ? filtered[activeIndex] : filtered[0] || null;

  const visibleSections = useMemo(() => {
    if (!activeNote) return [];
    if (selectedSubTopic === "ALL") return activeNote.sections || [];
    const matched = (activeNote.sections || []).filter((s) => s.subTopic === selectedSubTopic);
    return matched.length > 0 ? matched : activeNote.sections || [];
  }, [activeNote, selectedSubTopic]);

  const revisedInViewCount = useMemo(
    () => filtered.filter((n) => revisedSlugs.includes(n.slug)).length,
    [filtered, revisedSlugs]
  );

  const progressPct =
    filtered.length > 0 ? Math.round((revisedInViewCount / filtered.length) * 100) : 0;

  function toggleRevised(slug: string) {
    setRevisedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem(REVISED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function toggleBookmark(slug: string) {
    setBookmarkedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function onSubjectChange(val: string) {
    setSelectedSubject(val);
    setSelectedTopic("ALL");
    setSelectedSubTopic("ALL");
  }

  function onTopicChange(val: string) {
    setSelectedTopic(val);
    setSelectedSubTopic("ALL");
  }

  function resetAll() {
    setSelectedSubject("ALL");
    setSelectedTopic("ALL");
    setSelectedSubTopic("ALL");
    setSearch("");
    setOnlyBookmarked(false);
  }

  const bodyTextClass =
    fontScale === "sm"
      ? "text-[13px] leading-6"
      : fontScale === "lg"
        ? "text-base leading-8"
        : "text-sm leading-7";

  const activeLab =
    activeNote && MODULE_LABS[activeNote.normalizedSubject]
      ? MODULE_LABS[activeNote.normalizedSubject]
      : selectedSubject !== "ALL" && MODULE_LABS[selectedSubject]
        ? MODULE_LABS[selectedSubject]
        : null;

  return (
    <main className="w-full min-w-0 max-w-none space-y-4 px-0 py-4" data-notes-source={source}>
      {/* Top Header */}
      {!focusMode && (
        <header className="flex flex-col gap-3 rounded-2xl border border-[#dce8dd] bg-gradient-to-br from-[#f4fbf6] via-white to-white p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#cce0d0] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#176b3c]">
              <Sparkles className="h-3.5 w-3.5" />
              Universal Subject → Topic → Sub-topic Notes Hub
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Complete Exam Notes
            </h1>
            <p className="mt-0.5 text-xs font-medium text-slate-600">
              {normalizedNotes.length} structured notes synced with PYQ taxonomy • {revisedSlugs.length} revised
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                aria-label="Search notes"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topic, article, trap..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#176b3c] sm:w-64"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyBookmarked((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                onlyBookmarked
                  ? "border-amber-300 bg-amber-50 text-amber-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Saved ({bookmarkedSlugs.length})
            </button>

            <Link
              href="/notes/look-alikes"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#176b3c]/40 hover:text-[#176b3c]"
            >
              Look-Alikes
            </Link>

            <Link
              href="/notes/mistakes"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#176b3c]/40 hover:text-[#176b3c]"
            >
              Mistakes
            </Link>
          </div>
        </header>
      )}

      {/* Subject Quick Pills */}
      {!focusMode && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => onSubjectChange("ALL")}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
              selectedSubject === "ALL"
                ? "bg-[#176b3c] text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-[#176b3c]/40"
            }`}
          >
            All Subjects ({normalizedNotes.length})
          </button>
          {subjects.map((subj) => {
            const cnt = subjectCounts.get(subj) || 0;
            const active = selectedSubject === subj;
            return (
              <button
                key={subj}
                type="button"
                onClick={() => onSubjectChange(subj)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#176b3c] text-white shadow-xs"
                    : cnt > 0
                      ? "border border-[#dce8dd] bg-[#f7fbf8] text-[#193326] hover:border-[#176b3c]"
                      : "border border-slate-200 bg-white text-slate-400 hover:text-slate-600"
                }`}
              >
                {subj} {cnt > 0 ? `(${cnt})` : ""}
              </button>
            );
          })}
        </div>
      )}

      {/* Cascading Subject -> Topic -> Sub-topic Filter Bar */}
      {!focusMode && (
        <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-[11px] font-extrabold uppercase tracking-wide text-slate-600">
            <span>1. Subject</span>
            <select
              aria-label="Filter by subject"
              value={selectedSubject}
              onChange={(e) => onSubjectChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-[#176b3c]"
            >
              <option value="ALL">All Subjects ({normalizedNotes.length})</option>
              {subjects.map((s) => {
                const c = subjectCounts.get(s) || 0;
                return (
                  <option key={s} value={s}>
                    {s} {c > 0 ? `(${c})` : ""}
                  </option>
                );
              })}
            </select>
          </label>

          <label className="space-y-1 text-[11px] font-extrabold uppercase tracking-wide text-slate-600">
            <span>2. Topic</span>
            <select
              aria-label="Filter by topic"
              value={selectedTopic}
              onChange={(e) => onTopicChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-[#176b3c]"
            >
              <option value="ALL">All Topics ({topics.length})</option>
              {topics.map((t) => {
                const c = topicNoteCounts.get(t) || 0;
                return (
                  <option key={t} value={t}>
                    {t} {c > 0 ? `(${c})` : ""}
                  </option>
                );
              })}
            </select>
          </label>

          <label className="space-y-1 text-[11px] font-extrabold uppercase tracking-wide text-slate-600">
            <span>3. Sub-topic</span>
            <select
              aria-label="Filter by sub-topic"
              value={selectedSubTopic}
              onChange={(e) => setSelectedSubTopic(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-[#176b3c]"
            >
              <option value="ALL">All Sub-topics ({subTopics.length})</option>
              {subTopics.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            {activeLab && (
              <Link
                href={activeLab.href}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#176b3c]/35 bg-[#f2f9f4] px-3 py-2 text-xs font-extrabold text-[#176b3c] hover:bg-[#176b3c] hover:text-white"
              >
                <Flame className="h-3.5 w-3.5" />
                {activeLab.label}
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Main Workspace: Left Sidebar + Right Pro Reader */}
      <div
        className={`grid w-full gap-4 ${
          focusMode ? "grid-cols-1" : "lg:grid-cols-[330px_minmax(0,1fr)]"
        }`}
      >
        {/* Left Navigation Sidebar */}
        {!focusMode && (
          <aside className="flex max-h-[82vh] flex-col rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 space-y-2 border-b border-slate-100 pb-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                  Study Index
                </p>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                  {filtered.length} notes
                </span>
              </div>
              {/* Revision Progress Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>Revision Progress</span>
                  <span className="text-[#176b3c]">
                    {revisedInViewCount}/{filtered.length} ({progressPct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#176b3c] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
              {loading ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-100" />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center">
                  <p className="text-xs font-semibold text-slate-600">
                    No notes found for this filter yet.
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={resetAll}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700"
                    >
                      Reset Filters
                    </button>
                    <Link
                      href="/pyqs"
                      className="rounded-lg bg-[#176b3c] px-2.5 py-1 text-[11px] font-bold text-white"
                    >
                      Practice PYQs →
                    </Link>
                  </div>
                </div>
              ) : (
                filtered.map((n) => {
                  const isActive = activeNote?.slug === n.slug;
                  const isRevised = revisedSlugs.includes(n.slug);
                  const isBookmarked = bookmarkedSlugs.includes(n.slug);
                  const mins = estimateReadMinutes(n);
                  return (
                    <button
                      key={n.slug}
                      type="button"
                      onClick={() => setSelectedSlug(n.slug)}
                      className={`block w-full rounded-xl border p-3 text-left transition ${
                        isActive
                          ? "border-[#176b3c]/40 bg-[#f2f9f4] shadow-xs"
                          : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                        <span className="truncate">{n.normalizedSubject}</span>
                        <span className="inline-flex shrink-0 items-center gap-1">
                          {isRevised && <CheckCircle2 className="h-3.5 w-3.5 text-[#176b3c]" />}
                          {isBookmarked && <Bookmark className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />}
                        </span>
                      </div>
                      <div
                        className={`mt-0.5 text-sm leading-snug ${
                          isActive ? "font-extrabold text-[#176b3c]" : "font-bold text-slate-800"
                        }`}
                      >
                        {n.topic}
                      </div>
                      {n.subTopic && (
                        <div className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                          {n.subTopic}
                        </div>
                      )}
                      <div className="mt-1.5 flex items-center gap-2 text-[10px] font-semibold text-slate-400">
                        <span className="inline-flex items-center gap-0.5">
                          <Clock className="h-3 w-3" /> {mins} min
                        </span>
                        <span>• {(n.sections || []).length} sections</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        )}

        {/* Right Reader Workspace */}
        <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          {!activeNote ? (
            <div className="py-12 text-center">
              <BookOpen className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-2 text-sm font-bold text-slate-700">
                Select a topic from the Study Index or reset filters.
              </p>
              <Link
                href="/admin/notes"
                className="mt-3 inline-block text-xs font-bold text-[#176b3c] underline"
              >
                Draft new notes in Notes Studio →
              </Link>
            </div>
          ) : (
            <>
              {/* Sticky Reader Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#176b3c]">
                  <span className="rounded-md bg-[#edf7f0] px-2 py-0.5">
                    {activeNote.normalizedSubject}
                  </span>
                  <span className="text-slate-300">/</span>
                  <span className="text-slate-700">{activeNote.topic}</span>
                  {activeNote.subTopic && (
                    <>
                      <span className="text-slate-300">/</span>
                      <span className="text-slate-500">{activeNote.subTopic}</span>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleRevised(activeNote.slug)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                      revisedSlugs.includes(activeNote.slug)
                        ? "border-[#176b3c] bg-[#176b3c] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {revisedSlugs.includes(activeNote.slug) ? "Revised" : "Mark Revised"}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeNote.slug)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                      bookmarkedSlugs.includes(activeNote.slug)
                        ? "border-amber-300 bg-amber-50 text-amber-800"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    {bookmarkedSlugs.includes(activeNote.slug) ? "Saved" : "Save"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setRapidRevisionMode((v) => !v)}
                    title="Show only headings & Exam Traps for rapid revision"
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                      rapidRevisionMode
                        ? "border-amber-400 bg-amber-500 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Zap className="h-3.5 w-3.5" />
                    Rapid Revision
                  </button>

                  <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
                    {(["sm", "md", "lg"] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFontScale(sz)}
                        className={`rounded-md px-2 py-1 ${
                          fontScale === sz
                            ? "bg-white text-[#176b3c] shadow-xs"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {sz === "sm" ? "A-" : sz === "md" ? "A" : "A+"}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setFocusMode((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    {focusMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                    {focusMode ? "Exit Focus" : "Focus"}
                  </button>
                </div>
              </div>

              {/* Note Hero & PYQ Bridge */}
              <div className="space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                      {activeNote.topic}
                    </h2>
                    {activeNote.summary && (
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                        {activeNote.summary}
                      </p>
                    )}
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-500">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5">
                        <Clock className="h-3 w-3" /> {estimateReadMinutes(activeNote)} min read
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5">
                        {visibleSections.length} sections
                      </span>
                      {(activeNote.examTags || []).slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#dce8dd] bg-[#f7fbf8] px-2.5 py-0.5 text-[#176b3c]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct PYQ Practice Bridge */}
                  <Link
                    href={`/pyqs?subject=${encodeURIComponent(activeNote.normalizedSubject)}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#176b3c] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#125530]"
                  >
                    Practice {activeNote.normalizedSubject} PYQs
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Quick Jump Table of Contents */}
                {visibleSections.length > 2 && (
                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      Quick Jump ({visibleSections.length} Sections)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {visibleSections.map((sec, idx) => (
                        <a
                          key={sec.id}
                          href={`#sec-${sec.id}`}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#176b3c] hover:text-[#176b3c]"
                        >
                          {idx + 1}. {sec.heading}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Section Cards */}
              <div className="space-y-4">
                {visibleSections.map((sec, idx) => (
                  <section
                    key={sec.id}
                    id={`sec-${sec.id}`}
                    className="scroll-mt-24 rounded-2xl border border-[#dce8dd] bg-[#fafdfb] p-5 transition hover:border-[#176b3c]/35"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#176b3c] text-[11px] font-extrabold text-white">
                          {idx + 1}
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900">{sec.heading}</h3>
                      </div>
                      {sec.subTopic && (
                        <button
                          type="button"
                          onClick={() => setSelectedSubTopic(sec.subTopic || "ALL")}
                          className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#176b3c] ring-1 ring-[#cce0d0] hover:bg-[#edf7f0]"
                        >
                          {sec.subTopic}
                        </button>
                      )}
                    </div>

                    {!rapidRevisionMode && (
                      <p className={`mt-3 whitespace-pre-line text-slate-800 ${bodyTextClass}`}>
                        <InlinePyqText text={sec.body} />
                      </p>
                    )}

                    {sec.trapNote && (
                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/95 px-3.5 py-2.5 text-xs font-semibold text-amber-950">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <div>
                          <span className="font-extrabold uppercase tracking-wide text-amber-800">
                            Exam Trap:{" "}
                          </span>
                          {sec.trapNote}
                        </div>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Auto-linked Real PYQs for this Topic / Sub-topic */}
              <LinkedPyqsPanel
                subject={activeNote.normalizedSubject}
                topic={activeNote.topic}
                subtopic={selectedSubTopic !== "ALL" ? selectedSubTopic : activeNote.subTopic}
              />

              {/* Next / Previous Note Navigation */}
              {filtered.length > 1 && (
                <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => activeIndex > 0 && setSelectedSlug(filtered[activeIndex - 1].slug)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Previous Topic
                  </button>

                  <span className="text-xs font-bold text-slate-400">
                    Note {activeIndex + 1} of {filtered.length}
                  </span>

                  <button
                    type="button"
                    disabled={activeIndex >= filtered.length - 1}
                    onClick={() =>
                      activeIndex < filtered.length - 1 &&
                      setSelectedSlug(filtered[activeIndex + 1].slug)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#176b3c] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#125530] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next Topic
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </footer>
              )}
            </>
          )}
        </article>
      </div>
    </main>
  );
}