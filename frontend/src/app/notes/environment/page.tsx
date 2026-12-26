"use client";
import React, { useState } from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";
import { CONVENTIONS_MATRIX } from "../../../data/notesCatalog";

export default function EnvironmentNotesPage() {
  const [domain, setDomain] = useState("All");
  const rows = domain === "All" ? CONVENTIONS_MATRIX : CONVENTIONS_MATRIX.filter((r) => r.domain === domain);

  return (
    <NotesModuleShell moduleId="environment" title="Environment & Climate Conventions" subtitle="1945 to COP milestones, treaties and exam traps in one matrix." pyqTags={["Ramsar", "Paris", "Ozone"]}>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {["All", "Climate", "Biodiversity", "Ozone"].map((d) => (
            <button key={d} type="button" onClick={() => setDomain(d)}
              className={"rounded-full px-3 py-1 text-xs font-bold border " + (domain === d ? "border-emerald-500 bg-emerald-600 text-white" : "border-border bg-background")}>
              {d}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="py-2 pr-3">Convention</th>
                <th className="py-2 px-2">Year</th>
                <th className="py-2 px-2">Focus</th>
                <th className="py-2 pl-2">Exam Trap</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className="border-b border-border/60">
                  <td className="py-2.5 pr-3 font-bold">{r.name}</td>
                  <td className="py-2.5 px-2 font-mono">{r.year}</td>
                  <td className="py-2.5 px-2 text-text-secondary">{r.focus}</td>
                  <td className="py-2.5 pl-2 text-amber-700 dark:text-amber-300">{r.keyTrap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </NotesModuleShell>
  );
}