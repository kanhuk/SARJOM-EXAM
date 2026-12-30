"use client";

import React, { useMemo, useState } from "react";
import { RefreshCw, Search, GitMerge, CheckCircle2 } from "lucide-react";

interface DuplicateItem {
  id: string;
  examName: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
  hasBilingual: boolean;
  hasAll4Exp: boolean;
  expLength: number;
}

interface DuplicateCluster {
  signature: string;
  recommendedKeepId: string;
  items: DuplicateItem[];
}

export function PyqDuplicateDetector({ onMerged }: { onMerged?: () => void }) {
  const [loading, setLoading] = useState(false);
  const [mergingSig, setMergingSig] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [scanned, setScanned] = useState<number | null>(null);
  const [clusters, setClusters] = useState<DuplicateCluster[]>([]);
  const [keepChoice, setKeepChoice] = useState<Record<string, string>>({});

  async function runScan() {
    setLoading(true);
    setError("");
    setStatus("");
    try {
      const res = await fetch("/api/admin/pyqs/duplicates", {
        cache: "no-store",
        credentials: "include",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Scan failed");
      }
      const nextClusters = Array.isArray(json.clusters) ? (json.clusters as DuplicateCluster[]) : [];
      setScanned(Number(json.scanned ?? 0));
      setClusters(nextClusters);
      const defaults: Record<string, string> = {};
      for (const c of nextClusters) defaults[c.signature] = c.recommendedKeepId;
      setKeepChoice(defaults);
      setStatus(
        `Scanned ${Number(json.scanned ?? 0).toLocaleString("en-IN")} PYQs · Found ${nextClusters.length} duplicate group(s) (${Number(json.extraRows ?? 0)} extra rows).`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to scan duplicates.");
    } finally {
      setLoading(false);
    }
  }

  async function mergeCluster(cluster: DuplicateCluster) {
    const keepId = keepChoice[cluster.signature] || cluster.recommendedKeepId;
    const dropIds = cluster.items.map((x) => x.id).filter((id) => id !== keepId);
    if (dropIds.length === 0) return;
    if (
      !confirm(
        `Keep "${keepId}" and merge/delete ${dropIds.length} duplicate row(s)? Best Odia/explanation/subtopic fields will be preserved.`
      )
    ) {
      return;
    }

    setMergingSig(cluster.signature);
    setError("");
    setStatus("");
    try {
      const res = await fetch("/api/admin/pyqs/duplicates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ action: "merge", keepId, dropIds }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Merge failed");
      }
      setClusters((prev) => prev.filter((c) => c.signature !== cluster.signature));
      setStatus(`Merged cleanly — kept ${keepId} and removed ${dropIds.length} duplicate row(s).`);
      if (onMerged) onMerged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Merge failed.");
    } finally {
      setMergingSig(null);
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return clusters;
    return clusters.filter((c) =>
      c.items.some((x) =>
        `${x.id} ${x.examName} ${x.subject} ${x.topic} ${x.subtopic} ${x.question}`
          .toLowerCase()
          .includes(q)
      )
    );
  }, [clusters, search]);

  const extraCount = clusters.reduce((acc, c) => acc + (c.items.length - 1), 0);

  return (
    <div data-admin-static-card="true" className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-black text-[#193326]">Duplicate PYQ Detector (Dry-Run)</h2>
          <p className="text-xs text-slate-500">
            Finds exact normalized duplicate questions across all Supabase PYQs and safely merges the richest fields before deleting extras.
          </p>
        </div>
        <button
          type="button"
          disabled={loading}
          onClick={() => void runScan()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#135731] disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          {loading ? "Scanning..." : "Dry-Run Scan"}
        </button>
      </div>

      {status && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#176b3c]" />
          <span>{status}</span>
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
          {error}
        </div>
      )}

      {scanned !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
              Scanned: {scanned.toLocaleString("en-IN")}
            </span>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-800">
              Groups: {clusters.length}
            </span>
            <span className="rounded-full bg-rose-50 px-2.5 py-1 text-rose-700">
              Extra Rows: {extraCount}
            </span>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter duplicates..."
              className="w-56 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs focus:bg-white"
            />
          </div>
        </div>
      )}

      {scanned === null ? (
        <p className="py-10 text-center text-xs text-slate-500">
          Click <strong>Dry-Run Scan</strong> to check your live Supabase PYQ bank for duplicate questions.
        </p>
      ) : filtered.length === 0 ? (
        <p className="py-10 text-center text-xs font-semibold text-[#176b3c]">
          No duplicate groups found in this view.
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.slice(0, 60).map((cluster, idx) => {
            const selectedKeep = keepChoice[cluster.signature] || cluster.recommendedKeepId;
            return (
              <div key={cluster.signature + idx} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-slate-50 px-4 py-2.5">
                  <span className="text-xs font-bold text-slate-800">
                    Group #{idx + 1} · {cluster.items.length} copies
                  </span>
                  <button
                    type="button"
                    disabled={mergingSig === cluster.signature}
                    onClick={() => void mergeCluster(cluster)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#176b3c] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#135731] disabled:opacity-60"
                  >
                    <GitMerge className="h-3.5 w-3.5" />
                    {mergingSig === cluster.signature ? "Merging..." : "Safe Merge"}
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {cluster.items.map((item) => {
                    const isKeep = selectedKeep === item.id;
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-start gap-3 px-4 py-3 text-xs transition ${
                          isKeep ? "bg-emerald-50/50" : "hover:bg-slate-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`keep-${cluster.signature}`}
                          checked={isKeep}
                          onChange={() =>
                            setKeepChoice((prev) => ({ ...prev, [cluster.signature]: item.id }))
                          }
                          className="mt-1 accent-[#176b3c]"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-slate-900">
                              {item.id}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                              {item.examName} {item.year} {item.paper}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                              {item.subject} &rsaquo; {item.topic}
                              {item.subtopic ? ` > ${item.subtopic}` : ""}
                            </span>
                            {item.hasBilingual && (
                              <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                                EN+OR
                              </span>
                            )}
                            {item.hasAll4Exp && (
                              <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-bold text-teal-800">
                                4-Exp
                              </span>
                            )}
                            {item.id === cluster.recommendedKeepId && (
                              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-[#176b3c]">
                                Recommended
                              </span>
                            )}
                          </div>
                          <p className="line-clamp-2 text-[11px] text-slate-700">{item.question}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {filtered.length > 60 && (
            <p className="text-center text-xs text-slate-500">
              Showing first 60 of {filtered.length} groups — use search to narrow down.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
