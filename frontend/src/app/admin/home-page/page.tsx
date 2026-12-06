"use client";

import React, { useEffect, useState } from "react";

type PriorityLink = { label: string; href: string };

type HomeConfigState = {
  announcementEnabled: boolean;
  announcementBadge: string;
  announcementText: string;
  announcementLink: string;
  featuredExamTag: string;
  heroKicker: string;
  heroSubtitle: string;
  primaryCtaLabel: string;
  primaryCtaLink: string;
  priorityLinks: PriorityLink[];
  showNoticeTicker: boolean;
  showPriorityStrip: boolean;
  showTrustCounters: boolean;
};

const INITIAL_CONFIG: HomeConfigState = {
  announcementEnabled: false,
  announcementBadge: "LIVE",
  announcementText: "OPSC ASO & Odisha Police SI Verified PYQ & CBT Mock Series Now Live!",
  announcementLink: "/pyq",
  featuredExamTag: "Odisha Police SI & OPSC ASO",
  heroKicker: "UPSC, OPSC OAS, Defence, SSC, Banking, Railway & CUET PG",
  heroSubtitle:
    "Complete official syllabus, authentic previous year question papers, and full-length mock tests with timely exam alerts—built for serious aspirants.",
  primaryCtaLabel: "Start PYQ Practice",
  primaryCtaLink: "/pyq",
  priorityLinks: [
    { label: "OSSC CGL Specialist Blueprint", href: "/exams/details?id=ossc-cgl-specialist" },
    { label: "UGC NET Dec 2026 PYQs", href: "/pyq?exam=UGC+NET" },
    { label: "OPSC ASO Syllabus", href: "/syllabus/opsc-ag-aso" },
  ],
  showNoticeTicker: false,
  showPriorityStrip: true,
  showTrustCounters: true,
};

const PRESETS = [
  {
    name: "OPSC ASO Focus",
    badge: "VERIFIED PYQS",
    text: "OPSC ASO (2019 & 2022) + OPSC AG ASO 2025 Solved Papers with 4-Option Explanations Live!",
    link: "/pyq?exam=OPSC+ASO",
    spotlight: "OPSC ASO & AG ASO",
  },
  {
    name: "Odisha Police SI",
    badge: "MOCK + PYQ",
    text: "Odisha Police SI Paper I & Paper II Full PYQ Archive & CBT Mock Tests Open Now!",
    link: "/pyq?exam=Odisha+Police+SI",
    spotlight: "Odisha Police Sub-Inspector",
  },
  {
    name: "Exam Alert Mode",
    badge: "NEW NOTICE",
    text: "Latest Odisha & All-India Govt Exam Calendars, Admit Cards & Official Syllabi Updated!",
    link: "/updates",
    spotlight: "2026 Recruitment Cycle",
  },
];

