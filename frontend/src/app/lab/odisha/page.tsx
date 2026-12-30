"use client";

import { useMemo, useState } from "react";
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
  ramsar: { label: "Ramsar", color: "bg-teal-700 text-white", hex: "#0f766e" },
  park: { label: "Parks & WLS", color: "bg-emerald-700 text-white", hex: "#047857" },
  temple: { label: "Temples", color: "bg-amber-700 text-white", hex: "#b45309" },
  history: { label: "History", color: "bg-purple-700 text-white", hex: "#7e22ce" },
  river: { label: "Rivers", color: "bg-sky-700 text-white", hex: "#0369a1" },
  lake: { label: "Lakes", color: "bg-cyan-700 text-white", hex: "#0e7490" },
  mine: { label: "Mines", color: "bg-stone-700 text-white", hex: "#44403c" },
  port: { label: "Ports", color: "bg-indigo-700 text-white", hex: "#4338ca" },
  peak: { label: "Peaks", color: "bg-rose-700 text-white", hex: "#be123c" },
  waterfall: { label: "Waterfalls", color: "bg-blue-700 text-white", hex: "#1d4ed8" },
  bhs: { label: "BHS & Ecology", color: "bg-lime-700 text-white", hex: "#4d7c0f" },
  industry: { label: "Industry & DRDO", color: "bg-zinc-700 text-white", hex: "#3f3f46" },
  pvtg: { label: "PVTGs", color: "bg-fuchsia-700 text-white", hex: "#a21caf" },
  gi: { label: "GI Tags", color: "bg-pink-700 text-white", hex: "#be185d" },
  dance: { label: "Dance & Folk", color: "bg-violet-700 text-white", hex: "#6d28d9" },
  hotspring: { label: "Hot Springs", color: "bg-orange-700 text-white", hex: "#c2410c" },
  culture: { label: "PVTGs & GI", color: "bg-fuchsia-700 text-white", hex: "#a21caf" },
};


const FALLBACK_CAT_HEX = "#0284c7";
function getCatHex(cat: string): string {
  const entry = (CAT_CONFIG as Record<string, { hex?: string } | undefined>)[cat];
  return entry?.hex ?? FALLBACK_CAT_HEX;
}
const RAMSAR_LAKE_IDS = ["chilika", "ansupa", "tampara", "hirakud"];

function matchesCategory(item: OdishaEntry, cat: "all" | OdishaCategory): boolean {
  if (cat === "all") return true;
  if (cat === "lake") return item.category === "lake" || RAMSAR_LAKE_IDS.includes(item.id);
  return item.category === cat;
}

