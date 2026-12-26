"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { clearMistake, getMistakes, SavedNoteItem } from "../../../lib/notesLoop";

export default function NotesMistakesPage() {
  const [items, setItems] = useState<SavedNoteItem[]>([]);

  useEffect(() => {
    setItems(getMistakes());
  }, []);

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 text-text-primary">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/notes" className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-emerald-500">
          ? Back to Notes
        </Link>
        <Link href="/notes/look-alikes" className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white">
          Practice Which one?
        </Link>
      </div>

      <header className="rounded-2xl border border-border bg-surface p-5 space-y-1">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">Notes ? Mistakes</div>
        <h1 className="text-2xl font-black">Wrong-Trap Retry Queue</h1>
        <p className="text-xs text-text-secondary">
          Jo swaps aur True/False checks galat hue hain, woh yahan queue hote hain jab tak aap clear na karein.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-6 text-xs text-text-secondary">
          Mistakes queue empty hai ? badhiya!
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((it) => (
            <div key={it.id} className="rounded-xl border border-rose-500/30 bg-surface p-4 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase text-rose-600">
                  {it.moduleSlug} {it.examTag ? "? " + it.examTag : ""}
                </div>
                <div className="text-sm font-extrabold">{it.title}</div>
                <p className="text-xs text-text-secondary">{it.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  clearMistake(it.id);
                  setItems(getMistakes());
                }}
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300"
              >
                Mastered
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
