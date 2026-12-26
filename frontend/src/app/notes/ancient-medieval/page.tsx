"use client";
import React from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";
import { ANCIENT_MEDIEVAL_ITEMS } from "../../../data/notesCatalog";

export default function AncientMedievalNotesPage() {
  return (
    <NotesModuleShell
      moduleId="ancient-medieval"
      title="Ancient & Medieval India"
      subtitle="Sirf Ancient & Medieval dynasties, inscriptions aur Kalinga/Odisha notes."
      pyqTags={["Ashoka", "Kalinga", "Gupta"]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {ANCIENT_MEDIEVAL_ITEMS.map((item) => (
          <div key={item.title} className="rounded-xl border border-border bg-background p-4 space-y-1.5">
            <div className="text-[10px] font-bold uppercase text-emerald-600">{item.era}</div>
            <div className="text-sm font-extrabold">{item.title}</div>
            <p className="text-xs text-text-secondary leading-relaxed">{item.note}</p>
          </div>
        ))}
      </div>
    </NotesModuleShell>
  );
}
