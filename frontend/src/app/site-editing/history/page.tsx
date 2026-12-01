"use client";

import React, { useEffect, useState } from "react";
import type { SiteDesignConfig } from "@/lib/siteDesign";

type VersionItem = {
  id: string;
  title: string;
  description: string;
  updated_at: string;
  metadata: SiteDesignConfig;
};

export default function VersionHistoryPage() {
  const [versions, setVersions] = useState<VersionItem[]>([]);
  const [restoring, setRestoring] = useState(false);
  const [msg, setMsg] = useState("");

  async function loadHistory() {
    const res = await fetch("/api/admin/site-design", { cache: "no-store" });
    const data = await res.json();
    if (data.success && Array.isArray(data.history)) {
      setVersions(data.history);
    }
  }

  useEffect(() => {
    void loadHistory();
  }, []);

  async function restoreVersion(item: VersionItem) {
    setRestoring(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/site-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ design: item.metadata, note: `Restored: ${item.title}` }),
      });
      const data = await res.json();
      if (data.success) {
        setMsg(`Restored design snapshot "${item.title}" live!`);
        await loadHistory();
      }
    } finally {
      setRestoring(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Snapshots & Rollback</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Version History</h1>
        <p className="mt-1 text-sm text-slate-600">Every publish automatically creates a backup snapshot you can restore in 1 click.</p>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          {msg}
        </div>
      )}

      <div className="rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        {versions.length === 0 ? (
          <p className="text-sm text-slate-500">No design snapshots saved yet. Publish a change from Theme or Text editor to create your first snapshot.</p>
        ) : (
          <div className="divide-y divide-slate-200">
            {versions.map((v) => (
              <div key={v.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">{v.title}</p>
                  <p className="text-xs text-slate-500">
                    {v.description} • Saved {new Date(v.updated_at).toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={restoring}
                  onClick={() => void restoreVersion(v)}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  Restore This Version
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}