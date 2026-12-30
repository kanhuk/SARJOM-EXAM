"use client";
import { AtlasLegendToggle, MapSymbolGlyph } from "@/components/lab/MapSymbolGlyph";
import React, { useEffect, useMemo, useState } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import type { OdishaEntry, OdishaCategory } from "@/data/odishaAtlasData";

interface Props {
  items: OdishaEntry[];
  selectedId: string;
  onSelect: (item: OdishaEntry) => void;
  getColor?: (category: OdishaCategory | "all") => string;
  blindQuiz?: boolean;
  activeDistrict?: string | null;
  onDistrictSelect?: (district: string | null) => void;
  masteredIds?: Set<string>;
  activeCategory?: OdishaCategory | "all";
}

function clampPan(x: number, y: number, zoom: number) {
  const maxShift = Math.max(0, (zoom - 1) * 230);
  return {
    x: Math.max(-maxShift, Math.min(maxShift, round2(x))),
    y: Math.max(-maxShift, Math.min(maxShift, round2(y))),
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

const ODISHA_RIVER_TRACKS: Array<{ name: string; coords: Array<[number, number]> }> = [
  { name: "Mahanadi", coords: [[82.2, 21.2], [83.9, 21.5], [84.8, 20.8], [85.8, 20.4], [86.7, 20.3]] },
  { name: "Brahmani", coords: [[84.8, 22.2], [85.3, 21.3], [86.0, 20.8], [86.8, 20.7]] },
  { name: "Baitarani", coords: [[85.5, 21.7], [86.1, 21.2], [86.8, 21.0]] },
  { name: "Rushikulya", coords: [[84.2, 19.9], [84.8, 19.6], [85.1, 19.4]] },
  { name: "Subarnarekha", coords: [[86.0, 22.5], [86.7, 22.0], [87.4, 21.6]] },
  { name: "Budhabalanga", coords: [[86.1, 21.85], [86.55, 21.65], [86.95, 21.48], [87.22, 21.42]] },
];

export default function OdishaGeoMap({
  items,
  selectedId,
  onSelect,
  getColor,
  blindQuiz = false,
  activeDistrict = null,
  masteredIds,
  onDistrictSelect,
  
  activeCategory = "all",
}: Props) {
  const [geoData, setGeoData] = useState<GeoPermissibleObjects | null>(null);
  const [zoom, setZoom] = useState(1);
  const [showFlow, setShowFlow] = useState(true);
  const [flowSpeed, setFlowSpeed] = useState<"slow" | "normal" | "fast">("normal");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showLabels, setShowLabels] = useState(true);
  const [showDistrictLabels, setShowDistrictLabels] = useState(true);
  const dragRef = React.useRef<{ active: boolean; moved: boolean; startX: number; startY: number; origX: number; origY: number }>({ active: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    let alive = true;
    const sources = ["/geo/odisha.geojson", "/lab-media/odisha-districts.geojson", "/lab-media/odisha.geojson"];
    (async () => {
      for (const src of sources) {
        try {
          const res = await fetch(src);
          if (!res.ok) continue;
          const json = await res.json();
          if (alive && json && typeof json === "object") {
            setGeoData(json as GeoPermissibleObjects);
            return;
          }
        } catch {
          // try next source
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const visibleItems = useMemo(
    () =>
      activeDistrict
        ? items.filter((i) =>
            (i.district ?? "").toLowerCase().includes(activeDistrict.toLowerCase())
          )
        : items,
    [items, activeDistrict]
  );

  const { pathGen, projection } = useMemo(() => {
    const proj = geoMercator();
    if (geoData) {
      proj.fitExtent(
        [
          [28, 24],
          [512, 516],
        ],
        geoData
      );
    } else {
      proj.center([84.4, 20.2]).scale(4600).translate([270, 270]);
    }
    return { pathGen: geoPath().projection(proj), projection: proj };
  }, [geoData]);

  const featurePaths = useMemo(() => {
    if (!geoData || typeof geoData !== "object") return [];
    const fc = geoData as {
      features?: Array<{ properties?: Record<string, unknown>; geometry?: unknown }>;
    };
    if (!Array.isArray(fc.features)) return [];
    return fc.features.map((f, idx) => {
      const c = pathGen.centroid(f as GeoPermissibleObjects);
      const valid = Array.isArray(c) && Number.isFinite(c[0]) && Number.isFinite(c[1]);
      return {
        id: String(f.properties?.dtname ?? f.properties?.DISTRICT ?? f.properties?.name ?? idx),
        name: String(f.properties?.dtname ?? f.properties?.DISTRICT ?? f.properties?.name ?? ""),
        d: pathGen(f as GeoPermissibleObjects) ?? "",
        cx: valid ? round2(c[0]) : 0,
        cy: valid ? round2(c[1]) : 0,
      };
    });
  }, [geoData, pathGen]);

  const riverFlows = useMemo(
    () =>
      ODISHA_RIVER_TRACKS.map((t) => {
        const pts = t.coords
          .map((c) => projection(c))
          .filter((p): p is [number, number] => Array.isArray(p));
        const d = pts
          .map((p, i) => `${i === 0 ? "M" : "L"}${round2(p[0])},${round2(p[1])}`)
          .join(" ");
        const mid = pts[Math.floor(pts.length / 2)] ?? [260, 240];
        const pathId = `odisha-river-path-${t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return { id: pathId, name: t.name, d, mx: round2(mid[0]), my: round2(mid[1]) };
      }),
    [projection]
  );

  const pins = useMemo(() => {
    const placed: Array<{ x: number; y: number }> = [];
    return visibleItems.map((item, idx) => {
      const projected =
        typeof item.lon === "number" && typeof item.lat === "number"
          ? projection([item.lon, item.lat])
          : null;
      const fallbackX = typeof item.x === "number" ? item.x : 160 + ((idx * 47) % 240);
      const fallbackY = typeof item.y === "number" ? item.y : 120 + ((idx * 61) % 280);
      const x = round2(projected?.[0] ?? fallbackX);
      const y = round2(projected?.[1] ?? fallbackY);

      let lx = round2(x + 10);
      let ly = round2(y + 3);
      if (x > 395) lx = round2(x - 11);
      for (const p of placed) {
        if (Math.abs(p.x - lx) < 62 && Math.abs(p.y - ly) < 13) {
          ly = round2(y - 10);
          break;
        }
      }
      placed.push({ x: lx, y: ly });
      return { item, idx, x, y, lx, ly };
    });
  }, [visibleItems, projection]);

  const isAllMode = activeCategory === "all";
  const hovered = pins.find((p) => p.item.id === hoveredId)?.item ?? null;

  return (
    <div className="relative z-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-bold uppercase tracking-wider text-slate-700">
            Odisha Atlas Map
          </span>
          <button
            type="button"
            onClick={() => setShowFlow((v) => !v)}
            className={`rounded-full border px-2 py-0.5 font-semibold ${
              showFlow
                ? "border-sky-300 bg-sky-50 text-sky-800"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            River Flow {showFlow ? "ON" : "OFF"}
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
            className="rounded border border-slate-300 bg-white px-2 py-0.5 font-bold text-slate-800"
          >
            -
          </button>
          <button
            type="button"
            onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
            className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-slate-700"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
            className="rounded border border-slate-300 bg-white px-2 py-0.5 font-bold text-slate-800"
          >
            +
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-sky-200 bg-[#e9f4fa]">
        {hovered && (
          <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-[11px] shadow">
            <div className="font-bold text-slate-900">{hovered.name}</div>
            <div className="text-slate-600">{hovered.district || hovered.category} · Click map to filter district</div>
          </div>
        )}

        
      <style>{`
        @keyframes sarjomRiverFlow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -72; }
        }
        .sarjom-river-stream {
          animation-name: sarjomRiverFlow;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
        <svg
          viewBox="0 0 540 540"
          className="h-auto w-full cursor-grab select-none touch-none active:cursor-grabbing"
          onWheel={(e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.25 : -0.25;
            setZoom((prev) => {
              const next = Math.max(1, Math.min(3.5, +(prev + delta).toFixed(2)));
              setPan((p0) => clampPan(p0.x, p0.y, next));
              return next;
            });
          }}
          onPointerDown={(e) => {
            dragRef.current = {
              active: true,
              moved: false,
              startX: e.clientX,
              startY: e.clientY,
              origX: pan.x,
              origY: pan.y,
            };
          }}
          onPointerMove={(e) => {
            const d = dragRef.current;
            if (!d.active) return;
            const dx = e.clientX - d.startX;
            const dy = e.clientY - d.startY;
            if (Math.abs(dx) > 4 || Math.abs(dy) > 4) d.moved = true;
            const scaleFactor = 540 / Math.max(1, e.currentTarget.clientWidth || 540);
            setPan(clampPan(d.origX + dx * scaleFactor, d.origY + dy * scaleFactor, zoom));
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
          onPointerLeave={() => {
            dragRef.current.active = false;
          }}
        >
          <defs>
            <marker
              id="odisha-flow-arrow"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7" />
            </marker>
            {riverFlows.map((r) => (
              r.d ? <path key={r.id} id={r.id} d={r.d} fill="none" /> : null
            ))}
          </defs>
          <g data-layer="odisha-viewport" transform={`translate(${round2(270 + pan.x)}, ${round2(270 + pan.y)}) scale(${zoom}) translate(-270, -270)`}>
{featurePaths.map((f) => {
            const isActiveDist =
              activeDistrict &&
              f.name.toLowerCase().includes(activeDistrict.toLowerCase());
            return (
              <path
                key={f.id}
                d={f.d}
                fill={isActiveDist ? "#fde68a" : "#f7f3df"}
                stroke={isActiveDist ? "#b45309" : "#475569"}
                strokeWidth={isActiveDist ? "1.8" : "0.9"}
                strokeLinejoin="round"
                className="cursor-pointer transition-colors hover:fill-[#fef3c7]"
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragRef.current.moved || !f.name) return;
                  const next = isActiveDist ? null : f.name;
                  onDistrictSelect?.(next);
                }}
              />
            );
          })}

          
          {showDistrictLabels && (
            <g data-layer="odisha-district-labels" className="pointer-events-none">
              {featurePaths.map((f) => {
                if (!f.name || (!f.cx && !f.cy)) return null;
                const isActiveDist =
                  Boolean(activeDistrict) &&
                  f.name.toLowerCase().includes(String(activeDistrict).toLowerCase());
                const showThis = isActiveDist || zoom >= 1.15 || activeCategory !== "all";
                if (!showThis) return null;
                return (
                  <text
                    key={`lbl-${f.id}`}
                    x={f.cx}
                    y={f.cy}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={isActiveDist ? "8.5" : "6.8"}
                    fontWeight={isActiveDist ? "800" : "600"}
                    letterSpacing="0.4"
                    fill={isActiveDist ? "#78350f" : "#475569"}
                    fillOpacity={isActiveDist ? 0.96 : 0.72}
                    stroke="#f7f3df"
                    strokeWidth="2.2"
                    paintOrder="stroke"
                    strokeLinejoin="round"
                  >
                    {f.name.toUpperCase()}
                  </text>
                );
              })}
            </g>
          )}

          {showFlow &&
            riverFlows.map((r, rIdx) => {
              const dur = flowSpeed === "slow" ? "6.5s" : flowSpeed === "fast" ? "2.1s" : "3.8s";
              const beginOffset = `-${((rIdx * 0.7) % 3.5).toFixed(1)}s`;
              return (
                <g key={r.name}>
                  {/* Base river bed */}
                  <path
                    d={r.d}
                    fill="none"
                    stroke="#7dd3fc"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  {/* Animated flowing water stream */}
                  <path
                    d={r.d}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2.1"
                    strokeDasharray="10 14"
                    strokeLinecap="round"
                    markerEnd="url(#odisha-flow-arrow)"
                    className="sarjom-river-stream"
                    style={{ animationDuration: dur, animationDelay: beginOffset }}
                  />
                  {/* Path-locked water droplets moving downstream */}
                  {r.d && (
                    <>
                      <circle r="2.2" fill="#e0f2fe" stroke="#0369a1" strokeWidth="0.8">
                        <animateMotion
                          path={r.d || "M0,0 L1,0"}
                          dur={dur}
                          begin={beginOffset}
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="1.8" fill="#ffffff" opacity="0.9">
                        <animateMotion
                          path={r.d || "M0,0 L1,0"}
                          dur={dur}
                          begin={`-${(((rIdx * 0.7) + 1.4) % 3.5).toFixed(1)}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                    </>
                  )}
                  {showLabels && r.d && (
                    <text
                      fontSize="8.2"
                      fontWeight="700"
                      letterSpacing="0.8"
                      fill="#0369a1"
                      stroke="#ffffff"
                      strokeWidth="2.4"
                      paintOrder="stroke"
                      strokeLinejoin="round"
                    >
                      <textPath
                        href={`#${r.id}`}
                        startOffset="52%"
                        textAnchor="middle"
                      >
                        {r.name}
                      </textPath>
                    </text>
                  )}
                </g>
              );
            })}

          {pins.map(({ item, idx, x, y, lx, ly }) => {
            const active = item.id === selectedId;
            const isHover = item.id === hoveredId;
            const mastered = masteredIds?.has(item.id);
            const fill = getColor ? getColor(item.category) : "#0284c7";
            const anchor = lx < x ? "end" : "start";

            return (
              <g
                key={item.id}
                onClick={() => { if (!dragRef.current.moved) onSelect(item); }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer"
              >
                {(active || isHover) && (
                  <circle cx={x} cy={y} r={13} fill={fill} fillOpacity="0.22" />
                )}
                <g transform={`translate(${x},${y})`}>
                  <g transform={`scale(${active || isHover ? 1.12 : isAllMode ? 0.82 : 0.96})`}><MapSymbolGlyph kind={String(item.category)} fill={fill} active={active} /></g>
                  {mastered && (
                    <circle cx="7" cy="-7" r="3" fill="#16a34a" stroke="#ffffff" strokeWidth="1" />
                  )}
                </g>
                {(() => {
                  const showThis =
                    showLabels &&
                    (active || isHover || zoom >= 1.55 || !isAllMode);
                  if (!showThis) return null;
                  const normName = item.name.toLowerCase();
                  const isRiverTrackLabel =
                    showFlow &&
                    ODISHA_RIVER_TRACKS.some((r) => normName.includes(r.name.toLowerCase()));
                  if (isRiverTrackLabel && !active && !isHover) return null;
                  const txt = blindQuiz ? `#${idx + 1}` : item.name.split(" ")[0];
                  return (
                    <text
                      x={lx}
                      y={ly}
                      textAnchor={anchor}
                      fontSize={active || isHover ? "9.5" : "8.2"}
                      fontWeight={active || isHover ? "800" : "600"}
                      fill="#0f172a"
                      stroke="#ffffff"
                      strokeWidth="2.6"
                      paintOrder="stroke"
                      strokeLinejoin="round"
                    >
                      {txt}
                    </text>
                  );
                })()}
              </g>
            );
          })}
          </g>
        </svg>
      </div>
      <AtlasLegendToggle categories={items.map((i) => String(i.category))} getColor={(c) => getColor ? getColor(c as never) : "#0284c7"} />
    </div>
  );
}