"use client";

import React, { useMemo, useState } from "react";

export type AtlasSignKey =
  | "park"
  | "ramsar"
  | "temple"
  | "history"
  | "river"
  | "lake"
  | "mine"
  | "port"
  | "peak"
  | "waterfall"
  | "bhs"
  | "industry"
  | "pvtg_gi"
  | "default";

export const ATLAS_SIGN_META: Record<AtlasSignKey, { label: string; hex: string }> = {
  park: { label: "Parks & WLS", hex: "#047857" },
  ramsar: { label: "Ramsar Wetlands", hex: "#0f766e" },
  temple: { label: "Temples", hex: "#b45309" },
  history: { label: "History & Forts", hex: "#7e22ce" },
  river: { label: "Rivers", hex: "#0369a1" },
  lake: { label: "Lakes", hex: "#0e7490" },
  mine: { label: "Mines & Minerals", hex: "#44403c" },
  port: { label: "Ports", hex: "#4338ca" },
  peak: { label: "Peaks", hex: "#be123c" },
  waterfall: { label: "Waterfalls", hex: "#1d4ed8" },
  bhs: { label: "BHS & Ecology", hex: "#4d7c0f" },
  industry: { label: "Industry & DRDO", hex: "#3f3f46" },
  pvtg_gi: { label: "PVTGs & GI", hex: "#a21caf" },
  default: { label: "Feature", hex: "#0f172a" },
};

export function resolveAtlasSignKey(raw: string | undefined | null): AtlasSignKey {
  const k = String(raw ?? "").toLowerCase();
  if (k.includes("park") || k.includes("wls") || k.includes("biosphere")) return "park";
  if (k.includes("ramsar") || k.includes("wetland")) return "ramsar";
  if (k.includes("temple")) return "temple";
  if (k.includes("hist") || k.includes("fort")) return "history";
  if (k.includes("river") || k.includes("basin")) return "river";
  if (k.includes("lake") || k.includes("lagoon")) return "lake";
  if (k.includes("mine") || k.includes("mineral") || k.includes("soil")) return "mine";
  if (k.includes("port")) return "port";
  if (k.includes("peak") || k.includes("pass") || k.includes("physio")) return "peak";
  if (k.includes("fall") || k.includes("cascade")) return "waterfall";
  if (k.includes("bhs") || k.includes("ecolog")) return "bhs";
  if (k.includes("indust") || k.includes("drdo")) return "industry";
  if (k.includes("pvtg") || k.includes("gi") || k.includes("cultur") || k.includes("dance")) return "pvtg_gi";
  return "default";
}

