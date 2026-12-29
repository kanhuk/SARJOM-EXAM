"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { InlinePyqText } from "@/components/notes/InlinePyqText";
import { ALL_EXAM_SUBJECTS, STARTER_NOTES, type NoteDocument } from "@/lib/notes-pyq";

const PART_ORDER = [
  "Part 1: Constitutional Framework",
  "Part 2: System of Government",
  "Part 3: Central Government",
  "Part 4: State Government",
  "Part 5: Local Government, UTs & Special Areas",
  "Part 6: Constitutional Bodies",
  "Part 7: Non-Constitutional Bodies & Other Dimensions",
];

function sortByPartOrder(items: string[]) {
  return [...items].sort((a, b) => {
    const ia = PART_ORDER.indexOf(a);
    const ib = PART_ORDER.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });
}

const MODULE_LABS: Record<string, string> = {
  Polity: "/notes/polity",
  History: "/notes/modern-india",
  Geography: "/notes/atlas",
  Economics: "/notes/economy",
  Environment: "/notes/environment",
};

export default function NotesHubPage() {
  const [notes, setNotes] = useState<NoteDocument[]>(STARTER_NOTES);
  const [source, setSource] = useState<"starter" | "database">("starter");

  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [selectedChapter, setSelectedChapter] = useState<string>("ALL");
  const [selectedTopic, setSelectedTopic] = useState<string>("ALL");
  const [selectedSubTopic, setSelectedSubTopic] = useState<string>("ALL");
  const [selectedSlug, setSelectedSlug] = useState<string>(STARTER_NOTES[0].slug);
  const [search, setSearch] = useState("");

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
      }
    })();
  }, []);

  const subjects = useMemo(() => {
    const set = new Set<string>(ALL_EXAM_SUBJECTS);
    notes.forEach((n) => {
      if (n.subject) set.add(n.subject);
    });
    return Array.from(set);
  }, [notes]);

  const subjectNotes = useMemo(() => {
    if (selectedSubject === "ALL") return notes;
    return notes.filter((n) => n.subject.toLowerCase() === selectedSubject.toLowerCase());
  }, [notes, selectedSubject]);

  const chapters = useMemo(() => {
    const set = new Set<string>();
    subjectNotes.forEach((n) => {
      if (n.chapter) set.add(n.chapter);
    });
    return sortByPartOrder(Array.from(set));
  }, [subjectNotes]);

  const chapterNotes = useMemo(() => {
    if (selectedChapter === "ALL") return subjectNotes;
    return subjectNotes.filter((n) => n.chapter === selectedChapter);
  }, [subjectNotes, selectedChapter]);

  const topics = useMemo(() => {
    const set = new Set<string>();
    chapterNotes.forEach((n) => {
      if (n.topic) set.add(n.topic);
    });
    return Array.from(set);
  }, [chapterNotes]);

  const topicNotes = useMemo(() => {
    if (selectedTopic === "ALL") return chapterNotes;
    return chapterNotes.filter((n) => n.topic === selectedTopic);
  }, [chapterNotes, selectedTopic]);

  const subTopics = useMemo(() => {
    const set = new Set<string>();
    topicNotes.forEach((n) => {
      if (n.subTopic) set.add(n.subTopic);
      (n.sections || []).forEach((s) => {
        if (s.subTopic) set.add(s.subTopic);
      });
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [topicNotes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return topicNotes.filter((n) => {
      if (selectedSubTopic !== "ALL") {
        const matchesDoc = n.subTopic === selectedSubTopic;
        const matchesSec = (n.sections || []).some((s) => s.subTopic === selectedSubTopic);
        if (!matchesDoc && !matchesSec) return false;
      }
      if (!q) return true;
      return `${n.subject} ${n.chapter} ${n.topic} ${n.subTopic || ""} ${n.summary}`.toLowerCase().includes(q);
    });
  }, [topicNotes, selectedSubTopic, search]);

    useEffect(() => {
    if (filtered.length === 0) {
      setSelectedSlug("");
      return;
    }
    if (!filtered.some((n) => n.slug === selectedSlug)) {
      setSelectedSlug(filtered[0].slug);
    }
  }, [filtered, selectedSlug]);

  const activeNote =
    filtered.find((n) => n.slug === selectedSlug) || filtered[0] || null;

  const visibleSections = useMemo(() => {
    if (!activeNote) return [];
    if (selectedSubTopic === "ALL") return activeNote.sections || [];
    const matched = (activeNote.sections || []).filter((s) => s.subTopic === selectedSubTopic);
    return matched.length > 0 ? matched : activeNote.sections || [];
  }, [activeNote, selectedSubTopic]);

  function onSubjectChange(val: string) {
    setSelectedSubject(val);
    setSelectedChapter("ALL");
    setSelectedTopic("ALL");
    setSelectedSubTopic("ALL");
  }

  function onChapterChange(val: string) {
    setSelectedChapter(val);
    setSelectedTopic("ALL");
    setSelectedSubTopic("ALL");
  }

  function onTopicChange(val: string) {
    setSelectedTopic(val);
    setSelectedSubTopic("ALL");
  }

  return (
    <main className="w-full min-w-0 max-w-none space-y-4 px-0 py-4" data-notes-source={source}>
      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden lg:block" />
        <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">
          Complete Exam Notes
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-end">
          <input aria-label="Search notes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topic, article, or exam..."
            className="w-64 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
          <Link
            href="/notes/bookmarks"
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Bookmarks
          </Link>
        </div>
      </div>

      {/* Cascading Dropdown Filter Bar */}
      <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs font-bold text-slate-700">
          <span>1. Select Subject</span>
          <select aria-label="Filter by subject"
            value={selectedSubject}
            onChange={(e) => onSubjectChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
          >
            <option value="ALL">All Subjects</option>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-xs font-bold text-slate-700">
          <span>2. Select Chapter</span>
          <select aria-label="Filter by chapter"
            value={selectedChapter}
            onChange={(e) => onChapterChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
          >
            <option value="ALL">All Chapters</option>
            {chapters.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-xs font-bold text-slate-700">
          <span>3. Select Topic</span>
          <select aria-label="Filter by topic"
            value={selectedTopic}
            onChange={(e) => onTopicChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
          >
            <option value="ALL">All Topics</option>
            {topics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-xs font-bold text-slate-700">
          <span>4. Select Sub-Topic</span>
          <select aria-label="Filter by sub-topic"
            value={selectedSubTopic}
            onChange={(e) => setSelectedSubTopic(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
          >
            <option value="ALL">All Sub-Topics</option>
            {subTopics.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </label>

        <div className="flex items-end justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedSubject("ALL");
              setSelectedChapter("ALL");
              setSelectedTopic("ALL");
              setSelectedSubTopic("ALL");
              setSearch("");
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            Reset Filters
          </button>
          {selectedSubject !== "ALL" && MODULE_LABS[selectedSubject] && (
            <Link
              href={MODULE_LABS[selectedSubject]}
              className="shrink-0 rounded-xl border border-[#176b3c]/35 bg-[#f2f9f4] px-3 py-2 text-xs font-extrabold text-[#176b3c] hover:bg-[#176b3c] hover:text-white"
            >
              Lab
            </Link>
          )}
        </div>
      </section>

      {/* Left Topics Card + Right Reader Card */}
      <div className="grid w-full gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">Topics</p>
            <span className="text-[11px] font-bold text-slate-400">{filtered.length}</span>
          </div>
          {filtered.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
              No matching topics. Reset filters or draft in{" "}
              <Link href="/admin/notes" className="font-bold text-[#176b3c] underline">
                Notes Studio
              </Link>
              .
            </p>
          ) : (
            filtered.map((n) => (
              <button
                key={n.slug}
                type="button"
                onClick={() => setSelectedSlug(n.slug)}
                className={`block w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                  activeNote?.slug === n.slug
                    ? "border border-[#176b3c]/25 bg-[#f2f9f4] font-extrabold text-[#176b3c]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="text-[11px] uppercase text-slate-400">
                  {n.subject} · {n.chapter}
                </div>
                <div>{n.topic}</div>
                {n.subTopic && <div className="text-[11px] font-medium text-slate-500">{n.subTopic}</div>}
              </button>
            ))
          )}
        </aside>

        <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          {!activeNote ? (
            <p className="text-sm text-slate-600">Select a topic or publish from /admin/notes.</p>
          ) : (
            <>
              <div className="border-b border-slate-100 pb-4">
                <div className="text-xs font-bold uppercase text-[#176b3c]">
                  {activeNote.subject} · {activeNote.chapter}
                  {activeNote.subTopic ? ` · ${activeNote.subTopic}` : ""}
                </div>
                <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{activeNote.topic}</h2>
                {activeNote.summary && <p className="mt-2 text-sm text-slate-600">{activeNote.summary}</p>}
              </div>
              <div className="space-y-4">
                {visibleSections.map((sec) => (
                  <section key={sec.id} className="rounded-2xl border border-[#dce8dd] bg-[#fafdfb] p-5 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">{sec.heading}</h3>
                      {sec.subTopic && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#176b3c] ring-1 ring-[#cce0d0]">
                          {sec.subTopic}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-800">
                      <InlinePyqText text={sec.body} />
                    </p>
                    {sec.trapNote && (
                      <p className="mt-3 rounded-xl border border-amber-200/90 bg-amber-50/90 px-3.5 py-2 text-xs font-medium text-amber-950">
                        Exam Trap: {sec.trapNote}
                      </p>
                    )}
                  </section>
                ))}
              </div>
            </>
          )}
        </article>
      </div>
    </main>
  );
}