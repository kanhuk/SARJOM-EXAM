"use client";

import React, { useEffect, useState } from "react";

export default function HomePageAdmin() {
  const [announcementEnabled, setAnnouncementEnabled] = useState(true);
  const [announcementText, setAnnouncementText] = useState("");
  const [featuredExamTag, setFeaturedExamTag] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    void fetch("/api/admin/site-config", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.config) {
          setAnnouncementEnabled(Boolean(d.config.announcementEnabled));
          setAnnouncementText(d.config.announcementText || "");
          setFeaturedExamTag(d.config.featuredExamTag || "");
        }
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/site-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ announcementEnabled, announcementText, featuredExamTag }),
      });
      const data = await res.json();
      if (data.success) setMsg("Homepage settings saved and published live!");
      else setMsg(data.error || "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Presentation & Alerts</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Home Page Management</h1>
        <p className="mt-1 text-sm text-slate-600">
          Control top announcement banners and featured exam highlights directly without editing frontend code.
        </p>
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
            checked={announcementEnabled}
            onChange={(e) => setAnnouncementEnabled(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300"
          />
          <span>Enable Live Top Announcement Ticker</span>
        </label>

        <div>
          <label className="block text-xs font-bold text-slate-700">Announcement Banner Text</label>
          <input
            type="text"
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            placeholder="e.g. OPSC ASO 2026 Verified PYQs & Full CBT Mock Tests Live!"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">Primary Featured Exam Spotlight</label>
          <input
            type="text"
            value={featuredExamTag}
            onChange={(e) => setFeaturedExamTag(e.target.value)}
            placeholder="e.g. Odisha Police SI & OPSC ASO"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731]"
          >
            {saving ? "Saving..." : "Save & Publish Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}