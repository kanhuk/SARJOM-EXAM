"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { DEFAULT_SITE_DESIGN, THEME_PRESETS, type SiteDesignConfig } from "@/lib/siteDesign";

const tools = [
  {
    title: "Text & Headings",
    description: "Edit live top announcement ticker, tagline, and footer messaging.",
    href: "/site-editing/text",
    icon: "T",
    tag: "Copy & Alerts",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "Colors & Theme",
    description: "Switch brand colors, presets, surfaces, and card corner radius.",
    href: "/site-editing/theme",
    icon: "◐",
    tag: "Design Tokens",
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Sections & Cards",
    description: "Toggle homepage blocks on or off without touching code.",
    href: "/site-editing/sections",
    icon: "▤",
    tag: "Layout Control",
    accent: "from-sky-500 to-cyan-600",
  },
  {
    title: "Navigation & Buttons",
    description: "Customize primary CTA button labels and quick navigation links.",
    href: "/site-editing/navigation",
    icon: "↗",
    tag: "Wayfinding",
    accent: "from-amber-500 to-orange-600",
  },
  {
    title: "Responsive Preview",
    description: "Test live website across Mobile, Tablet, and Desktop viewports.",
    href: "/site-editing/preview",
    icon: "▣",
    tag: "Multi-Device",
    accent: "from-teal-600 to-emerald-700",
  },
  {
    title: "Version History",
    description: "Restore any previous published design snapshot in one click.",
    href: "/site-editing/history",
    icon: "↺",
    tag: "Rollback",
    accent: "from-slate-600 to-slate-800",
  },
];

export default function SiteEditingPage() {
  const [design, setDesign] = useState<SiteDesignConfig>(DEFAULT_SITE_DESIGN);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    void fetch("/api/admin/site-design", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.design) setDesign(d.design);
      });
  }, []);

  async function applyQuickPreset(presetName: string) {
    const preset = THEME_PRESETS[presetName];
    if (!preset) return;
    setSaving(true);
    setMsg("");
    const next = { ...design, theme: preset };
    try {
      const res = await fetch("/api/admin/site-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ design: next, note: `Applied Preset: ${presetName}` }),
      });
      const data = await res.json();
      if (data.success) {
        setDesign(next);
        setMsg(`Theme preset "${presetName}" published live!`);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="mx-auto max-w-3xl pt-2 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe3d4] bg-[#eaf5ed] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[.18em] text-[#16804a]">
          Pro Visual Studio
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-[#142b20] sm:text-4xl lg:text-5xl">
          Site Editing
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Control colors, typography tokens, live announcement banners, sections, and version snapshots directly from one studio.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/site-editing/studio"
            className="inline-flex items-center gap-2 rounded-xl bg-[#176b3c] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#135731] sm:text-sm"
          >
            <span>Launch Live Visual Studio</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <Link
            href="/site-editing/theme"
            className="inline-flex items-center gap-2 rounded-xl border border-[#cfe0d2] bg-white px-5 py-2.5 text-xs font-bold text-[#176b3c] shadow-xs transition hover:bg-[#f2f9f4] sm:text-sm"
          >
            <span>Customize Palette</span>
          </Link>
        </div>
      </section>

      {msg && (
        <div className="mx-auto max-w-4xl rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-3.5 text-center text-sm font-semibold text-emerald-900 shadow-xs">
          {msg}
        </div>
      )}

      <section className="rounded-3xl border border-[#dce8dd] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <p className="text-base font-extrabold text-[#193326]">1-Click Brand Theme Switcher</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Active Theme: <strong className="text-[#176b3c]">{design.theme.presetName}</strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {Object.entries(THEME_PRESETS).map(([name, t]) => {
              const isActive = design.theme.presetName.toLowerCase().includes(name.toLowerCase());
              return (
                <button
                  key={name}
                  type="button"
                  disabled={saving}
                  onClick={() => void applyQuickPreset(name)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                    isActive
                      ? "border-[#176b3c] bg-[#eaf5ed] text-[#142b20] shadow-xs"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white"
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-full ring-2 ring-white shadow-xs" style={{ backgroundColor: t.primary }} />
                  <span>{name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e0e9e1] bg-gradient-to-b from-white to-[#f9fcf9] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9ec8a7] hover:shadow-md"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tool.accent} opacity-75 transition-opacity group-hover:opacity-100`} />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf5ed] text-base font-extrabold text-[#176b3c] ring-1 ring-[#d3e8d8] transition group-hover:bg-[#176b3c] group-hover:text-white">
                    {tool.icon}
                  </span>
                  <span className="rounded-full border border-[#d6e8da] bg-[#f1f9f3] px-3 py-1 text-[11px] font-bold text-[#176b3c]">
                    {tool.tag}
                  </span>
                </div>
                <h2 className="mt-5 text-base font-extrabold text-[#193326] group-hover:text-[#176b3c]">
                  {tool.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{tool.description}</p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs font-extrabold uppercase tracking-wider text-[#176b3c]">
                <span>Configure Module</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}