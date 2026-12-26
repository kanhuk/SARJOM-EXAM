"use client";
import React, { useState } from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";
import { LOOK_ALIKE_PAIRS, MATRIX_SETS, WHICH_ONE_QUESTIONS } from "../../../data/notesCatalog";
import { recordMistake } from "../../../lib/notesLoop";

export default function LookAlikesNotesPage() {
  const [tab, setTab] = useState<"compare" | "all-sets" | "which-one">("compare");
  const [matrixId, setMatrixId] = useState(MATRIX_SETS[0].id);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const matrix = MATRIX_SETS.find((m) => m.id === matrixId) || MATRIX_SETS[0];
  const qItem = WHICH_ONE_QUESTIONS[qIdx % WHICH_ONE_QUESTIONS.length];

  return (
    <NotesModuleShell moduleId="look-alikes" title="Look-alikes" subtitle="Compare side-by-side matrices, inspect all sets, or drill Which one?" pyqTags={["Money Bill", "Fifth Schedule", "Article 110"]}>
      <div className="space-y-4">
        <div className="inline-flex rounded-xl border border-border bg-background p-1 text-xs font-bold">
          {([["compare", "Compare"], ["all-sets", "All sets"], ["which-one", "Which one?"]] as const).map(([id, label]) => (
            <button key={id} type="button" onClick={() => setTab(id)}
              className={"rounded-lg px-3 py-1.5 " + (tab === id ? "bg-emerald-600 text-white" : "text-text-secondary")}>
              {label}
            </button>
          ))}
        </div>
        {tab === "compare" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {MATRIX_SETS.map((m) => (
                <button key={m.id} type="button" onClick={() => setMatrixId(m.id)}
                  className={"rounded-xl border px-3 py-1.5 text-xs font-bold " + (m.id === matrix.id ? "border-emerald-500 bg-emerald-600 text-white" : "border-border bg-background")}>
                  {m.title}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {matrix.columns.map((c) => (
                <div key={c.name} className="rounded-xl border border-border bg-background p-3 space-y-1">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span>{c.name}</span>
                    <span className="rounded bg-surface px-1.5 py-0.5 text-[10px] font-mono border border-border">{c.badge}</span>
                  </div>
                  <div className="text-[11px] text-text-secondary">{c.flow}</div>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto rounded-xl border border-border bg-background">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border bg-surface text-text-secondary">
                    <th className="py-2 px-3">Aspect</th>
                    {matrix.columns.map((c) => <th key={c.name} className="py-2 px-3">{c.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {matrix.rows.map((r) => (
                    <tr key={r.aspect} className="border-b border-border/60">
                      <td className="py-2 px-3 font-bold">{r.aspect}</td>
                      {r.values.map((v, i) => <td key={i} className="py-2 px-3 text-text-secondary">{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs"><b>Trap:</b> {matrix.trap}</div>
          </div>
        )}
        {tab === "all-sets" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {LOOK_ALIKE_PAIRS.map((pair) => (
              <div key={pair.id} className="rounded-xl border border-border bg-background p-4 space-y-2">
                <div className="text-sm font-extrabold">{pair.leftTitle} vs {pair.rightTitle}</div>
                <table className="w-full text-xs border-collapse">
                  <tbody>
                    {pair.rows.map((r) => (
                      <tr key={r.aspect} className="border-b border-border/50">
                        <td className="py-1.5 font-semibold">{r.aspect}</td>
                        <td className="py-1.5 text-text-secondary">{r.left}</td>
                        <td className="py-1.5 text-text-secondary">{r.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2 text-xs"><b>Trap:</b> {pair.trap}</div>
              </div>
            ))}
          </div>
        )}
        {tab === "which-one" && qItem && (
          <div className="rounded-2xl border border-border bg-background p-5 space-y-4 max-w-2xl">
            <div className="text-xs font-bold text-text-secondary">Question {(qIdx % WHICH_ONE_QUESTIONS.length) + 1} of {WHICH_ONE_QUESTIONS.length} ? {qItem.examTag}</div>
            <div className="text-base font-extrabold">{qItem.clue}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {qItem.options.map((opt, idx) => {
                const sel = picked[qItem.id];
                const ok = idx === qItem.answerIndex;
                let cls = "border-border bg-surface hover:border-emerald-500";
                if (sel !== undefined) {
                  if (ok) cls = "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
                  else if (sel === idx) cls = "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300";
                }
                return (
                  <button key={opt} type="button" onClick={() => {
      setPicked((p) => ({ ...p, [qItem.id]: idx }));
      if (idx !== qItem.answerIndex) {
        recordMistake({
          id: "which-" + qItem.id,
          moduleSlug: "look-alikes",
          title: qItem.clue,
          detail: "Picked " + opt + " ? Answer: " + qItem.options[qItem.answerIndex] + " ? " + qItem.explanation,
          examTag: qItem.examTag,
        });
      }
    }} className={"rounded-xl border px-4 py-3 text-xs font-extrabold text-left " + cls}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {picked[qItem.id] !== undefined && (
              <div className="rounded-xl border border-border bg-surface p-3 text-xs space-y-2">
                <div className="font-bold">{picked[qItem.id] === qItem.answerIndex ? "Correct!" : "Trap alert!"} ? {qItem.explanation}</div>
                <button type="button" onClick={() => setQIdx((i) => i + 1)} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white">Next trap ?</button>
              </div>
            )}
          </div>
        )}
      </div>
    </NotesModuleShell>
  );
}