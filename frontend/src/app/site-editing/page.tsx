"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

type ConfigMap = Record<string, unknown>;

type ActivityEntry = {
  id: string;
  section: string;
  summary: string;
  timestamp: string;
};

type SnapshotEntry = {
  id: string;
  createdAt: string;
  config: ConfigMap;
};

const DRAFT_KEY = "site-home-config-draft";
const LIVE_KEY = "site-home-config";
const SNAPSHOTS_KEY = "site-home-config-snapshots";
const ACTIVITY_KEY = "site-editing-activity";
const THEME_KEY = "site-theme-config";

const DEFAULT_CONFIG: ConfigMap = {
  announcementEnabled: false,
  announcementBadge: "LIVE",
  announcementText: "",
  announcementLink: "/pyq",
  featuredExamTag: "",
  heroKicker: "",
  heroSubtitle: "",
  primaryCtaLabel: "Start PYQ Practice",
  showNoticeTicker: true,
  showPriorityStrip: true,
  showStatsStrip: true,
};

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function formatValue(val: unknown): string {
  if (val === undefined || val === null || val === "") return "(empty)";
  if (typeof val === "boolean") return val ? "ON" : "OFF";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

export default function SiteEditingDashboardPage() {
  const [draftConfig, setDraftConfig] = useState<ConfigMap>(DEFAULT_CONFIG);
  const [liveConfig, setLiveConfig] = useState<ConfigMap>(DEFAULT_CONFIG);
  const [snapshots, setSnapshots] = useState<SnapshotEntry[]>([]);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [themePreset, setThemePreset] = useState<string>("Emerald Light");
  const [lastPublishedAt, setLastPublishedAt] = useState<string>("Not recorded");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [statusNotice, setStatusNotice] = useState<string>("");

  const appendActivity = useCallback((section: string, summary: string) => {
    setActivity((prev) => {
      const next: ActivityEntry[] = [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          section,
          summary,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
        ...prev,
      ].slice(0, 5);
      try {
        window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const loadState = useCallback(() => {
    try {
      const liveRaw = window.localStorage.getItem(LIVE_KEY);
      const draftRaw = window.localStorage.getItem(DRAFT_KEY);
      const parsedLive = safeParseJson<ConfigMap>(liveRaw, DEFAULT_CONFIG);
      const parsedDraft = safeParseJson<ConfigMap>(draftRaw, parsedLive);

      setLiveConfig({ ...DEFAULT_CONFIG, ...parsedLive });
      setDraftConfig({ ...DEFAULT_CONFIG, ...parsedDraft });

      const snaps = safeParseJson<SnapshotEntry[]>(
        window.localStorage.getItem(SNAPSHOTS_KEY),
        []
      );
      setSnapshots(Array.isArray(snaps) ? snaps : []);

      const logs = safeParseJson<ActivityEntry[]>(
        window.localStorage.getItem(ACTIVITY_KEY),
        []
      );
      setActivity(Array.isArray(logs) ? logs.slice(0, 5) : []);

      const themeObj = safeParseJson<ConfigMap>(
        window.localStorage.getItem(THEME_KEY),
        {}
      );
      if (typeof themeObj.preset === "string" && themeObj.preset.trim()) {
        setThemePreset(themeObj.preset);
      } else if (typeof themeObj.name === "string" && themeObj.name.trim()) {
        setThemePreset(themeObj.name);
      }

      fetch("/api/admin/site-config", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((res) => {
          if (!res) return;
          const apiLive = res.live || res.published || res.config;
          const apiDraft = res.draft || apiLive;
          if (apiLive && typeof apiLive === "object") {
            setLiveConfig((prev) => ({ ...prev, ...apiLive }));
          }
          if (apiDraft && typeof apiDraft === "object") {
            setDraftConfig((prev) => ({ ...prev, ...apiDraft }));
          }
        })
        .catch(() => null);
      const pubAt = window.localStorage.getItem("site-home-config-published-at");
      if (pubAt) setLastPublishedAt(pubAt);
    } catch {
      // ignore read errors
    }
  }, []);

  useEffect(() => {
    loadState();
  }, [loadState]);

  const diffs = useMemo(() => {
    const keys = Array.from(
      new Set([...Object.keys(liveConfig), ...Object.keys(draftConfig)])
    );
    return keys
      .filter((key) => JSON.stringify(liveConfig[key]) !== JSON.stringify(draftConfig[key]))
      .map((key) => ({
        key,
        before: formatValue(liveConfig[key]),
        after: formatValue(draftConfig[key]),
      }));
  }, [liveConfig, draftConfig]);

  const healthWarnings = useMemo(() => {
    const warnings: string[] = [];
    const ctaLink = String(draftConfig.announcementLink ?? "").trim();
    const spotlight = String(draftConfig.featuredExamTag ?? "").trim();
    const bannerText = String(draftConfig.announcementText ?? "").trim();
    const enabled = Boolean(draftConfig.announcementEnabled);

    if (enabled && !ctaLink) warnings.push("Announcement enabled but destination URL is empty.");
    if (enabled && !spotlight) warnings.push("Primary featured exam spotlight tag is missing.");
    if (bannerText.length > 120) warnings.push("Announcement banner text exceeds 120 characters.");
    return warnings;
  }, [draftConfig]);

  const persistDraft = (next: ConfigMap, label: string) => {
    setDraftConfig(next);
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    appendActivity("Quick Toggle", label);
    setStatusNotice(`Updated draft: ${label}`);
  };

  const handleSnapshot = () => {
    const entry: SnapshotEntry = {
      id: String(Date.now()),
      createdAt: new Date().toLocaleString(),
      config: draftConfig,
    };
    const next = [entry, ...snapshots].slice(0, 15);
    setSnapshots(next);
    try {
      window.localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    appendActivity("Snapshot", "Saved manual draft snapshot");
    setStatusNotice("Snapshot saved.");
  };

  const handleDiscardDraft = () => {
    const restored = { ...liveConfig };
    setDraftConfig(restored);
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(restored));
    } catch {
      // ignore
    }
    appendActivity("Draft", "Discarded unpublished changes");
    setStatusNotice("Draft discarded to match Live.");
  };

  const handlePublishLive = async () => {
    handleSnapshot();
    const nowLabel = new Date().toLocaleString();
    setLiveConfig({ ...draftConfig });
    setLastPublishedAt(nowLabel);
    try {
      window.localStorage.setItem(LIVE_KEY, JSON.stringify(draftConfig));
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draftConfig));
      window.localStorage.setItem("site-home-config-published-at", nowLabel);
      await fetch("/api/admin/site-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "publish", config: draftConfig }),
      }).catch(() => null);
    } catch {
      // ignore
    }
    appendActivity("Publish", "Published draft changes to Live");
    setIframeKey((k) => k + 1);
    setStatusNotice("Published Live.");
  };

  const handleRestoreLatestSnapshot = () => {
    const latest = snapshots[0];
    if (!latest) return;
    const restored = { ...DEFAULT_CONFIG, ...latest.config };
    setDraftConfig(restored);
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(restored));
    } catch {
      // ignore
    }
    appendActivity("Rollback", `Restored snapshot from ${latest.createdAt}`);
    setStatusNotice(`Restored snapshot (${latest.createdAt}).`);
  };

  const iframeWidthClass =
    viewport === "mobile"
      ? "w-[390px]"
      : viewport === "tablet"
      ? "w-[768px]"
      : "w-full";

  const announcementOn = Boolean(draftConfig.announcementEnabled);

  return (
    <div className="space-y-6">
      {/* 1. COMMAND & SYNC BAR */}
      <section
        data-admin-static-card="true"
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dce8dd] bg-white p-4 sm:px-5"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`rounded-full px-3 py-1 text-xs font-extrabold ${
              diffs.length > 0
                ? "border border-amber-300 bg-amber-50 text-amber-900"
                : "border border-emerald-200 bg-emerald-50 text-[#176b3c]"
            }`}
          >
            {diffs.length > 0 ? `${diffs.length} unsaved/draft changes` : "All synced with Live"}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
            Theme: {themePreset}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
            Banner: {announcementOn ? "ON" : "OFF"}
          </span>
          <span className="text-xs text-slate-500">Published: {lastPublishedAt}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePublishLive}
            className="rounded-xl bg-[#176b3c] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#125530]"
          >
            Publish Live
          </button>
          <button
            type="button"
            onClick={handleDiscardDraft}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Discard Draft
          </button>
          <button
            type="button"
            onClick={handleSnapshot}
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-[#176b3c] hover:bg-emerald-100"
          >
            Snapshot
          </button>
          <Link
            href="/"
            target="_blank"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            Open Live ↗
          </Link>
        </div>
      </section>

      {statusNotice && (
        <p className="text-xs font-semibold text-[#176b3c]">{statusNotice}</p>
      )}

      {/* 2. SPLIT COMMAND + REAL PREVIEW */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          {/* Quick Toggles */}
          <div
            data-admin-static-card="true"
            className="space-y-3 rounded-2xl border border-[#dce8dd] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-[#193326]">Quick Toggles</h2>
              <Link
                href="/site-editing/home-page"
                className="text-xs font-bold text-[#176b3c] hover:underline"
              >
                Full Editor →
              </Link>
            </div>
            {(
              [
                ["announcementEnabled", "Announcement Strip"],
                ["showNoticeTicker", "Notice Ticker"],
                ["showPriorityStrip", "Priority Pills"],
                ["showStatsStrip", "Counters"],
              ] as const
            ).map(([key, label]) => {
              const active = Boolean(draftConfig[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    persistDraft({ ...draftConfig, [key]: !active }, `${label}: ${!active ? "ON" : "OFF"}`)
                  }
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50"
                >
                  <span>{label}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                      active ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {active ? "ON" : "OFF"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Health Check */}
          <div
            data-admin-static-card="true"
            className="space-y-2.5 rounded-2xl border border-[#dce8dd] bg-white p-5"
          >
            <h2 className="text-sm font-black text-[#193326]">Health Check</h2>
            {healthWarnings.length === 0 ? (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-semibold text-[#176b3c]">
                No warnings detected. Config looks healthy.
              </p>
            ) : (
              <ul className="space-y-2">
                {healthWarnings.map((w) => (
                  <li
                    key={w}
                    className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900"
                  >
                    {w}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Module Jump */}
          <div
            data-admin-static-card="true"
            className="rounded-2xl border border-[#dce8dd] bg-white p-5"
          >
            <h2 className="text-sm font-black text-[#193326]">Modules</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { href: "/site-editing/home-page", label: "Home Page" },
                { href: "/site-editing/theme", label: "Colors & Theme" },
                { href: "/site-editing/studio", label: "Brand & Studio" },
                { href: "/site-editing/preview", label: "Preview" },
                { href: "/site-editing/history", label: "History" },
              ].map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#176b3c]/50 hover:text-[#176b3c]"
                >
                  {m.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Static Card + Scrollable Real Site Iframe */}
        <div className="lg:col-span-7">
          <div
            data-admin-static-card="true"
            className="sticky top-6 overflow-hidden rounded-2xl border border-[#dce8dd] bg-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#176b3c]">
                Live Site Preview
              </span>
              <div className="flex items-center gap-1.5">
                {(["desktop", "tablet", "mobile"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewport(mode)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold capitalize ${
                      viewport === mode
                        ? "bg-[#176b3c] text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex h-[680px] w-full justify-center overflow-auto bg-[#f8fbf8] p-3">
              <div className={`h-[1450px] overflow-hidden rounded-xl border border-slate-200 bg-white ${iframeWidthClass}`}>
                <iframe
                  key={iframeKey}
                  src="/"
                  title="Live Homepage Preview"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FIELD-LEVEL DIFF & SAFE ROLLBACK */}
      <section
        data-admin-static-card="true"
        className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-black text-[#193326]">Field-Level Diff</h2>
            <p className="text-xs text-slate-600">
              Comparing {DRAFT_KEY} against {LIVE_KEY}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRestoreLatestSnapshot}
              disabled={snapshots.length === 0}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Restore Latest Snapshot
            </button>
            <Link
              href="/site-editing/history"
              className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              All History →
            </Link>
          </div>
        </div>

        {diffs.length === 0 ? (
          <p className="text-xs text-slate-500">No field differences between draft and live.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-4 font-bold">Field</th>
                  <th className="py-2 pr-4 font-bold">Live (Before)</th>
                  <th className="py-2 font-bold">Draft (After)</th>
                </tr>
              </thead>
              <tbody>
                {diffs.map((d) => (
                  <tr key={d.key} className="border-b border-slate-100">
                    <td className="py-2 pr-4 font-mono font-semibold text-slate-800">{d.key}</td>
                    <td className="py-2 pr-4 text-slate-500">{d.before}</td>
                    <td className="py-2 font-semibold text-[#176b3c]">{d.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 4. RECENT ACTIVITY STRIP */}
      <section
        data-admin-static-card="true"
        className="space-y-3 rounded-2xl border border-[#dce8dd] bg-white p-5"
      >
        <h2 className="text-base font-black text-[#193326]">Recent Activity</h2>
        {activity.length === 0 ? (
          <p className="text-xs text-slate-500">No recent edits recorded yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100 text-xs">
            {activity.slice(0, 5).map((item) => (
              <li key={item.id} className="flex items-center justify-between py-2">
                <div>
                  <span className="font-bold text-[#193326]">{item.section}:</span>{" "}
                  <span className="text-slate-700">{item.summary}</span>
                </div>
                <span className="text-slate-400">{item.timestamp}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