export function MapSymbolGlyph({
  kind,
  fill,
  active = false,
}: {
  kind?: string;
  fill?: string;
  active?: boolean;
}) {
  const key = resolveAtlasSignKey(kind);
  const color = fill ?? ATLAS_SIGN_META[key].hex;
  const s = active ? 1.2 : 1;

  return (
    <g transform={`scale(${s})`}>
      {key === "park" && (
        <path d="M0 -8 L5.5 -1 L2.5 -1 L6.2 5 L-6.2 5 L-2.5 -1 L-5.5 -1 Z" fill={color} stroke="#fff" strokeWidth="1" />
      )}
      {key === "ramsar" && (
        <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <path d="M-6 -2 Q-3 -5 0 -2 T6 -2" />
          <path d="M-6 3 Q-3 0 0 3 T6 3" />
        </g>
      )}
      {key === "temple" && (
        <path d="M0 -8 L4 -2 L6.5 6.5 L-6.5 6.5 L-4 -2 Z" fill={color} stroke="#fff" strokeWidth="1" />
      )}
      {key === "history" && (
        <path d="M-6 6.5 V-3 H-3.5 V-6 H-1 V-3 H1 V-6 H3.5 V-3 H6 V6.5 H2 V1.5 A2 2 0 0 0 -2 1.5 V6.5 Z" fill={color} stroke="#fff" strokeWidth="0.9" />
      )}
      {key === "river" && (
        <path d="M-7 1.5 Q-3.5 -4 0 1.5 T7 1.5" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
      )}
      {key === "lake" && (
        <g>
          <ellipse
            cx="0"
            cy="0.6"
            rx="7.6"
            ry="5.2"
            fill={color}
            stroke="#ffffff"
            strokeWidth="1.35"
          />
          <path
            d="M-4.2 0.2 Q-1.5 -2.2 1.2 0.2 T4.8 0.2"
            fill="none"
            stroke="#ecfeff"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M-2.8 3.1 Q0 1.4 2.8 3.1"
            fill="none"
            stroke="#cffafe"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      )}
      {key === "mine" && (
        <g>
          <polygon points="0,-8 8,0 0,8 -8,0" fill={color} stroke="#fff" strokeWidth="1.1" />
          <path d="M-3 3 L3 -3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}
      {key === "port" && (
        <path d="M0 -6 V6 M-4 -2 H4 M-6 2 Q0 8 6 2" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
      )}
      {key === "peak" && (
        <polygon points="0,-8 7.8,6.5 -7.8,6.5" fill={color} stroke="#fff" strokeWidth="1.1" />
      )}
      {key === "waterfall" && (
        <g fill="none" stroke={color} strokeLinecap="round">
          <path d="M-6 -6 H5" strokeWidth="2.4" />
          <path d="M-2.5 -5 V6.5 M1.5 -5 V5 M5 -5 V7" strokeWidth="1.8" strokeDasharray="3 2" />
        </g>
      )}
      {key === "bhs" && (
        <path d="M-6 5.5 C-6 -2 -1 -7 7 -6.5 C6 1.5 2 6.5 -6 5.5 Z" fill={color} stroke="#fff" strokeWidth="1" />
      )}
      {key === "industry" && (
        <path d="M-6.5 6.5 V-1.5 L-2 -5 V-1.5 L2.5 -5 V-1.5 L4.5 -7.5 H6.5 V6.5 Z" fill={color} stroke="#fff" strokeWidth="0.9" />
      )}
      {key === "pvtg_gi" && (
        <polygon points="0,-8 2.3,-2.7 8,-2.3 3.6,1.4 5,7.2 0,4 -5,7.2 -3.6,1.4 -8,-2.3 -2.3,-2.7" fill={color} stroke="#fff" strokeWidth="0.9" />
      )}
      {key === "default" && <circle r="5.5" fill={color} stroke="#fff" strokeWidth="1.4" />}
    </g>
  );
}

export function AtlasLegendToggle({
  categories,
  getColor,
}: {
  categories: string[];
  getColor?: (cat: string) => string;
}) {
  const [open, setOpen] = useState(false);

  const keys = useMemo(() => {
    const set = new Set<AtlasSignKey>();
    for (const c of categories) set.add(resolveAtlasSignKey(c));
    return Array.from(set).filter((k) => k !== "default");
  }, [categories]);

  return (
    <div className="absolute bottom-3 right-3 z-20 flex flex-col items-end gap-1.5">
      {open && (
        <div className="max-h-60 w-48 overflow-y-auto rounded-xl border border-slate-200 bg-white/95 p-2.5 shadow-lg backdrop-blur">
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Map Legend
          </div>
          <div className="space-y-1">
            {keys.map((k) => {
              const meta = ATLAS_SIGN_META[k];
              const color = (getColor ? getColor(k) : undefined) ?? meta.hex;
              return (
                <div key={k} className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
                  <svg viewBox="-10 -10 20 20" className="h-4 w-4 shrink-0">
                    <MapSymbolGlyph kind={k} fill={color} />
                  </svg>
                  <span className="truncate">{meta.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-xl border border-slate-200 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-sm hover:bg-slate-50"
      >
        {open ? "Hide Legend" : "Legend"}
      </button>
    </div>
  );
}
