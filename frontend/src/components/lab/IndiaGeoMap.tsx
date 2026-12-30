"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { MapSymbolGlyph } from "@/components/lab/MapSymbolGlyph";

export interface IndiaMapItem {
  id: string;
  name: string;
  state?: string;
  category?: string;
  lat: number;
  lon: number;
}

interface Props {
  items: IndiaMapItem[];
  selectedId?: string | null;
  activeCategory?: string;
  activeState?: string | null;
  blindQuiz?: boolean;
  onSelect: (item: IndiaMapItem) => void;
  onStateSelect?: (stateName: string | null) => void;
}

interface StateShape {
  id: string;
  name: string;
  d: string;
  cx: number;
  cy: number;
}

interface RiverTrack {
  name: string;
  coords: [number, number][];
}

const INDIA_RIVER_TRACKS: RiverTrack[] = [
  { name: "Ganga", coords: [[78.4, 30.1], [80.3, 26.5], [83.0, 25.3], [85.1, 25.6], [87.9, 24.8], [88.4, 22.6]] },
  { name: "Yamuna", coords: [[77.6, 30.6], [77.3, 28.6], [78.0, 27.2], [80.3, 26.4], [81.8, 25.4]] },
  { name: "Brahmaputra", coords: [[91.5, 29.3], [94.8, 27.8], [92.2, 26.4], [90.0, 25.8], [89.8, 24.2]] },
  { name: "Indus", coords: [[78.5, 33.8], [76.5, 34.8], [74.4, 35.4]] },
  { name: "Narmada", coords: [[81.7, 22.7], [78.6, 22.6], [75.6, 22.1], [72.7, 21.7]] },
  { name: "Tapi", coords: [[77.9, 21.5], [75.6, 21.1], [72.8, 21.2]] },
  { name: "Mahanadi", coords: [[81.9, 20.3], [83.8, 21.4], [84.9, 20.5], [86.3, 20.3]] },
  { name: "Godavari", coords: [[73.8, 19.9], [77.3, 19.1], [80.6, 18.4], [81.8, 16.9]] },
  { name: "Krishna", coords: [[73.7, 17.9], [76.9, 16.3], [79.5, 16.2], [80.9, 15.8]] },
  { name: "Kaveri", coords: [[75.5, 12.4], [77.7, 11.7], [78.7, 10.9], [79.8, 11.1]] },
];

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

function clampPan(x: number, y: number, zoom: number) {
  const maxShift = Math.max(0, (zoom - 1) * 260);
  return {
    x: Math.max(-maxShift, Math.min(maxShift, round2(x))),
    y: Math.max(-maxShift, Math.min(maxShift, round2(y))),
  };
}

