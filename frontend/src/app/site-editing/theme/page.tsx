"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw, CheckCircle2 } from "lucide-react";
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

  async function publishDesign(nextDesign: SiteDesignConfig, note: string) {
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/site-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ design: nextDesign, note }),
      });
      const data = await res.json();
      if (data.success) {
        setDesign(nextDesign);
        try {
          window.localStorage.removeItem("sarjom-cache:site-design-public");
        } catch {
          // ignore storage errors
        }
        setMsg(`Published "${nextDesign.theme.presetName}" to live website!`);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    await publishDesign(design, `Theme Colors Updated (${design.theme.presetName})`);
  }

  async function handleRestoreDefault() {
    const defaultTheme = THEME_PRESETS["Default Theme"] || DEFAULT_SITE_DESIGN.theme;
    const restored: SiteDesignConfig = {
      ...design,
      theme: { ...defaultTheme, presetName: "Default Theme" },
    };
    await publishDesign(restored, "Restored Official Default Theme");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Design Tokens</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Colors &amp; Theme</h1>
          <p className="mt-1 text-sm text-slate-600">
            Customize global brand palette and surface styling across all public pages, or restore the locked Default Theme anytime.
          </p>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handleRestoreDefault}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restore &amp; Publish Default Theme
        </button>
      </div>

      {msg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{msg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        <div>
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-slate-700">Theme Presets</p>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              Active: {design.theme.presetName}
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {Object.entries(THEME_PRESETS).map(([name, t]) => {
              const isSelected = design.theme.presetName === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setDesign((prev) => ({ ...prev, theme: t }))}
                  className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold transition ${
                    isSelected
                      ? "border-emerald-700 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-600/20"
                      : "border-slate-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: t.primary }} />
                  <span>{name}</span>
                  {name === "Default Theme" && (
                    <span className="rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      OFFICIAL
                    </span>
                  )}
                </button>
              );
            })}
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

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731] disabled:opacity-60"
          >
            {saving ? "Publishing..." : "Publish Theme Live"}
          </button>
        </div>
      </form>
    </div>
  );
}