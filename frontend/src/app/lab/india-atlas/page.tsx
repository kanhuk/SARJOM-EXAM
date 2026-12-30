"use client";

import React, { useMemo, useState } from "react";
import IndiaGeoMap from "@/components/lab/IndiaGeoMap";
import Link from "next/link";
import {
  INDIA_ATLAS_ENTRIES,
  INDIA_CATEGORY_META,
  INDIA_CENSUS_2011_MATRIX,
  type IndiaCategory,
} from "@/data/indiaAtlasData";

export default function IndiaAtlasPage() {
  const [category, setCategory] = useState<IndiaCategory | "all">("all");
  const [activeState, setActiveState] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(INDIA_ATLAS_ENTRIES[0].id);
  const [showCensus, setShowCensus] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDIA_ATLAS_ENTRIES.filter((item) => {
      const catOk = category === "all" || item.category === category;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const active =
    filtered.find((i) => i.id === selectedId) ??
    INDIA_ATLAS_ENTRIES.find((i) => i.id === selectedId) ??
    INDIA_ATLAS_ENTRIES[0];

  return (
    <main data-atlas-fullbleed="true" className="w-full max-w-none px-1.5 py-4 sm:px-2">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Sarjom Lab • Geography Atlas
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            India Geography Atlas (Exam Dossier)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Complete physiography, drainage, passes, biospheres, wetlands, ports, soils, and 2011 Census traps — image-free atlas mode.
          </p>
        </div>
        <Link
          href="/lab/odisha"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
        >
          Odisha Atlas →
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
            category === "all" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          All ({INDIA_ATLAS_ENTRIES.length})
        </button>
        {(Object.keys(INDIA_CATEGORY_META) as IndiaCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold ${
              category === cat ? INDIA_CATEGORY_META[cat].pill : "bg-slate-100 text-slate-700"
            }`}
          >
            {INDIA_CATEGORY_META[cat].label}
          </button>
        ))}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search belt, river, pass, soil..."
          className="ml-auto w-full rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs text-slate-900 sm:w-64"
        />
      </div>

      {/* Map + Dossier Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-7">
          <IndiaGeoMap
              items={filtered.map((e) => ({
                id: e.id,
                name: e.name,
                state: (e as { state?: string; region?: string }).state ?? (e as { region?: string }).region ?? "",
                category: e.category,
                lat: e.lat,
                lon: (e as { lon?: number; lng?: number }).lon ?? (e as { lng?: number }).lng ?? 78.9,
              }))}
              selectedId={selectedId}
              activeCategory={category}
              activeState={activeState}
              onSelect={(item) => setSelectedId(item.id)}
              onStateSelect={setActiveState}
            />
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className={`rounded-full px-2.5 py-0.5 ${INDIA_CATEGORY_META[active.category].pill}`}>
              {INDIA_CATEGORY_META[active.category].label}
            </span>
            <span className="text-slate-500">{active.region}</span>
            <span className="ml-auto font-mono text-[11px] text-slate-400">
              {active.lat}°N, {active.lon}°E
            </span>
          </div>

          <h2 className="mt-3 text-xl font-extrabold text-slate-900">{active.name}</h2>
          <p className="mt-1 text-xs font-semibold text-indigo-700">{active.badge}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{active.summary}</p>

          <div className="mt-4 rounded-xl bg-slate-50 p-3.5">
            <div className="text-xs font-bold text-slate-900">Exam Notes</div>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
              {active.examNotes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
            <span className="font-bold">Prelims Trap:</span> {active.trap}
          </div>

          <div className="mt-5">
            <div className="mb-2 text-xs font-bold text-slate-500">All Pins in Filter</div>
            <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                    item.id === active.id
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* 2011 Census Matrix */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setShowCensus((v) => !v)}
          className="flex w-full items-center justify-between px-5 py-3.5 text-left"
        >
          <span className="text-sm font-bold text-slate-900">
            India Census 2011 Baseline & Traps
          </span>
          <span className="text-xs font-semibold text-indigo-600">
            {showCensus ? "Hide ▲" : "Expand ▼"}
          </span>
        </button>
        {showCensus && (
          <div className="overflow-x-auto border-t border-slate-100">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Indicator</th>
                  <th className="px-4 py-2.5 font-semibold">India 2011</th>
                  <th className="px-4 py-2.5 font-semibold">Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {INDIA_CENSUS_2011_MATRIX.map((r) => (
                  <tr key={r.metric}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{r.metric}</td>
                    <td className="px-4 py-2.5">{r.india2011}</td>
                    <td className="px-4 py-2.5">{r.examTrap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}