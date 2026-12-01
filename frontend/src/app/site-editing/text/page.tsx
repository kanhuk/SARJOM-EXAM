"use client";

import React, { useEffect, useState } from "react";
import { DEFAULT_SITE_DESIGN, type SiteDesignConfig } from "@/lib/siteDesign";

export default function TextEditorPage() {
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
        body: JSON.stringify({ design, note: "Updated Text & Announcement Banner" }),
      });
      const data = await res.json();
      if (data.success) setMsg("Website text & live banner published!");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Copy & Alerts</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Text & Headings</h1>
        <p className="mt-1 text-sm text-slate-600">Edit live top announcement bar, brand tagline, and footer messaging.</p>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          {msg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-5 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-slate-800">
          <input
            type="checkbox"
            checked={design.text.announcementEnabled}
            onChange={(e) => setDesign((p) => ({ ...p, text: { ...p.text, announcementEnabled: e.target.checked } }))}
            className="h-4 w-4 rounded border-slate-300"
          />
          <span>Show Live Top Announcement Banner across Website</span>
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700">Announcement Banner Text</label>
            <input
              type="text"
              value={design.text.announcementText}
              onChange={(e) => setDesign((p) => ({ ...p, text: { ...p.text, announcementText: e.target.value } }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Banner Target Link</label>
            <input
              type="text"
              value={design.text.announcementLink}
              onChange={(e) => setDesign((p) => ({ ...p, text: { ...p.text, announcementLink: e.target.value } }))}
              placeholder="/pyq or /mock-test"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">Brand Tagline</label>
          <input
            type="text"
            value={design.text.brandTagline}
            onChange={(e) => setDesign((p) => ({ ...p, text: { ...p.text, brandTagline: e.target.value } }))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">Footer Note</label>
          <input
            type="text"
            value={design.text.footerNote}
            onChange={(e) => setDesign((p) => ({ ...p, text: { ...p.text, footerNote: e.target.value } }))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731]"
          >
            {saving ? "Publishing..." : "Publish Text Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}