"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { NOTES_MODULES, NotesModuleId } from "../data/notesCatalog";
import { ALL_PYQ_DATASETS } from "../data/pyqMasterRegistry";
import { getBookmarks, getMistakes } from "../lib/notesLoop";

interface NotesModuleShellProps {
  moduleId: NotesModuleId;
  title: string;
  subtitle: string;
  pyqTags: string[];
  showSubjectStrip?: boolean;
  children: React.ReactNode;
}

export default function NotesModuleShell({
  moduleId,
  title,
  subtitle,
  pyqTags,
  showSubjectStrip = false,
  children,
}: NotesModuleShellProps) {
  const [drawerTag, setDrawerTag] = useState<string | null>(null);
  const [counts, setCounts] = useState({ bm: 0, ms: 0 });

  useEffect(() => {
    setCounts({ bm: getBookmarks().length, ms: getMistakes().length });
  }, [drawerTag]);

  const pyqIndex = useMemo(() => {
    const items: { id: string; exam: string; year: string; question: string; subject: string }[] = [];
    for (const ds of ALL_PYQ_DATASETS as any[]) {
      const qs = Array.isArray(ds.questions) ? ds.questions : [];
      for (const q of qs) {
        const m = q.metadata || {};
        const text = String(m.question || q.question || q.title || "");
        if (!text) continue;
        items.push({
          id: String(q.id || ds.examName + "-" + items.length),
          exam: String(ds.examName || "PYQ"),
          year: String(ds.year || ""),
          question: text,
          subject: String(m.subject || ds.paper || "General"),
        });
      }
    }
    return items;
  }, []);

  const matchedQuestions = useMemo(() => {
    if (!drawerTag) return [];
    const n = drawerTag.toLowerCase();
    return pyqIndex
      .filter((q) => q.question.toLowerCase().includes(n) || q.subject.toLowerCase().includes(n))
      .slice(0, 15);
  }, [drawerTag, pyqIndex]);

  return (
    <main className="w-full min-w-0 max-w-none space-y-5 px-3 py-5 sm:px-5 lg:px-6 text-text-primary">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/notes"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-emerald-500"
          >
            ? Back to Notes
          </Link>
          <Link
            href="/notes/bookmarks"
            className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-emerald-500"
          >
            Bookmarks ({counts.bm})
          </Link>
          <Link
            href="/notes/mistakes"
            className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-emerald-500"
          >
            Mistakes ({counts.ms})
          </Link>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {pyqTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setDrawerTag(tag)}
              className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300"
            >
              PYQ: {tag}
            </button>
          ))}
        </div>
      </div>

      {showSubjectStrip && (
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
          {NOTES_MODULES.map((m) => (
            <Link
              key={m.id}
              href={"/notes/" + m.id}
              className={
                "rounded-full px-3 py-1 text-[11px] font-bold border whitespace-nowrap " +
                (m.id === moduleId
                  ? "border-emerald-500 bg-emerald-600 text-white"
                  : "border-border bg-surface text-text-secondary hover:border-emerald-500/50")
              }
            >
              {m.title.split(":")[0]}
            </Link>
          ))}
        </div>
      )}

      <header className="rounded-2xl border border-border bg-surface p-5 space-y-1">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
          Notes ? {moduleId}
        </div>
        <h1 className="text-2xl font-black tracking-tight">{title}</h1>
        <p className="text-xs text-text-secondary">{subtitle}</p>
      </header>

      <section className="rounded-2xl border border-border bg-surface p-5">{children}</section>

      {drawerTag && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="h-full w-full max-w-lg overflow-y-auto bg-surface p-5 border-l border-border space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold">PYQs matching ?{drawerTag}?</h3>
              <button
                type="button"
                onClick={() => setDrawerTag(null)}
                className="rounded-lg border border-border px-2.5 py-1 text-xs font-bold"
              >
                Close
              </button>
            </div>
            {matchedQuestions.length === 0 ? (
              <p className="text-xs text-text-secondary">No matching PYQs found in current registry slice.</p>
            ) : (
              matchedQuestions.map((q) => (
                <div key={q.id} className="rounded-xl border border-border bg-background p-3 space-y-1">
                  <div className="text-[10px] font-bold text-emerald-600">
                    {q.exam} {q.year} ? {q.subject}
                  </div>
                  <p className="text-xs leading-relaxed">{q.question}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </main>
  );
}
