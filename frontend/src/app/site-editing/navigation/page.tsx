"use client";

import React, { useEffect, useState } from "react";
import { DEFAULT_SITE_DESIGN, type SiteDesignConfig } from "@/lib/siteDesign";

export default function NavigationEditorPage() {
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
        body: JSON.stringify({ design, note: "Updated Navigation & CTA Buttons" }),
      });
      const data = await res.json();
      if (data.success) setMsg("Navigation links & CTA settings published!");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Wayfinding & Actions</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Navigation & Buttons</h1>
        <p className="mt-1 text-sm text-slate-600">Configure primary CTA button label and destination routes.</p>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          {msg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-5 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-700">Primary CTA Button Label</label>
            <input
              type="text"
              value={design.navigation.ctaLabel}
              onChange={(e) => setDesign((p) => ({ ...p, navigation: { ...p.navigation, ctaLabel: e.target.value } }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Primary CTA Destination Path</label>
            <input
              type="text"
              value={design.navigation.ctaHref}
              onChange={(e) => setDesign((p) => ({ ...p, navigation: { ...p.navigation, ctaHref: e.target.value } }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731]"
          >
            {saving ? "Saving..." : "Save Navigation Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}