"use client";

import React, { useEffect, useState } from "react";
import { DEFAULT_SITE_DESIGN, type SiteDesignConfig } from "@/lib/siteDesign";

export default function SectionsEditorPage() {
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

  async function handleSave() {
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/site-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ design, note: "Updated Homepage Sections Visibility" }),
      });
      const data = await res.json();
      if (data.success) setMsg("Homepage section layout saved and published!");
    } finally {
      setSaving(false);
    }
  }

  const toggles: Array<{ key: "showNoticeTicker" | "showQuickSearch" | "showExamCatalog" | "showPreparationTools"; label: string; desc: string }> = [
    { key: "showNoticeTicker", label: "Live Official Exam Ticker", desc: "Scrolling latest OPSC, OSSC, and UPSC notifications strip." },
    { key: "showQuickSearch", label: "Instant Exam & PYQ Search Bar", desc: "Hero search box for instant topic and question lookup." },
    { key: "showExamCatalog", label: "Featured Exam Cards Grid", desc: "Directory of Odisha and Central Government exam portals." },
    { key: "showPreparationTools", label: "Preparation & CBT Tools Showcase", desc: "Practice modules, weightage cards, and revision queue." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Layout Control</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Sections & Cards</h1>
        <p className="mt-1 text-sm text-slate-600">Enable or hide homepage blocks cleanly without editing React templates.</p>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          {msg}
        </div>
      )}

      <div className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        <div className="divide-y divide-slate-200">
          {toggles.map((item) => (
            <label key={item.key} className="flex cursor-pointer items-center justify-between gap-4 py-4">
              <div>
                <p className="text-sm font-bold text-slate-900">{item.label}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={Boolean(design.sections[item.key])}
                onChange={(e) =>
                  setDesign((p) => ({ ...p, sections: { ...p.sections, [item.key]: e.target.checked } }))
                }
                className="h-5 w-5 rounded border-slate-300"
              />
            </label>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731]"
          >
            {saving ? "Saving..." : "Save Layout Configuration"}
          </button>
        </div>
      </div>
    </div>
  );
}