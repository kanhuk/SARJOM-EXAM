"use client";
import React from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";
import { GEO_3D_ITEMS } from "../../../data/notesCatalog";

export default function Geo3DNotesPage() {
  return (
    <NotesModuleShell
      moduleId="geo-3d"
      title="Geography in 3D"
      subtitle="Sirf Earth mechanics, plate tectonics aur Odisha landforms."
      pyqTags={["Monsoon", "Latitude", "Mahanadi"]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {GEO_3D_ITEMS.map((item) => (
          <div key={item.title} className="rounded-xl border border-border bg-background p-4 space-y-1.5">
            <div className="text-[10px] font-bold uppercase text-emerald-600">{item.topic}</div>
            <div className="text-sm font-extrabold">{item.title}</div>
            <p className="text-xs text-text-secondary leading-relaxed">{item.note}</p>
          </div>
        ))}
      </div>
    </NotesModuleShell>
  );
}
