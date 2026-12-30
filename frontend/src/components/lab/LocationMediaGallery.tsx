"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { OdishaEntry, OdishaMediaItem } from "@/data/odishaAtlasData";

const TAG_COLORS: Record<string, string> = {
  Overview: "bg-slate-900/85 text-white",
  Flora: "bg-emerald-700/90 text-white",
  Fauna: "bg-amber-700/90 text-white",
  Architecture: "bg-indigo-700/90 text-white",
  Mineral: "bg-stone-700/90 text-white",
  Feature: "bg-sky-700/90 text-white",
};

export default function LocationMediaGallery({ entry }: { entry: OdishaEntry }) {
  const slides = useMemo<OdishaMediaItem[]>(() => {
    const hero: OdishaMediaItem = {
      id: `${entry.id}-hero`,
      tag: "Overview",
      title: entry.name,
      caption: entry.badge,
      imageUrl: entry.imageUrl,
      fallbackUrl: entry.fallbackUrl,
      attribution: entry.attribution,
    };
    return entry.gallery && entry.gallery.length > 0 ? [hero, ...entry.gallery] : [hero];
  }, [entry]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setLightbox(false);
  }, [entry.id]);

  const current = slides[activeIdx] || slides[0];
  const isHero = activeIdx === 0;

  return (
    <div className="mt-3">
      {/* Main HD Stage */}
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
        <div
          className="group relative aspect-[16/10] w-full cursor-zoom-in"
          onClick={() => setLightbox(true)}
          title="Click for fullscreen HD view"
        >
          <img
            key={current.id}
            src={current.imageUrl}
            alt={current.title}
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget;
              if (current.fallbackUrl && img.src !== current.fallbackUrl) {
                img.src = current.fallbackUrl;
              }
            }}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />

          {/* Top-Left Feature Tag */}
          <span
            className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide shadow ${
              TAG_COLORS[current.tag] || "bg-slate-900/85 text-white"
            }`}
          >
            {current.tag}
          </span>

          {/* Slide Counter */}
          {slides.length > 1 && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white">
              {activeIdx + 1} / {slides.length}
            </span>
          )}

          {/* Hotspots only on Hero Overview */}
          {/* Prev / Next Arrows */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((i) => (i - 1 + slides.length) % slides.length);
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/55 px-2 py-1 text-xs font-bold text-white hover:bg-black/80"
                aria-label="Previous photo"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((i) => (i + 1) % slides.length);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/55 px-2 py-1 text-xs font-bold text-white hover:bg-black/80"
                aria-label="Next photo"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Caption & Attribution Bar */}
        <div className="flex items-center justify-between gap-2 bg-slate-900/95 px-3 py-1.5 text-[10px] text-slate-200">
          <span className="truncate font-medium">
            <strong className="text-white">{current.title}:</strong> {current.caption}
          </span>
          <span className="shrink-0 text-slate-400">{current.attribution || entry.attribution}</span>
        </div>
      </div>

      {/* Multi-Photo Feature Thumbnail Strip */}
      {slides.length > 1 && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
          {slides.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group relative w-24 shrink-0 overflow-hidden rounded-lg border text-left transition ${
                  active
                    ? "border-indigo-600 ring-2 ring-indigo-500/40"
                    : "border-slate-200 opacity-85 hover:opacity-100"
                }`}
              >
                <div className="relative h-14 w-full bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (item.fallbackUrl && img.src !== item.fallbackUrl) {
                        img.src = item.fallbackUrl;
                      }
                    }}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-1 top-1 rounded bg-black/70 px-1 py-0.2 text-[8px] font-bold text-white">
                    {item.tag}
                  </span>
                </div>
                <div className="truncate bg-white px-1.5 py-1 text-[10px] font-semibold text-slate-800">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen HD Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white hover:bg-black"
            >
              ✕ Close
            </button>
            <img
              src={current.imageUrl}
              alt={current.title}
              onError={(e) => {
                const img = e.currentTarget;
                if (current.fallbackUrl && img.src !== current.fallbackUrl) {
                  img.src = current.fallbackUrl;
                }
              }}
              className="max-h-[75vh] w-full object-contain bg-black"
            />
            <div className="border-t border-slate-800 px-5 py-3 text-xs text-slate-200">
              <span className="mr-2 rounded bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                {current.tag}
              </span>
              <strong className="text-white">{current.title}</strong> — {current.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}