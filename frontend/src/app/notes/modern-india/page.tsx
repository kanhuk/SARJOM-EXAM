"use client";
import React, { useState } from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";

const EVENTS = [
  { year: "1757", era: "Company Rule", title: "Battle of Plassey", link: "Established political foothold in Bengal." },
  { year: "1817", era: "Odisha Resistance", title: "Paika Rebellion (Khordha)", link: "Bakshi Jagabandhu led armed uprising against revenue/salt policies." },
  { year: "1857", era: "Revolt", title: "Great Revolt of 1857", link: "Ended Company rule; Crown Raj began via GoI Act 1858." },
  { year: "1936", era: "Statehood", title: "Formation of Odisha Province", link: "First linguistic province in India after Utkal Sammilani movement." },
  { year: "1942", era: "Mass Movement", title: "Quit India Movement", link: "Parallel governments including Talcher/Odisha pockets." },
];

export default function ModernIndiaNotesPage() {
  const [view, setView] = useState<"timeline" | "list">("timeline");
  const [lens, setLens] = useState<"All" | "Odisha">("All");
  const rows = EVENTS.filter((e) => lens === "All" || e.era.includes("Odisha") || e.year === "1936" || e.year === "1942");

  return (
    <NotesModuleShell moduleId="modern-india" title="Modern India & Odisha Chronology" subtitle="1415?1961 milestones with cause-effect links and Timeline/List toggle." pyqTags={["Paika", "1857", "Quit India"]}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-border bg-background p-1 text-xs font-bold">
            {(["timeline", "list"] as const).map((m) => (
              <button key={m} type="button" onClick={() => setView(m)} className={"rounded-lg px-3 py-1.5 capitalize " + (view === m ? "bg-emerald-600 text-white" : "text-text-secondary")}>
                {m}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5">
            {(["All", "Odisha"] as const).map((l) => (
              <button key={l} type="button" onClick={() => setLens(l)} className={"rounded-full border px-3 py-1 text-xs font-bold " + (lens === l ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "border-border bg-background")}>
                {l}
              </button>
            ))}
          </div>
        </div>
        {view === "timeline" ? (
          <div className="space-y-2.5 border-l-2 border-emerald-500/40 pl-4">
            {rows.map((ev) => (
              <div key={ev.year + ev.title} className="rounded-xl border border-border bg-background p-3.5 space-y-1">
                <div className="text-xs font-extrabold text-emerald-600">{ev.year} ? {ev.era}</div>
                <div className="text-sm font-bold">{ev.title}</div>
                <p className="text-xs text-text-secondary">{ev.link}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead><tr className="border-b border-border text-text-secondary"><th className="py-2 pr-3">Year</th><th className="py-2 pr-3">Event</th><th className="py-2">Cause / Effect</th></tr></thead>
              <tbody>
                {rows.map((ev) => (
                  <tr key={ev.year + ev.title} className="border-b border-border/60">
                    <td className="py-2 pr-3 font-mono font-bold">{ev.year}</td>
                    <td className="py-2 pr-3 font-bold">{ev.title}</td>
                    <td className="py-2 text-text-secondary">{ev.link}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </NotesModuleShell>
  );
}
