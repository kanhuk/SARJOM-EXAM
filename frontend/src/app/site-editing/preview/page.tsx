"use client";

import React, { useState } from "react";

export default function ResponsivePreviewPage() {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [route, setRoute] = useState("/");

  const widthClass =
    viewport === "mobile" ? "w-[390px]" : viewport === "tablet" ? "w-[768px]" : "w-full";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Multi-Device Inspector</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Responsive Preview</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700"
          >
            <option value="/">Homepage (/)</option>
            <option value="/pyq">PYQ Practice (/pyq)</option>
            <option value="/mock-test">CBT Mock Tests (/mock-test)</option>
            <option value="/syllabus">Syllabus (/syllabus)</option>
          </select>
          {(["mobile", "tablet", "desktop"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewport(mode)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold capitalize ${
                viewport === mode
                  ? "bg-[#176b3c] text-white"
                  : "border border-slate-300 bg-white text-slate-700"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center overflow-x-auto rounded-2xl border border-[#dce8dd] bg-slate-200/70 p-4">
        <iframe
          key={`${route}-${viewport}`}
          src={route}
          title="Live Website Responsive Preview"
          className={`h-[720px] rounded-xl border border-slate-300 bg-white shadow-lg transition-all duration-200 ${widthClass}`}
        />
      </div>
    </div>
  );
}