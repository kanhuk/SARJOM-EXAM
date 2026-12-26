"use client";
import React from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";

const SYSTEMS = [
  { name: "Agni-P / Agni-V", domain: "Ballistic", role: "Canisterised road/rail-mobile strategic deterrence", twist: "Check range & propellant class, not just 'cruise'." },
  { name: "Akash-NG", domain: "Air Defence", role: "Surface-to-air missile with dual-pulse solid motor", twist: "Air defence vs anti-ballistic interceptor traps." },
  { name: "Project 75 / 75I", domain: "Submarines", role: "Conventional attack submarines & AIP upgrades", twist: "SSBN (nuclear ballistic) vs SSK (diesel-electric)." },
];

export default function DefenceNotesPage() {
  return (
    <NotesModuleShell moduleId="defence" title="Defence Technology & Exam Twists" subtitle="Platforms, terminology traps, and Odisha test-range context." pyqTags={["Missile", "DRDO", "Submarine"]}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SYSTEMS.map((s) => (
            <div key={s.name} className="rounded-xl border border-border bg-background p-4 space-y-1.5">
              <div className="text-[10px] font-bold uppercase text-emerald-600">{s.domain}</div>
              <div className="text-sm font-extrabold">{s.name}</div>
              <p className="text-xs text-text-secondary">{s.role}</p>
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[11px]"><b>How exams twist it:</b> {s.twist}</div>
            </div>
          ))}
        </div>
      </div>
    </NotesModuleShell>
  );
}