export default function HomePageAdmin() {
  const [config, setConfig] = useState<HomeConfigState>(INITIAL_CONFIG);
  const [activeTab, setActiveTab] = useState<"banner" | "hero" | "sections">("banner");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    void fetch("/api/admin/site-config", { cache: "no-store", credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.config) {
          setConfig((prev) => ({ ...prev, ...d.config }));
        }
      })
      .catch(() => {});
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/site-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (data.success) {
        setMsg({ ok: true, text: "Homepage settings saved and synced live to sarjomexam.in!" });
      } else {
        setMsg({ ok: false, text: data.error || "Save failed." });
      }
    } finally {
      setSaving(false);
    }
  }

  function updatePriorityLink(idx: number, field: keyof PriorityLink, value: string) {
    const next = [...config.priorityLinks];
    next[idx] = { ...next[idx], [field]: value };
    setConfig({ ...config, priorityLinks: next });
  }

  return (
    <div className="space-y-6">
      {/* Centered Header + Left-to-Right Feature Tabs */}
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Home Page Management</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Control pinned announcement banners, hero copy, priority exam chips, and homepage sections live.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          {(
            [
              { id: "banner", label: "Banner & Spotlight" },
              { id: "hero", label: "Hero Copy & Priority Links" },
              { id: "sections", label: "Homepage Section Controls" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                activeTab === t.id
                  ? "bg-[#176b3c] text-white shadow-xs"
                  : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {msg && (
        <div
          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold ${
            msg.ok ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
        >
          <span>{msg.text}</span>
          <button type="button" onClick={() => setMsg(null)} className="text-xs font-bold opacity-70 hover:opacity-100">
            ✕
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: CONTROLS FORM (7 COLS) */}
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-2xl border border-[#dce8dd] bg-white p-5 shadow-xs sm:p-6 lg:col-span-7"
        >
          {activeTab === "banner" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={config.announcementEnabled}
                    onChange={(e) => setConfig({ ...config, announcementEnabled: e.target.checked })}
                    className="h-4 w-4 accent-[#176b3c]"
                  />
                  <span>Show Pinned Top Announcement Strip on Homepage</span>
                </label>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                    config.announcementEnabled ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {config.announcementEnabled ? "ACTIVE" : "HIDDEN"}
                </span>
              </div>

              <div className="space-y-2">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Quick 1-Click Presets
                </span>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() =>
                        setConfig({
                          ...config,
                          announcementEnabled: true,
                          announcementBadge: p.badge,
                          announcementText: p.text,
                          announcementLink: p.link,
                          featuredExamTag: p.spotlight,
                        })
                      }
                      className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 text-xs font-bold text-[#176b3c] hover:bg-emerald-100"
                    >
                      ⚡ {p.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Badge Tag</label>
                  <input
                    type="text"
                    value={config.announcementBadge}
                    onChange={(e) => setConfig({ ...config, announcementBadge: e.target.value })}
                    placeholder="LIVE / NEW / ALERT"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold uppercase"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700">Click Destination URL</label>
                  <input
                    type="text"
                    value={config.announcementLink}
                    onChange={(e) => setConfig({ ...config, announcementLink: e.target.value })}
                    placeholder="/pyq or /updates"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Announcement Banner Text</label>
                <input
                  type="text"
                  value={config.announcementText}
                  onChange={(e) => setConfig({ ...config, announcementText: e.target.value })}
                  placeholder="e.g. OPSC ASO 2026 Verified PYQs & Full CBT Mock Tests Live!"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Primary Featured Exam Spotlight</label>
                <input
                  type="text"
                  value={config.featuredExamTag}
                  onChange={(e) => setConfig({ ...config, featuredExamTag: e.target.value })}
                  placeholder="e.g. Odisha Police SI & OPSC ASO"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          {activeTab === "hero" && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700">Hero Top Kicker Line</label>
                <input
                  type="text"
                  value={config.heroKicker}
                  onChange={(e) => setConfig({ ...config, heroKicker: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Hero Description Subtitle</label>
                <textarea
                  rows={3}
                  value={config.heroSubtitle}
                  onChange={(e) => setConfig({ ...config, heroSubtitle: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Primary CTA Button Text</label>
                  <input
                    type="text"
                    value={config.primaryCtaLabel}
                    onChange={(e) => setConfig({ ...config, primaryCtaLabel: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">Primary CTA Link</label>
                  <input
                    type="text"
                    value={config.primaryCtaLink}
                    onChange={(e) => setConfig({ ...config, primaryCtaLink: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Priority Focus Exam Pills (Hero Bar)</span>
                  {config.priorityLinks.length < 4 && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfig({
                          ...config,
                          priorityLinks: [...config.priorityLinks, { label: "New Exam Guide", href: "/exams" }],
                        })
                      }
                      className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#176b3c]"
                    >
                      + Add Pill
                    </button>
                  )}
                </div>
                {config.priorityLinks.map((item, idx) => (
                  <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => updatePriorityLink(idx, "label", e.target.value)}
                      placeholder="Pill Label"
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={item.href}
                      onChange={(e) => updatePriorityLink(idx, "href", e.target.value)}
                      placeholder="/pyq?exam=..."
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setConfig({
                          ...config,
                          priorityLinks: config.priorityLinks.filter((_, i) => i !== idx),
                        })
                      }
                      className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "sections" && (
            <div className="space-y-3">
              {[
                {
                  key: "showNoticeTicker" as const,
                  title: "Live Exam Notification Marquee Strip",
                  desc: "Scrolling latest notifications, admit cards, and exam schedules at the top of homepage.",
                },
                {
                  key: "showPriorityStrip" as const,
                  title: "Priority Focus Exam Quick-Links Row",
                  desc: "Highlighted focus chips directly below the main search bar.",
                },
                {
                  key: "showTrustCounters" as const,
                  title: "4-Column Platform Highlights Counter Bar",
                  desc: "Displays 8+ Exam Streams, 2026 Syllabus, Shift-Wise PYQs, and Real Exam Timer badges.",
                },
              ].map((sec) => (
                <label
                  key={sec.key}
                  className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 hover:border-emerald-300"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{sec.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{sec.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(config[sec.key])}
                    onChange={(e) => setConfig({ ...config, [sec.key]: e.target.checked })}
                    className="mt-1 h-4 w-4 accent-[#176b3c]"
                  />
                </label>
              ))}
            </div>
          )}

          <div className="flex items-center justify-end border-t border-slate-100 pt-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#135731] disabled:opacity-50"
            >
              {saving ? "Publishing Live..." : "Save & Publish Homepage"}
            </button>
          </div>
        </form>

        {/* RIGHT: LIVE HOMEPAGE PREVIEW CARD (5 COLS) */}
        <div className="lg:col-span-5">
          <div className="sticky top-6 space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#176b3c]">
                Live Homepage Preview
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                Real-Time Sync
              </span>
            </div>

            {config.announcementEnabled && config.announcementText.trim() && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-[#edf8f1] px-3 py-2 text-xs">
                <span className="shrink-0 rounded bg-[#176b3c] px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                  {config.announcementBadge || "LIVE"}
                </span>
                <span className="font-semibold text-[#143323] line-clamp-2">{config.announcementText}</span>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-[#f8fbf8] p-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#176b3c]">
                {config.heroKicker}
              </p>
              <h3 className="mt-2 text-lg font-black text-[#142b20]">
                Target Your Exam, <span className="text-[#176b3c]">Structure Your Preparation</span>
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{config.heroSubtitle}</p>

              {config.featuredExamTag && (
                <div className="mt-2.5 inline-block rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 text-[11px] font-bold text-amber-900">
                  ★ Spotlight: {config.featuredExamTag}
                </div>
              )}

              <div className="mt-3.5 flex justify-center gap-2">
                <span className="rounded-lg bg-[#126b3d] px-3.5 py-1.5 text-xs font-bold text-white">
                  {config.primaryCtaLabel || "Start PYQ Practice"}
                </span>
                <span className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800">
                  Explore Syllabus
                </span>
              </div>

              {config.showPriorityStrip && config.priorityLinks.length > 0 && (
                <div className="mt-3.5 flex flex-wrap justify-center gap-1.5 border-t border-slate-200 pt-3">
                  {config.priorityLinks.map((p, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-900"
                    >
                      {p.label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                <span className="block font-bold text-slate-800">Ticker</span>
                <span className={config.showNoticeTicker ? "text-emerald-700 font-bold" : "text-slate-400"}>
                  {config.showNoticeTicker ? "Visible" : "Hidden"}
                </span>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                <span className="block font-bold text-slate-800">Priority Pills</span>
                <span className={config.showPriorityStrip ? "text-emerald-700 font-bold" : "text-slate-400"}>
                  {config.showPriorityStrip ? "Visible" : "Hidden"}
                </span>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                <span className="block font-bold text-slate-800">Counters</span>
                <span className={config.showTrustCounters ? "text-emerald-700 font-bold" : "text-slate-400"}>
                  {config.showTrustCounters ? "Visible" : "Hidden"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