export default function OdishaAtlasPage() {
  const [category, setCategory] = useState<"all" | OdishaCategory>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<OdishaEntry>(ODISHA_ENTRIES[0]);
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [showDrainage, setShowDrainage] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map = {} as Record<"all" | OdishaCategory, number>;
    (Object.keys(CAT_CONFIG) as Array<"all" | OdishaCategory>).forEach((c) => {
      map[c] = ODISHA_ENTRIES.filter((item) => matchesCategory(item, c)).length;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ODISHA_ENTRIES.filter((item) => {
      if (!matchesCategory(item, category)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const activeEntry = useMemo(() => {
    if (filtered.some((f) => f.id === selected.id)) return selected;
    return filtered[0] || ODISHA_ENTRIES[0];
  }, [filtered, selected]);

  const target = filtered[quizIdx % Math.max(filtered.length, 1)] || ODISHA_ENTRIES[0];

  const handleSelect = (item: OdishaEntry) => {
    setSelected(item);
    if (!quizMode) return;
    const ok = item.id === target.id;
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    setFeedback({
      ok,
      msg: ok
        ? `Correct! ${target.name} (${target.district}). Trap: ${target.trap}`
        : `You clicked ${item.name}. Target was ${target.name} (${target.district}).`,
    });
  };

  return (
    <main data-atlas-fullbleed="true" className="w-full max-w-none px-1 py-3 sm:px-2">
      {/* Compact Command Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/lab" className="text-xs font-medium text-indigo-600 hover:underline">
            ← Back to Sarjom Lab
          </Link>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Odisha Command Atlas
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search site, district, trap..."
            className="w-56 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none sm:w-64"
          />
          <button
            type="button"
            onClick={() => {
              setQuizMode((q) => !q);
              setFeedback(null);
            }}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold shadow-sm transition ${
              quizMode
                ? "bg-amber-600 text-white hover:bg-amber-700"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            {quizMode ? "Exit Blind Quiz" : "Blind Map-Pin Quiz"}
          </button>
        </div>
      </div>

      {/* Single-Row Scrollable Category Tabs */}
      <div className="mb-4 flex items-center gap-1.5 overflow-x-auto pb-1.5">
        {(Object.keys(CAT_CONFIG) as Array<"all" | OdishaCategory>).map((c) => {
          const active = category === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCategory(c);
                setQuizIdx(0);
                setFeedback(null);
              }}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? CAT_CONFIG[c].color
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {CAT_CONFIG[c].label}
              <span className={`ml-1.5 text-[10px] ${active ? "opacity-80" : "text-slate-400"}`}>
                {counts[c]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Blind Quiz Banner */}
      {quizMode && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
              Blind Map Challenge · Score: {score.right}/{score.total}
            </p>
            <p className="text-sm font-bold text-slate-900">
              Locate on map: <span className="text-indigo-700">{target.name}</span>{" "}
              <span className="font-normal text-slate-600">({target.badge})</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuizIdx((i) => (i + 1) % Math.max(filtered.length, 1));
              setFeedback(null);
            }}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Next Target →
          </button>
          {feedback && (
            <p
              className={`w-full rounded-xl px-3 py-2 text-xs font-medium ${
                feedback.ok ? "bg-emerald-100 text-emerald-950" : "bg-rose-100 text-rose-950"
              }`}
            >
              {feedback.msg}
            </p>
          )}
        </div>
      )}

      {/* 3-Column GIS Workbench */}
      <div className="grid gap-2.5 lg:grid-cols-12 items-start">
        {/* Left Rail: Filtered Sites List (hidden in Blind Quiz mode) */}
        {!quizMode && (
          <aside className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-3.5 py-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {CAT_CONFIG[category].label}
              </span>
              <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                {filtered.length}
              </span>
            </div>
            <div className="max-h-[540px] divide-y divide-slate-100 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="p-4 text-xs text-slate-500">No sites match your search.</p>
              ) : (
                filtered.map((item) => {
                  const isActive = item.id === activeEntry.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelected(item)}
                      className={`w-full px-3.5 py-2.5 text-left transition ${
                        isActive
                          ? "border-l-4 border-indigo-600 bg-indigo-50/70"
                          : "border-l-4 border-transparent hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 line-clamp-1">
                          {item.name}
                        </span>
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: getCatHex(String(item.category)) }}
                        />
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 line-clamp-1">
                        {item.district}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        )}

        {/* Center: Interactive Odisha GeoJSON Map */}
        <section className={quizMode ? "lg:col-span-8" : "lg:col-span-6"}>
          <OdishaGeoMap
            items={filtered}
            selectedId={activeEntry.id}
            onSelect={handleSelect}
            getColor={(c) => getCatHex(String(c))}
            blindQuiz={quizMode}
            activeDistrict={activeDistrict}
            onDistrictSelect={setActiveDistrict}
          />
        </section>

        {/* Right: HD Photo & Exam Dossier */}
        <aside
          className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${
            quizMode ? "lg:col-span-4" : "lg:col-span-4"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-800">
                {activeEntry.badge}
              </span>
              <span className="font-medium text-slate-500">{activeEntry.district}</span>
            </div>

            <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={activeEntry.imageUrl}
                  alt={activeEntry.name}
                  loading="lazy"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (activeEntry.fallbackUrl && img.src !== activeEntry.fallbackUrl) {
                      img.src = activeEntry.fallbackUrl;
                    }
                  }}
                  className="h-full w-full object-cover"
                />
                {activeEntry.hotspots?.map((hs) => (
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
                Photo: {activeEntry.attribution} ({activeEntry.license})
              </p>
            </div>

            <h2 className="mt-3.5 text-xl font-bold text-slate-900">{activeEntry.name}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{activeEntry.summary}</p>

            <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
              {activeEntry.examNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-950">
              <strong>Exam Trap:</strong> {activeEntry.trap}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-3.5">
            <Link
              href={`/pyq?search=${encodeURIComponent(activeEntry.pyqQuery)}`}
              className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Practice related PYQs ({activeEntry.pyqQuery}) →
            </Link>
          </div>
        </aside>
      </div>

      {/* Collapsible Reference Matrix (Zero Clutter) */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setShowDrainage((v) => !v)}
          className="flex w-full items-center justify-between px-5 py-3.5 text-left"
        >
          <span className="text-sm font-bold text-slate-900">
            Odisha Drainage Systems Reference Matrix
          </span>
          <span className="text-xs font-semibold text-indigo-600">
            {showDrainage ? "Hide ▲" : "Expand ▼"}
          </span>
        </button>

        {showDrainage && (
          <div className="overflow-x-auto border-t border-slate-100">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">River System</th>
                  <th className="px-4 py-2.5 font-semibold">Origin</th>
                  <th className="px-4 py-2.5 font-semibold">Key Exam Features</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {ODISHA_RIVER_SYSTEMS.map((r) => (
                  <tr key={r.system}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{r.system}</td>
                    <td className="px-4 py-2.5">{r.origin}</td>
                    <td className="px-4 py-2.5">{r.keyFeatures}</td>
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