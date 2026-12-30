"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { OdishaEntry } from "@/data/odishaAtlasData";

interface GeoFeature {
  geometry?: {
    type: "Polygon" | "MultiPolygon";
    coordinates: unknown;
  };
}

interface GeoCollection {
  features?: GeoFeature[];
}

const PIN_COORDS: Record<string, [number, number]> = {
  chilika: [85.35, 19.72],
  bhitarkanika: [86.88, 20.72],
  gahirmatha: [87.05, 20.62],
  similipal: [86.35, 21.92],
  satkosia: [84.95, 20.62],
  hirakud: [83.87, 21.57],
  ansupa: [85.6, 20.46],
  tampara: [85.0, 19.35],
  konark: [86.09, 19.88],
  "puri-jagannath": [85.83, 19.81],
  lingaraj: [85.83, 20.23],
  "dhauli-udayagiri": [85.84, 20.19],
  "sukinda-keonjhar": [85.95, 21.05],
  paradip: [86.61, 20.26],
  "chandaka-debrigarh": [85.76, 20.36],
};

const BOUNDS = { minLon: 81.35, maxLon: 87.55, minLat: 17.75, maxLat: 22.6 };
const W = 560;
const H = 520;

function project(lon: number, lat: number): [number, number] {
  const x = ((lon - BOUNDS.minLon) / (BOUNDS.maxLon - BOUNDS.minLon)) * (W - 60) + 30;
  const y = H - (((lat - BOUNDS.minLat) / (BOUNDS.maxLat - BOUNDS.minLat)) * (H - 60) + 30);
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function ringToPath(ring: Array<[number, number]>): string {
  return ring
    .map(([lon, lat], idx) => {
      const [x, y] = project(lon, lat);
      return `${idx === 0 ? "M" : "L"}${x} ${y}`;
    })
    .join(" ") + " Z";
}

function geometryToPaths(geom: GeoFeature["geometry"]): string[] {
  if (!geom) return [];
  if (geom.type === "Polygon") {
    const rings = geom.coordinates as Array<Array<[number, number]>>;
    return rings.map(ringToPath);
  }
  if (geom.type === "MultiPolygon") {
    const polys = geom.coordinates as Array<Array<Array<[number, number]>>>;
    return polys.flatMap((poly) => poly.map(ringToPath));
  }
  return [];
}

interface Props {
  items: OdishaEntry[];
  selectedId: string;
  onSelect: (item: OdishaEntry) => void;
  getColor: (category: OdishaEntry["category"]) => string;
}

export default function OdishaGeoMap({ items, selectedId, onSelect, getColor }: Props) {
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/lab-media/odisha.geojson")
      .then((r) => (r.ok ? r.json() : null))
      .then((json: GeoCollection | null) => {
        if (!active || !json?.features) return;
        const dList = json.features.flatMap((f) => geometryToPaths(f.geometry));
        if (dList.length > 0) setPaths(dList);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const riverPaths = useMemo(() => {
    const mahanadi = [
      project(82.0, 20.35),
      project(83.87, 21.57),
      project(84.95, 20.62),
      project(85.83, 20.46),
      project(86.61, 20.26),
    ];
    return `M ${mahanadi.map((p) => p.join(",")).join(" L ")}`;
  }, []);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mx-auto h-auto w-full max-w-[560px] select-none"
      role="img"
      aria-label="Accurate Odisha GeoJSON Atlas Map"
    >
      <defs>
        <pattern id="odishaGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="0.5" strokeOpacity="0.45" />
        </pattern>
      </defs>
      <rect width={W} height={H} rx="16" fill="url(#odishaGrid)" />

      {paths.length > 0 ? (
        paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="#e2e8f0"
            stroke="#334155"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ))
      ) : (
        <path
          d="M150 130 L280 96 L395 148 L455 235 L425 320 L355 415 L265 445 L195 385 L125 310 L110 215 Z"
          fill="#e2e8f0"
          stroke="#475569"
          strokeWidth="2"
        />
      )}

      <path
        d={riverPaths}
        fill="none"
        stroke="#0284c7"
        strokeWidth="2.4"
        strokeDasharray="6 4"
        opacity="0.75"
      />

      <text x="438" y="458" fontSize="12" fontWeight="700" fill="#0369a1">
        Bay of Bengal
      </text>

      {items.map((pin) => {
        const coord = PIN_COORDS[pin.id];
        const [x, y] = coord ? project(coord[0], coord[1]) : [pin.x, pin.y];
        const active = pin.id === selectedId;
        const fill = getColor(pin.category);

        return (
          <g key={pin.id} className="cursor-pointer" onClick={() => onSelect(pin)}>
            {active && <circle cx={x} cy={y} r="15" fill={fill} fillOpacity="0.24" />}
            <circle
              cx={x}
              cy={y}
              r={active ? 8.5 : 6.2}
              fill={fill}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={x + 10}
              y={y + 4}
              fontSize={active ? "11.5" : "9.8"}
              fontWeight={active ? "700" : "500"}
              fill="#0f172a"
            >
              {pin.name.split(" ")[0]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}