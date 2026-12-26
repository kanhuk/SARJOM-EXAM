"use client";
import React, { useState } from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";
import { POLITY_PROCESSES } from "../../../data/notesCatalog";

export default function PolityNotesPage() {
  const [procId, setProcId] = useState(POLITY_PROCESSES[0].id);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const proc = POLITY_PROCESSES.find((p) => p.id === procId) || POLITY_PROCESSES[0];

  return (
    <NotesModuleShell moduleId="polity" title="Polity: How it works" subtitle={proc.summary} pyqTags={proc.pyqTags}>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {POLITY_PROCESSES.map((p) => (
            <button key={p.id} type="button" onClick={() => setProcId(p.id)}
              className={"rounded-xl px-3 py-1.5 text-xs font-bold border " + (p.id === proc.id ? "border-emerald-500 bg-emerald-600 text-white" : "border-border bg-background")}>
              {p.title}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {proc.steps.map((s) => (
            <div key={s.stage} className="rounded-xl border border-border bg-background p-3.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold">{s.stage} ? {s.authority}</span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">{s.articleOrRule}</span>
              </div>
              <p className="text-xs text-text-secondary">{s.detail}</p>
              <div className="text-[11px] text-text-secondary">Example: {s.example}</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs"><b>Trap:</b> {proc.trap}</div>
        <div className="space-y-2">
          {proc.checks.map((chk) => {
            const picked = checks[chk.statement];
            return (
              <div key={chk.statement} className="rounded-xl border border-border bg-background p-3 space-y-2">
                <div className="text-xs font-semibold">{chk.statement}</div>
                <div className="flex items-center gap-2">
                  {[true, false].map((val) => (
                    <button key={String(val)} type="button" onClick={() => setChecks((p) => ({ ...p, [chk.statement]: val }))}
                      className={"rounded-lg border px-3 py-1 text-xs font-bold " + (picked === val ? "border-emerald-500 bg-emerald-600 text-white" : "border-border bg-surface")}>
                      {val ? "True" : "False"}
                    </button>
                  ))}
                  {picked !== undefined && (
                    <span className={"text-xs font-bold " + (picked === chk.answer ? "text-emerald-600" : "text-rose-600")}>
                      {picked === chk.answer ? "Correct" : "Check rule"} ? {chk.why}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </NotesModuleShell>
  );
}