"use client";

import React, { useEffect, useState } from "react";
import { DEFAULT_SITE_DESIGN, THEME_PRESETS, type SiteDesignConfig } from "@/lib/siteDesign";

export default function ThemeEditorPage() {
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

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/site-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ design, note: `Theme Colors Updated (${design.theme.presetName})` }),
      });
      const data = await res.json();
      if (data.success) setMsg("Brand colors & radius published to live website!");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Design Tokens</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Colors & Theme</h1>
        <p className="mt-1 text-sm text-slate-600">Customize global brand palette and surface styling across all public pages.</p>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          {msg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        <div>
          <p className="text-xs font-bold text-slate-700">Quick Presets</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.entries(THEME_PRESETS).map(([name, t]) => (
              <button
                key={name}
                type="button"
                onClick={() => setDesign((prev) => ({ ...prev, theme: t }))}
                className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold hover:bg-slate-50"
              >
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: t.primary }} />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-slate-700">Primary Brand Color</label>
            <div className="mt-1 flex items-center gap-2">
              <input
                type="color"
                value={design.theme.primary}
                onChange={(e) =>
                  setDesign((p) => ({ ...p, theme: { ...p.theme, presetName: "Custom", primary: e.target.value } }))
                }
                className="h-10 w-14 cursor-pointer rounded border border-slate-300"
              />
              <input
                type="text"
                value={design.theme.primary}
                onChange={(e) =>
                  setDesign((p) => ({ ...p, theme: { ...p.theme, presetName: "Custom", primary: e.target.value } }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Primary Dark / Hover</label>
            <div className="mt-1 flex items-center gap-2">
              <input
                type="color"
                value={design.theme.primaryDark}
                onChange={(e) =>
                  setDesign((p) => ({ ...p, theme: { ...p.theme, presetName: "Custom", primaryDark: e.target.value } }))
                }
                className="h-10 w-14 cursor-pointer rounded border border-slate-300"
              />
              <input
                type="text"
                value={design.theme.primaryDark}
                onChange={(e) =>
                  setDesign((p) => ({ ...p, theme: { ...p.theme, presetName: "Custom", primaryDark: e.target.value } }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Card Corner Radius</label>
            <select
              value={design.theme.cardRadius}
              onChange={(e) => setDesign((p) => ({ ...p, theme: { ...p.theme, cardRadius: e.target.value } }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="6px">Sharp (6px)</option>
              <option value="12px">Balanced (12px)</option>
              <option value="16px">Modern Rounded (16px)</option>
              <option value="24px">Soft Pill Cards (24px)</option>
            </select>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 p-4" style={{ backgroundColor: design.theme.bg }}>
          <p className="text-xs font-bold text-slate-500">LIVE TOKEN PREVIEW</p>
          <div
            className="mt-2 border border-slate-200 p-4 shadow-sm"
            style={{ backgroundColor: design.theme.surface, borderRadius: design.theme.cardRadius }}
          >
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: design.theme.primary }}
            >
              Primary Button Sample
            </span>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731]"
          >
            {saving ? "Publishing..." : "Publish Theme Live"}
          </button>
        </div>
      </form>
    </div>
  );
}