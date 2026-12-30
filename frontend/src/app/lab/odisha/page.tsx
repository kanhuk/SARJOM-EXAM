"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import OdishaGeoMap from "@/components/lab/OdishaGeoMap";
import {
  ODISHA_ENTRIES,
  ODISHA_RIVER_SYSTEMS,
  type OdishaCategory,
  type OdishaEntry,
} from "@/data/odishaAtlasData";

const CAT_CONFIG: Record<
  "all" | OdishaCategory,
  { label: string; color: string; hex: string }
> = {
  all: { label: "All", color: "bg-slate-900 text-white", hex: "#0f172a" },
  ramsar: { label: "Ramsar", color: "bg-cyan-700 text-white", hex: "#0e7490" },
  park: { label: "Parks & WLS", color: "bg-emerald-700 text-white", hex: "#047857" },
  temple: { label: "Temples", color: "bg-amber-700 text-white", hex: "#b45309" },
  history: { label: "History", color: "bg-purple-700 text-white", hex: "#7e22ce" },
  river: { label: "Rivers & Dams", color: "bg-sky-700 text-white", hex: "#0369a1" },
  lake: { label: "Lakes", color: "bg-teal-700 text-white", hex: "#0f766e" },
  mine: { label: "Mines", color: "bg-stone-700 text-white", hex: "#44403c" },
  port: { label: "Ports", color: "bg-indigo-700 text-white", hex: "#4338ca" },
};

export default function OdishaLabPage() {
  const [category, setCategory] = useState<"all" | OdishaCategory>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<OdishaEntry>(ODISHA_ENTRIES[0]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ODISHA_ENTRIES.filter((item) => {
      const catOk = category === "all" || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Link href="/lab" className="hover:text-indigo-600">
              Sarjom Lab
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-800">Odisha Command Atlas</span>
          </div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Odisha Atlas — OPSC / OAS & UPSC
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Ramsar sites, national parks & sanctuaries, rivers, temples, heritage corridors, mines, and ports with exam traps.
          </p>
        </div>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search district, temple, mine, wetland..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none sm:w-72"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        {(Object.keys(CAT_CONFIG) as Array<"all" | OdishaCategory>).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? CAT_CONFIG[cat].color
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {CAT_CONFIG[cat].label}
          </button>
        ))}
      </div>

      {/* Map + Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50/40 p-4 lg:col-span-7">
          <OdishaGeoMap items={filtered} selectedId={selected.id} onSelect={setSelected} getColor={(c) => CAT_CONFIG[c].hex} />
        </section>

        <aside className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                {selected.badge}
              </span>
              <span className="text-xs font-medium text-slate-500">{selected.district}</span>
            </div>

            <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={selected.imageUrl}
                  alt={selected.name}
                  loading="lazy"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (selected.fallbackUrl && img.src !== selected.fallbackUrl) {
                      img.src = selected.fallbackUrl;
                    }
                  }}
                  className="h-full w-full object-cover"
                />
                {selected.hotspots?.map((hs) => (
                  <span
                    key={hs.id}
                    title={hs.note}
                    style={{ left: `${hs.xPct}%`, top: `${hs.yPct}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-slate-900/85 px-2 py-0.5 text-[10px] font-semibold text-white shadow"
                  >
                    {hs.label}
                  </span>
                ))}
              </div>
              <p className="bg-slate-900/90 px-3 py-1 text-[10px] text-slate-300">
                Photo: {selected.attribution} ({selected.license})
              </p>
            </div>

            <h2 className="mt-4 text-2xl font-bold text-slate-900">{selected.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{selected.summary}</p>

            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                High-Yield Exam Notes
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {selected.examNotes.map((n) => (
                  <li key={n} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl bg-amber-50 p-3.5 text-xs text-amber-950">
              <strong>Prelims / OPSC Trap:</strong> {selected.trap}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <Link
              href={`/pyq?search=${encodeURIComponent(selected.pyqQuery)}`}
              className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Practice related PYQs ({selected.pyqQuery}) →
            </Link>
          </div>
        </aside>
      </div>

      {/* Drainage Systems Table */}
      <section className="mt-10">
        <h2 className="mb-3 text-lg font-bold text-slate-900">Odisha Drainage Systems Matrix</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">River System</th>
                <th className="px-4 py-3">Origin</th>
                <th className="px-4 py-3">Key Exam Features</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ODISHA_RIVER_SYSTEMS.map((r) => (
                <tr key={r.system}>
                  <td className="px-4 py-3 font-semibold text-slate-900">{r.system}</td>
                  <td className="px-4 py-3 text-slate-600">{r.origin}</td>
                  <td className="px-4 py-3 text-slate-600">{r.keyFeatures}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}