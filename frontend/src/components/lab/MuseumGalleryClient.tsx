"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MUSEUM_EXHIBITS, type MuseumExhibit } from "@/data/museumExhibitsData";

const WALL_CLASSES: Record<MuseumExhibit["wallTheme"], string> = {
  rock: "from-stone-800 via-amber-950/80 to-stone-900",
  brick: "from-red-950/75 via-stone-900 to-stone-950",
  stone: "from-slate-800 via-slate-900 to-zinc-950",
};

export default function MuseumGalleryClient() {
  const halls = useMemo(
    () => Array.from(new Set(MUSEUM_EXHIBITS.map((e) => e.hall))),
    []
  );
  const [selectedHall, setSelectedHall] = useState<string>("All");
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [blindMode, setBlindMode] = useState(false);
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState(false);

  const pool = useMemo(() => {
    if (selectedHall === "All") return MUSEUM_EXHIBITS;
    return MUSEUM_EXHIBITS.filter((e) => e.hall === selectedHall);
  }, [selectedHall]);

  const exhibit = pool[index % pool.length] || MUSEUM_EXHIBITS[0];
  const secondary = MUSEUM_EXHIBITS[(MUSEUM_EXHIBITS.findIndex((x) => x.id === exhibit.id) + 1) % MUSEUM_EXHIBITS.length];
  const activePin = exhibit.hotspots.find((h) => h.id === activePinId) || exhibit.hotspots[0];

  const step = (dir: -1 | 1) => {
    setZoomed(false);
    setActivePinId(null);
    setIndex((prev) => (prev + dir + pool.length) % pool.length);
  };

  return (
    <div className="space-y-4">
      {/* Hall Strip + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          {["All", ...halls].map((hall) => (
            <button
              key={hall}
              onClick={() => {
                setSelectedHall(hall);
                setIndex(0);
                setActivePinId(null);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedHall === hall
                  ? "bg-emerald-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {hall}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setShowPins((v) => !v)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            Pins: {showPins ? "On" : "Off"}
          </button>
          <button
            onClick={() => {
              setBlindMode((v) => !v);
              setActivePinId(null);
            }}
            className={`rounded-lg border px-3 py-1.5 font-medium ${
              blindMode
                ? "border-amber-500 bg-amber-50 text-amber-900"
                : "border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {blindMode ? "Exit Blind Recall" : "Blind Recall"}
          </button>
          <button
            onClick={() => setCompareMode((v) => !v)}
            className={`rounded-lg border px-3 py-1.5 font-medium ${
              compareMode
                ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                : "border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {compareMode ? "Single View" : "Compare Side-by-Side"}
          </button>
        </div>
      </div>

      {/* Main Gallery Stage */}
      <div className={`grid gap-5 ${compareMode ? "lg:grid-cols-12" : "lg:grid-cols-12"}`}>
        <section
          className={`relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br ${WALL_CLASSES[exhibit.wallTheme]} p-5 text-white shadow-lg ${
            compareMode ? "lg:col-span-7" : "lg:col-span-8"
          }`}
        >
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-xl border-4 border-stone-900/90 bg-black shadow-2xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={exhibit.imageUrl}
                alt={exhibit.title}
                loading="lazy"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (exhibit.fallbackUrl && img.src !== exhibit.fallbackUrl) {
                    img.src = exhibit.fallbackUrl;
                  }
                }}
                className={`h-full w-full object-cover transition-transform duration-500 ${
                  zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                }`}
                onClick={() => setZoomed((z) => !z)}
              />

              </div>
          </div>

          {/* Gallery Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => step(-1)}
                className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold hover:bg-white/20"
              >
                ← Prev
              </button>
              <button
                onClick={() => setZoomed((z) => !z)}
                className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold hover:bg-white/20"
              >
                {zoomed ? "Reset Zoom" : "Look closer"}
              </button>
              <button
                onClick={() => step(1)}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                Next →
              </button>
            </div>
            <div className="text-xs text-slate-300">
              Exhibit {(index % pool.length) + 1} of {pool.length} · {exhibit.license}
            </div>
          </div>
        </section>

        {/* Right Dossier / Compare Panel */}
        <aside
          className={`flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-950 p-6 text-slate-100 shadow-lg ${
            compareMode ? "lg:col-span-5" : "lg:col-span-4"
          }`}
        >
          {compareMode ? (
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Side-by-Side Comparison
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[exhibit, secondary].map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3">
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="mt-0.5 text-slate-400">{item.hall}</p>
                    <ul className="mt-2.5 space-y-1.5 text-slate-200">
                      {item.specs.slice(0, 3).map((s) => (
                        <li key={s.label}>
                          <span className="text-slate-400">{s.label}:</span> {s.value}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="rounded-xl bg-amber-950/60 p-3 text-xs text-amber-200">
                <strong>Trap:</strong> {exhibit.trap}
              </p>
            </div>
          ) : (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {exhibit.hall}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">{exhibit.title}</h2>
              <p className="text-xs text-slate-400">{exhibit.subtitle}</p>

              <dl className="mt-4 divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/60 text-xs">
                {exhibit.specs.map((row) => (
                  <div key={row.label} className="flex justify-between gap-3 px-3.5 py-2.5">
                    <dt className="text-slate-400">{row.label}</dt>
                    <dd className="text-right font-medium text-slate-100">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {activePin && (
                <div className="mt-4 rounded-2xl border border-emerald-800/60 bg-emerald-950/40 p-3.5 text-xs">
                  <div className="font-bold text-emerald-300">{activePin.label}</div>
                  <p className="mt-1 text-slate-200">
                    {blindMode ? "Toggle Blind Recall off to inspect pin note." : activePin.note}
                  </p>
                </div>
              )}

              <p className="mt-4 text-xs leading-relaxed text-slate-300">{exhibit.summary}</p>
              <p className="mt-3 rounded-xl bg-amber-950/60 p-3 text-xs text-amber-200">
                <strong>Exam Trap:</strong> {exhibit.trap}
              </p>
              <p className="mt-3 text-[11px] text-slate-400">
                Photo: {exhibit.attribution} ({exhibit.license})
              </p>
            </div>
          )}

          <div className="mt-5 border-t border-slate-800 pt-4">
            <Link
              href={`/pyq?search=${encodeURIComponent(exhibit.pyqQuery)}`}
              className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              Practice related PYQs ({exhibit.pyqQuery}) →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}