export default function IndiaGeoMap({
  items,
  selectedId = null,
  activeCategory = "all",
  activeState = null,
  blindQuiz = false,
  onSelect,
  onStateSelect,
}: Props) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showFlow, setShowFlow] = useState(true);
  const [flowSpeed, setFlowSpeed] = useState<"slow" | "normal" | "fast">("normal");
  const [showLabels, setShowLabels] = useState(true);
  const [showStates, setShowStates] = useState(true);
  const [geoCollection, setGeoCollection] = useState<GeoJSON.FeatureCollection | null>(null);
  useEffect(() => {
    let active = true;
    fetch("/lab-media/india.geojson")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || data.type !== "FeatureCollection") return;
        setGeoCollection(data as GeoJSON.FeatureCollection);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const projection = useMemo(
    () =>
      geoMercator()
        .center([82.5, 22.8])
        .scale(1020)
        .translate([270, 270]),
    []
  );

  const pathGen = useMemo(() => geoPath(projection), [projection]);

  const stateShapes = useMemo<StateShape[]>(() => {
    if (!geoCollection?.features?.length) return [];
    const g = geoPath(projection);
    return geoCollection.features
      .map((f, idx) => {
        const props = (f.properties ?? {}) as Record<string, unknown>;
        const rawName = String(
          props.ST_NM ?? props.st_nm ?? props.NAME_1 ?? props.name ?? props.state ?? ""
        ).trim();
        const d = g(f as unknown as GeoPermissibleObjects) ?? "";
        if (!d) return null;
        const c = g.centroid(f as unknown as GeoPermissibleObjects);
        const cx = Array.isArray(c) && Number.isFinite(c[0]) ? round2(c[0]) : 0;
        const cy = Array.isArray(c) && Number.isFinite(c[1]) ? round2(c[1]) : 0;
        return {
          id: `state-${idx}-${rawName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
          name: rawName,
          d,
          cx,
          cy,
        };
      })
      .filter((x): x is StateShape => Boolean(x));
  }, [geoCollection, projection]);

  const riverFlows = useMemo(() => {
    const lineGen = geoPath(projection);
    return INDIA_RIVER_TRACKS.map((t, idx) => {
      const feat = {
        type: "Feature",
        properties: { name: t.name },
        geometry: { type: "LineString", coordinates: t.coords },
      } as GeoPermissibleObjects;
      const d = lineGen(feat) ?? "";
      const id = `india-river-path-${idx}-${t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      return { id, name: t.name, d };
    });
  }, [projection]);

  const visibleItems = useMemo(() => {
    if (!activeState) return items;
    const q = activeState.toLowerCase().trim();
    return items.filter((it) => (it.state ?? "").toLowerCase().includes(q));
  }, [items, activeState]);

  const pins = useMemo(
    () =>
      visibleItems
        .map((it) => {
          const pt = projection([it.lon, it.lat]);
          if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return null;
          return { ...it, x: round2(pt[0]), y: round2(pt[1]) };
        })
        .filter((x): x is IndiaMapItem & { x: number; y: number } => Boolean(x)),
    [visibleItems, projection]
  );

  const hovered = pins.find((p) => p.id === hoveredId) ?? null;
  const isAllMode = activeCategory === "all";
  const dur = flowSpeed === "slow" ? "7.2s" : flowSpeed === "fast" ? "2.4s" : "4.2s";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#eef5f9] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-3 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-bold tracking-wide text-slate-800">INDIA ATLAS MAP</span>
          <button
            type="button"
            onClick={() => setShowFlow((v) => !v)}
            className={`rounded-full border px-2 py-0.5 font-semibold ${
              showFlow ? "border-sky-300 bg-sky-50 text-sky-800" : "border-slate-200 bg-white text-slate-500"
            }`}
          >
            River Flow {showFlow ? "ON" : "OFF"}
          </button>
          {showFlow && (
            <div className="inline-flex rounded-full border border-sky-200 bg-white p-0.5 text-[10px]">
              {(["slow", "normal", "fast"] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setFlowSpeed(spd)}
                  className={`rounded-full px-1.5 py-0.5 font-semibold capitalize ${
                    flowSpeed === spd ? "bg-sky-600 text-white" : "text-slate-600"
                  }`}
                >
                  {spd}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className={`rounded-full border px-2 py-0.5 font-semibold ${
              showLabels ? "border-slate-300 bg-slate-100 text-slate-800" : "border-slate-200 bg-white text-slate-500"
            }`}
          >
            Labels {showLabels ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={() => setShowStates((v) => !v)}
            className={`rounded-full border px-2 py-0.5 font-semibold ${
              showStates ? "border-amber-300 bg-amber-50 text-amber-900" : "border-slate-200 bg-white text-slate-500"
            }`}
          >
            States {showStates ? "ON" : "OFF"}
          </button>
          {activeState && (
            <button
              type="button"
              onClick={() => onStateSelect?.(null)}
              className="rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 font-semibold text-amber-950"
            >
              State: {activeState} ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
            className="rounded border border-slate-200 px-2 py-0.5 font-bold text-slate-700 hover:bg-slate-50"
          >
            -
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            className="rounded border border-slate-200 px-2 py-0.5 font-semibold text-slate-700 hover:bg-slate-50"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3.5, +(z + 0.25).toFixed(2)))}
            className="rounded border border-slate-200 px-2 py-0.5 font-bold text-slate-700 hover:bg-slate-50"
          >
            +
          </button>
        </div>
      </div>

      <style>{`
        @keyframes sarjomIndiaRiverFlow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -72; }
        }
        .sarjom-india-river-stream {
          animation: sarjomIndiaRiverFlow linear infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 540 540"
        className="h-auto w-full cursor-grab select-none touch-none active:cursor-grabbing"
        onWheel={(e) => {
          e.preventDefault();
          const next = Math.max(1, Math.min(3.5, +(zoom + (e.deltaY < 0 ? 0.25 : -0.25)).toFixed(2)));
          setZoom(next);
          setPan((p0) => clampPan(p0.x, p0.y, next));
        }}
        onPointerDown={(e) => {
          dragRef.current = { active: true, moved: false, startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y };
        }}
        onPointerMove={(e) => {
          const d = dragRef.current;
          if (!d.active) return;
          const dx = e.clientX - d.startX;
          const dy = e.clientY - d.startY;
          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) d.moved = true;
          const k = 540 / Math.max(1, e.currentTarget.clientWidth || 540);
          setPan(clampPan(d.origX + dx * k, d.origY + dy * k, zoom));
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
      >
        <defs>
          <marker id="india-flow-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
          </marker>
          {riverFlows.map((r) => (r.d ? <path key={r.id} id={r.id} d={r.d} fill="none" /> : null))}
        </defs>

        <g data-layer="india-viewport" transform={`translate(${round2(270 + pan.x)}, ${round2(270 + pan.y)}) scale(${zoom}) translate(-270, -270)`}>
          <rect x="0" y="0" width="540" height="540" fill="#e6f2f8" />

          {stateShapes.length > 0 ? (
            <g data-layer="india-states">
              {stateShapes.map((st) => {
                const isActive =
                  Boolean(activeState) &&
                  st.name.toLowerCase().includes(String(activeState).toLowerCase());
                return (
                  <path
                    key={st.id}
                    d={st.d}
                    fill={isActive ? "#fde68a" : "#f7f3df"}
                    stroke={isActive ? "#b45309" : "#475569"}
                    strokeWidth={isActive ? "1.6" : "0.75"}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-colors hover:fill-[#fef3c7]"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragRef.current.moved || !st.name) return;
                      onStateSelect?.(isActive ? null : st.name);
                    }}
                  />
                );
              })}
              {showStates &&
                stateShapes.map((st) => {
                  if (!st.name || (!st.cx && !st.cy)) return null;
                  const isActive =
                    Boolean(activeState) &&
                    st.name.toLowerCase().includes(String(activeState).toLowerCase());
                  if (!isActive && zoom < 1.15 && activeCategory === "all") return null;
                  return (
                    <text
                      key={`lbl-${st.id}`}
                      x={st.cx}
                      y={st.cy}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={isActive ? "8.2" : "6.4"}
                      fontWeight={isActive ? "800" : "600"}
                      fill={isActive ? "#78350f" : "#475569"}
                      fillOpacity={isActive ? 0.96 : 0.72}
                      stroke="#f7f3df"
                      strokeWidth="2.1"
                      paintOrder="stroke"
                      className="pointer-events-none"
                    >
                      {st.name.toUpperCase()}
                    </text>
                  );
                })}
            </g>
          ) : (
            <path
              d={pathGen({ type: "Sphere" } as GeoPermissibleObjects) ?? ""}
              fill="#f7f3df"
              stroke="#94a3b8"
              strokeWidth="0.8"
            />
          )}

          {showFlow &&
            riverFlows.map((r, rIdx) => {
              if (!r.d) return null;
              const beginOffset = `-${((rIdx * 0.7) % 3.5).toFixed(1)}s`;
              return (
                <g key={r.id}>
                  <path d={r.d} fill="none" stroke="#7dd3fc" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
                  <path
                    d={r.d}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2"
                    strokeDasharray="10 14"
                    strokeLinecap="round"
                    markerEnd="url(#india-flow-arrow)"
                    className="sarjom-india-river-stream"
                    style={{ animationDuration: dur, animationDelay: beginOffset }}
                  />
                  <circle r="2" fill="#e0f2fe" stroke="#0369a1" strokeWidth="0.7">
                    <animateMotion path={r.d} dur={dur} begin={beginOffset} repeatCount="indefinite" />
                  </circle>
                  {showLabels && (
                    <text fontSize="8" fontWeight="700" fill="#0369a1" stroke="#ffffff" strokeWidth="2.4" paintOrder="stroke">
                      <textPath href={`#${r.id}`} startOffset="52%" textAnchor="middle">
                        {r.name}
                      </textPath>
                    </text>
                  )}
                </g>
              );
            })}

          {pins.map((item, idx) => {
            const active = item.id === selectedId;
            const isHover = item.id === hoveredId;
            const normName = item.name.toLowerCase();
            const isRiverDup = showFlow && INDIA_RIVER_TRACKS.some((r) => normName.includes(r.name.toLowerCase()));
            const showThisLabel = showLabels && !isRiverDup && (active || isHover || zoom >= 1.55 || !isAllMode);
            const fill = active ? "#0f172a" : "#0284c7";
            return (
              <g
                key={item.id}
                transform={`translate(${item.x}, ${item.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                onClick={() => {
                  if (!dragRef.current.moved) onSelect(item);
                }}
              >
                <g transform={`scale(${active || isHover ? 1.15 : isAllMode ? 0.84 : 0.98})`}>
                  <MapSymbolGlyph kind={String(item.category ?? "landmark")} fill={fill} active={active} />
                </g>
                {showThisLabel && (
                  <text
                    x="0"
                    y="-10"
                    textAnchor="middle"
                    fontSize={active || isHover ? "9" : "7.8"}
                    fontWeight={active || isHover ? "800" : "600"}
                    fill="#0f172a"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    paintOrder="stroke"
                  >
                    {blindQuiz ? `#${idx + 1}` : item.name.split(" ")[0]}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {hovered && (
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-xl border border-slate-200 bg-white/95 px-3 py-1.5 text-xs shadow">
          <div className="font-bold text-slate-900">{hovered.name}</div>
          <div className="text-slate-600">{hovered.state || hovered.category || "India"}</div>
        </div>
      )}
    </div>
  );
}
