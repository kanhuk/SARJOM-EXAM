"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getBookmarks, SavedNoteItem, toggleBookmark } from "../../../lib/notesLoop";

export default function NotesBookmarksPage() {
  const [items, setItems] = useState<SavedNoteItem[]>([]);

  useEffect(() => {
    setItems(getBookmarks());
  }, []);

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 text-text-primary">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/notes" className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-emerald-500">
          ? Back to Notes
        </Link>
        <div className="flex gap-2 text-xs font-bold">
          <Link href="/notes/mistakes" className="rounded-xl border border-border bg-surface px-3 py-1.5 hover:border-emerald-500">
            Mistakes Queue
          </Link>
        </div>
      </div>

      <header className="rounded-2xl border border-border bg-surface p-5 space-y-1">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">Notes ? Bookmarks</div>
        <h1 className="text-2xl font-black">Saved Traps, Chains &amp; Clauses</h1>
        <p className="text-xs text-text-secondary">Browser-persisted revision list across all /notes sub-pages.</p>
      </header>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-6 text-xs text-text-secondary">
          Abhi koi bookmark save nahi hai. Kisi bhi module se items bookmark karein.
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((it) => (
            <div key={it.id} className="rounded-xl border border-border bg-surface p-4 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase text-emerald-600">
                  {it.moduleSlug} {it.examTag ? "? " + it.examTag : ""}
                </div>
                <div className="text-sm font-extrabold">{it.title}</div>
                <p className="text-xs text-text-secondary">{it.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  toggleBookmark(it);
                  setItems(getBookmarks());
                }}
                className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-bold"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
