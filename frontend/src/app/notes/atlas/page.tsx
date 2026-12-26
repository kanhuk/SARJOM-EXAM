"use client";
import React, { useState } from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";

const LAYERS = [
  { name: "Protected Areas", india: "National Parks, Tiger Reserves, Biosphere Reserves", odisha: "Similipal, Bhitarkanika, Satkosia" },
  { name: "Water & Wetlands", india: "Major river basins & Ramsar sites", odisha: "Mahanadi delta, Chilika Lake, Ansupa" },
  { name: "Minerals & Ores", india: "Iron ore, bauxite, coal belts", odisha: "Keonjhar-Sundargarh iron, Koraput-Rayagada bauxite" },
];

export default function AtlasNotesPage() {
  const [region, setRegion] = useState<"India" | "Odisha">("India");
  const [active, setActive] = useState(LAYERS[0].name);

  return (
    <NotesModuleShell moduleId="atlas" title="India & Odisha Atlas Layers" subtitle="Spatial index for protected areas, rivers, and mineral belts." pyqTags={["Ramsar", "National Park", "Mahanadi"]}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {LAYERS.map((l) => (
              <button key={l.name} type="button" onClick={() => setActive(l.name)} className={"rounded-xl border px-3 py-1.5 text-xs font-bold " + (active === l.name ? "border-emerald-500 bg-emerald-600 text-white" : "border-border bg-background")}>
                {l.name}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-xl border border-border bg-background p-1 text-xs font-bold">
            {(["India", "Odisha"] as const).map((r) => (
              <button key={r} type="button" onClick={() => setRegion(r)} className={"rounded-lg px-3 py-1 " + (region === r ? "bg-emerald-600 text-white" : "text-text-secondary")}>
                {r}
              </button>
            ))}
          </div>
        </div>
        {LAYERS.filter((l) => l.name === active).map((l) => (
          <div key={l.name} className="rounded-xl border border-border bg-background p-4 space-y-1.5">
            <div className="text-sm font-extrabold">{l.name} ? {region}</div>
            <p className="text-xs text-text-secondary">{region === "India" ? l.india : l.odisha}</p>
          </div>
        ))}
      </div>
    </NotesModuleShell>
  );
}
